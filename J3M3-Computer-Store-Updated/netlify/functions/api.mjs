import { createClient } from '@supabase/supabase-js';

const headers = {
  'content-type': 'application/json; charset=utf-8',
  'access-control-allow-origin': process.env.ALLOWED_ORIGIN || '*',
  'access-control-allow-headers': 'authorization, content-type',
  'access-control-allow-methods': 'GET, POST, OPTIONS'
};
const reply = (statusCode, body) => ({ statusCode, headers, body: JSON.stringify(body) });

function supabaseAdmin() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables.');
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

async function requireAdmin(event, db) {
  const token = (event.headers.authorization || event.headers.Authorization || '').replace(/^Bearer\s+/i, '');
  if (!token) return { error: reply(401, { error: 'Sign in is required.' }) };
  const publicClient = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY, { auth: { persistSession: false } });
  const { data: authData, error: authError } = await publicClient.auth.getUser(token);
  if (authError || !authData?.user) return { error: reply(401, { error: 'Invalid or expired session.' }) };
  const { data: profile, error } = await db.from('profiles').select('role').eq('id', authData.user.id).single();
  if (error || !['admin', 'developer'].includes(profile?.role)) return { error: reply(403, { error: 'Admin access only.' }) };
  return { user: authData.user };
}

export default async (event) => {
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers };
  if (event.httpMethod === 'GET' && event.path.endsWith('/health')) return reply(200, { ok: true, service: 'J3M3 API', version: '2.6' });
  try {
    const db = supabaseAdmin();
    const auth = await requireAdmin(event, db);
    if (auth.error) return auth.error;

    if (event.httpMethod === 'GET' && event.path.endsWith('/admin/overview')) {
      const tables = ['profiles', 'orders', 'cart_activity', 'messages', 'products'];
      const counts = {};
      for (const table of tables) {
        const { count, error } = await db.from(table).select('*', { count: 'exact', head: true });
        if (error) return reply(500, { error: `Unable to read ${table}.`, detail: error.message });
        counts[table] = count ?? 0;
      }
      return reply(200, { counts });
    }

    if (event.httpMethod === 'GET' && event.path.endsWith('/admin/messages')) {
      const { data, error } = await db.from('messages').select('id,conversation_id,sender_id,body,attachment_url,created_at').order('created_at', { ascending: false }).limit(50);
      if (error) return reply(500, { error: error.message });
      return reply(200, { messages: data });
    }

    if (event.httpMethod === 'POST' && event.path.endsWith('/admin/reply')) {
      const payload = JSON.parse(event.body || '{}');
      if (!payload.conversation_id || !String(payload.body || '').trim()) return reply(400, { error: 'conversation_id and body are required.' });
      const { data, error } = await db.from('messages').insert({ conversation_id: payload.conversation_id, sender_id: auth.user.id, body: String(payload.body).trim(), sender_role: 'admin' }).select().single();
      if (error) return reply(500, { error: error.message });
      return reply(201, { message: data });
    }

    return reply(404, { error: 'API route not found.' });
  } catch (error) {
    return reply(500, { error: error.message || 'Unexpected API error.' });
  }
};
