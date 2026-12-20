import { memo } from 'react';
import { ImagePlus } from 'lucide-react';

/**
 * Production-optimized overflowing cutout slider.
 *
 * Why custom stacked GPU layers instead of DOM-cloning carousels:
 * - Zero cloned DOM nodes -> no duplicated high-res image textures in GPU memory.
 * - Pure compositor animations (`transform` + `opacity`) -> 60fps with zero layout thrashing.
 * - Supports overflowing top edge while staying strictly flush at `bottom-0`.
 */
const HeroCutoutSlider = memo(function HeroCutoutSlider({
  slides = [],
  activeIndex = 0,
  prefersReducedMotion = false,
  className = '',
  imageClassName = 'h-full w-auto max-w-none object-contain object-bottom',
}) {
  if (!slides.length) {
    return (
      <div className="pointer-events-auto flex h-full w-[86%] max-w-[360px] flex-col items-center justify-center rounded-t-[10rem] border-2 border-dashed border-brand-ink/35 bg-white/40 px-6 pb-8 pt-12 text-center backdrop-blur-[2px]">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-ink text-brand-panel shadow-sm">
          <ImagePlus className="h-7 w-7" />
        </span>
        <p className="mt-4 text-sm font-bold text-brand-ink">Hero Cutout Image Area</p>
      </div>
    );
  }

  return (
    <div
      className={`relative h-full w-full ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Global Study Network student pathways"
    >
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;
        const motionClasses = prefersReducedMotion
          ? isActive
            ? 'opacity-100'
            : 'opacity-0'
          : isActive
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-5 scale-[0.97]';

        return (
          <div
            key={slide.id || slide.src}
            aria-hidden={!isActive}
            className={`absolute inset-0 flex items-end justify-center transition-[opacity,transform] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] [backface-visibility:hidden] ${
              isActive ? 'z-20 will-change-[opacity,transform]' : 'z-10'
            } ${motionClasses}`}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              width={960}
              height={1280}
              decoding="async"
              fetchPriority={index === 0 ? 'high' : 'low'}
              draggable={false}
              className={`${imageClassName} ${
                isActive ? 'drop-shadow-[0_12px_16px_rgba(20,24,31,0.16)]' : ''
              }`}
            />
          </div>
        );
      })}
    </div>
  );
});

export default HeroCutoutSlider;
