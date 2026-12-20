import { rateLimit } from 'express-rate-limit';

const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000;
const maxRequests = Number(process.env.RATE_LIMIT_MAX_REQUESTS) || 10;

/**
 * Rate limiter for public counseling appointment bookings
 */
export const appointmentLimiter = rateLimit({
  windowMs,
  max: maxRequests,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message:
      'Too many appointment requests from this IP. Please try again after 15 minutes.',
  },
});

/**
 * General write limiter for public POST endpoints (posts, inquiries)
 */
export const apiWriteLimiter = rateLimit({
  windowMs,
  max: maxRequests * 3,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests from this IP. Please slow down and try again shortly.',
  },
});
