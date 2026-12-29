import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Compass } from 'lucide-react';
import { siteMedia } from '../../config/siteMedia.js';
import { PATH_STEPS } from '../../data/pathSteps.js';
import ServiceLottieIcon from '../ServiceLottieIcon.tsx';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Clean horizontal architectural connector line aligned behind the 4 equal columns (01 -> 02 -> 03 -> 04)
const DESKTOP_RAIL_PATH = 'M 150 250 L 1050 250';
const DESKTOP_RAIL_LENGTH = 900;
const DESKTOP_RAIL_NODES = [
  { cx: 150, color: '#C7D936' },
  { cx: 450, color: '#4B5B2C' },
  { cx: 750, color: '#8FA344' },
  { cx: 1050, color: '#62733A' },
];

/**
 * Reference-inspired minimal card body in Global Study Network's olive/lime theme:
 * - Prominent highlighted 01–04 index numeral at top-left
 * - Minimal English-only uppercase title + concise 1-line summary (no Japanese text)
 * - Large, clean, highlighted bottom photo showcase
 */
function PathStepCardBody({ step }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden text-left">
      {/* Subtle organic sheen blobs matching Our Services cards */}
      <div
        aria-hidden="true"
        className="services-hscroll-blob pointer-events-none absolute -top-10 -right-8 h-40 w-40 rounded-full opacity-25"
      />
      <div
        aria-hidden="true"
        className="services-hscroll-blob pointer-events-none absolute -bottom-12 -left-6 h-48 w-48 rounded-full opacity-20"
      />

      {/* Top Highlighted Number + Minimal English Copy */}
      <div className="relative z-10 px-1 pt-0.5 pb-2.5">
        <span
          className={`block font-mono text-2xl font-black leading-none tabular-nums tracking-[-0.02em] xl:text-[1.85rem] ${step.numberColor}`}
        >
          {step.number}
        </span>

        <h3
          className={`mt-1.5 text-[0.88rem] font-bold uppercase leading-snug tracking-[0.04em] xl:text-[0.96rem] ${step.titleColor}`}
        >
          {step.title}
        </h3>

        <p
          className={`mt-1 text-[11px] font-medium leading-[1.45] xl:text-[11.5px] ${step.descColor}`}
        >
          {step.description}
        </p>
      </div>

      {/* Large Highlighted Bottom Photo Frame (primary visual focus of the card) */}
      <div
        className={`relative z-10 mt-auto min-h-0 flex-1 overflow-hidden rounded-[1.05rem] shadow-[0_12px_24px_-8px_rgba(20,24,31,0.22)] ring-1 ${step.frameBg} ${step.frameRing}`}
      >
        <div className="relative h-full w-full overflow-hidden">
          <img
            src={step.image}
            alt={step.imageAlt}
            width={640}
            height={480}
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${step.imagePosition || 'object-center'}`}
          />
        </div>
      </div>
    </div>
  );
}

/**
 * PathToJapanSection ("Your Path to Japan in Four")
 * Spaced, larger 4-column editorial card grid aligned to Our Services' left/right margins.
 * On scroll, cards enter sequentially from the bottom (positive Y rising upward) into
 * left-to-right slots 0 -> 1 -> 2 -> 3 synchronized with a connecting horizontal SVG rail.
 */
export default function PathToJapanSection() {
  const sectionRef = useRef(null);
  const desktopGridRef = useRef(null);
  const desktopCardRefs = useRef([]);
  const desktopBtnRefs = useRef([]);
  const desktopPathRef = useRef(null);
  const mobileScrollerRef = useRef(null);
  const mobileCardRefs = useRef([]);
  const mobileBtnRefs = useRef([]);
  const mobileProgressBarRef = useRef(null);

  const userSelectedRef = useRef(false);
  const activeStepRef = useRef(0);
  const [activeStep, setActiveStep] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => setReducedMotion(event.matches);
    mq.addEventListener?.('change', handleChange);
    return () => mq.removeEventListener?.('change', handleChange);
  }, []);

  // Single primary GSAP ScrollTrigger driver:
  // Sequential bottom-to-slot left-to-right placement (0 -> 1 -> 2 -> 3) + horizontal SVG progress rail
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          const gridEl = desktopGridRef.current;
          const cards = desktopCardRefs.current.filter(Boolean);
          const pathEl = desktopPathRef.current;
          if (!gridEl || cards.length === 0) return;

          // Subtle header reveal
          gsap.fromTo(
            '.path-header-item',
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
                start: 'top 86%',
                toggleActions: 'play none none reverse',
                invalidateOnRefresh: true,
                refreshPriority: -2,
              },
            }
          );

          // Unified scrubbed timeline for smooth bottom-up sequential 0 -> 1 -> 2 -> 3 placement + behind-cards SVG progress rail
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: gridEl,
              start: 'top 86%',
              end: 'center 48%',
              scrub: 0.75,
              invalidateOnRefresh: true,
              refreshPriority: -2,
              onUpdate: (self) => {
                if (userSelectedRef.current) return;
                const nextIdx = Math.min(
                  PATH_STEPS.length - 1,
                  Math.max(0, Math.round(self.progress * (PATH_STEPS.length - 1)))
                );
                if (nextIdx !== activeStepRef.current) {
                  activeStepRef.current = nextIdx;
                  setActiveStep(nextIdx);
                }
              },
            },
          });

          // 1. Draw the left-to-right connecting SVG beam behind the cards using exact path length
          if (pathEl) {
            gsap.set(pathEl, { attr: { 'stroke-dashoffset': DESKTOP_RAIL_LENGTH } });
            tl.to(
              pathEl,
              {
                attr: { 'stroke-dashoffset': 0 },
                duration: 1,
                ease: 'none',
              },
              0
            );
          }

          // 2. Each card rises cleanly from the bottom into its left-to-right slot in strict 0 -> 1 -> 2 -> 3 sequence
          cards.forEach((cardEl, index) => {
            tl.fromTo(
              cardEl,
              {
                y: 160,
                x: index === 0 ? -18 : 28,
                scale: 0.96,
                opacity: 0,
              },
              {
                y: 0,
                x: 0,
                scale: 1,
                opacity: 1,
                duration: 0.4,
                ease: 'power3.out',
                force3D: true,
              },
              index * 0.2
            );
          });
        }
      );

      // Reduced-motion desktop branch: render all 4 cards & full rail statically
      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: reduce)',
        () => {
          const cards = desktopCardRefs.current.filter(Boolean);
          const pathEl = desktopPathRef.current;
          gsap.set(cards, { clearProps: 'transform,opacity' });
          if (pathEl) {
            pathEl.setAttribute('stroke-dashoffset', '0');
          }
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // Sync active step when swiping the mobile/tablet horizontal scroll-snap deck
  useEffect(() => {
    const scroller = mobileScrollerRef.current;
    if (!scroller) return undefined;

    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const maxScroll = Math.max(1, scroller.scrollWidth - scroller.clientWidth);
        const scrollRatio = Math.min(1, Math.max(0, scroller.scrollLeft / maxScroll));

        if (mobileProgressBarRef.current) {
          const smoothScale = reducedMotion ? 1 : 0.08 + scrollRatio * 0.92;
          mobileProgressBarRef.current.style.transform = `scaleX(${smoothScale})`;
        }

        const scrollerCenter = scroller.scrollLeft + scroller.clientWidth / 2;
        let closestIndex = 0;
        let closestDist = Infinity;

        mobileCardRefs.current.forEach((cardEl, index) => {
          if (!cardEl) return;
          const cardCenter = cardEl.offsetLeft + cardEl.offsetWidth / 2;
          const dist = Math.abs(scrollerCenter - cardCenter);
          if (dist < closestDist) {
            closestDist = dist;
            closestIndex = index;
          }
        });

        if (closestIndex !== activeStepRef.current) {
          activeStepRef.current = closestIndex;
          setActiveStep(closestIndex);
        }
      });
    };

    scroller.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      scroller.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const handleSelectStep = useCallback(
    (index, scrollMobile = false) => {
      userSelectedRef.current = true;
      activeStepRef.current = index;
      setActiveStep(index);

      if (scrollMobile && mobileScrollerRef.current && mobileCardRefs.current[index]) {
        const scroller = mobileScrollerRef.current;
        const cardEl = mobileCardRefs.current[index];
        const targetLeft =
          cardEl.offsetLeft - (scroller.clientWidth - cardEl.offsetWidth) / 2;
        scroller.scrollTo({
          left: Math.max(0, targetLeft),
          behavior: reducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [reducedMotion]
  );

  const handleCardKeyDown = (event, index, isMobile) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const next = (index + 1) % PATH_STEPS.length;
      handleSelectStep(next, isMobile);
      (isMobile ? mobileBtnRefs : desktopBtnRefs).current[next]?.focus();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = (index - 1 + PATH_STEPS.length) % PATH_STEPS.length;
      handleSelectStep(prev, isMobile);
      (isMobile ? mobileBtnRefs : desktopBtnRefs).current[prev]?.focus();
    }
  };

  const currentStep = PATH_STEPS[activeStep] || PATH_STEPS[0];
  const progressFraction = (activeStep + 1) / PATH_STEPS.length;

  return (
    <section
      id="path-to-japan"
      ref={sectionRef}
      aria-labelledby="path-to-japan-heading"
      className="relative w-full overflow-x-clip bg-brand-surface px-3 pt-1 pb-6 sm:px-5 sm:pt-1.5 sm:pb-8 lg:px-6 lg:pt-1 lg:pb-10"
    >
      {/* Full-width outer stage matching Our Services left & right margins (px-3/5/6 + mx-1/2) */}
      <div className="relative z-10 mx-1 overflow-hidden rounded-[2rem] border border-zinc-200/90 bg-[#F7F7F4] pt-5 pb-6 shadow-[0_14px_40px_rgba(20,24,31,0.05)] sm:mx-2 sm:pt-6 sm:pb-7 lg:pt-6 lg:pb-8">
        {/* Subtle architectural dotted grid & ambient washes matching Our Services */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(20,24,31,0.14)_1.3px,transparent_1.3px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_92%_90%_at_50%_50%,#000_68%,rgba(0,0,0,0.3)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(199,217,54,0.16)_0%,transparent_68%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -bottom-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(0,122,66,0.09)_0%,rgba(39,55,145,0.06)_42%,transparent_72%)]"
        />

        {/* Custom Japan cultural watermark softly layered across the background (matching Our Services) */}
        {siteMedia.about?.watermark?.src && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none [mask-image:radial-gradient(ellipse_88%_88%_at_50%_55%,#000_42%,transparent_100%)]"
          >
            <img
              src={siteMedia.about.watermark.src}
              alt=""
              width={1200}
              height={675}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-bottom opacity-60"
            />
          </div>
        )}

        {/* Torn translucent sage-lime washi tape strip pinned at top-right corner (matching Our Services) */}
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

        {/* ================================================================
            SECTION HEADER (Aligned to Our Services left/right header inset)
           ================================================================ */}
        <div className="relative z-20 flex flex-col gap-5 px-5 sm:px-7 lg:flex-row lg:items-end lg:justify-between lg:px-8 xl:px-10">
          <div className="max-w-2xl">
            {/* Compact Frosted Section Eyebrow Badge */}
            <div className="path-header-item mb-3 inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-white/95 bg-gradient-to-b from-white/95 via-white/90 to-white/82 py-1 pr-3 pl-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-brand-ink shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),0_6px_16px_-6px_rgba(20,24,31,0.12)] ring-1 ring-black/[0.05] backdrop-blur-md xl:py-1.5 xl:pr-3.5 xl:pl-2.5 xl:text-[11px]">
              <ServiceLottieIcon
                src="/lottie/path-japan-icon.lottie"
                label="Your Path to Japan in Four"
                fallbackIcon={Compass}
                speed={0.85}
                className="relative z-10 h-4.5 w-4.5 xl:h-5 xl:w-5"
              />
              <span className="relative z-10">Four-Step Admissions Process</span>
            </div>

            <h2
              id="path-to-japan-heading"
              className="path-header-item text-[1.75rem] font-bold leading-[1.2] tracking-[-0.02em] text-brand-ink md:text-[2.25rem]"
            >
              Your Path to Japan in Four
            </h2>
          </div>
        </div>

        {/* ================================================================
            DESKTOP (lg+) COMPACT ~50% VIEWPORT 4-COLUMN GRID + BOTTOM-TO-SLOT MOTION
           ================================================================ */}
        <div
          ref={desktopGridRef}
          className="relative z-10 mt-5 hidden px-8 pt-2 pb-2 lg:block xl:mt-6 xl:px-10"
        >
          {/* Clean Horizontal Connecting SVG Rail Behind the 4 Spaced Cards */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 500"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="pathHorizontalRailGrad"
                gradientUnits="userSpaceOnUse"
                x1="150"
                y1="250"
                x2="1050"
                y2="250"
              >
                <stop offset="0%" stopColor="#C7D936" />
                <stop offset="35%" stopColor="#8FA344" />
                <stop offset="70%" stopColor="#62733A" />
                <stop offset="100%" stopColor="#4B5B2C" />
              </linearGradient>
            </defs>

            {/* Base architectural dashed rail */}
            <path
              d={DESKTOP_RAIL_PATH}
              fill="none"
              stroke="#4B5B2C"
              strokeOpacity="0.16"
              strokeWidth="2.5"
              strokeDasharray="6 8"
              strokeLinecap="round"
            />

            {/* Scroll-scrubbed horizontal progress beam drawing 01 -> 04 */}
            <path
              ref={desktopPathRef}
              d={DESKTOP_RAIL_PATH}
              fill="none"
              stroke="url(#pathHorizontalRailGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={DESKTOP_RAIL_LENGTH}
              strokeDashoffset={reducedMotion ? 0 : DESKTOP_RAIL_LENGTH}
            />

            {/* Subtle milestone anchor nodes behind each card column */}
            {DESKTOP_RAIL_NODES.map((node, index) => (
              <circle
                key={node.cx}
                cx={node.cx}
                cy={250}
                r={index <= activeStep ? 7 : 4.5}
                fill={node.color}
                fillOpacity={index <= activeStep ? 0.55 : 0.2}
              />
            ))}
          </svg>

          {/* Spacious 4-Column Card Grid with Card-Sized Hidden Watermark Digits Underneath */}
          <div className="relative z-10 grid grid-cols-4 items-stretch gap-5 xl:gap-7 2xl:gap-8">
            {PATH_STEPS.map((step, index) => {
              const isActive = index === activeStep;
              return (
                <div key={step.id} className="relative flex">
                  {/* Stationary Card-Sized Faded Watermark Digit (1–4) — fully covered once card settles */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 z-0 flex items-center justify-center overflow-hidden rounded-[1.2rem] select-none"
                  >
                    <span className="font-mono text-[10.5rem] font-black leading-none tabular-nums tracking-tighter text-[#4B5B2C]/[0.11] xl:text-[12.5rem] 2xl:text-[13.5rem]">
                      {index + 1}
                    </span>
                  </div>

                  {/* Animated Card Rising From Below to Completely Cover Its Watermark Digit */}
                  <div
                    ref={(el) => {
                      desktopCardRefs.current[index] = el;
                    }}
                    className="relative z-10 flex w-full"
                    style={{
                      willChange: reducedMotion ? 'auto' : 'transform, opacity',
                    }}
                  >
                    <article
                      className={`group flex h-[min(36svh,315px)] min-h-[285px] w-full flex-col overflow-hidden rounded-[1.45rem] border p-3.5 shadow-[0_18px_40px_-14px_rgba(32,40,18,0.2)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-12px_rgba(32,40,18,0.26)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 xl:h-[min(38svh,335px)] xl:p-4 ${step.cardBg} ${step.cardBorder}`}
                    >
                      <PathStepCardBody step={step} />
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================================================================
            MOBILE & TABLET (< lg) TOP 01–04 PROGRESS LINE + SCROLL-SNAP DECK
           ================================================================ */}
        <div className="relative z-10 mt-6 lg:hidden">
          {/* Interactive 01–04 Stepper & Connected Progress Line */}
          <div className="mx-5 mb-5 rounded-2xl border border-zinc-200/90 bg-brand-white/95 px-4 py-3.5 shadow-xs sm:mx-7">
            <div className="relative flex items-center justify-between">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-4 left-4 h-[2px] -translate-y-1/2 bg-zinc-200"
              />
              <span
                ref={mobileProgressBarRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-4 left-4 h-[2.5px] origin-left -translate-y-1/2 rounded-full bg-gradient-to-r from-[#C7D936] via-[#738547] to-[#4B5B2C]"
                style={{
                  transform: `scaleX(${reducedMotion ? 1 : progressFraction})`,
                  willChange: reducedMotion ? 'auto' : 'transform',
                }}
              />

              {PATH_STEPS.map((step, index) => {
                const isActive = index === activeStep;
                const isReached = index <= activeStep;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleSelectStep(index, true)}
                    aria-current={isActive ? 'step' : undefined}
                    aria-label={`Jump to Step ${step.number}: ${step.title}`}
                    className={`relative z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 font-mono text-xs font-extrabold tabular-nums transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B5B2C] ${
                      isActive
                        ? 'border-[#C7D936] bg-[#4B5B2C] text-[#E7F198] shadow-sm'
                        : isReached
                          ? 'border-[#738547] bg-[#738547] text-white'
                          : 'border-zinc-200 bg-brand-white text-brand-muted'
                    }`}
                  >
                    {step.number}
                  </button>
                );
              })}
            </div>

            <p className="mt-2.5 text-center text-xs font-semibold text-brand-ink">
              <span className="mr-1.5 font-mono font-extrabold tabular-nums text-[#4B5B2C]">
                {currentStep.number}
              </span>
              {currentStep.title}
            </p>
          </div>

          {/* Horizontal Scroll-Snap Deck (generous card size & spacing on small screens) */}
          <div
            ref={mobileScrollerRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pt-1 pb-4 sm:px-7"
            style={{ scrollbarWidth: 'none' }}
          >
            {PATH_STEPS.map((step, index) => {
              const isActive = index === activeStep;
              return (
                <div
                  key={step.id}
                  ref={(el) => {
                    mobileCardRefs.current[index] = el;
                  }}
                  className="relative w-[85vw] max-w-[360px] shrink-0 snap-center sm:w-[340px]"
                >
                  {/* Card-sized faded watermark digit fully covered behind each mobile card */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 z-0 flex items-center justify-center overflow-hidden rounded-[1.2rem] select-none"
                  >
                    <span className="font-mono text-[10rem] font-black leading-none tabular-nums tracking-tighter text-[#4B5B2C]/[0.11]">
                      {index + 1}
                    </span>
                  </div>

                  <article
                    className={`group relative z-10 flex h-[325px] w-full flex-col overflow-hidden rounded-[1.45rem] border p-4 shadow-[0_18px_40px_-14px_rgba(32,40,18,0.2)] ${step.cardBg} ${step.cardBorder}`}
                  >
                    <PathStepCardBody step={step} />
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
