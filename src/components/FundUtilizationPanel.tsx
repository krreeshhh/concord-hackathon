'use client';

import React from 'react';
import { useNation } from '@/contexts/NationContext';
import { CitizenRequest } from '@/types';
import { Wallet, PieChart } from 'lucide-react';

interface FundUtilizationPanelProps {
  requests: CitizenRequest[];
}

export function FundUtilizationPanel({ requests }: FundUtilizationPanelProps) {
  const { activeRuleset, activeNation, isConfigured } = useNation();

  const currency = activeRuleset?.currency_symbol || '₹';
  const budgetCap = activeRuleset?.budget_cap || 50000000;

  const eligibleRequests = requests.filter(r => r.eligibility === 'eligible');
  const eligibleSpend = eligibleRequests.reduce((acc, r) => acc + (r.extracted.estimated_cost || 0), 0);
  const approvedSpend = requests.filter(r => r.status === 'approved').reduce((acc, r) => acc + (r.extracted.estimated_cost || 0), 0);
  const utilizationPct = budgetCap > 0 ? Math.min(100, Math.round((eligibleSpend / budgetCap) * 100)) : 0;

  const sectorCounts: Record<string, number> = {};
  requests.forEach(r => {
    const cat = r.extracted.category || 'Other';
    sectorCounts[cat] = (sectorCounts[cat] || 0) + 1;
  });

  const totalReqs = requests.length || 1;

  return (
    <div className="p-5 rounded-3xl border border-slate-200/90 bg-white shadow-2xs space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-2xl bg-sky-50 text-primary border border-sky-200 shadow-2xs">
            <Wallet className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Statutory Fund Utilization
            </h3>
            <p className="text-[11px] text-slate-500 font-medium">
              {isConfigured ? activeRuleset?.budget_cap_formatted : 'Cap Pending'}
            </p>
          </div>
        </div>
      </div>

      {/* Spend vs Cap Card */}
      <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500 font-medium">Recommended Pipeline:</span>
          <span className="font-extrabold text-slate-900">
            {currency} {eligibleSpend.toLocaleString()}
          </span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500 font-medium">Officially Sanctioned:</span>
          <span className="font-extrabold text-emerald-700">
            {currency} {approvedSpend.toLocaleString()}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 rounded-full bg-slate-200/80 overflow-hidden mt-2">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 transition-all duration-700"
            style={{ width: `${utilizationPct}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-slate-500 font-semibold pt-0.5">
          <span>{utilizationPct}% of Cap Allocated</span>
          <span>Balance: {currency} {Math.max(0, budgetCap - eligibleSpend).toLocaleString()}</span>
        </div>
      </div>

      {/* Sector Breakdown */}
      <div className="space-y-2.5 pt-1">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
          <PieChart className="w-3.5 h-3.5 text-primary" />
          <span>Ingested Sector Distribution</span>
        </div>

        <div className="space-y-2">
          {Object.entries(sectorCounts).map(([sector, count], idx) => {
            const pct = Math.round((count / totalReqs) * 100);
            return (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-600 truncate max-w-[180px] font-medium">{sector}</span>
                  <span className="font-bold text-slate-800">{count} ({pct}%)</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-primary/80 transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
