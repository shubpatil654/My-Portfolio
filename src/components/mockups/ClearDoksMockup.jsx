import React from 'react';
import { FileCheck, Shield, Check, Clock, Lock, Download, ChevronRight, Eye } from 'lucide-react';

export default function ClearDoksMockup() {
  return (
    <div className="w-full h-full min-h-[300px] bg-white rounded-2xl p-4 sm:p-6 text-brand-text flex flex-col justify-between border border-brand-border/80 shadow-soft-lg relative overflow-hidden">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center font-bold text-xs">
            <FileCheck className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-brand-text flex items-center gap-1.5">
              ClearDoks Pipeline
            </div>
            <div className="text-[11px] text-slate-500">Property Deed #TX-9042</div>
          </div>
        </div>

        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold flex items-center gap-1">
          <Check className="w-3 h-3" /> Legally Verified
        </span>
      </div>

      {/* Center Verification Checklist */}
      <div className="space-y-2.5 my-3">
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50/80 border border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">
              ✓
            </div>
            <span className="text-xs font-medium text-slate-700">Title Deed & Ownership Chain</span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">Verified 100%</span>
        </div>

        <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50/80 border border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">
              ✓
            </div>
            <span className="text-xs font-medium text-slate-700">Encumbrance & Tax Certificates</span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">No Liabilities</span>
        </div>

        <div className="flex items-center justify-between p-2.5 rounded-xl bg-blue-50/50 border border-blue-100">
          <div className="flex items-center gap-2.5">
            <div className="w-5 h-5 rounded-full bg-brand-blue text-white flex items-center justify-center text-[10px]">
              <Clock className="w-3 h-3" />
            </div>
            <span className="text-xs font-semibold text-brand-blue">Digital Notary e-Signature</span>
          </div>
          <span className="text-[10px] text-brand-blue font-semibold">2 of 3 Signed</span>
        </div>
      </div>

      {/* Bottom Summary Bar */}
      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
        <div className="flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-slate-400" />
          <span>256-bit Encrypted Vault</span>
        </div>
        <button className="flex items-center gap-1 text-brand-blue font-semibold hover:underline">
          <span>Audit Report</span>
          <ChevronRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
