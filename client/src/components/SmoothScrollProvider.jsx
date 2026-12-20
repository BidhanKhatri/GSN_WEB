import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ReactLenis, useLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Detect Safari (macOS & iOS) where native hardware-accelerated CoreAnimation momentum
 * scrolling already runs at 60/120Hz and JS wheel interception causes trackpad stutter.
 */
function isSafariBrowser() {
  if (typeof navigator === 'undefined') return false;
  return /^((?!chrome|android|crios|fxios|edgios).)*safari/i.test(navigator.userAgent);
}

/**
 * Synchronizes Lenis smooth scrolling with GSAP's ticker and ScrollTrigger.
 */
function LenisGsapBridge() {
  const { pathname } = useLocation();

  const lenis = useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    if (!lenis) return;

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(500, 33);
    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(updateLenis);
    };
  }, [lenis]);

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    ScrollTrigger.refresh();
  }, [pathname, lenis]);

  return null;
}

/**
 * Lightweight native-scroll bridge for Safari & reduced-motion users:
 * preserves instant native 120Hz trackpad momentum scrolling while keeping ScrollTrigger synced.
 */
function NativeScrollBridge() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}

export default function SmoothScrollProvider({ children }) {
  const [useNativeScroll, setUseNativeScroll] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      isSafariBrowser() ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const safari = isSafariBrowser();
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => setUseNativeScroll(safari || event.matches);

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  if (useNativeScroll) {
    return (
      <>
        <NativeScrollBridge />
        {children}
      </>
    );
  }

  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        lerp: 0.1,
        smoothWheel: true,
        touchMultiplier: 1.5,
      }}
    >
      <LenisGsapBridge />
      {children}
    </ReactLenis>
  );
}
