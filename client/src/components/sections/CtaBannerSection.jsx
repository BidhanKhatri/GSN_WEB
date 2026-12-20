import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Full-bleed bottom-of-page Counseling CTA Banner Section matching the #FAFAFA + #C7D936 theme.
 */
export default function CtaBannerSection() {
  const bannerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.cta-banner-inner', {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.cta-banner-inner',
            start: 'top 86%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: bannerRef }
  );

  return (
    <section ref={bannerRef} className="w-full bg-brand-surface pb-16 pt-4 sm:pb-20">
      <div className="cta-banner-inner flex w-full flex-col items-start justify-between gap-8 rounded-[2rem] bg-brand-ink px-6 py-10 text-brand-white sm:rounded-[2.5rem] sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:px-14">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-panel">
            <MapPin className="h-3.5 w-3.5" />
            Putalisadak-28, Adwait Marg, Kathmandu
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Ready to Plan Your July or October 2027 Japan Intake?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
            Pick a convenient date and time slot online to meet our Japan admissions
            counselors in person.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/appointments"
            className="inline-flex items-center gap-2 rounded-full bg-brand-panel px-6 py-3.5 text-sm font-bold text-brand-ink shadow-md transition-colors hover:bg-brand-panel-hover"
          >
            Schedule Free Session
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-brand-white transition-colors hover:bg-white/10"
          >
            Quick Inquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
