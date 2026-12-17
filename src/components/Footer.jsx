import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#030712] text-white relative overflow-hidden pt-20 sm:pt-28 pb-8">
      {/* ====================================================
          BACKGROUND GRAPHICS:
          Subtle Ambient Glows & Luminous Blue Horizon Arc
          ==================================================== */}
      {/* Top-Left Ambient Blue Glow */}
      <div className="absolute top-0 left-0 w-[550px] h-[550px] bg-[#0E3A8A]/35 rounded-full blur-[130px] pointer-events-none -translate-x-1/4 -translate-y-1/4"></div>

      {/* Bottom-Right Intense Neon Horizon Glow */}
      <div className="absolute bottom-6 right-0 w-[650px] h-[450px] bg-[#1E6BFF]/20 rounded-full blur-[120px] pointer-events-none"></div>

      {/* SVG Vector Horizon Arc & Fine Ambient Curve Lines */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1440 600"
      >
        <defs>
          {/* Intense Neon Glow Filter */}
          <filter id="footerNeonGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feGaussianBlur stdDeviation="2" result="sharpBlur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="sharpBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Horizon Arc Color Gradient */}
          <linearGradient id="footerHorizonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0" />
            <stop offset="35%" stopColor="#2563EB" stopOpacity="0.6" />
            <stop offset="60%" stopColor="#38BDF8" stopOpacity="0.95" />
            <stop offset="78%" stopColor="#BAE6FD" stopOpacity="1" />
            <stop offset="88%" stopColor="#38BDF8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#1E40AF" stopOpacity="0.15" />
          </linearGradient>

          {/* Soft Fill Below Horizon */}
          <linearGradient id="footerHorizonFill" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.3" />
            <stop offset="60%" stopColor="#0B132B" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#030712" stopOpacity="0" />
          </linearGradient>

          {/* Left Fine Flow Line Gradient */}
          <linearGradient id="footerLeftLineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Left flowing ambient contour lines */}
        <path
          d="M-20 200 C70 300, 10 480, -10 600"
          stroke="url(#footerLeftLineGrad)"
          strokeWidth="1.5"
          fill="none"
          opacity="0.65"
        />
        <path
          d="M-60 160 C90 280, 40 520, 20 600"
          stroke="#1D4ED8"
          strokeWidth="1"
          fill="none"
          opacity="0.3"
        />

        {/* Shading fill below the glowing arc */}
        <path
          d="M720 570 Q1060 410 1440 450 L1440 600 L720 600 Z"
          fill="url(#footerHorizonFill)"
        />

        {/* Main sweeping luminous horizon arc */}
        <path
          d="M720 570 Q1060 410 1440 450"
          stroke="url(#footerHorizonGrad)"
          strokeWidth="2.75"
          fill="none"
          filter="url(#footerNeonGlow)"
        />

        {/* White-hot highlight along apex of arc */}
        <path
          d="M960 445 Q1080 418 1220 432"
          stroke="#FFFFFF"
          strokeWidth="1"
          fill="none"
          opacity="0.9"
        />
      </svg>

      {/* ====================================================
          MAIN FOOTER CONTENT
          ==================================================== */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        
        {/* Two-Column Section with Center Vertical Line */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-14 pb-16 lg:pb-24">
          
          {/* ================= LEFT COLUMN ================= */}
          <div className="flex-1 max-w-2xl text-left">
            <div className="text-[11px] font-bold text-slate-400 tracking-[0.22em] uppercase mb-4">
              LET'S WORK TOGETHER
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08] mb-5">
              Let's create something <br />
              <span className="text-[#2563EB]">worth remembering.</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-400 font-normal leading-relaxed mb-8 max-w-md">
              Have a project, opportunity or just want to say hi? <br />
              I'd love to hear from you.
            </p>

            {/* Glowing Action Button */}
            <div className="mb-14">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-[#1A62FF] hover:bg-[#1554DC] text-white font-bold text-sm shadow-[0_4px_30px_rgba(26,98,255,0.55)] hover:shadow-[0_4px_42px_rgba(26,98,255,0.85)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <span>Start a Conversation</span>
                <span className="text-base font-bold">→</span>
              </Link>
            </div>

            {/* 3 Stats with Dividers */}
            <div className="flex items-center gap-6 sm:gap-10">
              {/* Stat 1: 10+ Projects Completed */}
              <div className="flex flex-col text-left">
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-1">
                  10+
                </div>
                <div className="text-[10px] font-bold text-slate-400 tracking-[0.14em] uppercase leading-tight">
                  PROJECTS<br />COMPLETED
                </div>
              </div>

              {/* Divider */}
              <div className="w-[1px] h-11 bg-slate-800"></div>

              {/* Stat 2: 4+ Years of Learning */}
              <div className="flex flex-col text-left">
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-1">
                  4+
                </div>
                <div className="text-[10px] font-bold text-slate-400 tracking-[0.14em] uppercase leading-tight">
                  YEARS OF<br />LEARNING
                </div>
              </div>

              {/* Divider */}
              <div className="w-[1px] h-11 bg-slate-800"></div>

              {/* Stat 3: Happy Clients & Collaborations */}
              <div className="flex flex-col text-left">
                <div className="mb-1 text-white flex items-center h-[36px]">
                  <svg
                    className="w-8 h-8 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M8 13.5C8 13.5 9.5 16 12 16C14.5 16 16 13.5 16 13.5" />
                    <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="2.5" />
                    <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="2.5" />
                  </svg>
                </div>
                <div className="text-[10px] font-bold text-slate-400 tracking-[0.14em] uppercase leading-tight">
                  HAPPY CLIENTS<br />& COLLABORATIONS
                </div>
              </div>
            </div>

          </div>

          {/* ================= VERTICAL DIVIDER ================= */}
          <div className="w-[1px] bg-slate-800/80 self-stretch hidden lg:block mx-2"></div>

          {/* ================= RIGHT COLUMN ================= */}
          <div className="flex-1 lg:max-w-md w-full text-left flex flex-col justify-between self-stretch min-h-[320px] lg:min-h-[360px]">
            
            <div>
              <div className="text-[11px] font-bold text-slate-400 tracking-[0.22em] uppercase mb-6">
                CONNECT WITH ME
              </div>

              {/* 3 Social Cards in a Row */}
              <div className="flex items-center gap-5 sm:gap-7">
                
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/shubhampatil0507/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center group cursor-pointer"
                >
                  <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-[#091122]/90 border border-slate-700/70 group-hover:border-blue-500/80 group-hover:bg-[#0E1A3D] group-hover:scale-105 group-hover:shadow-[0_0_22px_rgba(37,99,235,0.4)] transition-all duration-200 flex items-center justify-center text-white mb-2 shadow-sm">
                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.67 1.67 0 0 0 1.67-1.67 1.67 1.67 0 0 0-1.67-1.67 1.67 1.67 0 0 0-1.67 1.67c0 .92.75 1.67 1.67 1.67m1.39 9.97v-8.37H5.07v8.37h2.78Z" />
                    </svg>
                  </div>
                  <span className="text-xs text-slate-400 group-hover:text-white transition-colors font-medium">
                    LinkedIn
                  </span>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/patil0507?hvrq=MTZubjF3enFmMnFleg=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center group cursor-pointer"
                >
                  <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-[#091122]/90 border border-slate-700/70 group-hover:border-blue-500/80 group-hover:bg-[#0E1A3D] group-hover:scale-105 group-hover:shadow-[0_0_22px_rgba(37,99,235,0.4)] transition-all duration-200 flex items-center justify-center text-white mb-2 shadow-sm">
                    <svg className="w-6 h-6 stroke-current fill-none stroke-[1.8]" viewBox="0 0 24 24">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </div>
                  <span className="text-xs text-slate-400 group-hover:text-white transition-colors font-medium">
                    Instagram
                  </span>
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/shubpatil654"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center group cursor-pointer"
                >
                  <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-[#091122]/90 border border-slate-700/70 group-hover:border-blue-500/80 group-hover:bg-[#0E1A3D] group-hover:scale-105 group-hover:shadow-[0_0_22px_rgba(37,99,235,0.4)] transition-all duration-200 flex items-center justify-center text-white mb-2 shadow-sm">
                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      />
                    </svg>
                  </div>
                  <span className="text-xs text-slate-400 group-hover:text-white transition-colors font-medium">
                    GitHub
                  </span>
                </a>

              </div>

              {/* Horizontal Dash line */}
              <div className="w-10 h-[2px] bg-slate-600 rounded-full mt-6"></div>
            </div>

            {/* Bottom Right Slogan positioned above horizon */}
            <div className="text-left sm:text-right pt-10 sm:pt-14">
              <span className="text-[11px] sm:text-xs font-semibold text-slate-300 tracking-[0.25em] uppercase">
                DESIGN &nbsp; - &nbsp; IDEAS &nbsp; - &nbsp; IMPACT
              </span>
            </div>

          </div>

        </div>

        {/* ================= BOTTOM BAR ================= */}
        <div className="pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 text-center sm:text-left">
          <div>
            © 2026 Shubham Patil. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <Link to="/admin" className="hover:text-blue-400 transition-colors text-[11px] opacity-70 hover:opacity-100">
              Admin CMS
            </Link>
            <div className="flex items-center gap-1.5 text-slate-300">
              <span>Built with passion</span>
              <span className="text-blue-500 text-sm">💙</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
