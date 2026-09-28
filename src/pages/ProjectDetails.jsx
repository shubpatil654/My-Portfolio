import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Calendar, User, Layers, Sparkles, ExternalLink, Globe } from 'lucide-react';
import { useProjects } from '../context/ProjectsContext';
import ParkEasyMockup from '../components/mockups/ParkEasyMockup';
import ClearDoksMockup from '../components/mockups/ClearDoksMockup';
import UniScheduleMockup from '../components/mockups/UniScheduleMockup';

import ClearDoksCaseStudy from './ClearDoksCaseStudy';
import UniScheduleCaseStudy from './UniScheduleCaseStudy';
import ParkEasyCaseStudy from './ParkEasyCaseStudy';

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects } = useProjects();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (id === 'parkeasy') {
    return <ParkEasyCaseStudy />;
  }

  if (id === 'cleardoks') {
    return <ClearDoksCaseStudy />;
  }

  if (id === 'unischedule') {
    return <UniScheduleCaseStudy />;
  }

  const currentIndex = projects.findIndex((p) => p.id === id);
  const project = projects[currentIndex];

  if (!project) {
    return (
      <main className="pt-40 pb-24 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <Link to="/work" className="text-brand-blue font-semibold flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to all projects
        </Link>
      </main>
    );
  }

  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const renderMockup = () => {
    switch (project.id) {
      case 'parkeasy':
        return <ParkEasyMockup />;
      case 'cleardoks':
        return <ClearDoksMockup />;
      case 'unischedule':
        return <UniScheduleMockup />;
      default:
        if (project.heroImage) {
          return (
            <div className="w-full rounded-2xl overflow-hidden shadow-sm bg-slate-900 flex items-center justify-center">
              <img
                src={project.heroImage}
                alt={project.title}
                className="w-full h-auto max-h-[540px] object-contain"
              />
            </div>
          );
        }
        return (
          <div className="p-12 text-center bg-slate-100 rounded-2xl border border-slate-200">
            <Layers className="w-12 h-12 text-brand-blue mx-auto mb-3" />
            <h4 className="text-lg font-bold text-slate-800 mb-1">{project.title}</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Interactive case study & live project preview
            </p>
          </div>
        );
    }
  };

  return (
    <main className="pt-28 pb-24 min-h-screen bg-white text-left">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-muted hover:text-brand-blue transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all projects</span>
          </Link>
        </div>

        {/* Hero Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-brand-blue-light text-brand-blue">
              PROJECT {project.number}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-brand-surface text-brand-muted border border-brand-border"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <h1 className="hero-title font-extrabold text-brand-text mb-3 tracking-tight">
            {project.title}
          </h1>

          <p className="text-xl sm:text-2xl font-semibold text-brand-blue mb-6">
            {project.subtitle}
          </p>

          <p className="text-base sm:text-lg text-brand-muted leading-relaxed max-w-3xl mb-6">
            {project.description}
          </p>

          {project.liveUrl && (
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-blue hover:bg-brand-blue-hover text-white font-bold text-sm shadow-md hover:shadow-blue-glow transition-all"
              >
                <Globe className="w-4 h-4" />
                <span>Launch Live Project (Vercel)</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>

        {/* Metadata Grid (Role, Timeline, Deliverables) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 sm:p-8 rounded-2xl bg-brand-surface border border-brand-border/80 mb-12 shadow-xs">
          <div>
            <div className="text-xs font-bold text-brand-muted tracking-wider uppercase mb-1">
              Role & Responsibility
            </div>
            <div className="text-sm font-bold text-brand-text">{project.role}</div>
          </div>
          <div>
            <div className="text-xs font-bold text-brand-muted tracking-wider uppercase mb-1">
              Timeline
            </div>
            <div className="text-sm font-bold text-brand-text">{project.timeline}</div>
          </div>
          <div>
            <div className="text-xs font-bold text-brand-muted tracking-wider uppercase mb-1">
              Key Deliverables
            </div>
            <div className="text-xs font-semibold text-brand-text flex flex-wrap gap-1 mt-1">
              {project.deliverables.map((d) => (
                <span key={d} className="bg-white border border-slate-200 px-2 py-0.5 rounded">
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Mockup Preview Canvas */}
        <div className="mb-16 rounded-card-lg overflow-hidden border border-brand-border shadow-soft-lg p-2 sm:p-4 bg-slate-50">
          {renderMockup()}
        </div>

        {/* Key Metrics / Impact Stats */}
        <div className="mb-16">
          <h3 className="text-lg font-bold text-brand-text mb-6">Measurable Impact</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {project.stats.map((stat, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-brand-blue-soft border border-blue-100 flex flex-col justify-between"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-brand-blue mb-1">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-brand-text">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Deep Dive: Overview, Challenge, Solution */}
        <div className="space-y-12 mb-16 border-t border-brand-border pt-12">
          <div>
            <h3 className="text-xl font-bold text-brand-text mb-3">Project Overview</h3>
            <p className="text-base text-brand-muted leading-relaxed">{project.overview}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 sm:p-8 rounded-2xl bg-rose-50/40 border border-rose-100">
              <div className="text-xs font-bold text-rose-600 tracking-wider uppercase mb-2">
                The Challenge
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                {project.challenge}
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-emerald-50/40 border border-emerald-100">
              <div className="text-xs font-bold text-emerald-600 tracking-wider uppercase mb-2">
                The Design Solution
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                {project.solution}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Pagination Links */}
        <div className="border-t border-brand-border pt-10 flex items-center justify-between">
          {prevProject ? (
            <Link
              to={prevProject.slug}
              className="flex items-center gap-3 text-left group"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-surface group-hover:bg-brand-blue group-hover:text-white flex items-center justify-center transition-all">
                <ArrowLeft className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-brand-muted">Previous Project</div>
                <div className="text-sm font-bold text-brand-text group-hover:text-brand-blue">
                  {prevProject.title}
                </div>
              </div>
            </Link>
          ) : (
            <div></div>
          )}

          {nextProject && (
            <Link
              to={nextProject.slug}
              className="flex items-center gap-3 text-right group ml-auto"
            >
              <div>
                <div className="text-xs text-brand-muted">Next Project</div>
                <div className="text-sm font-bold text-brand-text group-hover:text-brand-blue">
                  {nextProject.title}
                </div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-brand-surface group-hover:bg-brand-blue group-hover:text-white flex items-center justify-center transition-all">
                <ArrowRight className="w-5 h-5" />
              </div>
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
