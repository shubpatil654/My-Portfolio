import React from 'react';
import { motion } from 'framer-motion';
import { Search, Compass, Layout, Sparkles, Rocket, ArrowRight } from 'lucide-react';
import { processSteps } from '../data/skills';
import SectionHeading from './SectionHeading';

export default function Process() {
  const getStepIcon = (idx) => {
    switch (idx) {
      case 0:
        return Search;
      case 1:
        return Compass;
      case 2:
        return Layout;
      case 3:
        return Sparkles;
      case 4:
        return Rocket;
      default:
        return Sparkles;
    }
  };

  return (
    <section className="py-20 md:py-28 bg-[#FFFFFF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          label="HOW I WORK"
          title="From idea"
          highlightWord="to impact"
          description="A structured, human-centric design methodology that guarantees clarity, visual rigor, and measurable outcomes."
        />

        {/* Steps Road Layout */}
        <div className="relative mt-8">
          {/* Desktop Connecting Horizon Line */}
          <div className="hidden lg:block absolute top-10 left-12 right-12 h-[2px] bg-slate-200 -z-0">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              className="h-full bg-gradient-to-r from-brand-blue via-indigo-500 to-emerald-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 relative z-10">
            {processSteps.map((step, index) => {
              const IconComponent = getStepIcon(index);
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="group flex flex-col items-start text-left p-6 sm:p-7 rounded-2xl bg-[#F7F9FC] border border-brand-border/80 hover:bg-white hover:border-brand-blue/40 hover:shadow-card-hover transition-all duration-300"
                >
                  {/* Step Top Badge with Icon */}
                  <div className="flex items-center justify-between w-full mb-5">
                    <div className="w-12 h-12 rounded-xl bg-white group-hover:bg-brand-blue text-brand-text group-hover:text-white border border-brand-border/60 group-hover:border-transparent flex items-center justify-center font-bold text-sm shadow-xs transition-all duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <span className="font-mono text-xs font-extrabold text-brand-blue tracking-wider px-2 py-0.5 rounded bg-brand-blue-light">
                      {step.number}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-lg font-bold text-brand-text group-hover:text-brand-blue transition-colors mb-1">
                    {step.title}
                  </h3>
                  <div className="text-xs font-semibold text-brand-blue mb-3">
                    {step.subtitle}
                  </div>

                  {/* Description */}
                  <p className="text-xs text-brand-muted leading-relaxed font-normal">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
