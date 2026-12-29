import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { siteMedia } from '../config/siteMedia.js';

gsap.registerPlugin(useGSAP);

const INPUT_SELECTOR = 'input, textarea, select, [contenteditable="true"]';
const INTERACTIVE_SELECTOR = 'a, button, [role="button"], [data-cursor]';

/**
 * GlobalGsnCursor
 * Site-wide custom cursor using the 3D GSN emblem (`3d_GSN_logo.png` -> Retina WebP)
 * across every section and route of Global Study Network.
 *
 * - Dedicated outer position layers owned exclusively by GSAP `quickTo` for 60–120fps
 *   damped tracking (logo follows quickly; subtle brand halo trails smoothly).
 * - Inner visual layers handle hover scale, subtle horizontal velocity tilt, click squish,
 *   and clean fade-out when hovering form inputs or leaving the viewport.
 * - Completely disabled on touch/coarse pointers, viewports < 768px, or
 *   `prefers-reduced-motion: reduce`, with full listener & class cleanup on unmount.
 */
export default function GlobalGsnCursor({
  cursorSrc = siteMedia.brand.cursorPointer.src,
}) {
  const overlayRef = useRef(null);

  // Outer position layers (GSAP quickTo x/y only — never killed by state changes)
  const logoPosRef = useRef(null);
  const ringPosRef = useRef(null);

  // Inner visual layers (scale / opacity / velocity tilt)
  const logoVisRef = useRef(null);
  const ringVisRef = useRef(null);

  const quickLogoXRef = useRef(null);
  const quickLogoYRef = useRef(null);
  const quickRingXRef = useRef(null);
  const quickRingYRef = useRef(null);
  const quickTiltRef = useRef(null);

  const [enabled, setEnabled] = useState(false);
  const [uiState, setUiState] = useState({
    visible: false,
    interactive: false,
    pressed: false,
    overInput: false,
    label: '',
  });

  // Detect fine desktop pointer + motion preference
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );
    const coarsePointerQuery = window.matchMedia('(pointer: coarse)');
    const fineHoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const desktopQuery = window.matchMedia('(min-width: 768px)');

    const evaluate = () => {
      const canUse =
        !reducedMotionQuery.matches &&
        !coarsePointerQuery.matches &&
        fineHoverQuery.matches &&
        desktopQuery.matches;

      setEnabled(canUse);
      document.documentElement.classList.toggle(
        'gsn-custom-cursor-active',
        canUse
      );
    };

    evaluate();

    reducedMotionQuery.addEventListener?.('change', evaluate);
    coarsePointerQuery.addEventListener?.('change', evaluate);
    fineHoverQuery.addEventListener?.('change', evaluate);
    desktopQuery.addEventListener?.('change', evaluate);

    return () => {
      document.documentElement.classList.remove('gsn-custom-cursor-active');
      reducedMotionQuery.removeEventListener?.('change', evaluate);
      coarsePointerQuery.removeEventListener?.('change', evaluate);
      fineHoverQuery.removeEventListener?.('change', evaluate);
      desktopQuery.removeEventListener?.('change', evaluate);
    };
  }, []);

  // Initialize GSAP quickTo setters cleanly on mount
  useGSAP(
    () => {
      if (
        !enabled ||
        !logoPosRef.current ||
        !ringPosRef.current ||
        !logoVisRef.current ||
        !ringVisRef.current
      ) {
        return;
      }

      // Align exact arrow tip (24% X, 17.5% Y of gsn_c_p.png) directly on (clientX, clientY)
      gsap.set(logoPosRef.current, {
        xPercent: -24,
        yPercent: -17.5,
      });
      gsap.set(logoVisRef.current, {
        transformOrigin: '24% 17.5%',
      });
      gsap.set(ringPosRef.current, {
        xPercent: -50,
        yPercent: -50,
      });

      quickLogoXRef.current = gsap.quickTo(logoPosRef.current, 'x', {
        duration: 0.045,
        ease: 'power3.out',
      });
      quickLogoYRef.current = gsap.quickTo(logoPosRef.current, 'y', {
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
      quickTiltRef.current = gsap.quickTo(logoVisRef.current, 'rotation', {
        duration: 0.2,
        ease: 'power2.out',
      });

      return () => {
        quickLogoXRef.current = null;
        quickLogoYRef.current = null;
        quickRingXRef.current = null;
        quickRingYRef.current = null;
        quickTiltRef.current = null;
      };
    },
    { scope: overlayRef, dependencies: [enabled] }
  );

  // Global passive pointer listeners feeding quickTo with zero per-pixel React re-renders
  useEffect(() => {
    if (!enabled) return undefined;

    let isVisible = false;
    let lastX = 0;
    let tiltResetTimer = null;

    const inspectTarget = (target) => {
      if (!(target instanceof Element)) {
        return { interactive: false, overInput: false, label: '' };
      }
      if (target.closest(INPUT_SELECTOR)) {
        return { interactive: false, overInput: true, label: '' };
      }
      const tagged = target.closest('[data-cursor]');
      if (tagged) {
        return {
          interactive: true,
          overInput: false,
          label: tagged.getAttribute('data-cursor')?.trim() || '',
        };
      }
      if (target.closest(INTERACTIVE_SELECTOR)) {
        return { interactive: true, overInput: false, label: '' };
      }
      return { interactive: false, overInput: false, label: '' };
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return;

      const x = e.clientX;
      const y = e.clientY;
      const dx = isVisible ? x - lastX : 0;
      lastX = x;

      if (!isVisible) {
        isVisible = true;
        quickLogoXRef.current?.(x, x);
        quickLogoYRef.current?.(y, y);
        quickRingXRef.current?.(x, x);
        quickRingYRef.current?.(y, y);
      } else {
        quickLogoXRef.current?.(x);
        quickLogoYRef.current?.(y);
        quickRingXRef.current?.(x);
        quickRingYRef.current?.(y);
      }

      // Gentle micro-tilt around arrow tip proportional to horizontal motion
      const tilt = Math.max(-5, Math.min(5, dx * 0.16));
      quickTiltRef.current?.(tilt);
      clearTimeout(tiltResetTimer);
      tiltResetTimer = setTimeout(() => {
        quickTiltRef.current?.(0);
      }, 90);

      const meta = inspectTarget(e.target);
      setUiState((prev) => {
        if (
          prev.visible === true &&
          prev.interactive === meta.interactive &&
          prev.overInput === meta.overInput &&
          prev.label === meta.label
        ) {
          return prev;
        }
        return {
          ...prev,
          visible: true,
          interactive: meta.interactive,
          overInput: meta.overInput,
          label: meta.label,
        };
      });
    };

    const handlePointerDown = (e) => {
      if (e.pointerType === 'touch') return;
      setUiState((prev) => (prev.pressed ? prev : { ...prev, pressed: true }));
    };

    const handlePointerUp = () => {
      setUiState((prev) => (prev.pressed ? { ...prev, pressed: false } : prev));
    };

    const handleWindowLeave = () => {
      isVisible = false;
      quickTiltRef.current?.(0);
      setUiState((prev) =>
        prev.visible || prev.pressed
          ? { ...prev, visible: false, pressed: false }
          : prev
      );
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleWindowLeave, {
      passive: true,
    });
    window.addEventListener('blur', handleWindowLeave);

    return () => {
      clearTimeout(tiltResetTimer);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.documentElement.removeEventListener(
        'mouseleave',
        handleWindowLeave
      );
      window.removeEventListener('blur', handleWindowLeave);
    };
  }, [enabled]);

  // Smooth inner scale & opacity state transitions
  useEffect(() => {
    if (!enabled || !logoVisRef.current || !ringVisRef.current) return;

    const showCursor = uiState.visible && !uiState.overInput;
    const logoScale = !showCursor
      ? 0.5
      : uiState.pressed
        ? 0.84
        : uiState.interactive
          ? 1.18
          : 1;
    const ringScale = !showCursor
      ? 0.6
      : uiState.pressed
        ? 0.78
        : uiState.interactive
          ? 1.32
          : 1;

    gsap.to(logoVisRef.current, {
      opacity: showCursor ? 1 : 0,
      scale: logoScale,
      duration: 0.18,
      ease: 'power3.out',
      overwrite: 'auto',
    });

    gsap.to(ringVisRef.current, {
      opacity: showCursor ? (uiState.interactive ? 0.88 : 0.45) : 0,
      scale: ringScale,
      duration: 0.24,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  }, [
    enabled,
    uiState.visible,
    uiState.interactive,
    uiState.pressed,
    uiState.overInput,
  ]);

  if (!enabled || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] hidden overflow-hidden md:block"
    >
      {/* Trailing Brand Ring */}
      <div
        ref={ringPosRef}
        className="fixed top-0 left-0 will-change-transform"
      >
        <div
          ref={ringVisRef}
          className={`h-12 w-12 rounded-full border transition-colors duration-200 will-change-transform ${
            uiState.interactive
              ? 'border-[#007A42] bg-[#C7D936]/16 shadow-[0_0_20px_rgba(199,217,54,0.38)]'
              : 'border-[#273791]/45 bg-[#007A42]/[0.05]'
          }`}
          style={{ opacity: 0 }}
        />
      </div>

      {/* Primary GSN Arrow Pointer Cursor (gsn_c_p.png -> Retina WebP) */}
      <div
        ref={logoPosRef}
        className="fixed top-0 left-0 will-change-transform"
      >
        <div
          ref={logoVisRef}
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
          {uiState.label && (
            <span className="absolute top-12 left-10 rounded-full border border-[#8DC63F]/50 bg-[#1B2A73] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.04em] whitespace-nowrap text-white shadow-sm">
              {uiState.label}
            </span>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
