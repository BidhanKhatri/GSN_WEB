import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import DestinationCityIcon from './DestinationCityIcon.jsx';

gsap.registerPlugin(useGSAP);

const DESTINATIONS = [
  { city: 'Tokyo', weight: 'font-extrabold tracking-[-0.03em]' },
  { city: 'Kyoto', weight: 'font-bold italic tracking-[-0.02em]' },
  { city: 'Osaka', weight: 'font-black tracking-[-0.035em]' },
  { city: 'Hokkaido', weight: 'font-semibold tracking-[0.01em]' },
  { city: 'Fukuoka', weight: 'font-extrabold tracking-[-0.02em]' },
  { city: 'Nagoya', weight: 'font-bold tracking-[-0.015em]' },
  { city: 'Sapporo', weight: 'font-extrabold tracking-[-0.025em]' },
  { city: 'Yokohama', weight: 'font-bold tracking-[-0.01em]' },
];

function DestinationWordmark({ item, isDuplicate = false }) {
  return (
    <Link
      to={`/appointments?city=${encodeURIComponent(item.city)}`}
      tabIndex={isDuplicate ? -1 : 0}
      aria-hidden={isDuplicate || undefined}
      data-cursor={`Study in ${item.city}`}
      className="group inline-flex shrink-0 items-center gap-2.5 text-brand-ink/90 transition-all duration-200 hover:-translate-y-0.5 hover:text-brand-ink focus-visible:rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:ring-offset-4 focus-visible:ring-offset-brand-panel"
    >
      <DestinationCityIcon
        city={item.city}
        className="h-6 w-6 shrink-0 text-brand-ink/90 transition-transform duration-200 group-hover:scale-110 group-hover:text-brand-ink sm:h-7 sm:w-7"
      />
      <span className={`text-xl leading-none sm:text-2xl ${item.weight}`}>
        {item.city}
      </span>
    </Link>
  );
}

/**
 * DestinationsMarqueeSection
 * Minimal, editorial infinite right-to-left destination wordmark strip directly
 * on the clean page surface with smooth left/right edge-fade masks.
 *
 * - Seamless 2x duplicated GSAP `xPercent: 0 -> -50` infinite loop + pure CSS
 *   `@keyframes gsn-marquee-rtl` fallback.
 * - Smoothly pauses on hover/focus, pauses off-screen via IntersectionObserver,
 *   and switches to a clean static wrap under `prefers-reduced-motion: reduce`.
 */
export default function DestinationsMarqueeSection() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const tweenRef = useRef(null);

  const [gsapActive, setGsapActive] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const isHoverPausedRef = useRef(false);
  const isInViewRef = useRef(true);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const syncPlaybackRate = (instant = false) => {
    const tween = tweenRef.current;
    if (!tween) return;
    const shouldPause = isHoverPausedRef.current || !isInViewRef.current;
    const targetScale = shouldPause ? 0 : 1;

    if (instant) {
      tween.timeScale(targetScale);
    } else {
      gsap.to(tween, {
        timeScale: targetScale,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  };

  useGSAP(
    () => {
      if (prefersReducedMotion) {
        setGsapActive(false);
        return undefined;
      }

      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return undefined;

      gsap.set(track, { xPercent: 0, force3D: true });
      const tween = gsap.to(track, {
        xPercent: -50,
        duration: 30,
        ease: 'none',
        repeat: -1,
        force3D: true,
      });

      tweenRef.current = tween;
      setGsapActive(true);
      syncPlaybackRate(true);

      const intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          isInViewRef.current = entry.isIntersecting;
          if (sectionRef.current) {
            sectionRef.current.dataset.inview = entry.isIntersecting
              ? 'true'
              : 'false';
          }
          syncPlaybackRate(true);
        },
        { threshold: 0.02 }
      );
      intersectionObserver.observe(viewport);

      return () => {
        intersectionObserver.disconnect();
        tween.kill();
        tweenRef.current = null;
      };
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  const handlePause = () => {
    isHoverPausedRef.current = true;
    syncPlaybackRate(false);
  };

  const handleResume = () => {
    isHoverPausedRef.current = false;
    syncPlaybackRate(false);
  };

  return (
    <section
      id="japan-destinations"
      ref={sectionRef}
      data-inview="true"
      aria-label="Japan study destinations"
      className="gsn-destinations-marquee relative w-full py-3 sm:py-4"
    >
      {/* Overflowing Left Soft Surface Fade (pure alpha composite — zero Safari backdrop-filter thrash) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 bg-gradient-to-r from-brand-surface from-[28%] via-brand-surface/88 via-[62%] to-transparent sm:w-12 lg:w-14"
      />
      {/* Overflowing Right Soft Surface Fade (pure alpha composite — zero Safari backdrop-filter thrash) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 bg-gradient-to-l from-brand-surface from-[28%] via-brand-surface/88 via-[62%] to-transparent sm:w-12 lg:w-14"
      />

      <div className="relative w-full overflow-hidden border-y border-brand-ink/10 bg-brand-panel py-6 sm:py-8">
        {prefersReducedMotion ? (
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-12 gap-y-5 px-6">
            {DESTINATIONS.map((item) => (
              <DestinationWordmark key={item.city} item={item} />
            ))}
          </div>
        ) : (
          /* Full-bleed marquee with overflowing left/right white blur & fade */
          <div
            ref={viewportRef}
            onMouseEnter={handlePause}
            onMouseLeave={handleResume}
            onFocus={handlePause}
            onBlur={handleResume}
            className="relative w-full overflow-hidden py-1.5"
          >
            <div
              ref={trackRef}
              className={`relative flex w-max items-center will-change-transform ${
                gsapActive ? '' : 'gsn-marquee-css-fallback'
              }`}
            >
              {/* Primary Track */}
              <div className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16 lg:gap-20 lg:pr-20">
                {DESTINATIONS.map((item) => (
                  <DestinationWordmark key={`a-${item.city}`} item={item} />
                ))}
              </div>

              {/* Exact Duplicate Track for Zero-Seam -50% Infinite Loop */}
              <div
                aria-hidden="true"
                className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16 lg:gap-20 lg:pr-20"
              >
                {DESTINATIONS.map((item) => (
                  <DestinationWordmark
                    key={`b-${item.city}`}
                    item={item}
                    isDuplicate
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
