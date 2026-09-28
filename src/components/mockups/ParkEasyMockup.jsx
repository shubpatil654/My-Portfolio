import React from 'react';
import { MapPin, Navigation, Compass, ShieldCheck, Zap, QrCode } from 'lucide-react';

export default function ParkEasyMockup() {
  return (
    <div className="w-full h-full min-h-[300px] bg-[#0B1020] rounded-2xl p-4 sm:p-6 text-white flex flex-col justify-between relative overflow-hidden border border-slate-800 shadow-2xl">
      {/* Background Map Grid Simulation */}
      <div className="absolute inset-0 bg-grid-dots-blue opacity-20 pointer-events-none"></div>

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-brand-blue flex items-center justify-center font-bold text-xs text-white">
            P
          </div>
          <div>
            <div className="text-xs font-bold text-white flex items-center gap-1.5">
              ParkEasy
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            </div>
            <div className="text-[10px] text-slate-400">Downtown Central Hub</div>
          </div>
        </div>

        <div className="px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          24 Spots Open
        </div>
      </div>

      {/* Center Simulated Parking Slots Layout */}
      <div className="relative z-10 my-4 grid grid-cols-4 gap-2">
        <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
          <div className="text-[10px] text-slate-500 font-mono">A-01</div>
          <div className="text-xs font-bold text-slate-500 line-through">Occupied</div>
        </div>
        <div className="p-2.5 rounded-xl bg-brand-blue/20 border-2 border-brand-blue text-center ring-4 ring-brand-blue/10">
          <div className="text-[10px] text-blue-300 font-mono font-bold">A-02</div>
          <div className="text-xs font-bold text-brand-blue">RESERVED</div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-900/90 border border-emerald-500/40 text-center">
          <div className="text-[10px] text-slate-400 font-mono">A-03</div>
          <div className="text-xs font-bold text-emerald-400">Available</div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
          <div className="text-[10px] text-slate-500 font-mono">A-04</div>
          <div className="text-xs font-bold text-slate-500 line-through">Occupied</div>
        </div>
      </div>

      {/* Bottom Floating Navigation Ticket */}
      <div className="relative z-10 p-3 rounded-xl bg-slate-900/90 border border-slate-700/80 backdrop-blur-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-brand-blue/20 text-brand-blue flex items-center justify-center">
            <Navigation className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-xs font-semibold text-white">Direct Guidance Active</div>
            <div className="text-[11px] text-slate-400">Slot A-02 · Floor Level 2</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300">
            <QrCode className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
