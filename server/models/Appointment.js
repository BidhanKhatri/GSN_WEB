import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
      minlength: [2, 'Student name must be at least 2 characters'],
      maxlength: [100, 'Student name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    preferredDate: {
      type: Date,
      required: [true, 'Preferred date is required'],
    },
    timeSlot: {
      type: String,
      required: [true, 'Time slot is required'],
      enum: [
        '09:30 AM - 10:15 AM',
        '11:00 AM - 11:45 AM',
        '01:00 PM - 01:45 PM',
        '02:30 PM - 03:15 PM',
        '04:00 PM - 04:45 PM',
      ],
    },
    programInterest: {
      type: String,
      required: [true, 'Program interest is required'],
      enum: [
        'Study in Japan (Language School)',
        'Study in Japan (University / Vocational)',
        'JLPT N5 Language Classes',
        'Study in Japan + JLPT N5 Combo',
      ],
      default: 'Study in Japan + JLPT N5 Combo',
    },
    intakeTarget: {
      type: String,
      required: [true, 'Intake target is required'],
      enum: ['July 2027', 'October 2027', 'April 2028', 'Not Decided Yet'],
      default: 'July 2027',
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [1000, 'Notes cannot exceed 1000 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'completed', 'cancelled'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

appointmentSchema.index({ preferredDate: 1, timeSlot: 1 });

const Appointment = mongoose.model('Appointment', appointmentSchema);

export default Appointment;
