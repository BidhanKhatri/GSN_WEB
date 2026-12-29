import { useEffect, useRef, useState } from 'react';
import { useLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Plane } from 'lucide-react';
import { siteMedia } from '../config/siteMedia.js';
import { preloadVrmBuffer } from '../utils/vrmPreloader.js';

gsap.registerPlugin(ScrollTrigger);

const SESSION_KEY = 'gsn_first_visit_loaded_v2';
const MIN_DISPLAY_MS = 1250;
const MAX_WAIT_MS = 4500;
const RING_RADIUS = 76;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const CRITICAL_IMAGE_URLS = [
  siteMedia.about?.logo3d?.src,
  siteMedia.brand?.logo?.src,
  siteMedia.hero?.cutoutSlides?.[0]?.src,
  siteMedia.hero?.cutoutBgLayer?.src,
  siteMedia.hero?.featuredCardFrame?.src,
  siteMedia.hero?.featuredProgramImages?.studyInJapan,
  siteMedia.about?.watermark?.src,
].filter(Boolean);

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    const done = () => resolve();
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(done).catch(done);
      } else {
        done();
      }
    };
    img.onerror = done;
    img.src = src;
  });
}

function getPhaseLabel(percent) {
  if (percent < 32) return 'Loading Brand & Typography';
  if (percent < 68) return 'Preparing Study in Japan Showcase';
  if (percent < 96) return 'Caching 3D Student Guide';
  return 'Ready for Takeoff';
}

/**
 * SitePreloader
 * Fancy Awwwards-inspired first-visit preloader in Global Study Network's
 * signature #C7D936 lime theme featuring the floating 3D GSN globe-and-book
 * emblem (`3d_GSN_logo`), orbital progress ring, live asset milestone pills,
 * monumental tabular counter, and two-layer GSAP curtain reveal.
 */
export default function SitePreloader() {
  const lenis = useLenis();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !window.sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });
  const [displayPercent, setDisplayPercent] = useState(0);
  const [milestones, setMilestones] = useState({
    fonts: false,
    images: false,
    vrm: false,
  });

  const rootRef = useRef(null);
  const mainCurtainRef = useRef(null);
  const trailCurtainRef = useRef(null);
  const contentRef = useRef(null);
  const logoStageRef = useRef(null);
  const barFillRef = useRef(null);
  const ringProgressRef = useRef(null);
  const exitedRef = useRef(false);

  // Lock page scroll & pause Lenis strictly while preloader is active
  useEffect(() => {
    if (!visible) return undefined;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    lenis?.stop?.();

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      lenis?.start?.();
    };
  }, [visible, lenis]);

  useEffect(() => {
    if (!visible) return undefined;

    let cancelled = false;
    const startTime = performance.now();
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const buckets = {
      fonts: 0,
      images: 0,
      vrm: 0,
    };

    const getRealTarget = () =>
      Math.min(
        1,
        buckets.fonts * 0.12 + buckets.images * 0.43 + buckets.vrm * 0.45
      );

    // 1. Webfonts readiness
    if (document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          buckets.fonts = 1;
          if (!cancelled) {
            setMilestones((prev) => (prev.fonts ? prev : { ...prev, fonts: true }));
          }
        })
        .catch(() => {
          buckets.fonts = 1;
          if (!cancelled) {
            setMilestones((prev) => (prev.fonts ? prev : { ...prev, fonts: true }));
          }
        });
    } else {
      buckets.fonts = 1;
      setMilestones((prev) => ({ ...prev, fonts: true }));
    }

    // 2. Critical homepage images decode
    if (CRITICAL_IMAGE_URLS.length === 0) {
      buckets.images = 1;
      setMilestones((prev) => ({ ...prev, images: true }));
    } else {
      let loadedCount = 0;
      CRITICAL_IMAGE_URLS.forEach((src) => {
        preloadImage(src).then(() => {
          loadedCount += 1;
          buckets.images = Math.min(1, loadedCount / CRITICAL_IMAGE_URLS.length);
          if (loadedCount >= CRITICAL_IMAGE_URLS.length && !cancelled) {
            setMilestones((prev) =>
              prev.images ? prev : { ...prev, images: true }
            );
          }
        });
      });
    }

    // 3. Stream & cache 3D VRM avatar into shared singleton buffer
    preloadVrmBuffer('/models/gsn-student.vrm', (ratio) => {
      buckets.vrm = Math.max(buckets.vrm, ratio);
      if (ratio >= 0.99 && !cancelled) {
        setMilestones((prev) => (prev.vrm ? prev : { ...prev, vrm: true }));
      }
    });

    // Staggered editorial entrance choreography
    if (!prefersReducedMotion && contentRef.current) {
      gsap.fromTo(
        contentRef.current.querySelectorAll('.preloader-enter'),
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }

    let current = 0;
    let lastReportedInt = -1;
    let rafId = 0;

    const triggerExit = () => {
      if (exitedRef.current || cancelled) return;
      exitedRef.current = true;

      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage restrictions in private browsing
      }

      const finish = () => {
        if (cancelled) return;
        setVisible(false);
        window.requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
      };

      if (prefersReducedMotion || !mainCurtainRef.current) {
        gsap.to(rootRef.current, {
          opacity: 0,
          duration: 0.24,
          ease: 'power2.out',
          onComplete: finish,
        });
        return;
      }

      // Signature Awwwards multi-stage reveal:
      // 3D logo lift -> typography clip-up -> #C7D936 curtain sweep -> #14181F trailing wipe
      const tl = gsap.timeline({ onComplete: finish });

      if (logoStageRef.current) {
        tl.to(
          logoStageRef.current,
          {
            scale: 1.07,
            y: -18,
            duration: 0.24,
            ease: 'power2.out',
            force3D: true,
          },
          0
        );
      }

      if (contentRef.current) {
        tl.to(
          contentRef.current,
          {
            y: -34,
            opacity: 0,
            duration: 0.36,
            ease: 'power3.in',
            force3D: true,
          },
          0.1
        );
      }

      tl.to(
        mainCurtainRef.current,
        {
          yPercent: -100,
          duration: 0.85,
          ease: 'power4.inOut',
          force3D: true,
        },
        0.2
      );

      if (trailCurtainRef.current) {
        tl.to(
          trailCurtainRef.current,
          {
            yPercent: -100,
            duration: 0.78,
            ease: 'power4.inOut',
            force3D: true,
          },
          0.3
        );
      }
    };

    const tick = (now) => {
      if (cancelled) return;

      const elapsed = now - startTime;
      const timedOut = elapsed >= MAX_WAIT_MS;
      const rawTarget = timedOut ? 1 : getRealTarget();

      const minElapsedMet =
        elapsed >= (prefersReducedMotion ? 320 : MIN_DISPLAY_MS);
      const effectiveTarget =
        !minElapsedMet && rawTarget > 0.94 ? 0.94 : rawTarget;

      // Exponentially damped counter & ring progression
      const step = Math.max(0.008, (effectiveTarget - current) * 0.11);
      current = Math.min(effectiveTarget, current + step);

      if (rawTarget >= 0.995 && minElapsedMet && current >= 0.992) {
        current = 1;
      }

      const pctInt = Math.min(100, Math.round(current * 100));
      if (pctInt !== lastReportedInt) {
        lastReportedInt = pctInt;
        setDisplayPercent(pctInt);
      }

      if (barFillRef.current) {
        barFillRef.current.style.transform = `scaleX(${current.toFixed(4)})`;
      }

      if (ringProgressRef.current) {
        const dashOffset = RING_CIRCUMFERENCE * (1 - current);
        ringProgressRef.current.style.strokeDashoffset = dashOffset.toFixed(2);
      }

      if (current >= 1) {
        window.setTimeout(triggerExit, prefersReducedMotion ? 60 : 150);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [visible]);

  if (!visible) return null;

  const formattedCount = String(displayPercent).padStart(2, '0');
  const logo3d = siteMedia.about?.logo3d;

  const milestoneChips = [
    { key: 'fonts', label: 'Fonts', done: milestones.fonts },
    { key: 'images', label: 'Visuals', done: milestones.images },
    { key: 'vrm', label: '3D Guide', done: milestones.vrm },
  ];

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label={`Loading Global Study Network — ${displayPercent}%`}
      className="fixed inset-0 z-[100] overflow-hidden select-none"
    >
      {/* Trailing Obsidian Accent Curtain (Awwwards 2-layer shutter reveal) */}
      <div
        ref={trailCurtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-brand-ink will-change-transform"
      />

      {/* Primary Signature #C7D936 GSN Lime Editorial Curtain */}
      <div
        ref={mainCurtainRef}
        className="relative z-20 flex h-full w-full flex-col justify-between overflow-hidden bg-[#C7D936] px-5 py-5 text-brand-ink will-change-transform sm:px-10 sm:py-8 lg:px-14 lg:py-9"
      >
        {/* Architectural Dotted Grid Pattern (zero GPU blur) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(20,24,31,0.14)_1.3px,transparent_1.3px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_90%_85%_at_50%_50%,#000_62%,rgba(0,0,0,0.2)_100%)]"
        />

        {/* Soft Studio Light Beams & Luminous Center Radial Halo behind 3D Logo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 h-[145%] w-80 -translate-x-1/2 rotate-12 rounded-full bg-white/18"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.52)_0%,rgba(255,255,255,0.18)_42%,transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(0,122,66,0.16)_0%,transparent_70%)]"
        />

        {/* Subtle Oversized Editorial Background Monogram Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden text-center"
        >
          <span className="block whitespace-nowrap text-[clamp(6rem,20vw,18rem)] font-black uppercase leading-none tracking-[-0.06em] text-brand-ink/[0.045]">
            GSN JAPAN
          </span>
        </div>

        {/* Foreground Content Wrapper */}
        <div
          ref={contentRef}
          className="relative z-10 mx-auto flex h-full w-full max-w-[1680px] flex-col justify-between"
        >
          {/* TOP EDITORIAL BAR */}
          <div className="preloader-enter flex flex-wrap items-center justify-between gap-3 border-b border-brand-ink/12 pb-3.5 sm:pb-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-ink py-1.5 pr-3.5 pl-2.5 text-brand-white shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C7D936] opacity-80 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C7D936]" />
              </span>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] sm:text-[11px]">
                Global Study Network
              </span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/55 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-brand-ink shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)] sm:text-[11px]">
              <span>KTM</span>
              <Plane className="h-3 w-3 text-[#273791]" aria-hidden="true" />
              <span>JPN</span>
              <span className="hidden text-brand-ink/40 sm:inline">&middot;</span>
              <span className="hidden sm:inline">Putalisadak-28</span>
            </div>
          </div>

          {/* CENTER FANCY 3D GSN LOGO + ORBITAL GYROSCOPE STAGE */}
          <div className="flex flex-col items-center justify-center py-4 text-center">
            <div
              ref={logoStageRef}
              className="preloader-enter relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52"
            >
              {/* Outer Rotating Dashed Architectural Orbit + Satellite Node */}
              <svg
                aria-hidden="true"
                viewBox="0 0 200 200"
                className="pointer-events-none absolute inset-0 h-full w-full animate-[spin_14s_linear_infinite] motion-reduce:animate-none"
              >
                <circle
                  cx="100"
                  cy="100"
                  r="92"
                  fill="none"
                  stroke="rgba(20,24,31,0.2)"
                  strokeWidth="1.25"
                  strokeDasharray="4 7"
                />
                <circle cx="100" cy="8" r="4" fill="#14181F" />
                <circle cx="100" cy="192" r="3" fill="#273791" />
              </svg>

              {/* Calibrated Progress SVG Ring (smoothly sweeps 0% -> 100%) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 180 180"
                className="pointer-events-none absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] -rotate-90"
              >
                <circle
                  cx="90"
                  cy="90"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="rgba(20,24,31,0.12)"
                  strokeWidth="3"
                />
                <circle
                  ref={ringProgressRef}
                  cx="90"
                  cy="90"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#14181F"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={RING_CIRCUMFERENCE}
                />
              </svg>

              {/* Soft Glossy Studio Pedestal Cradling the Floating 3D GSN Logo */}
              <div className="relative z-10 flex h-32 w-32 items-center justify-center rounded-full border border-white/95 bg-gradient-to-b from-white/90 via-white/78 to-white/62 p-3.5 shadow-[inset_0_2px_3px_rgba(255,255,255,1),0_18px_38px_-10px_rgba(20,24,31,0.2)] sm:h-38 sm:w-38 sm:p-4">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4 top-1.5 h-1/2 rounded-full bg-gradient-to-b from-white/80 via-white/20 to-transparent"
                />

                {logo3d?.src && (
                  <img
                    src={logo3d.src}
                    alt={logo3d.alt || 'Global Study Network 3D Logo'}
                    width={480}
                    height={480}
                    decoding="async"
                    fetchPriority="high"
                    className="why-island-float relative z-10 h-full w-full object-contain drop-shadow-[0_10px_14px_rgba(20,24,31,0.2)]"
                  />
                )}

                {/* Grounded pulsing shadow under floating 3D logo */}
                <span
                  aria-hidden="true"
                  className="why-island-shadow pointer-events-none absolute bottom-2.5 h-2.5 w-16 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,24,31,0.18)_0%,transparent_72%)]"
                />
              </div>
            </div>

            {/* Bold Editorial Display Headline */}
            <div className="preloader-enter mt-5 flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-1 sm:mt-6">
              <span className="text-xl font-bold italic tracking-tight text-brand-ink/85 sm:text-2xl lg:text-3xl">
                Own your
              </span>
              <span className="text-3xl font-black uppercase tracking-[-0.04em] text-brand-ink sm:text-5xl lg:text-6xl">
                FUTURE
              </span>
            </div>

            <p className="preloader-enter mt-1.5 font-jp text-xs font-bold tracking-[0.24em] text-[#4B5B2C] sm:text-sm">
              日本留学への架け橋
            </p>

            {/* Live Phase Status Pill */}
            <div className="preloader-enter mt-4 inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/72 px-4 py-1.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_8px_18px_-8px_rgba(20,24,31,0.15)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#007A42]" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-brand-ink sm:text-[11px]">
                {getPhaseLabel(displayPercent)}
              </span>
            </div>
          </div>

          {/* BOTTOM AWWWARDS MILESTONE CHIPS, OVERSIZED COUNTER & PROGRESS RAIL */}
          <div className="preloader-enter flex flex-col gap-3.5 sm:gap-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              {/* Left: Real Asset Readiness Pills */}
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-ink/60 sm:text-[11px]">
                  Study in Japan &middot; JLPT N5 &middot; COE &amp; Visa
                </span>
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  {milestoneChips.map((chip) => (
                    <span
                      key={chip.key}
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] transition-colors duration-300 sm:text-[10px] ${
                        chip.done
                          ? 'border-brand-ink bg-brand-ink text-[#C7D936]'
                          : 'border-brand-ink/25 bg-white/45 text-brand-ink/70'
                      }`}
                    >
                      {chip.done && (
                        <Check className="h-2.5 w-2.5" aria-hidden="true" />
                      )}
                      <span>{chip.label}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: Oversized Awwwards Monumental Counter */}
              <div className="ml-auto flex items-start leading-none">
                <span className="font-black tabular-nums tracking-[-0.06em] text-[clamp(3.75rem,12vw,8.5rem)] leading-[0.82] text-brand-ink">
                  {formattedCount}
                </span>
                <span className="mt-1 ml-1 text-lg font-black text-brand-ink/75 sm:mt-2 sm:text-2xl">
                  %
                </span>
              </div>
            </div>

            {/* Full-Width High-Contrast GPU Progress Rail */}
            <div className="relative h-1 w-full overflow-hidden rounded-full bg-brand-ink/15">
              <div
                ref={barFillRef}
                className="h-full w-full origin-left rounded-full bg-brand-ink will-change-transform"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
