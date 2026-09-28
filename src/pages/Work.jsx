import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useProjects } from '../context/ProjectsContext';
import ProjectCard from '../components/ProjectCard';
import SectionHeading from '../components/SectionHeading';
import { Sparkles, Layers } from 'lucide-react';

export default function Work() {
  const { projects } = useProjects();
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'UI/UX', 'Mobile Web App', 'Web App', 'SaaS', 'Product Design'];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.tags && p.tags.includes(activeFilter));

  return (
    <main className="pt-32 pb-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue-light border border-[#D9E6FF] text-brand-blue text-xs font-bold tracking-tag uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue"></span>
            PORTFOLIO ARCHIVE
          </div>
          <h1 className="hero-title font-extrabold text-brand-text mb-4 tracking-tight">
            Crafting digital products with <span className="text-brand-blue">intent.</span>
          </h1>
          <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
            Detailed case studies and systems designed for real-world usability, operational scale, and elegant aesthetics.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-2.5 mb-12 pb-6 border-b border-brand-border/60">
          {filters.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isSelected
                    ? 'bg-brand-blue text-white shadow-sm shadow-brand-blue/30'
                    : 'bg-brand-surface text-brand-muted hover:text-brand-text hover:bg-slate-100 border border-brand-border/70'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </main>
  );
}
