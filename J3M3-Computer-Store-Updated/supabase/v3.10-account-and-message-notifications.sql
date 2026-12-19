-- J3M3 Computer Store v3.10 migration
-- Run this file in Supabase SQL Editor after the existing v3.9 migrations.
-- Backfill missing profile rows from Auth so every registered Auth account is listed.
insert into public.profiles(id,full_name,role,requested_role,approval_status,created_at)
select u.id,coalesce(u.raw_user_meta_data->>'full_name',''),'customer','customer','active',u.created_at
from auth.users u
left join public.profiles p on p.id=u.id
where p.id is null
on conflict(id) do nothing;

-- Include every Auth account, even if an older registration flow failed to create its profile.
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
 insert into public.profiles(id,full_name,role,requested_role,approval_status,created_at)
 select u.id,coalesce(u.raw_user_meta_data->>'full_name',''),'customer','customer','active',u.created_at
 from auth.users u left join public.profiles p on p.id=u.id
 where p.id is null on conflict(id) do nothing;

 return query
 select u.id,
        coalesce(nullif(p.full_name,''),u.raw_user_meta_data->>'full_name',''),
        coalesce(u.email,''),
        coalesce(p.contact_number,''),coalesce(p.address,''),
        coalesce(p.facebook_name,''),coalesce(p.role,'customer'),
        coalesce(p.requested_role,'customer'),coalesce(p.approval_status,'active'),
        coalesce(p.created_at,u.created_at),p.registration_completed_at
 from auth.users u
 left join public.profiles p on p.id=u.id
 order by coalesce(p.created_at,u.created_at) desc;
end;
$$;
grant execute on function public.j3m3_admin_list_accounts() to authenticated;

-- Add authenticated customer messages to Supabase Realtime.
do $$
begin
 if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='messages') then
   alter publication supabase_realtime add table public.messages;
 end if;
exception when undefined_object then
 raise notice 'supabase_realtime publication not found; enable Realtime for public.messages in Supabase Dashboard.';
end $$;

-- Allow website visitors to create a guest conversation and submit a message.
drop policy if exists "guest create own conversation" on public.conversations;
create policy "guest create own conversation" on public.conversations
 for insert to anon with check(customer_id is null and guest_reference is not null);
drop policy if exists "guest message insert" on public.messages;
create policy "guest message insert" on public.messages
 for insert to anon with check(sender_id is null and sender_role='guest'
   and exists(select 1 from public.conversations c where c.id=conversation_id and c.customer_id is null));
grant insert on public.conversations to anon;
grant insert on public.messages to anon;

drop policy if exists "guest read own conversation by reference" on public.conversations;
create policy "guest read own conversation by reference" on public.conversations
 for select to anon using(customer_id is null and guest_reference is not null);
grant select on public.conversations to anon;
