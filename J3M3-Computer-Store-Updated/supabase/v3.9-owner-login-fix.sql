-- J3M3 Computer Store v3.9 FIX
-- Run this entire file in Supabase SQL Editor. It replaces the broken v3.8 SQL.
-- Back up the database first. It does NOT bypass Supabase password authentication.

-- PHASE 1: repair/ensure profile columns BEFORE any insert or update uses them.
alter table public.profiles add column if not exists full_name text not null default '';
alter table public.profiles add column if not exists contact_number text not null default '';
alter table public.profiles add column if not exists address text not null default '';
alter table public.profiles add column if not exists facebook_name text not null default '';
alter table public.profiles add column if not exists avatar_url text not null default '';
alter table public.profiles add column if not exists role text not null default 'customer';
alter table public.profiles add column if not exists requested_role text not null default 'customer';
alter table public.profiles add column if not exists approval_status text not null default 'active';
alter table public.profiles add column if not exists admin_nickname text not null default '';
alter table public.profiles add column if not exists registration_completed_at timestamptz;
alter table public.profiles add column if not exists application_expires_at timestamptz;
alter table public.profiles add column if not exists created_at timestamptz not null default now();

-- Ensure owner is an allowed role even if an older schema used a narrower check.
alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles add constraint profiles_role_check
  check (role in ('customer','admin','developer','owner'));
alter table public.profiles drop constraint if exists profiles_requested_role_check;
alter table public.profiles add constraint profiles_requested_role_check
  check (requested_role in ('customer','admin','developer'));
alter table public.profiles drop constraint if exists profiles_approval_status_check;
alter table public.profiles add constraint profiles_approval_status_check
  check (approval_status in ('active','pending','rejected'));

-- Ensure private profile table exists before the registration function uses it.
create table if not exists public.profile_private (
  user_id uuid primary key references auth.users(id) on delete cascade,
  gender_identity text,
  updated_at timestamptz not null default now()
);

-- Repair legacy profile rows: existing users are not made to re-register.
update public.profiles
set registration_completed_at = coalesce(registration_completed_at, created_at, now()),
    application_expires_at = coalesce(application_expires_at, created_at + interval '24 hours', now() + interval '24 hours')
where registration_completed_at is null;

-- PHASE 2: restore the Owner profile for the existing Auth user.
do $$
declare owner_id uuid;
begin
  select id into owner_id
  from auth.users
  where lower(email)=lower('jmmacadaeg17@gmail.com')
  limit 1;

  if owner_id is null then
    raise notice 'The Auth user jmmacadaeg17@gmail.com was not found. Create it in Supabase Authentication first, then rerun this SQL.';
  else
    insert into public.profiles(
      id,full_name,contact_number,address,facebook_name,avatar_url,
      role,requested_role,approval_status,admin_nickname,
      registration_completed_at,application_expires_at,created_at
    )
    values(
      owner_id,'J3M3 Owner','','','J3M3 Owner','',
      'owner','admin','active','J3M3 Owner',
      now(),now()+interval '24 hours',now()
    )
    on conflict(id) do update set
      role='owner',
      requested_role='admin',
      approval_status='active',
      full_name=case when coalesce(trim(public.profiles.full_name),'')='' then 'J3M3 Owner' else public.profiles.full_name end,
      facebook_name=case when coalesce(trim(public.profiles.facebook_name),'')='' then 'J3M3 Owner' else public.profiles.facebook_name end,
      registration_completed_at=coalesce(public.profiles.registration_completed_at,now()),
      application_expires_at=coalesce(public.profiles.application_expires_at,now()+interval '24 hours');
    raise notice 'Owner profile restored. Sign in using the existing Supabase password.';
  end if;
end $$;

-- PHASE 3: v3.8 features and serial-number setup (safe to re-run).
-- J3M3 Computer Store v3.8 migration
-- Run after v3.7-registration-and-serials.sql. Back up the database first.

-- Required gender field for new registrations and social signups.
create or replace function public.j3m3_complete_registration(
 p_full_name text,p_facebook_name text,p_contact_number text default '',p_address text default '',
 p_gender text default '',p_requested_role text default 'customer',p_admin_nickname text default ''
) returns void language plpgsql security definer set search_path=public,auth as $$
declare expires_at timestamptz;
begin
 if auth.uid() is null then raise exception 'Sign in before completing registration.'; end if;
 if nullif(trim(coalesce(p_full_name,'')),'') is null then raise exception 'Full name is required.'; end if;
 if nullif(trim(coalesce(p_facebook_name,'')),'') is null then raise exception 'Facebook name is required.'; end if;
 if nullif(trim(coalesce(p_gender,'')),'') is null then raise exception 'Gender is required.'; end if;
 if p_requested_role not in ('customer','admin','developer') then raise exception 'Invalid requested role.'; end if;
 if p_requested_role='admin' and nullif(trim(coalesce(p_admin_nickname,'')),'') is null then raise exception 'Admin nickname is required.'; end if;
 select application_expires_at into expires_at from public.profiles where id=auth.uid() for update;
 if not found then raise exception 'Registration profile not found.'; end if;
 if expires_at is not null and expires_at<=now() then raise exception 'The 24-hour registration window expired. A 4-hour cooldown applies.'; end if;
 update public.profiles set full_name=trim(p_full_name),facebook_name=trim(p_facebook_name),contact_number=coalesce(trim(p_contact_number),''),address=coalesce(trim(p_address),''),requested_role=p_requested_role,admin_nickname=coalesce(trim(p_admin_nickname),''),registration_completed_at=now(),approval_status='pending' where id=auth.uid();
 insert into public.profile_private(user_id,gender_identity) values(auth.uid(),trim(p_gender)) on conflict(user_id) do update set gender_identity=excluded.gender_identity,updated_at=now();
end $$;
grant execute on function public.j3m3_complete_registration(text,text,text,text,text,text,text) to authenticated;

-- Custom PC build requests: each component and requested quantity is recorded for stock review.
create table if not exists public.custom_pc_applications(
 id bigint generated by default as identity primary key,
 customer_id uuid not null references auth.users(id) on delete cascade,
 customer_email text not null default '',
 customer_name text not null default '',
 order_type text not null check(order_type in ('System Unit','Complete Set')),
 components jsonb not null default '[]'::jsonb,
 estimated_total numeric(12,2) not null default 0,
 status text not null default 'pending' check(status in ('pending','approved','rejected','suggested')),
 admin_suggestion text not null default '',
 admin_id uuid references auth.users(id),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists custom_pc_applications_status_created_idx on public.custom_pc_applications(status,created_at desc);
alter table public.custom_pc_applications enable row level security;
drop policy if exists "customers read own custom pc applications" on public.custom_pc_applications;
create policy "customers read own custom pc applications" on public.custom_pc_applications for select to authenticated using(customer_id=auth.uid() or public.j3m3_is_staff());
revoke all on public.custom_pc_applications from anon,authenticated;
grant select on public.custom_pc_applications to authenticated;

create or replace function public.j3m3_submit_custom_pc_application(p_order_type text,p_components jsonb,p_estimated_total numeric)
returns bigint language plpgsql security definer set search_path=public,auth as $$
declare new_id bigint; u auth.users; profile_row public.profiles; component jsonb; db_stock integer;
begin
 if auth.uid() is null then raise exception 'Customer sign-in is required.'; end if;
 if p_order_type not in ('System Unit','Complete Set') then raise exception 'Invalid custom PC package.'; end if;
 if jsonb_typeof(p_components)<>'array' or jsonb_array_length(p_components)=0 then raise exception 'Choose at least one component.'; end if;
 for component in select value from jsonb_array_elements(p_components) loop
   select quantity into db_stock from public.products where id=(component->>'product_id')::bigint;
   if not found then raise exception 'A selected component is no longer in the catalog.'; end if;
   if coalesce((component->>'quantity')::integer,0)<1 or (component->>'quantity')::integer>coalesce(db_stock,0) then
     raise exception 'Requested quantity for % exceeds current stock (% available).',component->>'name',coalesce(db_stock,0);
   end if;
 end loop;
 select * into u from auth.users where id=auth.uid();
 select * into profile_row from public.profiles where id=auth.uid();
 if profile_row.role not in ('customer','owner') or profile_row.approval_status not in ('active','approved') then raise exception 'Only an approved customer can submit a custom PC application.'; end if;
 insert into public.custom_pc_applications(customer_id,customer_email,customer_name,order_type,components,estimated_total)
 values(auth.uid(),coalesce(u.email,''),coalesce(profile_row.full_name,''),p_order_type,p_components,greatest(coalesce(p_estimated_total,0),0)) returning id into new_id;
 return new_id;
end $$;

create or replace function public.j3m3_admin_list_custom_pc_applications()
returns setof public.custom_pc_applications language plpgsql security definer set search_path=public,auth as $$
begin if not public.j3m3_is_staff() then raise exception 'Staff access required.'; end if; return query select * from public.custom_pc_applications order by created_at desc; end $$;

create or replace function public.j3m3_review_custom_pc_application(p_application_id bigint,p_decision text,p_suggestion text default '')
returns void language plpgsql security definer set search_path=public,auth as $$
begin
 if not public.j3m3_is_staff() then raise exception 'Staff access required.'; end if;
 if p_decision not in ('approved','rejected','suggested') then raise exception 'Invalid decision.'; end if;
 update public.custom_pc_applications set status=p_decision,admin_suggestion=coalesce(p_suggestion,''),admin_id=auth.uid(),updated_at=now() where id=p_application_id;
 if not found then raise exception 'Custom PC application not found.'; end if;
end $$;
grant execute on function public.j3m3_submit_custom_pc_application(text,jsonb,numeric) to authenticated;
grant execute on function public.j3m3_admin_list_custom_pc_applications() to authenticated;
grant execute on function public.j3m3_review_custom_pc_application(bigint,text,text) to authenticated;

-- Ensure serial-number table, identity sequence and staff permissions are available.
create table if not exists public.product_serial_numbers(
 id bigint generated by default as identity primary key,
 product_id bigint not null references public.products(id) on delete cascade,
 serial_number text not null,
 status text not null default 'available' check(status in ('available','sold')),
 created_at timestamptz not null default now(),unique(product_id,serial_number)
);
create index if not exists product_serial_numbers_product_status_idx on public.product_serial_numbers(product_id,status);
alter table public.product_serial_numbers enable row level security;
drop policy if exists "staff manage product serial numbers" on public.product_serial_numbers;
create policy "staff manage product serial numbers" on public.product_serial_numbers for all to authenticated using(public.j3m3_is_staff()) with check(public.j3m3_is_staff());
grant select,insert,update,delete on public.product_serial_numbers to authenticated;
do $$ begin grant usage,select on sequence public.product_serial_numbers_id_seq to authenticated; exception when undefined_table then null; end $$;
