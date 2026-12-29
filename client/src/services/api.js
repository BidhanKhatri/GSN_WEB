import axios from 'axios';
import { starterGuides } from '../data/starterGuides.js';

export const EXTERNAL_CONTACT = {
  googleFormUrl:
    import.meta.env.VITE_COUNSELING_FORM_URL ||
    'https://forms.gle/QKPg4vcGMQegK7jt6',
  whatsappUrl:
    import.meta.env.VITE_WHATSAPP_URL || 'https://wa.me/9779744462547',
  whatsappDisplay: '+977 974-4462547',
  primaryEmail: 'info@globalstudynetwork.edu.np',
  secondaryEmail: 'globalstudy005@gmail.com',
  address: 'Putalisadak-28, Adwait Marg, Kathmandu, Nepal',
};

const rawApiUrl = (import.meta.env.VITE_API_URL || '').trim();
const isLocalhostUrl = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(
  rawApiUrl
);

/**
 * Resolve API base URL safely:
 * - In local Vite dev (`import.meta.env.DEV`), uses VITE_API_URL or defaults to http://localhost:5001/api.
 * - In production / Vercel builds, uses VITE_API_URL only when it is a non-localhost hosted URL;
 *   otherwise falls back cleanly to static demo mode (starter guides + Google Form & WhatsApp CTAs).
 */
export const API_BASE_URL = import.meta.env.DEV
  ? rawApiUrl || 'http://localhost:5001/api'
  : isLocalhostUrl
    ? ''
    : rawApiUrl;

export const IS_DEMO_MODE =
  !API_BASE_URL || String(import.meta.env.VITE_DEMO_MODE).toLowerCase() === 'true';

const api = axios.create({
  baseURL: API_BASE_URL || undefined,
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
    const wrapped = new Error(message);
    wrapped.isNetworkError = !error.response;
    return Promise.reject(wrapped);
  }
);

function buildDemoInquiryResponse(payload) {
  return {
    success: true,
    demo: true,
    message:
      'Preview submission recorded locally. For live counseling confirmation, please submit our Google Form or message us on WhatsApp (+977 974-4462547).',
    data: {
      ...payload,
      _id: `demo-inq-${Date.now()}`,
      createdAt: new Date().toISOString(),
    },
  };
}

function buildDemoAppointmentResponse(payload) {
  return {
    success: true,
    demo: true,
    message:
      'Preview booking recorded locally. To confirm your Putalisadak-28 counseling slot right away, please submit our Google Form or message us on WhatsApp (+977 974-4462547).',
    data: {
      ...payload,
      _id: `demo-apt-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    },
  };
}

// Health
export const checkApiHealth = async () => {
  if (IS_DEMO_MODE) {
    return { status: 'demo', message: 'Running in static demo mode (no backend configured).' };
  }
  const { data } = await api.get('/health');
  return data;
};

// Inquiries
export const getInquiries = async () => {
  if (IS_DEMO_MODE) return { success: true, demo: true, data: [] };
  const { data } = await api.get('/inquiries');
  return data;
};

export const createInquiry = async (payload) => {
  if (IS_DEMO_MODE) {
    return buildDemoInquiryResponse(payload);
  }
  try {
    const { data } = await api.post('/inquiries', payload);
    return data;
  } catch (error) {
    if (error.isNetworkError && !import.meta.env.DEV) {
      return buildDemoInquiryResponse(payload);
    }
    throw error;
  }
};

// Counseling Appointments
export const getAppointments = async (status) => {
  if (IS_DEMO_MODE) return { success: true, demo: true, data: [] };
  const { data } = await api.get('/appointments', {
    params: status ? { status } : undefined,
  });
  return data;
};

export const createAppointment = async (payload) => {
  if (IS_DEMO_MODE) {
    return buildDemoAppointmentResponse(payload);
  }
  try {
    const { data } = await api.post('/appointments', payload);
    return data;
  } catch (error) {
    if (error.isNetworkError && !import.meta.env.DEV) {
      return buildDemoAppointmentResponse(payload);
    }
    throw error;
  }
};

// Blog Posts / Study Guides
export const getPosts = async (category) => {
  if (IS_DEMO_MODE) {
    const filtered =
      category && category !== 'All'
        ? starterGuides.filter((item) => item.category === category)
        : starterGuides;
    return { success: true, demo: true, data: filtered };
  }
  const { data } = await api.get('/posts', {
    params: category && category !== 'All' ? { category } : undefined,
  });
  return data;
};

export const getPostBySlug = async (slug) => {
  if (IS_DEMO_MODE) {
    const found = starterGuides.find((item) => item.slug === slug);
    if (!found) throw new Error('The requested study guide could not be found.');
    return { success: true, demo: true, data: found };
  }
  const { data } = await api.get(`/posts/${slug}`);
  return data;
};

export const createPost = async (payload) => {
  if (IS_DEMO_MODE) {
    return {
      success: true,
      demo: true,
      message: 'Demo mode is read-only for blog posts.',
      data: payload,
    };
  }
  const { data } = await api.post('/posts', payload);
  return data;
};

export default api;
