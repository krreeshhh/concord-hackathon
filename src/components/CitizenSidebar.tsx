'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useNation } from '@/contexts/NationContext';
import { useSidebar } from '@/contexts/SidebarContext';
import { 
  Building2, 
  Users, 
  X,
  Sparkles,
  CheckCircle2,
  FileText
} from 'lucide-react';

interface CitizenSidebarProps {
  onSelectSample?: (sample: { label: string; channel: string; text: string; district: string }) => void;
  samples?: Array<{ label: string; channel: string; text: string; district: string }>;
}

export function CitizenSidebar({ onSelectSample, samples = [] }: CitizenSidebarProps) {
  const pathname = usePathname();
  const { activeNation, activeRuleset, isConfigured } = useNation();
  const { isOpen, closeSidebar } = useSidebar();

  const sidebarContent = (
    <div className="space-y-6">
      {/* Citizen Jurisdiction Banner */}
      <div className="p-4.5 rounded-3xl bg-emerald-50/80 border border-emerald-200/80 space-y-2.5 shadow-2xs">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
            Citizen Intake Portal
          </span>
          <span className="text-xl">{activeNation?.flag_emoji || '??'}</span>
        </div>

        <div>
          <h4 className="text-sm font-extrabold text-slate-900 leading-snug">
            {activeNation?.country_name || 'BRICS Nation'} Public Portal
          </h4>
          <p className="text-[11px] text-slate-600 font-medium line-clamp-2 mt-0.5">
            {isConfigured ? (activeRuleset?.scheme_name || activeNation?.scheme_name || 'Statutory Scheme') : 'Jurisdiction Unconfigured'}
          </p>
        </div>

        <div className="pt-2 border-t border-emerald-200/60 flex items-center justify-between text-[11px]">
          <span className="text-emerald-800 font-medium">Languages:</span>
          <span className="font-bold text-emerald-900 uppercase font-mono text-[10px]">
            {(activeNation?.supported_languages || ['en']).join(', ')}
          </span>
        </div>
      </div>

      {/* Nav Navigation */}
      <div className="space-y-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3">
          Citizen Services
        </span>

        <Link
          href="/submit"
          onClick={closeSidebar}
          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all apple-press ${
            pathname === '/submit'
              ? 'bg-emerald-600 text-white shadow-xs font-bold'
              : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Submit Representation</span>
        </Link>

        <Link
          href="/dashboard"
          onClick={closeSidebar}
          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all apple-press ${
            pathname === '/dashboard'
              ? 'bg-primary text-white shadow-xs font-bold'
              : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Government Priority Board</span>
        </Link>
      </div>

      {/* Quick Template Presets */}
      {samples && samples.length > 0 && onSelectSample && (
        <div className="space-y-2">
          <div className="flex items-center justify-between px-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Quick Load Scenarios
            </span>
            <span className="text-[10px] text-primary font-bold">Click to load</span>
          </div>

          <div className="space-y-1.5">
            {samples.map((s, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  onSelectSample(s);
                  closeSidebar();
                }}
                className="w-full text-left p-2.5 rounded-2xl border border-slate-200/80 bg-slate-50 hover:bg-emerald-50/60 hover:border-emerald-300 transition-all apple-press group cursor-pointer text-xs"
              >
                <div className="flex items-center justify-between font-bold text-slate-800 group-hover:text-emerald-900">
                  <span className="line-clamp-1">{s.label}</span>
                  <span className="text-[10px] font-medium text-slate-500 bg-white px-2 py-0.5 rounded-full border border-slate-200">
                    {s.channel}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5 font-mono">
                  {s.district}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Citizen Rights & Non-Negotiable Rules */}
      <div className="p-4 rounded-3xl bg-slate-50 border border-slate-200/80 text-xs space-y-2">
        <div className="flex items-center gap-1.5 font-bold text-slate-900">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>Citizen Intake Standards</span>
        </div>
        <ul className="text-[11px] text-slate-600 space-y-1 list-disc list-inside leading-relaxed">
          <li>Public & community utilities only</li>
          <li>Multilingual translation preserved</li>
          <li>Full statutory citation audit trace</li>
          <li>Equal priority weighting algorithm</li>
        </ul>
      </div>

      {/* AI Transparency */}
      <div className="p-4 rounded-3xl bg-amber-50 border border-amber-200/80 text-xs space-y-1.5 shadow-2xs">
        <div className="flex items-center gap-1.5 font-bold text-amber-900">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>Gemini AI Provenance</span>
        </div>
        <p className="text-[11px] text-amber-800 leading-snug">
          AI translates and extracts structured entities. Final work sanctioning is performed exclusively by authorized planning officials.
        </p>
      </div>
    </div>
  );

  const bottomDisclaimer = (
    <div className="p-4 border-t border-slate-200/80 bg-slate-50/60 text-center space-y-1.5 shrink-0">
      <p className="text-[10px] text-slate-400 font-medium">
        Concord BRICS Citizen Interface
      </p>
      <span className="inline-block text-[9px] uppercase tracking-wider font-mono px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
        Public Transparency
      </span>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Separated Citizen Sidebar Card */}
      <aside className="hidden lg:flex flex-col w-72 shrink-0 rounded-3xl bg-white border border-slate-200/90 shadow-sm sticky top-[96px] h-[calc(100vh-120px)] overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 sidebar-scrollbar">
          {sidebarContent}
        </div>
        {bottomDisclaimer}
      </aside>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs lg:hidden transition-opacity"
        />
      )}

      {/* Mobile Slide-out Drawer */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-white border-r border-slate-200 flex flex-col justify-between lg:hidden transition-transform duration-300 ease-in-out shadow-2xl overflow-hidden ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 border-b border-slate-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white font-black text-base shadow-xs">
              C
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight text-slate-900 block">
                CONCORD
              </span>
              <span className="text-[10px] text-emerald-700 font-bold">Citizen Portal</span>
            </div>
          </div>
          <button
            onClick={closeSidebar}
            className="p-1.5 rounded-xl text-slate-500 hover:bg-slate-100 apple-press cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 sidebar-scrollbar">
          {sidebarContent}
        </div>

        {bottomDisclaimer}
      </aside>
    </>
  );
}
