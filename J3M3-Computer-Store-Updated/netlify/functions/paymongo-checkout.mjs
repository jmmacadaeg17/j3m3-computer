// J3M3 v2.8-5: validated PayMongo Hosted Checkout for GCash and Maya only.
// Required server-side Netlify variables: PAYMONGO_SECRET_KEY, SUPABASE_URL,
// SUPABASE_SERVICE_ROLE_KEY, SITE_URL. Never expose these secrets in frontend code.
const json = (statusCode, body) => ({
  statusCode,
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body)
});

export default async (event) => {
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers: { 'content-type': 'application/json' } };
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed.' });
  try {
    const secret = process.env.PAYMONGO_SECRET_KEY;
    const supabaseUrl = (process.env.SUPABASE_URL || '').replace(/\/$/, '');
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!secret || !supabaseUrl || !serviceKey) {
      return json(503, { error: 'Payment server is not configured. Set PAYMONGO_SECRET_KEY, SUPABASE_URL, and SUPABASE_SERVICE_ROLE_KEY in Netlify.' });
    }
    const authHeader = event.headers.authorization || event.headers.Authorization || '';
    const accessToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
    if (!accessToken) return json(401, { error: 'Please sign in before starting payment.' });

    const userResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: { apikey: serviceKey, authorization: `Bearer ${accessToken}` }
    });
    if (!userResponse.ok) return json(401, { error: 'Your sign-in session is invalid. Please sign in again.' });
    const user = await userResponse.json();
    if (!user?.id || !user.email_confirmed_at) return json(403, { error: 'A confirmed customer account is required.' });

    const profileResponse = await fetch(`${supabaseUrl}/rest/v1/profiles?id=eq.${encodeURIComponent(user.id)}&select=role,approval_status`, {
      headers: { apikey: serviceKey, authorization: `Bearer ${serviceKey}` }
    });
    const profiles = await profileResponse.json();
    const profile = Array.isArray(profiles) ? profiles[0] : null;
    if (!profile || profile.approval_status !== 'active' || !['customer', 'owner'].includes(profile.role)) {
      return json(403, { error: 'Only an active Customer account can create a checkout.' });
    }

    const body = JSON.parse(event.body || '{}');
    const { orderId, method, items = [], plan = 'full', total } = body;
    if (!/^J3M3-[0-9]+$/.test(String(orderId || ''))) return json(400, { error: 'Invalid order reference.' });
    const walletType = method === 'GCash' ? 'gcash' : method === 'Maya' ? 'paymaya' : null;
    if (!walletType) return json(400, { error: 'Only GCash and Maya are supported.' });
    if (!Array.isArray(items) || items.length < 1 || items.length > 50) return json(400, { error: 'Invalid order items.' });
    const ids = [...new Set(items.map(x => Number(x.id)).filter(x => Number.isInteger(x) && x > 0))];
    if (!ids.length || ids.length !== new Set(items.map(x => Number(x.id))).size) return json(400, { error: 'Invalid product IDs.' });

    const productQuery = ids.join(',');
    const productsResponse = await fetch(`${supabaseUrl}/rest/v1/products?id=in.(${productQuery})&select=id,name,price`, {
      headers: { apikey: serviceKey, authorization: `Bearer ${serviceKey}` }
    });
    if (!productsResponse.ok) return json(502, { error: 'Could not validate the store catalog. Run the latest Supabase schema.' });
    const products = await productsResponse.json();
    const byId = new Map(products.map(p => [Number(p.id), p]));
    if (ids.some(id => !byId.has(id))) return json(400, { error: 'One or more products are not in the current store catalog. Refresh the page and try again.' });
    let verifiedTotal = 0;
    for (const item of items) { const quantity = Number(item.quantity ?? 1); if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) return json(400, { error: 'Invalid item quantity.' }); verifiedTotal += Number(byId.get(Number(item.id)).price) * quantity; }
    if (!Number.isFinite(Number(total)) || Math.round(Number(total) * 100) !== Math.round(verifiedTotal * 100)) {
      return json(400, { error: 'The cart total changed. Refresh your cart and try again.' });
    }
    const expectedAmount = plan === 'down' ? Math.min(verifiedTotal, Math.max(1000, Math.ceil(verifiedTotal * 0.3))) : verifiedTotal;
    const amount = Number(body.amount);
    if (!Number.isFinite(amount) || Math.round(amount * 100) !== Math.round(expectedAmount * 100) || amount < 1 || amount > 100000) {
      return json(400, { error: 'Invalid payment amount. E-wallet checkout supports payments up to PHP 100,000 per transaction.' });
    }

    const origin = (process.env.SITE_URL || event.headers.origin || '').replace(/\/$/, '');
    if (!origin || !/^https:\/\//i.test(origin)) return json(400, { error: 'Set SITE_URL to your deployed HTTPS website in Netlify.' });
    const lineItems = items.map(item => ({
      name: String(byId.get(Number(item.id)).name).slice(0, 80),
      amount: Math.round(Number(byId.get(Number(item.id)).price) * 100),
      currency: 'PHP',
      quantity: Math.max(1, Math.min(99, Number(item.quantity ?? 1)))
    }));
    // For a partial downpayment, use a single order-level line item at the verified amount.
    const checkoutItems = plan === 'down'
      ? [{ name: `J3M3 order ${orderId} downpayment`, amount: Math.round(amount * 100), currency: 'PHP', quantity: 1 }]
      : lineItems;
    const payload = { data: { attributes: {
      line_items: checkoutItems,
      payment_method_types: [walletType],
      success_url: `${origin}/?payment=returned&order=${encodeURIComponent(orderId)}`,
      cancel_url: `${origin}/?payment=cancelled&order=${encodeURIComponent(orderId)}`,
      reference_number: String(orderId).slice(0, 36),
      send_email_receipt: true,
      metadata: { store: 'J3M3 Computer Store', order_id: String(orderId), selected_wallet: walletType, customer_id: user.id }
    } } };
    const response = await fetch('https://api.paymongo.com/v2/checkout_sessions', {
      method: 'POST',
      headers: {
        authorization: `Basic ${Buffer.from(`${secret}:`).toString('base64')}`,
        'content-type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) {
      const message = result?.errors?.[0]?.detail || result?.errors?.[0]?.code || 'PayMongo rejected the checkout request.';
      return json(response.status, { error: message });
    }
    const attrs = result?.data?.attributes || {};
    if (!attrs.checkout_url) return json(502, { error: 'PayMongo did not return a checkout URL.' });
    return json(200, { checkout_url: attrs.checkout_url, checkout_session_id: result.data.id });
  } catch (error) {
    return json(500, { error: error?.message || 'Unable to create PayMongo checkout.' });
  }
};
