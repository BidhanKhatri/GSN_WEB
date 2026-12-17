import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      minlength: [7, 'Please provide a valid phone number'],
      maxlength: [20, 'Phone number cannot exceed 20 characters'],
    },
    targetIntake: {
      type: String,
      required: [true, 'Target intake is required'],
      enum: {
        values: ['July 2027', 'October 2027', 'April 2028', 'Not Decided Yet'],
        message: '{VALUE} is not a supported intake option',
      },
      default: 'July 2027',
    },
    courseInterest: {
      type: String,
      required: [true, 'Course interest is required'],
      enum: {
        values: [
          'Study in Japan',
          'JLPT N5 Classes',
          'Study in Japan + JLPT N5 Classes',
        ],
        message: '{VALUE} is not a supported course interest',
      },
      default: 'Study in Japan + JLPT N5 Classes',
    },
    message: {
      type: String,
      trim: true,
      maxlength: [1000, 'Message cannot exceed 1000 characters'],
      default: '',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    versionKey: false,
  }
);

const Inquiry = mongoose.model('Inquiry', inquirySchema);

export default Inquiry;
