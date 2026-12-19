-- J3M3 Computer Store v3.7
-- Run AFTER the existing Supabase schema and v3.4 serial migration.
-- This migration does not create or bypass any login credentials.

alter table public.profiles
  add column if not exists admin_nickname text not null default '',
  add column if not exists registration_completed_at timestamptz,
  add column if not exists application_expires_at timestamptz;

-- Existing approved profiles remain usable; mark complete legacy profiles as completed.
update public.profiles
set registration_completed_at = coalesce(registration_completed_at, created_at),
    application_expires_at = coalesce(application_expires_at, created_at + interval '24 hours')
where registration_completed_at is null;

-- All new account types start as applications. A user must complete the profile form
-- and then be accepted by staff before the requested role is activated.
create or replace function public.j3m3_create_profile()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  requested text;
  profile_name text;
  fb_name text;
begin
  requested := coalesce(new.raw_user_meta_data->>'requested_role', 'customer');
  if requested not in ('customer','admin','developer') then requested := 'customer'; end if;
  profile_name := coalesce(new.raw_user_meta_data->>'full_name', '');
  fb_name := coalesce(new.raw_user_meta_data->>'facebook_name', '');

  insert into public.profiles(
    id, full_name, contact_number, address, facebook_name, avatar_url,
    role, requested_role, approval_status, admin_nickname,
    registration_completed_at, application_expires_at
  )
  values(
    new.id, profile_name,
    coalesce(new.raw_user_meta_data->>'contact_number',''),
    coalesce(new.raw_user_meta_data->>'address',''),
    fb_name, '',
    'customer', requested, 'pending',
    coalesce(new.raw_user_meta_data->>'admin_nickname',''),
    case when nullif(trim(profile_name),'') is not null
           and nullif(trim(fb_name),'') is not null then now() else null end,
    now() + interval '24 hours'
  )
  on conflict(id) do update set
    full_name = excluded.full_name,
    contact_number = excluded.contact_number,
    address = excluded.address,
    facebook_name = excluded.facebook_name,
    requested_role = excluded.requested_role,
    admin_nickname = excluded.admin_nickname,
    registration_completed_at = coalesce(public.profiles.registration_completed_at, excluded.registration_completed_at),
    application_expires_at = coalesce(public.profiles.application_expires_at, excluded.application_expires_at);

  insert into public.profile_private(user_id, gender_identity)
  values(new.id, nullif(new.raw_user_meta_data->>'gender',''))
  on conflict(user_id) do update
    set gender_identity = excluded.gender_identity, updated_at = now();

  return new;
end;
$$;

-- Complete the mandatory second registration step after Google/Facebook OAuth.
create or replace function public.j3m3_complete_registration(
  p_full_name text,
  p_facebook_name text,
  p_contact_number text default '',
  p_address text default '',
  p_gender text default '',
  p_requested_role text default 'customer',
  p_admin_nickname text default ''
)
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  expires_at timestamptz;
begin
  if auth.uid() is null then raise exception 'Sign in before completing registration.'; end if;
  if nullif(trim(coalesce(p_full_name,'')), '') is null then raise exception 'Full name is required.'; end if;
  if nullif(trim(coalesce(p_facebook_name,'')), '') is null then raise exception 'Facebook name is required.'; end if;
  if p_requested_role not in ('customer','admin','developer') then raise exception 'Invalid requested role.'; end if;
  if p_requested_role='admin' and nullif(trim(coalesce(p_admin_nickname,'')), '') is null then
    raise exception 'Admin nickname is required.';
  end if;

  select application_expires_at into expires_at
  from public.profiles where id=auth.uid() for update;
  if not found then raise exception 'Registration profile was not created. Check the auth profile trigger.'; end if;
  if expires_at is not null and expires_at <= now() then
    raise exception 'The 24-hour registration window expired. A 4-hour cooldown applies.';
  end if;

  update public.profiles
  set full_name=trim(p_full_name),
      facebook_name=trim(p_facebook_name),
      contact_number=coalesce(trim(p_contact_number),''),
      address=coalesce(trim(p_address),''),
      requested_role=p_requested_role,
      admin_nickname=coalesce(trim(p_admin_nickname),''),
      registration_completed_at=now(),
      approval_status='pending'
  where id=auth.uid();

  insert into public.profile_private(user_id,gender_identity)
  values(auth.uid(), nullif(trim(coalesce(p_gender,'')),''))
  on conflict(user_id) do update
    set gender_identity=excluded.gender_identity, updated_at=now();
end;
$$;

-- Staff can see the live Supabase accounts rather than the old browser-only demo rows.
create or replace function public.j3m3_admin_list_accounts()
returns table(
  id uuid, full_name text, email text, contact_number text, address text,
  facebook_name text, role text, requested_role text, approval_status text,
  created_at timestamptz, registration_completed_at timestamptz
)
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if not public.j3m3_is_staff() then raise exception 'Staff access required.'; end if;
  return query
  select p.id, p.full_name, coalesce(u.email,''), p.contact_number, p.address,
         p.facebook_name, p.role, p.requested_role, p.approval_status,
         p.created_at, p.registration_completed_at
  from public.profiles p
  join auth.users u on u.id=p.id
  order by p.created_at desc;
end;
$$;

-- Admins may approve customer applications. Only the owner may approve staff-role requests.
create or replace function public.j3m3_review_application(p_user_id uuid, p_decision text)
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  requested text;
  actor_role text;
begin
  if not public.j3m3_is_staff() then raise exception 'Staff access required.'; end if;
  if p_decision not in ('approve','reject') then raise exception 'Invalid application decision.'; end if;

  select role into actor_role from public.profiles where id=auth.uid();
  select requested_role into requested
  from public.profiles
  where id=p_user_id
    and approval_status='pending'
    and registration_completed_at is not null
  for update;

  if not found then raise exception 'Pending completed application not found.'; end if;
  if requested in ('admin','developer') and actor_role <> 'owner' then
    raise exception 'Only the owner can approve Admin or Developer applications.';
  end if;

  if p_decision='approve' then
    update public.profiles
    set role=requested, approval_status='active'
    where id=p_user_id;
  else
    update public.profiles
    set approval_status='rejected'
    where id=p_user_id;
  end if;
end;
$$;

grant execute on function public.j3m3_complete_registration(text,text,text,text,text,text,text) to authenticated;
grant execute on function public.j3m3_admin_list_accounts() to authenticated;
grant execute on function public.j3m3_review_application(uuid,text) to authenticated;

-- Keep expired, unconfirmed or unfinished signups from occupying Auth forever.
create table if not exists public.j3m3_registration_cooldowns(
  email text primary key,
  blocked_until timestamptz not null,
  created_at timestamptz not null default now()
);
alter table public.j3m3_registration_cooldowns enable row level security;
revoke all on public.j3m3_registration_cooldowns from anon, authenticated;

create or replace function public.j3m3_check_registration_cooldown()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
declare blocked timestamptz;
begin
  if new.email is null then return new; end if;
  select blocked_until into blocked
  from public.j3m3_registration_cooldowns
  where email=lower(new.email);
  if blocked is not null and blocked > now() then
    raise exception 'Registration cooldown is active until %.', blocked;
  end if;
  return new;
end;
$$;

drop trigger if exists j3m3_registration_cooldown_guard on auth.users;
create trigger j3m3_registration_cooldown_guard
before insert on auth.users
for each row execute function public.j3m3_check_registration_cooldown();

create or replace function public.j3m3_expire_unconfirmed_registrations()
returns integer
language plpgsql
security definer
set search_path = public, auth
as $$
declare deleted_count integer;
begin
  insert into public.j3m3_registration_cooldowns(email, blocked_until)
  select lower(u.email), now() + interval '4 hours'
  from auth.users u
  left join public.profiles p on p.id=u.id
  where u.email is not null
    and u.created_at <= now() - interval '24 hours'
    and (u.email_confirmed_at is null or p.registration_completed_at is null)
  on conflict(email) do update
    set blocked_until=greatest(public.j3m3_registration_cooldowns.blocked_until, excluded.blocked_until);

  with expired as (
    delete from auth.users u
    where u.created_at <= now() - interval '24 hours'
      and (
        u.email_confirmed_at is null
        or not exists(
          select 1 from public.profiles p
          where p.id=u.id and p.registration_completed_at is not null
        )
      )
    returning u.id
  )
  select count(*) into deleted_count from expired;
  return coalesce(deleted_count,0);
end;
$$;

-- Attempt to schedule cleanup every 5 minutes when pg_cron is available.
do $$
begin
  begin
    execute 'create extension if not exists pg_cron';
  exception when others then
    raise notice 'pg_cron could not be enabled automatically. Enable it in Supabase Database Extensions and schedule public.j3m3_expire_unconfirmed_registrations() every 5 minutes.';
  end;
  begin
    execute 'select cron.unschedule(jobid) from cron.job where jobname = ''j3m3-registration-expiry''';
  exception when others then
    null;
  end;
  begin
    execute 'select cron.schedule(''j3m3-registration-expiry'', ''*/5 * * * *'', ''select public.j3m3_expire_unconfirmed_registrations();'')';
  exception when others then
    raise notice 'Automatic scheduling is not active. Enable pg_cron and schedule the expiry function every 5 minutes.';
  end;
end;
$$;

-- Serial number table and permissions (fixes missing table/identity-sequence/RLS setup).
create table if not exists public.product_serial_numbers (
  id bigint generated by default as identity primary key,
  product_id bigint not null references public.products(id) on delete cascade,
  serial_number text not null,
  status text not null default 'available' check(status in ('available','sold')),
  created_at timestamptz not null default now(),
  unique(product_id, serial_number)
);
create index if not exists product_serial_numbers_product_status_idx
  on public.product_serial_numbers(product_id,status);
alter table public.product_serial_numbers enable row level security;
drop policy if exists "staff manage product serial numbers" on public.product_serial_numbers;
create policy "staff manage product serial numbers"
  on public.product_serial_numbers for all to authenticated
  using(public.j3m3_is_staff())
  with check(public.j3m3_is_staff());
grant select, insert, update, delete on public.product_serial_numbers to authenticated;
grant usage, select on sequence public.product_serial_numbers_id_seq to authenticated;

-- Restore the original Product #7 entry and keep the starter catalog at 77 distinct IDs.
update public.products
set name='Creator Laptop',
    description='A general-purpose notebook for everyday computing. Before ordering, check with the store for the exact configuration, warranty, and included accessories.',
    category='Laptop',
    price=52999,
    quantity=0,
    image_url=null,
    is_new=true
where id=7;
