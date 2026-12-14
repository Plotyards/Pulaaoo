import { createRazorpayOrderAPI, verifyRazorpayPaymentAPI } from '../services/api';

const RAZORPAY_SCRIPT_URL = 'https://checkout.razorpay.com/v1/checkout.js';

const loadRazorpayScript = () => {
  if (typeof window !== 'undefined' && window.Razorpay) {
    return Promise.resolve(true);
  }
  return new Promise((resolve) => {
    const existing = document.querySelector(`script[src="${RAZORPAY_SCRIPT_URL}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve(Boolean(window.Razorpay)), { once: true });
      existing.addEventListener('error', () => resolve(false), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = RAZORPAY_SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

/**
 * Initiates a Razorpay Checkout payment, verifies the signature on the backend,
 * and resolves with the verified Razorpay payment details.
 */
export const openRazorpayCheckout = async ({
  amount,
  description,
  prefill = {},
  notes = {}
}) => {
  const scriptLoaded = await loadRazorpayScript();
  if (!scriptLoaded || !window.Razorpay) {
    throw new Error('Could not load Razorpay Checkout. Please check your internet connection.');
  }

  const orderRes = await createRazorpayOrderAPI({ amount, notes });
  if (!orderRes?.success || !orderRes?.data?.orderId) {
    throw new Error(orderRes?.message || 'Unable to create Razorpay order');
  }

  const { orderId, amount: amountPaise, currency, keyId } = orderRes.data;

  return new Promise((resolve, reject) => {
    const options = {
      key: keyId,
      amount: amountPaise,
      currency: currency || 'INR',
      name: 'PULAA∞',
      description: description || 'Creator Execution Service',
      order_id: orderId,
      prefill: {
        name: prefill.name || '',
        email: prefill.email || '',
        contact: prefill.contact || ''
      },
      notes,
      theme: {
        color: '#B8F500'
      },
      handler: async (response) => {
        try {
          const verifyRes = await verifyRazorpayPaymentAPI({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature
          });
          if (!verifyRes?.success || !verifyRes?.verified) {
            reject(new Error(verifyRes?.message || 'Payment verification failed'));
            return;
          }
          resolve({
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature
          });
        } catch (err) {
          reject(new Error(err?.message || 'Payment verification error'));
        }
      },
      modal: {
        ondismiss: () => {
          reject(new Error('Payment cancelled'));
        }
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.on('payment.failed', (resp) => {
      reject(new Error(resp?.error?.description || 'Payment failed'));
    });
    rzp.open();
  });
};
