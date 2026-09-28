import React from 'react';
import { Calendar, Clock, BookOpen, Bell, CheckCircle2, ChevronRight, User, Layers, Sparkles } from 'lucide-react';

export default function UniScheduleMockup({ isInteractive = false }) {
  return (
    <div className="w-full bg-white rounded-2xl border border-brand-border/80 shadow-soft-lg overflow-hidden flex flex-col select-none text-left">
      {/* Browser Chrome Header */}
      <div className="bg-[#F8FAFC] border-b border-brand-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#FF5F56] inline-block"></span>
          <span className="w-3 h-3 rounded-full bg-[#FFBD2E] inline-block"></span>
          <span className="w-3 h-3 rounded-full bg-[#27C93F] inline-block"></span>
        </div>

        {/* URL Pill */}
        <div className="hidden sm:flex items-center gap-2 px-4 py-1 rounded-full bg-white border border-brand-border text-xs text-brand-muted font-mono max-w-xs w-full justify-center">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span className="text-brand-text font-medium">unischedule.app</span>
          <span className="text-slate-400">/planner</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-brand-blue-light text-brand-blue flex items-center justify-center text-[10px] font-bold">
            SP
          </div>
        </div>
      </div>

      {/* App Body */}
      <div className="flex flex-1 min-h-[320px] bg-[#FAFBFD]">
        {/* Left Sidebar Mini */}
        <div className="w-14 sm:w-44 bg-white border-r border-brand-border/60 p-3 sm:p-4 flex flex-col justify-between shrink-0">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 px-2">
              <div className="w-7 h-7 rounded-lg bg-brand-blue text-white flex items-center justify-center font-bold text-xs shadow-xs">
                U
              </div>
              <span className="hidden sm:inline-block font-extrabold text-xs tracking-tight text-brand-text">
                UniSchedule
              </span>
            </div>

            <nav className="space-y-1 pt-2">
              <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg bg-brand-blue-light text-brand-blue font-semibold text-xs">
                <Calendar className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline-block">Timetable</span>
              </div>
              <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-slate-500 hover:bg-slate-50 font-medium text-xs">
                <BookOpen className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline-block">Courses</span>
              </div>
              <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-slate-500 hover:bg-slate-50 font-medium text-xs">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline-block">Assignments</span>
              </div>
            </nav>
          </div>

          <div className="hidden sm:block p-2.5 rounded-xl bg-brand-surface border border-brand-border/60 text-[11px] text-brand-muted">
            <div className="flex items-center justify-between text-brand-text font-semibold mb-1">
              <span>Fall 2026</span>
              <span className="text-[10px] text-brand-blue bg-blue-50 px-1.5 py-0.5 rounded">Active</span>
            </div>
            <span>18 Credits Enrolled</span>
          </div>
        </div>

        {/* Center Dashboard View */}
        <div className="flex-1 p-4 sm:p-5 overflow-hidden flex flex-col gap-4">
          {/* Top Stat Ribbon */}
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm sm:text-base font-bold text-brand-text">Weekly Schedule</h4>
              <p className="text-[11px] sm:text-xs text-brand-muted">Mon, Sep 21 · 3 Lectures scheduled today</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> No conflicts
              </span>
              <button className="px-3 py-1.5 rounded-lg bg-brand-blue text-white text-xs font-semibold shadow-xs">
                + Add Class
              </button>
            </div>
          </div>

          {/* Timetable Interactive Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 flex-1">
            {/* Class Card 1 */}
            <div className="p-3 sm:p-3.5 rounded-xl bg-white border-l-4 border-l-brand-blue border border-slate-100 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-[10px] font-semibold text-brand-blue uppercase tracking-wider mb-1">
                  <span>09:30 - 11:00 AM</span>
                  <span className="px-1.5 py-0.5 rounded bg-blue-50 text-brand-blue">Studio B</span>
                </div>
                <h5 className="font-bold text-xs sm:text-sm text-brand-text leading-snug">
                  HCI & UX Architecture
                </h5>
                <p className="text-[11px] text-slate-500 mt-1">Prof. Carolyn Evans</p>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500">
                <span>Lecture Hall 402</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              </div>
            </div>

            {/* Class Card 2 */}
            <div className="p-3 sm:p-3.5 rounded-xl bg-white border-l-4 border-l-purple-500 border border-slate-100 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-[10px] font-semibold text-purple-600 uppercase tracking-wider mb-1">
                  <span>11:30 - 01:00 PM</span>
                  <span className="px-1.5 py-0.5 rounded bg-purple-50 text-purple-600">Lab 12</span>
                </div>
                <h5 className="font-bold text-xs sm:text-sm text-brand-text leading-snug">
                  Design Systems 202
                </h5>
                <p className="text-[11px] text-slate-500 mt-1">Interactive Component Lab</p>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500">
                <span>Due in 2 days</span>
                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
              </div>
            </div>

            {/* Class Card 3 / Upcoming Widget */}
            <div className="hidden sm:flex p-3 sm:p-3.5 rounded-xl bg-gradient-to-br from-brand-blue/5 to-indigo-50/40 border border-brand-blue/20 shadow-xs flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-brand-blue uppercase tracking-wider mb-1">
                  <Sparkles className="w-3 h-3 text-brand-blue" />
                  <span>Smart Planner</span>
                </div>
                <h5 className="font-bold text-xs sm:text-sm text-brand-text">
                  Assignment Sync
                </h5>
                <p className="text-[11px] text-slate-600 mt-1">
                  3 deadlines synchronized with Google Calendar
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-brand-blue">94% on track</span>
                <div className="w-12 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div className="w-10 h-full bg-brand-blue rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
