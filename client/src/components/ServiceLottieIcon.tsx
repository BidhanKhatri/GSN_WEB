import { useCallback, useEffect, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import type { DotLottie } from '@lottiefiles/dotlottie-react';
import { Settings } from 'lucide-react';

const RENDER_CONFIG = { autoResize: true } as const;

export interface ServiceLottieIconProps {
  src?: string;
  label?: string;
  speed?: number;
  fallbackIcon?: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  className?: string;
}

/**
 * ServiceLottieIcon
 * Compact always-on, zero-hover animated services icon powered by
 * `@lottiefiles/dotlottie-react` for the "Our Services" pill header.
 * Falls back cleanly to a crisp static icon while loading, on asset error,
 * or when `prefers-reduced-motion: reduce` is enabled.
 */
export default function ServiceLottieIcon({
  src = '/lottie/our-services-icon.lottie',
  label = 'Our Services',
  speed = 0.65,
  fallbackIcon: FallbackIcon = Settings,
  className = 'h-6 w-6',
}: ServiceLottieIconProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(
    () => {
      if (typeof window === 'undefined') return false;
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
  );
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(
    src ? 'loading' : 'error'
  );

  const containerRef = useRef<HTMLSpanElement | null>(null);
  const dotLottieRef = useRef<DotLottie | null>(null);
  const isInViewRef = useRef<boolean>(true);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    setStatus(src ? 'loading' : 'error');
  }, [src]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const syncPlayback = useCallback(() => {
    const instance = dotLottieRef.current;
    if (!instance || !instance.isLoaded) return;
    const tabVisible =
      typeof document === 'undefined' || document.visibilityState === 'visible';
    if (!prefersReducedMotion && isInViewRef.current && tabVisible) {
      instance.play();
    } else {
      instance.pause();
    }
  }, [prefersReducedMotion]);

  // Pause off-screen & background-tab Lottie canvas loops to keep scroll locked at 60/120fps
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
        syncPlayback();
      },
      { rootMargin: '80px', threshold: 0.01 }
    );
    observer.observe(node);

    const onVis = () => syncPlayback();
    document.addEventListener('visibilitychange', onVis);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [syncPlayback]);

  useEffect(() => {
    syncPlayback();
  }, [syncPlayback]);

  useEffect(() => {
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = null;
      dotLottieRef.current = null;
    };
  }, []);

  const handleRef = useCallback(
    (dotLottie: DotLottie | null) => {
      cleanupRef.current?.();
      cleanupRef.current = null;
      dotLottieRef.current = dotLottie;
      if (!dotLottie) return;

      const onLoad = () => {
        setStatus('loaded');
        syncPlayback();
      };
      const onError = () => setStatus('error');

      dotLottie.addEventListener('load', onLoad);
      dotLottie.addEventListener('loadError', onError);
      if (dotLottie.isLoaded) onLoad();

      cleanupRef.current = () => {
        dotLottie.removeEventListener('load', onLoad);
        dotLottie.removeEventListener('loadError', onError);
      };
    },
    [syncPlayback]
  );

  const showStaticFallback = prefersReducedMotion || !src || status === 'error';

  return (
    <span
      ref={containerRef}
      title={label}
      aria-hidden="true"
      className={`pointer-events-none relative inline-flex shrink-0 items-center justify-center ${className}`}
    >
      {(showStaticFallback || status === 'loading') && (
        <FallbackIcon
          aria-hidden
          className={`h-4 w-4 text-[#4B5B2C] transition-opacity duration-200 ${
            status === 'loaded' && !showStaticFallback
              ? 'opacity-0'
              : 'opacity-100'
          }`}
        />
      )}

      {!showStaticFallback && (
        <span
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <DotLottieReact
            src={src}
            autoplay={!prefersReducedMotion}
            loop={!prefersReducedMotion}
            speed={speed}
            dotLottieRefCallback={handleRef}
            renderConfig={RENDER_CONFIG}
            className="pointer-events-none h-full w-full"
          />
        </span>
      )}
    </span>
  );
}
