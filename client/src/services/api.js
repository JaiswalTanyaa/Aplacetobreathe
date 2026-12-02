const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function requestJson(url, options = {}) {
  const res = await fetch(url, options);
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  if (!res.ok) {
    const err = new Error(data?.error || data?.message || `Request failed (${res.status})`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export const api = {
  // Health
  async getHealth() {
    return requestJson(`${API_BASE}/health`);
  },

  // Auth (Firebase status / session sync)
  async getAuthStatus() {
    return requestJson(`${API_BASE}/auth/status`);
  },

  async syncSession(payload) {
    return requestJson(`${API_BASE}/auth/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  },

  // Therapists
  async getTherapists() {
    return requestJson(`${API_BASE}/therapists`);
  },

  async createTherapist(data) {
    return requestJson(`${API_BASE}/therapists`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  },

  async deleteTherapist(id) {
    return requestJson(`${API_BASE}/therapists/${id}`, {
      method: 'DELETE',
    });
  },

  // Bookings
  async getBookings() {
    return requestJson(`${API_BASE}/bookings`);
  },

  async createBooking(bookingData) {
    return requestJson(`${API_BASE}/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingData),
    });
  },

  async cancelBooking(id) {
    return requestJson(`${API_BASE}/bookings/${id}`, {
      method: 'DELETE',
    });
  },

  // Journal
  async getJournalEntries() {
    return requestJson(`${API_BASE}/journal`);
  },

  async createJournalEntry(entryData) {
    return requestJson(`${API_BASE}/journal`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entryData),
    });
  },

  async deleteJournalEntry(id) {
    return requestJson(`${API_BASE}/journal/${id}`, {
      method: 'DELETE',
    });
  },

  // Community
  async getCommunityPosts(category = 'All') {
    const query = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
    return requestJson(`${API_BASE}/community${query}`);
  },

  async createCommunityPost(postData) {
    return requestJson(`${API_BASE}/community`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(postData),
    });
  },

  async likePost(id) {
    return requestJson(`${API_BASE}/community/${id}/like`, {
      method: 'POST',
    });
  },
};
