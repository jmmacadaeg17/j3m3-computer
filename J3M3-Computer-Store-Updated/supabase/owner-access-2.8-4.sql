-- J3M3 Computer Store v2.8-4: run this in Supabase SQL Editor if the owner account
-- was already created and the earlier schema was already applied.
-- This promotes only the exact registered owner email.
update public.profiles p
set role='owner', requested_role='admin', approval_status='active',
    full_name='Jan Mart Macadaeg', contact_number='09056531625', address='T. Alonzo'
where p.id=(
  select u.id from auth.users u
  where lower(u.email)=lower('jmmacadaeg17@gmail.com')
);

-- Confirm that exactly one profile was updated and its role is owner.
select p.id, u.email, p.role, p.requested_role, p.approval_status
from public.profiles p join auth.users u on u.id=p.id
where lower(u.email)=lower('jmmacadaeg17@gmail.com');
