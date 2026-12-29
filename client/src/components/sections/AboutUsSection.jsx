import { Suspense, lazy, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, ArrowUpRight, GraduationCap } from 'lucide-react';
import { siteMedia } from '../../config/siteMedia.js';
import ServiceLottieIcon from '../ServiceLottieIcon.tsx';
import {
  AboutPointerProvider,
  useAboutPointer,
} from '../about/AboutPointerContext.jsx';
import AboutSectionCursor from '../about/AboutSectionCursor.jsx';

const AboutCharacterCanvas = lazy(
  () => import('../about/AboutCharacterCanvas.jsx')
);

gsap.registerPlugin(ScrollTrigger, useGSAP);

const BOARD_W = 680;
const BOARD_H = 720;

/**
 * 5 push-pin anchor points (strictly 1 pin per Polaroid card) inside the normalized
 * 680x720 pinboard space. Shared between the SVG thread and real push-pin images.
 */
const PIN_POINTS = [
  { id: 'pin-1', x: 242, y: 118, tilt: '-rotate-[14deg]' }, // Card 1: Career Counseling
  { id: 'pin-2', x: 406, y: 266, tilt: 'rotate-[16deg]' },  // Card 2: JLPT N5 Classes
  { id: 'pin-3', x: 172, y: 366, tilt: '-rotate-[10deg]' }, // Card 3: Study in Japan
  { id: 'pin-4', x: 274, y: 544, tilt: 'rotate-[12deg]' },  // Card 4: SSW Pathway
  { id: 'pin-5', x: 504, y: 514, tilt: 'rotate-[14deg]' },  // Card 5: Gijinkoku Visa
];

const STRING_PATH =
  'M 242 118 L 406 266 L 172 366 L 274 544 L 504 514';

function AboutUsSectionContent({
  sectionRef,
  modelUrl,
  media,
  programImages,
}) {
  const cordRef = useRef(null);
  const counselorGlassRef = useRef(null);
  const [japanArtFailed, setJapanArtFailed] = useState(false);
  const pointerStore = useAboutPointer();
  const hideNativeCursor = Boolean(pointerStore?.trackingEnabled);

  const handleCounselorMove = (e) => {
    const el = counselorGlassRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--gx', `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
  };

  const handleCounselorEnter = () => {
    const el = counselorGlassRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.to(el, {
      scaleX: 1.035,
      scaleY: 0.975,
      duration: 0.4,
      ease: 'elastic.out(1.15, 0.48)',
      overwrite: 'auto',
    });
  };

  const handleCounselorLeave = () => {
    const el = counselorGlassRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.to(el, {
      scaleX: 1,
      scaleY: 1,
      duration: 0.55,
      ease: 'elastic.out(1.1, 0.42)',
      overwrite: 'auto',
    });
  };

  // Generously spaced 5-card zigzag constellation (zero card overlap across viewports)
  const polaroidCards = [
    {
      id: 'counseling',
      title: 'Career Counseling',
      cursorLabel: 'Free Counseling',
      to: '/programs/career-counseling',
      src: programImages?.careerCounseling,
      alt: '1-on-1 career counseling session at Global Study Network Putalisadak',
      positionClass:
        'left-[15%] top-[7%] w-[22.5%] -rotate-[1.5deg] hover:rotate-0',
    },
    {
      id: 'jlpt-n5',
      title: 'JLPT N5 Classes',
      cursorLabel: 'JLPT N5 Classes',
      to: '/programs/jlpt-n5-fast-track',
      src: programImages?.jlptN5FastTrack,
      alt: 'JLPT N5 and NAT-TEST Japanese language classes in Kathmandu',
      positionClass:
        'left-[58%] top-[15%] w-[22.5%] rotate-[1.5deg] hover:rotate-0',
    },
    {
      id: 'study-japan',
      title: 'Study in Japan',
      cursorLabel: '2027 Intakes',
      to: '/programs/study-in-japan',
      src: programImages?.studyInJapan,
      alt: 'Study in Japan student visa pathway for Nepali students',
      positionClass:
        'left-[5.5%] top-[46%] w-[22.5%] -rotate-[12deg] hover:-rotate-[5deg]',
    },
    {
      id: 'ssw-pathway',
      title: 'SSW Pathway',
      cursorLabel: 'SSW Pathway',
      to: '/programs/ssw-pathway',
      src: programImages?.sswPathway,
      alt: 'Specified Skilled Worker SSW pathway in Japan',
      positionClass:
        'left-[38.5%] top-[56%] w-[22.5%] rotate-[11deg] hover:rotate-[4deg]',
    },
    {
      id: 'gijinkoku',
      title: 'Gijinkoku Visa',
      cursorLabel: 'Gijinkoku Visa',
      to: '/programs/gijinkoku-pathway',
      src: programImages?.gijinkokuPathway,
      alt: 'Gijinkoku engineer and specialist graduate career pathway in Japan',
      positionClass:
        'left-[72.5%] top-[63%] w-[22.5%] -rotate-[8deg] hover:-rotate-[2deg]',
    },
  ];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.about-copy-reveal', {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        });

        gsap.from('.about-polaroid-card', {
          scale: 0.93,
          opacity: 0,
          duration: 0.6,
          stagger: 0.09,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.about-pinboard',
            start: 'top 82%',
            once: true,
          },
        });

        if (cordRef.current) {
          const length = cordRef.current.getTotalLength();
          gsap.set(cordRef.current, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          gsap.to(cordRef.current, {
            strokeDashoffset: 0,
            duration: 1.15,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: '.about-pinboard',
              start: 'top 80%',
              once: true,
            },
          });
        }

        gsap.from('.about-push-pin', {
          y: -14,
          scale: 0.72,
          opacity: 0,
          duration: 0.48,
          stagger: 0.09,
          ease: 'back.out(1.6)',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.about-pinboard',
            start: 'top 80%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about-us"
      ref={sectionRef}
      aria-labelledby="about-us-heading"
      className={`scroll-mt-[76px] w-full bg-brand-surface px-3 py-3 sm:px-5 sm:py-4 lg:scroll-mt-[84px] lg:px-6 lg:py-4 ${hideNativeCursor ? 'md:cursor-none [&_*]:md:cursor-none' : ''
        }`}
    >
      {/* Scoped custom cursor overlay (portal to body, activates strictly on #about-us) */}
      <AboutSectionCursor />

      {/* Full-width edge-aligned dotted editorial canvas matching HeroSection width */}
      <div className="relative mx-1 flex flex-col overflow-hidden rounded-[2rem] border border-zinc-200/90 bg-[#F7F7F4] shadow-[0_14px_40px_rgba(20,24,31,0.05)] sm:mx-2 lg:min-h-[clamp(500px,calc(100svh-112px),760px)] lg:justify-between">
        {/* Rich architectural dotted grid (zero GPU blur, Safari 120fps safe) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(20,24,31,0.16)_1.35px,transparent_1.35px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_92%_90%_at_50%_50%,#000_68%,rgba(0,0,0,0.35)_100%)]"
        />

        {/* Subtle brand ambient paper washes so the dotted backdrop feels rich & layered */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(199,217,54,0.18)_0%,transparent_68%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -bottom-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(0,122,66,0.1)_0%,rgba(39,55,145,0.07)_42%,transparent_72%)]"
        />

        {/* Custom Japan Cultural Watermark Image (left side behind 3D VRM model) */}
        {media?.watermark?.src && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-0 w-full overflow-hidden select-none lg:w-[62%] lg:[mask-image:linear-gradient(to_right,#000_74%,transparent_100%)]"
          >
            <img
              src={media.watermark.src}
              alt=""
              width={1200}
              height={675}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-bottom opacity-95"
            />
          </div>
        )}

        {/* Soft feathered top-left paper scrim strictly behind left-column copy (zero Safari backdrop-filter thrash) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 z-[1] h-[340px] w-full bg-[radial-gradient(ellipse_78%_74%_at_18%_24%,rgba(247,247,244,0.82)_0%,rgba(247,247,244,0.48)_54%,transparent_100%)] lg:w-[50%]"
        />

        {/* Torn translucent sage-lime washi tape pinned at top-right corner */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 76"
          className="pointer-events-none absolute -top-2 -right-6 z-20 w-36 rotate-[36deg] drop-shadow-[0_4px_10px_rgba(20,24,31,0.08)] sm:w-44 lg:w-52"
        >
          <polygon
            points="6,10 172,4 166,18 175,30 168,44 176,58 169,70 10,74 16,60 6,46 14,32 4,20"
            fill="#C7D936"
            fillOpacity="0.48"
          />
          <polygon
            points="6,10 172,4 166,18 175,30 168,44 176,58 169,70 10,74 16,60 6,46 14,32 4,20"
            fill="#8D9E4A"
            fillOpacity="0.22"
          />
        </svg>

        {/* Top Header Bar: About Global Study Network */}
        <div className="about-copy-reveal relative z-30 mx-auto flex w-full max-w-[1680px] flex-wrap items-center justify-between gap-3 px-4 pt-5 sm:px-7 sm:pt-6 lg:px-8 lg:pt-4 xl:px-10 xl:pt-5">
          <span className="relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-white/95 bg-gradient-to-b from-white/96 via-white/92 to-white/86 py-1 pr-3 pl-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-brand-ink shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),0_6px_16px_-6px_rgba(20,24,31,0.12)] ring-1 ring-black/[0.05] xl:py-1.5 xl:pr-3.5 xl:pl-2.5 xl:text-[11px]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-2 top-0.5 h-1/2 rounded-full bg-gradient-to-b from-white/65 via-white/20 to-transparent"
            />
            <ServiceLottieIcon
              src="/lottie/about-gsn-icon.lottie?v=3"
              label="About Global Study Network"
              fallbackIcon={GraduationCap}
              speed={0.85}
              className="relative z-10 h-4.5 w-4.5 xl:h-5 xl:w-5"
            />
            <span className="relative z-10">About Global Study Network</span>
          </span>
        </div>

        {/* Main responsive grid: Left 3D VRM Avatar Highlight + Copy (5 cols) | Right Photo-Thread Pinboard (7 cols) */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1680px] flex-1 grid-cols-1 items-center gap-6 px-4 pt-3 pb-6 sm:gap-7 sm:px-7 sm:pt-4 sm:pb-8 lg:grid-cols-12 lg:gap-6 lg:px-8 lg:py-3 xl:gap-9 xl:px-10 xl:py-4">
          {/* ==============================================================
              LEFT COLUMN (5 cols): Left-Aligned Copy & CTAs + Centered 3D VRM Highlight
             ============================================================== */}
          <div className="flex min-w-0 flex-col items-start text-left lg:col-span-5">
            <div className="w-full">
              {/* Fluid Left-Aligned Headline with Custom Japan Artwork + Text Fallback */}
              <h2
                id="about-us-heading"
                className="about-copy-reveal flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[clamp(1.05rem,4.4vw,1.32rem)] font-semibold leading-[1.16] tracking-[0.015em] text-brand-ink sm:flex-nowrap sm:gap-2 sm:text-xl lg:text-[clamp(1.18rem,1.45vw,1.52rem)]"
              >
                <span>Your Bridge from Nepal to</span>
                {media?.japanTextArt?.src && !japanArtFailed ? (
                  <img
                    src={media.japanTextArt.src}
                    alt="Japan"
                    width={360}
                    height={142}
                    decoding="async"
                    onError={() => setJapanArtFailed(true)}
                    className="-my-[0.25em] inline-block h-[1.8em] w-auto shrink-0 translate-y-[0.04em] object-contain align-middle select-none"
                  />
                ) : (
                  <span>Japan</span>
                )}
              </h2>

              {/* Short, Punchy Left-Aligned Consultancy Description */}
              <p className="about-copy-reveal mt-1.5 max-w-md text-xs font-semibold leading-[1.52] text-brand-ink/80 sm:mt-2 sm:text-[13px]">
                Kathmandu-based Japan study consultancy guiding Nepali students
                through JLPT classes, admissions, and COE/visa support.
              </p>
            </div>

            {/* Viewport-Aware Centered Frameless 3D VRM Upper-Body Highlight */}
            <div className="about-copy-reveal relative mx-auto my-1 flex w-full items-center justify-center">
              <div className="relative z-10 w-full">
                <Suspense
                  fallback={
                    <div className="flex h-[clamp(240px,38svh,340px)] w-full items-center justify-center bg-transparent sm:h-[clamp(280px,42svh,390px)] lg:h-[clamp(210px,calc(100svh-330px),440px)] xl:h-[clamp(240px,calc(100svh-335px),465px)]">
                      <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#007A42]/20 border-t-[#007A42]" />
                    </div>
                  }
                >
                  <AboutCharacterCanvas
                    modelUrl={modelUrl}
                    heightClass="h-[clamp(240px,38svh,340px)] sm:h-[clamp(280px,42svh,390px)] lg:h-[clamp(210px,calc(100svh-330px),440px)] xl:h-[clamp(240px,calc(100svh-335px),465px)]"
                  />
                </Suspense>
              </div>
            </div>

            {/* Action Buttons (left-aligned, keyboard accessible, magnetized brackets) */}
            <div className="about-copy-reveal flex flex-wrap items-center justify-start gap-2.5 pt-1 sm:gap-3">
              <a
                href="#our-services"
                data-cursor="Visit Our Services"
                data-cursor-variant="emerald"
                data-cursor-magnet="true"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-brand-panel px-4 py-2.5 text-xs font-bold text-brand-ink shadow-xs transition-colors duration-200 hover:bg-brand-panel-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:ring-offset-2 sm:px-5 sm:text-sm xl:py-3"
              >
                <span>Visit Our Services</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>

              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex min-h-[42px] cursor-not-allowed items-center gap-2 rounded-xl border border-brand-ink/20 bg-brand-white px-4 py-2.5 text-xs font-bold text-brand-ink opacity-65 sm:px-5 sm:text-sm xl:py-3"
              >
                <span>Explore Different Intake</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* ==============================================================
              RIGHT COLUMN (7 cols): Pinned Polaroid Photo-Thread Scrapbook
              Viewport-scaled so the 680x720 board never clips top or bottom
             ============================================================== */}
          <div className="flex min-w-0 justify-center lg:col-span-7 lg:justify-end">
            <div className="about-pinboard relative mx-auto aspect-[680/720] w-full max-w-[390px] select-none sm:max-w-[470px] md:max-w-[520px] lg:mx-0 lg:ml-auto lg:max-w-[min(560px,calc((100svh-196px)*0.94))] xl:max-w-[min(605px,calc((100svh-204px)*0.94))]">
              {/* LAYER 1: Hand-drawn ink doodles & double-ring oval behind Polaroids */}
              <svg
                aria-hidden="true"
                viewBox={`0 0 ${BOARD_W} ${BOARD_H}`}
                className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
              >
                {/* Top-center curly black ink loop above Card 1 */}
                <path
                  d="M 192 22 C 186 52, 218 66, 230 38 C 240 14, 212 12, 214 42 C 216 72, 252 80, 266 52 C 278 28, 252 26, 256 60 C 260 90, 288 106, 306 108 C 322 110, 328 84, 306 68 C 284 52, 272 82, 298 108"
                  fill="none"
                  stroke="#14181F"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Two small playful hand-drawn hearts above Card 2 */}
                <path
                  d="M 520 96 C 520 88, 509 88, 509 96 C 509 103, 520 110, 520 110 C 520 110, 531 103, 531 96 C 531 88, 520 88, 520 96 Z"
                  fill="#14181F"
                  transform="rotate(14 520 100)"
                />
                <path
                  d="M 552 108 C 552 97, 536 97, 536 108 C 536 118, 552 129, 552 129 C 552 129, 568 118, 568 108 C 568 97, 552 97, 552 108 Z"
                  fill="#14181F"
                  transform="rotate(24 552 114)"
                />

                {/* Iconic double-ring delicate oval encircling Card 3 */}
                <ellipse
                  cx="116"
                  cy="440"
                  rx="114"
                  ry="88"
                  fill="none"
                  stroke="#14181F"
                  strokeWidth="1.2"
                  strokeOpacity="0.72"
                  transform="rotate(-4 116 440)"
                />
                <ellipse
                  cx="112"
                  cy="446"
                  rx="112"
                  ry="84"
                  fill="none"
                  stroke="#14181F"
                  strokeWidth="1.1"
                  strokeOpacity="0.55"
                  transform="rotate(-9 112 446)"
                />

                {/* Right-side bold black line-art Torii Gate sketch in open gap above Card 5 */}
                <g
                  transform="translate(546, 326) rotate(12)"
                  fill="none"
                  stroke="#14181F"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M 8 24 Q 58 6 108 24" />
                  <path d="M 16 36 Q 58 22 100 36" />
                  <line x1="20" y1="54" x2="96" y2="54" />
                  <line x1="34" y1="32" x2="28" y2="104" />
                  <line x1="82" y1="32" x2="88" y2="104" />
                  <line x1="58" y1="30" x2="58" y2="54" />
                  <path d="M 14 96 Q 58 76 102 96" strokeWidth="3.5" />
                </g>

                {/* Bottom curved dashed/striped ink flourish between Card 4 & Card 5 */}
                <path
                  d="M 378 666 C 356 654, 362 628, 388 634 C 404 638, 414 650, 432 640"
                  fill="none"
                  stroke="#14181F"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray="9 11"
                />
              </svg>

              {/* Editorial Margin Callout Notes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[19%] left-[0.5%] z-20 max-w-[14%] text-right text-[9px] font-semibold leading-[1.35] text-brand-ink/85 sm:text-[11px]"
              >
                <p>Putalisadak,</p>
                <p>Kathmandu.</p>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[79%] left-[17%] z-20 max-w-[19%] text-right text-[9px] font-semibold leading-[1.35] text-brand-ink/85 sm:text-[11px]"
              >
                <p>COE &amp; visa</p>
                <p>guided step</p>
                <p>by step</p>
              </div>

              {/* Liquid-Glass Experienced Counselors Pill (replaces bottom-left GSN JAPAN stamp) */}
              <div
                ref={counselorGlassRef}
                onMouseEnter={handleCounselorEnter}
                onMouseMove={handleCounselorMove}
                onMouseLeave={handleCounselorLeave}
                style={{ '--gx': '50%', '--gy': '0%' }}
                className="group/glass absolute bottom-[1.5%] left-[2%] z-30 inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/90 bg-gradient-to-b from-white/92 via-white/85 to-white/78 py-1.5 pr-3.5 pl-2 shadow-[inset_0_1.5px_1.5px_rgba(255,255,255,0.92),inset_0_-2px_5px_rgba(20,24,31,0.08),0_10px_20px_-6px_rgba(20,24,31,0.16)] transition-[background-color,border-color,box-shadow] duration-200 will-change-transform [backface-visibility:hidden] hover:border-white hover:from-white/98 hover:to-white/88 sm:gap-2.5 sm:pr-4"
              >
                {/* Convex Liquid Glass Top Specular Sheen */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-2 top-0.5 h-1/2 rounded-full bg-gradient-to-b from-white/55 via-white/15 to-transparent"
                />

                {/* Interactive Cursor-Tracking Liquid Refraction Glow */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/glass:opacity-100"
                  style={{
                    background:
                      'radial-gradient(95px circle at var(--gx) var(--gy), rgba(255,255,255,0.75), rgba(255,255,255,0.2) 45%, transparent 72%)',
                  }}
                />

                <div className="relative z-10 flex items-center -space-x-2">
                  {(media?.counselorAvatars || []).slice(0, 3).map((avatar, index) => (
                    <div
                      key={avatar.initials || index}
                      className={`flex h-6 w-6 items-center justify-center overflow-hidden rounded-full border-2 border-white/90 text-[9px] font-bold shadow-xs sm:h-7 sm:w-7 sm:text-[10px] ${avatar.bg}`}
                    >
                      {avatar.src ? (
                        <img
                          src={avatar.src}
                          alt={
                            avatar.alt ||
                            `Global Study Network counselor ${index + 1}`
                          }
                          width={64}
                          height={64}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <span>{avatar.initials}</span>
                      )}
                    </div>
                  ))}
                  <div
                    aria-label="9 plus experienced counselors"
                    className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white/90 bg-brand-panel text-[9px] font-extrabold text-brand-ink shadow-xs sm:h-7 sm:w-7 sm:text-[10px]"
                  >
                    9+
                  </div>
                </div>

                <span className="relative z-10 text-[10px] font-bold tracking-tight whitespace-nowrap text-brand-ink sm:text-xs">
                  Experienced Counselors
                </span>
              </div>

              {/* LAYER 2: 5 Well-Spaced Polaroid Photo Cards (redirect disabled for demo preview) */}
              {polaroidCards.map((card) => (
                <div
                  key={card.id}
                  data-cursor={card.cursorLabel}
                  data-cursor-variant="accent"
                  className={`about-polaroid-card group absolute z-20 block cursor-default bg-brand-white p-[4px] pb-[18px] shadow-[0_12px_26px_rgba(20,24,31,0.14)] ring-1 ring-black/6 transition-transform duration-300 ease-out hover:z-30 hover:scale-[1.04] hover:shadow-[0_18px_34px_rgba(20,24,31,0.2)] sm:p-[6px] sm:pb-[24px] ${card.positionClass}`}
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-zinc-100">
                    {card.src && (
                      <img
                        src={card.src}
                        alt={card.alt}
                        width={720}
                        height={960}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    )}
                  </div>
                  <p className="mt-1.5 truncate text-center text-[8px] font-bold tracking-[-0.01em] text-brand-ink sm:mt-2 sm:text-[10.5px]">
                    {card.title}
                  </p>
                </div>
              ))}

              {/* LAYER 3: Taut Connecting Thread OVER Card Corners */}
              <svg
                aria-hidden="true"
                viewBox={`0 0 ${BOARD_W} ${BOARD_H}`}
                className="pointer-events-none absolute inset-0 z-30 h-full w-full overflow-visible"
              >
                {/* Soft cast shadow beneath the thread */}
                <path
                  d={STRING_PATH}
                  fill="none"
                  stroke="#14181F"
                  strokeOpacity="0.16"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  transform="translate(0, 4)"
                />

                {/* Taut Olive-Lime Connecting Thread */}
                <path
                  ref={cordRef}
                  d={STRING_PATH}
                  fill="none"
                  stroke="#5C680A"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Subtle dark thread loop anchor directly beneath each real pin base */}
                {PIN_POINTS.map((pin) => (
                  <circle
                    key={`${pin.id}-knot`}
                    cx={pin.x}
                    cy={pin.y}
                    r="3.2"
                    fill="#3E4705"
                  />
                ))}
              </svg>

              {/* LAYER 4: Real Photographic #C7D936 Push-Pins Pinning Photos & Thread */}
              {media?.pushPin?.src &&
                PIN_POINTS.map((pin) => (
                  <div
                    key={pin.id}
                    aria-hidden="true"
                    style={{
                      left: `${(pin.x / BOARD_W) * 100}%`,
                      top: `${(pin.y / BOARD_H) * 100}%`,
                    }}
                    className="pointer-events-none absolute z-40 w-[5.2%] -translate-x-1/2 -translate-y-[82%]"
                  >
                    <img
                      src={media.pushPin.src}
                      alt=""
                      width={160}
                      height={235}
                      loading="lazy"
                      decoding="async"
                      className={`about-push-pin h-auto w-full object-contain drop-shadow-[0_4px_6px_rgba(20,24,31,0.22)] ${pin.tilt}`}
                    />
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * AboutUsSection
 * Wraps the `#about-us` section in `AboutPointerProvider` so a single scoped
 * pointer listener drives both the GSAP `quickTo` custom cursor and the Three.js
 * VRM upper-body avatar with zero per-frame React re-renders.
 */
export default function AboutUsSection({
  modelUrl = '/models/gsn-student.vrm',
  media = siteMedia.about,
  programImages = siteMedia.hero.featuredProgramImages,
}) {
  const sectionRef = useRef(null);

  return (
    <AboutPointerProvider sectionRef={sectionRef}>
      <AboutUsSectionContent
        sectionRef={sectionRef}
        modelUrl={modelUrl}
        media={media}
        programImages={programImages}
      />
    </AboutPointerProvider>
  );
}
