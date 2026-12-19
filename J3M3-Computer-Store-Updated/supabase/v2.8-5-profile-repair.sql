-- J3M3 Computer Store v2.8-5 profile repair migration.
-- Run after the main schema.sql if the site reports that the account profile is unavailable.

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

-- Ensure the starter products exist for server-side PayMongo cart-price validation.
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
