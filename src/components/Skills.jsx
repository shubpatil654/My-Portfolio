import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toolsData } from '../data/skills';
import SectionHeading from './SectionHeading';
import { Layers, Sparkles, Check } from 'lucide-react';

export default function Skills() {
  const [activeTool, setActiveTool] = useState(null);

  return (
    <section className="py-16 md:py-24 bg-[#F8FAFC] border-t border-brand-border/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue-light border border-[#D9E6FF] text-brand-blue text-xs font-bold tracking-tag uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue"></span>
            TOOLING ECOSYSTEM
          </div>
          <h2 className="section-title font-extrabold text-brand-text mb-3">
            Tools & Craftsmanship
          </h2>
          <p className="text-sm sm:text-base text-brand-muted">
            The software, frameworks, and design environments I utilize to engineer delightful user experiences.
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {toolsData.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onMouseEnter={() => setActiveTool(tool.name)}
              onMouseLeave={() => setActiveTool(null)}
              className="group relative p-5 rounded-2xl bg-white border border-brand-border/80 shadow-xs hover:border-brand-blue/50 hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between text-left"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-surface group-hover:bg-brand-blue-light flex items-center justify-center font-bold text-sm text-brand-text group-hover:text-brand-blue border border-brand-border/60 transition-colors">
                    {tool.name.charAt(0)}
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 group-hover:bg-blue-50 text-slate-600 group-hover:text-brand-blue transition-colors">
                    {tool.proficiency}
                  </span>
                </div>

                <h4 className="font-bold text-sm sm:text-base text-brand-text group-hover:text-brand-blue transition-colors mb-1">
                  {tool.name}
                </h4>
                <div className="text-[11px] font-medium text-brand-muted mb-2">
                  {tool.category}
                </div>
              </div>

              <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed pt-2 border-t border-slate-100">
                {tool.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
