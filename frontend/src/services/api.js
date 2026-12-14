/**
 * API Service for PULAA∞ Creator Platform
 * Handles communication with Express / MongoDB Backend with robust fallbacks
 */

const isLocalHost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

const API_BASE =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD && !isLocalHost ? 'https://api.pulaaoo.com/api' : '/api');

const buildActorHeaders = (actor = {}) => {
  const headers = { 'Content-Type': 'application/json' };
  if (actor?.role) headers['X-Admin-Role'] = actor.role;
  if (actor?.name) headers['X-Admin-Name'] = actor.name;
  if (actor?.email) headers['X-Admin-Email'] = actor.email;
  return headers;
};

export const fetchHealth = async () => {
  try {
    const res = await fetch(`${API_BASE}/health`);
    return await res.json();
  } catch (err) {
    return { status: 'offline', error: err.message };
  }
};

export const fetchTalents = async (category = 'all') => {
  try {
    const res = await fetch(`${API_BASE}/talents?category=${encodeURIComponent(category)}`);
    const data = await res.json();
    return data.success ? data.data : [];
  } catch (err) {
    console.warn('API error fetching talents, using client fallback:', err);
    return [];
  }
};

export const fetchCaseStudies = async () => {
  try {
    const res = await fetch(`${API_BASE}/case-studies`);
    const data = await res.json();
    return data.success ? data.data : [];
  } catch (err) {
    console.warn('API error fetching case studies:', err);
    return [];
  }
};

export const submitBooking = async (bookingData) => {
  try {
    const res = await fetch(`${API_BASE}/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingData)
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Network error submitting brief', error: err.message };
  }
};

export const calculateShootAPI = async (shootParams) => {
  try {
    const res = await fetch(`${API_BASE}/shoots/calculate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(shootParams)
    });
    return await res.json();
  } catch (err) {
    return null;
  }
};

export const submitShootBookingAPI = async (shootData) => {
  try {
    const res = await fetch(`${API_BASE}/shoots`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(shootData)
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Network error', error: err.message };
  }
};

export const calculateScopeAPI = async (scopeParams) => {
  try {
    const res = await fetch(`${API_BASE}/calculator/calculate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(scopeParams)
    });
    return await res.json();
  } catch (err) {
    return null;
  }
};

export const saveScopeQuoteAPI = async (quoteData) => {
  try {
    const res = await fetch(`${API_BASE}/calculator/save-quote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(quoteData)
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Network error', error: err.message };
  }
};

export const fetchAdminBookings = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    if (filters.service) params.append('service', filters.service);
    if (filters.status) params.append('status', filters.status);
    if (filters.search) params.append('search', filters.search);

    const res = await fetch(`${API_BASE}/bookings?${params.toString()}`);
    return await res.json();
  } catch (err) {
    return { success: false, data: [] };
  }
};

export const updateBookingStatusAPI = async (id, status, estimatedBudget) => {
  try {
    const res = await fetch(`${API_BASE}/bookings/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, estimatedBudget })
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: err.message };
  }
};

export const deleteBookingAPI = async (id) => {
  try {
    const res = await fetch(`${API_BASE}/bookings/${id}`, {
      method: 'DELETE'
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: err.message };
  }
};

export const fetchBookingStatsAPI = async () => {
  try {
    const res = await fetch(`${API_BASE}/bookings/stats`);
    return await res.json();
  } catch (err) {
    return { success: false, data: null };
  }
};

/* ==========================================================
 * PULAAOO ZERO-TO-CREATOR MARKETPLACE SERVICES & ORDERS APIs
 * ========================================================== */

export const fetchServices = async () => {
  try {
    const res = await fetch(`${API_BASE}/services`);
    const data = await res.json();
    return data.success ? data.data : [];
  } catch (err) {
    console.warn('API error fetching services:', err);
    return [];
  }
};

export const updateServiceAPI = async (id, serviceData, actor = {}) => {
  try {
    const res = await fetch(`${API_BASE}/services/${id}`, {
      method: 'PUT',
      headers: buildActorHeaders(actor),
      body: JSON.stringify(serviceData)
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: err.message };
  }
};

export const fetchOrders = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    if (filters.creatorId) params.append('creatorId', filters.creatorId);
    if (filters.creatorEmail) params.append('creatorEmail', filters.creatorEmail);
    if (filters.status) params.append('status', filters.status);
    if (filters.search) params.append('search', filters.search);

    const res = await fetch(`${API_BASE}/orders?${params.toString()}`);
    const data = await res.json();
    return data.success ? data.data : [];
  } catch (err) {
    console.warn('API error fetching orders:', err);
    return [];
  }
};

export const fetchOrderById = async (id) => {
  try {
    const res = await fetch(`${API_BASE}/orders/${id}`);
    const data = await res.json();
    return data.success ? data.data : null;
  } catch (err) {
    return null;
  }
};

export const createOrderAPI = async (orderPayload) => {
  try {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload)
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Network error placing order', error: err.message };
  }
};

export const updateOrderStatusAPI = async (id, status, extra = {}, actor = {}) => {
  try {
    const res = await fetch(`${API_BASE}/orders/${id}/status`, {
      method: 'PATCH',
      headers: buildActorHeaders(actor),
      body: JSON.stringify({ status, ...extra })
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: err.message };
  }
};

export const assignOrderAPI = async (id, assignee, actor = {}) => {
  try {
    const res = await fetch(`${API_BASE}/orders/${id}/assign`, {
      method: 'PATCH',
      headers: buildActorHeaders(actor),
      body: JSON.stringify(assignee)
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: err.message };
  }
};

export const deliverOrderAPI = async (id, deliveryData, actor = {}) => {
  try {
    const res = await fetch(`${API_BASE}/orders/${id}/deliver`, {
      method: 'PATCH',
      headers: buildActorHeaders(actor),
      body: JSON.stringify(deliveryData)
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: err.message };
  }
};

export const addOrderMessageAPI = async (id, messageData, actor = {}) => {
  try {
    const res = await fetch(`${API_BASE}/orders/${id}/messages`, {
      method: 'POST',
      headers: buildActorHeaders(actor),
      body: JSON.stringify(messageData)
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: err.message };
  }
};

export const addOrderReviewAPI = async (id, reviewData) => {
  try {
    const res = await fetch(`${API_BASE}/orders/${id}/review`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reviewData)
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: err.message };
  }
};

export const registerCreatorAPI = async (creatorData) => {
  try {
    const res = await fetch(`${API_BASE}/creators/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(creatorData)
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: err.message };
  }
};

export const fetchCreatorsAPI = async () => {
  try {
    const res = await fetch(`${API_BASE}/creators`);
    const data = await res.json();
    return data.success ? data.data : [];
  } catch (err) {
    return [];
  }
};

export const updateCreatorProfileAPI = async (id, updates) => {
  try {
    const res = await fetch(`${API_BASE}/creators/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: err.message };
  }
};

export const validateCouponAPI = async (code, amount) => {
  try {
    const res = await fetch(`${API_BASE}/coupons/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, amount })
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Could not validate coupon' };
  }
};

export const askAICoachAPI = async (message, creator = null, history = []) => {
  try {
    const res = await fetch(`${API_BASE}/ai/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, creator, history })
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Could not reach AI Coach' };
  }
};

export const sendGmailOtpAPI = async (payload) => {
  try {
    const res = await fetch(`${API_BASE}/creators/send-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Network error sending OTP' };
  }
};

export const verifyGmailOtpAPI = async (payload) => {
  try {
    const res = await fetch(`${API_BASE}/creators/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Network error verifying OTP' };
  }
};

/* ==========================================================
 * ADMIN RBAC, AUDIT LOGS & STAFF ACCOUNT MANAGEMENT
 * ========================================================== */

export const fetchAuditLogsAPI = async (filters = {}, actor = {}) => {
  try {
    const params = new URLSearchParams();
    if (filters.role && filters.role !== 'all') params.append('role', filters.role);
    if (filters.action && filters.action !== 'all') params.append('action', filters.action);
    const res = await fetch(`${API_BASE}/admin/audit-logs?${params.toString()}`, {
      headers: buildActorHeaders(actor)
    });
    return await res.json();
  } catch (err) {
    return { success: false, data: [], message: err.message };
  }
};

export const fetchStaffAccountsAPI = async (actor = {}) => {
  try {
    const res = await fetch(`${API_BASE}/admin/staff`, {
      headers: buildActorHeaders(actor)
    });
    return await res.json();
  } catch (err) {
    return { success: false, data: [], message: err.message };
  }
};

export const createStaffAccountAPI = async (staffPayload, actor = {}) => {
  try {
    const res = await fetch(`${API_BASE}/admin/staff`, {
      method: 'POST',
      headers: buildActorHeaders(actor),
      body: JSON.stringify(staffPayload)
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: err.message };
  }
};

export const updateStaffAccountAPI = async (id, updates, actor = {}) => {
  try {
    const res = await fetch(`${API_BASE}/admin/staff/${id}`, {
      method: 'PATCH',
      headers: buildActorHeaders(actor),
      body: JSON.stringify(updates)
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: err.message };
  }
};

export const deleteStaffAccountAPI = async (id, actor = {}) => {
  try {
    const res = await fetch(`${API_BASE}/admin/staff/${id}`, {
      method: 'DELETE',
      headers: buildActorHeaders(actor)
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: err.message };
  }
};

// Working with Pulaaoo — Editor Portal APIs
export const registerEditorAPI = async (payload) => {
  try {
    const res = await fetch(`${API_BASE}/editors/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: err.message };
  }
};

export const fetchEditorProfileAPI = async (email) => {
  try {
    const res = await fetch(`${API_BASE}/editors/profile?email=${encodeURIComponent(email)}`);
    return await res.json();
  } catch (err) {
    return { success: false, message: err.message };
  }
};

export const fetchEditorWorkPoolAPI = async () => {
  try {
    const res = await fetch(`${API_BASE}/editors/work-pool`);
    return await res.json();
  } catch (err) {
    return { success: false, data: [], message: err.message };
  }
};

export const claimOrderAsEditorAPI = async (orderId, editor) => {
  try {
    const res = await fetch(`${API_BASE}/editors/claim-order/${encodeURIComponent(orderId)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ editorName: editor.name, editorEmail: editor.email })
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: err.message };
  }
};

export const deliverOrderAsEditorAPI = async (orderId, payload) => {
  try {
    const res = await fetch(`${API_BASE}/editors/deliver-order/${encodeURIComponent(orderId)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: err.message };
  }
};

export const createRazorpayOrderAPI = async ({ amount, currency = 'INR', receipt, notes = {} }) => {
  try {
    const res = await fetch(`${API_BASE}/payments/create-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount, currency, receipt, notes })
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: err.message };
  }
};

export const verifyRazorpayPaymentAPI = async (payload) => {
  try {
    const res = await fetch(`${API_BASE}/payments/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return await res.json();
  } catch (err) {
    return { success: false, verified: false, message: err.message };
  }
};
