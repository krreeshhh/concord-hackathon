'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useNation } from '@/contexts/NationContext';
import { CitizenRequest, DashboardStats } from '@/types';
import { fetchRequests, fetchDashboardStats } from '@/lib/api';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { KPICard } from '@/components/KPICard';
import { HotspotMap } from '@/components/HotspotMap';
import { QuotaEquityPanel } from '@/components/QuotaEquityPanel';
import { FundUtilizationPanel } from '@/components/FundUtilizationPanel';
import { SourceBadge } from '@/components/SourceBadge';
import { EligibilityBadge } from '@/components/EligibilityBadge';
import { NationBadge } from '@/components/NationBadge';
import { KPICardSkeleton, TableRowSkeleton, MapSkeleton } from '@/components/SkeletonLoaders';
import { 
  FileStack, 
  CheckCircle2, 
  TrendingUp, 
  Wallet, 
  Search, 
  ExternalLink, 
  RefreshCw,
  Users
} from 'lucide-react';

export default function DashboardPage() {
  const { activeNation, activeRuleset, activeDistrict, setActiveDistrict, districts, isConfigured } = useNation();

  const [requests, setRequests] = useState<CitizenRequest[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [sortField, setSortField] = useState<'priority' | 'cost' | 'date'>('priority');

  const loadData = async () => {
    setLoading(true);
    try {
      const [reqData, statsData] = await Promise.all([
        fetchRequests(activeNation.country_code, activeDistrict),
        fetchDashboardStats(activeNation.country_code)
      ]);
      setRequests(reqData);
      setStats(statsData);
    } catch (err) {
      console.error('Error loading dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [activeNation.country_code, activeDistrict]);

  const filteredRequests = requests.filter(r => {
    const matchesSearch = 
      r.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.extracted.summary || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.raw_text || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.extracted.request_type || '').toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || r.eligibility === statusFilter || r.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const sortedRequests = [...filteredRequests].sort((a, b) => {
    if (sortField === 'priority') return b.priority_score - a.priority_score;
    if (sortField === 'cost') return (b.extracted.estimated_cost || 0) - (a.extracted.estimated_cost || 0);
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex flex-col font-sans">
      <Header />

      <div className="flex-1 flex max-w-[1760px] w-full mx-auto gap-6 px-4 sm:px-6 lg:px-8 py-5">
        <Sidebar />

        <main className="flex-1 p-5 sm:p-6 lg:p-8 space-y-8 min-w-0 bg-white rounded-3xl border border-slate-200/80 shadow-2xs">
          {/* Top Bar Header & Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Government Office Workspace
                </h1>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-50 text-primary border border-sky-200">
                  {activeNation.flag_emoji} {activeNation.country_name}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 font-medium">
                {isConfigured 
                  ? `Statutory Scheme: ${activeRuleset?.scheme_name || activeNation?.scheme_name || 'MPLADS (Member of Parliament Local Area Development Scheme)'}${activeRuleset?.authority ? ` (${activeRuleset.authority})` : ''}`
                  : `Jurisdiction ruleset is currently unconfigured. Open-data templates pending integration.`}
              </p>
            </div>

            {/* District & Refresh Filters */}
            <div className="flex items-center gap-2.5">
              <select
                value={activeDistrict}
                onChange={(e) => setActiveDistrict(e.target.value)}
                className="text-xs font-semibold px-3.5 py-2 rounded-2xl border border-slate-200 bg-white text-slate-800 shadow-2xs focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none cursor-pointer apple-press"
              >
                <option value="ALL">All Districts ({activeNation.country_name})</option>
                {districts.map((d, i) => (
                  <option key={i} value={d}>{d}</option>
                ))}
              </select>

              <button
                onClick={loadData}
                className="p-2 rounded-2xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-all cursor-pointer shadow-2xs apple-press"
                title="Refresh Pipeline"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {/* 4 Animated KPI Cards in Pure White */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {loading && !stats ? (
              <>
                <KPICardSkeleton />
                <KPICardSkeleton />
                <KPICardSkeleton />
                <KPICardSkeleton />
              </>
            ) : (
              <>
                <KPICard
                  title="Total Representations"
                  value={stats?.total_requests ?? requests.length}
                  icon={FileStack}
                  subtext="Ingested via text, voice & portals"
                  color="primary"
                />
                <KPICard
                  title="Eligible & Ready Works"
                  value={stats?.eligible_works ?? requests.filter(r => r.eligibility === 'eligible').length}
                  icon={CheckCircle2}
                  subtext="100% statutory guidelines compliant"
                  color="emerald"
                />
                <KPICard
                  title="Avg Priority Index"
                  value={stats?.avg_priority_score ?? 78.5}
                  suffix="/ 100"
                  icon={TrendingUp}
                  subtext="Deterministic multi-factor score"
                  color="sky"
                />
                <KPICard
                  title="Fund Utilization"
                  value={isConfigured ? (stats?.budget_utilization_pct !== null ? `${stats?.budget_utilization_pct}%` : '0%') : '—'}
                  icon={Wallet}
                  subtext={isConfigured ? `Cap: ${activeRuleset?.budget_cap_formatted}` : 'Cap: No Ruleset Configured'}
                  color="amber"
                />
              </>
            )}
          </div>

          {/* Hotspot Map (2/3) + Side Panels (1/3) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            <div className="lg:col-span-2 flex flex-col space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Geospatial Demand Hotspot Map ({activeNation.country_name})</span>
                </div>
                <span className="text-[11px] text-slate-400 font-medium">
                  Click pins to view bilingual summary & audit trace
                </span>
              </div>

              <div className="flex-1 w-full min-h-[520px] flex flex-col">
                {loading ? (
                  <MapSkeleton />
                ) : (
                  <HotspotMap requests={requests} />
                )}
              </div>
            </div>

            <div className="space-y-6 flex flex-col justify-between">
              <QuotaEquityPanel />
              <FundUtilizationPanel requests={requests} />
            </div>
          </div>

          {/* Ranked Requests Table Section with Pure White Elevation */}
          <div className="p-6 sm:p-7 rounded-3xl border border-slate-200/90 bg-white shadow-2xs space-y-5">
            {/* Table Header Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                  Deterministic Priority Pipeline
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  All requests ranked strictly by verifiable demand deficit, beneficiaries, and statutory citations
                </p>
              </div>

              {/* Search & Filter Bar */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search by ID, scope, village..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-3 py-2 text-xs rounded-2xl border border-slate-200 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-48 sm:w-60 font-medium"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="text-xs font-semibold px-3 py-2 rounded-2xl border border-slate-200 bg-white text-slate-800 cursor-pointer apple-press shadow-2xs focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
                >
                  <option value="ALL">All Audit States</option>
                  <option value="eligible">Eligible Only</option>
                  <option value="needs_review">Needs Review</option>
                  <option value="ineligible">Ineligible</option>
                  <option value="approved">Approved by Officer</option>
                  <option value="pending_review">Pending Review</option>
                </select>

                <select
                  value={sortField}
                  onChange={(e) => setSortField(e.target.value as any)}
                  className="text-xs font-semibold px-3 py-2 rounded-2xl border border-slate-200 bg-white text-slate-800 cursor-pointer apple-press shadow-2xs focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
                >
                  <option value="priority">Sort: Priority Score (High to Low)</option>
                  <option value="cost">Sort: Estimated Cost</option>
                  <option value="date">Sort: Ingestion Date</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-[11px] uppercase font-bold text-slate-400 tracking-wider">
                    <th className="p-3.5">Rank</th>
                    <th className="p-3.5">ID / Channel</th>
                    <th className="p-3.5">Project Summary & Beneficiaries</th>
                    <th className="p-3.5">Jurisdiction</th>
                    <th className="p-3.5">Ruleset Audit</th>
                    <th className="p-3.5">Est. Cost</th>
                    <th className="p-3.5">Score</th>
                    <th className="p-3.5">Human Status</th>
                    <th className="p-3.5 text-right">Audit Trace</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loading ? (
                    <>
                      <TableRowSkeleton />
                      <TableRowSkeleton />
                      <TableRowSkeleton />
                      <TableRowSkeleton />
                    </>
                  ) : sortedRequests.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="p-8 text-center text-slate-500 font-medium">
                        No citizen requests found matching the active filters.
                      </td>
                    </tr>
                  ) : (
                    sortedRequests.map((req, idx) => (
                      <tr 
                        key={req.id}
                        className="hover:bg-slate-50/80 transition-colors group"
                      >
                        {/* Rank Badge */}
                        <td className="p-3.5 font-bold">
                          <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs ${
                            idx === 0 
                              ? 'bg-amber-500 text-white font-black ring-2 ring-amber-200' 
                              : idx === 1 
                              ? 'bg-slate-300 text-slate-900 font-bold'
                              : idx === 2
                              ? 'bg-amber-700 text-white font-bold'
                              : 'text-slate-400 font-medium'
                          }`}>
                            {idx + 1}
                          </span>
                        </td>

                        {/* ID / Channel */}
                        <td className="p-3.5 space-y-1">
                          <span className="font-mono font-bold text-slate-900 block">
                            {req.id}
                          </span>
                          <SourceBadge channel={req.channel} size="sm" />
                        </td>

                        {/* Project Summary */}
                        <td className="p-3.5 max-w-sm space-y-1">
                          <div className="font-bold text-slate-900 line-clamp-1">
                            {req.extracted.request_type}
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-2 leading-tight font-normal">
                            {req.extracted.summary || req.raw_text}
                          </p>
                          <div className="flex items-center gap-2 pt-0.5 text-[10px] text-slate-400 font-medium">
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3 text-slate-400" />
                              {req.extracted.people_affected?.toLocaleString() || 500} Citizens
                            </span>
                            {req.is_duplicate && (
                              <span className="text-primary font-semibold">
                                • {req.duplicate_count} Recurring
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Jurisdiction */}
                        <td className="p-3.5 space-y-0.5">
                          <NationBadge countryCode={req.nation_code} size="sm" />
                          <div className="text-[10px] text-slate-500 truncate max-w-[140px] font-medium">
                            {req.district}
                          </div>
                        </td>

                        {/* Eligibility Badge */}
                        <td className="p-3.5">
                          <EligibilityBadge status={req.eligibility} size="sm" />
                        </td>

                        {/* Cost */}
                        <td className="p-3.5 font-mono font-bold text-slate-800 whitespace-nowrap">
                          {req.extracted.country_code === 'ZAF' ? 'R' : '₹'} {req.extracted.estimated_cost?.toLocaleString() || '0'}
                        </td>

                        {/* Priority Score Pill */}
                        <td className="p-3.5">
                          <span className={`inline-flex items-center justify-center px-2.5 py-1 rounded-full font-black text-xs ${
                            req.priority_score >= 80 
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : req.priority_score >= 50
                              ? 'bg-sky-50 text-sky-800 border border-sky-200'
                              : 'bg-slate-100 text-slate-600'
                          }`}>
                            {req.priority_score}
                          </span>
                        </td>

                        {/* Human Status */}
                        <td className="p-3.5">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                            req.status === 'approved'
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : req.status === 'rejected'
                              ? 'bg-rose-50 text-rose-800 border border-rose-200'
                              : req.status === 'deferred'
                              ? 'bg-amber-50 text-amber-800 border border-amber-200'
                              : 'bg-slate-100 text-slate-600'
                          }`}>
                            {req.status.replace('_', ' ')}
                          </span>
                        </td>

                        {/* Action Link */}
                        <td className="p-3.5 text-right">
                          <Link
                            href={`/request/${req.id}`}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold text-xs bg-primary text-white hover:bg-primary/90 transition-all shadow-2xs apple-press"
                          >
                            <span>Audit Trace</span>
                            <ExternalLink className="w-3 h-3" />
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
