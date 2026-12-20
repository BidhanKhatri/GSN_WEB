import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong while contacting the server.';
    return Promise.reject(new Error(message));
  }
);

// Health
export const checkApiHealth = async () => {
  const { data } = await api.get('/health');
  return data;
};

// Inquiries
export const getInquiries = async () => {
  const { data } = await api.get('/inquiries');
  return data;
};

export const createInquiry = async (payload) => {
  const { data } = await api.post('/inquiries', payload);
  return data;
};

// Counseling Appointments
export const getAppointments = async (status) => {
  const { data } = await api.get('/appointments', {
    params: status ? { status } : undefined,
  });
  return data;
};

export const createAppointment = async (payload) => {
  const { data } = await api.post('/appointments', payload);
  return data;
};

// Blog Posts / Study Guides
export const getPosts = async (category) => {
  const { data } = await api.get('/posts', {
    params: category && category !== 'All' ? { category } : undefined,
  });
  return data;
};

export const getPostBySlug = async (slug) => {
  const { data } = await api.get(`/posts/${slug}`);
  return data;
};

export const createPost = async (payload) => {
  const { data } = await api.post('/posts', payload);
  return data;
};

export default api;
