import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { siteMedia } from '../../config/siteMedia.js';
import { useAboutPointer } from './AboutPointerContext.jsx';

gsap.registerPlugin(useGSAP);

/**
 * AboutSectionCursor
 * Scoped `#about-us` custom cursor & gaze companion overlay:
 *
 * 1. Custom GSN Arrow Pointer (`gsn_c_p.png` -> Retina WebP) + Trailing Brand Ring:
 *    - Activates strictly on pointerenter/pointermove of `#about-us` and fades out
 *      on pointerleave or scrolling outside `#about-us` (never affects other sections).
 *    - Dedicated outer position layers owned exclusively by GSAP `quickTo` for
 *      60–120fps damped tracking, with inner visual layers handling scale, opacity,
 *      click squish, and velocity micro-tilt around the arrow tip.
 * 2. Tethered Gaze Beam (Subtle SVG):
 *    - Faint gradient sightline connecting the left-column VRM character's eye-line
 *      to the cursor inside `#about-us`, fading to 0% near the face.
 * 3. Magnetized CTA Brackets (`[   ]`):
 *    - Snaps compact `#007A42` / `#273791` brackets cleanly around hovered
 *      `data-cursor-magnet` CTAs.
 */
export default function AboutSectionCursor({
  cursorSrc = siteMedia.brand.cursorPointer.src,
}) {
  const store = useAboutPointer();
  const overlayRef = useRef(null);

  // Outer position layers (GSAP quickTo x/y only — never killed by state transitions)
  const pointerPosRef = useRef(null);
  const ringPosRef = useRef(null);

  // Inner visual layers (opacity / scale / rotation)
  const pointerVisRef = useRef(null);
  const ringVisRef = useRef(null);

  // Gaze beam & CTA brackets
  const bracketFrameRef = useRef(null);
  const beamLineRef = useRef(null);
  const beamGradRef = useRef(null);

  const quickPointerXRef = useRef(null);
  const quickPointerYRef = useRef(null);
  const quickRingXRef = useRef(null);
  const quickRingYRef = useRef(null);
  const quickTiltRef = useRef(null);

  const [pressed, setPressed] = useState(false);

  const trackingEnabled = store?.trackingEnabled ?? false;
  const cursorUi = store?.cursorUi ?? {
    active: false,
    locked: false,
    label: '',
    interactive: false,
    magnetized: false,
  };
  const subscribeMove = store?.subscribeMove;

  useGSAP(
    () => {
      if (
        !trackingEnabled ||
        !pointerPosRef.current ||
        !ringPosRef.current ||
        !pointerVisRef.current ||
        !ringVisRef.current ||
        !bracketFrameRef.current
      ) {
        return;
      }

      // Align exact arrow tip (24% X, 17.5% Y of gsn_c_p.png) directly on (clientX, clientY)
      gsap.set(pointerPosRef.current, {
        xPercent: -24,
        yPercent: -17.5,
      });
      gsap.set(pointerVisRef.current, {
        transformOrigin: '24% 17.5%',
      });
      gsap.set(ringPosRef.current, {
        xPercent: -50,
        yPercent: -50,
      });
      gsap.set(bracketFrameRef.current, {
        xPercent: -50,
        yPercent: -50,
        opacity: 0,
        scale: 0.92,
      });

      quickPointerXRef.current = gsap.quickTo(pointerPosRef.current, 'x', {
        duration: 0.045,
        ease: 'power3.out',
      });
      quickPointerYRef.current = gsap.quickTo(pointerPosRef.current, 'y', {
        duration: 0.045,
        ease: 'power3.out',
      });
      quickRingXRef.current = gsap.quickTo(ringPosRef.current, 'x', {
        duration: 0.24,
        ease: 'power3.out',
      });
      quickRingYRef.current = gsap.quickTo(ringPosRef.current, 'y', {
        duration: 0.24,
        ease: 'power3.out',
      });
      quickTiltRef.current = gsap.quickTo(pointerVisRef.current, 'rotation', {
        duration: 0.2,
        ease: 'power2.out',
      });

      return () => {
        quickPointerXRef.current = null;
        quickPointerYRef.current = null;
        quickRingXRef.current = null;
        quickRingYRef.current = null;
        quickTiltRef.current = null;
      };
    },
    { scope: overlayRef, dependencies: [trackingEnabled] }
  );

  // Track pointer press state cleanly while inside #about-us
  useEffect(() => {
    if (!trackingEnabled) return undefined;

    const handleDown = (e) => {
      if (e.pointerType === 'touch') return;
      if (store?.pointerRef?.current?.active) {
        setPressed(true);
      }
    };

    const handleUp = () => {
      setPressed(false);
    };

    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [trackingEnabled, store]);

  // Imperatively drive pointer position, micro-tilt, gaze beam & CTA brackets (0 React re-renders)
  useEffect(() => {
    if (!trackingEnabled || !subscribeMove) return undefined;

    let lastX = 0;
    let tiltResetTimer = null;

    const unsubscribe = subscribeMove(
      ({ x, y, snapOnEnter, magnetEl, eyeAnchorEl }) => {
        const dx = snapOnEnter ? 0 : x - lastX;
        lastX = x;

        if (snapOnEnter) {
          quickPointerXRef.current?.(x, x);
          quickPointerYRef.current?.(y, y);
          quickRingXRef.current?.(x, x);
          quickRingYRef.current?.(y, y);
        } else {
          quickPointerXRef.current?.(x);
          quickPointerYRef.current?.(y);
          quickRingXRef.current?.(x);
          quickRingYRef.current?.(y);
        }

        const tilt = Math.max(-5, Math.min(5, dx * 0.16));
        quickTiltRef.current?.(tilt);
        clearTimeout(tiltResetTimer);
        tiltResetTimer = setTimeout(() => {
          quickTiltRef.current?.(0);
        }, 90);

        if (bracketFrameRef.current && magnetEl) {
          const btnRect = magnetEl.getBoundingClientRect();
          const cx = btnRect.left + btnRect.width / 2;
          const cy = btnRect.top + btnRect.height / 2;
          const pullX = Math.max(-5, Math.min(5, (x - cx) * 0.08));
          const pullY = Math.max(-4, Math.min(4, (y - cy) * 0.08));

          gsap.to(bracketFrameRef.current, {
            x: cx + pullX,
            y: cy + pullY,
            width: btnRect.width + 14,
            height: btnRect.height + 10,
            opacity: 1,
            scale: 1,
            duration: 0.22,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        }

        if (beamLineRef.current && beamGradRef.current && eyeAnchorEl) {
          const charRect = eyeAnchorEl.getBoundingClientRect();
          const eyeX = charRect.left + charRect.width * 0.5;
          const eyeY = charRect.top + charRect.height * 0.34;
          const dist = Math.hypot(x - eyeX, y - eyeY);

          const beamAlpha =
            dist < 95 ? 0 : Math.min(0.42, ((dist - 95) / 220) * 0.42);

          beamLineRef.current.setAttribute('x1', eyeX.toFixed(1));
          beamLineRef.current.setAttribute('y1', eyeY.toFixed(1));
          beamLineRef.current.setAttribute('x2', x.toFixed(1));
          beamLineRef.current.setAttribute('y2', y.toFixed(1));
          beamLineRef.current.style.opacity = beamAlpha.toFixed(3);

          beamGradRef.current.setAttribute('x1', eyeX.toFixed(1));
          beamGradRef.current.setAttribute('y1', eyeY.toFixed(1));
          beamGradRef.current.setAttribute('x2', x.toFixed(1));
          beamGradRef.current.setAttribute('y2', y.toFixed(1));
        }
      }
    );

    return () => {
      clearTimeout(tiltResetTimer);
      unsubscribe();
    };
  }, [trackingEnabled, subscribeMove]);

  // Smooth inner scale & opacity state transitions for pointer, ring & CTA brackets
  useEffect(() => {
    if (!trackingEnabled) return;

    const showCursor = cursorUi.active;
    const pointerScale = !showCursor
      ? 0.55
      : pressed
        ? 0.84
        : cursorUi.interactive
          ? 1.16
          : 1;
    const ringScale = !showCursor
      ? 0.6
      : pressed
        ? 0.78
        : cursorUi.interactive
          ? 1.32
          : cursorUi.locked
            ? 1.12
            : 1;

    if (pointerVisRef.current) {
      gsap.to(pointerVisRef.current, {
        opacity: showCursor ? 1 : 0,
        scale: pointerScale,
        duration: 0.18,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }

    if (ringVisRef.current) {
      gsap.to(ringVisRef.current, {
        opacity: showCursor ? (cursorUi.interactive ? 0.88 : 0.48) : 0,
        scale: ringScale,
        duration: 0.24,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }

    if (bracketFrameRef.current && (!showCursor || !cursorUi.magnetized)) {
      gsap.to(bracketFrameRef.current, {
        opacity: 0,
        scale: 0.92,
        duration: 0.18,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }

    if (!showCursor) {
      quickTiltRef.current?.(0);
      setPressed(false);
    }
  }, [
    trackingEnabled,
    cursorUi.active,
    cursorUi.interactive,
    cursorUi.locked,
    cursorUi.magnetized,
    pressed,
  ]);

  if (!trackingEnabled || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      ref={overlayRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] hidden overflow-hidden transition-opacity duration-200 md:block ${
        cursorUi.active ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Tethered Gaze Beam connecting VRM eye-line to the custom GSN cursor */}
      <svg className="pointer-events-none fixed inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient
            ref={beamGradRef}
            id="gsnGazeBeamGrad"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="100"
            y2="100"
          >
            <stop offset="0%" stopColor="#007A42" stopOpacity="0" />
            <stop offset="28%" stopColor="#007A42" stopOpacity="0.06" />
            <stop offset="72%" stopColor="#8DC63F" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#273791" stopOpacity="0.58" />
          </linearGradient>
        </defs>
        <line
          ref={beamLineRef}
          x1="0"
          y1="0"
          x2="0"
          y2="0"
          stroke="url(#gsnGazeBeamGrad)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          strokeLinecap="round"
          style={{ opacity: 0 }}
        />
      </svg>

      {/* Magnetized CTA Brackets ([   ]) */}
      <div
        ref={bracketFrameRef}
        className="fixed top-0 left-0 will-change-transform"
      >
        <span className="absolute top-0 bottom-0 left-0 w-3 rounded-l-lg border-t-2 border-b-2 border-l-2 border-[#007A42]" />
        <span className="absolute top-0 right-0 bottom-0 w-3 rounded-r-lg border-t-2 border-r-2 border-b-2 border-[#273791]" />
        <span className="absolute top-1/2 -left-1 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#8DC63F]" />
        <span className="absolute top-1/2 -right-1 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#8DC63F]" />
      </div>

      {/* Trailing Brand Ring */}
      <div
        ref={ringPosRef}
        className="fixed top-0 left-0 will-change-transform"
      >
        <div
          ref={ringVisRef}
          className={`h-12 w-12 rounded-full border transition-colors duration-200 will-change-transform ${
            cursorUi.interactive || cursorUi.locked
              ? 'border-[#007A42] bg-[#C7D936]/16 shadow-[0_0_20px_rgba(199,217,54,0.38)]'
              : 'border-[#273791]/45 bg-[#007A42]/[0.05]'
          }`}
          style={{ opacity: 0 }}
        />
      </div>

      {/* Primary GSN Arrow Pointer Cursor (gsn_c_p.png -> Retina WebP) */}
      <div
        ref={pointerPosRef}
        className="fixed top-0 left-0 will-change-transform"
      >
        <div
          ref={pointerVisRef}
          className="relative flex items-center justify-center will-change-transform"
          style={{ opacity: 0 }}
        >
          <img
            src={cursorSrc}
            alt=""
            width={128}
            height={128}
            decoding="async"
            className="h-14 w-14 object-contain drop-shadow-[0_3px_8px_rgba(20,24,31,0.22)] select-none"
          />

          {/* Compact contextual label offset cleanly beside the pointer */}
          {cursorUi.label && (
            <span className="absolute top-12 left-10 rounded-full border border-[#8DC63F]/50 bg-[#1B2A73] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.04em] whitespace-nowrap text-white shadow-sm">
              {cursorUi.label}
            </span>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
