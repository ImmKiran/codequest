const crypto = require('crypto');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const parsedBody =
      typeof req.body === 'string'
        ? JSON.parse(req.body || '{}')
        : (req.body || {});

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      email,
      phone,
      amount,
    } = parsedBody;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !email) {
      return res.status(400).json({ error: 'Missing required payment details or email' });
    }

    const keySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
    let supabaseUrl = (process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
    const serviceRoleKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();

    if (supabaseUrl && !/^https?:\/\//i.test(supabaseUrl)) {
      supabaseUrl = `https://${supabaseUrl}`;
    }

    if (!keySecret) {
      return res.status(500).json({ error: 'Missing RAZORPAY_KEY_SECRET in Vercel Environment Variables.' });
    }

    if (!supabaseUrl || !serviceRoleKey) {
      return res.status(500).json({ error: 'Missing Supabase credentials in Vercel Environment Variables.' });
    }

    // 1. Verify Razorpay signature using HMAC SHA256
    const payload = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedHex = crypto
      .createHmac('sha256', keySecret)
      .update(payload)
      .digest('hex');

    const expectedBuf = Buffer.from(expectedHex, 'utf8');
    const receivedBuf = Buffer.from(String(razorpay_signature), 'utf8');

    if (
      expectedBuf.length !== receivedBuf.length ||
      !crypto.timingSafeEqual(expectedBuf, receivedBuf)
    ) {
      return res.status(400).json({ error: 'Invalid payment signature' });
    }

    // 2. Upsert student into Supabase pro_users via PostgREST
    const normalizedEmail = email.trim().toLowerCase();
    const upsertUrl = `${supabaseUrl}/rest/v1/pro_users?on_conflict=email`;

    let dbResponse;
    try {
      dbResponse = await fetch(upsertUrl, {
        method: 'POST',
        headers: {
          apikey: serviceRoleKey,
          Authorization: `Bearer ${serviceRoleKey}`,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates,return=minimal',
        },
        body: JSON.stringify([
          {
            email: normalizedEmail,
            phone: phone || null,
            is_pro: true,
            razorpay_order_id,
            razorpay_payment_id,
            amount: amount || 14900,
          },
        ]),
      });
    } catch (fetchErr) {
      let host = null;
      try {
        host = new URL(upsertUrl).host;
      } catch (_) {
        host = upsertUrl;
      }

      return res.status(500).json({
        error: `Supabase fetch failed: ${fetchErr.message}`,
        code: fetchErr.cause?.code || null,
        cause: fetchErr.cause?.message || null,
        host,
        keyPrefix: serviceRoleKey.slice(0, 10),
      });
    }

    if (!dbResponse.ok) {
      const errText = await dbResponse.text();
      return res.status(500).json({
        error: `Supabase upsert failed (${dbResponse.status}): ${errText || 'Unknown error'}`,
        keyPrefix: serviceRoleKey.slice(0, 10),
      });
    }

    return res.status(200).json({ success: true, is_pro: true });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Verification failed' });
  }
};
