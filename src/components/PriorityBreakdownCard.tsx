'use client';

import React from 'react';
import { ComponentScores } from '@/types';
import { Calculator } from 'lucide-react';

interface PriorityBreakdownCardProps {
  scores?: ComponentScores;
  priorityScore: number;
  eligibility: string;
}

export function PriorityBreakdownCard({ scores, priorityScore, eligibility }: PriorityBreakdownCardProps) {
  const s = scores || {
    eligibility_multiplier: eligibility === 'eligible' ? 1.0 : eligibility === 'needs_review' ? 0.5 : 0.0,
    evidence_score: 85.0,
    people_affected_score: 45.0,
    cost_efficiency_score: 75.0,
    equity_bonus: 10.0,
    total_raw_score: priorityScore
  };

  return (
    <div className="p-6 sm:p-7 rounded-3xl border border-slate-200/90 bg-white shadow-2xs space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 rounded-2xl bg-sky-50 text-primary border border-sky-200 shadow-2xs">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 tracking-tight">
              Deterministic Priority Mathematical Formulation
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Universal multi-factor formula • Identical across all BRICS jurisdictions
            </p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Final Priority Score</span>
          <span className="text-2xl sm:text-3xl font-black text-primary tracking-tight">
            {priorityScore} / 100
          </span>
        </div>
      </div>

      {/* Formula visual explanation */}
      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-800 shadow-2xs">
        <span className="font-bold text-primary">Priority</span> = M_elig × [(0.35 × S_evi) + (0.30 × S_pop) + (0.25 × S_cost) + (0.10 × S_dup) + B_equity]
      </div>

      {/* Breakdown Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {/* Multiplier */}
        <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Multiplier (M_elig)
          </span>
          <span className="text-lg font-black text-slate-900 block">
            × {s.eligibility_multiplier}
          </span>
          <span className="text-[10px] text-slate-500 font-medium block">
            {s.eligibility_multiplier === 1.0 ? '100% (Eligible)' : s.eligibility_multiplier === 0.5 ? '50% (Needs Review)' : '0% (Ineligible)'}
          </span>
        </div>

        {/* Evidence */}
        <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Demand Evidence (35%)
          </span>
          <span className="text-lg font-black text-slate-900 block">
            {s.evidence_score} <span className="text-xs text-slate-400 font-normal">pts</span>
          </span>
          <span className="text-[10px] text-slate-500 font-medium block">
            Official deficit correlation
          </span>
        </div>

        {/* Population */}
        <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Beneficiaries (30%)
          </span>
          <span className="text-lg font-black text-slate-900 block">
            {s.people_affected_score} <span className="text-xs text-slate-400 font-normal">pts</span>
          </span>
          <span className="text-[10px] text-slate-500 font-medium block">
            Citizens directly served
          </span>
        </div>

        {/* Cost Efficiency */}
        <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Cost Efficiency (25%)
          </span>
          <span className="text-lg font-black text-slate-900 block">
            {s.cost_efficiency_score} <span className="text-xs text-slate-400 font-normal">pts</span>
          </span>
          <span className="text-[10px] text-slate-500 font-medium block">
            Per-capita outlay ratio
          </span>
        </div>

        {/* Equity Bonus */}
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 space-y-1 shadow-2xs">
          <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
            Equity Quota Bonus
          </span>
          <span className="text-lg font-black text-amber-700 block">
            +{s.equity_bonus} <span className="text-xs font-normal">pts</span>
          </span>
          <span className="text-[10px] text-amber-700 font-medium block">
            SC/ST / Indigent target
          </span>
        </div>
      </div>
    </div>
  );
}
