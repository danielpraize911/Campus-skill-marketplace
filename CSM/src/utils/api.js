// API Configuration and Service Layer
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Helper function to get token from localStorage
const getToken = () => {
  return localStorage.getItem("token");
};

// Helper function to set token
const setToken = (token) => {
  if (token) {
    localStorage.setItem("token", token);
  } else {
    localStorage.removeItem("token");
  }
};

// Helper function to make API calls with auth
const apiCall = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  // Add token if available
  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    // Handle non-JSON responses
    const contentType = response.headers.get("content-type");
    const data = contentType?.includes("application/json")
      ? await response.json()
      : await response.text();

    if (!response.ok) {
      throw {
        status: response.status,
        message: data?.error || data?.message || "An error occurred",
        data,
      };
    }

    return data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

// ============ AUTHENTICATION ENDPOINTS ============

export const authAPI = {
  register: (formData) =>
    apiCall("/auth/register", {
      method: "POST",
      body: JSON.stringify(formData),
    }),

  login: (email, password) =>
    apiCall("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  getMe: () => apiCall("/auth/me", { method: "GET" }),

  logout: () => apiCall("/auth/logout", { method: "POST" }),
};

// ============ USER ENDPOINTS ============

export const userAPI = {
  getAll: () => apiCall("/users", { method: "GET" }),

  getById: (id) => apiCall(`/users/${id}`, { method: "GET" }),

  getProfile: (userId) =>
    apiCall(`/users/profile/${userId}`, { method: "GET" }),

  getByRole: (role) => apiCall(`/users/role/${role}`, { method: "GET" }),

  getTopRated: () => apiCall("/users/top/rated", { method: "GET" }),

  update: (id, data) =>
    apiCall(`/users/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  delete: (id) => apiCall(`/users/${id}`, { method: "DELETE" }),

  updateRating: (id, newRating) =>
    apiCall(`/users/${id}/rating`, {
      method: "PUT",
      body: JSON.stringify({ newRating }),
    }),
};

// ============ JOB ENDPOINTS ============

export const jobAPI = {
  getAll: (filters = {}) => {
    const query = new URLSearchParams(filters).toString();
    return apiCall(`/jobs${query ? `?${query}` : ""}`, { method: "GET" });
  },

  getById: (id) => apiCall(`/jobs/${id}`, { method: "GET" }),

  create: (data) =>
    apiCall("/jobs", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id, data) =>
    apiCall(`/jobs/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  delete: (id) => apiCall(`/jobs/${id}`, { method: "DELETE" }),

  apply: (jobId, coverLetter) =>
    apiCall(`/jobs/${jobId}/apply`, {
      method: "POST",
      body: JSON.stringify({ coverLetter }),
    }),

  acceptApplication: (jobId, applicationId) =>
    apiCall(`/jobs/${jobId}/accept/${applicationId}`, {
      method: "PUT",
    }),

  getByClient: (clientId) =>
    apiCall(`/jobs/client/${clientId}`, { method: "GET" }),

  getByUser: (userId) => apiCall(`/jobs/client/${userId}`, { method: "GET" }),
};

// ============ MESSAGE ENDPOINTS ============

export const messageAPI = {
  getConversations: () =>
    apiCall("/messages/conversations/list", { method: "GET" }),

  getConversation: (userId) =>
    apiCall(`/messages/${userId}`, { method: "GET" }),

  getMessage: (id) => apiCall(`/messages/${id}`, { method: "GET" }),

  send: (receiver, content, jobReference = null) =>
    apiCall("/messages", {
      method: "POST",
      body: JSON.stringify({ receiver, content, jobReference }),
    }),

  markAsRead: (id) =>
    apiCall(`/messages/${id}/read`, {
      method: "PUT",
    }),

  delete: (id) => apiCall(`/messages/${id}`, { method: "DELETE" }),

  getUnreadCount: () => apiCall("/messages/unread/count", { method: "GET" }),
};

// ============ TRANSACTION ENDPOINTS ============

export const transactionAPI = {
  getAll: () => apiCall("/transactions", { method: "GET" }),

  getById: (id) => apiCall(`/transactions/${id}`, { method: "GET" }),

  create: (data) =>
    apiCall("/transactions", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  updateStatus: (id, status) =>
    apiCall(`/transactions/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    }),

  getByClient: (clientId) =>
    apiCall(`/transactions/client/${clientId}`, { method: "GET" }),

  getByStudent: (studentId) =>
    apiCall(`/transactions/student/${studentId}`, { method: "GET" }),

  getStats: () => apiCall("/transactions/stats", { method: "GET" }),

  cancel: (id) =>
    apiCall(`/transactions/${id}/cancel`, {
      method: "PUT",
    }),
};

// ============ TOKEN MANAGEMENT ============

export const tokenManager = {
  setToken,
  getToken,
  removeToken: () => setToken(null),
  isAuthenticated: () => !!getToken(),
};

// Export everything as default
export default {
  auth: authAPI,
  users: userAPI,
  jobs: jobAPI,
  messages: messageAPI,
  transactions: transactionAPI,
  tokens: tokenManager,
};
