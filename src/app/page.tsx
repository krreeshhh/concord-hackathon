'use client';

import React from 'react';
import Link from 'next/link';
import { useNation } from '@/contexts/NationContext';
import { Header } from '@/components/Header';
import { 
  Building2, 
  UserCircle2, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  Globe2, 
  Layers, 
  Calculator, 
  FileSearch,
  Scale,
  FilePlus
} from 'lucide-react';

export default function HomePage() {
  const { nations, activeNation, setActiveNationCode } = useNation();

  return (
    <div className="min-h-screen bg-slate-50/40 text-slate-900 flex flex-col font-sans">
      <Header />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-6 sm:px-10 md:px-16 lg:px-20 py-10 space-y-12">
        {/* Hero Section with Apple-Style Display Typography */}
        <div className="text-center max-w-4xl mx-auto space-y-5 pt-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 text-primary text-xs font-bold border border-sky-200 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            <span>Build with AI Hackathon • Track 1: Building for Resilience</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.08]">
            Cross-Border Citizen Infrastructure Intelligence
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed font-normal">
            Concord turns fragmented citizen development requests — in any BRICS language, checked against any BRICS nation&apos;s own infrastructure rules — into a ranked, evidence-backed shortlist a government office can act on.
          </p>

          {/* Non-Negotiable Human In The Loop Highlight */}
          <div className="p-4.5 rounded-3xl bg-slate-50 border border-slate-200 flex items-center justify-center gap-3 text-xs font-semibold text-slate-700 shadow-2xs">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>
              <strong className="text-slate-900">Core Sovereign Governance Rule:</strong> No AI in Concord can ever accept or reject a request. Every output is a citation-backed flag; humans make all determinations.
            </span>
          </div>
        </div>

        {/* BRICS 11-Nation Harmonization Strip with Capsule Aesthetic */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
              <Globe2 className="w-4 h-4 text-primary" />
              <span>BRICS Policy Harmonization Registry (11 Nations)</span>
            </div>
            <span className="text-[11px] text-slate-400 font-medium">
              Select jurisdiction to switch active ruleset & baseline data
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
            {nations.map((nation) => {
              const isSelected = activeNation.country_code === nation.country_code;
              const isActive = nation.status === 'active';

              return (
                <button
                  key={nation.country_code}
                  onClick={() => setActiveNationCode(nation.country_code)}
                  className={`p-3.5 rounded-2xl border text-left transition-all duration-200 apple-press cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#065A82] text-white border-[#065A82] shadow-md scale-[1.02] ring-2 ring-[#065A82]/25'
                      : isActive
                      ? 'bg-white text-slate-900 border-slate-200 hover:border-[#065A82]/50 hover:bg-slate-50/70 hover:shadow-xs'
                      : 'bg-slate-50/80 text-slate-700 border-slate-200/80 hover:border-slate-300 hover:bg-white hover:shadow-2xs'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xl font-bold leading-none">{nation.flag_emoji || nation.country_code}</span>
                    <span
                      className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                        isSelected
                          ? 'bg-white/20 text-white border border-white/30 backdrop-blur-xs'
                          : isActive
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {isActive ? 'Active Rules' : 'Pending'}
                    </span>
                  </div>

                  <div>
                    <div className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                      {nation.country_name}
                    </div>
                    <div className={`text-[10px] truncate font-medium ${isSelected ? 'text-sky-100' : 'text-slate-500'}`}>
                      {isActive ? (nation.country_code === 'IND' ? 'MPLADS Ruleset' : 'MIG Framework') : 'Config Pending'}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Role Cards Grid — Balanced 2-Column Hero Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Card 1: Government Office Workspace */}
          <Link
            href="/dashboard"
            className="group p-8 rounded-3xl border border-slate-200/90 bg-white hover:border-primary/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 apple-press flex flex-col justify-between shadow-2xs"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 text-primary border border-sky-100 flex items-center justify-center group-hover:scale-105 transition-transform shadow-2xs">
                <Building2 className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight group-hover:text-primary transition-colors">
                    Government Workspace
                  </h3>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                    Nodal Office
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Interactive geospatial dashboard with animated KPIs, statutory equity quotas (SC/ST & Indigent), fund utilization monitoring, and the official non-delegable human approval console.
                </p>
              </div>
            </div>

            <div className="pt-6 flex items-center gap-2 text-xs font-bold text-primary group-hover:translate-x-1.5 transition-transform">
              <span>Enter Decision Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>

          {/* Card 2: Citizen Public Submission Portal */}
          <Link
            href="/submit"
            className="group p-8 rounded-3xl border border-slate-200/90 bg-white hover:border-emerald-500/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 apple-press flex flex-col justify-between shadow-2xs"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center group-hover:scale-105 transition-transform shadow-2xs">
                <UserCircle2 className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight group-hover:text-emerald-700 transition-colors">
                    Citizen Public Portal
                  </h3>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    Multilingual
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Submit community development grievances via text or voice in any BRICS language. Watch the live 5-stage pipeline extract parameters and cite national statutory rules in real time.
                </p>
              </div>
            </div>

            <div className="pt-6 flex items-center gap-2 text-xs font-bold text-emerald-600 group-hover:translate-x-1.5 transition-transform">
              <span>Submit Citizen Request</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>
        </div>

        {/* 7-Stage Architectural Integrity Banner */}
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
              End-to-End Statutory Pipeline Architecture
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Seamlessly swap national statutory guidelines without altering a single line of backend routing or frontend presentation
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {[
              { num: 1, title: 'Intake', desc: 'Omni-channel capture', icon: FilePlus },
              { num: 2, title: 'Normalization', desc: 'Cloud Translation', icon: Globe2 },
              { num: 3, title: 'Extraction', desc: 'Gemini 2.5 Flash', icon: Sparkles, isAi: true },
              { num: 4, title: 'Deduplication', desc: 'TF-IDF Clustering', icon: Layers },
              { num: 5, title: 'Evidence', desc: 'Baseline Datasets', icon: FileSearch },
              { num: 6, title: 'Ruleset Engine', desc: 'Pluggable Config', icon: Scale },
              { num: 7, title: 'Ranking', desc: 'Deterministic Formula', icon: Calculator }
            ].map((step) => {
              return (
                <div key={step.num} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5 text-center shadow-2xs hover:bg-white hover:border-slate-300 hover:shadow-xs transition-all">
                  <div className="w-7 h-7 mx-auto rounded-full bg-sky-50 text-primary border border-sky-200 flex items-center justify-center text-xs font-bold">
                    {step.num}
                  </div>
                  <div className="font-bold text-xs text-slate-900">{step.title}</div>
                  <div className="text-[10px] text-slate-500 leading-tight">{step.desc}</div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 py-6 text-center text-xs text-slate-500 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20 flex flex-col sm:flex-row items-center justify-between gap-2 font-medium">
          <span>Concord • Built for Build with AI Hackathon 2026</span>
          <span className="text-slate-400">Track 1: Building for Resilience</span>
        </div>
      </footer>
    </div>
  );
}
