const crypto = require('crypto');
const { createClient } = require('@supabase/supabase-js');

module.exports = async (req, res) =>
{
  if (req.method !== 'POST')
  {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try
  {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      email,
      phone,
      amount,
    } = req.body || {};

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !email)
    {
      return res.status(400).json({ error: 'Missing required payment details or email' });
    }

    // 1. Verify Razorpay signature using HMAC SHA256
    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest('hex');

    if (expectedSignature !== razorpay_signature)
    {
      return res.status(400).json({ error: 'Invalid payment signature' });
    }

    // 2. Signature is genuine — save the student in Supabase pro_users table
    const supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    const { error: dbError } = await supabase
      .from('pro_users')
      .upsert(
        {
          email: email.trim().toLowerCase(),
          phone: phone || null,
          is_pro: true,
          razorpay_order_id,
          razorpay_payment_id,
          amount: amount || 14900,
        },
        { onConflict: 'email' }
      );

    if (dbError)
    {
      throw new Error(dbError.message);
    }

    return res.status(200).json({ success: true, is_pro: true });
  } catch (err)
  {
    return res.status(500).json({ error: err.message || 'Verification failed' });
  }
};