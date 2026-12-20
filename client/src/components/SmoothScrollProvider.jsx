import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ReactLenis, useLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Synchronizes Lenis smooth scrolling with GSAP's ticker and ScrollTrigger.
 * Runs inside <ReactLenis> so useLenis() has access to the active instance.
 */
function LenisGsapBridge() {
  const { pathname } = useLocation();

  const lenis = useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    if (!lenis) return;

    const updateLenis = (time) => {
      // GSAP ticker provides seconds; Lenis expects milliseconds
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(updateLenis);
    };
  }, [lenis]);

  // Reset scroll to top on client-side route navigation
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

export default function SmoothScrollProvider({ children }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => setPrefersReducedMotion(event.matches);

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Respect accessibility preference by bypassing smooth-scroll interception
  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        autoRaf: false, // Driven exclusively by GSAP ticker
        lerp: 0.09,
        smoothWheel: true,
        touchMultiplier: 1.5,
      }}
    >
      <LenisGsapBridge />
      {children}
    </ReactLenis>
  );
}
