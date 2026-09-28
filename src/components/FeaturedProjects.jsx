import React from 'react';
import { Link } from 'react-router-dom';
import { useProjects } from '../context/ProjectsContext';
import ProjectCard from './ProjectCard';
import { ArrowRight } from 'lucide-react';

export default function FeaturedProjects() {
  const { projects } = useProjects();

  // Show the top 3 projects on the home page
  const displayProjects = projects.slice(0, 3);

  return (
    <section id="featured-work" className="py-16 md:py-24 bg-white text-left">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue-light border border-[#D9E6FF] text-brand-blue text-xs font-bold tracking-tag uppercase mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue"></span>
              FEATURED WORK
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0B1020] tracking-tight leading-[1.1]">
              Selected <span className="text-brand-blue">Projects.</span>
            </h2>
          </div>

          <Link
            to="/work"
            className="inline-flex items-center gap-2 font-bold text-xs sm:text-sm text-brand-blue hover:text-brand-blue-hover transition-colors group self-start sm:self-auto pb-1"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Project Cards Grid - identical layout & container style as the Work page */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {displayProjects.map((project, index) => (
            <ProjectCard key={project.id || index} project={project} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
