import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

// Attach JWT on every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('agrigrow_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getMe: () => API.get('/auth/me'),
  updateProfile: (data) => API.put('/auth/me', data),
};

// Scan
export const scanAPI = {
  analyze: (formData) => API.post('/scan/analyze', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    timeout: 60000,
  }),
  getHistory: () => API.get('/scan/history'),
};

// Recommend
export const recommendAPI = {
  get: (data) => API.post('/recommend', data),
};

// Schemes
export const schemesAPI = {
  getAll: (params) => API.get('/schemes', { params }),
  checkEligibility: (data) => API.post('/schemes/check-eligibility', data),
};

// Community
export const communityAPI = {
  getFeed: (page = 1) => API.get(`/community/feed?page=${page}`),
  createPost: (formData) => API.post('/community/post', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  likePost: (id) => API.post(`/community/post/${id}/like`),
  addComment: (id, text) => API.post(`/community/post/${id}/comment`, { text }),
};

// Weather
export const weatherAPI = {
  get: (lat, lon) => API.get(`/weather/${lat}/${lon}`),
};

// Chat
export const chatAPI = {
  message: (message, history, language) => API.post('/chat/message', { message, history, language }),
  greet: (lang) => API.get(`/chat/greet?lang=${lang}`),
};

export default API;
