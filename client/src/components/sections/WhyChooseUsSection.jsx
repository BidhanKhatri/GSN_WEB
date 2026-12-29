import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  BookOpenCheck,
  ChevronLeft,
  FileCheck2,
  GraduationCap,
  Landmark,
  MoreHorizontal,
  ScrollText,
  ShieldCheck,
  Stamp,
  Star,
} from 'lucide-react';
import { siteMedia } from '../../config/siteMedia.js';
import ServiceLottieIcon from '../ServiceLottieIcon.tsx';
import DestinationCityIcon from './DestinationCityIcon.jsx';
import WhyLiveCounselingChat from '../why/WhyLiveCounselingChat.jsx';
import WhyPathway3DVisual from '../why/WhyPathway3DVisual.jsx';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LOOPING_JAPAN_CITIES = ['Tokyo', 'Kyoto', 'Osaka', 'Hokkaido'];

const DOCUMENTATION_ITEMS = [
  { label: 'COE Application', Icon: FileCheck2 },
  { label: 'Sponsor & Bank Docs', Icon: Landmark },
  { label: 'Academic Transcripts', Icon: GraduationCap },
  { label: 'JLPT / NAT Certs', Icon: BookOpenCheck },
  { label: 'SOP & Study Plan', Icon: ScrollText },
  { label: 'Notary & Translation', Icon: Stamp },
  { label: 'Embassy Visa File', Icon: ShieldCheck },
];

function GlassCardSheen() {
  return (
    <>
      {/* Top specular glass highlight edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 z-[2] h-px bg-gradient-to-r from-transparent via-white to-transparent"
      />
      {/* Convex frosted top glass reflection */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-28 bg-gradient-to-b from-white/75 via-white/22 to-transparent"
      />
    </>
  );
}

function TextBlurVeil({ className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute -inset-x-4 -inset-y-2.5 -z-10 rounded-3xl bg-[radial-gradient(ellipse_90%_88%_at_50%_50%,rgba(255,255,255,0.96)_0%,rgba(255,255,255,0.86)_56%,transparent_100%)] ${className}`}
    />
  );
}

/**
 * WhyChooseUsSection
 * Clean 6-tile modern Bento Grid modeled on the uploaded layout and styled
 * in Global Study Network's olive/lime/obsidian palette (#C7D936, #4B5B2C,
 * #738547, #14181F) on pure #FFFFFF cards with bidirectional scroll fade.
 */
export default function WhyChooseUsSection({ media = siteMedia.whyUs }) {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop (lg+): scroll-scrubbed sequential bottom-up fade-in & reverse fade-out
      // matching "Four-Step Admissions Process" (PathToJapanSection)
      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          // 1. Top decorative edge wave + section header badge
          gsap.fromTo(
            '.why-header-reveal',
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: 'power2.out',
              force3D: true,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 88%',
                toggleActions: 'play none none reverse',
                invalidateOnRefresh: true,
                refreshPriority: -1,
              },
            }
          );

          // 2. Top Bento band — scrubbed sequential bottom-to-slot fade-in / reverse fade-out
          const topCards = gsap.utils.toArray('.why-top-card');
          if (topCards.length > 0) {
            const topTl = gsap.timeline({
              scrollTrigger: {
                trigger: '.why-top-band',
                start: 'top 88%',
                end: 'center 52%',
                scrub: 0.75,
                invalidateOnRefresh: true,
                refreshPriority: -1,
              },
            });

            topCards.forEach((cardEl, index) => {
              topTl.fromTo(
                cardEl,
                {
                  y: 120,
                  scale: 0.96,
                  opacity: 0,
                },
                {
                  y: 0,
                  scale: 1,
                  opacity: 1,
                  duration: 0.42,
                  ease: 'power3.out',
                  force3D: true,
                },
                index * 0.16
              );
            });
          }

          // 3. Bottom Bento band — scrubbed sequential fade-in / reverse fade-out
          const bottomCards = gsap.utils.toArray('.why-bottom-card');
          if (bottomCards.length > 0) {
            const bottomTl = gsap.timeline({
              scrollTrigger: {
                trigger: '.why-bottom-band',
                start: 'top 95%',
                end: 'bottom 76%',
                scrub: 0.75,
                invalidateOnRefresh: true,
                refreshPriority: -1,
              },
            });

            bottomCards.forEach((cardEl, index) => {
              bottomTl.fromTo(
                cardEl,
                {
                  y: 90,
                  scale: 0.96,
                  opacity: 0,
                },
                {
                  y: 0,
                  scale: 1,
                  opacity: 1,
                  duration: 0.45,
                  ease: 'power3.out',
                  force3D: true,
                },
                index * 0.18
              );
            });
          }
        }
      );

      // Mobile & Tablet (< lg): smooth per-card scroll-scrubbed fade-in & reverse fade-out
      mm.add(
        '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
        () => {
          gsap.fromTo(
            '.why-header-reveal',
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.08,
              ease: 'power2.out',
              force3D: true,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
                invalidateOnRefresh: true,
              },
            }
          );

          const mobileCards = gsap.utils.toArray('.why-top-card, .why-bottom-card');
          mobileCards.forEach((cardEl) => {
            gsap.fromTo(
              cardEl,
              { y: 72, scale: 0.96, opacity: 0 },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                ease: 'power3.out',
                force3D: true,
                scrollTrigger: {
                  trigger: cardEl,
                  start: 'top 92%',
                  end: 'top 62%',
                  scrub: 0.65,
                  invalidateOnRefresh: true,
                },
              }
            );
          });
        }
      );

      // Reduced motion: render all elements statically with zero scrub/transform motion
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.why-header-reveal, .why-top-card, .why-bottom-card', {
          clearProps: 'transform,opacity',
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const avatars = media?.orbitAvatars || [];

  return (
    <section
      id="why-choose-gsn"
      ref={sectionRef}
      aria-labelledby="why-choose-gsn-heading"
      className="relative flex w-full scroll-mt-[78px] flex-col justify-center overflow-hidden bg-brand-surface px-3 py-6 sm:px-5 sm:py-7 lg:min-h-[clamp(600px,calc(100svh-82px),840px)] lg:px-6 lg:py-7 xl:py-8"
    >
      {/* Full-bleed top decorative edge backdrop layered at the very back of the section */}
      {media?.topBackdrop?.src && (
        <div
          aria-hidden="true"
          className="why-header-reveal pointer-events-none absolute inset-x-0 -top-4 z-0 w-full overflow-hidden select-none sm:-top-6 lg:-top-10"
        >
          <img
            src={media.topBackdrop.src}
            alt=""
            width={1920}
            height={1080}
            loading="lazy"
            decoding="async"
            className="min-h-[210px] w-full origin-top scale-y-[0.56] object-cover object-top sm:min-h-[260px] lg:h-auto lg:min-h-0"
          />
        </div>
      )}

      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-1 py-2 sm:px-2 sm:py-2.5">
        {/* Compact Frosted Section Badge (matched to Four-Step Admissions Process) */}
        <div className="why-header-reveal mb-4 flex items-center justify-between gap-4 sm:mb-5 lg:mb-4">
          <h2
            id="why-choose-gsn-heading"
            className="relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-white/95 bg-gradient-to-b from-white/96 via-white/92 to-white/86 py-1 pr-3 pl-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-brand-ink shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),0_6px_16px_-6px_rgba(20,24,31,0.12)] ring-1 ring-black/[0.05] xl:py-1.5 xl:pr-3.5 xl:pl-2.5 xl:text-[11px]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-2 top-0.5 h-1/2 rounded-full bg-gradient-to-b from-white/75 via-white/25 to-transparent"
            />
            <ServiceLottieIcon
              src="/lottie/why-choose-icon.lottie"
              label="Why Choose Global Study Network"
              fallbackIcon={ShieldCheck}
              speed={0.85}
              className="relative z-10 h-4.5 w-4.5 xl:h-5 xl:w-5"
            />
            <span className="relative z-10">Why Choose Global Study Network</span>
          </h2>
        </div>

        {/* ================================================================
            TOP BAND: 3 EQUAL-WIDTH MODERN BENTO COLUMNS (2-col on tablet, viewport-fitted on lg+)
           ================================================================ */}
        <div className="why-top-band grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
          {/* --------------------------------------------------------------
              TILE 1 (TOP-LEFT): Direct Counseling — Live iPhone Chat Mockup
             -------------------------------------------------------------- */}
          <article className="why-top-card group relative flex h-[410px] flex-col items-center justify-between overflow-hidden rounded-[1.5rem] border border-white/95 bg-gradient-to-b from-white/98 via-white/96 to-white/93 pt-5 ring-1 ring-black/[0.06] shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),inset_0_-3px_10px_rgba(20,24,31,0.04),0_16px_38px_-14px_rgba(20,24,31,0.1)] transition-[border-color] duration-300 ease-out [contain:layout_paint] will-change-transform sm:h-[430px] lg:h-[clamp(385px,calc(100svh-335px),490px)] lg:pt-4 xl:h-[clamp(410px,calc(100svh-335px),505px)] xl:pt-5">
            <GlassCardSheen />
            {/* Architectural Dotted Background Layer */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(rgba(20,24,31,0.15)_1.35px,transparent_1.35px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_92%_90%_at_50%_50%,#000_68%,rgba(0,0,0,0.35)_100%)]"
            />

            {/* Top live status header */}
            <div className="relative z-10 flex shrink-0 items-center gap-2 rounded-full border border-white/95 bg-white/96 px-3.5 py-1 text-xs font-semibold tracking-[-0.01em] text-brand-ink shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_4px_12px_-4px_rgba(20,24,31,0.08)] sm:text-sm">
              <TextBlurVeil className="-inset-x-5 -inset-y-3" />
              <span>Direct Counseling</span>
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8DC63F] opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#007A42]" />
              </span>
            </div>

            {/* Cropped iPhone 16 Pro Chat Frame */}
            <div className="relative z-10 mt-3.5 min-h-0 w-[min(258px,88%)] flex-1 overflow-hidden rounded-t-[2.25rem] border-[7px] border-b-0 border-[#14181F] bg-white px-3.5 pt-2.5 shadow-[0_-10px_36px_rgba(20,24,31,0.12)] transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:w-[270px] xl:mt-4 xl:rounded-t-[2.4rem]">
              {/* Status Bar + Dynamic Island */}
              <div className="flex items-center justify-between px-2 pt-0.5">
                <span className="text-[10px] font-bold tracking-tight text-brand-ink">
                  9:41
                </span>
                <div className="h-[18px] w-[76px] rounded-full bg-[#14181F]" />
                <div className="flex items-center gap-1" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-ink" />
                  <span className="h-2 w-3.5 rounded-[3px] border border-brand-ink/70 p-[1px]">
                    <span className="block h-full w-full rounded-[1px] bg-brand-ink" />
                  </span>
                </div>
              </div>

              {/* Chat Header Bar */}
              <div className="mt-3.5 flex items-center justify-between px-1">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200/90 text-brand-ink/70">
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </span>

                {/* Geometric GSN Trio Emblem */}
                <div className="flex items-center gap-1" aria-hidden="true">
                  <span className="h-3 w-3 rounded-[3px] bg-[#1B2A73]" />
                  <span className="h-3 w-3 rounded-full bg-[#8DC63F]" />
                  <span className="h-3 w-3 rounded-full bg-[#007A42]" />
                </div>

                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200/90 text-brand-ink/70">
                  <MoreHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              {/* Timestamp */}
              <p className="mt-3 text-center text-[9.5px] font-medium text-brand-ink/40">
                Putalisadak-28 · Live Desk
              </p>

              {/* Looping motion/react Student-Counselor Chat */}
              <WhyLiveCounselingChat />
            </div>
          </article>

          {/* --------------------------------------------------------------
              TILE 2 (TOP-CENTER): Guided Nepal-to-Japan Roadmap — Luminous
              Bottom GSN Lime Border Frame + 3D Architectural Pathway Model
             -------------------------------------------------------------- */}
          <article className="why-top-card group relative flex min-h-[410px] overflow-hidden rounded-[1.5rem] border border-white/95 bg-[radial-gradient(ellipse_125%_64%_at_50%_108%,#C7D936_0%,#8AA134_32%,#E4EEA3_56%,#FFFFFF_80%)] p-[9px] ring-1 ring-black/[0.06] shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.98),0_16px_38px_-14px_rgba(20,24,31,0.12)] transition-[border-color] duration-300 ease-out sm:min-h-[430px] sm:p-[11px] lg:h-[clamp(385px,calc(100svh-335px),490px)] lg:min-h-0 xl:h-[clamp(410px,calc(100svh-335px),505px)]">
            <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[1.1rem] border border-zinc-200/65 bg-white">
              {/* Architectural Dotted Background Layer (matches Direct Counseling & Complete Documentation) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(rgba(20,24,31,0.14)_1.3px,transparent_1.3px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_92%_90%_at_50%_50%,#000_68%,rgba(0,0,0,0.35)_100%)]"
              />

              {/* Top-left editorial copy with soft blurred backdrop over dots */}
              <div className="relative z-10 shrink-0 px-5 pt-5 sm:px-6 sm:pt-6 lg:px-6 lg:pt-5 xl:px-7 xl:pt-6">
                <div className="relative inline-block max-w-full">
                  <TextBlurVeil className="-inset-x-4 -inset-y-2.5" />
                  <h3 className="text-lg font-semibold tracking-[-0.025em] text-brand-ink sm:text-[1.28rem] xl:text-[1.35rem]">
                    Guided Nepal-to-Japan Roadmap
                  </h3>
                  <p className="mt-1.5 max-w-[32ch] text-xs leading-[1.55] text-brand-ink/75 sm:text-[13px] xl:text-[13.5px]">
                    Honest school matching, eligibility checks, and step-by-step
                    counseling tailored for Nepali students and parents.
                  </p>
                </div>
              </div>

              {/* Centered Interactive 3D Isometric Nepal-to-Japan Pathway Model */}
              <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center overflow-hidden px-1">
                {/* Soft radial white stage strictly behind the 3D artwork so dots stay crisp around edges */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(ellipse_62%_58%_at_50%_48%,rgba(255,255,255,0.96)_0%,rgba(255,255,255,0.86)_48%,transparent_78%)]"
                />
                <WhyPathway3DVisual modelImage={media?.pathwayModel3d} />
              </div>
            </div>
          </article>

          {/* --------------------------------------------------------------
              TILE 3 (TOP-RIGHT COLUMN): 2 Stacked Cards (Compact + Tall)
             -------------------------------------------------------------- */}
          <div className="flex flex-col gap-3.5 md:col-span-2 md:grid md:grid-cols-2 md:gap-4 lg:col-span-1 lg:flex lg:h-[clamp(385px,calc(100svh-335px),490px)] lg:flex-col lg:gap-3.5 xl:h-[clamp(410px,calc(100svh-335px),505px)] xl:gap-4">
            {/* TILE 3A — Upper Compact Card: "Complete Documentation" */}
            <article className="why-top-card group relative flex min-h-[126px] shrink-0 flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/95 bg-gradient-to-b from-white/98 via-white/96 to-white/93 px-5 py-3.5 ring-1 ring-black/[0.06] shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),inset_0_-3px_10px_rgba(20,24,31,0.04),0_16px_38px_-14px_rgba(20,24,31,0.1)] transition-[border-color] duration-300 ease-out [contain:layout_paint] will-change-transform sm:px-6 xl:py-4">
              <GlassCardSheen />
              {/* Architectural Dotted Background Layer (matches Direct Counseling & Distinctive Guidance) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(rgba(20,24,31,0.15)_1.35px,transparent_1.35px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_92%_90%_at_50%_50%,#000_68%,rgba(0,0,0,0.35)_100%)]"
              />
              {/* Subtle flowing hairline accent waves on the left */}
              <svg
                aria-hidden="true"
                viewBox="0 0 180 120"
                fill="none"
                className="pointer-events-none absolute -bottom-2 -left-4 h-28 w-40 opacity-55"
              >
                <path
                  d="M0 10 C 42 42, 62 88, 124 118"
                  stroke="#C7D936"
                  strokeWidth="1.2"
                />
                <path
                  d="M-6 22 C 36 52, 58 94, 114 122"
                  stroke="#738547"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                />
                <path
                  d="M-12 34 C 30 62, 52 100, 102 126"
                  stroke="#C7D936"
                  strokeOpacity="0.6"
                  strokeWidth="1"
                />
              </svg>

              {/* Top row: Always-on dotLottie + Title with soft blurred backdrop over dots */}
              <div className="relative z-10">
                <TextBlurVeil className="-inset-x-4 -inset-y-3" />
                <div className="flex min-w-0 items-center gap-2">
                  <ServiceLottieIcon
                    src="/lottie/why-documentation-paper.lottie"
                    label="Complete Japan COE and visa documentation"
                    fallbackIcon={FileCheck2}
                    speed={0.85}
                    className="h-7 w-7 shrink-0"
                  />
                  <h3 className="truncate text-sm font-semibold tracking-[-0.02em] text-brand-ink sm:text-[15.5px]">
                    Complete Documentation
                  </h3>
                </div>
                <p className="mt-1 text-[11px] leading-snug text-brand-ink/75 sm:text-xs">
                  Step-by-step COE, financial sponsor, translation &amp; embassy-ready checklists.
                </p>
              </div>

              {/* Lower row: Auto-sliding Hero-style liquid-glass documentation checklist strip */}
              <div
                aria-label="Japan application documentation checklist"
                className="relative z-10 mt-3 w-full overflow-hidden py-1.5"
              >
                {/* Left & right soft white fade masks */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white via-white/80 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white via-white/80 to-transparent"
                />

                <div className="why-avatar-slider flex w-max items-center">
                  {[0, 1].map((trackIdx) => (
                    <div
                      key={trackIdx}
                      aria-hidden={trackIdx === 1 || undefined}
                      className="flex shrink-0 items-center gap-2.5 pr-2.5"
                    >
                      {DOCUMENTATION_ITEMS.map(({ label, Icon }) => (
                        <div
                          key={`${trackIdx}-${label}`}
                          className="relative inline-flex shrink-0 items-center gap-1.5 overflow-hidden rounded-full border border-white/95 bg-gradient-to-b from-white/92 via-white/78 to-white/62 py-1 pr-3 pl-1.5 text-[11px] font-bold tracking-tight text-brand-ink shadow-[inset_0_1.5px_1.5px_rgba(255,255,255,0.98),inset_0_-2px_4px_rgba(20,24,31,0.07),0_6px_14px_-5px_rgba(20,24,31,0.16)] ring-1 ring-black/[0.04]"
                        >
                          {/* Convex Liquid Glass Top Specular Sheen (matches Hero & About Us glass badges) */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-1.5 top-0.5 h-1/2 rounded-full bg-gradient-to-b from-white/80 via-white/25 to-transparent"
                          />
                          <span className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/95 bg-white/95 text-brand-ink shadow-[0_1px_3px_rgba(20,24,31,0.12)]">
                            <Icon className="h-3 w-3" aria-hidden="true" />
                          </span>
                          <span className="relative z-10 whitespace-nowrap">
                            {label}
                          </span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </article>

            {/* TILE 3B — Lower Medium-Tall Card: "Support Until Departure" (Our Services Olive Card Theme) */}
            <article className="why-top-card group relative flex min-h-0 flex-1 flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/15 bg-gradient-to-br from-[#556633] via-[#4B5B2C] to-[#3F4E24] p-4 ring-1 ring-black/[0.08] shadow-[0_18px_40px_-14px_rgba(32,40,18,0.24)] transition-[border-color] duration-300 ease-out sm:p-5 xl:p-5.5">
              {/* Subtle organic sheen blobs matching Our Services cards */}
              <div
                aria-hidden="true"
                className="services-hscroll-blob pointer-events-none absolute -top-10 -right-8 z-0 h-36 w-36 rounded-full opacity-25"
              />
              <div
                aria-hidden="true"
                className="services-hscroll-blob pointer-events-none absolute -bottom-12 -left-6 z-0 h-44 w-44 rounded-full opacity-20"
              />

              {/* Top Departure Scene: Departing Student with Suitcase + Real Airplane Taking Off */}
              {media?.supportDeparture?.src && (
                <div className="relative z-10 h-[154px] w-full overflow-hidden rounded-2xl bg-black/15 shadow-md ring-1 ring-white/20 sm:h-[168px] lg:h-auto lg:min-h-[104px] lg:max-h-[188px] lg:flex-1">
                  <img
                    src={media.supportDeparture.src}
                    alt={media.supportDeparture.alt || 'Nepali student departing with suitcase as airplane takes off'}
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_28%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
                  />
                </div>
              )}

              {/* Bottom concise editorial copy in crisp white matching Our Services cards */}
              <div className="relative z-10 mt-3 shrink-0 xl:mt-3.5">
                <h3 className="text-lg font-semibold tracking-[-0.025em] text-white sm:text-[1.22rem] xl:text-[1.32rem]">
                  Support Until Departure
                </h3>
                <p className="mt-1 max-w-[32ch] text-xs leading-[1.52] text-white/85 xl:text-[13px]">
                  Guided visa stamping, pre-departure briefing, and boarding
                  support until takeoff.
                </p>
              </div>
            </article>
          </div>
        </div>

        {/* ================================================================
            BOTTOM BAND: 2 UNEQUAL-WIDTH HORIZONTAL CARDS
           ================================================================ */}
        <div className="why-bottom-band mt-3.5 grid grid-cols-1 gap-4 md:grid-cols-12 lg:mt-4">
          {/* TILE 4 (BOTTOM-LEFT, 4 cols): Clean Split Card — Left Olive Copy | Right White 3D Study Cap */}
          <article className="why-bottom-card group relative flex items-stretch overflow-hidden rounded-[1.5rem] border border-white/90 bg-white ring-1 ring-black/[0.06] shadow-[0_16px_38px_-14px_rgba(20,24,31,0.12)] transition-[border-color] duration-300 ease-out md:col-span-5 lg:col-span-4">
            {/* Left Olive Section: Crisp White Copy Only */}
            <div className="relative flex min-w-0 flex-1 flex-col justify-center overflow-hidden bg-gradient-to-br from-[#556633] via-[#4B5B2C] to-[#3F4E24] px-5 py-5 sm:px-6">
              <div
                aria-hidden="true"
                className="services-hscroll-blob pointer-events-none absolute -top-10 -left-8 z-0 h-32 w-32 rounded-full opacity-25"
              />
              <h3 className="relative z-10 text-base font-semibold tracking-[-0.02em] text-white sm:text-[1.05rem]">
                Trusted N5 Classes &amp; Exam Prep
              </h3>
              <p className="relative z-10 mt-1 text-[11.5px] leading-[1.55] text-white/85 sm:text-xs">
                Minna no Nihongo N5 classes with weekly JLPT &amp; NAT mock tests.
              </p>
            </div>

            {/* Right Clean White Stage: 3D Graduation Cap pops with full contrast */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative flex w-[108px] shrink-0 items-center justify-center overflow-hidden bg-white px-2 py-4 sm:w-[120px]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(rgba(20,24,31,0.12)_1.2px,transparent_1.2px)] [background-size:16px_16px] opacity-60" />
              <div className="absolute h-20 w-20 rounded-full bg-white/95 blur-md" />
              <img
                src="/study-cap-3d.png"
                alt=""
                width={256}
                height={256}
                loading="lazy"
                decoding="async"
                className="why-float-3d relative z-10 h-[72px] w-[72px] object-contain drop-shadow-[0_10px_14px_rgba(20,24,31,0.18)] sm:h-[82px] sm:w-[82px]"
              />
              <div className="absolute bottom-3 h-2.5 w-14 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,24,31,0.16)_0%,transparent_72%)]" />
            </div>
          </article>

          {/* TILE 5 (BOTTOM-RIGHT, 8 cols): Student Trust + Looping Japan City Strip */}
          <article className="why-bottom-card group relative flex flex-col justify-between gap-4 overflow-hidden rounded-[1.5rem] border border-white/95 bg-gradient-to-b from-white/98 via-white/96 to-white/93 px-5 py-4.5 ring-1 ring-black/[0.06] shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),inset_0_-3px_10px_rgba(20,24,31,0.04),0_16px_38px_-14px_rgba(20,24,31,0.1)] transition-[border-color] duration-300 ease-out [contain:layout_paint] will-change-transform sm:flex-row sm:items-center sm:px-6 sm:py-5 md:col-span-7 lg:col-span-8 lg:px-7">
            <GlassCardSheen />
            {/* Architectural Dotted Background Layer (matches all other cards) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(rgba(20,24,31,0.14)_1.3px,transparent_1.3px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_92%_90%_at_50%_50%,#000_68%,rgba(0,0,0,0.35)_100%)]"
            />

            {/* Left Student-Trust Cluster with soft blurred backdrop over dots */}
            <div className="relative z-10 flex shrink-0 flex-wrap items-center gap-3.5">
              <TextBlurVeil className="-inset-x-4 -inset-y-3" />
              <div className="flex items-center -space-x-2.5">
                {avatars.slice(0, 4).map((avatar, idx) => (
                  <div
                    key={idx}
                    className="h-11 w-11 overflow-hidden rounded-full border-2 border-white bg-zinc-100 shadow-xs"
                  >
                    <img
                      src={avatar.src}
                      alt={avatar.alt || ''}
                      width={88}
                      height={88}
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ))}
              </div>

              <div>
                <div
                  className="flex items-center gap-0.5"
                  aria-label="5 out of 5 student and parent trust"
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#007A42] text-[#007A42]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-1 text-sm font-semibold tracking-[-0.015em] text-brand-ink">
                  Trusted by Nepali Students &amp; Parents
                </p>
              </div>
            </div>

            {/* Hairline Vertical Divider */}
            <span
              aria-hidden="true"
              className="relative z-10 hidden h-10 w-px shrink-0 bg-zinc-200/85 xl:block"
            />

            {/* Right Looping Japan City Strip (Tokyo, Kyoto, Osaka, Hokkaido) */}
            <div
              aria-label="Japan study cities"
              className="relative z-10 min-w-0 flex-1 overflow-hidden py-1"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent"
              />

              <div className="why-avatar-slider flex w-max items-center">
                {[0, 1].map((trackIdx) => (
                  <div
                    key={trackIdx}
                    aria-hidden={trackIdx === 1 || undefined}
                    className="flex shrink-0 items-center gap-3 pr-3"
                  >
                    {LOOPING_JAPAN_CITIES.map((city) => (
                      <span
                        key={`${trackIdx}-${city}`}
                        className="relative inline-flex shrink-0 items-center gap-1.5 overflow-hidden rounded-full border border-white/95 bg-gradient-to-b from-white/92 via-white/78 to-white/62 px-3 py-1.5 text-xs font-bold tracking-tight text-brand-ink shadow-[inset_0_1.5px_1.5px_rgba(255,255,255,0.98),inset_0_-2px_4px_rgba(20,24,31,0.06),0_6px_14px_-5px_rgba(20,24,31,0.14)] ring-1 ring-black/[0.04]"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-1.5 top-0.5 h-1/2 rounded-full bg-gradient-to-b from-white/80 via-white/20 to-transparent"
                        />
                        <DestinationCityIcon
                          city={city}
                          className="pointer-events-none relative z-10 h-4 w-4 text-[#007A42]"
                        />
                        <span className="relative z-10">{city}</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
