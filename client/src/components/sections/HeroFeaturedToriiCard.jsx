import { useCallback, useEffect, useRef, useState } from 'react';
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
          {/* Torii Portal Showcase (demo redirect disabled; prev/next & dots still cycle slides) */}
          <div
            aria-label={activeProgram.title}
            className="block h-full w-full"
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
                              ? 'z-10 scale-100 opacity-100 will-change-[opacity,transform]'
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
          </div>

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

        {/* Compact Dynamic Liquid-Glass Pill (disabled for demo preview) */}
        <button
          type="button"
          disabled
          aria-disabled="true"
          aria-label={activeProgram.title}
          className="relative z-30 inline-flex min-w-[186px] max-w-[236px] cursor-not-allowed items-center justify-center overflow-hidden rounded-full border border-white/80 bg-white/56 py-2 px-10 text-center text-brand-ink opacity-85 shadow-[inset_0_1.5px_1.5px_rgba(255,255,255,0.92),inset_0_-2px_5px_rgba(20,24,31,0.08),0_10px_20px_-6px_rgba(20,24,31,0.18)] backdrop-blur-sm"
        >
          {/* Convex Liquid Glass Top Specular Sheen */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 top-0.5 h-1/2 rounded-full bg-gradient-to-b from-white/55 via-white/15 to-transparent"
          />

          <span className="relative z-10 truncate text-center text-xs font-bold tracking-tight text-brand-ink">
            {activeProgram.shortLabel || activeProgram.title}
          </span>

          <span className="absolute top-1/2 right-1.5 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-white/85 bg-white/80 text-brand-ink shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_3px_8px_rgba(20,24,31,0.12)]">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </button>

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
