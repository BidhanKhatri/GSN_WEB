import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

const DEFAULT_POINTER = {
  nx: 0,
  ny: 0,
  clientX: 0,
  clientY: 0,
  speed: 0,
  active: false,
  enabled: false,
};

const AboutPointerContext = createContext(null);

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

/**
 * Inspects hovered element inside `#about-us` for:
 * - `data-cursor-magnet` (snaps reticle into compact side brackets `[  ]`)
 * - `data-cursor` (micro target label)
 */
function readHoverMeta(target, boundaryEl) {
  if (!(target instanceof Element)) {
    return {
      label: '',
      variant: 'default',
      interactive: false,
      magnetEl: null,
    };
  }

  const magnetEl = target.closest('[data-cursor-magnet]');
  const validMagnet =
    magnetEl && (!boundaryEl || boundaryEl.contains(magnetEl)) ? magnetEl : null;

  const tagged = target.closest('[data-cursor]');
  if (tagged && (!boundaryEl || boundaryEl.contains(tagged))) {
    return {
      label: tagged.getAttribute('data-cursor')?.trim() || '',
      variant: tagged.getAttribute('data-cursor-variant')?.trim() || 'emerald',
      interactive: true,
      magnetEl: validMagnet,
    };
  }

  const interactiveEl = target.closest('a, button');
  if (interactiveEl && (!boundaryEl || boundaryEl.contains(interactiveEl))) {
    return {
      label: '',
      variant: 'royal',
      interactive: true,
      magnetEl: validMagnet,
    };
  }

  return {
    label: '',
    variant: 'default',
    interactive: false,
    magnetEl: null,
  };
}

/**
 * AboutPointerProvider
 * Shared gaze-target pointer store scoped strictly to `#about-us`.
 *
 * - Mutates `pointerRef.current` (`gazeRef`) directly on pointermove (zero per-frame
 *   React re-renders) for the Three.js / @pixiv/three-vrm upper-body rig.
 * - Tracks velocity (`speed`) & 180ms pause settle state (`locked`) for the
 *   Reticle + Sightline Pulse cursor.
 * - Registers `eyeAnchorRef` (from AboutCharacterCanvas) so the Tethered Gaze Beam
 *   connects cleanly from the character's eye-line to the live reticle.
 * - Detects `[data-cursor-magnet]` CTAs for Magnetized CTA Brackets (`[  ]`).
 */
export function AboutPointerProvider({ sectionRef, children }) {
  const pointerRef = useRef({ ...DEFAULT_POINTER });
  const eyeAnchorRef = useRef(null);
  const magnetElRef = useRef(null);
  const moveListenersRef = useRef(new Set());

  const [trackingEnabled, setTrackingEnabled] = useState(false);
  const [cursorUi, setCursorUi] = useState({
    active: false,
    locked: false,
    label: '',
    variant: 'default',
    interactive: false,
    magnetized: false,
  });

  const subscribeMove = useCallback((fn) => {
    moveListenersRef.current.add(fn);
    return () => {
      moveListenersRef.current.delete(fn);
    };
  }, []);

  const registerEyeAnchor = useCallback((el) => {
    eyeAnchorRef.current = el;
  }, []);

  useEffect(() => {
    const el = sectionRef?.current;
    if (!el || typeof window === 'undefined') return undefined;

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );
    const coarsePointerQuery = window.matchMedia('(pointer: coarse)');
    const fineHoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    let lastX = 0;
    let lastY = 0;
    let lastTime = performance.now();
    let settleTimer = null;

    const resetState = () => {
      clearTimeout(settleTimer);
      pointerRef.current.nx = 0;
      pointerRef.current.ny = 0;
      pointerRef.current.speed = 0;
      pointerRef.current.active = false;
      magnetElRef.current = null;
      setCursorUi((prev) =>
        prev.active || prev.locked || prev.magnetized || prev.label
          ? {
              active: false,
              locked: false,
              label: '',
              variant: 'default',
              interactive: false,
              magnetized: false,
            }
          : prev
      );
    };

    const evaluateCapability = () => {
      const canTrack =
        !reducedMotionQuery.matches &&
        !coarsePointerQuery.matches &&
        fineHoverQuery.matches;

      pointerRef.current.enabled = canTrack;
      setTrackingEnabled(canTrack);

      if (!canTrack) {
        resetState();
      }
    };

    evaluateCapability();

    reducedMotionQuery.addEventListener?.('change', evaluateCapability);
    coarsePointerQuery.addEventListener?.('change', evaluateCapability);
    fineHoverQuery.addEventListener?.('change', evaluateCapability);

    const updateNormalized = (clientX, clientY) => {
      const sectionRect = el.getBoundingClientRect();
      if (sectionRect.width <= 0 || sectionRect.height <= 0) return;

      // Anchor gaze origin directly to the VRM model's eye-line center (left column)
      // so hovering the model faces straight ahead (0, 0) and moving toward the
      // buttons below or Polaroid cards on the right aims accurately at each target.
      const charEl = eyeAnchorRef.current;
      const charRect = charEl ? charEl.getBoundingClientRect() : null;

      let nx;
      let ny;

      if (charRect && charRect.width > 0 && charRect.height > 0) {
        const eyeX = charRect.left + charRect.width * 0.5;
        const eyeY = charRect.top + charRect.height * 0.34;

        const dx = clientX - eyeX;
        const dy = -(clientY - eyeY); // +1 up, -1 down

        const leftReach = Math.max(
          charRect.width * 0.75,
          eyeX - sectionRect.left
        );
        const rightReach = Math.max(
          charRect.width * 1.15,
          sectionRect.right - eyeX
        );
        const upReach = Math.max(
          charRect.height * 0.55,
          eyeY - sectionRect.top
        );
        const downReach = Math.max(
          charRect.height * 0.65,
          sectionRect.bottom - eyeY
        );

        nx = clamp(dx >= 0 ? dx / rightReach : dx / leftReach, -1, 1);
        ny = clamp(dy >= 0 ? dy / upReach : dy / downReach, -1, 1);
      } else {
        nx = clamp(
          ((clientX - sectionRect.left) / sectionRect.width) * 2 - 1,
          -1,
          1
        );
        ny = clamp(
          -(((clientY - sectionRect.top) / sectionRect.height) * 2 - 1),
          -1,
          1
        );
      }

      pointerRef.current.nx = nx;
      pointerRef.current.ny = ny;
      pointerRef.current.clientX = clientX;
      pointerRef.current.clientY = clientY;
    };

    const syncHoverMeta = (target, active, lockedOverride) => {
      const meta = active
        ? readHoverMeta(target, el)
        : { label: '', variant: 'default', interactive: false, magnetEl: null };

      magnetElRef.current = meta.magnetEl;
      const magnetized = Boolean(meta.magnetEl);

      setCursorUi((prev) => {
        const nextLocked =
          typeof lockedOverride === 'boolean' ? lockedOverride : prev.locked;

        if (
          prev.active === active &&
          prev.locked === nextLocked &&
          prev.label === meta.label &&
          prev.variant === meta.variant &&
          prev.interactive === meta.interactive &&
          prev.magnetized === magnetized
        ) {
          return prev;
        }

        return {
          active,
          locked: nextLocked,
          label: meta.label,
          variant: meta.variant,
          interactive: meta.interactive,
          magnetized,
        };
      });
    };

    const emitMove = (clientX, clientY, speed, snapOnEnter) => {
      moveListenersRef.current.forEach((fn) =>
        fn({
          x: clientX,
          y: clientY,
          speed,
          snapOnEnter,
          magnetEl: magnetElRef.current,
          eyeAnchorEl: eyeAnchorRef.current,
        })
      );
    };

    const handlePointerEnter = (e) => {
      if (!pointerRef.current.enabled || e.pointerType === 'touch') return;
      lastX = e.clientX;
      lastY = e.clientY;
      lastTime = performance.now();
      pointerRef.current.active = true;
      pointerRef.current.speed = 0;
      updateNormalized(e.clientX, e.clientY);
      syncHoverMeta(e.target, true, false);
      emitMove(e.clientX, e.clientY, 0, true);
    };

    const handlePointerMove = (e) => {
      if (!pointerRef.current.enabled || e.pointerType === 'touch') return;
      const becameActive = !pointerRef.current.active;
      const now = performance.now();
      const dt = Math.max(now - lastTime, 16);
      const dist = becameActive
        ? 0
        : Math.hypot(e.clientX - lastX, e.clientY - lastY);
      const speed = Math.min(dist / dt, 3);

      pointerRef.current.active = true;
      pointerRef.current.speed = speed;
      updateNormalized(e.clientX, e.clientY);
      syncHoverMeta(e.target, true, false);
      emitMove(e.clientX, e.clientY, speed, becameActive);

      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        if (!pointerRef.current.active) return;
        pointerRef.current.speed = 0;
        setCursorUi((prev) =>
          prev.locked ? prev : { ...prev, locked: true }
        );
      }, 180);

      lastX = e.clientX;
      lastY = e.clientY;
      lastTime = now;
    };

    const handlePointerLeave = () => {
      resetState();
    };

    const handleScroll = () => {
      if (!pointerRef.current.active) return;
      const rect = el.getBoundingClientRect();
      const { clientX, clientY } = pointerRef.current;
      const inside =
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom;

      if (!inside) {
        resetState();
      } else {
        updateNormalized(clientX, clientY);
        emitMove(clientX, clientY, 0, false);
      }
    };

    el.addEventListener('pointerenter', handlePointerEnter, { passive: true });
    el.addEventListener('pointermove', handlePointerMove, { passive: true });
    el.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearTimeout(settleTimer);
      el.removeEventListener('pointerenter', handlePointerEnter);
      el.removeEventListener('pointermove', handlePointerMove);
      el.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
      reducedMotionQuery.removeEventListener?.('change', evaluateCapability);
      coarsePointerQuery.removeEventListener?.('change', evaluateCapability);
      fineHoverQuery.removeEventListener?.('change', evaluateCapability);
    };
  }, [sectionRef]);

  const value = useMemo(
    () => ({
      sectionRef,
      pointerRef,
      gazeRef: pointerRef,
      eyeAnchorRef,
      magnetElRef,
      trackingEnabled,
      cursorUi,
      subscribeMove,
      registerEyeAnchor,
    }),
    [sectionRef, trackingEnabled, cursorUi, subscribeMove, registerEyeAnchor]
  );

  return (
    <AboutPointerContext.Provider value={value}>
      {children}
    </AboutPointerContext.Provider>
  );
}

export function useAboutPointer() {
  return useContext(AboutPointerContext);
}

export const useGaze = useAboutPointer;
