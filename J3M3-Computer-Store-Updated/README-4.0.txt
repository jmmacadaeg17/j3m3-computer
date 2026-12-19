J3M3 Computer Store

VERSION 4.1 HOTFIX — REGISTRATION PROFILE REPAIR
Run supabase/v4.1-registration-profile-repair.sql in Supabase SQL Editor before deploying this update. Then deploy the full site folder. Existing Auth users are backfilled into profiles using their saved registration metadata. Accounts missing required details remain incomplete and must finish those details; this does not bypass email confirmation or admin approval.
