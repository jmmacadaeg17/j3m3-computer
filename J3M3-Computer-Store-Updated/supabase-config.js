// Public browser configuration. The publishable key is designed for frontend use.
// Database access is protected by the Row Level Security policies in supabase/schema.sql.
window.J3M3_SUPABASE_URL = 'https://uowavnuvldntdxalcqbf.supabase.co';
window.J3M3_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_j1wiw5vSpv6-Wlura6UGog_UDD35g9W';
window.j3m3Supabase = window.supabase?.createClient(
  window.J3M3_SUPABASE_URL,
  window.J3M3_SUPABASE_PUBLISHABLE_KEY
);
