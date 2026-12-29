import { useCallback, useEffect, useRef, useState } from 'react';
import { siteMedia } from '../../config/siteMedia.js';

function NepalFlagMini() {
  return (
    <svg viewBox="0 0 24 28" fill="none" aria-hidden="true" className="h-3.5 w-3 shrink-0">
      <path
        d="M2.2 2.2 L20.6 13.1 H9.7 L21.4 25.8 H2.2 Z"
        fill="#DC143C"
        stroke="#003893"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <circle cx="8.2" cy="9.2" r="1.4" fill="#FFFFFF" />
      <circle cx="8.3" cy="20.1" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

function JapanFlagMini() {
  return (
    <svg viewBox="0 0 32 22" fill="none" aria-hidden="true" className="h-3 w-4 shrink-0">
      <rect
        x="0.75"
        y="0.75"
        width="30.5"
        height="20.5"
        rx="3"
        fill="#FFFFFF"
        stroke="#D4D4D8"
        strokeWidth="1.2"
      />
      <circle cx="16" cy="11" r="5.6" fill="#BC002D" />
    </svg>
  );
}

/**
 * WhyPathway3DVisual
 * Displays the 3D isometric Nepal-to-Japan architectural study pathway model
 * on a seamless white stage with lightweight GPU 3D perspective tilt on hover
 * (automatically paused under `prefers-reduced-motion: reduce`).
 */
export default function WhyPathway3DVisual({
  modelImage = siteMedia.whyUs.pathwayModel3d,
}) {
  const stageRef = useRef(null);
  const tiltRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const handlePointerMove = useCallback(
    (event) => {
      if (prefersReducedMotion || !stageRef.current || !tiltRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      const rotateY = nx * 12;
      const rotateX = -ny * 9;
      tiltRef.current.style.transform = `perspective(920px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.03, 1.03, 1)`;
    },
    [prefersReducedMotion]
  );

  const handlePointerLeave = useCallback(() => {
    if (!tiltRef.current) return;
    tiltRef.current.style.transform =
      'perspective(920px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  }, []);

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex h-full min-h-[215px] w-full flex-col items-center justify-between pt-1 pb-3.5"
    >
      {/* Interactive 3D Isometric Nepal -> Japan Study Pathway Model */}
      <div className="relative flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden px-1">
        <div
          ref={tiltRef}
          className="relative flex h-full w-full items-center justify-center transition-transform duration-300 ease-out will-change-transform"
        >
          {modelImage?.src && (
            <img
              src={modelImage.src}
              alt={
                modelImage.alt ||
                '3D miniature pathway model connecting Nepal to a Japanese university campus'
              }
              width={960}
              height={720}
              loading="lazy"
              decoding="async"
              className="why-island-float pointer-events-none relative z-10 h-full max-h-[236px] w-full object-contain mix-blend-multiply select-none xl:max-h-[260px]"
            />
          )}

          {/* Soft synchronized contact shadow pulsing as the 3D island hovers up and down */}
          <div
            aria-hidden="true"
            className="why-island-shadow pointer-events-none absolute bottom-3 h-3.5 w-[64%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,24,31,0.12)_0%,transparent_72%)]"
          />
        </div>
      </div>

      {/* Subtle Grounded Nepal -> Japan Pathway Labels */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 flex items-center justify-center gap-2 px-3"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#007A42]/18 bg-[#F4FBF6] px-2.5 py-0.5 text-[10px] font-semibold text-[#007A42]">
          <NepalFlagMini />
          <span>Kathmandu, Nepal</span>
        </span>
        <span className="text-[10px] font-bold text-brand-ink/35">→</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#273791]/18 bg-[#F3F6FC] px-2.5 py-0.5 text-[10px] font-semibold text-[#1B2A73]">
          <JapanFlagMini />
          <span>Japan Campuses</span>
        </span>
      </div>
    </div>
  );
}
