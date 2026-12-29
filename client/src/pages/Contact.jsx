import { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import { createInquiry, EXTERNAL_CONTACT } from '../services/api.js';

const initialFormState = {
  name: '',
  email: '',
  phone: '',
  targetIntake: 'July 2027',
  courseInterest: 'Study in Japan + JLPT N5 Classes',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(initialFormState);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: 'submitting', message: '' });

    try {
      const response = await createInquiry(formData);
      setStatus({
        type: 'success',
        message:
          response.message || 'Your inquiry has been submitted. We will contact you soon.',
        demo: Boolean(response.demo),
      });
      setFormData(initialFormState);
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Unable to submit inquiry. Please try again.',
      });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title="Contact Global Study Network Kathmandu"
        description="Contact Global Study Network Pvt. Ltd. at Putalisadak-28, Adwait Marg, Kathmandu, Nepal for Study in Japan (July & October 2027) and JLPT N5 counseling."
        canonical="/contact"
      />
      <div className="grid gap-10 lg:grid-cols-5">
        {/* Office Info */}
        <div className="lg:col-span-2">
          <span className="inline-block rounded-full bg-brand-panel px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-ink">
            Get in Touch
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-primary">
            Book Free Study in Japan Counseling
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-brand-muted">
            Have questions about July or October 2027 intakes, tuition costs, or JLPT N5
            batch timings? Fill out the form or visit our Kathmandu office.
          </p>

          <div className="mt-8 space-y-4 rounded-xl border border-slate-200 bg-brand-surface p-6 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
              <div>
                <p className="font-semibold text-brand-primary">Head Office</p>
                <p className="text-brand-muted">
                  Putalisadak-28, Adwait Marg, Kathmandu, Nepal
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
              <div>
                <p className="font-semibold text-brand-primary">Counseling Desk</p>
                <p className="text-brand-muted">
                  <a
                    href="tel:+9779744462547"
                    className="font-medium text-brand-ink hover:text-brand-accent-text"
                  >
                    +977 974-4462547
                  </a>{' '}
                  &bull; Sun &ndash; Fri, 7:00 AM &ndash; 5:00 PM
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
              <div>
                <p className="font-semibold text-brand-primary">Admissions Support</p>
                <p className="text-brand-muted">
                  <a
                    href={`mailto:${EXTERNAL_CONTACT.primaryEmail}`}
                    className="hover:text-brand-ink"
                  >
                    {EXTERNAL_CONTACT.primaryEmail}
                  </a>
                </p>
                <p className="text-xs text-brand-muted">
                  <a
                    href={`mailto:${EXTERNAL_CONTACT.secondaryEmail}`}
                    className="hover:text-brand-ink"
                  >
                    {EXTERNAL_CONTACT.secondaryEmail}
                  </a>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-slate-200 pt-4">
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
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-brand-white px-3.5 py-2 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#007A42]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Counseling Inquiry Form */}
        <div className="rounded-xl border border-slate-200 bg-brand-white p-6 shadow-sm sm:p-8 lg:col-span-3">
          <h2 className="text-xl font-bold text-brand-primary">Student Inquiry Form</h2>
          <p className="mt-1 text-sm text-brand-muted">
            Our counselors typically respond within one business day.
          </p>

          {status.type === 'success' && (
            <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p>{status.message}</p>
                {status.demo && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={EXTERNAL_CONTACT.googleFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                    >
                      <span>Open Google Form</span>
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
          )}

          {status.type === 'error' && (
            <div className="mt-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {status.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-brand-ink"
                >
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Aarav Sharma"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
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
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-brand-ink">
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
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="targetIntake"
                  className="block text-sm font-medium text-brand-ink"
                >
                  Target Intake
                </label>
                <select
                  id="targetIntake"
                  name="targetIntake"
                  value={formData.targetIntake}
                  onChange={handleChange}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-brand-white px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                >
                  <option value="July 2027">July 2027</option>
                  <option value="October 2027">October 2027</option>
                  <option value="April 2028">April 2028</option>
                  <option value="Not Decided Yet">Not Decided Yet</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="courseInterest"
                  className="block text-sm font-medium text-brand-ink"
                >
                  Course Interest
                </label>
                <select
                  id="courseInterest"
                  name="courseInterest"
                  value={formData.courseInterest}
                  onChange={handleChange}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-brand-white px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                >
                  <option value="Study in Japan + JLPT N5 Classes">
                    Study in Japan + JLPT N5 Classes
                  </option>
                  <option value="Study in Japan">Study in Japan</option>
                  <option value="JLPT N5 Classes">JLPT N5 Classes</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-brand-ink"
              >
                Message (Optional)
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Share your academic background (+2/Bachelor, GPA, graduation year) or preferred class time..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              />
            </div>

            <button
              type="submit"
              disabled={status.type === 'submitting'}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-primary px-5 py-3 text-sm font-semibold text-brand-white shadow-sm transition-colors hover:bg-brand-primary-dark disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              <Send className="h-4 w-4" />
              {status.type === 'submitting' ? 'Submitting...' : 'Submit Inquiry'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
