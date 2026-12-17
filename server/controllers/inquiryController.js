import mongoose from 'mongoose';
import Inquiry from '../models/Inquiry.js';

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
 * @desc    Fetch all student counseling inquiries (newest first)
 * @route   GET /api/inquiries
 * @access  Public (restrict with auth middleware before admin deployment)
 */
export const getInquiries = async (req, res, next) => {
  if (!ensureDbConnected(res)) return;

  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: inquiries.length,
      data: inquiries,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new student counseling inquiry
 * @route   POST /api/inquiries
 * @access  Public
 */
export const createInquiry = async (req, res, next) => {
  if (!ensureDbConnected(res)) return;

  try {
    const { name, email, phone, targetIntake, courseInterest, message } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and phone number are required.',
      });
    }

    const inquiry = await Inquiry.create({
      name,
      email,
      phone,
      targetIntake,
      courseInterest,
      message,
    });

    res.status(201).json({
      success: true,
      message: 'Thank you! Your counseling inquiry has been received.',
      data: inquiry,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
      });
    }
    next(error);
  }
};
