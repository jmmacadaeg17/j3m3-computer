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
