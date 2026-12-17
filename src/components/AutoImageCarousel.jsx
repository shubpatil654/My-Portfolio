import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Layers } from 'lucide-react';

/**
 * AutoImageCarousel - Automated Image Carousel
 * Smooth, layout-stable crossfade carousel with image preloading.
 */
export default function AutoImageCarousel({
  images = [],
  alt = 'Showcase Image',
  interval = 4000,
  fit = 'contain', // 'contain' | 'cover'
  className = '',
  imageClassName = '',
  aspectRatio = '',
  showIndicators = true,
  showArrows = true,
  showBadge = true,
  pauseOnHover = true,
}) {
  // Normalize images array
  const imageList = Array.isArray(images)
    ? images.filter((img) => typeof img === 'string' && img.trim().length > 0)
    : (typeof images === 'string' && images.trim().length > 0 ? [images] : []);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const safeIndex = currentIndex < imageList.length ? currentIndex : 0;
  const nextSrc = imageList.length > 1 ? imageList[(safeIndex + 1) % imageList.length] : null;
  const fitClass = fit === 'cover' ? 'object-cover' : 'object-contain';
  const hasExplicitPosition = /\b(absolute|fixed|sticky)\b/.test(className);
  const positionClass = hasExplicitPosition ? '' : 'relative';

  // Keep index within bounds if imageList changes
  useEffect(() => {
    if (currentIndex >= imageList.length && imageList.length > 0) {
      setCurrentIndex(0);
    }
  }, [imageList.length, currentIndex]);

  // Preload the next image so transitions never flash blank
  useEffect(() => {
    if (!nextSrc) return;
    const img = new window.Image();
    img.src = nextSrc;
  }, [nextSrc]);

  // Smooth automated timer (resets cleanly on manual navigation)
  useEffect(() => {
    if (imageList.length <= 1) return;
    if (isPaused && pauseOnHover) return;

    const timer = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % imageList.length);
    }, interval);

    return () => clearTimeout(timer);
  }, [safeIndex, imageList.length, interval, isPaused, pauseOnHover]);

  const goToNext = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setCurrentIndex((prev) => (prev + 1) % imageList.length);
  };

  const goToPrev = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setCurrentIndex((prev) => (prev - 1 + imageList.length) % imageList.length);
  };

  const goToSlide = (idx, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setCurrentIndex(idx);
  };

  // If no images provided
  if (imageList.length === 0) {
    return (
      <div className={`w-full aspect-[4/3] bg-slate-900/60 flex items-center justify-center text-slate-500 rounded-xl ${className}`}>
        <Layers className="w-8 h-8 opacity-40" />
      </div>
    );
  }

  // If only 1 image provided, render single static image without carousel overhead
  if (imageList.length === 1) {
    return (
      <div className={`${positionClass} w-full h-full overflow-hidden ${aspectRatio} ${className}`}>
        <img
          src={imageList[0]}
          alt={alt}
          className={`w-full h-full ${fitClass} block transition-transform duration-500 ${imageClassName}`}
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  // Multiple images: Zero-flicker overlapping crossfade inside a locked frame
  return (
    <div
      className={`group/carousel ${positionClass} w-full h-full overflow-hidden select-none bg-slate-900/5 ${aspectRatio} ${className}`}
      onMouseEnter={() => pauseOnHover && setIsPaused(true)}
      onMouseLeave={() => pauseOnHover && setIsPaused(false)}
    >
      {/* Locked Slide Image Container - absolute layers prevent any height jump or flicker */}
      <div className="relative w-full h-full overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.img
            key={`${safeIndex}-${imageList[safeIndex]}`}
            src={imageList[safeIndex]}
            alt={`${alt} (${safeIndex + 1}/${imageList.length})`}
            initial={{ opacity: 0, scale: 1.035, zIndex: 1 }}
            animate={{ opacity: 1, scale: 1, zIndex: 1 }}
            exit={{
              opacity: fit === 'cover' ? 1 : 0,
              scale: 1,
              zIndex: 0,
            }}
            transition={{
              opacity: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 1.15, ease: [0.22, 1, 0.36, 1] },
            }}
            className={`absolute inset-0 w-full h-full ${fitClass} block will-change-[opacity,transform] ${imageClassName}`}
            loading="eager"
            decoding="async"
          />
        </AnimatePresence>
      </div>

      {/* Multi-Image Badge Pill (Top Right) */}
      {showBadge && (
        <div className="absolute top-2.5 right-2.5 z-20 pointer-events-none">
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[10px] font-mono font-semibold text-white/95 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            <span>
              {safeIndex + 1}/{imageList.length}
            </span>
          </div>
        </div>
      )}

      {/* Manual Arrow Controls (Appear on hover) */}
      {showArrows && (
        <>
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Previous slide"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-all duration-200 transform -translate-x-1 group-hover/carousel:translate-x-0 shadow-md hover:scale-105"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
          </button>

          <button
            type="button"
            onClick={goToNext}
            aria-label="Next slide"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-all duration-200 transform translate-x-1 group-hover/carousel:translate-x-0 shadow-md hover:scale-105"
          >
            <ChevronRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </>
      )}

      {/* Bottom Indicator Dots (<= 7 slides) or Sleek Progress Bar (> 7 slides) */}
      {showIndicators && (
        <div className="absolute bottom-2.5 inset-x-0 z-20 flex items-center justify-center pointer-events-auto">
          {imageList.length <= 7 ? (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10 shadow-xs">
              {imageList.map((_, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => goToSlide(idx, e)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-5 bg-blue-500 shadow-sm shadow-blue-500/50'
                        : 'w-1.5 bg-white/45 hover:bg-white/75'
                    }`}
                  />
                );
              })}
            </div>
          ) : (
            <div className="px-2.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/10 shadow-xs">
              <div className="w-24 sm:w-28 h-1 rounded-full bg-white/25 overflow-hidden">
                <div
                  className="h-full rounded-full bg-blue-400 transition-all duration-500 ease-out"
                  style={{ width: `${((safeIndex + 1) / imageList.length) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
