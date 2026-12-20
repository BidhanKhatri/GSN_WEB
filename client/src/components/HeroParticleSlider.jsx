import { useCallback, useEffect, useRef, useState } from 'react';
import heroImg1 from '../assets/images/hero_img1.png';
import heroBg1 from '../assets/images/hero_bg_1.png';
import heroBg2 from '../assets/images/hero_bg_2.png';

/**
 * Tunable Particle Materialization (Bottom-to-Top Fade-In) Parameters
 * ---------------------------------------------------------------------------
 * PARTICLE_STEP        Base pixel sampling stride (4px = fine rounded dust grains,
 *                      auto-scaled on large screens to stay locked at 60fps).
 * AUTO_PLAY_MS         Delay between automatic slide transitions (ms).
 * ASSEMBLE_DURATION    Total bottom-to-top particle assembly duration (ms).
 * REVEAL_HANDOFF_MS    Moment when the crisp <img> fades in seamlessly over the
 *                      assembled particle silhouette (ms).
 * BRAND_TINT_RATIO     Fraction of grains starting with a #C7D936 brand shimmer
 *                      that blends into the photo's real colors as they settle.
 */
export const PARTICLE_STEP = 4;
export const AUTO_PLAY_MS = 5000;
export const ASSEMBLE_DURATION = 900;
export const REVEAL_HANDOFF_MS = 280;
export const BRAND_TINT_RATIO = 0.25;

const TWO_PI = Math.PI * 2;
const MAX_PARTICLES_TARGET = 4200;

// Brand #C7D936 RGB values for subtle launch shimmer from the active bottom tab
const BRAND_RGB = { r: 199, g: 217, b: 54 };

/**
 * Easy-to-swap hero cutout slides array.
 */
export const HERO_SLIDES = [
  {
    id: 'study',
    shortLabel: 'Study',
    label: 'Study in Japan & JLPT N5',
    accentText: 'July & Oct 2027 Intakes',
    src: heroImg1,
    alt: 'Nepali student in kimono holding Minna no Nihongo textbook for Study in Japan and JLPT N5 classes',
  },
  {
    id: 'ssw',
    shortLabel: 'SSW',
    label: 'SSW Skilled Worker',
    accentText: 'Specified Skilled Worker',
    src: heroBg1,
    alt: 'Nepali SSW Specified Skilled Worker professional in Japan',
  },
  {
    id: 'gijinkoku',
    shortLabel: 'Gijinkoku',
    label: 'Gijinkoku Engineer',
    accentText: 'Engineer & Humanities Visa',
    src: heroBg2,
    alt: 'Nepali Engineer and Specialist in Humanities professional working in Japan',
  },
];

/**
 * Compute exact object-contain + object-bottom draw rectangle inside a box.
 * Guarantees sampled canvas pixels match the rendered <img> 1:1.
 */
function getContainBottomRect(imgW, imgH, boxW, boxH) {
  const imgAspect = imgW / imgH;
  const boxAspect = boxW / boxH;

  let drawW;
  let drawH;

  if (imgAspect > boxAspect) {
    drawW = boxW;
    drawH = boxW / imgAspect;
  } else {
    drawH = boxH;
    drawW = boxH * imgAspect;
  }

  return {
    drawW,
    drawH,
    offsetX: (boxW - drawW) / 2,
    offsetY: boxH - drawH, // object-bottom alignment
  };
}

/**
 * Sample non-transparent pixels of the INCOMING cutout image into fine rounded
 * grains that rise from the bottom active tab upward to assemble the portrait.
 */
function sampleIncomingParticles(imgEl, boxW, boxH, originPoint, baseStep = PARTICLE_STEP) {
  if (!imgEl || !imgEl.complete || imgEl.naturalWidth === 0 || boxW <= 0 || boxH <= 0) {
    return [];
  }

  const offscreen = document.createElement('canvas');
  offscreen.width = Math.round(boxW);
  offscreen.height = Math.round(boxH);

  const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
  if (!offCtx) return [];

  const { drawW, drawH, offsetX, offsetY } = getContainBottomRect(
    imgEl.naturalWidth,
    imgEl.naturalHeight,
    offscreen.width,
    offscreen.height
  );

  offCtx.clearRect(0, 0, offscreen.width, offscreen.height);
  offCtx.drawImage(imgEl, offsetX, offsetY, drawW, drawH);

  let imageData;
  try {
    imageData = offCtx.getImageData(0, 0, offscreen.width, offscreen.height);
  } catch {
    return [];
  }

  // Adaptive sampling stride keeps frame times under 5ms even on large monitors
  const estimatedArea = drawW * drawH * 0.58;
  const adaptiveStep = Math.max(
    baseStep,
    Math.ceil(Math.sqrt(estimatedArea / MAX_PARTICLES_TARGET))
  );

  const { data, width, height } = imageData;
  const particles = [];

  // Launch origin: active bottom carousel tab pill
  const anchorX = originPoint?.x ?? boxW * 0.5;
  const anchorY = originPoint?.y ?? boxH - 28;

  for (let y = 0; y < height; y += adaptiveStep) {
    for (let x = 0; x < width; x += adaptiveStep) {
      const idx = (y * width + x) * 4;
      const alpha = data[idx + 3];

      if (alpha < 45) continue;

      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      // Normalized vertical position (1 = bottom of cutout, 0 = top of head)
      const normY = Math.max(0, Math.min(1, (y - offsetY) / Math.max(1, drawH)));

      // Bottom-to-top assembly wave: lower grains launch & settle first, upper grains follow
      const delayRatio = Math.min(0.42, (1 - normY) * 0.28 + Math.random() * 0.14);

      // Start near the active bottom carousel tab with organic horizontal spread
      const startX = anchorX + (Math.random() - 0.5) * 76 + (x - anchorX) * 0.18;
      const startY = Math.min(boxH - 4, anchorY + (Math.random() - 0.5) * 20);

      // Curved rising Quadratic Bézier control point with subtle upward swirl
      const swirlX = (Math.random() - 0.5) * 68;
      const cpX = startX + (x - startX) * 0.55 + swirlX;
      const cpY = startY + (y - startY) * 0.52 - (10 + Math.random() * 24);

      const isBrandTinted = Math.random() < BRAND_TINT_RATIO;
      const finalRadius = 1.05 + Math.random() * 0.95;

      particles.push({
        startX,
        startY,
        cpX,
        cpY,
        destX: x,
        destY: y,
        r,
        g,
        b,
        baseAlpha: alpha / 255,
        finalRadius,
        delayRatio,
        isBrandTinted,
      });
    }
  }

  return particles;
}

/**
 * HeroParticleSlider
 * Transparent-PNG hero cutout slider with bottom-to-top rounded particle
 * materialization (fade-in assembly) launching from the active bottom carousel tab.
 */
export default function HeroParticleSlider({
  slides = HERO_SLIDES,
  autoPlayMs = AUTO_PLAY_MS,
  particleStep = PARTICLE_STEP,
  assembleDuration = ASSEMBLE_DURATION,
  revealHandoffMs = REVEAL_HANDOFF_MS,
  showControls = true,
  className = '',
  controlsClassName = '',
  onSlideChange,
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const imgRefs = useRef([]);
  const tabRefs = useRef([]);

  const rafIdRef = useRef(null);
  const revealTimeoutRef = useRef(null);
  const activeIndexRef = useRef(0);
  const isAnimatingRef = useRef(false);

  // `activeTabIndex` highlights the selected tab immediately;
  // `visibleImageIndex` controls which crisp <img> is currently visible
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [visibleImageIndex, setVisibleImageIndex] = useState(0);
  const [launchingTabIndex, setLaunchingTabIndex] = useState(null);
  const [isCanvasActive, setIsCanvasActive] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : document.visibilityState === 'visible'
  );
  const [timerResetKey, setTimerResetKey] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    activeIndexRef.current = activeTabIndex;
    onSlideChange?.(activeTabIndex, slides[activeTabIndex]);
  }, [activeTabIndex, onSlideChange, slides]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => setPrefersReducedMotion(event.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const handleVisibility = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Pre-decode all slide images in background so incoming pixel sampling is instant
  useEffect(() => {
    if (!slides || slides.length <= 1) return undefined;
    const preloaded = [];
    slides.slice(1).forEach((slide) => {
      if (!slide?.src) return;
      const img = new Image();
      img.src = slide.src;
      preloaded.push(img);
      img.decode?.().catch(() => { });
    });
    return () => {
      preloaded.length = 0;
    };
  }, [slides]);

  const stopActiveAnimation = useCallback(() => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    if (revealTimeoutRef.current !== null) {
      window.clearTimeout(revealTimeoutRef.current);
      revealTimeoutRef.current = null;
    }
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
    isAnimatingRef.current = false;
    setIsCanvasActive(false);
    setLaunchingTabIndex(null);
  }, []);

  useEffect(() => stopActiveAnimation, [stopActiveAnimation]);

  // Execute bottom-to-top particle materialization for the incoming slide
  const transitionToSlide = useCallback(
    (targetIndex) => {
      const slideCount = slides.length;
      if (slideCount <= 1) return;

      const normalizedTarget = ((targetIndex % slideCount) + slideCount) % slideCount;
      const currentIndex = activeIndexRef.current;
      if (normalizedTarget === currentIndex && !isAnimatingRef.current) return;

      stopActiveAnimation();
      setActiveTabIndex(normalizedTarget);

      // Accessibility fallback: simple cross-fade without particle animation
      if (prefersReducedMotion) {
        setVisibleImageIndex(normalizedTarget);
        return;
      }

      const container = containerRef.current;
      const canvas = canvasRef.current;
      const incomingImg = imgRefs.current[normalizedTarget];

      if (!container || !canvas || !incomingImg) {
        setVisibleImageIndex(normalizedTarget);
        return;
      }

      const rect = container.getBoundingClientRect();
      const boxW = Math.round(rect.width);
      const boxH = Math.round(rect.height);

      // Measure the exact center of the newly active bottom tab pill
      const originTabEl = tabRefs.current[normalizedTarget];
      let originPoint = { x: boxW * 0.5, y: boxH - 28 };
      if (originTabEl) {
        const tabRect = originTabEl.getBoundingClientRect();
        originPoint = {
          x: tabRect.left - rect.left + tabRect.width / 2,
          y: tabRect.top - rect.top + tabRect.height / 2,
        };
      }

      const particles = sampleIncomingParticles(
        incomingImg,
        boxW,
        boxH,
        originPoint,
        particleStep
      );

      if (particles.length === 0) {
        setVisibleImageIndex(normalizedTarget);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(boxW * dpr);
      canvas.height = Math.round(boxH * dpr);

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setVisibleImageIndex(normalizedTarget);
        return;
      }

      // Gently fade out the outgoing image while incoming particles rise from the bottom tab
      isAnimatingRef.current = true;
      setVisibleImageIndex(null);
      setIsCanvasActive(true);
      setLaunchingTabIndex(normalizedTarget);

      // Fade in the razor-sharp real <img> right as the particles assemble the silhouette
      revealTimeoutRef.current = window.setTimeout(() => {
        setVisibleImageIndex(normalizedTarget);
      }, revealHandoffMs);

      const startTime = performance.now();

      const animate = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / assembleDuration);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, boxW, boxH);

        // Smoothly melt the particle canvas out over the final 45% as the crisp <img> fades in
        const handoffFade =
          progress > 0.55 ? Math.max(0, 1 - (progress - 0.55) / 0.45) : 1;

        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          const localElapsed = progress - p.delayRatio;
          if (localElapsed <= 0) continue;

          // Each particle completes its upward flight slightly before the canvas fadeout
          const flightWindow = Math.max(0.22, 0.78 - p.delayRatio);
          const t = Math.min(1, localElapsed / flightWindow);

          // Cubic ease-out: quick energetic rise from the bottom tab, soft settle into place
          const u = 1 - Math.pow(1 - t, 3);
          const inv = 1 - u;

          const px = inv * inv * p.startX + 2 * inv * u * p.cpX + u * u * p.destX;
          const py = inv * inv * p.startY + 2 * inv * u * p.cpY + u * u * p.destY;

          // Fade in quickly as particles emerge from the bottom tab, then hand off smoothly
          const enterAlpha = Math.min(1, t * 2.4);
          const alpha = p.baseAlpha * enterAlpha * handoffFade;
          if (alpha <= 0.015) continue;

          // Blend subtle #C7D936 launch tint into the image's natural pixel color on arrival
          let r = p.r;
          let g = p.g;
          let b = p.b;
          if (p.isBrandTinted && t < 1) {
            const tintStrength = (1 - u) * 0.72;
            r = Math.round(r * (1 - tintStrength) + BRAND_RGB.r * tintStrength);
            g = Math.round(g * (1 - tintStrength) + BRAND_RGB.g * tintStrength);
            b = Math.round(b * (1 - tintStrength) + BRAND_RGB.b * tintStrength);
          }

          // Fine rounded grain grows gently from 0.6px -> finalRadius (~1.1–2.0px)
          const radius = 0.6 + (p.finalRadius - 0.6) * u;

          ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, radius, 0, TWO_PI);
          ctx.fill();
        }

        if (progress < 1) {
          rafIdRef.current = window.requestAnimationFrame(animate);
        } else {
          ctx.clearRect(0, 0, boxW, boxH);
          rafIdRef.current = null;
          isAnimatingRef.current = false;
          setIsCanvasActive(false);
          setLaunchingTabIndex(null);
          setVisibleImageIndex(normalizedTarget);
        }
      };

      rafIdRef.current = window.requestAnimationFrame(animate);
    },
    [assembleDuration, particleStep, prefersReducedMotion, revealHandoffMs, slides.length, stopActiveAnimation]
  );

  // Auto-rotation interval (paused on hover, hidden tab, or off-screen)
  useEffect(() => {
    if (slides.length <= 1 || isHovered || !isInView || !isTabVisible) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      const next = (activeIndexRef.current + 1) % slides.length;
      transitionToSlide(next);
    }, autoPlayMs);

    return () => window.clearInterval(intervalId);
  }, [autoPlayMs, isHovered, isInView, isTabVisible, slides.length, timerResetKey, transitionToSlide]);

  const handleManualSelect = (index) => {
    setTimerResetKey((prev) => prev + 1);
    transitionToSlide(index);
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Global Study Network Japan pathways showcase"
      className={`relative h-full w-full select-none ${className}`}
    >
      {/* Stacked Cutout Images with Smooth Fade-In + Gentle Upward Glide */}
      {slides.map((slide, index) => {
        const isVisible = index === visibleImageIndex;
        const motionClasses = prefersReducedMotion
          ? isVisible
            ? 'opacity-100'
            : 'opacity-0'
          : isVisible
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-4 scale-[0.98]';

        return (
          <div
            key={slide.id || slide.src}
            aria-hidden={!isVisible}
            className={`absolute inset-0 flex items-end justify-center transition-[opacity,transform] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible ? 'z-10' : 'pointer-events-none z-0'
              } ${motionClasses}`}
          >
            <img
              ref={(el) => {
                imgRefs.current[index] = el;
              }}
              src={slide.src}
              alt={slide.alt}
              width={1752}
              height={2336}
              decoding="async"
              fetchPriority={index === 0 ? 'high' : 'low'}
              draggable={false}
              className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_22px_28px_rgba(20,24,31,0.22)]"
            />
          </div>
        );
      })}

      {/* Bottom-to-Top Particle Materialization Canvas Overlay (strictly pointer-events-none) */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-20 h-full w-full ${isCanvasActive ? 'opacity-100' : 'opacity-0'
          }`}
      />

      {/* Bottom Interactive Tab Navigation (particles rise from the newly active tab) */}
      {showControls && slides.length > 1 && (
        <div
          role="tablist"
          aria-label="Select Japan pathway cutout"
          className={`pointer-events-auto absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-full border border-brand-ink/10 bg-white/85 p-1 shadow-md shadow-brand-ink/10 backdrop-blur-md ${controlsClassName}`}
        >
          {slides.map((slide, index) => {
            const isActive = index === activeTabIndex;
            const isLaunching = index === launchingTabIndex;
            return (
              <button
                key={slide.id || index}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleManualSelect(index)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ink ${isActive
                  ? 'bg-brand-ink text-brand-panel shadow-sm'
                  : 'text-brand-ink/75 hover:bg-brand-ink/10 hover:text-brand-ink'
                  } ${isLaunching ? 'scale-105 ring-2 ring-brand-panel/80' : ''}`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${isActive || isLaunching ? 'bg-brand-panel' : 'bg-brand-ink/35'
                    }`}
                />
                <span>{slide.shortLabel || slide.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
