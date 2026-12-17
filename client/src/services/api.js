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

export const checkApiHealth = async () => {
  const { data } = await api.get('/health');
  return data;
};

export const getInquiries = async () => {
  const { data } = await api.get('/inquiries');
  return data;
};

export const createInquiry = async (payload) => {
  const { data } = await api.post('/inquiries', payload);
  return data;
};

export default api;
