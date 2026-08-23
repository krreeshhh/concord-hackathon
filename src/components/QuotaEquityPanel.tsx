'use client';

import React from 'react';
import { useNation } from '@/contexts/NationContext';
import { Scale, Info } from 'lucide-react';

export function QuotaEquityPanel() {
  const { activeRuleset, activeNation, isConfigured } = useNation();
  const equityCategories = activeRuleset?.equity_categories;

  return (
    <div className="p-5 rounded-3xl border border-slate-200/90 bg-white shadow-2xs">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-2xl bg-orange-50 text-orange-700 border border-orange-200 shadow-2xs">
            <Scale className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Statutory Equity & Quotas
            </h3>
            <p className="text-[11px] text-slate-500 font-medium">
              {activeNation.country_name} • {activeRuleset?.scheme_code || 'National Scheme'}
            </p>
          </div>
        </div>
      </div>

      {!isConfigured || !equityCategories || equityCategories.length === 0 ? (
        <div className="py-6 px-4 rounded-2xl bg-slate-50 border border-dashed border-slate-200 text-center space-y-2">
          <Info className="w-5 h-5 mx-auto text-slate-400" />
          <p className="text-xs font-semibold text-slate-700">
            No Equity Quotas Configured
          </p>
          <p className="text-[11px] text-slate-500 max-w-xs mx-auto">
            The statutory ruleset for {activeNation.country_name} does not specify mandatory reservation quotas.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {equityCategories.map((cat, idx) => (
            <div key={idx} className="space-y-1.5 p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">
                  {cat.name}
                </span>
                <span className="font-extrabold text-primary">
                  Min {cat.target_pct}%
                </span>
              </div>

              {/* iOS-Style Pill Meter */}
              <div className="w-full h-2 rounded-full bg-slate-200/80 overflow-hidden">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-primary to-sky-500 transition-all duration-700"
                  style={{ width: `${Math.min(100, cat.target_pct * 2.5)}%` }}
                />
              </div>

              <p className="text-[10px] text-slate-500 leading-snug">
                {cat.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
