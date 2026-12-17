import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import heroImage from '../assets/hero-composition-updated.jpg';

export default function Hero() {
  return (
    <section className="relative pt-24 pb-14 md:pt-32 md:pb-20 lg:pt-36 lg:pb-24 overflow-hidden bg-white">
      {/* Soft Blue Ambient Radial Glow behind the hero image */}
      <div className="absolute top-1/4 right-0 w-[650px] h-[650px] bg-gradient-to-br from-blue-100/70 via-blue-50/40 to-transparent rounded-full blur-3xl pointer-events-none -z-10 translate-x-1/4 -translate-y-1/4"></div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          
          {/* =========================================
              LEFT COLUMN: Typography & CTAs
              ========================================= */}
          <div className="lg:col-span-5 flex flex-col items-start text-left z-10">
            {/* Tag Label */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-[11px] font-bold text-slate-400 tracking-[0.25em] uppercase mb-4 flex items-center gap-2"
            >
              <span>DESIGN</span>
              <span>·</span>
              <span>CREATE</span>
              <span>·</span>
              <span>SOLVE</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#0B1020] leading-[1.08] tracking-tight mb-5"
            >
              I design digital <br />
              experiences that <br />
              make complex <br />
              <span className="text-brand-blue">things simple.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md mb-8 font-normal"
            >
              UI/UX designer and visual creator focused on building meaningful digital products, brands and visuals that people love.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3.5 mb-10 w-full sm:w-auto"
            >
              <a
                href="#featured-work"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-blue text-white font-semibold text-xs sm:text-sm hover:bg-brand-blue-hover shadow-sm hover:shadow-blue-glow transition-all duration-300"
              >
                <span>View My Work</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="/assets/Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-[#0B1020] border border-slate-200 font-semibold text-xs sm:text-sm transition-all duration-300 shadow-2xs"
              >
                <span>Download Resume</span>
                <Download className="w-4 h-4 text-slate-500 group-hover:text-brand-blue transition-colors" />
              </a>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="w-full grid grid-cols-3 gap-3 sm:gap-4 pt-4 border-t border-slate-100"
            >
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#0B1020] tracking-tight">
                  10+
                </span>
                <span className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5 leading-tight">
                  Projects Completed
                </span>
              </div>

              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#0B1020] tracking-tight">
                  4+
                </span>
                <span className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5 leading-tight">
                  Years of Learning
                </span>
              </div>

              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#0B1020] tracking-tight">
                  Happy
                </span>
                <span className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5 leading-tight">
                  Clients & Collaborations
                </span>
              </div>
            </motion.div>
          </div>

          {/* =========================================
              RIGHT COLUMN: Clean Transparent Hero Visual
              ========================================= */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-7 relative w-full flex items-center justify-center select-none"
          >
            {/* Visual Container */}
            <div className="relative w-full max-w-[780px] group">
              <img
                src={heroImage}
                alt="Shubham Patil - UI/UX Design, Product Design, Logo & Branding, Photography, and Video Editing"
                className="w-full h-auto object-contain transform group-hover:scale-[1.01] transition-transform duration-500 ease-out"
                loading="eager"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
