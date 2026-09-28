import React from 'react';
import { Link } from 'react-router-dom';
import { Search, FileText, Edit3, Users, Rocket } from 'lucide-react';

export default function ProcessAndSkills() {
  const steps = [
    {
      num: '01',
      title: 'Discover',
      desc: 'Understand the user, problem and context through research.',
      icon: Search,
    },
    {
      num: '02',
      title: 'Define',
      desc: 'Turn insights into clear goals and problem statements.',
      icon: FileText,
    },
    {
      num: '03',
      title: 'Design',
      desc: 'Explore ideas, create wireframes and craft digital experiences.',
      icon: Edit3,
    },
    {
      num: '04',
      title: 'Test',
      desc: 'Validate with users, iterate and refine the design.',
      icon: Users,
    },
    {
      num: '05',
      title: 'Deliver',
      desc: 'Ship polished, scalable solutions that create real impact.',
      icon: Rocket,
    },
  ];

  const tools = [
    {
      name: 'Figma',
      cat: 'UI/UX Design',
      icon: (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] bg-[#1E1E1E] flex items-center justify-center p-2 shadow-2xs">
          <svg className="w-full h-full" viewBox="0 0 38 57" fill="none">
            <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
            <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
            <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
            <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
            <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
          </svg>
        </div>
      ),
    },
    {
      name: 'Photoshop',
      cat: 'Photo Editing',
      icon: (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] bg-[#001E36] border border-[#31A8FF]/40 flex items-center justify-center text-[#31A8FF] font-black text-sm tracking-tight select-none shadow-2xs">
          Ps
        </div>
      ),
    },
    {
      name: 'Illustrator',
      cat: 'Graphic Design',
      icon: (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] bg-[#330000] border border-[#FF9A00]/40 flex items-center justify-center text-[#FF9A00] font-black text-sm tracking-tight select-none shadow-2xs">
          Ai
        </div>
      ),
    },
    {
      name: 'Premiere Pro',
      cat: 'Video Editing',
      icon: (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] bg-[#00005B] border border-[#9999FF]/40 flex items-center justify-center text-[#9999FF] font-black text-sm tracking-tight select-none shadow-2xs">
          Pr
        </div>
      ),
    },
    {
      name: 'After Effects',
      cat: 'Motion Graphics',
      icon: (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] bg-[#00005B] border border-[#9999FF]/40 flex items-center justify-center text-[#9999FF] font-black text-sm tracking-tight select-none shadow-2xs">
          Ae
        </div>
      ),
    },
    {
      name: 'Canva',
      cat: 'Social Media',
      icon: (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] bg-gradient-to-tr from-[#00C4CC] via-[#0084FF] to-[#7D2AE8] flex items-center justify-center shadow-2xs">
          <span className="text-white font-black italic text-xs tracking-tight select-none font-serif">Canva</span>
        </div>
      ),
    },
    {
      name: 'Notion',
      cat: 'Productivity',
      icon: (
        <div className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center">
          <svg className="w-full h-full text-black" viewBox="0 0 100 100" fill="currentColor">
            <path d="M6.06 18.25c4.04 3.46 5.8 3.2 13.61 2.65l61.76-4.5c2.3-.18 3.48-.92 4.62-2.88L90.81 6.5c1.45-2.02 0-3.75-2.88-3.75L12.98 5.75c-4.04.28-6.06 1.44-8.08 4.04L.22 15.65c-1.15 1.74-.29 2.6 5.84 2.6zm9.81 12.12v57.82c0 4.62 2.3 6.93 6.93 6.93h58.98c4.62 0 6.93-2.31 6.93-6.93V27.48c0-3.46-1.74-4.62-5.78-4.33L21.65 26.6c-4.04.29-5.78 1.45-5.78 3.77zm56.09 5.78v42.24l-31.45-38.2c-1.45-1.73-3.18-2.6-5.78-2.31l-3.46.29v42.24c0 2.31 1.15 3.46 3.46 3.46h2.89c2.31 0 3.46-1.15 3.46-3.46V46.12l31.45 38.2c1.45 1.73 3.18 2.6 5.78 2.31l3.46-.29V36.15c0-2.31-1.15-3.46-3.46-3.46h-2.89c-2.31 0-3.46 1.15-3.46 3.46z"/>
          </svg>
        </div>
      ),
    },
    {
      name: 'VS Code',
      cat: 'Development',
      icon: (
        <div className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
            <path d="M72.2 97.4c2.8 1.4 6.2.8 8.4-1.4l16.1-15.6c2.4-2.3 3.3-5.7 2.3-8.8L77.7 50l21.3-21.6c1-3.1.1-6.5-2.3-8.8L80.6 4c-2.2-2.2-5.6-2.8-8.4-1.4-1.4.7-50 24.3-50 24.3L8.6 15.3c-2.2-1.7-5.2-1.6-7.2.2-2 1.8-2.4 4.8-1 7.1L19.2 50 .4 77.4c-1.4 2.3-1 5.3 1 7.1 2 1.8 5 1.9 7.2.2l13.6-11.6 50 24.3z" fill="#0065A9"/>
            <path d="M72.2 97.4l-50-24.3L8.6 84.7c-2.2 1.7-5.2 1.6-7.2-.2-2-1.8-2.4-4.8-1-7.1L19.2 50 72.2 97.4z" fill="#007ACC"/>
            <path d="M77.7 50L19.2 50 .4 22.6c-1.4-2.3-1-5.3 1-7.1 2-1.8 5-1.9 7.2-.2l13.6 11.6 50 24.3L77.7 50z" fill="#1F9CF0"/>
            <path d="M80.6 4l16.1 15.6c2.4 2.3 3.3 5.7 2.3 8.8L77.7 50l21.3 21.6c1 3.1.1 6.5-2.3 8.8L80.6 96c-2.2 2.2-5.6 2.8-8.4 1.4L72.2 97.4 77.7 50 72.2 2.6l8.4 1.4z" fill="#0065A9"/>
          </svg>
        </div>
      ),
    },
    {
      name: 'Slack',
      cat: 'Collaboration',
      icon: (
        <div className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 120 120" fill="none">
            <path d="M26.5 75.5c0 7.2-5.8 13-13 13s-13-5.8-13-13 5.8-13 13-13h13v13z" fill="#E01E5A"/>
            <path d="M33 75.5c0-7.2 5.8-13 13-13s13 5.8 13 13v32.5c0 7.2-5.8 13-13 13s-13-5.8-13-13V75.5z" fill="#E01E5A"/>
            <path d="M46 26.5c-7.2 0-13-5.8-13-13s5.8-13 13-13 13 5.8 13 13v13H46z" fill="#36C5F0"/>
            <path d="M46 33c7.2 0 13 5.8 13 13s-5.8 13-13 13H13.5c-7.2 0-13-5.8-13-13s5.8-13 13-13H46z" fill="#36C5F0"/>
            <path d="M95 46c0-7.2 5.8-13 13-13s13 5.8 13 13-5.8 13-13 13h-13V46z" fill="#2EB67D"/>
            <path d="M88.5 46c0 7.2-5.8 13-13 13s-13-5.8-13-13V13.5c0-7.2 5.8-13 13-13s13 5.8 13 13V46z" fill="#2EB67D"/>
            <path d="M75.5 95c7.2 0 13 5.8 13 13s-5.8 13-13 13-13-5.8-13-13v-13h13z" fill="#ECB22E"/>
            <path d="M75.5 88.5c-7.2 0-13-5.8-13-13s5.8-13 13-13h32.5c7.2 0 13 5.8 13 13s-5.8 13-13 13H75.5z" fill="#ECB22E"/>
          </svg>
        </div>
      ),
    },
    {
      name: 'Google Drive',
      cat: 'Cloud Storage',
      icon: (
        <div className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 87.3 78" fill="none">
            <path d="M6.6 66.85l3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8H0c0 1.55.4 3.1 1.2 4.5l5.4 9.35z" fill="#0066DA"/>
            <path d="M43.65 25L29.9 1.2c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44c-.8 1.4-1.2 2.95-1.2 4.5h27.5L43.65 25z" fill="#00AC47"/>
            <path d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5H59.8l5.85 10.15 7.9 13.65z" fill="#EA4335"/>
            <path d="M43.65 25L57.4 1.2c-1.35-.8-2.9-1.2-4.5-1.2H34.4c-1.6 0-3.15.4-4.5 1.2L43.65 25z" fill="#00832D"/>
            <path d="M59.8 53H32.65L18.9 76.8c1.35.8 2.9 1.2 4.5 1.2h40.4c1.6 0 3.15-.4 4.5-1.2L59.8 53z" fill="#2684FC"/>
            <path d="M73.4 26.5l-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3L43.65 25l16.15 28H87.3c0-1.55-.4-3.1-1.2-4.5l-12.7-22z" fill="#FFBA00"/>
          </svg>
        </div>
      ),
    },
  ];

  return (
    <section className="bg-white">
      {/* ====================================================
          PART 1: HOW I WORK (Process Roadmap)
          ==================================================== */}
      <div className="py-20 md:py-28 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col xl:flex-row items-start gap-12 xl:gap-14">
          
          {/* Left Column: Title & CTA */}
          <div className="shrink-0 text-left w-full xl:w-[320px]">
            <div className="text-[11px] font-bold text-brand-blue tracking-[0.2em] uppercase mb-2.5">
              HOW I WORK
            </div>
            
            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0B1020] tracking-tight leading-[1.08] mb-4">
              From idea <br />
              <span className="text-brand-blue">to impact</span>
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-8 max-w-xs font-normal">
              A simple, human-centered process to turn complex problems into meaningful experiences.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-slate-50 text-[#0B1020] border border-blue-400 text-xs font-bold shadow-2xs hover:border-brand-blue hover:text-brand-blue transition-all"
            >
              <span>Let's Work Together</span>
              <span className="text-brand-blue">→</span>
            </Link>
          </div>

          {/* Right Column: 5 Connected Process Steps */}
          <div className="flex-1 w-full relative">
            
            {/* Connecting Horizontal Line on Desktop */}
            <div className="hidden sm:block absolute top-[52px] left-12 right-12 h-[1px] bg-slate-200 -z-0"></div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 sm:gap-4 relative z-10 text-left">
              {steps.map((step) => {
                const IconComponent = step.icon;
                return (
                  <div key={step.num} className="flex flex-col items-start">
                    {/* Step Number Above Circle */}
                    <div className="text-xs font-bold text-slate-400 mb-2 pl-4 sm:pl-5">
                      {step.num}
                    </div>

                    {/* Circular Icon Node */}
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#F0F5FD] border border-blue-100 flex items-center justify-center text-brand-blue shadow-xs mb-4">
                      <IconComponent className="w-6 h-6 stroke-[1.75]" />
                    </div>

                    {/* Step Title & Description */}
                    <h3 className="text-base font-extrabold text-[#0B1020] mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </div>

      {/* ====================================================
          PART 2: TOOLS & SKILLS (Rounded Card Container)
          ==================================================== */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-24">
        <div className="rounded-[32px] bg-[#F4F8FD] p-8 sm:p-10 lg:p-12 border border-slate-200/70 shadow-sm">
          <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-10 xl:gap-8">
            
            {/* Left Column: Title & Intro */}
            <div className="shrink-0 text-left w-full xl:w-[260px] 2xl:w-[280px]">
              <div className="text-[11px] font-bold text-brand-blue tracking-[0.2em] uppercase mb-2.5">
                TOOLS & SKILLS
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1020] tracking-tight leading-[1.1] mb-4">
                Tools that <br />
                bring ideas <br />
                <span className="text-brand-blue">to life.</span>
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                A combination of design, creative and product tools I use to create, iterate and deliver impactful work.
              </p>
            </div>

            {/* Middle Section: 10 Crisp Official App Icons (2 rows of 5) nested in white squircle cards */}
            <div className="flex-1 w-full grid grid-cols-2 sm:grid-cols-5 gap-y-7 gap-x-4 sm:gap-x-6 text-center">
              {tools.map((t, idx) => (
                <div key={idx} className="flex flex-col items-center group cursor-pointer">
                  {/* Uniform White Squircle Card Container */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-slate-100/90 flex items-center justify-center mb-2.5 group-hover:scale-105 group-hover:-translate-y-0.5 group-hover:shadow-md transition-all duration-200">
                    {t.icon}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#0B1020] leading-tight">
                    {t.name}
                  </div>
                  <div className="text-[10px] text-slate-400 font-medium leading-tight mt-0.5">
                    {t.cat}
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Always Exploring & Toolkit CTA */}
            <div className="shrink-0 text-left w-full xl:w-[260px] flex items-stretch gap-6 pt-4 xl:pt-0 border-t xl:border-t-0 border-slate-200">
              {/* Vertical Blue Divider Line on XL */}
              <div className="w-[1px] bg-blue-200/80 hidden xl:block shrink-0"></div>

              <div>
                <div className="text-[11px] font-bold text-brand-blue tracking-[0.2em] uppercase mb-2">
                  ALWAYS EXPLORING
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B1020] tracking-tight leading-snug mb-3">
                  Better tools. <br />
                  <span className="text-brand-blue">Bigger possibilities.</span>
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed mb-6 font-normal">
                  I'm always curious and open to new tools and technologies that help me design faster, collaborate better and create meaningful experiences.
                </p>

                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-blue text-white font-semibold text-xs hover:bg-brand-blue-hover shadow-sm hover:shadow-blue-glow transition-all"
                >
                  <span>See My Full Toolkit</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
