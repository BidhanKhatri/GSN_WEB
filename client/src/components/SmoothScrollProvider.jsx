import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ReactLenis, useLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Detect Safari (macOS & iOS).
 * WebKit's native CoreAnimation compositor already provides 60/120Hz hardware
 * momentum scrolling; intercepting `wheel` events in JS causes trackpad stutter
 * in Safari, so Safari uses native vertical scrolling while section-level
 * exponential lerp (e.g., Our Services) supplies silky horizontal inertia.
 */
function isSafariBrowser() {
  if (typeof navigator === 'undefined') return false;
  return /^((?!chrome|android|crios|fxios|edgios).)*safari/i.test(
    navigator.userAgent
  );
}

/**
 * Synchronizes Lenis smooth lerp scrolling directly with GSAP's ticker
 * and ScrollTrigger on Chromium & Firefox desktop browsers.
 */
function LenisGsapBridge() {
  const { pathname } = useLocation();

  const lenis = useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    if (!lenis) return undefined;

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    // Required by Lenis + GSAP: prevents frame-delta clamping hitches
    gsap.ticker.lagSmoothing(0);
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
 * preserves Safari's native 120Hz CoreAnimation momentum scrolling with zero
 * JS wheel interception while keeping ScrollTrigger cleanly synced.
 */
function NativeScrollBridge() {
  const { pathname } = useLocation();

  useEffect(() => {
    gsap.ticker.lagSmoothing(0);
  }, []);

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
    const handleChange = (event) =>
      setUseNativeScroll(safari || event.matches);

    mediaQuery.addEventListener?.('change', handleChange);
    return () => mediaQuery.removeEventListener?.('change', handleChange);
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
        lerp: 0.075,
        smoothWheel: true,
        wheelMultiplier: 0.88,
        syncTouch: false,
        touchMultiplier: 1.4,
        anchors: { offset: -86 },
      }}
    >
      <LenisGsapBridge />
      {children}
    </ReactLenis>
  );
}
