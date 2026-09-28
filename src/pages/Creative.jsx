import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useProjects } from '../context/ProjectsContext';
import { creativeCategories } from '../data/creativeWork';
import { Sparkles, Palette, Image as ImageIcon, Video, Compass, ArrowUpRight, Play, Maximize2, Layers, Eye } from 'lucide-react';
import AutoImageCarousel from '../components/AutoImageCarousel';
import CreativeFullscreenModal from '../components/CreativeFullscreenModal';

export default function Creative() {
  const { creativeWorks } = useProjects();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedWork, setSelectedWork] = useState(null);

  const filteredItems = activeCategory === 'all'
    ? creativeWorks
    : creativeWorks.filter((item) => item.category === activeCategory);

  return (
    <main className="pt-32 pb-24 min-h-screen bg-white text-left">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue-light border border-[#D9E6FF] text-brand-blue text-xs font-bold tracking-tag uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue"></span>
            MULTIDISCIPLINARY EXPLORATIONS
          </div>
          <h1 className="hero-title font-extrabold text-brand-text mb-4 tracking-tight">
            Creative <span className="text-brand-blue">Playground.</span>
          </h1>
          <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
            Venturing beyond product interfaces into identity design, kinetic typography, architectural photography, and visual communication. Click any piece to inspect full-screen.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2.5 mb-12 pb-6 border-b border-brand-border/60">
          {creativeCategories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isSelected
                    ? 'bg-brand-blue text-white shadow-sm shadow-brand-blue/30'
                    : 'bg-brand-surface text-brand-muted hover:text-brand-text hover:bg-slate-100 border border-brand-border/70'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => {
            const itemImages = Array.isArray(item.images) && item.images.length > 0
              ? item.images
              : (item.imageUrl ? [item.imageUrl] : []);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                onClick={() => setSelectedWork(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedWork(item);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View ${item.title} full-screen carousel`}
                className="group rounded-2xl overflow-hidden bg-white border border-brand-border/80 shadow-card hover:shadow-card-hover hover:border-brand-blue/40 transition-all duration-300 flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-blue"
              >
                {/* Visual Card Canvas */}
                <div
                  className={`w-full ${item.aspectRatio || 'aspect-[4/3]'} relative overflow-hidden bg-gradient-to-br ${
                    item.gradient || 'from-blue-600/20 via-indigo-500/10 to-transparent'
                  } flex flex-col justify-between`}
                >
                  {itemImages.length > 0 ? (
                    <AutoImageCarousel
                      images={itemImages}
                      alt={item.title}
                      interval={3000}
                      fit="cover"
                      className="absolute inset-0 w-full h-full"
                      imageClassName="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : item.videoUrl ? (
                    <video
                      src={item.videoUrl}
                      controls
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : null}

                  {/* Overlay Header */}
                  <div className="relative z-10 p-4 flex items-center justify-between pointer-events-none">
                    <span className="px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-md text-[11px] font-bold text-brand-text tracking-wide uppercase shadow-xs">
                      {item.categoryLabel || item.category}
                    </span>
                    {itemImages.length > 1 && (
                      <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-mono font-bold text-white flex items-center gap-1 border border-white/20">
                        <Layers className="w-3 h-3 text-blue-400" />
                        <span>{itemImages.length} Slides</span>
                      </span>
                    )}
                  </div>

                  {!item.imageUrl && !item.videoUrl && (
                    <div className="self-center transform group-hover:scale-105 transition-transform duration-500 my-auto">
                      <div className="w-16 h-16 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center text-brand-blue shadow-md">
                        <Sparkles className="w-8 h-8" />
                      </div>
                    </div>
                  )}

                  {/* Hover Fullscreen Prompt Overlay */}
                  <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20 pointer-events-none">
                    <div className="px-4 py-2 rounded-full bg-black/80 backdrop-blur-md border border-white/25 text-white text-xs font-semibold flex items-center gap-2 shadow-2xl transform scale-95 group-hover:scale-100 transition-transform">
                      <Maximize2 className="w-3.5 h-3.5 text-blue-400" />
                      <span>Click to view Fullscreen</span>
                    </div>
                  </div>

                  {/* Overlay Tags */}
                  <div className="relative z-10 p-4 flex flex-wrap gap-1.5 pointer-events-none bg-gradient-to-t from-black/50 via-black/20 to-transparent">
                    {item.tags &&
                      item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] text-slate-800 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-full font-medium shadow-2xs"
                        >
                          {tag}
                        </span>
                      ))}
                  </div>
                </div>

                {/* Text Card */}
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-bold text-lg text-brand-text group-hover:text-brand-blue transition-colors mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-brand-muted leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Action Link Footer */}
                  <div className="mt-4 pt-3 border-t border-brand-border/60 flex items-center justify-between text-xs">
                    <span className="font-semibold text-brand-blue flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      <span>Explore Full Screen</span>
                      <Maximize2 className="w-3 h-3" />
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {itemImages.length > 0 ? `${itemImages.length} items` : '1 item'}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Full-screen Carousel Modal */}
      {selectedWork && (
        <CreativeFullscreenModal
          item={selectedWork}
          allItems={filteredItems}
          onClose={() => setSelectedWork(null)}
          onSelectItem={(newItem) => setSelectedWork(newItem)}
        />
      )}
    </main>
  );
}
