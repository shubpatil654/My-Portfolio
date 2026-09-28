import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Briefcase } from 'lucide-react';
import shubhamPhoto from '../assets/about/shubham-explorer.jpg';

export default function About() {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-white border-b border-slate-100">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          
          {/* ====================================================
              LEFT: Portrait Photo Card with 4+ Years Stat
              ==================================================== */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative bg-[#F4F8FD] rounded-[28px] p-4 sm:p-5 border border-slate-200/70 shadow-sm flex items-center gap-5 max-w-lg w-full">
              
              {/* Actual Photograph */}
              <div className="shrink-0 w-44 sm:w-52 aspect-square rounded-[20px] overflow-hidden shadow-md">
                <img
                  src={shubhamPhoto}
                  alt="Shubham Patil - Designer | Creator | Explorer"
                  className="w-full h-full object-cover block"
                  loading="lazy"
                />
              </div>

              {/* Stat Info Beside Photo */}
              <div className="flex flex-col text-left justify-center pr-2">
                <div className="text-4xl sm:text-5xl font-extrabold text-[#0B1020] leading-none mb-1 tracking-tight">
                  4+
                </div>
                <div className="text-xs sm:text-sm font-bold text-[#0B1020] leading-tight mb-2.5">
                  Years of <br />
                  Learning
                </div>
                
                {/* Small Blue Divider Line */}
                <div className="w-8 h-0.5 bg-brand-blue rounded-full mb-2.5"></div>

                <p className="text-xs text-slate-500 italic leading-relaxed">
                  "Design helps me see a better tomorrow."
                </p>
              </div>

            </div>
          </div>

          {/* ====================================================
              CENTER: Bio & Call to Action
              ==================================================== */}
          <div className="lg:col-span-4 text-left">
            <div className="text-[11px] font-bold text-brand-blue tracking-[0.2em] uppercase mb-2">
              ABOUT ME
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1020] tracking-tight leading-[1.1] mb-4">
              Designer by profession. <br />
              <span className="text-brand-blue">Creative by nature.</span>
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 font-normal">
              I'm Shubham Patil, a UI/UX and visual designer passionate about creating meaningful digital experiences. I enjoy solving problems through design and love exploring different creative mediums like branding, motion and photography.
            </p>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white hover:bg-slate-50 text-[#0B1020] border border-blue-200 text-xs font-bold shadow-2xs hover:border-brand-blue hover:text-brand-blue transition-all"
            >
              <span>More About Me</span>
              <span className="text-brand-blue">→</span>
            </Link>
          </div>

          {/* ====================================================
              RIGHT: Location, Availability & Handwritten Quote
              ==================================================== */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-5 text-left pl-0 lg:pl-2">
            
            {/* Status Rows */}
            <div className="space-y-3.5">
              {/* Row 1: Location */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-brand-blue flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#0B1020]">Based in India</div>
                  <div className="text-xs text-slate-500 font-medium">Bangalore, Karnataka</div>
                </div>
              </div>

              {/* Row 2: Status */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-brand-blue flex items-center justify-center shrink-0 mt-0.5">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#0B1020]">Open to opportunities</div>
                  <div className="text-xs text-slate-500 font-medium">Freelance · Full-time · Collaboration</div>
                </div>
              </div>
            </div>

            {/* Subtle Horizontal Divider */}
            <div className="w-12 h-0.5 bg-slate-200/80"></div>

            {/* Blue Handwritten Quote */}
            <div className="text-left">
              <div className="font-handwritten text-2xl lg:text-3xl font-bold text-slate-700 leading-tight transform -rotate-1">
                "Good design <br />
                creates opportunities."
              </div>
              <svg className="w-28 h-3.5 text-brand-blue mt-1" viewBox="0 0 120 12" fill="none">
                <path d="M5 8C35 4 80 12 110 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
