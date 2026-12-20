import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, FileText, Plane } from 'lucide-react';

const intakes = [
  {
    name: 'July 2027 Intake',
    duration: '1 Year 9 Months Language Program',
    deadline: 'Documentation window closes ~February 2027',
    idealFor: 'Students who have completed +2 / Bachelor and want an earlier departure.',
  },
  {
    name: 'October 2027 Intake',
    duration: '1 Year 6 Months Language Program',
    deadline: 'Documentation window closes ~May 2027',
    idealFor: 'Recent graduates needing extra time for JLPT N5 / NAT-TEST preparation.',
  },
];

const steps = [
  'Academic & eligibility profile review at our Putalisadak office',
  '150+ hours of Japanese language training (JLPT N5 / NAT-TEST 5Q)',
  'Partner language school selection & admission interview',
  'Certificate of Eligibility (COE) & financial document verification',
  'Embassy visa application and pre-departure orientation',
];

export default function StudyInJapan() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-block rounded-full bg-brand-panel px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-ink">
          Study Abroad Program
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-primary sm:text-4xl">
          Study in Japan &mdash; July &amp; October 2027 Intakes
        </h1>
        <p className="mt-4 text-base leading-relaxed text-brand-muted">
          Japan offers world-class education, safe cities, and strong post-study career
          opportunities. Start your preparation early to secure placement at reputable
          Japanese language institutions.
        </p>
      </div>

      {/* Intake Cards */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {intakes.map((intake) => (
          <div
            key={intake.name}
            className="rounded-xl border border-slate-200 bg-brand-surface p-6"
          >
            <div className="flex items-center gap-2 text-brand-primary">
              <Calendar className="h-5 w-5 text-brand-accent-text" />
              <h2 className="text-xl font-bold">{intake.name}</h2>
            </div>
            <p className="mt-2 text-sm font-medium text-brand-primary-light">
              {intake.duration}
            </p>
            <p className="mt-3 text-sm text-brand-muted">{intake.idealFor}</p>
            <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-ink">
              <FileText className="h-4 w-4 text-brand-primary" />
              {intake.deadline}
            </p>
          </div>
        ))}
      </div>

      {/* Application Process */}
      <div className="mt-12 rounded-xl border border-slate-200 bg-brand-white p-8 shadow-sm">
        <h2 className="flex items-center gap-2 text-xl font-bold text-brand-primary">
          <Plane className="h-5 w-5 text-brand-accent-text" />
          Our 5-Step Application Roadmap
        </h2>
        <ul className="mt-5 space-y-3">
          {steps.map((step) => (
            <li key={step} className="flex items-start gap-3 text-sm text-brand-ink">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
              <span>{step}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Link
            to="/contact"
            className="inline-flex items-center rounded-lg bg-brand-primary px-5 py-3 text-sm font-semibold text-brand-white hover:bg-brand-primary-dark"
          >
            Apply for 2027 Intake Counseling
          </Link>
        </div>
      </div>
    </div>
  );
}
