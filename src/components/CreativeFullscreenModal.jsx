import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  ExternalLink,
  Layers,
  Sparkles,
  Maximize2,
  Minimize2,
  Info,
  Tag,
  Film,
  Image as ImageIcon,
  ArrowRight,
  ArrowLeft,
  Share2,
  Check,
} from 'lucide-react';

export default function CreativeFullscreenModal({
  item,
  allItems = [],
  onClose,
  onSelectItem,
}) {
  if (!item) return null;

  // Compile all media slides present in this container (images + multiple videos)
  const rawImages = Array.isArray(item.images) && item.images.length > 0
    ? item.images
    : (item.imageUrl ? [item.imageUrl] : []);

  // Filter valid string image paths
  const images = rawImages.filter((img) => typeof img === 'string' && img.trim().length > 0);

  // Compile all videos present in container
  const rawVideos = Array.isArray(item.videos) && item.videos.length > 0
    ? item.videos
    : (item.videoUrl ? [item.videoUrl] : []);
  const videos = rawVideos.filter((v) => typeof v === 'string' && v.trim().length > 0);

  const slides = [
    ...images.map((imgUrl, index) => ({
      type: 'image',
      url: imgUrl,
      id: `img-${index}`,
      index: index + 1,
    })),
    ...videos.map((vidUrl, index) => ({
      type: 'video',
      url: vidUrl,
      id: `vid-${index}`,
      index: images.length + index + 1,
    })),
  ];

  const totalSlides = slides.length > 0 ? slides.length : 1;

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showInfoPanel, setShowInfoPanel] = useState(true);
  const [isCopied, setIsCopied] = useState(false);
  const timerRef = useRef(null);

  // Reset slide index when active item changes
  useEffect(() => {
    setCurrentSlideIndex(0);
    setIsPlaying(true);
  }, [item?.id]);

  // Automated 3-second carousel timer
  useEffect(() => {
    if (!isPlaying || totalSlides <= 1) return;

    timerRef.current = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % totalSlides);
    }, 3000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, totalSlides, currentSlideIndex]);

  // Find index of current container in allItems list for project-to-project navigation
  const currentItemIndex = allItems.findIndex((i) => i.id === item.id);
  const hasPrevProject = currentItemIndex > 0;
  const hasNextProject = currentItemIndex < allItems.length - 1;

  const goToPrevProject = useCallback(() => {
    if (hasPrevProject && onSelectItem) {
      onSelectItem(allItems[currentItemIndex - 1]);
    }
  }, [hasPrevProject, currentItemIndex, allItems, onSelectItem]);

  const goToNextProject = useCallback(() => {
    if (hasNextProject && onSelectItem) {
      onSelectItem(allItems[currentItemIndex + 1]);
    }
  }, [hasNextProject, currentItemIndex, allItems, onSelectItem]);

  const nextSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      } else if (e.key.toLowerCase() === 'i') {
        e.preventDefault();
        setShowInfoPanel((s) => !s);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, nextSlide, prevSlide]);

  // Lock body scroll
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  const handleCopyLink = () => {
    const url = window.location.href;
    navigator.clipboard?.writeText(url);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const activeSlide = slides[currentSlideIndex] || {
    type: 'image',
    url: item.imageUrl,
    index: 1,
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-50 bg-[#040711]/95 backdrop-blur-2xl text-white flex flex-col overflow-hidden select-none"
      >
        {/* =========================================================================
            TOP GLOBAL CONTROLS BAR
            ========================================================================= */}
        <header className="h-16 px-4 sm:px-6 border-b border-white/10 flex items-center justify-between shrink-0 bg-black/40 z-30">
          {/* Left: Project title & Category */}
          <div className="flex items-center gap-3 min-w-0">
            <span className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 text-[11px] font-bold uppercase tracking-wider shrink-0 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              {item.categoryLabel || item.category}
            </span>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold text-white truncate max-w-[200px] sm:max-w-md">
                {item.title}
              </h2>
            </div>
            {allItems.length > 0 && currentItemIndex !== -1 && (
              <span className="hidden md:inline-block text-xs font-mono text-slate-400 shrink-0">
                ({currentItemIndex + 1}/{allItems.length})
              </span>
            )}
          </div>

          {/* Center: Slide indicator & Carousel Autoplay Toggle */}
          <div className="hidden sm:flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-full border border-slate-800 text-xs font-mono">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="p-1 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
              title={isPlaying ? 'Pause Auto Carousel (Space)' : 'Play Auto Carousel (Space)'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 text-blue-400" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <span className="text-slate-400">
              Slide <strong className="text-white">{currentSlideIndex + 1}</strong> of{' '}
              <strong className="text-white">{totalSlides}</strong>
            </span>
            {isPlaying && totalSlides > 1 && (
              <span className="text-[10px] text-blue-400 font-sans font-semibold px-1.5 py-0.2 rounded bg-blue-500/10 border border-blue-500/20">
                3s Auto
              </span>
            )}
          </div>

          {/* Right: Actions & Close */}
          <div className="flex items-center gap-2">
            {/* Prev / Next Project Switchers */}
            <div className="hidden lg:flex items-center gap-1 mr-2 border-r border-white/10 pr-3">
              <button
                type="button"
                onClick={goToPrevProject}
                disabled={!hasPrevProject}
                className="px-2.5 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1 border border-slate-800 transition-colors"
                title="Previous Creative Exploration"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev Work</span>
              </button>
              <button
                type="button"
                onClick={goToNextProject}
                disabled={!hasNextProject}
                className="px-2.5 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1 border border-slate-800 transition-colors"
                title="Next Creative Exploration"
              >
                <span>Next Work</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Toggle Info Panel Button */}
            <button
              type="button"
              onClick={() => setShowInfoPanel((s) => !s)}
              className={`p-2 rounded-xl border transition-all text-xs font-semibold flex items-center gap-1.5 ${
                showInfoPanel
                  ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-white'
              }`}
              title="Toggle Details & Content Panel (Press I)"
            >
              <Info className="w-4 h-4" />
              <span className="hidden sm:inline">Details</span>
            </button>

            {/* Share / Copy Link */}
            <button
              type="button"
              onClick={handleCopyLink}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
              title="Copy link"
            >
              {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            </button>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-900 hover:bg-red-600/80 text-slate-300 hover:text-white border border-slate-800 hover:border-red-500/50 transition-all flex items-center gap-1"
              title="Close Fullscreen (Esc)"
            >
              <X className="w-5 h-5" />
              <span className="text-[10px] font-mono opacity-60 hidden sm:inline">ESC</span>
            </button>
          </div>
        </header>

        {/* =========================================================================
            MAIN STAGE + CONTENT PANEL BODY
            ========================================================================= */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
          {/* =====================================================================
              1. THE CAROUSEL MEDIA CANVAS (LEFT / FULL STAGE)
              ===================================================================== */}
          <div className="flex-1 relative flex flex-col justify-between overflow-hidden bg-black/60">
            {/* Main Active Media Viewport */}
            <div className="flex-1 relative flex items-center justify-center p-3 sm:p-6 md:p-8 overflow-hidden">
              <AnimatePresence mode="wait">
                {activeSlide.type === 'video' ? (
                  <motion.div
                    key={`video-${activeSlide.url}`}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="w-full h-full max-h-[80vh] flex items-center justify-center rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black"
                  >
                    <video
                      src={activeSlide.url}
                      controls
                      autoPlay
                      className="max-w-full max-h-full object-contain"
                    />
                  </motion.div>
                ) : (
                  <motion.img
                    key={`img-${activeSlide.url}-${currentSlideIndex}`}
                    src={activeSlide.url}
                    alt={`${item.title} - Slide ${currentSlideIndex + 1}`}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.01 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="max-w-full max-h-full object-contain rounded-xl shadow-2xl transition-all"
                  />
                )}
              </AnimatePresence>

              {/* Prev Slide Navigation Arrow */}
              {totalSlides > 1 && (
                <button
                  type="button"
                  onClick={prevSlide}
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-black/60 hover:bg-blue-600 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-200 shadow-xl hover:scale-110 active:scale-95 group"
                  aria-label="Previous Slide"
                  title="Previous Slide (Arrow Left)"
                >
                  <ChevronLeft className="w-6 h-6 stroke-[2.5] transform group-hover:-translate-x-0.5 transition-transform" />
                </button>
              )}

              {/* Next Slide Navigation Arrow */}
              {totalSlides > 1 && (
                <button
                  type="button"
                  onClick={nextSlide}
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-black/60 hover:bg-blue-600 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-200 shadow-xl hover:scale-110 active:scale-95 group"
                  aria-label="Next Slide"
                  title="Next Slide (Arrow Right)"
                >
                  <ChevronRight className="w-6 h-6 stroke-[2.5] transform group-hover:translate-x-0.5 transition-transform" />
                </button>
              )}
            </div>

            {/* Bottom Media Filmstrip / Thumbnails Bar */}
            <div className="p-3 sm:p-4 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col gap-2 shrink-0 z-20 border-t border-white/5">
              {/* Progress Indicator Dots / Timeline Bar */}
              {totalSlides > 1 && (
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  {slides.map((_, sIdx) => (
                    <button
                      key={sIdx}
                      type="button"
                      onClick={() => setCurrentSlideIndex(sIdx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        sIdx === currentSlideIndex
                          ? 'w-7 bg-blue-500 shadow-sm shadow-blue-500/60'
                          : 'w-2 bg-white/30 hover:bg-white/60'
                      }`}
                      title={`Go to slide ${sIdx + 1}`}
                    />
                  ))}
                </div>
              )}

              {/* Interactive Thumbnail Previews Strip */}
              {totalSlides > 1 && (
                <div className="flex items-center justify-center gap-2 overflow-x-auto py-1 px-2 scrollbar-none">
                  {slides.map((slide, sIdx) => {
                    const isActive = sIdx === currentSlideIndex;
                    return (
                      <button
                        key={slide.id || sIdx}
                        type="button"
                        onClick={() => setCurrentSlideIndex(sIdx)}
                        className={`relative rounded-lg overflow-hidden shrink-0 transition-all duration-200 aspect-[4/3] w-14 sm:w-18 md:w-20 ${
                          isActive
                            ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-black scale-105 shadow-md shadow-blue-500/30'
                            : 'opacity-50 hover:opacity-100 border border-white/10 hover:scale-100'
                        }`}
                      >
                        {slide.type === 'video' ? (
                          <div className="w-full h-full bg-slate-900 flex flex-col items-center justify-center text-purple-400">
                            <Film className="w-4 h-4 mb-0.5" />
                            <span className="text-[8px] font-bold uppercase font-mono">Video</span>
                          </div>
                        ) : (
                          <img
                            src={slide.url}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        )}
                        <span className="absolute bottom-0.5 right-1 text-[9px] font-mono font-bold text-white bg-black/70 px-1 rounded">
                          {sIdx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* =====================================================================
              2. THE CONTAINER CONTENT PANEL (RIGHT SIDEBAR / DRAWER)
              "show what all content is present in the container"
              ===================================================================== */}
          <AnimatePresence>
            {showInfoPanel && (
              <motion.aside
                initial={{ opacity: 0, x: 50, width: 0 }}
                animate={{ opacity: 1, x: 0, width: 'auto' }}
                exit={{ opacity: 0, x: 50, width: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="w-full lg:w-[400px] xl:w-[440px] bg-[#0A0F1D] border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between overflow-y-auto shrink-0 z-30"
              >
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Category Pill & Format Metadata */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      {item.categoryLabel || item.category}
                    </span>

                    <span className="text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">
                      {item.aspectRatio ? item.aspectRatio.replace('aspect-', '') : '4:3 Ratio'}
                    </span>
                  </div>

                  {/* Title & Exploration Narrative */}
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                      {item.description || 'Multidisciplinary creative exploration showcasing visual hierarchy, composition, and communicative aesthetics.'}
                    </p>
                  </div>

                  {/* Container Tags */}
                  {item.tags && item.tags.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-white/10">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <Tag className="w-3.5 h-3.5 text-blue-400" />
                        <span>Exploration Tags</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-3 py-1 rounded-lg bg-slate-900/90 text-slate-200 border border-slate-800 text-xs font-medium hover:border-blue-500/40 transition-colors"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* All Content Present in Container Summary Card */}
                  <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-blue-400" />
                        <span>Container Media Assets</span>
                      </span>
                      <span className="text-xs font-mono font-bold text-blue-400">
                        {totalSlides} {totalSlides === 1 ? 'Asset' : 'Assets'}
                      </span>
                    </div>

                    <div className="space-y-2 text-xs text-slate-400">
                      <div className="flex items-center justify-between py-1 border-b border-white/5">
                        <span className="flex items-center gap-1.5">
                          <ImageIcon className="w-3.5 h-3.5 text-slate-400" />
                          <span>Images Attached</span>
                        </span>
                        <span className="font-mono text-white font-semibold">
                          {images.length}
                        </span>
                      </div>

                      {videos.length > 0 && (
                        <div className="flex items-center justify-between py-1 border-b border-white/5">
                          <span className="flex items-center gap-1.5 text-purple-400">
                            <Film className="w-3.5 h-3.5" />
                            <span>Videos Attached</span>
                          </span>
                          <span className="font-mono text-emerald-400 font-semibold">
                            {videos.length} {videos.length === 1 ? 'Video' : 'Videos'}
                          </span>
                        </div>
                      )}

                      <div className="flex items-center justify-between py-1">
                        <span>Current Slide In View</span>
                        <span className="font-mono text-blue-400 font-semibold">
                          #{currentSlideIndex + 1} ({activeSlide.type})
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Link if liveUrl present */}
                  {item.liveUrl && (
                    <div className="pt-2">
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.02]"
                      >
                        <span>Visit Live Creative Showcase</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  )}
                </div>

                {/* Footer Next / Prev Project Navigation inside sidebar */}
                <div className="p-6 border-t border-white/10 bg-black/30 space-y-3">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Browse Other Explorations
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={goToPrevProject}
                      disabled={!hasPrevProject}
                      className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none text-left border border-slate-800 transition-colors flex flex-col justify-between"
                    >
                      <span className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
                        <ArrowLeft className="w-3 h-3" /> PREV
                      </span>
                      <span className="text-xs font-bold text-white truncate mt-1">
                        {hasPrevProject ? allItems[currentItemIndex - 1]?.title : 'None'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={goToNextProject}
                      disabled={!hasNextProject}
                      className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none text-right border border-slate-800 transition-colors flex flex-col justify-between items-end"
                    >
                      <span className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
                        NEXT <ArrowRight className="w-3 h-3" />
                      </span>
                      <span className="text-xs font-bold text-white truncate mt-1">
                        {hasNextProject ? allItems[currentItemIndex + 1]?.title : 'None'}
                      </span>
                    </button>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
