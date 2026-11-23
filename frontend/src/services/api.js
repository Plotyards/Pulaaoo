/**
 * API Service for PULAA∞ Creator Platform
 * Handles communication with Express / MongoDB Backend with robust fallbacks
 */

const API_BASE = '/api';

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
