import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  MapPin,
  ShieldCheck,
} from 'lucide-react';

const highlights = [
  {
    icon: Calendar,
    title: 'July & October 2027 Intakes',
    description:
      'Step-by-step documentation, COE processing, and school placement across Tokyo, Osaka, Nagoya, and Fukuoka.',
  },
  {
    icon: BookOpen,
    title: 'Structured JLPT N5 Classes',
    description:
      'Interactive Hiragana, Katakana, Kanji, and listening drills led by experienced N2/N1-certified instructors.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Visa Guidance',
    description:
      'Honest eligibility assessment, financial documentation review, and mock immigration interview preparation.',
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-brand-primary text-brand-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-brand-white">
              <span className="h-2 w-2 rounded-full bg-brand-accent" />
              Admissions Open: July &amp; October 2027 Intakes
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Your Trusted Pathway to{' '}
              <span className="text-sky-200">Study in Japan</span> from Kathmandu
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-slate-200">
              Global Study Network Pvt. Ltd. prepares Nepali students for{' '}
              <strong className="font-semibold text-brand-white">
                July and October 2027 Japan intakes
              </strong>{' '}
              with focused <strong className="font-semibold text-brand-white">JLPT N5</strong>{' '}
              language classes, accurate documentation, and personalized career counseling.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-accent px-6 py-3.5 text-sm font-semibold text-brand-white shadow-md transition-colors hover:bg-brand-accent-hover"
              >
                Book Free Counseling
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/jlpt-n5"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-brand-white transition-colors hover:bg-white/20"
              >
                Explore JLPT N5 Classes
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-sky-300" />
                Putalisadak-28, Adwait Marg, Kathmandu
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-sky-300" />
                Morning &amp; Day JLPT N5 Batches
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="bg-brand-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-brand-primary sm:text-3xl">
              Why Students Choose Global Study Network
            </h2>
            <p className="mt-3 text-base text-brand-muted">
              From your very first Japanese character to landing in Japan, our team walks
              with you through every academic and documentation milestone.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {highlights.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-xl border border-slate-200 bg-brand-white p-6 shadow-sm"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-brand-primary">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
