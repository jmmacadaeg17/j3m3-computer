-- J3M3 Computer Store v4.1 registration/profile repair
-- Run once in Supabase SQL Editor. This repairs Auth users whose profile trigger
-- was missing/out of sync. It does not create passwords, bypass email confirmation,
-- or grant staff roles.

alter table public.profiles add column if not exists full_name text not null default '';
alter table public.profiles add column if not exists contact_number text not null default '';
alter table public.profiles add column if not exists address text not null default '';
alter table public.profiles add column if not exists facebook_name text not null default '';
alter table public.profiles add column if not exists role text not null default 'customer';
alter table public.profiles add column if not exists requested_role text not null default 'customer';
alter table public.profiles add column if not exists approval_status text not null default 'pending';
alter table public.profiles add column if not exists admin_nickname text not null default '';
alter table public.profiles add column if not exists registration_completed_at timestamptz;
alter table public.profiles add column if not exists application_expires_at timestamptz;
alter table public.profiles add column if not exists created_at timestamptz not null default now();

create table if not exists public.profile_private (
  user_id uuid primary key references auth.users(id) on delete cascade,
  gender_identity text,
  updated_at timestamptz not null default now()
);

-- Backfill missing profile rows from the actual Supabase Auth user metadata.
insert into public.profiles(
 id,full_name,contact_number,address,facebook_name,role,requested_role,
 approval_status,admin_nickname,registration_completed_at,application_expires_at,created_at
)
select
 u.id,
 coalesce(u.raw_user_meta_data->>'full_name',''),
 coalesce(u.raw_user_meta_data->>'contact_number',''),
 coalesce(u.raw_user_meta_data->>'address',''),
 coalesce(u.raw_user_meta_data->>'facebook_name',''),
 'customer',
 case when u.raw_user_meta_data->>'requested_role' in ('customer','admin','developer')
      then u.raw_user_meta_data->>'requested_role' else 'customer' end,
 'pending',
 coalesce(u.raw_user_meta_data->>'admin_nickname',''),
 case when nullif(trim(coalesce(u.raw_user_meta_data->>'full_name','')),'') is not null
        and nullif(trim(coalesce(u.raw_user_meta_data->>'facebook_name','')),'') is not null
        and nullif(trim(coalesce(u.raw_user_meta_data->>'gender','')),'') is not null
      then coalesce(u.email_confirmed_at,u.created_at) else null end,
 u.created_at + interval '24 hours',
 u.created_at
from auth.users u
left join public.profiles p on p.id=u.id
where p.id is null;

-- Repair existing rows only where their fields are blank; preserve admin decisions and roles.
update public.profiles p
set full_name=coalesce(nullif(trim(p.full_name),''),u.raw_user_meta_data->>'full_name',''),
    facebook_name=coalesce(nullif(trim(p.facebook_name),''),u.raw_user_meta_data->>'facebook_name',''),
    contact_number=coalesce(nullif(trim(p.contact_number),''),u.raw_user_meta_data->>'contact_number',''),
    address=coalesce(nullif(trim(p.address),''),u.raw_user_meta_data->>'address',''),
    admin_nickname=coalesce(nullif(trim(p.admin_nickname),''),u.raw_user_meta_data->>'admin_nickname',''),
    registration_completed_at=coalesce(
      p.registration_completed_at,
      case when nullif(trim(coalesce(p.full_name,u.raw_user_meta_data->>'full_name','')),'') is not null
             and nullif(trim(coalesce(p.facebook_name,u.raw_user_meta_data->>'facebook_name','')),'') is not null
             and nullif(trim(coalesce(u.raw_user_meta_data->>'gender','')),'') is not null
           then coalesce(u.email_confirmed_at,u.created_at) end
    ),
    application_expires_at=coalesce(p.application_expires_at,u.created_at + interval '24 hours')
from auth.users u
where p.id=u.id;

insert into public.profile_private(user_id,gender_identity)
select u.id,nullif(trim(coalesce(u.raw_user_meta_data->>'gender','')),'')
from auth.users u
on conflict(user_id) do update
set gender_identity=coalesce(public.profile_private.gender_identity,excluded.gender_identity),
    updated_at=now();

-- Called by the authenticated user during login to repair their own row from
-- registration metadata. A complete profile requires name, Facebook name, and gender.
create or replace function public.j3m3_repair_my_profile()
returns boolean
language plpgsql
security definer
set search_path=public,auth
as $$
declare u auth.users; completed boolean;
begin
 if auth.uid() is null then raise exception 'Sign in first.'; end if;
 select * into u from auth.users where id=auth.uid();
 if not found then raise exception 'Auth account not found.'; end if;

 insert into public.profiles(
   id,full_name,contact_number,address,facebook_name,role,requested_role,
   approval_status,admin_nickname,registration_completed_at,application_expires_at,created_at
 )
 values(
   u.id,
   coalesce(u.raw_user_meta_data->>'full_name',''),
   coalesce(u.raw_user_meta_data->>'contact_number',''),
   coalesce(u.raw_user_meta_data->>'address',''),
   coalesce(u.raw_user_meta_data->>'facebook_name',''),
   'customer',
   case when u.raw_user_meta_data->>'requested_role' in ('customer','admin','developer')
        then u.raw_user_meta_data->>'requested_role' else 'customer' end,
   'pending',
   coalesce(u.raw_user_meta_data->>'admin_nickname',''),
   null,
   u.created_at + interval '24 hours',
   u.created_at
 )
 on conflict(id) do update set
   full_name=coalesce(nullif(trim(public.profiles.full_name),''),excluded.full_name),
   facebook_name=coalesce(nullif(trim(public.profiles.facebook_name),''),excluded.facebook_name),
   contact_number=coalesce(nullif(trim(public.profiles.contact_number),''),excluded.contact_number),
   address=coalesce(nullif(trim(public.profiles.address),''),excluded.address),
   admin_nickname=coalesce(nullif(trim(public.profiles.admin_nickname),''),excluded.admin_nickname);

 insert into public.profile_private(user_id,gender_identity)
 values(u.id,nullif(trim(coalesce(u.raw_user_meta_data->>'gender','')),''))
 on conflict(user_id) do update
 set gender_identity=coalesce(public.profile_private.gender_identity,excluded.gender_identity),
     updated_at=now();

 update public.profiles p
 set registration_completed_at=coalesce(p.registration_completed_at,now()),
     approval_status=case when p.role='owner' then 'active' else 'pending' end
 where p.id=u.id
   and nullif(trim(p.full_name),'') is not null
   and nullif(trim(p.facebook_name),'') is not null
   and exists(select 1 from public.profile_private g
              where g.user_id=u.id and nullif(trim(g.gender_identity),'') is not null);

 select registration_completed_at is not null into completed
 from public.profiles where id=u.id;
 return coalesce(completed,false);
end;
$$;
grant execute on function public.j3m3_repair_my_profile() to authenticated;

-- Keep admin account list complete and include all Auth-backed profile rows.
create or replace function public.j3m3_admin_list_accounts()
returns table(
 id uuid, full_name text, email text, contact_number text, address text,
 facebook_name text, role text, requested_role text, approval_status text,
 created_at timestamptz, registration_completed_at timestamptz
)
language plpgsql
security definer
set search_path=public,auth
as $$
begin
 if not public.j3m3_is_staff() then raise exception 'Staff access required.'; end if;
 return query
 select p.id,p.full_name,coalesce(u.email,''),p.contact_number,p.address,
        p.facebook_name,p.role,p.requested_role,p.approval_status,
        p.created_at,p.registration_completed_at
 from public.profiles p
 join auth.users u on u.id=p.id
 order by p.created_at desc;
end;
$$;
grant execute on function public.j3m3_admin_list_accounts() to authenticated;

notify pgrst, 'reload schema';
