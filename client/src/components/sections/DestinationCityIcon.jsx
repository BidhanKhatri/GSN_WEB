/**
 * DestinationCityIcon
 * Bespoke, GPU-accelerated animated SVG landmark icons tailored to each
 * Japanese study destination in the marquee strip.
 *
 * Uses `currentColor` (`#14181F` ink) + subtle white highlights so every icon
 * stays crisp and high-contrast against the `#C7D936` GSN lime marquee bar,
 * and disables motion cleanly under `prefers-reduced-motion: reduce`.
 */
export default function DestinationCityIcon({ city, className = 'h-7 w-7' }) {
  const shared = {
    viewBox: '0 0 32 32',
    fill: 'none',
    'aria-hidden': true,
    className: `shrink-0 overflow-visible ${className}`,
  };

  switch (city) {
    /* Tokyo — Iconic Tokyo Tower with pulsing broadcast beacon waves */
    case 'Tokyo':
      return (
        <svg {...shared}>
          {/* Pulsing radio waves at spire */}
          <path
            d="M12.2 6.8a5.4 5.4 0 0 1 7.6 0"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="gsn-city-anim gsn-city-beacon-outer"
          />
          <path
            d="M13.8 8.8a3.1 3.1 0 0 1 4.4 0"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="gsn-city-anim gsn-city-beacon-inner"
          />
          {/* Spire beacon tip */}
          <circle
            cx="16"
            cy="10.2"
            r="1.4"
            fill="#FFFFFF"
            stroke="currentColor"
            strokeWidth="1.1"
            className="gsn-city-anim gsn-city-twinkle"
          />
          {/* Tower silhouette */}
          <path
            d="M16 11.4V15m-2.3 3.2h4.6M11.8 23.2h8.4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M16 13.5c-.6 4.7-2.2 10.1-5.4 14.5h2.9c.7-1.6 1.5-2.6 2.5-2.6s1.8 1 2.5 2.6h2.9c-3.2-4.4-4.8-9.8-5.4-14.5Z"
            fill="currentColor"
          />
          {/* Observation deck stripe */}
          <rect x="12.6" y="19.1" width="6.8" height="2" rx="0.8" fill="#FFFFFF" />
        </svg>
      );

    /* Kyoto — Fushimi Inari Shinto Torii Gate with drifting sakura petal */
    case 'Kyoto':
      return (
        <svg {...shared}>
          {/* Sweeping kasagi top lintel */}
          <path
            d="M5.5 10.6c4.2 1.1 16.8 1.1 21 0"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Secondary nuki beam + central tablet */}
          <path
            d="M8.2 15.2h15.6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect x="14.7" y="11.2" width="2.6" height="4" rx="0.6" fill="#FFFFFF" />
          {/* Twin Torii pillars */}
          <path
            d="M10.8 11.8l-1 15.7M21.2 11.8l1 15.7"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          {/* Base ground line */}
          <path
            d="M7.5 27.6h17"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Gently drifting Sakura blossom */}
          <g className="gsn-city-anim gsn-city-petal-drift">
            <path
              d="M24.2 5.4c1.4-.4 2.5.8 1.9 2.1-.6 1.2-2.2 1.7-3.2 1.2-.5-1.1 0-2.9 1.3-3.3Z"
              fill="#FFFFFF"
              stroke="currentColor"
              strokeWidth="1"
            />
          </g>
        </svg>
      );

    /* Osaka — Tiered Osaka Castle roof with twinkling Dotonbori celebration sparks */
    case 'Osaka':
      return (
        <svg {...shared}>
          {/* Twinkling festive sparks above castle */}
          <path
            d="M8.5 5.2l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z"
            fill="#FFFFFF"
            className="gsn-city-anim gsn-city-twinkle"
          />
          <path
            d="M24.2 6.8l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6.6-1.5Z"
            fill="currentColor"
            className="gsn-city-anim gsn-city-twinkle-delay"
          />
          {/* Top finial & upper gable roof */}
          <path
            d="M16 9.6v2.2M10.5 15.2c1.8-.3 3.7-1.4 5.5-3.1 1.8 1.7 3.7 2.8 5.5 3.1H10.5Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Middle tier roof */}
          <path
            d="M7.6 20.5c2.2-.3 4.2-1.4 5.4-2.8h6c1.2 1.4 3.2 2.5 5.4 2.8H7.6Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Castle white plaster wall & stone base */}
          <rect x="11.4" y="15.3" width="9.2" height="2.4" fill="#FFFFFF" />
          <path
            d="M9.4 20.8h13.2l1.6 6.7H7.8l1.6-6.7Z"
            fill="currentColor"
          />
          <rect x="14.3" y="23.2" width="3.4" height="4.3" rx="0.6" fill="#FFFFFF" />
        </svg>
      );

    /* Hokkaido — Continuously rotating crystalline 6-axis Snowflake */
    case 'Hokkaido':
      return (
        <svg {...shared}>
          <g className="gsn-city-anim gsn-city-spin-slow">
            {/* Three intersecting crystal axes */}
            <path
              d="M16 5v22M6.5 10.5l19 11M25.5 10.5l-19 11"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            {/* Branched snowflake chevrons */}
            <path
              d="M13.4 7.5L16 10l2.6-2.5M13.4 24.5L16 22l2.6 2.5M7.5 13.8l3.4-.5-1.2-3.2M24.5 18.2l-3.4.5 1.2 3.2M24.5 13.8l-3.4-.5 1.2-3.2M7.5 18.2l3.4.5-1.2 3.2"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Glistening white center crystal */}
            <circle cx="16" cy="16" r="3" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.5" />
          </g>
        </svg>
      );

    /* Fukuoka — Coastal Hakata Bay rotating rising sun & gliding ocean waves */
    case 'Fukuoka':
      return (
        <svg {...shared}>
          {/* Rotating coastal sun */}
          <g className="gsn-city-anim gsn-city-spin-slower">
            <path
              d="M16 4.5v2.3M16 19.2v1M8.2 12.2h2.2M21.6 12.2h2.2M10.5 6.8l1.6 1.6M19.9 16.2l1.2 1.2M21.5 6.8l-1.6 1.6M12.1 16.2l-1.2 1.2"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </g>
          <circle
            cx="16"
            cy="12.2"
            r="3.8"
            fill="#FFFFFF"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          {/* Rolling coastal ocean waves */}
          <path
            d="M4.5 21.2c2.2-2.2 4.4-2.2 6.6 0s4.4 2.2 6.6 0 4.4-2.2 6.6 0 2.2 1.1 3.2 0"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            className="gsn-city-anim gsn-city-wave-x"
          />
          <path
            d="M5.5 26c2-1.8 4-1.8 6 0s4 1.8 6 0 4-1.8 6 0 2 .9 3 0"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
            className="gsn-city-anim gsn-city-wave-x-rev"
          />
        </svg>
      );

    /* Nagoya — Precision engineering wheel framing Nagoya's golden castle crest */
    case 'Nagoya':
      return (
        <svg {...shared}>
          {/* Rotating outer precision gear ring */}
          <g className="gsn-city-anim gsn-city-spin-slow">
            <circle
              cx="16"
              cy="16"
              r="9.2"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeDasharray="4.2 3"
              strokeLinecap="round"
            />
            <path
              d="M16 4.4v2.4M16 25.2v2.4M4.4 16h2.4M25.2 16h2.4"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </g>
          {/* Inner castle diamond crest */}
          <path
            d="M16 10.6L21.4 16 16 21.4 10.6 16 16 10.6Z"
            fill="currentColor"
            className="gsn-city-anim gsn-city-twinkle"
          />
          <circle cx="16" cy="16" r="2.2" fill="#FFFFFF" />
        </svg>
      );

    /* Sapporo — Snow-capped Mt. Moiwa alpine peak with drifting snow stars */
    case 'Sapporo':
      return (
        <svg {...shared}>
          {/* Drifting snow crystals above peak */}
          <circle
            cx="9"
            cy="8.5"
            r="1.4"
            fill="#FFFFFF"
            className="gsn-city-anim gsn-city-snow-fall"
          />
          <circle
            cx="23.5"
            cy="7.5"
            r="1.3"
            fill="currentColor"
            className="gsn-city-anim gsn-city-snow-fall-delay"
          />
          <path
            d="M16 4.5l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6.6-1.5Z"
            fill="#FFFFFF"
            className="gsn-city-anim gsn-city-twinkle"
          />
          {/* Secondary alpine ridge */}
          <path
            d="M17.5 18.2L22.2 12l5.6 14H15l2.5-7.8Z"
            fill="currentColor"
            opacity="0.72"
          />
          {/* Primary Sapporo mountain peak */}
          <path
            d="M4.2 26L13.6 10.4L23 26H4.2Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Crisp snow cap */}
          <path
            d="M13.6 10.8L16.9 16.3l-1.9 1-1.4-1.4-1.4 1.4-1.9-1 3.3-5.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    /* Yokohama — Gently rocking Port Anchor over pulsing Minato Mirai harbor ripples */
    case 'Yokohama':
    default:
      return (
        <svg {...shared}>
          <g className="gsn-city-anim gsn-city-rock">
            {/* Top anchor shackle ring */}
            <circle
              cx="16"
              cy="8.2"
              r="2.6"
              fill="#FFFFFF"
              stroke="currentColor"
              strokeWidth="1.9"
            />
            {/* Shank & crossbar */}
            <path
              d="M16 11v14M11.6 14.4h8.8"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            {/* Curved anchor arms & flukes */}
            <path
              d="M8.2 19.2c.6 4.2 3.8 6.4 7.8 6.4s7.2-2.2 7.8-6.4"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M6.8 20.6l1.4-1.9 2.2 1.2M25.2 20.6l-1.4-1.9-2.2 1.2"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          {/* Harbor waterline shimmer */}
          <path
            d="M9.5 28.4c2.1-.8 4.4-.8 6.5 0s4.4.8 6.5 0"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="gsn-city-anim gsn-city-wave-x"
          />
        </svg>
      );
  }
}
