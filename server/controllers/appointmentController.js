import mongoose from 'mongoose';
import { z } from 'zod';
import Appointment from '../models/Appointment.js';
import { sendAppointmentEmails } from '../utils/mailer.js';

const createAppointmentSchema = z.object({
  studentName: z
    .string({ required_error: 'Student name is required' })
    .trim()
    .min(2, 'Student name must be at least 2 characters')
    .max(100, 'Student name cannot exceed 100 characters'),
  email: z
    .string({ required_error: 'Email is required' })
    .trim()
    .email('Please provide a valid email address'),
  phone: z
    .string({ required_error: 'Phone number is required' })
    .trim()
    .min(7, 'Please provide a valid phone number')
    .max(20, 'Phone number is too long'),
  preferredDate: z
    .string({ required_error: 'Preferred date is required' })
    .refine((value) => !Number.isNaN(Date.parse(value)), {
      message: 'Preferred date must be a valid date',
    })
    .refine(
      (value) => {
        const chosen = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return chosen >= today;
      },
      { message: 'Preferred date cannot be in the past' }
    ),
  timeSlot: z.enum(
    [
      '09:30 AM - 10:15 AM',
      '11:00 AM - 11:45 AM',
      '01:00 PM - 01:45 PM',
      '02:30 PM - 03:15 PM',
      '04:00 PM - 04:45 PM',
    ],
    { errorMap: () => ({ message: 'Please select a valid counseling time slot' }) }
  ),
  programInterest: z
    .enum([
      'Study in Japan (Language School)',
      'Study in Japan (University / Vocational)',
      'JLPT N5 Language Classes',
      'Study in Japan + JLPT N5 Combo',
    ])
    .default('Study in Japan + JLPT N5 Combo'),
  intakeTarget: z
    .enum(['July 2027', 'October 2027', 'April 2028', 'Not Decided Yet'])
    .default('July 2027'),
  notes: z.string().trim().max(1000, 'Notes cannot exceed 1000 characters').optional().default(''),
});

const ensureDbConnected = (res) => {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({
      success: false,
      message:
        'Database is not connected. Start MongoDB or configure MONGO_URI in server/.env.',
    });
    return false;
  }
  return true;
};

/**
 * @desc    List counseling appointments
 * @route   GET /api/appointments
 * @access  Public (add admin auth middleware before exposing publicly in production)
 */
export const getAppointments = async (req, res, next) => {
  if (!ensureDbConnected(res)) return;

  try {
    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }

    const appointments = await Appointment.find(filter).sort({
      preferredDate: 1,
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Book a counseling appointment & send confirmation emails
 * @route   POST /api/appointments
 * @access  Public (rate-limited)
 */
export const createAppointment = async (req, res, next) => {
  if (!ensureDbConnected(res)) return;

  try {
    const parsed = createAppointmentSchema.safeParse(req.body);
    if (!parsed.success) {
      const errorMessages = parsed.error.issues.map((issue) => issue.message);
      return res.status(400).json({
        success: false,
        message: errorMessages.join(', '),
        errors: parsed.error.flatten().fieldErrors,
      });
    }

    const payload = {
      ...parsed.data,
      preferredDate: new Date(parsed.data.preferredDate),
    };

    const appointment = await Appointment.create(payload);

    let emailStatus = { sent: false, skipped: true };
    try {
      emailStatus = await sendAppointmentEmails(appointment);
    } catch (mailError) {
      console.error('[Appointments] Email dispatch failed:', mailError.message);
      emailStatus = { sent: false, skipped: false, error: mailError.message };
    }

    res.status(201).json({
      success: true,
      message:
        'Your counseling appointment is booked! Our Putalisadak team looks forward to meeting you.',
      data: appointment,
      emailStatus,
    });
  } catch (error) {
    next(error);
  }
};
