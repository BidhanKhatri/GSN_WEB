import { useCallback, useEffect, useRef, useState } from 'react';
import { useLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  FileCheck2,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { siteMedia } from '../../config/siteMedia.js';
import ServiceLottieIcon from '../ServiceLottieIcon.tsx';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CARD_ROTATIONS = [-4.5, 3.8, -3.5, 4.2, -3.8, 3.2];
const LEAD_IN_DUR = 0.08;
const TRACK_DUR = 1;
const LEAD_OUT_DUR = 0.08;
const TOTAL_DUR = LEAD_IN_DUR + TRACK_DUR + LEAD_OUT_DUR;
const P_MIN = LEAD_IN_DUR / TOTAL_DUR;
const P_MAX = (LEAD_IN_DUR + TRACK_DUR) / TOTAL_DUR;

const DEFAULT_SERVICES = [
  {
    key: 'jlptClasses',
    number: '01',
    badge: '150+ Hours',
    title: 'Japanese Language Classes',
    meta: [
      { icon: MapPin, label: 'Putalisadak, KTM' },
      { icon: Clock, label: '7 AM – 5 PM' },
      { icon: BookOpen, label: 'JLPT N5 / NAT 5Q' },
    ],
    footerLabel: 'Training Track',
    footerValue: 'Minna L1–25',
    cta: 'View Service',
    link: '/programs/jlpt-n5-fast-track',
    accent: '#4B5B2C',
  },
  {
    key: 'studyInJapan',
    number: '02',
    badge: 'Diff Intakes',
    title: 'Language School Admission',
    meta: [
      { icon: MapPin, label: 'Tokyo · Osaka · Kyoto' },
      { icon: Calendar, label: 'Flexible Intakes' },
      { icon: ShieldCheck, label: 'COE & Visa' },
    ],
    footerLabel: 'Target Intakes',
    footerValue: 'Flexible Intakes',
    cta: 'View Service',
    link: '/programs/study-in-japan',
    accent: '#738547',
  },
  {
    key: 'visaGuidance',
    number: '03',
    badge: 'Higher Study',
    title: 'University & College Admission',
    meta: [
      { icon: GraduationCap, label: 'Senmon · Daigaku' },
      { icon: FileCheck2, label: 'Application Prep' },
      { icon: Compass, label: 'City Matching' },
    ],
    footerLabel: 'Study Tracks',
    footerValue: 'Senmon & Univ',
    cta: 'View Roadmap',
    link: '/study-in-japan',
    accent: '#3F5228',
  },
  {
    key: 'sswPathway',
    number: '04',
    badge: 'SSW Type 1',
    title: 'SSW Guide',
    meta: [
      { icon: Briefcase, label: 'Care · Food · Hotel' },
      { icon: Award, label: 'Skill Test Prep' },
      { icon: BookOpen, label: 'JFT-Basic / N4' },
    ],
    footerLabel: 'Language Goal',
    footerValue: 'JFT-Basic / N4',
    cta: 'View Service',
    link: '/programs/ssw-pathway',
    accent: '#6B7D3E',
  },
  {
    key: 'gijinkokuPathway',
    number: '05',
    badge: 'Work Visa',
    title: 'Gijinkoku Visa',
    meta: [
      { icon: GraduationCap, label: 'IT · Eng · Mgmt' },
      { icon: FileCheck2, label: 'Rirekisho Prep' },
      { icon: Briefcase, label: 'Keigo Coaching' },
    ],
    footerLabel: 'Eligibility',
    footerValue: 'Bachelor+',
    cta: 'View Service',
    link: '/programs/gijinkoku-pathway',
    accent: '#4A5A2B',
  },
  {
    key: 'careerCounseling',
    number: '06',
    badge: 'Free Session',
    title: 'Career Counseling',
    meta: [
      { icon: MapPin, label: 'Putalisadak-28' },
      { icon: Users, label: 'Parents Welcome' },
      { icon: Compass, label: 'Pathway Match' },
    ],
    footerLabel: 'Initial Review',
    footerValue: 'Free 1-on-1',
    cta: 'Book Session',
    link: '/programs/career-counseling',
    accent: '#65773A',
  },
];

function ServiceCard({ service, image, overlay, rotation = 0, compact = false }) {
  const overlayTransformClass = [
    overlay?.flipX ? '-scale-x-100' : '',
    overlay?.flipY ? '-scale-y-100' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={`services-hscroll-card-inner relative ${compact
        ? 'h-[clamp(390px,62svh,465px)] w-full'
        : 'h-[clamp(320px,calc(100svh-310px),490px)] w-[clamp(242px,calc((100svh-310px)*0.64),312px)] xl:h-[clamp(340px,calc(100svh-310px),515px)] xl:w-[clamp(256px,calc((100svh-310px)*0.63),326px)]'
        }`}
      style={{
        transform: rotation ? `rotate(${rotation}deg)` : undefined,
      }}
    >
      {/* Main Tilted Olive Card Body */}
      <div
        className="relative z-10 flex h-full w-full flex-col overflow-hidden rounded-[1.75rem] shadow-[0_20px_48px_-14px_rgba(32,40,18,0.28)] transition-shadow duration-500 group-hover:shadow-[0_28px_60px_-12px_rgba(32,40,18,0.36)]"
        style={{ backgroundColor: service.accent }}
      >
        {/* Subtle organic sheen blobs */}
        <div
          aria-hidden="true"
          className="services-hscroll-blob pointer-events-none absolute -top-10 -right-8 h-36 w-36 rounded-full opacity-25"
        />
        <div
          aria-hidden="true"
          className="services-hscroll-blob pointer-events-none absolute -bottom-12 -left-6 h-44 w-44 rounded-full opacity-20"
        />

        {/* Top header row: centered numbered index (01–06) clear of top-left leaf overlay + pill badge on right */}
        <div className="relative z-10 flex shrink-0 items-center justify-end px-4 pt-3 pb-1.5 xl:pt-3.5 xl:pb-2">
          <span className="absolute left-1/2 -translate-x-1/2 font-mono text-xs font-extrabold tracking-[0.18em] text-[#E7F198]">
            {service.number}
          </span>
          <span className="rounded-full bg-[#C7D936] px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#14181F] shadow-xs xl:px-3 xl:text-[9.5px]">
            {service.badge}
          </span>
        </div>

        {/* Inset rounded photo frame */}
        <div className="relative z-10 mx-3.5 min-h-0 flex-1 overflow-hidden rounded-[1.15rem] bg-black/15 shadow-md ring-1 ring-white/15 xl:mx-4 xl:rounded-[1.2rem]">
          {image?.src ? (
            <img
              src={image.src}
              alt={image.alt || service.title}
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-black/10 text-xs font-semibold text-white/70">
              {service.title}
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
          />
        </div>

        {/* Editorial Card Footer */}
        <div className="relative z-10 shrink-0 px-3.5 pt-3 pb-3.5 xl:px-4 xl:pt-3.5 xl:pb-4">
          <h3 className="text-[0.94rem] leading-tight font-bold uppercase tracking-[0.04em] text-white xl:text-[1.08rem]">
            {service.title}
          </h3>

          {/* Single-row icon metadata bar */}
          <div className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[9.5px] font-medium text-white/85 xl:text-[10px]">
            {service.meta.map((item, idx) => {
              const MetaIcon = item.icon;
              return (
                <span key={item.label} className="inline-flex items-center gap-1">
                  {idx > 0 && (
                    <span aria-hidden="true" className="mr-0.5 text-white/40">
                      •
                    </span>
                  )}
                  <MetaIcon
                    className={`h-3 w-3 shrink-0 ${idx === 2 ? 'text-[#E7F198]' : 'text-white/80'
                      }`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </span>
              );
            })}
          </div>

          {/* Hairline divider + split footer */}
          <div className="mt-2.5 flex items-end justify-between gap-2 border-t border-white/20 pt-2.5 xl:mt-3 xl:pt-3">
            <div className="min-w-0">
              <span className="block text-[9px] font-semibold uppercase tracking-[0.12em] text-white/65 xl:text-[9.5px]">
                {service.footerLabel}
              </span>
              <p className="mt-0.5 truncate text-sm font-extrabold tracking-tight text-white xl:text-lg">
                {service.footerValue}
              </p>
            </div>

            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex shrink-0 cursor-not-allowed items-center gap-1 rounded-full bg-white/85 px-3 py-1.5 text-[10.5px] font-bold text-[#14181F] opacity-75 shadow-sm xl:px-3.5 xl:text-[11px]"
            >
              <span>{service.cta}</span>
              <ChevronRight
                className="h-3.5 w-3.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Floating 3D Sakura Leaf / Foreground Overlay Layer Overflowing Outside the Card Div */}
      {overlay?.src && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-7 z-20 select-none transition-transform duration-500 ease-out will-change-transform group-hover:-translate-y-1 group-hover:scale-[1.03] sm:-inset-8 lg:-inset-9"
        >
          <img
            src={overlay.src}
            alt={overlay.alt || ''}
            width={720}
            height={960}
            decoding="async"
            className={`h-full w-full scale-[1.06] object-contain ${overlayTransformClass}`}
          />
        </div>
      )}
    </div>
  );
}

function DottedWatermarkBackdrop({ watermarkSrc }) {
  return (
    <>
      {/* Crisp architectural dotted grid matching AboutUsSection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(20,24,31,0.16)_1.35px,transparent_1.35px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_92%_90%_at_50%_50%,#000_68%,rgba(0,0,0,0.35)_100%)]"
      />

      {/* Subtle brand ambient paper washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(199,217,54,0.18)_0%,transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -bottom-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(0,122,66,0.1)_0%,rgba(39,55,145,0.07)_42%,transparent_72%)]"
      />

      {/* Custom Japan cultural watermark softly layered across the background */}
      {watermarkSrc && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none [mask-image:radial-gradient(ellipse_88%_88%_at_50%_55%,#000_42%,transparent_100%)]"
        >
          <img
            src={watermarkSrc}
            alt=""
            width={1200}
            height={675}
            decoding="async"
            className="h-full w-full object-cover object-bottom opacity-60"
          />
        </div>
      )}

      {/* Torn translucent sage-lime washi tape / paint accent pinned at top-right corner (matching AboutUsSection) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 76"
        className="pointer-events-none absolute -top-2 -right-6 z-20 w-36 rotate-[36deg] drop-shadow-[0_4px_10px_rgba(20,24,31,0.08)] sm:w-44 lg:w-52"
      >
        <polygon
          points="6,10 172,4 166,18 175,30 168,44 176,58 169,70 10,74 16,60 6,46 14,32 4,20"
          fill="#C7D936"
          fillOpacity="0.48"
        />
        <polygon
          points="6,10 172,4 166,18 175,30 168,44 176,58 169,70 10,74 16,60 6,46 14,32 4,20"
          fill="#8D9E4A"
          fillOpacity="0.22"
        />
      </svg>
    </>
  );
}

function ServicesNavControls({ canPrev, canNext, onPrev, onNext }) {
  return (
    <div
      role="group"
      aria-label="Scroll services carousel"
      className="relative z-30 inline-flex items-center gap-3"
    >
      <button
        type="button"
        onClick={onPrev}
        disabled={!canPrev}
        aria-label="Scroll services left"
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand-ink/15 bg-white/92 text-brand-ink shadow-[0_6px_16px_-4px_rgba(20,24,31,0.12)] transition-all duration-200 hover:border-brand-ink/25 hover:bg-brand-panel hover:text-brand-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ink disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-brand-ink/15 disabled:hover:bg-white/92"
      >
        <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={onNext}
        disabled={!canNext}
        aria-label="Scroll services right"
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand-ink/15 bg-white/92 text-brand-ink shadow-[0_6px_16px_-4px_rgba(20,24,31,0.12)] transition-all duration-200 hover:border-brand-ink/25 hover:bg-brand-panel hover:text-brand-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ink disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-brand-ink/15 disabled:hover:bg-white/92"
      >
        <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
      </button>
    </div>
  );
}

/**
 * ProgramsSection ("Our Services")
 * Full-width GSAP ScrollTrigger pinned horizontal card gallery positioned
 * directly after the Japan destinations marquee, pairing Global Study Network's
 * dotted Japan watermark canvas with tilted editorial olive service cards and
 * scroll-synchronized Left/Right navigation controls.
 */
export default function ProgramsSection({
  services = DEFAULT_SERVICES,
  media = siteMedia.programs,
  cardOverlays = siteMedia.programs.cardOverlays,
  watermark = siteMedia.about.watermark,
}) {
  const lenis = useLenis();
  const sectionRef = useRef(null);
  const runwayRef = useRef(null);
  const pinRef = useRef(null);
  const trackViewportRef = useRef(null);
  const trackRef = useRef(null);
  const mobileTrackRef = useRef(null);

  // Refs bridging button clicks <-> ScrollTrigger <-> mouse/trackpad scroll
  const scrollTriggerRef = useRef(null);
  const pendingTargetURef = useRef(null);
  const nativeScrollTweenRef = useRef(null);

  const serviceCount = services.length;

  const [navState, setNavState] = useState({
    canPrev: false,
    canNext: serviceCount > 1,
    activeIndex: 0,
  });

  const [mobileNavState, setMobileNavState] = useState({
    canPrev: false,
    canNext: serviceCount > 1,
    activeIndex: 0,
  });

  const syncDesktopNavState = useCallback(
    (progress) => {
      const u = Math.max(0, Math.min(1, (progress - P_MIN) / (P_MAX - P_MIN)));
      const nextCanPrev = u > 0.015;
      const nextCanNext = u < 0.985;
      const nextActiveIndex = Math.round(u * Math.max(0, serviceCount - 1));

      setNavState((prev) =>
        prev.canPrev === nextCanPrev &&
          prev.canNext === nextCanNext &&
          prev.activeIndex === nextActiveIndex
          ? prev
          : {
            canPrev: nextCanPrev,
            canNext: nextCanNext,
            activeIndex: nextActiveIndex,
          }
      );
    },
    [serviceCount]
  );

  // Immediately yield control to manual wheel/touch scrolling so trackpad/mouse
  // always continues seamlessly from the exact current scrollY
  useEffect(() => {
    const cancelProgrammaticScroll = () => {
      pendingTargetURef.current = null;
      if (nativeScrollTweenRef.current) {
        nativeScrollTweenRef.current.kill();
        nativeScrollTweenRef.current = null;
      }
    };

    window.addEventListener('wheel', cancelProgrammaticScroll, { passive: true });
    window.addEventListener('touchstart', cancelProgrammaticScroll, { passive: true });

    return () => {
      cancelProgrammaticScroll();
      window.removeEventListener('wheel', cancelProgrammaticScroll);
      window.removeEventListener('touchstart', cancelProgrammaticScroll);
    };
  }, []);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const frame = window.requestAnimationFrame(refresh);
    window.addEventListener('load', refresh);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('load', refresh);
    };
  }, [serviceCount]);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const runway = runwayRef.current;
      const pin = pinRef.current;
      const track = trackRef.current;
      const viewport = trackViewportRef.current;
      if (!section || !runway || !pin || !track || !viewport) return undefined;

      const getScrollDistance = () => {
        const distance = track.scrollWidth - viewport.clientWidth;
        return distance > 0 ? distance : 0;
      };

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktopMotion:
            '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
          isDesktopReduced:
            '(min-width: 1024px) and (prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { isDesktopMotion } = context.conditions;
          const cards = gsap.utils.toArray('.services-hscroll-card', track);

          if (isDesktopMotion) {
            // Frame-rate-independent exponential lerp state (identical feel on 60Hz, 120Hz ProMotion & 144Hz)
            // Driven by native CSS `position: sticky` (zero JS position:fixed snap-lag on Safari/Chrome/Firefox)
            let maxDist = 0;
            let viewportWidth = 0;
            let cardMetrics = [];
            let targetX = 0;
            let currentX = 0;
            let isSettled = true;
            const LERP_LAMBDA = 10.5;

            const syncRunwayHeight = () => {
              maxDist = getScrollDistance();
              const pinHeight =
                pin.offsetHeight ||
                Math.min(860, Math.max(480, window.innerHeight - 82));
              const scrollRunway =
                maxDist > 4 ? maxDist + window.innerHeight * 0.35 : 0;
              runway.style.height = `${Math.round(pinHeight + scrollRunway)}px`;
            };

            const measureLayout = () => {
              syncRunwayHeight();
              viewportWidth = viewport.clientWidth || window.innerWidth;
              cardMetrics = cards.map((card) => ({
                el: card,
                left: card.offsetLeft,
                lastScale: -1,
                lastOpacity: -1,
              }));
            };

            const progressToTargetX = (progress) => {
              const u = Math.max(
                0,
                Math.min(1, (progress - P_MIN) / (P_MAX - P_MIN))
              );
              return -u * maxDist;
            };

            const applyVisuals = (x) => {
              // Pure GPU translate3d keeps Safari, Chrome & Firefox on the compositor thread
              track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;

              const revealStart = viewportWidth * 0.98;
              const revealSpan = Math.max(1, viewportWidth * 0.22);

              for (let i = 0; i < cardMetrics.length; i += 1) {
                const metric = cardMetrics[i];
                const cardLeft = metric.left + x;
                const rawT = (revealStart - cardLeft) / revealSpan;
                const clampedT = rawT < 0 ? 0 : rawT > 1 ? 1 : rawT;
                // Cubic smoothstep for organic card entry without layout reads
                const eased = clampedT * clampedT * (3 - 2 * clampedT);
                const scale = 0.94 + 0.06 * eased;
                const opacity = 0.78 + 0.22 * eased;

                if (
                  Math.abs(scale - metric.lastScale) > 0.0008 ||
                  Math.abs(opacity - metric.lastOpacity) > 0.002
                ) {
                  metric.lastScale = scale;
                  metric.lastOpacity = opacity;
                  metric.el.style.transform = `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
                  metric.el.style.opacity = opacity.toFixed(3);
                }
              }
            };

            const tick = (_time, deltaTime) => {
              if (isSettled) return;

              // Clamp deltaTime so tab-switching never causes a visual jump
              const dtSec = Math.min(0.05, Math.max(0.001, deltaTime / 1000));
              const alpha = 1 - Math.exp(-LERP_LAMBDA * dtSec);
              const diff = targetX - currentX;

              if (Math.abs(diff) <= 0.08) {
                currentX = targetX;
                isSettled = true;
              } else {
                currentX += diff * alpha;
              }

              applyVisuals(currentX);
            };

            measureLayout();

            const st = ScrollTrigger.create({
              trigger: runway,
              start: 'top 78px',
              end: () => `bottom ${78 + pin.offsetHeight}px`,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                targetX = progressToTargetX(self.progress);
                if (Math.abs(targetX - currentX) > 0.08) {
                  isSettled = false;
                }
                if (maxDist <= 4) {
                  setNavState((prev) =>
                    !prev.canPrev && !prev.canNext
                      ? prev
                      : { canPrev: false, canNext: false, activeIndex: 0 }
                  );
                } else {
                  syncDesktopNavState(self.progress);
                }
              },
              onRefreshInit: () => {
                track.style.transform = 'translate3d(0px, 0, 0)';
                syncRunwayHeight();
              },
              onRefresh: (self) => {
                measureLayout();
                targetX = progressToTargetX(self.progress);
                currentX = targetX;
                isSettled = true;
                applyVisuals(currentX);
                if (maxDist <= 4) {
                  setNavState({ canPrev: false, canNext: false, activeIndex: 0 });
                } else {
                  syncDesktopNavState(self.progress);
                }
              },
              onLeave: () => {
                targetX = -maxDist;
                isSettled = false;
              },
              onLeaveBack: () => {
                targetX = 0;
                isSettled = false;
              },
            });

            scrollTriggerRef.current = st;
            targetX = progressToTargetX(st.progress);
            currentX = targetX;
            applyVisuals(currentX);
            gsap.ticker.add(tick);

            return () => {
              gsap.ticker.remove(tick);
              st.kill();
              scrollTriggerRef.current = null;
              runway.style.height = '';
              track.style.transform = '';
              cards.forEach((card) => {
                card.style.transform = '';
                card.style.opacity = '';
              });
            };
          }

          scrollTriggerRef.current = null;
          runway.style.height = '';
          track.style.transform = '';
          cards.forEach((card) => {
            card.style.transform = '';
            card.style.opacity = '';
          });

          return () => {
            scrollTriggerRef.current = null;
            runway.style.height = '';
            track.style.transform = '';
            cards.forEach((card) => {
              card.style.transform = '';
              card.style.opacity = '';
            });
          };
        }
      );

      return () => mm.revert();
    },
    {
      scope: sectionRef,
      dependencies: [serviceCount, syncDesktopNavState],
      revertOnUpdate: true,
    }
  );

  // Desktop Left/Right click: drives real window scrollY inside ScrollTrigger's
  // [start, end] range so GSAP state, Lenis, and mouse/trackpad scroll stay 100% unified
  const handleDesktopStep = useCallback(
    (direction) => {
      const viewport = trackViewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;

      const st = scrollTriggerRef.current;

      // Reduced-motion desktop fallback: scroll horizontal overflow container natively
      if (!st) {
        const firstCard = track.querySelector('.services-hscroll-card');
        const stepPx = firstCard
          ? firstCard.getBoundingClientRect().width
          : viewport.clientWidth * 0.65;
        viewport.scrollBy({ left: direction * stepPx, behavior: 'smooth' });
        return;
      }

      const maxDist = Math.max(1, track.scrollWidth - viewport.clientWidth);
      const firstCard = track.querySelector('.services-hscroll-card');
      const cardSlotWidth = firstCard
        ? firstCard.getBoundingClientRect().width
        : maxDist / Math.max(1, serviceCount - 1);
      const stepU = Math.min(1, cardSlotWidth / maxDist);

      const liveU = Math.max(
        0,
        Math.min(1, (st.progress - P_MIN) / (P_MAX - P_MIN))
      );
      const baseU =
        pendingTargetURef.current !== null ? pendingTargetURef.current : liveU;
      const nextU = Math.max(0, Math.min(1, baseU + direction * stepU));

      pendingTargetURef.current = nextU;

      const targetProgress = P_MIN + nextU * (P_MAX - P_MIN);
      const targetY = st.start + targetProgress * (st.end - st.start);

      // Optimistically sync button state & counter immediately on click
      syncDesktopNavState(targetProgress);

      if (lenis) {
        lenis.scrollTo(targetY, {
          duration: 0.85,
          easing: (t) => 1 - Math.pow(1 - t, 4),
          lock: false,
          onComplete: () => {
            pendingTargetURef.current = null;
          },
        });
      } else {
        if (nativeScrollTweenRef.current) {
          nativeScrollTweenRef.current.kill();
        }
        const proxy = { y: window.scrollY };
        nativeScrollTweenRef.current = gsap.to(proxy, {
          y: targetY,
          duration: 0.65,
          ease: 'power3.out',
          onUpdate: () => {
            window.scrollTo(0, proxy.y);
            ScrollTrigger.update();
          },
          onComplete: () => {
            pendingTargetURef.current = null;
            nativeScrollTweenRef.current = null;
          },
        });
      }
    },
    [lenis, serviceCount, syncDesktopNavState]
  );

  // Mobile/Tablet swipe carousel navigation sync
  const syncMobileNavState = useCallback(() => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    const ratio = Math.max(0, Math.min(1, el.scrollLeft / maxScroll));
    const nextCanPrev = el.scrollLeft > 8;
    const nextCanNext = el.scrollLeft < maxScroll - 8;
    const nextActiveIndex = Math.round(ratio * Math.max(0, serviceCount - 1));

    setMobileNavState((prev) =>
      prev.canPrev === nextCanPrev &&
        prev.canNext === nextCanNext &&
        prev.activeIndex === nextActiveIndex
        ? prev
        : {
          canPrev: nextCanPrev,
          canNext: nextCanNext,
          activeIndex: nextActiveIndex,
        }
    );
  }, [serviceCount]);

  const handleMobileStep = useCallback((direction) => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const firstCard = el.querySelector('article');
    const stepPx = firstCard
      ? firstCard.getBoundingClientRect().width + 32
      : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * stepPx, behavior: 'smooth' });
  }, []);

  return (
    <section
      id="our-services"
      ref={sectionRef}
      aria-labelledby="our-services-heading"
      className="services-hscroll-section relative w-full scroll-mt-20 bg-brand-surface"
    >
      {/* Desktop: Native CSS Sticky Horizontal Card Track (zero JS position:fixed snap-lag on Safari/Chrome/Firefox) */}
      <div ref={runwayRef} className="relative hidden w-full lg:block">
        <div
          ref={pinRef}
          className="sticky top-[78px] flex h-[calc(100svh-82px)] min-h-[480px] max-h-[860px] w-full items-center px-6 py-2.5 lg:py-3"
        >
          <div className="relative mx-2 flex h-full w-full items-center overflow-hidden rounded-[2rem] border border-zinc-200/90 bg-[#F7F7F4] shadow-[0_14px_40px_rgba(20,24,31,0.05)]">
            <DottedWatermarkBackdrop watermarkSrc={watermark?.src} />

            {/* Compact Frosted "Our Services" Banner + Left/Right Controls (pinned to top so cards sit dead-center vertically) */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-30 mx-auto flex w-full max-w-[1680px] items-center justify-between gap-4 px-8 pt-4 xl:px-10 xl:pt-5">
              <h2
                id="our-services-heading"
                className="pointer-events-auto relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-white/95 bg-gradient-to-b from-white/96 via-white/92 to-white/86 py-1 pr-3 pl-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-brand-ink shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),0_6px_16px_-6px_rgba(20,24,31,0.12)] ring-1 ring-black/[0.05] xl:py-1.5 xl:pr-3.5 xl:pl-2.5 xl:text-[11px]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-2 top-0.5 h-1/2 rounded-full bg-gradient-to-b from-white/75 via-white/25 to-transparent"
                />
                <ServiceLottieIcon
                  src="/lottie/our-services-icon.lottie?v=2"
                  label="Our Services"
                  className="relative z-10 h-4.5 w-4.5 xl:h-5 xl:w-5"
                />
                <span className="relative z-10">Our Services</span>
              </h2>

              <div className="pointer-events-auto">
                <ServicesNavControls
                  canPrev={navState.canPrev}
                  canNext={navState.canNext}
                  onPrev={() => handleDesktopStep(-1)}
                  onNext={() => handleDesktopStep(1)}
                />
              </div>
            </div>

            <div
              ref={trackViewportRef}
              className="services-hscroll-viewport relative z-10 flex h-full w-full items-center overflow-x-clip overflow-y-visible motion-reduce:snap-x motion-reduce:overflow-x-auto"
            >
              {/* Pure-alpha edge fades (zero Safari mask-image re-compositing overhead) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-20 w-7 bg-gradient-to-r from-[#F7F7F4] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-20 w-7 bg-gradient-to-l from-[#F7F7F4] to-transparent"
              />

              <div
                ref={trackRef}
                className="services-hscroll-track mx-auto flex w-max items-center will-change-transform"
              >
                {services.map((service, index) => (
                  <article
                    key={service.key}
                    className="services-hscroll-card group relative shrink-0"
                  >
                    <ServiceCard
                      service={service}
                      image={media?.[service.key]}
                      overlay={
                        cardOverlays?.length
                          ? cardOverlays[index % cardOverlays.length]
                          : null
                      }
                      rotation={CARD_ROTATIONS[index % CARD_ROTATIONS.length]}
                    />
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet — Full-Width Swipeable Horizontal Snap Cards */}
      <div className="px-3 py-3 sm:px-5 sm:py-4 lg:hidden">
        <div className="relative mx-1 overflow-hidden rounded-[2rem] border border-zinc-200/90 bg-[#F7F7F4] pt-5 pb-4 shadow-[0_14px_40px_rgba(20,24,31,0.05)] sm:mx-2 sm:pt-6 sm:pb-5">
          <DottedWatermarkBackdrop watermarkSrc={watermark?.src} />

          <div className="relative z-30 mb-1 flex items-center justify-between gap-3 px-4 sm:px-7">
            <h2 className="relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-white/95 bg-gradient-to-b from-white/96 via-white/92 to-white/86 py-1 pr-3 pl-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-brand-ink shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),0_6px_16px_-6px_rgba(20,24,31,0.12)] ring-1 ring-black/[0.05]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 top-0.5 h-1/2 rounded-full bg-gradient-to-b from-white/65 via-white/20 to-transparent"
              />
              <ServiceLottieIcon
                src="/lottie/our-services-icon.lottie?v=2"
                label="Our Services"
                className="relative z-10 h-4.5 w-4.5"
              />
              <span className="relative z-10">Our Services</span>
            </h2>

            <ServicesNavControls
              canPrev={mobileNavState.canPrev}
              canNext={mobileNavState.canNext}
              onPrev={() => handleMobileStep(-1)}
              onNext={() => handleMobileStep(1)}
            />
          </div>

          <div
            ref={mobileTrackRef}
            onScroll={syncMobileNavState}
            className="services-hscroll-mobile relative z-10 flex snap-x snap-mandatory items-center overflow-x-auto py-10 scroll-smooth sm:py-11 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {services.map((service, index) => (
              <article
                key={service.key}
                className="group w-[min(74vw,282px)] shrink-0 snap-center sm:w-[min(56vw,302px)]"
              >
                <ServiceCard
                  service={service}
                  image={media?.[service.key]}
                  overlay={
                    cardOverlays?.length
                      ? cardOverlays[index % cardOverlays.length]
                      : null
                  }
                  rotation={CARD_ROTATIONS[index % CARD_ROTATIONS.length] * 0.4}
                  compact
                />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
