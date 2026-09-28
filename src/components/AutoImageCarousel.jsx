import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Layers, Sparkles } from 'lucide-react';

/**
 * AutoImageCarousel - Automated Image Carousel
 * Switches images every 3 seconds if multiple images are provided.
 */
export default function AutoImageCarousel({
  images = [],
  alt = 'Showcase Image',
  interval = 3000,
  fit = 'contain', // 'contain' | 'cover'
  className = '',
  imageClassName = '',
  aspectRatio = '',
  showIndicators = true,
  showArrows = true,
  showBadge = true,
  pauseOnHover = false,
}) {
  // Normalize images array
  const imageList = Array.isArray(images)
    ? images.filter((img) => typeof img === 'string' && img.trim().length > 0)
    : (typeof images === 'string' && images.trim().length > 0 ? [images] : []);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  // Keep index within bounds if imageList changes
  useEffect(() => {
    if (currentIndex >= imageList.length) {
      setCurrentIndex(0);
    }
  }, [imageList.length, currentIndex]);

  // Automated 3-second timer
  useEffect(() => {
    if (imageList.length <= 1) return;
    if (isPaused && pauseOnHover) return;

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % imageList.length);
    }, interval);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [imageList.length, interval, isPaused, pauseOnHover]);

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
      <div className={`relative w-full overflow-hidden ${aspectRatio} ${className}`}>
        <img
          src={imageList[0]}
          alt={alt}
          className={`w-full h-full object-${fit} block transition-transform duration-300 ${imageClassName}`}
          loading="lazy"
        />
      </div>
    );
  }

  // Multiple images: Automated 3s Carousel with smooth crossfade
  return (
    <div
      className={`group/carousel relative w-full overflow-hidden select-none ${aspectRatio} ${className}`}
      onMouseEnter={() => pauseOnHover && setIsPaused(true)}
      onMouseLeave={() => pauseOnHover && setIsPaused(false)}
    >
      {/* Slide Image Container */}
      <div className="relative w-full h-full overflow-hidden flex items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={currentIndex}
            src={imageList[currentIndex]}
            alt={`${alt} (${currentIndex + 1}/${imageList.length})`}
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.01 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
            className={`w-full h-full object-${fit} block ${imageClassName}`}
            loading="lazy"
          />
        </AnimatePresence>
      </div>

      {/* Multi-Image Badge Pill (Top Right) */}
      {showBadge && (
        <div className="absolute top-2.5 right-2.5 z-20 pointer-events-none">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold text-white shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span>
              {currentIndex + 1}/{imageList.length}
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

      {/* Bottom Indicator Dots / Progress Bars */}
      {showIndicators && (
        <div className="absolute bottom-2.5 inset-x-0 z-20 flex items-center justify-center gap-1.5 pointer-events-auto">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10 shadow-xs">
            {imageList.map((_, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => goToSlide(idx, e)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-5 bg-blue-500 shadow-sm shadow-blue-500/50'
                      : 'w-1.5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
