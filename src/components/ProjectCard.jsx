import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import cardParkeasy from '../assets/projects/card-parkeasy.png';
import cardCleardoks from '../assets/projects/card-cleardoks.png';
import cardUnischedule from '../assets/projects/card-unischedule.png';

const cardImages = {
  parkeasy: cardParkeasy,
  cleardoks: cardCleardoks,
  unischedule: cardUnischedule,
};

const minimalDescriptions = {
  parkeasy: 'Smart urban parking discovery with real-time slot booking and navigation.',
  cleardoks: 'Property document verification platform for structured, transparent transactions.',
  unischedule: 'Centralized academic timetable coordination and student course planner.',
};

export default function ProjectCard({ project, index = 0 }) {
  if (!project) return null;

  const isDark = project.cardTheme === 'dark';
  const previewImage = cardImages[project.id] || project.heroImage;
  const minimalIntro = project.description || minimalDescriptions[project.id] || project.overview || '';
  const displayNumber = project.number || String(index + 1).padStart(2, '0');
  const linkUrl = project.slug || `/work/${project.id}`;

  const tagsList = Array.isArray(project.tags)
    ? project.tags
    : (typeof project.tags === 'string' ? project.tags.split(',').map((t) => t.trim()).filter(Boolean) : []);
  const primaryTag = tagsList[0] || project.type || 'UI/UX';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="group flex flex-col h-full w-full"
    >
      <Link
        to={linkUrl}
        className={`flex flex-col h-full rounded-[22px] overflow-hidden border transition-all duration-300 transform group-hover:-translate-y-1.5 group-hover:shadow-xl ${
          isDark
            ? 'bg-[#0B1020] text-white border-slate-800/90 group-hover:border-blue-500/50 group-hover:shadow-blue-950/40'
            : 'bg-white text-[#0B1020] border-[#E2E8F0] group-hover:border-[#1463FF]/40 group-hover:shadow-blue-500/10'
        }`}
      >
        {/* Visual Preview Container */}
        <div
          className={`relative w-full overflow-hidden flex items-center justify-center p-3 sm:p-4 ${
            isDark ? 'bg-[#070B16]' : 'bg-[#F4F8FD]'
          }`}
        >
          {/* Subtle background glow */}
          <div
            className={`absolute inset-0 opacity-40 group-hover:opacity-70 transition-opacity duration-500 ${
              isDark
                ? 'bg-radial from-blue-600/20 via-transparent to-transparent'
                : 'bg-radial from-blue-400/15 via-transparent to-transparent'
            }`}
          />

          {/* Project Preview Image - 100% containment, zero cropping */}
          <div className="relative w-full rounded-[16px] overflow-hidden shadow-xs flex items-center justify-center min-h-[160px] sm:min-h-[190px]">
            {previewImage ? (
              <img
                src={previewImage}
                alt={project.title}
                className="w-full h-auto object-contain block transform group-hover:scale-[1.02] transition-transform duration-400 ease-out"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-44 bg-slate-900/60 flex items-center justify-center text-slate-500">
                <span className="text-xs font-mono">No Preview</span>
              </div>
            )}
          </div>

          {/* Number & Primary Tag Floating Pill */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
            <span
              className={`text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 rounded-md backdrop-blur-md shadow-2xs ${
                isDark
                  ? 'bg-black/60 text-blue-300 border border-white/10'
                  : 'bg-white/90 text-[#1463FF] border border-blue-100'
              }`}
            >
              {displayNumber}
            </span>
            <span
              className={`text-[10px] font-semibold px-2 py-0.5 rounded-md backdrop-blur-md shadow-2xs ${
                isDark
                  ? 'bg-black/60 text-slate-300 border border-white/10'
                  : 'bg-white/90 text-slate-700 border border-slate-200/80'
              }`}
            >
              {primaryTag}
            </span>
          </div>

          {/* Floating Arrow Icon on Top Right */}
          <div className="absolute top-3 right-3 z-10">
            <div
              className={`w-7.5 h-7.5 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 shadow-2xs ${
                isDark
                  ? 'bg-black/60 text-slate-300 group-hover:bg-[#1463FF] group-hover:text-white group-hover:scale-110'
                  : 'bg-white/90 text-slate-700 group-hover:bg-[#1463FF] group-hover:text-white group-hover:scale-110'
              }`}
            >
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </div>
          </div>
        </div>

        {/* Minimal Info Container */}
        <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 text-left">
          <div>
            {/* Title & Subtitle */}
            <div className="flex items-baseline justify-between gap-2 mb-1.5">
              <h3
                className={`text-lg sm:text-xl font-extrabold tracking-tight transition-colors duration-200 ${
                  isDark
                    ? 'text-white group-hover:text-blue-400'
                    : 'text-[#0B1020] group-hover:text-[#1463FF]'
                }`}
              >
                {project.title}
              </h3>
              <span
                className={`text-xs font-medium shrink-0 truncate max-w-[150px] ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {project.subtitle || project.type || ''}
              </span>
            </div>

            {/* Simple & Minimal Intro */}
            <p
              className={`text-xs sm:text-[13px] leading-relaxed mb-4 font-normal line-clamp-3 ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {minimalIntro}
            </p>
          </div>

          {/* Bottom Tags / Meta Row */}
          <div className="pt-3 border-t border-slate-200/20 flex items-center justify-between mt-auto">
            <div className="flex items-center gap-1.5 flex-wrap">
              {tagsList.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                    isDark
                      ? 'bg-slate-800/80 text-slate-300'
                      : 'bg-[#F1F5F9] text-slate-600'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <span
              className={`text-xs font-bold flex items-center gap-1 transition-all ${
                isDark
                  ? 'text-blue-400 group-hover:translate-x-1'
                  : 'text-[#1463FF] group-hover:translate-x-1'
              }`}
            >
              <span>View Case Study</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
