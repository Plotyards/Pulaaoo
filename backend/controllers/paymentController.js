import crypto from 'crypto';
import Razorpay from 'razorpay';

let cachedInstance = null;
let cachedKeyId = '';

const getRazorpayCredentials = () => ({
  keyId: (process.env.RAZORPAY_KEY_ID || '').trim(),
  keySecret: (process.env.RAZORPAY_KEY_SECRET || '').trim()
});

export const getRazorpayInstance = () => {
  const { keyId, keySecret } = getRazorpayCredentials();
  if (!keyId || !keySecret) return null;

  if (!cachedInstance || cachedKeyId !== keyId) {
    cachedInstance = new Razorpay({
      key_id: keyId,
      key_secret: keySecret
    });
    cachedKeyId = keyId;
  }
  return cachedInstance;
};

/**
 * Verifies a Razorpay checkout signature using HMAC-SHA256 in constant time.
 */
export const verifyRazorpaySignature = ({ razorpay_order_id, razorpay_payment_id, razorpay_signature }) => {
  const { keySecret } = getRazorpayCredentials();
  if (!keySecret || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return false;
  }

  const expected = crypto
    .createHmac('sha256', keySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  const actualBuf = Buffer.from(String(razorpay_signature), 'utf8');
  if (expectedBuf.length !== actualBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
};

export const getPaymentConfig = (req, res) => {
  const { keyId, keySecret } = getRazorpayCredentials();
  const configured = Boolean(keyId && keySecret);
  return res.json({
    success: true,
    configured,
    keyId: configured ? keyId : '',
    mode: keyId.startsWith('rzp_live_') ? 'live' : 'test'
  });
};

export const createRazorpayOrder = async (req, res) => {
  try {
    const razorpay = getRazorpayInstance();
    if (!razorpay) {
      return res.status(503).json({
        success: false,
        message: 'Razorpay is not configured on the server.'
      });
    }

    const { amount, currency = 'INR', receipt, notes = {} } = req.body;
    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Valid positive payment amount (INR) is required.'
      });
    }

    const amountInPaise = Math.round(numericAmount * 100);
    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency,
      receipt: receipt || `pulaaoo_${Date.now()}`,
      notes: {
        platform: 'PULAAOO',
        ...notes
      }
    });

    const { keyId } = getRazorpayCredentials();
    return res.status(201).json({
      success: true,
      data: {
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        receipt: order.receipt,
        keyId
      }
    });
  } catch (err) {
    console.error('Razorpay createOrder error:', err);
    return res.status(500).json({
      success: false,
      message: err?.error?.description || err.message || 'Failed to initiate Razorpay payment'
    });
  }
};

export const verifyRazorpayPayment = (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {};

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({
      success: false,
      verified: false,
      message: 'Missing Razorpay payment verification fields'
    });
  }

  const isValid = verifyRazorpaySignature({
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature
  });

  if (!isValid) {
    return res.status(400).json({
      success: false,
      verified: false,
      message: 'Invalid Razorpay payment signature'
    });
  }

  return res.json({
    success: true,
    verified: true,
    orderId: razorpay_order_id,
    paymentId: razorpay_payment_id
  });
};
