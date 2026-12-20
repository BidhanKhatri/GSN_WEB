import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import { siteMedia } from '../config/siteMedia.js';
import {
  FEATURED_PROGRAMS,
  getFeaturedProgramBySlug,
} from '../data/featuredPrograms.js';

export default function ProgramDetail() {
  const { slug } = useParams();
  const program = getFeaturedProgramBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!program) {
    return <Navigate to="/" replace />;
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: program.fullTitle,
    description: program.summary,
    provider: {
      '@type': 'EducationalOrganization',
      name: 'Global Study Network Pvt. Ltd.',
      url: 'https://globalstudynetwork.edu.np',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Putalisadak-28, Adwait Marg',
        addressLocality: 'Kathmandu',
        addressCountry: 'NP',
      },
    },
    areaServed: 'Nepal',
  };

  return (
    <div className="bg-brand-surface pb-20">
      <SeoHead
        title={program.title}
        description={program.summary}
        canonical={`/programs/${program.slug}`}
        structuredData={structuredData}
      />

      {/* Top Breadcrumb & Quick Service Switcher */}
      <div className="border-b border-slate-200/80 bg-brand-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-muted transition-colors hover:text-brand-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>

          <nav
            aria-label="Switch featured program"
            className="flex flex-wrap items-center gap-1.5"
          >
            {FEATURED_PROGRAMS.map((item) => {
              const isCurrent = item.slug === program.slug;
              return (
                <Link
                  key={item.slug}
                  to={item.to}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    isCurrent
                      ? 'bg-brand-ink text-brand-panel shadow-sm'
                      : 'bg-brand-surface text-brand-muted hover:bg-brand-panel/45 hover:text-brand-ink'
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Hero Overview Section */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content Column */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-panel px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-ink">
                <Sparkles className="h-3.5 w-3.5" />
                {program.badge}
              </span>
              <span className="rounded-full border border-slate-200 bg-brand-white px-3 py-1 text-xs font-semibold text-brand-muted">
                {program.eyebrow}
              </span>
              {program.japaneseTag && (
                <span className="text-xs font-bold text-brand-accent-text">
                  {program.japaneseTag}
                </span>
              )}
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-brand-ink sm:text-4xl lg:text-[2.75rem]">
              {program.fullTitle}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-muted">
              {program.summary}
            </p>

            {/* Best For Callout */}
            <div className="mt-6 rounded-2xl border border-brand-ink/10 bg-brand-panel/30 p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-ink text-brand-panel">
                  <Users className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-brand-ink">
                    Best For
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-brand-ink/85">
                    {program.bestFor}
                  </p>
                </div>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/appointments"
                className="group inline-flex items-center gap-2.5 rounded-full bg-brand-ink py-2.5 pr-2.5 pl-6 text-sm font-semibold text-brand-white shadow-md shadow-brand-ink/15 transition-all hover:bg-brand-primary-dark"
              >
                <span>Book Free Counseling</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-panel text-brand-ink transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-brand-ink/20 bg-brand-white px-5 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-ink hover:bg-brand-panel/25"
              >
                <span>Send an Inquiry</span>
              </Link>
            </div>
          </div>

          {/* Right Framed Service Showcase */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[2rem] bg-brand-panel p-5 shadow-xl shadow-brand-ink/10 sm:p-6">
              <div className="relative mx-auto aspect-[3/4] w-full max-w-[340px] overflow-hidden rounded-2xl bg-brand-ink shadow-lg">
                <img
                  src={program.image.src}
                  alt={program.image.alt}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-ink/85 via-brand-ink/35 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-brand-white">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand-panel">
                      {program.badge}
                    </p>
                    <p className="mt-0.5 text-sm font-bold leading-snug">
                      {program.title}
                    </p>
                    <p className="text-xs text-brand-white/80">{program.subtitle}</p>
                  </div>
                  {siteMedia.hero.featuredCardFrame?.src && (
                    <img
                      src={siteMedia.hero.featuredCardFrame.src}
                      alt=""
                      aria-hidden="true"
                      className="h-12 w-auto shrink-0 opacity-90 drop-shadow"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Card Key Snapshot Strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {program.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-brand-white p-5 shadow-xs"
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-accent-text">
                {item.label}
              </p>
              <p className="mt-1.5 text-sm font-bold leading-snug text-brand-ink">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* What You Get + Eligibility Section */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Included Services */}
          <div className="rounded-3xl border border-slate-200 bg-brand-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <h2 className="text-xl font-extrabold tracking-tight text-brand-ink sm:text-2xl">
              What&apos;s Included in This Service
            </h2>
            <p className="mt-2 text-sm text-brand-muted">
              Every step is guided transparently by our Kathmandu team with clear
              timelines and honest documentation standards.
            </p>
            <ul className="mt-6 space-y-3.5">
              {program.whatYouGet.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-relaxed text-brand-ink"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent-text" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Eligibility & Preparation Checklist */}
          <div className="rounded-3xl border border-brand-ink/10 bg-brand-ink p-6 text-brand-white shadow-lg sm:p-8 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-panel px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-brand-ink">
              <ClipboardCheck className="h-3.5 w-3.5" />
              <span>Checklist &amp; Eligibility</span>
            </div>
            <h2 className="mt-4 text-xl font-extrabold tracking-tight text-brand-white">
              What You Need to Get Started
            </h2>
            <ul className="mt-5 space-y-3.5">
              {program.requirements.map((req) => (
                <li
                  key={req}
                  className="flex items-start gap-3 text-sm leading-relaxed text-brand-white/85"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-panel" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Step-by-Step Roadmap */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-brand-panel px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-ink">
            Step-by-Step Process
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-brand-ink sm:text-3xl">
            Your Roadmap with Global Study Network
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
          {program.roadmap.map((stage) => (
            <div
              key={stage.step}
              className="flex flex-col rounded-2xl border border-slate-200 bg-brand-white p-5 shadow-xs transition-shadow hover:shadow-md"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-panel text-xs font-black text-brand-ink">
                {stage.step}
              </span>
              <h3 className="mt-4 text-sm font-bold leading-snug text-brand-ink">
                {stage.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-brand-muted">
                {stage.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      {program.faqs?.length > 0 && (
        <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-brand-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-panel text-brand-ink">
                <HelpCircle className="h-5 w-5" />
              </span>
              <h2 className="text-xl font-extrabold tracking-tight text-brand-ink">
                Common Questions
              </h2>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {program.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-slate-200/80 bg-brand-surface p-5"
                >
                  <h3 className="text-sm font-bold text-brand-ink">{faq.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom Conversion Banner */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-brand-panel p-7 text-brand-ink shadow-lg sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-ink px-3 py-1 text-[11px] font-bold text-brand-panel">
              <MapPin className="h-3.5 w-3.5" />
              <span>Putalisadak-28, Adwait Marg, Kathmandu</span>
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-brand-ink sm:text-3xl">
              Ready to Discuss {program.title}?
            </h2>
            <p className="mt-2 text-sm font-medium leading-relaxed text-brand-ink/80">
              Schedule a free 1-on-1 counseling session (7:00 AM – 5:00 PM) with our
              advisors or reach us at{' '}
              <a
                href="mailto:globalstudy005@gmail.com"
                className="font-bold underline decoration-brand-ink/50 underline-offset-2"
              >
                globalstudy005@gmail.com
              </a>
              .
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to="/appointments"
              className="inline-flex items-center gap-2 rounded-full bg-brand-ink px-6 py-3.5 text-sm font-bold text-brand-white shadow-md transition-colors hover:bg-brand-primary-dark"
            >
              <Calendar className="h-4 w-4 text-brand-panel" />
              <span>Book Appointment</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-white px-6 py-3.5 text-sm font-bold text-brand-ink shadow-sm transition-colors hover:bg-brand-surface"
            >
              <span>Contact Office</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
