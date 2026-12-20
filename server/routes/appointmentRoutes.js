import { Router } from 'express';
import {
  createAppointment,
  getAppointments,
} from '../controllers/appointmentController.js';
import { appointmentLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.route('/').get(getAppointments).post(appointmentLimiter, createAppointment);

export default router;
