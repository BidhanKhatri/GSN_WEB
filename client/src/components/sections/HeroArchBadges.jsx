import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import {
  BookOpen,
  Briefcase,
  Building2,
  MessageCircle,
  Plane,
} from 'lucide-react';

export const HERO_ARCH_BADGES = [
  { id: 'study-japan', icon: Plane, line1: 'Study in', line2: 'Japan', to: '/programs/study-in-japan' },
  { id: 'ssw', icon: Briefcase, line1: 'SSW', line2: 'Pathway', to: '/programs/ssw-pathway' },
  { id: 'gijinkoku', icon: Building2, line1: 'Gijinkoku', line2: 'Visa', to: '/programs/gijinkoku-pathway' },
  { id: 'n5-classes', icon: BookOpen, line1: 'N5', line2: 'Classes', to: '/programs/jlpt-n5-fast-track' },
  { id: 'counseling', icon: MessageCircle, line1: 'Career', line2: 'Counseling', to: '/programs/career-counseling' },
];

// Full seamless loop duration (seconds) across the compact ∩ arch
const LOOP_DURATION_SEC = 18;

// Arch geometry constants (compact width matching the Featured Program card, deep ∩ curve)
const STAGE_HEIGHT = 126;
const ARCH_BASE_Y = 108;
const ARCH_RADIUS_Y = 76;

const START_ANGLE = Math.PI * 1.24;
const END_ANGLE = -Math.PI * 0.24;
const ANGLE_SPAN = END_ANGLE - START_ANGLE;

/**
 * Smoothstep helper for silky, non-linear fade & scale curves (zero sharp inflection).
 */
function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Compute full-precision position, scale, and smooth opacity along the ∩ arch.
 */
function getSmoothArchPose(t, width) {
  const centerX = width * 0.5;
  const radiusX = Math.max(84, centerX - 26);

  const angle = START_ANGLE + ANGLE_SPAN * t;
  const x = centerX + Math.cos(angle) * radiusX;
  const y = ARCH_BASE_Y - Math.sin(angle) * ARCH_RADIUS_Y;

  // Silky smoothstep fade-in (0.08 -> 0.28) and fade-out (0.72 -> 0.92)
  const fadeIn = smoothstep(0.08, 0.28, t);
  const fadeOut = 1 - smoothstep(0.72, 0.92, t);
  const opacity = fadeIn * fadeOut;

  // Smooth cosine bell for scale emphasis at top apex (t = 0.5)
  const apexBell = Math.sin(Math.max(0, Math.min(1, (t - 0.08) / 0.84)) * Math.PI);
  const scale = 0.8 + apexBell * 0.2;

  return { x, y, opacity, scale };
}

/**
 * HeroArchBadges
 * Ultra-smooth 60/120fps curved ∩-arch badge loop synchronized directly to GSAP's ticker:
 * - Zero competing rAF loops (unified with Lenis & GSAP)
 * - Sub-pixel GPU-composited `translate3d` + `scale` + `opacity` (no layout/zIndex thrashing)
 * - Smooth inertia deceleration/acceleration on hover instead of abrupt stop
 */
export default function HeroArchBadges({
  badges = HERO_ARCH_BADGES,
  prefersReducedMotion = false,
}) {
  const stageRef = useRef(null);
  const itemRefs = useRef([]);
  const progressRef = useRef(0);
  const speedRef = useRef(1);
  const targetSpeedRef = useRef(1);
  const isVisibleRef = useRef(true);
  const [stageWidth, setStageWidth] = useState(275);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return undefined;

    const updateWidth = () => {
      const nextWidth = node.getBoundingClientRect().width;
      if (nextWidth > 0) setStageWidth(nextWidth);
    };

    updateWidth();

    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateWidth);
      resizeObserver.observe(node);
    }

    // Pause ticker completely when scrolled out of viewport so scrolling stays locked at 60/120fps
    let intersectionObserver;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          isVisibleRef.current = entry.isIntersecting;
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(node);
    }

    const handleVisibility = () => {
      if (document.visibilityState !== 'visible') {
        isVisibleRef.current = false;
      } else if (node) {
        const rect = node.getBoundingClientRect();
        isVisibleRef.current = rect.bottom > 0 && rect.top < window.innerHeight;
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  useEffect(() => {
    const count = badges.length;
    if (count === 0) return undefined;

    const renderFrame = (baseProgress) => {
      for (let i = 0; i < count; i += 1) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const t = (baseProgress + i / count) % 1;
        const { x, y, opacity, scale } = getSmoothArchPose(t, stageWidth);

        // Full sub-pixel precision on pure GPU compositor properties (no zIndex mutation)
        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale3d(${scale}, ${scale}, 1)`;
        el.style.opacity = opacity < 0.004 ? '0' : String(opacity);
      }
    };

    if (prefersReducedMotion) {
      renderFrame(0.1);
      return undefined;
    }

    // Initial paint immediately so there's zero first-frame jump
    renderFrame(progressRef.current);

    // Sync directly with GSAP's unified ticker for buttery 60/120Hz frame pacing
    const onTick = (_time, deltaTime) => {
      if (!isVisibleRef.current) return;

      // deltaTime is ms since last frame; clamp to prevent jump after tab sleep
      const dtSec = Math.min(0.05, deltaTime / 1000);

      // Smooth inertia easing into/out of hover pause
      const lerpAlpha = 1 - Math.exp(-8 * dtSec);
      speedRef.current += (targetSpeedRef.current - speedRef.current) * lerpAlpha;

      if (speedRef.current > 0.001) {
        progressRef.current =
          (progressRef.current + (dtSec * speedRef.current) / LOOP_DURATION_SEC) % 1;
        renderFrame(progressRef.current);
      }
    };

    gsap.ticker.add(onTick);
    return () => {
      gsap.ticker.remove(onTick);
    };
  }, [badges.length, prefersReducedMotion, stageWidth]);

  // Exact matching SVG elliptical ∩ arc path
  const rx = Math.max(84, stageWidth * 0.5 - 26);
  const leftX = stageWidth * 0.5 - rx;
  const rightX = stageWidth * 0.5 + rx;
  const archPathD = `M ${leftX} ${ARCH_BASE_Y} A ${rx} ${ARCH_RADIUS_Y} 0 0 1 ${rightX} ${ARCH_BASE_Y}`;

  return (
    <div
      ref={stageRef}
      onMouseEnter={() => {
        targetSpeedRef.current = 0;
      }}
      onMouseLeave={() => {
        targetSpeedRef.current = 1;
      }}
      aria-label="Global Study Network key highlights"
      style={{ height: `${STAGE_HEIGHT}px` }}
      className="hero-inner-item relative -mb-5 w-full max-w-[275px] select-none overflow-visible"
    >
      {/* Matching compact dashed ∩-arch guide path */}
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${Math.round(stageWidth)} ${STAGE_HEIGHT}`}
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <path
          d={archPathD}
          fill="none"
          stroke="rgba(255, 255, 255, 0.58)"
          strokeWidth="1.75"
          strokeDasharray="4 6"
          strokeLinecap="round"
        />
      </svg>

      {/* 5 GPU-promoted liquid-glass floating badges gliding cleanly along the ∩ curve */}
      {badges.map(({ id, icon: Icon, line1, line2, to }, index) => (
        <Link
          key={id || line1}
          to={to || '/'}
          ref={(el) => {
            itemRefs.current[index] = el;
          }}
          className="absolute top-0 left-0 flex w-[64px] flex-col items-center gap-0.5 overflow-hidden rounded-lg border border-white/90 bg-gradient-to-b from-white/86 via-white/72 to-white/62 px-1 py-0.5 text-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.98),0_5px_12px_-4px_rgba(20,24,31,0.14)] transition-colors duration-200 hover:border-white hover:from-white/95 hover:to-white/82 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ink [backface-visibility:hidden] [contain:layout_style_paint] will-change-[transform,opacity]"
        >
          {/* Convex Liquid Glass Top Specular Sheen (zero-cost CSS gradient, no Safari backdrop-filter thrash) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-1 top-0.5 h-1/2 rounded-t-md bg-gradient-to-b from-white/65 via-white/15 to-transparent"
          />

          <span className="relative z-10 flex h-5 w-5 items-center justify-center rounded-full border border-white/95 bg-white/90 text-brand-ink shadow-[0_1px_3px_rgba(20,24,31,0.1)]">
            <Icon className="h-2.5 w-2.5" />
          </span>
          <span className="relative z-10 text-[8px] font-bold leading-[1.1] text-brand-ink">
            {line1}
            <br />
            {line2}
          </span>
        </Link>
      ))}
    </div>
  );
}
