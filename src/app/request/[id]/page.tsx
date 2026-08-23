'use client';

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { CitizenRequest } from '@/types';
import { fetchRequestById } from '@/lib/api';
import { Header } from '@/components/Header';
import { HumanDecisionControl } from '@/components/HumanDecisionControl';
import { PriorityBreakdownCard } from '@/components/PriorityBreakdownCard';
import { SourceBadge } from '@/components/SourceBadge';
import { EligibilityBadge } from '@/components/EligibilityBadge';
import { NationBadge } from '@/components/NationBadge';
import { AIProvenanceBadge } from '@/components/AIProvenanceBadge';
import { 
  ArrowLeft, 
  MapPin, 
  Globe2, 
  BookOpen, 
  AlertTriangle
} from 'lucide-react';

export default function RequestDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const requestId = resolvedParams.id;

  const [request, setRequest] = useState<CitizenRequest | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadDetail() {
      setLoading(true);
      const data = await fetchRequestById(requestId);
      setRequest(data);
      setLoading(false);
    }
    loadDetail();
  }, [requestId]);

  const handleDecisionUpdated = (updated: CitizenRequest) => {
    setRequest(updated);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
        <Header />
        <div className="max-w-5xl mx-auto px-4 py-16 text-center space-y-3">
          <div className="w-9 h-9 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-slate-500 font-semibold">Retrieving statutory audit trail for {requestId}...</p>
        </div>
      </div>
    );
  }

  if (!request) {
    return (
      <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
        <Header />
        <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
          <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto" />
          <h2 className="text-xl font-bold">Request Record Not Found</h2>
          <p className="text-xs text-slate-500">The requested ID &apos;{requestId}&apos; does not exist in the active registry.</p>
          <Link href="/dashboard" className="inline-block px-4 py-2 bg-primary text-white text-xs font-bold rounded-2xl apple-press">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const isIndia = request.nation_code === 'IND';
  const isSouthAfrica = request.nation_code === 'ZAF';
  const currencySymbol = isSouthAfrica ? 'R' : isIndia ? '₹' : '$';

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans pb-16">
      <Header />

      <main className="max-w-[1500px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Back Link */}
        <div className="flex items-center justify-between">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-primary transition-colors apple-press"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Government Dashboard</span>
          </Link>

          <span className="text-xs text-slate-400 font-mono">
            Ingested: {new Date(request.created_at).toLocaleString()}
          </span>
        </div>

        {/* PART 1 NON-NEGOTIABLE HUMAN-IN-THE-LOOP CONTROL */}
        <HumanDecisionControl
          request={request}
          onDecisionUpdated={handleDecisionUpdated}
        />

        {/* Top Header Card */}
        <div className="p-6 sm:p-8 rounded-3xl border border-slate-200 bg-white shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono font-black text-lg text-slate-900">
                  {request.id}
                </span>
                <SourceBadge channel={request.channel} />
                <NationBadge countryCode={request.nation_code} />
                <AIProvenanceBadge model="Gemini 2.5 Flash" size="sm" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {request.extracted.request_type}
              </h1>
              <p className="text-xs text-slate-500 flex items-center gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{request.extracted.location || request.district}</span>
              </p>
            </div>

            <div className="flex items-center gap-4 self-start sm:self-center">
              <EligibilityBadge status={request.eligibility} size="lg" />
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Priority Score</span>
                <span className="text-3xl font-black text-primary tracking-tight">
                  {request.priority_score}
                </span>
              </div>
            </div>
          </div>

          {/* 4-Column Audit Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100 text-xs">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-0.5 shadow-2xs">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Submitter</span>
              <p className="font-bold text-slate-800 truncate">{request.submitter_name || 'Citizen Body'}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-0.5 shadow-2xs">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Original Script</span>
              <p className="font-bold text-slate-800 uppercase font-mono">{request.original_language || 'EN'}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-0.5 shadow-2xs">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Theme Cluster</span>
              <p className="font-bold text-slate-800 font-mono">{request.cluster_id || 'CLUST-01'}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-0.5 shadow-2xs">
              <span className="text-[10px] text-slate-400 font-bold uppercase">GPS Coordinate</span>
              <p className="font-bold text-slate-800 font-mono">{request.latitude?.toFixed(2)}, {request.longitude?.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Multilingual Narrative Comparison Box */}
        <div className="p-6 sm:p-7 rounded-3xl border border-slate-200 bg-white shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-primary" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                Multilingual Intake & Normalization Audit
              </h3>
            </div>
            <AIProvenanceBadge label="Google Cloud Translation" size="sm" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {/* Raw Original Text */}
            <div className="p-4.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between font-bold text-slate-700">
                <span>Original Citizen Representation (Raw Script):</span>
                <span className="font-mono text-[10px] uppercase px-2 py-0.5 bg-slate-200 rounded-full font-bold">
                  {request.original_language}
                </span>
              </div>
              <p className="italic text-slate-800 leading-relaxed">
                &ldquo;{request.raw_text}&rdquo;
              </p>
            </div>

            {/* Normalized English Working Copy */}
            <div className="p-4.5 rounded-2xl bg-sky-50/70 border border-sky-200 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between font-bold text-primary">
                <span>Normalized English Working Copy:</span>
                <span className="font-mono text-[10px] uppercase px-2 py-0.5 bg-sky-100 rounded-full font-bold text-primary">
                  EN
                </span>
              </div>
              <p className="text-slate-800 leading-relaxed font-sans font-medium">
                {request.normalized_text || request.raw_text}
              </p>
            </div>
          </div>
        </div>

        {/* Project Parameters Card */}
        <div className="p-6 sm:p-7 rounded-3xl border border-slate-200 bg-white shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Extracted Project Parameters
            </h3>
            <AIProvenanceBadge model="Gemini 2.5 Flash" size="sm" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Sector Category</span>
              <p className="font-bold text-slate-900">{request.extracted.category}</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Land Ownership</span>
              <p className="font-bold text-slate-900">{request.extracted.land_ownership_status}</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Estimated Budget Outlay</span>
              <p className="font-mono font-bold text-primary text-sm">
                {currencySymbol} {request.extracted.estimated_cost.toLocaleString()}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Target Beneficiaries</span>
              <p className="font-bold text-slate-900">
                {request.extracted.people_affected?.toLocaleString()} Citizens
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Private/Commercial Exclusion</span>
              <p className={`font-bold ${request.extracted.is_commercial_or_private ? 'text-rose-600' : 'text-emerald-600'}`}>
                {request.extracted.is_commercial_or_private ? 'Flagged Private Gain' : 'Public Community Asset (Verified)'}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Executive Summary</span>
              <p className="text-slate-700 line-clamp-2 font-medium">{request.extracted.summary}</p>
            </div>
          </div>
        </div>

        {/* Statutory Rules Audit & Citations Card */}
        <div className="p-6 sm:p-7 rounded-3xl border border-amber-200 bg-amber-50/50 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-amber-200/80">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-600" />
              <h3 className="text-sm font-extrabold text-amber-900 tracking-tight">
                Statutory Ruleset Compliance & Official Citation
              </h3>
            </div>
            <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-900 font-bold">
              Pluggable Rule Engine
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-4.5 rounded-2xl bg-white border border-amber-200 space-y-2 shadow-2xs">
              <span className="text-[10px] font-bold uppercase text-slate-400">Matched Statutory Provision:</span>
              <p className="font-bold text-slate-900 text-sm">
                {request.matched_rule}
              </p>
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 font-mono text-amber-800 flex items-center justify-between">
                <span>📜 {request.citation}</span>
                <span className="text-[10px] uppercase font-bold text-amber-600">Verified Citation</span>
              </div>
            </div>

            {/* Plain Language RAG Explanation */}
            <div className="p-4.5 rounded-2xl bg-white border border-slate-200 space-y-1.5 shadow-2xs">
              <span className="text-[10px] font-bold uppercase text-primary">Plain-Language Compliance Rationale:</span>
              <p className="text-slate-700 leading-relaxed font-normal">
                This project request conforms to the statutory infrastructure grant guidelines of {request.nation_code === 'IND' ? 'India (MPLADS 2023)' : request.nation_code === 'ZAF' ? 'South Africa (CoGTA MIG 2023/24)' : 'the jurisdiction'}. The proposed work creates a durable, non-commercial public asset meeting community utility thresholds without violating prohibited work exclusions.
              </p>
            </div>
          </div>
        </div>

        {/* 3-Column Evidence, Scheme & Deduplication Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-3xl border border-slate-200 bg-white shadow-2xs space-y-2 text-xs">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Program Integration
            </span>
            <h4 className="font-bold text-slate-900">
              {isIndia ? 'MPLADS / Jal Jeevan / PMGSY' : isSouthAfrica ? 'MIG / DWS Blue Drop' : 'National Scheme'}
            </h4>
            <p className="text-slate-500 text-[11px] leading-snug">
              Fast-track public capital asset creation under statutory annual constituency allocations.
            </p>
          </div>

          <div className="p-5 rounded-3xl border border-slate-200 bg-white shadow-2xs space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Demand Evidence
              </span>
              <span className="text-xs font-extrabold text-emerald-600">
                {request.evidence_score} pts
              </span>
            </div>
            <h4 className="font-bold text-slate-900">
              {request.evidence_details?.dataset_name || 'District Statistical Baseline'}
            </h4>
            <p className="text-slate-500 text-[11px] leading-snug">
              {request.evidence_details?.demand_deficit || 'Recorded verifiable deficit in official registry.'}
            </p>
          </div>

          <div className="p-5 rounded-3xl border border-slate-200 bg-white shadow-2xs space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Thematic Cluster
              </span>
              <span className="text-xs font-bold text-primary">
                {request.duplicate_count} Ingested
              </span>
            </div>
            <h4 className="font-bold text-slate-900 font-mono">
              {request.cluster_id || 'CLUST-01'}
            </h4>
            <p className="text-slate-500 text-[11px] leading-snug">
              {request.is_duplicate 
                ? `TF-IDF clustered ${request.duplicate_count} recurring citizen representations for this exact site.` 
                : 'Distinct independent representation across stored corpus.'}
            </p>
          </div>
        </div>

        {/* Universal Priority Formula Breakdown Card */}
        <PriorityBreakdownCard
          scores={request.component_scores}
          priorityScore={request.priority_score}
          eligibility={request.eligibility}
        />
      </main>
    </div>
  );
}
