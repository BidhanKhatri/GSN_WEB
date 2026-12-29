import { useCallback, useEffect, useRef, useState } from 'react';
import { TypeAnimation } from 'react-type-animation';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ArrowRight,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { siteMedia } from '../../config/siteMedia.js';
import HeroArchBadges, { HERO_ARCH_BADGES } from './HeroArchBadges.jsx';
import HeroCutoutSlider from './HeroCutoutSlider.jsx';
import HeroFeaturedToriiCard from './HeroFeaturedToriiCard.jsx';

gsap.registerPlugin(useGSAP);

const SLIDE_INTERVAL_MS = 5000;

const SLIDE_HEADLINES = [
  {
    key: 'slide-0-japan',
    prefix: 'Study in',
    staticText: 'JAPAN',
    sequence: ['JAPAN', 1100, '', 250],
    repeat: Infinity,
    speed: 55,
    deletionSpeed: 65,
    sizeClass: 'text-[clamp(2.35rem,3.9vw,4.25rem)]',
    panelTitle: 'Start Your Study in Japan',
    panelDescription:
      'Start your Japan study journey from Putalisadak with expert COE processing, school matching, and JLPT N5.',
  },
  {
    key: 'slide-1-ssw',
    prefix: 'Work as',
    staticText: 'SSW',
    sequence: ['SSW', 1100, '', 250],
    repeat: Infinity,
    speed: 55,
    deletionSpeed: 65,
    sizeClass: 'text-[clamp(2.35rem,3.9vw,4.25rem)]',
    textOffsetClass: 'pl-2 sm:pl-3',
    panelTitle: 'Your SSW Career in Japan',
    panelDescription:
      'Qualify for Japan’s Specified Skilled Worker pathway with JFT-Basic, JLPT N4 classes, and skill exam prep.',
  },
  {
    key: 'slide-2-gijinkoku',
    prefix: 'Work as',
    staticText: 'GIJINKOKU',
    sequence: ['GIJINKOKU', 1000, '', 200],
    repeat: Infinity,
    speed: 60,
    deletionSpeed: 72,
    sizeClass: 'text-[clamp(1.6rem,2.4vw,2.65rem)]',
    panelTitle: 'Launch Your Japan Career',
    panelDescription:
      'Turn your graduate degree into an Engineer or Specialist role in Japan with business Japanese and guidance.',
  },
];

/**
 * Editorial Full-Bleed Hero Section:
 * - #FAFAFA outer hero background + #C7D936 hero panel
 * - Bold split Poppins headline with JAPAN <-> 日本 auto-typing animation
 * - Leak-free 3-second auto-looping cutout slider (hero_img1, hero_bg_1, hero_bg_2)
 *   paused automatically when off-screen or when browser tab is inactive
 * - Single-mounted responsive slider (no duplicate hidden DOM/GPU textures)
 */
export default function HeroSection({
  cutoutSlides = siteMedia.hero.cutoutSlides,
  cutoutBgLayer = siteMedia.hero.cutoutBgLayer,
  featuredCardFrame = siteMedia.hero.featuredCardFrame,
  studentAvatars = siteMedia.hero.studentAvatars,
  featureBadges = HERO_ARCH_BADGES,
}) {
  const heroRef = useRef(null);
  const prefixRef = useRef(null);
  const copyGroupRef = useRef(null);
  const prevPrefixRef = useRef(SLIDE_HEADLINES[0].prefix);
  const prevSlideCopyRef = useRef(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [sliderResetTick, setSliderResetTick] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : document.visibilityState === 'visible'
  );
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(min-width: 1024px)').matches;
  });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Track responsive breakpoint & reduced motion preference with proper cleanup
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const onDesktopChange = (event) => setIsDesktop(event.matches);
    const onMotionChange = (event) => setPrefersReducedMotion(event.matches);

    desktopQuery.addEventListener('change', onDesktopChange);
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      desktopQuery.removeEventListener('change', onDesktopChange);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  // Pause autoplay when browser tab is hidden to prevent background timer drift
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;

    const handleVisibilityChange = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Pause autoplay when hero section is scrolled out of the viewport
  useEffect(() => {
    const node = heroRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Pre-decode upcoming slide images off the critical paint path to prevent transition flicker
  useEffect(() => {
    if (!cutoutSlides || cutoutSlides.length <= 1) return undefined;

    let cancelled = false;
    const preloaded = [];

    cutoutSlides.slice(1).forEach((slide) => {
      if (!slide?.src) return;
      const img = new Image();
      img.src = slide.src;
      preloaded.push(img);
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {
          // Ignore decode interruptions on unmount or network cancel
        });
      }
    });

    return () => {
      cancelled = true;
      if (cancelled) {
        preloaded.length = 0;
      }
    };
  }, [cutoutSlides]);

  // Single leak-free 3-second infinite autoplay loop
  useEffect(() => {
    const slideCount = cutoutSlides?.length || 0;
    if (slideCount <= 1 || !isInView || !isTabVisible) return undefined;

    const timerId = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slideCount);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timerId);
  }, [cutoutSlides?.length, isInView, isTabVisible, sliderResetTick]);

  const handleSelectSlide = useCallback((index) => {
    setActiveSlide(index);
    setSliderResetTick((prev) => prev + 1);
  }, []);

  const currentHeadline = SLIDE_HEADLINES[activeSlide] || SLIDE_HEADLINES[0];
  const headlinePrefix = currentHeadline.prefix;

  // Slide prefix in from the bottom ONLY when it actually changes ("Study in" <-> "Work in").
  // When moving from index 1 (SSW) -> index 2 (Gijinkoku), "Work in" remains completely static.
  useEffect(() => {
    if (prevPrefixRef.current === headlinePrefix) return;
    prevPrefixRef.current = headlinePrefix;

    if (prefersReducedMotion || !prefixRef.current) return;

    const tween = gsap.fromTo(
      prefixRef.current,
      { yPercent: 100, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.48,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }
    );

    return () => tween.kill();
  }, [headlinePrefix, prefersReducedMotion]);

  // Smoothly animate the left-column hero title & paragraph whenever the active slide changes
  useEffect(() => {
    if (prevSlideCopyRef.current === activeSlide) return;
    prevSlideCopyRef.current = activeSlide;

    if (prefersReducedMotion || !copyGroupRef.current) return;

    const children = copyGroupRef.current.children;
    const tween = gsap.fromTo(
      children,
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }
    );

    return () => tween.kill();
  }, [activeSlide, prefersReducedMotion]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-headline-part', {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.hero-card-shell', {
          y: 32,
          opacity: 0,
          duration: 0.85,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.hero-bg-layer', {
          scale: 0.92,
          opacity: 0,
          duration: 0.9,
          delay: 0.18,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.hero-cutout-reveal', {
          y: 44,
          opacity: 0,
          duration: 0.95,
          delay: 0.22,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.hero-inner-item', {
          y: 20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          delay: 0.28,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      aria-label="Global Study Network Hero"
      className="flex w-full flex-col bg-brand-surface px-3 pt-2 pb-3 sm:px-5 sm:pt-2.5 sm:pb-4 lg:min-h-[clamp(500px,calc(100svh-120px),740px)] lg:px-6 lg:pt-2.5 lg:pb-4"
    >
      {/* Subtle outer margin wrapper fitting cleanly above the fold on laptops & large displays */}
      <div className="mx-1 flex flex-1 flex-col sm:mx-2">
        {/* Top Editorial Split Headline Band (Fluid scale, fixed vertical height so #C7D936 panel never shifts) */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1680px] shrink-0 flex-col items-center justify-between gap-1.5 px-2 text-center sm:px-5 lg:h-[72px] lg:flex-row lg:items-end lg:gap-4 lg:px-8 lg:pb-3.5 lg:text-left xl:h-[82px]">
          {/* Left Headline Pair */}
          <div className="hero-headline-part flex flex-wrap items-baseline justify-center gap-x-2.5 lg:justify-start">
            <span className="text-[clamp(1.2rem,1.8vw,2rem)] font-bold italic tracking-tight text-brand-ink">
              Own your
            </span>
            <span className="text-[clamp(2.35rem,3.9vw,4.25rem)] font-black uppercase leading-none tracking-tighter text-brand-ink">
              FUTURE
            </span>
          </div>

          {/* Center spacer reserved for the overflowing cutout subject on desktop */}
          <div
            aria-hidden="true"
            className="hidden shrink-0 lg:block lg:w-44 xl:w-64 2xl:w-80"
          />

          {/* Right Headline Pair (Fixed box height & fluid width — zero vertical/horizontal shift across slides) */}
          <div className="hero-headline-part flex h-[46px] items-end justify-center gap-x-2 sm:h-[58px] lg:h-[62px] lg:justify-end lg:pl-2 xl:h-[72px]">
            <span className="inline-flex w-[8.2ch] shrink-0 justify-end overflow-hidden px-1 py-0.5 text-[clamp(1.2rem,1.8vw,2rem)]">
              <span
                ref={prefixRef}
                className="inline-block whitespace-nowrap font-bold italic leading-none tracking-tight text-brand-ink"
              >
                {headlinePrefix}
              </span>
            </span>
            <span
              className={`inline-flex h-[46px] w-[158px] shrink-0 items-end justify-start whitespace-nowrap text-left font-black uppercase leading-none tracking-tighter text-brand-ink sm:h-[58px] sm:w-[200px] lg:h-[62px] lg:w-[210px] xl:h-[72px] xl:w-[255px] ${currentHeadline.sizeClass} ${currentHeadline.textOffsetClass || ''}`}
            >
              {prefersReducedMotion ? (
                currentHeadline.staticText
              ) : (
                <TypeAnimation
                  key={currentHeadline.key}
                  sequence={currentHeadline.sequence}
                  wrapper="span"
                  speed={currentHeadline.speed}
                  deletionSpeed={currentHeadline.deletionSpeed}
                  repeat={currentHeadline.repeat}
                  cursor={true}
                />
              )}
            </span>
          </div>

          {/* Left-side subtle lime brushstroke swoop (keeps center open for hero_bg_layer2.png) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 left-8 hidden h-2.5 w-[27%] -rotate-1 rounded-full bg-brand-panel/50 lg:block xl:w-[29%]"
          />

          {/* Right-side subtle lime brushstroke swoop (keeps center open for hero_bg_layer2.png) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-8 bottom-1 hidden h-2.5 w-[27%] rotate-1 rounded-full bg-brand-panel/50 lg:block xl:w-[29%]"
          />
        </div>

        {/* Main #C7D936 Panel — Fits 100% above the fold without bottom clipping across desktop & large screens */}
        <div className="hero-card-shell relative mt-3 flex w-full flex-1 flex-col lg:mt-2.5">
          {/* Clipped Decorative #C7D936 Panel Backdrop (z-0 base — radial glow avoids heavy Safari blur-3xl pass) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[2rem] bg-brand-panel sm:rounded-[2.5rem]"
          >
            <div className="absolute -top-16 left-1/2 h-[135%] w-72 -translate-x-1/2 rotate-12 rounded-full bg-white/15" />
            <div className="absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.28)_0%,transparent_70%)]" />
          </div>

          {/* 3-Column Panel Content Grid */}
          <div className="relative z-40 mx-auto grid w-full max-w-[1680px] flex-1 items-stretch gap-5 px-5 pt-6 pb-0 sm:px-8 sm:pt-7 lg:grid-cols-12 lg:gap-5 lg:px-10 lg:py-5 xl:px-12 xl:py-6">
            {/* LEFT COLUMN: Messaging, Pill CTA & 5-Star Social Proof Card */}
            <div className="order-1 relative z-40 flex flex-col justify-between gap-5 text-brand-ink lg:col-span-4 lg:gap-4">
              <div className="hero-inner-item">
                <p className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/62 px-3.5 py-1 text-xs font-bold tracking-wide text-brand-ink shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_4px_12px_rgba(20,24,31,0.08)]">
                  <ShieldCheck className="h-3.5 w-3.5 text-brand-ink" />
                  Trusted Japan Visa &amp; COE Experts
                </p>

                {/* Dynamic Hero Title & Paragraph with smooth responsive sizing */}
                <div ref={copyGroupRef} className="mt-3.5">
                  <h1 className="min-h-[60px] text-2xl font-extrabold leading-[1.12] tracking-tight text-brand-ink sm:min-h-[72px] sm:text-3xl xl:text-[2.2rem]">
                    {currentHeadline.panelTitle}
                  </h1>

                  <p className="mt-2.5 min-h-[64px] max-w-xs text-xs font-medium leading-[1.58] text-brand-ink/80 sm:text-sm">
                    {currentHeadline.panelDescription}
                  </p>
                </div>

                {/* White Pill CTA with High-Contrast Dark Circular Arrow Button (disabled for demo preview) */}
                <div className="mt-4 lg:mt-5">
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="inline-flex cursor-not-allowed items-center gap-3 rounded-full bg-brand-white py-1.5 pl-6 pr-1.5 text-sm font-semibold text-brand-ink opacity-80 shadow-md shadow-brand-ink/10"
                  >
                    <span>Book Counseling</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-ink text-brand-panel">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>
                </div>
              </div>

              {/* Bottom-Left Frosted 5-Star Student Trust Card */}
              <div className="hero-inner-item w-full max-w-[264px] rounded-2xl border border-white/60 bg-white/52 p-3.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),0_6px_16px_rgba(20,24,31,0.06)] xl:p-4">
                <div className="flex items-center -space-x-2.5">
                  {studentAvatars.map((avatar, index) => (
                    <div
                      key={avatar.initials || index}
                      className={`flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border-2 border-brand-panel text-xs font-bold shadow-sm xl:h-10 xl:w-10 ${avatar.bg}`}
                    >
                      {avatar.src ? (
                        <img
                          src={avatar.src}
                          alt={`Global Study Network student ${index + 1}`}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span>{avatar.initials}</span>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-2.5 flex items-center gap-2 text-xs text-brand-ink">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-ink text-brand-panel">
                    <Star className="h-3.5 w-3.5 fill-current" />
                  </span>
                  <p className="leading-snug">
                    <strong className="font-bold">Rated 5 Stars</strong> by Nepali
                    Students in Japan
                  </p>
                </div>
              </div>
            </div>

            {/* CENTER SPACER COLUMN (Mobile/tablet mounts slider here; desktop mounts directly on hero-card-shell) */}
            <div className="order-3 relative flex items-end justify-center lg:order-2 lg:col-span-4">
              {!isDesktop && (
                <div className="hero-cutout-reveal relative flex h-[340px] w-full items-end justify-center sm:h-[430px] md:h-[460px]">
                  {cutoutBgLayer?.src && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-[105%] items-end justify-center overflow-hidden">
                      <img
                        src={cutoutBgLayer.src}
                        alt=""
                        aria-hidden="true"
                        width={900}
                        height={1600}
                        decoding="async"
                        className="hero-bg-layer h-full w-auto max-w-none object-contain object-bottom opacity-95 select-none"
                      />
                    </div>
                  )}
                  <div className="relative z-30 h-full w-full overflow-hidden">
                    <HeroCutoutSlider
                      slides={cutoutSlides}
                      activeIndex={activeSlide}
                      prefersReducedMotion={prefersReducedMotion}
                      imageClassName="h-full w-auto max-w-full object-contain object-bottom"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: Viewport-scaled ∩-Arch Floating Badges + Featured Program Card */}
            <div className="order-2 relative z-40 flex flex-col items-center justify-end lg:order-3 lg:col-span-4 lg:items-end">
              <div className="flex w-full max-w-[260px] flex-col items-center sm:max-w-[285px] lg:max-w-[min(272px,33svh)] xl:max-w-[min(296px,36svh)]">
                {/* Curved ∩-arch floating badges hugging the top of the Featured Program card */}
                <HeroArchBadges
                  badges={featureBadges}
                  prefersReducedMotion={prefersReducedMotion}
                />

                {/* Bottom-Right Torii-Gate Framed Featured Program Slider */}
                <HeroFeaturedToriiCard
                  frame={featuredCardFrame}
                  prefersReducedMotion={prefersReducedMotion}
                />
              </div>
            </div>
          </div>

          {/* DESKTOP OVERFLOWING BG BRUSHSTROKE LAYER (z-10) */}
          {isDesktop && cutoutBgLayer?.src && (
            <div
              aria-hidden="true"
              className="hero-bg-layer pointer-events-none absolute bottom-0 left-1/2 z-10 flex h-[calc(100%+4.5rem)] w-[min(560px,46vw)] -translate-x-1/2 items-end justify-center overflow-hidden select-none xl:h-[calc(100%+5.5rem)] xl:w-[min(660px,44vw)] 2xl:w-[700px]"
            >
              <img
                src={cutoutBgLayer.src}
                alt={cutoutBgLayer.alt}
                width={900}
                height={1600}
                decoding="async"
                className="h-full w-auto max-w-none object-contain object-bottom opacity-95"
              />
            </div>
          )}

          {/* DESKTOP OVERFLOWING AUTO-SLIDER CUTOUT CONTAINER (z-30): Strictly IN FRONT of hero_bg_layer2, overflows top only, flush at bottom-0 */}
          {isDesktop && (
            <div className="hero-cutout-reveal pointer-events-none absolute bottom-0 left-1/2 z-30 flex h-[calc(100%+5.75rem)] w-[min(460px,38vw)] -translate-x-1/2 items-end justify-center overflow-hidden xl:h-[calc(100%+7rem)] xl:w-[min(560px,38vw)] 2xl:w-[600px]">
              <HeroCutoutSlider
                slides={cutoutSlides}
                activeIndex={activeSlide}
                prefersReducedMotion={prefersReducedMotion}
              />
            </div>
          )}

          {/* Subtle Clickable Slide Indicators (bottom-center, resets 5s timer on click) */}
          {cutoutSlides?.length > 1 && (
            <div
              role="tablist"
              aria-label="Choose hero pathway slide"
              className="absolute bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-brand-ink/10 bg-white/88 px-3 py-1.5 shadow-sm"
            >
              {cutoutSlides.map((slide, index) => {
                const isActive = index === activeSlide;
                return (
                  <button
                    key={slide.id || index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={slide.label || `Slide ${index + 1}`}
                    onClick={() => handleSelectSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-6 bg-brand-ink'
                        : 'w-2 bg-brand-ink/30 hover:bg-brand-ink/55'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
