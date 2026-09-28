import React from 'react';
import { Link } from 'react-router-dom';
import { useProjects } from '../context/ProjectsContext';
import cardBranding from '../assets/creative/card-branding.png';
import cardGraphic from '../assets/creative/card-graphic.png';
import cardVideo from '../assets/creative/card-video.png';
import cardPhotography from '../assets/creative/card-photography.png';
import AutoImageCarousel from './AutoImageCarousel';

export default function CreativePlayground() {
  const { creativeWorks } = useProjects();

  const brandingWork = creativeWorks.find((c) => c.category === 'branding');
  const graphicsWork = creativeWorks.find((c) => c.category === 'graphics');
  const videoWork = creativeWorks.find((c) => c.category === 'motion');
  const photoWork = creativeWorks.find((c) => c.category === 'photography');

  const brandingImages = (brandingWork?.images && brandingWork.images.length > 0)
    ? brandingWork.images
    : [brandingWork?.imageUrl || cardBranding];

  const graphicsImages = (graphicsWork?.images && graphicsWork.images.length > 0)
    ? graphicsWork.images
    : [graphicsWork?.imageUrl || cardGraphic];

  const videoImages = (videoWork?.images && videoWork.images.length > 0)
    ? videoWork.images
    : [videoWork?.imageUrl || cardVideo];

  const photoImages = (photoWork?.images && photoWork.images.length > 0)
    ? photoWork.images
    : [photoWork?.imageUrl || cardPhotography];
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-[#F0F5FD] relative overflow-hidden">
      {/* Background Subtle Ambient Wave Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <svg className="w-full h-full" viewBox="0 0 1440 600" fill="none">
          <path d="M-100 200C300 100 600 350 1100 180C1300 100 1500 220 1600 180" stroke="#246BFD" strokeWidth="1" strokeDasharray="3 6" />
          <path d="M-50 350C400 250 800 450 1200 300C1400 220 1550 320 1650 280" stroke="#93C5FD" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <div className="flex flex-col 2xl:flex-row items-center justify-between gap-8 2xl:gap-10">
          
          {/* ====================================================
              1. LEFT COLUMN: Typography & CTA
              ==================================================== */}
          <div className="shrink-0 text-left w-full 2xl:w-[320px]">
            <div className="text-[11px] font-bold text-brand-blue tracking-[0.2em] uppercase mb-2.5">
              BEYOND UI/UX
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#0B1020] tracking-tight leading-[1.08] mb-4">
              A creative <br />
              <span className="text-brand-blue">playground</span>
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-7 max-w-xs font-normal">
              Design doesn't stop at interfaces. I also explore branding, visual communication, motion and photography.
            </p>

            <div className="mb-8">
              <Link
                to="/creative"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-blue text-white font-semibold text-xs sm:text-sm hover:bg-brand-blue-hover shadow-sm hover:shadow-blue-glow transition-all duration-300"
              >
                <span>Explore Creative Work</span>
                <span>→</span>
              </Link>
            </div>

            {/* Bottom Accent Line */}
            <div className="flex items-center gap-3 text-[10px] sm:text-[11px] font-bold text-slate-400 tracking-[0.2em] uppercase">
              <span className="w-8 h-0.5 bg-brand-blue rounded-full"></span>
              <span>IDEAS · VISUALS · STORIES</span>
            </div>
          </div>

          {/* ====================================================
              2. MIDDLE COLUMN: 4 Creative Cards (3 Columns)
              ==================================================== */}
          <div className="flex-1 w-full flex flex-col md:flex-row items-center justify-center gap-3.5 sm:gap-4 lg:gap-4">
            
            {/* Card 1: Logo & Branding */}
            <Link
              to="/creative"
              className="w-full sm:w-[250px] md:w-[270px] lg:w-[295px] xl:w-[310px] rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 block shrink-0"
            >
              <AutoImageCarousel
                images={brandingImages}
                alt="Logo & Branding"
                interval={3000}
                fit="cover"
                imageClassName="w-full h-auto object-cover block"
              />
            </Link>

            {/* Card 2: Graphic Design */}
            <Link
              to="/creative"
              className="w-full sm:w-[250px] md:w-[270px] lg:w-[295px] xl:w-[310px] rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 block shrink-0"
            >
              <AutoImageCarousel
                images={graphicsImages}
                alt="Graphic Design"
                interval={3000}
                fit="cover"
                imageClassName="w-full h-auto object-cover block"
              />
            </Link>

            {/* Column 3: Stacked Video Editing & Photography */}
            <div className="w-full sm:w-[220px] md:w-[240px] lg:w-[260px] xl:w-[270px] flex flex-col gap-3 justify-between shrink-0">
              {/* Top: Video Editing */}
              <Link
                to="/creative"
                className="rounded-[20px] overflow-hidden shadow-sm hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 block"
              >
                <AutoImageCarousel
                  images={videoImages}
                  alt="Video Editing"
                  interval={3000}
                  fit="cover"
                  imageClassName="w-full h-auto object-cover block"
                />
              </Link>

              {/* Bottom: Photography */}
              <Link
                to="/creative"
                className="rounded-[20px] overflow-hidden shadow-sm hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 block"
              >
                <AutoImageCarousel
                  images={photoImages}
                  alt="Photography"
                  interval={3000}
                  fit="cover"
                  imageClassName="w-full h-auto object-cover block"
                />
              </Link>
            </div>

          </div>

          {/* ====================================================
              3. RIGHT COLUMN: Handwritten Script & Disciplines
              ==================================================== */}
          <div className="hidden xl:flex flex-col justify-between py-1 shrink-0 text-left w-[120px] 2xl:w-[130px] self-stretch pl-2">
            {/* Top Script Accent */}
            <div className="font-handwritten text-2xl lg:text-3xl font-bold text-slate-700 leading-tight transform -rotate-3">
              Different <br />
              Mediums <br />
              <span className="text-[#0B1020]">Same Passion</span>
              <svg className="w-24 h-3.5 text-brand-blue mt-1" viewBox="0 0 100 12" fill="none">
                <path d="M5 8C30 4 70 12 95 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>

            {/* Bottom Vertical Tracker */}
            <div className="flex items-start gap-2.5 pt-4">
              <div className="w-[2px] h-20 bg-brand-blue mt-0.5"></div>
              <div className="text-[9px] font-bold text-slate-400 tracking-[0.25em] uppercase leading-relaxed space-y-1">
                <div>DESIGN</div>
                <div>CAPTURE</div>
                <div>EDIT</div>
                <div>CREATE</div>
                <div>INSPIRE</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
