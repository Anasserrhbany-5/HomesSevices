const BASE_URL = '/api';

const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  const defaultHeaders = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...(options.headers || {}),
    },
  };

  if (!token && !['login', 'register', 'public/stats'].includes(endpoint)) {
    throw new Error('Authorization token missing; user needs login');
  }

  const response = await fetch(`${BASE_URL}/${endpoint}`, config);
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    let data;
    try {
      data = await response.json();
    } catch {
      const bodyText = await response.text();
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status} - ${bodyText.trim().slice(0, 300)}`);
      }
      throw new Error(`Invalid JSON response: ${bodyText.trim().slice(0, 300)}`);
    }
    if (!response.ok) {
      if (response.status === 401 && data.error === 'Invalid token') {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        window.location.reload();
      }
      throw new Error(data.error || `HTTP error! status: ${response.status}`);
    }
    return data;
  } else {
    const text = await response.text();
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status} - ${text.substring(0, 100)}`);
    }
    return text;
  }
};

export const login = (data) => apiRequest('login', { method: 'POST', body: JSON.stringify(data) });
export const register = (data) => apiRequest('register', { method: 'POST', body: JSON.stringify(data) });
export const getRequests = () => apiRequest('client/requests');
export const createRequest = (data) => apiRequest('client/requests', { method: 'POST', body: JSON.stringify(data) });
export const getStats = () => apiRequest('worker/stats');
export const getPublicStats = async () => {
  const response = await fetch(`${BASE_URL}/public/stats`, {
    headers: {
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};
export const getUsers = () => apiRequest('users');
export const updateUser = (id, data) => apiRequest(`users/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteUser = (id) => apiRequest(`users/${id}`, { method: 'DELETE' });
export const getServices = () => apiRequest('services');
export const createService = (data) => apiRequest('admin/services', { method: 'POST', body: JSON.stringify(data) });
export const updateService = (id, data) => apiRequest(`admin/services/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteService = (id) => apiRequest(`admin/services/${id}`, { method: 'DELETE' });
export const getAdminJobs = () => apiRequest('admin/jobs');
export const getAvailableJobs = () => apiRequest('jobs/available');
export const getAssignedJobs = () => apiRequest('worker/jobs/assigned');
export const acceptJob = (id) => apiRequest('jobs/accept', { method: 'POST', body: JSON.stringify({ id }) });
export const rejectJob = (id) => apiRequest('jobs/reject', { method: 'POST', body: JSON.stringify({ id }) });
export const updateJobStatus = (id, status) => apiRequest('jobs/status', { method: 'PUT', body: JSON.stringify({ id, status }) });
export const getConversations = () => apiRequest('chat');
export const getMessages = (userId) => apiRequest(`messages/${userId}`);
export const sendMessage = (receiver_id, message) => apiRequest('messages', { method: 'POST', body: JSON.stringify({ receiver_id, message }) });
export const getWorkers = () => apiRequest('workers');
export const getWorkerReviews = () => apiRequest('worker/reviews');
export const getNotifications = () => apiRequest('notifications');
export const getUnreadNotificationCount = () => apiRequest('notifications/unread-count');
export const markNotificationAsRead = (id) => apiRequest(`notifications/${id}`, { method: 'PUT' });
export const markAllNotificationsAsRead = () => apiRequest('notifications/mark-all-read', { method: 'PUT' });
export const deleteNotification = (id) => apiRequest(`notifications/${id}`, { method: 'DELETE' });
export const createReview = (data) => apiRequest('reviews', { method: 'POST', body: JSON.stringify(data) });
export const updateProfile = (data) => apiRequest('profile', { method: 'PUT', body: JSON.stringify(data) });
export const changePassword = (data) => apiRequest('change-password', { method: 'POST', body: JSON.stringify(data) });
export const sendSupportEmail = (data) => apiRequest('support/send-email', { method: 'POST', body: JSON.stringify(data) });
export const getRevenueStats = () => apiRequest('revenue/stats');
export const getWorkerRevenueStats = () => apiRequest('revenue/worker-stats');
export const updatePlatformFee = (fee) => apiRequest('revenue/platform-fee', { method: 'PUT', body: JSON.stringify({ fee }) });

export default apiRequest;
