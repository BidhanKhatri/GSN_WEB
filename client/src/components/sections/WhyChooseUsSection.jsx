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
      className={`pointer-events-none absolute -inset-x-4 -inset-y-2.5 -z-10 rounded-3xl bg-white/88 backdrop-blur-[5px] [mask-image:radial-gradient(ellipse_88%_86%_at_50%_50%,#000_64%,transparent_100%)] ${className}`}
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

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Top decorative edge wave + section header badge
        gsap.fromTo(
          '.why-header-reveal',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power2.inOut',
            overwrite: 'auto',
            force3D: true,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 90%',
              end: 'bottom 8%',
              toggleActions: 'play reverse play reverse',
              invalidateOnRefresh: true,
              refreshPriority: -1,
            },
          }
        );

        // 2. Top 3-column Bento band — smooth ease-in-out on both scroll down & scroll up
        gsap.fromTo(
          '.why-top-card',
          { y: 32, opacity: 0, scale: 0.985 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            stagger: 0.09,
            ease: 'power2.inOut',
            overwrite: 'auto',
            force3D: true,
            scrollTrigger: {
              trigger: '.why-top-band',
              start: 'top 88%',
              end: 'bottom 10%',
              toggleActions: 'play reverse play reverse',
              invalidateOnRefresh: true,
              refreshPriority: -1,
            },
          }
        );

        // 3. Bottom 2-card Bento band — independent smooth ease-in-out on scroll down & up
        gsap.fromTo(
          '.why-bottom-card',
          { y: 28, opacity: 0, scale: 0.985 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.inOut',
            overwrite: 'auto',
            force3D: true,
            scrollTrigger: {
              trigger: '.why-bottom-band',
              start: 'top 92%',
              end: 'bottom 8%',
              toggleActions: 'play reverse play reverse',
              invalidateOnRefresh: true,
              refreshPriority: -1,
            },
          }
        );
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
      className="relative w-full overflow-hidden bg-brand-surface px-3 pt-8 pb-3 sm:px-5 sm:pt-12 sm:pb-4 lg:px-6 lg:pt-14 lg:pb-4"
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
            className="min-h-[210px] w-full origin-top scale-y-[0.56] object-cover object-top sm:min-h-[260px] lg:min-h-0 lg:h-auto"
          />
        </div>
      )}

      <div className="relative z-10 mx-1 sm:mx-2">
        {/* Compact Frosted Section Badge (matched to Four-Step Admissions Process) */}
        <div className="why-header-reveal mb-3 flex items-center justify-between gap-4 sm:mb-4">
          <h2
            id="why-choose-gsn-heading"
            className="relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-white/95 bg-gradient-to-b from-white/95 via-white/90 to-white/82 py-1 pr-3 pl-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-brand-ink shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),0_6px_16px_-6px_rgba(20,24,31,0.12)] ring-1 ring-black/[0.05] backdrop-blur-md xl:py-1.5 xl:pr-3.5 xl:pl-2.5 xl:text-[11px]"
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
            TOP BAND: 3 EQUAL-WIDTH MODERN BENTO COLUMNS
           ================================================================ */}
        <div className="why-top-band grid grid-cols-1 gap-4 lg:grid-cols-3 lg:items-stretch">
          {/* --------------------------------------------------------------
              TILE 1 (TOP-LEFT): Direct Counseling — Live iPhone Chat Mockup
             -------------------------------------------------------------- */}
          <article className="why-top-card group relative flex min-h-[430px] flex-col items-center justify-between overflow-hidden rounded-[1.5rem] border border-white/95 bg-gradient-to-b from-white/98 via-white/96 to-white/93 pt-6 ring-1 ring-black/[0.06] shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),inset_0_-3px_10px_rgba(20,24,31,0.04),0_16px_38px_-14px_rgba(20,24,31,0.1)] backdrop-blur-md transition-[border-color] duration-300 ease-out lg:h-[468px]">
            <GlassCardSheen />
            {/* Architectural Dotted Background Layer */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(rgba(20,24,31,0.15)_1.35px,transparent_1.35px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_92%_90%_at_50%_50%,#000_68%,rgba(0,0,0,0.35)_100%)]"
            />

            {/* Top live status header */}
            <div className="relative z-10 flex items-center gap-2 rounded-full border border-white/95 bg-white/92 px-3.5 py-1 text-sm font-semibold tracking-[-0.01em] text-brand-ink shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_4px_12px_-4px_rgba(20,24,31,0.08)] backdrop-blur-md">
              <TextBlurVeil className="-inset-x-5 -inset-y-3" />
              <span>Direct Counseling</span>
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8DC63F] opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#007A42]" />
              </span>
            </div>

            {/* Cropped iPhone 16 Pro Chat Frame */}
            <div className="relative z-10 mt-5 w-[258px] flex-1 rounded-t-[2.4rem] border-[7px] border-b-0 border-[#14181F] bg-white px-3.5 pt-2.5 shadow-[0_-10px_36px_rgba(20,24,31,0.12)] transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:w-[274px]">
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
          <article className="why-top-card group relative flex min-h-[430px] overflow-hidden rounded-[1.5rem] border border-white/95 bg-[radial-gradient(ellipse_125%_64%_at_50%_108%,#C7D936_0%,#8AA134_32%,#E4EEA3_56%,#FFFFFF_80%)] p-[9px] ring-1 ring-black/[0.06] shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.98),0_16px_38px_-14px_rgba(20,24,31,0.12)] transition-[border-color] duration-300 ease-out sm:p-[11px] lg:h-[468px]">
            <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[1.1rem] border border-zinc-200/65 bg-white">
              {/* Top-left editorial copy */}
              <div className="relative z-10 px-6 pt-6 sm:px-7 sm:pt-7">
                <h3 className="text-xl font-semibold tracking-[-0.025em] text-brand-ink sm:text-[1.35rem]">
                  Guided Nepal-to-Japan Roadmap
                </h3>
                <p className="mt-2 max-w-[32ch] text-xs leading-[1.6] text-brand-ink/75 sm:text-[13.5px]">
                  Honest school matching, eligibility checks, and step-by-step
                  counseling tailored for Nepali students and parents.
                </p>
              </div>

              {/* Centered Interactive 3D Isometric Nepal-to-Japan Pathway Model */}
              <div className="relative z-10 -mt-1 flex flex-1 items-center justify-center overflow-hidden px-1">
                <WhyPathway3DVisual modelImage={media?.pathwayModel3d} />
              </div>
            </div>
          </article>

          {/* --------------------------------------------------------------
              TILE 3 (TOP-RIGHT COLUMN): 2 Stacked Cards (Compact + Tall)
             -------------------------------------------------------------- */}
          <div className="flex flex-col gap-4 lg:h-[468px]">
            {/* TILE 3A — Upper Compact Card: "Complete Documentation" */}
            <article className="why-top-card group relative flex min-h-[132px] flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/95 bg-gradient-to-b from-white/98 via-white/96 to-white/93 px-5 py-4 ring-1 ring-black/[0.06] shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),inset_0_-3px_10px_rgba(20,24,31,0.04),0_16px_38px_-14px_rgba(20,24,31,0.1)] backdrop-blur-md transition-[border-color] duration-300 ease-out sm:px-6">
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
            <article className="why-top-card group relative flex flex-1 flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/15 bg-gradient-to-br from-[#556633] via-[#4B5B2C] to-[#3F4E24] p-5 ring-1 ring-black/[0.08] shadow-[0_18px_40px_-14px_rgba(32,40,18,0.24)] transition-[border-color] duration-300 ease-out sm:p-6">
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
                <div className="relative z-10 h-[150px] w-full overflow-hidden rounded-2xl bg-black/15 shadow-md ring-1 ring-white/20 sm:h-[164px]">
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
              <div className="relative z-10 mt-4">
                <h3 className="text-xl font-semibold tracking-[-0.025em] text-white sm:text-[1.35rem]">
                  Support Until Departure
                </h3>
                <p className="mt-1.5 max-w-[32ch] text-xs leading-[1.6] text-white/85 sm:text-[13.5px]">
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
        <div className="why-bottom-band mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* TILE 4 (BOTTOM-LEFT, 4 cols): Clean Split Card — Left Olive Copy | Right White 3D Study Cap */}
          <article className="why-bottom-card group relative flex items-stretch overflow-hidden rounded-[1.5rem] border border-white/90 bg-white ring-1 ring-black/[0.06] shadow-[0_16px_38px_-14px_rgba(20,24,31,0.12)] transition-[border-color] duration-300 ease-out lg:col-span-4">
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
          <article className="why-bottom-card group relative flex flex-col justify-between gap-5 overflow-hidden rounded-[1.5rem] border border-white/95 bg-gradient-to-b from-white/98 via-white/96 to-white/93 px-6 py-5 ring-1 ring-black/[0.06] shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),inset_0_-3px_10px_rgba(20,24,31,0.04),0_16px_38px_-14px_rgba(20,24,31,0.1)] backdrop-blur-md transition-[border-color] duration-300 ease-out sm:flex-row sm:items-center sm:px-7 lg:col-span-8">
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
