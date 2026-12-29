import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DayPicker } from '@daypicker/react';
import '@daypicker/react/style.css';
import { addDays, format, isBefore, isSaturday, startOfToday } from 'date-fns';
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import { createAppointment, EXTERNAL_CONTACT } from '../services/api.js';

const TIME_SLOTS = [
  '09:30 AM - 10:15 AM',
  '11:00 AM - 11:45 AM',
  '01:00 PM - 01:45 PM',
  '02:30 PM - 03:15 PM',
  '04:00 PM - 04:45 PM',
];

const PROGRAM_OPTIONS = [
  'Study in Japan + JLPT N5 Combo',
  'Study in Japan (Language School)',
  'Study in Japan (University / Vocational)',
  'JLPT N5 Language Classes',
];

const INTAKE_OPTIONS = ['July 2027', 'October 2027', 'April 2028', 'Not Decided Yet'];

function getNextBusinessDay() {
  let candidate = addDays(startOfToday(), 1);
  if (isSaturday(candidate)) {
    candidate = addDays(candidate, 1);
  }
  return candidate;
}

export default function Appointments() {
  const [searchParams] = useSearchParams();
  const initialCity = searchParams.get('city')?.trim() || '';
  const today = startOfToday();
  const [selectedDate, setSelectedDate] = useState(() => getNextBusinessDay());
  const [formData, setFormData] = useState({
    studentName: '',
    email: '',
    phone: '',
    timeSlot: TIME_SLOTS[1],
    programInterest: PROGRAM_OPTIONS[0],
    intakeTarget: 'July 2027',
    notes: initialCity
      ? `Interested in 2027 study/career options in ${initialCity}, Japan.`
      : '',
  });
  const [status, setStatus] = useState({ type: 'idle', message: '', booking: null });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedDate) {
      setStatus({
        type: 'error',
        message: 'Please select a preferred date on the calendar.',
        booking: null,
      });
      return;
    }

    setStatus({ type: 'submitting', message: '', booking: null });

    try {
      const response = await createAppointment({
        ...formData,
        preferredDate: format(selectedDate, 'yyyy-MM-dd'),
      });

      setStatus({
        type: 'success',
        message: response.message || 'Your counseling appointment has been booked.',
        booking: response.data,
        demo: Boolean(response.demo),
      });

      setFormData((prev) => ({
        ...prev,
        studentName: '',
        email: '',
        phone: '',
        notes: '',
      }));
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Could not book appointment. Please try again.',
        booking: null,
      });
    }
  };

  return (
    <div className="bg-brand-surface py-14 sm:py-16">
      <SeoHead
        title="Book Free Counseling Appointment"
        description="Schedule a 1-on-1 Study in Japan (July/October 2027) or JLPT N5 counseling session at Global Study Network Pvt. Ltd., Putalisadak-28, Kathmandu."
        canonical="/appointments"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-brand-panel px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-ink">
            1-on-1 Counseling
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-primary sm:text-4xl">
            Schedule Your Study in Japan Counseling Session
          </h1>
          <p className="mt-3 text-base leading-relaxed text-brand-muted">
            Select a date and time slot to meet our admissions team at{' '}
            <strong className="font-semibold text-brand-ink">
              Putalisadak-28, Adwait Marg, Kathmandu
            </strong>
            . We are open Sunday through Friday.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Column: DayPicker Calendar & Office Info */}
          <div className="space-y-6 lg:col-span-5">
            <div className="gsn-daypicker rounded-2xl border border-slate-200 bg-brand-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-base font-bold text-brand-primary">
                  <CalendarDays className="h-5 w-5 text-brand-accent-text" />
                  1. Pick a Preferred Date
                </h2>
                <span className="text-xs font-medium text-brand-muted">
                  Closed Saturdays
                </span>
              </div>

              <div className="flex justify-center">
                <DayPicker
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => isBefore(date, today) || isSaturday(date)}
                  fromMonth={today}
                />
              </div>

              <div className="mt-4 rounded-xl bg-brand-surface px-4 py-3 text-sm text-brand-ink">
                <span className="text-brand-muted">Selected Date: </span>
                <strong className="font-semibold text-brand-primary">
                  {selectedDate
                    ? format(selectedDate, 'EEEE, MMMM d, yyyy')
                    : 'None selected'}
                </strong>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-brand-white p-6 text-sm shadow-sm">
              <h3 className="font-bold text-brand-primary">What to Expect</h3>
              <ul className="mt-3 space-y-2.5 text-brand-muted">
                <li className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent-text" />
                  <span>
                    Academic gap, GPA, and COE financial eligibility check for July &amp;
                    October 2027 intakes.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent-text" />
                  <span>
                    In-person counseling at Putalisadak-28, Adwait Marg, Kathmandu, Nepal.
                  </span>
                </li>
              </ul>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-200 pt-4">
                <a
                  href={EXTERNAL_CONTACT.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand-panel px-3.5 py-2 text-xs font-bold text-brand-ink transition-colors hover:bg-brand-panel-hover"
                >
                  <span>Google Counseling Form</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={EXTERNAL_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-brand-surface px-3.5 py-2 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#007A42]" aria-hidden="true" />
                  <span>WhatsApp {EXTERNAL_CONTACT.whatsappDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Time Slot & Student Details Form */}
          <div className="rounded-2xl border border-slate-200 bg-brand-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <h2 className="flex items-center gap-2 text-lg font-bold text-brand-primary">
              <Clock className="h-5 w-5 text-brand-accent-text" />
              2. Choose Time Slot &amp; Enter Your Details
            </h2>

            {status.type === 'success' && (
              <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <p className="font-semibold">{status.message}</p>
                    {status.booking && (
                      <p className="mt-1 text-xs text-emerald-800">
                        Booked for{' '}
                        <strong>
                          {format(new Date(status.booking.preferredDate), 'MMMM d, yyyy')}
                        </strong>{' '}
                        ({status.booking.timeSlot}) &bull; Target:{' '}
                        <strong>{status.booking.intakeTarget}</strong>
                      </p>
                    )}
                    {status.demo && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        <a
                          href={EXTERNAL_CONTACT.googleFormUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                        >
                          <span>Confirm via Google Form</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        <a
                          href={EXTERNAL_CONTACT.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-emerald-700/30 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>WhatsApp {EXTERNAL_CONTACT.whatsappDisplay}</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {status.type === 'error' && (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-6">
              {/* Time Slot Selector */}
              <div>
                <span className="block text-sm font-medium text-brand-ink">
                  Available Time Slots (NPT) *
                </span>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {TIME_SLOTS.map((slot) => {
                    const active = formData.timeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({ ...prev, timeSlot: slot }))
                        }
                        className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors sm:text-sm ${
                          active
                            ? 'border-brand-primary bg-brand-primary text-brand-white shadow-sm'
                            : 'border-slate-200 bg-brand-surface text-brand-ink hover:border-brand-primary-light'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Student Contact Info */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="studentName"
                    className="block text-sm font-medium text-brand-ink"
                  >
                    Full Name *
                  </label>
                  <input
                    id="studentName"
                    name="studentName"
                    type="text"
                    required
                    value={formData.studentName}
                    onChange={handleChange}
                    placeholder="Sita Gurung"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-brand-ink"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="98XXXXXXXX"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-brand-ink"
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="student@example.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                />
              </div>

              {/* Program & Intake */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="programInterest"
                    className="block text-sm font-medium text-brand-ink"
                  >
                    Program Interest *
                  </label>
                  <select
                    id="programInterest"
                    name="programInterest"
                    value={formData.programInterest}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-brand-white px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  >
                    {PROGRAM_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="intakeTarget"
                    className="block text-sm font-medium text-brand-ink"
                  >
                    Target Intake *
                  </label>
                  <select
                    id="intakeTarget"
                    name="intakeTarget"
                    value={formData.intakeTarget}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-brand-white px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  >
                    {INTAKE_OPTIONS.map((intake) => (
                      <option key={intake} value={intake}>
                        {intake}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="notes"
                  className="block text-sm font-medium text-brand-ink"
                >
                  Notes / Questions (Optional)
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Mention your latest qualification (+2/Bachelor), graduation year, or preferred Japanese city..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                />
              </div>

              <button
                type="submit"
                disabled={status.type === 'submitting'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-panel px-6 py-3.5 text-sm font-bold text-brand-ink shadow-sm transition-colors hover:bg-brand-panel-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status.type === 'submitting'
                  ? 'Confirming Slot...'
                  : 'Confirm Counseling Appointment'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
