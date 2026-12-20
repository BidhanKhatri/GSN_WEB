import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { siteMedia } from '../../config/siteMedia.js';
import { FEATURED_PROGRAMS } from '../../data/featuredPrograms.js';

/**
 * Exact inner archway clip polygon matched to tori_gate.png (1728x2304, 3:4):
 * - Top tucked cleanly behind the solid lower `nuki` crossbeam (32.5% < 33.9% inner edge)
 * - Left & right sides follow the outward taper (korobi) along the pillar centerlines
 * - Bottom aligns flush with the bottom of the Torii pillar pedestals (87.2%)
 */
const TORII_PORTAL_CLIP_PATH =
  'polygon(22.5% 32.5%, 77.5% 32.5%, 80.5% 87.2%, 19.5% 87.2%)';

const TORII_SLIDE_INTERVAL_MS = 4200;

/**
 * HeroFeaturedToriiCard
 * Interactive Torii-gate framed Featured Program slider:
 * - Cycles through all 5 core Global Study Network services inside the Torii archway
 * - Dynamically updates the bottom badge, title, subtitle, and detail-page link per slide
 * - Clicking either the Torii showcase or dynamic bottom button opens `/programs/:slug`
 */
export default function HeroFeaturedToriiCard({
  label = 'Featured Program',
  programs = FEATURED_PROGRAMS,
  frame = siteMedia.hero.featuredCardFrame,
  prefersReducedMotion = false,
}) {
  const containerRef = useRef(null);
  const jellyCtaRef = useRef(null);
  const rippleRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [resetTick, setResetTick] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : document.visibilityState === 'visible'
  );

  const count = programs.length;
  const activeProgram = programs[activeIndex] || programs[0];

  // Pause autoplay when browser tab is hidden
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const onVisibility = () => setIsTabVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Pause autoplay when scrolled off-screen
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Leak-free auto-advance timer
  useEffect(() => {
    if (count <= 1 || isPaused || !isInView || !isTabVisible || prefersReducedMotion) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, TORII_SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [count, isPaused, isInView, isTabVisible, prefersReducedMotion, resetTick]);

  const handleSelect = useCallback(
    (nextIndex) => {
      if (count <= 1) return;
      setActiveIndex(((nextIndex % count) + count) % count);
      setResetTick((t) => t + 1);
    },
    [count]
  );

  // Clean up any active jelly GSAP tweens on unmount
  useEffect(() => {
    const ctaEl = jellyCtaRef.current;
    const rippleEl = rippleRef.current;
    return () => {
      if (ctaEl) gsap.killTweensOf(ctaEl);
      if (rippleEl) gsap.killTweensOf(rippleEl);
    };
  }, []);

  // Elastic liquid-glass jelly physics handlers (pure GPU transforms + CSS vars, zero re-renders)
  const handleJellyEnter = useCallback(() => {
    const el = jellyCtaRef.current;
    if (!el || prefersReducedMotion) return;

    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      { scaleX: 1.055, scaleY: 0.945 },
      {
        scaleX: 1.02,
        scaleY: 1.02,
        y: -2,
        duration: 0.72,
        ease: 'elastic.out(1.15, 0.36)',
        overwrite: 'auto',
      }
    );
  }, [prefersReducedMotion]);

  const handleJellyMove = useCallback(
    (event) => {
      const el = jellyCtaRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const relX = event.clientX - rect.left;
      const relY = event.clientY - rect.top;

      // Update cursor-following liquid specular highlight without triggering React re-renders
      el.style.setProperty('--gx', `${relX.toFixed(1)}px`);
      el.style.setProperty('--gy', `${relY.toFixed(1)}px`);

      if (prefersReducedMotion) return;

      // Subtle fluid magnetic shift toward pointer
      const normX = (relX / rect.width - 0.5) * 2;
      const normY = (relY / rect.height - 0.5) * 2;
      gsap.to(el, {
        x: normX * 3.5,
        y: -2 + normY * 2.5,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    },
    [prefersReducedMotion]
  );

  const handleJellyDown = useCallback(
    (event) => {
      const el = jellyCtaRef.current;
      const ripple = rippleRef.current;
      if (!el || prefersReducedMotion) return;

      gsap.killTweensOf(el);
      gsap.to(el, {
        scaleX: 1.075,
        scaleY: 0.9,
        y: 1.5,
        duration: 0.13,
        ease: 'power2.out',
        overwrite: 'auto',
      });

      if (ripple) {
        const rect = el.getBoundingClientRect();
        const relX = event.clientX - rect.left;
        const relY = event.clientY - rect.top;
        gsap.killTweensOf(ripple);
        gsap.fromTo(
          ripple,
          { x: relX, y: relY, scale: 0.15, opacity: 0.75 },
          {
            scale: 2.6,
            opacity: 0,
            duration: 0.55,
            ease: 'power2.out',
          }
        );
      }
    },
    [prefersReducedMotion]
  );

  const handleJellyUp = useCallback(() => {
    const el = jellyCtaRef.current;
    if (!el || prefersReducedMotion) return;

    gsap.killTweensOf(el);
    gsap.to(el, {
      scaleX: 1.02,
      scaleY: 1.02,
      y: -2,
      duration: 0.78,
      ease: 'elastic.out(1.25, 0.32)',
      overwrite: 'auto',
    });
  }, [prefersReducedMotion]);

  const handleJellyLeave = useCallback(() => {
    const el = jellyCtaRef.current;
    if (!el) return;

    if (prefersReducedMotion) return;

    gsap.killTweensOf(el);
    gsap.to(el, {
      scaleX: 1,
      scaleY: 1,
      x: 0,
      y: 0,
      duration: 0.85,
      ease: 'elastic.out(1.1, 0.38)',
      overwrite: 'auto',
    });
  }, [prefersReducedMotion]);

  if (!activeProgram) return null;

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="hero-inner-item flex w-full flex-col items-center"
    >
      <p className="relative z-30 text-center text-xs font-bold tracking-wide text-brand-ink">
        {label}
      </p>

      <div className="relative flex w-full max-w-[308px] flex-col items-center">
        {/*
          Shared 3:4 stage keeps the inner clipPath locked pixel-for-pixel to tori_gate.png.
          Negative vertical margin trims the 12.8% top/bottom transparent padding of the PNG.
        */}
        <div className="group relative -mt-11 -mb-12 aspect-[3/4] w-full">
          {/* Clickable Torii Portal Link to active service detail page */}
          <Link
            to={activeProgram.to}
            aria-label={`View ${activeProgram.title} details`}
            className="block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:ring-offset-2 focus-visible:ring-offset-brand-panel"
          >
            {/* LAYER 1 (z-10): Clipped Inner Portal Image Slider */}
            <div
              className="absolute inset-0 z-10 overflow-hidden"
              style={{ clipPath: TORII_PORTAL_CLIP_PATH }}
            >
              {/* Soft studio fallback backdrop behind stacked slides */}
              <div className="absolute inset-0 bg-[#14181F]" />

              {/* Stacked 5-slide images inside exact Torii archway bounds */}
              <div className="absolute top-[33.8%] right-[19.5%] bottom-[12.8%] left-[19.5%] overflow-hidden">
                {programs.map((program, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <img
                      key={program.slug}
                      src={program.image.src}
                      alt={program.image.alt}
                      width={720}
                      height={960}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      aria-hidden={!isActive}
                      className={`absolute inset-0 h-full w-full object-cover object-top [backface-visibility:hidden] ${
                        prefersReducedMotion
                          ? isActive
                            ? 'opacity-100'
                            : 'opacity-0'
                          : 'transition-[opacity,transform] duration-600 ease-out ' +
                            (isActive
                              ? 'z-10 scale-100 opacity-100 will-change-[opacity,transform] group-hover:scale-[1.05]'
                              : 'z-0 scale-[1.04] opacity-0')
                      }`}
                    />
                  );
                })}

                {/* Realistic soft shadow cast beneath the Torii lower nuki crossbeam */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-8 bg-gradient-to-b from-[#0B1F3A]/40 to-transparent"
                />
                {/* Subtle bottom scrim to ground the portal edge */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-gradient-to-t from-[#0B1F3A]/45 to-transparent"
                />
              </div>
            </div>

            {/* LAYER 2 (z-20): Foreground Torii Gate Border Frame */}
            {frame?.src && (
              <img
                src={frame.src}
                alt=""
                aria-hidden="true"
                width={640}
                height={854}
                decoding="async"
                className="pointer-events-none relative z-20 h-full w-full object-contain drop-shadow-[0_10px_14px_rgba(20,24,31,0.18)] select-none"
              />
            )}
          </Link>

          {/* Compact Liquid-Glass Prev / Next Slider Arrows perched outside the Torii pillars */}
          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => handleSelect(activeIndex - 1)}
                aria-label="Previous featured program"
                className="absolute top-[58%] left-0.5 z-30 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-white/85 bg-white/75 text-brand-ink shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_4px_10px_rgba(20,24,31,0.14)] transition-transform duration-200 hover:scale-110 hover:bg-white/95 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ink"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleSelect(activeIndex + 1)}
                aria-label="Next featured program"
                className="absolute top-[58%] right-0.5 z-30 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-white/85 bg-white/75 text-brand-ink shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_4px_10px_rgba(20,24,31,0.14)] transition-transform duration-200 hover:scale-110 hover:bg-white/95 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ink"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>

        {/* Compact Dynamic Liquid-Glass Jelly Pill — Safari-friendly single glass pass + elastic hover/click physics */}
        <Link
          ref={jellyCtaRef}
          to={activeProgram.to}
          aria-label={`${activeProgram.title} — View details`}
          onMouseEnter={handleJellyEnter}
          onMouseMove={handleJellyMove}
          onMouseLeave={handleJellyLeave}
          onMouseDown={handleJellyDown}
          onMouseUp={handleJellyUp}
          style={{ '--gx': '50%', '--gy': '0%' }}
          className="group/cta relative z-30 inline-flex min-w-[186px] max-w-[236px] items-center justify-center overflow-hidden rounded-full border border-white/80 bg-white/56 py-2 px-10 text-center text-brand-ink shadow-[inset_0_1.5px_1.5px_rgba(255,255,255,0.92),inset_0_-2px_5px_rgba(20,24,31,0.08),0_10px_20px_-6px_rgba(20,24,31,0.18)] backdrop-blur-sm transition-[background-color,border-color,box-shadow] duration-200 will-change-transform [backface-visibility:hidden] hover:border-white/95 hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:ring-offset-2 focus-visible:ring-offset-brand-panel"
        >
          {/* Convex Liquid Glass Top Specular Sheen */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 top-0.5 h-1/2 rounded-full bg-gradient-to-b from-white/55 via-white/15 to-transparent"
          />

          {/* Interactive Cursor-Tracking Liquid Refraction Glow */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/cta:opacity-100"
            style={{
              background:
                'radial-gradient(95px circle at var(--gx) var(--gy), rgba(255,255,255,0.75), rgba(255,255,255,0.2) 45%, transparent 72%)',
            }}
          />

          {/* Tactile Click Liquid Ripple Wave */}
          <span
            ref={rippleRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70 opacity-0"
          />

          <span className="relative z-10 truncate text-center text-xs font-bold tracking-tight text-brand-ink">
            {activeProgram.shortLabel || activeProgram.title}
          </span>

          <span className="absolute top-1/2 right-1.5 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-white/85 bg-white/80 text-brand-ink shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_3px_8px_rgba(20,24,31,0.12)] transition-all duration-200 group-hover/cta:scale-110 group-hover/cta:border-brand-ink group-hover/cta:bg-brand-ink group-hover/cta:text-brand-panel">
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
          </span>
        </Link>

        {/* Minimal 5-Dot Slide Selector */}
        {count > 1 && (
          <div
            role="tablist"
            aria-label="Select featured program"
            className="relative z-30 mt-1.5 flex items-center justify-center gap-1.5"
          >
            {programs.map((program, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={program.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={program.title}
                  onClick={() => handleSelect(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-5 bg-brand-ink'
                      : 'w-1.5 bg-brand-ink/30 hover:bg-brand-ink/60'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
