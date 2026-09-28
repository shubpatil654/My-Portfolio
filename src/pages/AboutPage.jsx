import React from 'react';
import { motion } from 'framer-motion';
import { Download, MapPin, Briefcase, Award, CheckCircle, ArrowRight, Heart } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { toolsData } from '../data/skills';
import Skills from '../components/Skills';

export default function AboutPage() {
  const { about, hero, location, availability, workTypes, quote } = siteConfig;

  return (
    <main className="pt-32 pb-24 min-h-screen bg-white text-left">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Top Profile Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Left Column: Portrait Container */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-gradient-to-br from-brand-surface via-slate-100 to-brand-blue-light border border-brand-border p-4 shadow-soft">
              <div className="w-full h-full rounded-2xl bg-white border border-dashed border-brand-border flex flex-col items-center justify-center p-8 text-center">
                <div className="w-28 h-28 rounded-3xl bg-brand-text text-white flex items-center justify-center font-extrabold text-4xl mb-4 shadow-lg">
                  SP
                </div>
                <h3 className="text-xl font-bold text-brand-text">{siteConfig.name}</h3>
                <p className="text-sm text-brand-muted mb-4">{siteConfig.role}</p>

                <div className="p-3 rounded-xl bg-brand-surface border border-brand-border w-full text-left space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-brand-muted">
                    <MapPin className="w-3.5 h-3.5 text-brand-blue" />
                    <span>{location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-brand-muted">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{availability}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Resume Button */}
            <div className="mt-6">
              <a
                href={hero.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-brand-text hover:bg-brand-blue text-white font-semibold text-sm shadow-sm transition-all duration-300"
              >
                <Download className="w-4 h-4" />
                <span>Download Official Resume</span>
              </a>
            </div>
          </div>

          {/* Right Column: In-Depth Biography */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue-light border border-[#D9E6FF] text-brand-blue text-xs font-bold tracking-tag uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue"></span>
              BIOGRAPHY & PHILOSOPHY
            </div>

            <h1 className="hero-title font-extrabold text-brand-text mb-6 tracking-tight">
              Designer by profession. <br />
              <span className="text-brand-blue">Creative by nature.</span>
            </h1>

            <div className="space-y-4 text-base sm:text-lg text-brand-muted leading-relaxed font-normal mb-8">
              {about.fullBio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Handwritten Quote Box */}
            <div className="p-6 rounded-2xl bg-[#F0F5FF] border border-blue-200/80 mb-8">
              <div className="text-3xl sm:text-4xl font-handwritten font-bold text-brand-blue mb-2">
                "{quote}"
              </div>
              <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">
                — Shubham Patil, UI/UX Designer
              </p>
            </div>
          </div>
        </div>

        {/* Tools Section Reused */}
        <Skills />
      </div>
    </main>
  );
}
