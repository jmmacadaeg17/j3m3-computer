-- J3M3 Computer Store v2.8-3 — replacement schema for project uowavnuvldntdxalcqbf.
-- Run this complete script in Supabase SQL Editor. It is idempotent and preserves existing store data.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  contact_number text not null default '',
  address text not null default '',
  facebook_name text not null default '',
  avatar_url text not null default '',
  role text not null default 'customer' check (role in ('customer','admin','developer','owner')),
  requested_role text not null default 'customer' check (requested_role in ('customer','admin','developer')),
  approval_status text not null default 'active' check (approval_status in ('active','pending','rejected')),
  created_at timestamptz not null default now()
);

alter table public.profiles add column if not exists contact_number text not null default '';
alter table public.profiles add column if not exists address text not null default '';
alter table public.profiles add column if not exists facebook_name text not null default '';
alter table public.profiles add column if not exists avatar_url text not null default '';
alter table public.profiles add column if not exists requested_role text not null default 'customer';
alter table public.profiles add column if not exists approval_status text not null default 'active';
alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles add constraint profiles_role_check check (role in ('customer','admin','developer','owner'));
alter table public.profiles drop constraint if exists profiles_requested_role_check;
alter table public.profiles add constraint profiles_requested_role_check check (requested_role in ('customer','admin','developer'));
alter table public.profiles drop constraint if exists profiles_approval_status_check;
alter table public.profiles add constraint profiles_approval_status_check check (approval_status in ('active','pending','rejected'));

-- Optional identity data is stored separately and is private to the account owner.
create table if not exists public.profile_private (
  user_id uuid primary key references auth.users(id) on delete cascade,
  gender_identity text,
  updated_at timestamptz not null default now()
);

create or replace function public.j3m3_create_profile() returns trigger
language plpgsql security definer set search_path=public,auth as $$
declare requested text;
begin
  requested := coalesce(new.raw_user_meta_data->>'requested_role','customer');
  if requested not in ('customer','admin','developer') then requested := 'customer'; end if;
  insert into public.profiles(id,full_name,contact_number,address,facebook_name,avatar_url,role,requested_role,approval_status)
  values(new.id,
    coalesce(new.raw_user_meta_data->>'full_name',''),
    coalesce(new.raw_user_meta_data->>'contact_number',''),
    coalesce(new.raw_user_meta_data->>'address',''),
    coalesce(new.raw_user_meta_data->>'facebook_name',''),
    '',
    'customer', requested,
    case when requested='customer' then 'active' else 'pending' end)
  on conflict(id) do update set
    full_name=excluded.full_name,
    contact_number=excluded.contact_number,
    address=excluded.address,
    facebook_name=excluded.facebook_name,
    avatar_url=excluded.avatar_url,
    requested_role=excluded.requested_role;
  insert into public.profile_private(user_id,gender_identity)
  values(new.id,nullif(new.raw_user_meta_data->>'gender',''))
  on conflict(user_id) do update set gender_identity=excluded.gender_identity,updated_at=now();
  return new;
end; $$;

drop trigger if exists j3m3_auth_user_created on auth.users;
create trigger j3m3_auth_user_created after insert on auth.users
for each row execute procedure public.j3m3_create_profile();

create table if not exists public.products (
  id bigint primary key, name text not null, category text not null,
  price numeric(12,2) not null check(price>=0), quantity integer not null default 0 check(quantity>=0),
  image_url text, description text, is_new boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.products add column if not exists description text;
alter table public.products add column if not exists is_new boolean not null default false;
-- Seed the starter catalog so server-side payment requests can validate item prices.
insert into public.products(id,name,category,price,quantity,image_url,description,is_new) values
 (1,'Lenovo IdeaPad Slim 3','Laptop',32999,10,'img/product-1.png','',true),
 (2,'ASUS VivoBook 15','Laptop',38999,10,'img/product-2.png','',true),
 (3,'HP Pavilion Laptop','Laptop',42999,10,'img/product-3.png','',false),
 (4,'Acer Aspire 5','Laptop',35999,10,'img/product-4.png','',false),
 (5,'Ryzen3 3200G Gaming PC','Desktop',20000,10,'img/product-5.png','16GB RAM, 256GB SSD, YGT N195, 600W PSU, Nvision 24 Monitor, Regular Mousepad',true),
 (6,'Wireless Keyboard & Mouse','Accessories',1499,10,'img/product-6.png','',false),
 (7,'16GB DDR4 Memory','Components',2199,10,'img/product-7.png','',false),
 (8,'Creator Laptop','Laptop',52999,0,'img/product-8.png','',true)
on conflict(id) do nothing;


create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(), order_code text unique not null,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'Awaiting payment', payment_method text,
  fulfillment text, total numeric(12,2) not null default 0,
  details jsonb not null default '{}'::jsonb, created_at timestamptz not null default now()
);
alter table public.orders add column if not exists order_code text;
update public.orders set order_code='J3M3-'||replace(id::text,'-','') where order_code is null;
alter table public.orders alter column order_code set not null;
create unique index if not exists orders_order_code_unique on public.orders(order_code);

create table if not exists public.cart_activity (
  id bigint generated by default as identity primary key,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  product_id bigint references public.products(id), product_name text not null,
  quantity integer not null default 1, created_at timestamptz not null default now()
);
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(), customer_id uuid references public.profiles(id) on delete cascade,
  guest_reference text, guest_name text, created_at timestamptz not null default now(),
  check (customer_id is not null or guest_reference is not null)
);
alter table public.conversations add column if not exists guest_reference text;
alter table public.conversations add column if not exists guest_name text;
create table if not exists public.messages (
  id bigint generated by default as identity primary key,
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid references public.profiles(id), sender_role text not null,
  body text not null default '', attachment_url text, created_at timestamptz not null default now()
);
alter table public.messages alter column sender_id drop not null;
create table if not exists public.store_settings (
  id integer primary key default 1 check(id=1), address text not null default '',
  hours text not null default '', google_maps_url text, shop_image_url text,
  updated_at timestamptz not null default now()
);

create or replace function public.j3m3_is_staff() returns boolean
language sql stable security definer set search_path=public as $$
 select exists(select 1 from public.profiles where id=auth.uid() and role in ('admin','developer','owner') and approval_status='active');
$$;

alter table public.profiles enable row level security;
alter table public.profile_private enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.cart_activity enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.store_settings enable row level security;

-- Remove old policies before creating the replacement policy set.
do $$ declare r record; begin
  for r in select schemaname,tablename,policyname from pg_policies where schemaname='public'
    and tablename in ('profiles','profile_private','products','orders','cart_activity','conversations','messages','store_settings')
  loop execute format('drop policy if exists %I on %I.%I',r.policyname,r.schemaname,r.tablename); end loop;
end $$;

create policy "profiles own or staff read" on public.profiles for select to authenticated
using(id=auth.uid() or public.j3m3_is_staff());
-- Profile role and approval fields are intentionally not self-editable. Owner changes them in SQL.
create policy "private identity own only" on public.profile_private for all to authenticated
using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "products public read" on public.products for select using(true);
create policy "staff manage products" on public.products for all to authenticated
using(public.j3m3_is_staff()) with check(public.j3m3_is_staff());
create policy "customer create own orders" on public.orders for insert to authenticated
with check(customer_id=auth.uid());
create policy "customer read own orders or staff" on public.orders for select to authenticated
using(customer_id=auth.uid() or public.j3m3_is_staff());
create policy "staff update orders" on public.orders for update to authenticated
using(public.j3m3_is_staff()) with check(public.j3m3_is_staff());
create policy "customer insert own cart activity" on public.cart_activity for insert to authenticated
with check(customer_id=auth.uid());
create policy "customer read own cart activity or staff" on public.cart_activity for select to authenticated
using(customer_id=auth.uid() or public.j3m3_is_staff());
create policy "conversation owner or staff read" on public.conversations for select to authenticated
using(customer_id=auth.uid() or public.j3m3_is_staff());
create policy "customer create own conversation" on public.conversations for insert to authenticated
with check(customer_id=auth.uid());
create policy "messages owner or staff read" on public.messages for select to authenticated
using(public.j3m3_is_staff() or exists(select 1 from public.conversations c where c.id=conversation_id and c.customer_id=auth.uid()));
create policy "message sender insert" on public.messages for insert to authenticated
with check(sender_id=auth.uid() or (sender_id is null and sender_role='guest'));
create policy "store settings public read" on public.store_settings for select using(true);
create policy "staff manage store settings" on public.store_settings for all to authenticated
using(public.j3m3_is_staff()) with check(public.j3m3_is_staff());

-- Optional profile pictures are uploaded after the user's first confirmed sign-in.
-- The pending image is held in that browser until sign-in; it is not placed in Auth metadata/JWTs.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('profile-photos','profile-photos',true,5242880,array['image/jpeg'])
on conflict(id) do update set public=true,file_size_limit=5242880,allowed_mime_types=array['image/jpeg'];

drop policy if exists "profile photos public read" on storage.objects;
drop policy if exists "profile photos owner upload" on storage.objects;
drop policy if exists "profile photos owner update" on storage.objects;
create policy "profile photos public read" on storage.objects for select
using(bucket_id='profile-photos');
create policy "profile photos owner upload" on storage.objects for insert to authenticated
with check(bucket_id='profile-photos' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "profile photos owner update" on storage.objects for update to authenticated
using(bucket_id='profile-photos' and (storage.foldername(name))[1]=auth.uid()::text)
with check(bucket_id='profile-photos' and (storage.foldername(name))[1]=auth.uid()::text);

create or replace function public.j3m3_set_avatar_url(new_avatar_url text) returns void
language plpgsql security definer set search_path=public as $$
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if new_avatar_url is null or new_avatar_url !~ '^https://[^ ]+/storage/v1/object/public/profile-photos/' then
    raise exception 'Invalid profile photo URL';
  end if;
  update public.profiles set avatar_url=new_avatar_url where id=auth.uid();
end; $$;
revoke all on function public.j3m3_set_avatar_url(text) from public;
grant execute on function public.j3m3_set_avatar_url(text) to authenticated;

-- Preserve existing products/orders. Promote the registered owner email to a dual Admin/Developer owner role.
-- This updates only the matching account if it already exists; run again after creating/confirming that Auth user.
update public.profiles p set role='owner',requested_role='admin',approval_status='active',
 full_name='Jan Mart Macadaeg',contact_number='09056531625',address='T. Alonzo'
where p.id=(select u.id from auth.users u where lower(u.email)=lower('jmmacadaeg17@gmail.com'));

-- Admin/Developer registrations stay pending until the owner explicitly assigns/approves them.
-- Example approval after reviewing the request: update public.profiles set role='admin',approval_status='active' where id='AUTH-USER-UUID';

-- v2.8-5 login/profile repair migration. Safe to re-run after the main schema.
-- It repairs missing profile rows for existing Auth users and exposes a self-only RPC
-- so the login page can retrieve its profile even if older profile RLS policies differ.
alter table public.profiles add column if not exists full_name text not null default '';
alter table public.profiles add column if not exists contact_number text not null default '';
alter table public.profiles add column if not exists address text not null default '';
alter table public.profiles add column if not exists facebook_name text not null default '';
alter table public.profiles add column if not exists avatar_url text not null default '';
alter table public.profiles add column if not exists role text not null default 'customer';
alter table public.profiles add column if not exists requested_role text not null default 'customer';
alter table public.profiles add column if not exists approval_status text not null default 'active';
alter table public.profiles add column if not exists created_at timestamptz not null default now();

-- Reconcile profiles for all existing Auth accounts (never grant staff roles from signup metadata).
insert into public.profiles(id,full_name,contact_number,address,facebook_name,role,requested_role,approval_status)
select u.id,
       coalesce(u.raw_user_meta_data->>'full_name',''),
       coalesce(u.raw_user_meta_data->>'contact_number',''),
       coalesce(u.raw_user_meta_data->>'address',''),
       coalesce(u.raw_user_meta_data->>'facebook_name',''),
       'customer',
       case when u.raw_user_meta_data->>'requested_role' in ('admin','developer') then u.raw_user_meta_data->>'requested_role' else 'customer' end,
       case when u.raw_user_meta_data->>'requested_role' in ('admin','developer') then 'pending' else 'active' end
from auth.users u
on conflict(id) do nothing;

-- Promote the one registered owner account. It may select Customer/Admin/Developer at login for testing.
update public.profiles p
set role='owner', requested_role='admin', approval_status='active',
    full_name=case when p.full_name='' then 'Jan Mart Macadaeg' else p.full_name end,
    contact_number=case when p.contact_number='' then '09056531625' else p.contact_number end,
    address=case when p.address='' then 'T. Alonzo' else p.address end
where p.id=(select u.id from auth.users u where lower(u.email)=lower('jmmacadaeg17@gmail.com'));

create or replace function public.j3m3_get_my_profile()
returns table(role text, full_name text, approval_status text, requested_role text)
language plpgsql
security definer
set search_path=public,auth
as $$
declare current_user_id uuid; current_email text; meta jsonb;
begin
  current_user_id := auth.uid();
  if current_user_id is null then raise exception 'Authentication required'; end if;
  select lower(email), coalesce(raw_user_meta_data,'{}'::jsonb)
    into current_email, meta from auth.users where id=current_user_id;
  if current_email is null then raise exception 'Authenticated user record not found'; end if;

  insert into public.profiles(id,full_name,contact_number,address,facebook_name,role,requested_role,approval_status)
  values(current_user_id,
    coalesce(meta->>'full_name',''),
    coalesce(meta->>'contact_number',''),
    coalesce(meta->>'address',''),
    coalesce(meta->>'facebook_name',''),
    case when current_email='jmmacadaeg17@gmail.com' then 'owner' else 'customer' end,
    case when meta->>'requested_role' in ('admin','developer') then meta->>'requested_role' else 'customer' end,
    case when current_email='jmmacadaeg17@gmail.com' then 'active'
         when meta->>'requested_role' in ('admin','developer') then 'pending' else 'active' end)
  on conflict(id) do nothing;

  if current_email='jmmacadaeg17@gmail.com' then
    update public.profiles set role='owner',approval_status='active' where id=current_user_id;
  end if;

  return query select p.role,p.full_name,p.approval_status,p.requested_role
    from public.profiles p where p.id=current_user_id;
end; $$;
revoke all on function public.j3m3_get_my_profile() from public;
grant execute on function public.j3m3_get_my_profile() to authenticated;
grant select on public.profiles to authenticated;
-- J3M3 v2.8-6: repair existing profiles and refresh Supabase PostgREST schema cache.
-- Run this file once in Supabase Dashboard > SQL Editor. Safe to re-run.
alter table public.profiles add column if not exists full_name text not null default '';
alter table public.profiles add column if not exists contact_number text not null default '';
alter table public.profiles add column if not exists address text not null default '';
alter table public.profiles add column if not exists facebook_name text not null default '';
alter table public.profiles add column if not exists avatar_url text not null default '';
alter table public.profiles add column if not exists role text not null default 'customer';
alter table public.profiles add column if not exists requested_role text not null default 'customer';
alter table public.profiles add column if not exists approval_status text not null default 'active';
alter table public.profiles add column if not exists created_at timestamptz not null default now();

-- Backfill every existing Auth account, including accounts registered before the profile trigger existed.
insert into public.profiles(id,full_name,contact_number,address,facebook_name,role,requested_role,approval_status)
select u.id, coalesce(u.raw_user_meta_data->>'full_name',''),
       coalesce(u.raw_user_meta_data->>'contact_number',''), coalesce(u.raw_user_meta_data->>'address',''),
       coalesce(u.raw_user_meta_data->>'facebook_name',''),
       case when lower(u.email)='jmmacadaeg17@gmail.com' then 'owner' else 'customer' end,
       case when u.raw_user_meta_data->>'requested_role' in ('admin','developer') then u.raw_user_meta_data->>'requested_role' else 'customer' end,
       case when lower(u.email)='jmmacadaeg17@gmail.com' then 'active'
            when u.raw_user_meta_data->>'requested_role' in ('admin','developer') then 'pending' else 'active' end
from auth.users u on conflict(id) do nothing;

-- Explicitly restore owner access for the already-registered account. Signup metadata cannot grant staff access.
update public.profiles p set role='owner',approval_status='active',requested_role='admin'
where p.id in (select id from auth.users where lower(email)='jmmacadaeg17@gmail.com');

-- Recreate the exact zero-argument RPC expected by older frontend versions.
drop function if exists public.j3m3_get_my_profile();
create function public.j3m3_get_my_profile()
returns table(role text, full_name text, approval_status text, requested_role text)
language plpgsql security definer set search_path=public,auth as $$
declare uid uuid; mail text; meta jsonb;
begin
 uid:=auth.uid(); if uid is null then raise exception 'Authentication required'; end if;
 select lower(email),coalesce(raw_user_meta_data,'{}'::jsonb) into mail,meta from auth.users where id=uid;
 if mail is null then raise exception 'Authenticated user not found'; end if;
 insert into public.profiles(id,full_name,contact_number,address,facebook_name,role,requested_role,approval_status)
 values(uid,coalesce(meta->>'full_name',''),coalesce(meta->>'contact_number',''),coalesce(meta->>'address',''),coalesce(meta->>'facebook_name',''),
        case when mail='jmmacadaeg17@gmail.com' then 'owner' else 'customer' end,
        case when meta->>'requested_role' in ('admin','developer') then meta->>'requested_role' else 'customer' end,
        case when mail='jmmacadaeg17@gmail.com' then 'active' when meta->>'requested_role' in ('admin','developer') then 'pending' else 'active' end)
 on conflict(id) do nothing;
 if mail='jmmacadaeg17@gmail.com' then update public.profiles set role='owner',approval_status='active' where id=uid; end if;
 return query select p.role,p.full_name,p.approval_status,p.requested_role from public.profiles p where p.id=uid;
end $$;
revoke all on function public.j3m3_get_my_profile() from public;
grant execute on function public.j3m3_get_my_profile() to authenticated;
grant select on public.profiles to authenticated;

-- Admin insights and reservation records.
create table if not exists public.page_views(
 id bigint generated by default as identity primary key,
 user_id uuid references auth.users(id) on delete set null,
 path text not null default '', referrer text not null default '', created_at timestamptz not null default now()
);
create table if not exists public.reservations(
 id uuid primary key default gen_random_uuid(), reservation_code text unique default ('RSV-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,10))),
 customer_id uuid references public.profiles(id) on delete set null, customer_email text not null default '', customer_name text not null default '',
 reservation_date date, reservation_time text, notes text not null default '', status text not null default 'Pending', created_at timestamptz not null default now()
);
create table if not exists public.product_categories(
 id bigint generated by default as identity primary key, name text not null unique, created_at timestamptz not null default now()
);
insert into public.product_categories(name) values ('Laptop'),('Desktop'),('Accessories'),('Components') on conflict(name) do nothing;
alter table public.page_views enable row level security;
alter table public.reservations enable row level security;
alter table public.product_categories enable row level security;
drop policy if exists "page views insert anyone" on public.page_views;
create policy "page views insert anyone" on public.page_views for insert to anon,authenticated with check (user_id is null or user_id=auth.uid());
drop policy if exists "staff read page views" on public.page_views;
create policy "staff read page views" on public.page_views for select to authenticated using (public.j3m3_is_staff());
drop policy if exists "customer create reservation" on public.reservations;
create policy "customer create reservation" on public.reservations for insert to authenticated with check (customer_id=auth.uid());
drop policy if exists "customer read own reservation or staff" on public.reservations;
create policy "customer read own reservation or staff" on public.reservations for select to authenticated using (customer_id=auth.uid() or public.j3m3_is_staff());
drop policy if exists "staff manage reservations" on public.reservations;
create policy "staff manage reservations" on public.reservations for all to authenticated using (public.j3m3_is_staff()) with check (public.j3m3_is_staff());
drop policy if exists "categories public read" on public.product_categories;
create policy "categories public read" on public.product_categories for select using (true);
drop policy if exists "staff manage categories" on public.product_categories;
create policy "staff manage categories" on public.product_categories for all to authenticated using (public.j3m3_is_staff()) with check (public.j3m3_is_staff());
notify pgrst, 'reload schema';
grant insert on public.page_views to anon,authenticated;
grant select on public.page_views to authenticated;
grant select,insert,update,delete on public.product_categories to authenticated;
grant select,insert on public.reservations to authenticated;
grant update,delete on public.reservations to authenticated;


-- J3M3 Computer Store v2.8-7 account profile editing and cooldown. Safe to re-run.
alter table public.profiles add column if not exists last_profile_edit_at timestamptz;
alter table public.profiles add column if not exists facebook_name text not null default '';
alter table public.profiles add column if not exists avatar_url text not null default '';

create or replace function public.j3m3_update_my_profile(
  p_full_name text, p_facebook_name text, p_contact_number text default '',
  p_address text default '', p_avatar_url text default null
) returns table(last_profile_edit_at timestamptz, next_edit_at timestamptz)
language plpgsql security definer set search_path=public as $$
declare uid uuid := auth.uid(); prior timestamptz; changed timestamptz;
begin
  if uid is null then raise exception 'Authentication required'; end if;
  if coalesce(trim(p_full_name),'')='' then raise exception 'Full name is required'; end if;
  if coalesce(trim(p_facebook_name),'')='' then raise exception 'Facebook name is required'; end if;
  select p.last_profile_edit_at into prior from public.profiles p where p.id=uid for update;
  if not found then raise exception 'Account profile is missing. Run the v2.8-6 profile repair SQL first.'; end if;
  if prior is not null and prior > now() - interval '14 days' then
    raise exception 'Profile editing is on cooldown until %', (prior + interval '14 days');
  end if;
  if p_avatar_url is not null and p_avatar_url !~ '^https://[^ ]+/storage/v1/object/public/profile-photos/' then raise exception 'Invalid profile photo URL'; end if;
  update public.profiles set full_name=trim(p_full_name), facebook_name=trim(p_facebook_name),
    contact_number=coalesce(trim(p_contact_number),''), address=coalesce(trim(p_address),''),
    avatar_url=coalesce(p_avatar_url,avatar_url), last_profile_edit_at=now()
    where id=uid returning public.profiles.last_profile_edit_at into changed;
  return query select changed, changed + interval '14 days';
end; $$;
revoke all on function public.j3m3_update_my_profile(text,text,text,text,text) from public;
grant execute on function public.j3m3_update_my_profile(text,text,text,text,text) to authenticated;

-- Force PostgREST to refresh function and table metadata.
notify pgrst, 'reload schema';
