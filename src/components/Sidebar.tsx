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
  FileCheck2,
  BarChart3
} from 'lucide-react';

export function Sidebar() {
  const pathname = usePathname();
  const { activeNation, activeRuleset, isConfigured } = useNation();
  const { isOpen, closeSidebar } = useSidebar();

  const navItems = [
    { label: 'Overview & Priority Pipeline', href: '/dashboard', icon: Building2 },
    { label: 'Public Citizen Intake', href: '/submit', icon: Users }
  ];

  const sidebarContent = (
    <div className="space-y-6">
      {/* Active Jurisdiction Profile Card */}
      <div className="p-4.5 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-2.5 shadow-2xs">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Active Jurisdiction
          </span>
          <span className="text-xl">{activeNation?.flag_emoji || '🌐'}</span>
        </div>

        <div>
          <h4 className="text-sm font-extrabold text-slate-900 leading-snug">
            {activeNation?.country_name || 'National'} Planning Directorate
          </h4>
          <p className="text-[11px] text-slate-500 font-mono">
            {isConfigured ? (activeRuleset?.scheme_code || activeNation?.country_code + ' Scheme') : 'Config Pending'}
          </p>
        </div>

        <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-[11px]">
          <span className="text-slate-500 font-medium">Statutory Rules:</span>
          <span className={`font-bold ${isConfigured ? 'text-emerald-700' : 'text-amber-700'}`}>
            {isConfigured ? 'Active (Loaded)' : 'Unconfigured'}
          </span>
        </div>
      </div>

      {/* Nav Links */}
      <div className="space-y-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3">
          Government Workspaces
        </span>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeSidebar}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all apple-press ${
                isActive
                  ? 'bg-primary text-white shadow-xs font-bold'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>

      {/* Quick Metrics & Governance Indicator */}
      <div className="p-4 rounded-3xl bg-sky-50/60 border border-sky-200/70 text-xs space-y-2">
        <div className="flex items-center gap-1.5 font-bold text-sky-950">
          <FileCheck2 className="w-3.5 h-3.5 text-primary" />
          <span>Statutory Alignment</span>
        </div>
        <p className="text-[11px] text-sky-900 leading-snug">
          Multi-nation rulesets mapped to official statutory norms with RAG verification.
        </p>
      </div>

      {/* AI Integration Highlight */}
      <div className="p-4 rounded-3xl bg-amber-50 border border-amber-200/80 text-xs space-y-1.5 shadow-2xs">
        <div className="flex items-center gap-1.5 font-bold text-amber-900">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>Google AI Integration</span>
        </div>
        <p className="text-[11px] text-amber-800 leading-snug">
          Multilingual extraction & ruleset citations via Gemini 2.5 Flash. Rankings remain strictly deterministic.
        </p>
      </div>
    </div>
  );

  const bottomDisclaimer = (
    <div className="p-4 border-t border-slate-200/80 bg-slate-50/60 text-center space-y-1.5 shrink-0">
      <p className="text-[10px] text-slate-400 font-medium">
        Concord Hackathon Prototype • Track 1: Resilience
      </p>
      <span className="inline-block text-[9px] uppercase tracking-wider font-mono px-2.5 py-0.5 rounded-full bg-slate-200/80 text-slate-700 font-bold">
        Human-in-the-Loop Active
      </span>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Separated Sidebar Card */}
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
            <div className="w-8 h-8 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-black text-base shadow-xs">
              C
            </div>
            <span className="font-extrabold text-base tracking-tight text-slate-900">
              CONCORD
            </span>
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
