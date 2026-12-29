import { useEffect, useState } from 'react';
import { siteMedia } from '../../config/siteMedia.js';

function NepalFlagIcon({ className = 'h-7 w-6' }) {
  return (
    <svg
      viewBox="0 0 24 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Authentic double-pennon Flag of Nepal */}
      <path
        d="M2.2 2.2 L20.6 13.1 H9.7 L21.4 25.8 H2.2 Z"
        fill="#DC143C"
        stroke="#003893"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Upper white crescent moon */}
      <path
        d="M6.1 9.55 A2.35 2.35 0 0 0 10.25 9.55 A1.85 1.85 0 0 1 6.1 9.55 Z"
        fill="#FFFFFF"
      />
      <circle cx="8.15" cy="8.9" r="0.72" fill="#FFFFFF" />
      {/* Lower white sun emblem */}
      <circle cx="8.3" cy="20.1" r="2.15" fill="#FFFFFF" />
      <path
        d="M8.3 16.9 L8.75 18.1 L10.05 17.55 L9.65 18.85 L11.0 19.2 L10.0 20.1 L11.0 21.0 L9.65 21.35 L10.05 22.65 L8.75 22.1 L8.3 23.3 L7.85 22.1 L6.55 22.65 L6.95 21.35 L5.6 21.0 L6.6 20.1 L5.6 19.2 L6.95 18.85 L6.55 17.55 L7.85 18.1 Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function JapanFlagIcon({ className = 'h-6 w-8' }) {
  return (
    <svg
      viewBox="0 0 32 22"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="0.75"
        y="0.75"
        width="30.5"
        height="20.5"
        rx="3.2"
        fill="#FFFFFF"
        stroke="#D4D4D8"
        strokeWidth="1.1"
      />
      <circle cx="16" cy="11" r="5.6" fill="#BC002D" />
    </svg>
  );
}

/**
 * WhyHandshakeVisual
 * Renders the pre-built 64-frame Microsoft Fluent 3D animated handshake
 * (`/handshake-3d.png`, MIT open-source) flanked by Nepal and Japan flags
 * with animated connection arcs & lines inside the "Distinctive Guidance"
 * Bento slot, with automatic static fallback under `prefers-reduced-motion: reduce`.
 */
export default function WhyHandshakeVisual({
  animatedSrc = '/handshake-3d.png',
  staticFallback = siteMedia.whyUs.trustHandshake,
}) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const showStatic = prefersReducedMotion || failed;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative flex h-[256px] w-full flex-col items-center justify-between pt-1 pb-4 sm:h-[272px]"
    >
      {/* Nepal <-- connection lines --> 3D Handshake <-- connection lines --> Japan */}
      <div className="relative mx-auto flex w-full max-w-[388px] flex-1 items-center justify-between px-2 sm:px-3">
        {/* Soft neutral studio halo centered behind handshake */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(241,245,249,0.85)_0%,rgba(248,250,252,0.45)_54%,transparent_74%)]" />

        {/* Connection Bridge Lines & Arcs SVG Layer */}
        <svg
          viewBox="0 0 360 180"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient
              id="gsn-np-jp-grad"
              x1="44"
              y1="90"
              x2="316"
              y2="90"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#007A42" />
              <stop offset="50%" stopColor="#8DC63F" />
              <stop offset="100%" stopColor="#273791" />
            </linearGradient>

            <linearGradient
              id="gsn-jp-np-grad"
              x1="316"
              y1="90"
              x2="44"
              y2="90"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#273791" />
              <stop offset="50%" stopColor="#C7D936" />
              <stop offset="100%" stopColor="#007A42" />
            </linearGradient>
          </defs>

          {/* Subtle center orbital halo around the 3D handshake */}
          <circle
            cx="180"
            cy="90"
            r="64"
            stroke="#007A42"
            strokeOpacity="0.12"
            strokeWidth="1.2"
          />
          <circle
            cx="180"
            cy="90"
            r="78"
            stroke="#273791"
            strokeOpacity="0.09"
            strokeWidth="1.2"
            strokeDasharray="4 6"
          />

          {/* Upper curved bridge arc connecting Nepal -> Japan */}
          <path
            id="gsn-np-jp-upper-arc"
            d="M 48 64 Q 180 6 312 64"
            stroke="url(#gsn-np-jp-grad)"
            strokeOpacity="0.22"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M 48 64 Q 180 6 312 64"
            stroke="url(#gsn-np-jp-grad)"
            strokeOpacity="0.85"
            strokeWidth="1.8"
            strokeDasharray="5 6"
            strokeLinecap="round"
            className="gsn-bridge-flow"
          />

          {/* Lower return arc connecting Japan -> Nepal */}
          <path
            id="gsn-np-jp-lower-arc"
            d="M 48 116 Q 180 174 312 116"
            stroke="url(#gsn-jp-np-grad)"
            strokeOpacity="0.18"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M 48 116 Q 180 174 312 116"
            stroke="url(#gsn-jp-np-grad)"
            strokeOpacity="0.62"
            strokeWidth="1.5"
            strokeDasharray="4 7"
            strokeLinecap="round"
            className="gsn-bridge-flow-rev"
          />

          {/* Direct horizontal connection lines into and out of the handshake */}
          <line
            x1="66"
            y1="90"
            x2="122"
            y2="90"
            stroke="#007A42"
            strokeOpacity="0.22"
            strokeWidth="1.8"
          />
          <line
            x1="66"
            y1="90"
            x2="122"
            y2="90"
            stroke="#007A42"
            strokeOpacity="0.82"
            strokeWidth="1.8"
            strokeDasharray="4 5"
            strokeLinecap="round"
            className="gsn-bridge-flow"
          />

          <line
            x1="238"
            y1="90"
            x2="294"
            y2="90"
            stroke="#273791"
            strokeOpacity="0.22"
            strokeWidth="1.8"
          />
          <line
            x1="238"
            y1="90"
            x2="294"
            y2="90"
            stroke="#273791"
            strokeOpacity="0.82"
            strokeWidth="1.8"
            strokeDasharray="4 5"
            strokeLinecap="round"
            className="gsn-bridge-flow"
          />

          {/* Endpoint anchor nodes on the connection bridge */}
          <circle cx="68" cy="90" r="3" fill="#007A42" />
          <circle cx="122" cy="90" r="2.4" fill="#8DC63F" />
          <circle cx="238" cy="90" r="2.4" fill="#8DC63F" />
          <circle cx="292" cy="90" r="3" fill="#273791" />

          {/* Traveling glowing connection beads along the arcs (disabled under reduced motion) */}
          {!prefersReducedMotion && (
            <>
              <circle r="3.4" fill="#007A42" opacity="0.92">
                <animateMotion
                  dur="3.6s"
                  repeatCount="indefinite"
                  path="M 48 64 Q 180 6 312 64"
                />
              </circle>
              <circle r="2.8" fill="#273791" opacity="0.82">
                <animateMotion
                  dur="4.2s"
                  repeatCount="indefinite"
                  path="M 312 116 Q 180 174 48 116"
                />
              </circle>
            </>
          )}
        </svg>

        {/* Left Node: Nepal Flag & Text */}
        <div className="relative z-10 flex w-[64px] shrink-0 flex-col items-center justify-center gap-1 rounded-2xl border border-[#007A42]/20 bg-white/95 px-2 py-2 shadow-[0_8px_20px_-10px_rgba(0,122,66,0.26)] sm:w-[70px]">
          <NepalFlagIcon className="h-7 w-6 drop-shadow-[0_2px_4px_rgba(20,24,31,0.12)]" />
          <span className="text-[11px] font-bold tracking-tight text-brand-ink leading-none">
            Nepal
          </span>
        </div>

        {/* Centerpiece: 3D Animated Handshake */}
        <div className="relative z-10 flex items-center justify-center">
          {showStatic ? (
            staticFallback?.src && (
              <img
                src={staticFallback.src}
                alt=""
                width={640}
                height={640}
                decoding="async"
                className="relative z-10 h-[134px] w-[134px] object-contain mix-blend-multiply sm:h-[148px] sm:w-[148px]"
              />
            )
          ) : (
            <img
              src={animatedSrc}
              alt=""
              width={256}
              height={256}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
              className="relative z-10 h-[132px] w-[132px] object-contain sm:h-[146px] sm:w-[146px]"
            />
          )}

          {/* Grounded soft contact shadow below the 3D handshake */}
          <div className="pointer-events-none absolute -bottom-1.5 h-3 w-24 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,24,31,0.15)_0%,transparent_72%)]" />
        </div>

        {/* Right Node: Japan Flag & Text */}
        <div className="relative z-10 flex w-[64px] shrink-0 flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#273791]/20 bg-white/95 px-2 py-2 shadow-[0_8px_20px_-10px_rgba(39,55,145,0.26)] sm:w-[70px]">
          <JapanFlagIcon className="h-[22px] w-8 drop-shadow-[0_2px_4px_rgba(20,24,31,0.1)]" />
          <span className="text-[11px] font-bold tracking-tight text-brand-ink leading-none">
            Japan
          </span>
        </div>
      </div>

      {/* Grounded Mutual-Trust Labels directly below the bridge */}
      <div className="relative z-10 flex items-center justify-center gap-2 px-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#007A42]/20 bg-[#EBF7F0]/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#007A42]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#007A42]" />
          Student &amp; Family
        </span>
        <span className="text-[10px] font-bold text-brand-ink/30">↔</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#273791]/20 bg-[#EEF2FA]/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#1B2A73]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#273791]" />
          GSN Japan Guidance
        </span>
      </div>
    </div>
  );
}
