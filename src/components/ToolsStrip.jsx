import React from 'react';

export default function ToolsStrip() {
  return (
    <section className="border-y border-slate-100 bg-[#FAFAFC] py-6 sm:py-8 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10">
          
          {/* Left Label & Logos */}
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-12 w-full lg:w-auto justify-between sm:justify-start">
            <span className="text-[11px] font-bold text-slate-400 tracking-[0.2em] uppercase shrink-0">
              TOOLS I WORK WITH
            </span>

            {/* Tool Logos Row */}
            <div className="flex flex-wrap items-center gap-8 sm:gap-10">
              
              {/* Figma */}
              <div className="flex items-center gap-2.5 text-slate-800 font-semibold text-sm">
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 38 57" fill="none">
                  <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
                  <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
                  <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
                  <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
                  <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
                </svg>
                <span className="font-semibold">Figma</span>
              </div>

              {/* Adobe Creative Cloud */}
              <div className="flex items-center gap-2.5 text-slate-800 font-semibold text-sm">
                <div className="w-5 h-5 rounded-md bg-[#2D2D2D] flex items-center justify-center text-white text-[10px] font-bold">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5h-2v-9h2v9zm4 0h-2v-9h2v9z"/>
                  </svg>
                </div>
                <span className="font-semibold">Adobe Creative Cloud</span>
              </div>

              {/* Canva */}
              <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
                <span className="font-serif italic text-lg text-[#00C4CC] font-black">Canva</span>
              </div>

              {/* Notion */}
              <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm">
                <div className="w-4 h-4 rounded bg-black text-white flex items-center justify-center text-[10px] font-bold font-mono">
                  N
                </div>
                <span className="font-semibold">Notion</span>
              </div>

            </div>
          </div>

          {/* Right Slogan with Divider */}
          <div className="flex items-center gap-8">
            <div className="hidden lg:block h-8 w-[1px] bg-slate-200"></div>
            <div className="text-center lg:text-right">
              <div className="text-xs font-extrabold text-[#0B1020] tracking-[0.18em] uppercase leading-tight">
                TURNING IDEAS
              </div>
              <div className="text-xs font-extrabold text-[#0B1020] tracking-[0.18em] uppercase leading-tight">
                INTO IMPACTFUL DESIGNS
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
