import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ImagePlus,
  ShieldCheck,
} from 'lucide-react';
import { siteMedia } from '../../config/siteMedia.js';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const defaultPrograms = [
  {
    key: 'studyInJapan',
    icon: Calendar,
    badge: '2027 Intakes',
    title: 'Study in Japan — July & October 2027',
    description:
      'Accredited Japanese language school placement across Tokyo, Osaka, Nagoya, and Fukuoka with guided interview & COE documentation.',
    link: '/study-in-japan',
    cta: 'View Intake Roadmap',
  },
  {
    key: 'jlptClasses',
    icon: BookOpen,
    badge: '150+ Hours',
    title: 'JLPT N5 & NAT-TEST 5Q Classes',
    description:
      'Small interactive batches in Putalisadak covering Hiragana, Katakana, 100+ Kanji, Minna no Nihongo (L1–25), and weekly listening tests.',
    link: '/jlpt-n5',
    cta: 'Explore Curriculum',
  },
  {
    key: 'visaGuidance',
    icon: ShieldCheck,
    badge: '1-on-1 Review',
    title: 'Transparent COE & Visa Guidance',
    description:
      'Honest academic profile assessment, sponsor financial documentation audit, and mock immigration interviews before submission.',
    link: '/appointments',
    cta: 'Book Counseling Slot',
  },
];

/**
 * Modular Programs Card Section aligned with the full-width #FAFAFA + #C7D936 global theme.
 */
export default function ProgramsSection({
  programs = defaultPrograms,
  media = siteMedia.programs,
}) {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.program-section-card', {
          y: 32,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.program-cards-grid',
            start: 'top 84%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="w-full bg-brand-surface py-16 sm:py-20">
      <div className="w-full px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-brand-panel px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-ink">
              Our Core Programs
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
              Everything You Need to Reach Japan Confidently
            </h2>
            <p className="mt-3 text-base leading-relaxed text-brand-muted">
              Structured pathways designed for Nepali students planning their July or
              October 2027 intake.
            </p>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink transition-colors hover:text-brand-accent-text"
          >
            Read Study Guides
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="program-cards-grid mt-10 grid gap-6 md:grid-cols-3">
          {programs.map(({ key, icon: Icon, badge, title, description, link, cta }) => {
            const cardImage = media?.[key];

            return (
              <article
                key={key}
                className="program-section-card group flex flex-col overflow-hidden rounded-[1.5rem] border border-zinc-200/80 bg-brand-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-panel hover:shadow-lg"
              >
                {/* Dedicated Card Image Container */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-surface">
                  {cardImage?.src ? (
                    <img
                      src={cardImage.src}
                      alt={cardImage.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center border-b border-dashed border-zinc-300 p-4 text-center">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-panel/35 text-brand-ink">
                        <ImagePlus className="h-5 w-5" />
                      </span>
                      <span className="mt-2 text-xs font-semibold text-brand-ink/70">
                        Program Image Slot (16:10)
                      </span>
                    </div>
                  )}

                  <span className="absolute top-3.5 left-3.5 rounded-full bg-brand-panel px-3 py-1 text-[11px] font-bold text-brand-ink shadow-sm">
                    {badge}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-ink text-brand-panel">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="text-base font-bold leading-snug text-brand-ink">
                        {title}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                      {description}
                    </p>
                  </div>

                  <Link
                    to={link}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink transition-colors group-hover:text-brand-accent-text"
                  >
                    {cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
