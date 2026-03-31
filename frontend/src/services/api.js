const API_BASE = '/api';

function getToken() {
  return localStorage.getItem('synergia_token');
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || `Request failed with status ${res.status}`);
  }
  return data;
}

// Auth
export const auth = {
  login: (email, password) => request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (userData) => request('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
  me: () => request('/auth/me'),
};

// Weeks
export const weeks = {
  list: () => request('/weeks'),
  create: (data) => request('/weeks', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/weeks/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/weeks/${id}`, { method: 'DELETE' }),
};

// Entries
export const entries = {
  list: (weekId, sectionId) => {
    let url = `/entries?weekId=${weekId}`;
    if (sectionId) url += `&sectionId=${sectionId}`;
    return request(url);
  },
  create: (data) => request('/entries', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/entries/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/entries/${id}`, { method: 'DELETE' }),
};

// Reports
export const reports = {
  get: (weekId) => request(`/reports/${weekId}`),
};

// Users
export const users = {
  list: () => request('/users'),
  update: (id, data) => request(`/users/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/users/${id}`, { method: 'DELETE' }),
};
