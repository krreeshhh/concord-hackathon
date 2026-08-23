'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useNation } from '@/contexts/NationContext';
import { CitizenRequest } from '@/types';
import { runPipeline } from '@/lib/api';
import { Header } from '@/components/Header';
import { CitizenSidebar } from '@/components/CitizenSidebar';
import { StagedPipelineLoader } from '@/components/StagedPipelineLoader';
import { SourceBadge } from '@/components/SourceBadge';
import { EligibilityBadge } from '@/components/EligibilityBadge';
import { NationBadge } from '@/components/NationBadge';
import { AIProvenanceBadge } from '@/components/AIProvenanceBadge';
import { 
  Send, 
  CheckCircle2, 
  ArrowRight, 
  RotateCcw,
  BookOpen,
  Database
} from 'lucide-react';

const SAMPLE_CHIPS = {
  IND: [
    {
      label: '🇮🇳 Drinking Water (Hindi)',
      channel: 'Voice',
      text: 'हमारे गांव सेवापुरी में 300 से अधिक अनुसूचित जाति परिवार रहते हैं। यहां का हैंडपंप खराब है और पानी में फ्लोराइड आ रहा है। एक गहरा सौर ऊर्जा नलकूप और पाइपलाइन चाहिए।',
      district: 'Varanasi, Uttar Pradesh'
    },
    {
      label: '🇮🇳 School Science Lab (Tamil)',
      channel: 'Petition Letter',
      text: 'மேலூர் அரசு ஆதிதிராவிடர் நல மேல்நிலைப் பள்ளியில் 450 மாணவ மாணவிகள் படிக்கின்றனர். இங்கு அறிவியல் ஆய்வகம் மற்றும் 2 கூடுதல் வகுப்பறைகள் அமைத்து தர வேண்டும்.',
      district: 'Madurai, Tamil Nadu'
    },
    {
      label: '🇮🇳 Hill Link Culvert (English)',
      channel: 'WhatsApp',
      text: 'The Meppadi hill tribal settlement road was washed away during torrential monsoon rains. 80 tribal families are isolated. Need a reinforced concrete culvert.',
      district: 'Wayanad, Kerala'
    },
    {
      label: '🇮🇳 Private Shop Work (Ineligible)',
      channel: 'Direct Rep',
      text: 'Grant ₹5 Lakhs from government funds to build a boundary wall and new roof for my private commercial grocery store in the town market.',
      district: 'Varanasi, Uttar Pradesh'
    }
  ],
  ZAF: [
    {
      label: '🇿🇦 Communal Water Reticulation (Zulu)',
      channel: 'Voice',
      text: 'Sidinga amapayipi amanzi ahlanzekile kanye namathangi omphakathi e-Inanda Ward 44. Imindeni engaphezu kuka-600 ayinawo amanzi ahlanzekile.',
      district: 'eThekwini Metropolitan, KwaZulu-Natal'
    },
    {
      label: '🇿🇦 VIP Sanitation Latrines (English)',
      channel: 'Public Meeting',
      text: 'The rural primary school and community creche in Moletjie village has dangerous collapsed pit latrines. Urgent ventilated improved pit (VIP) sanitation facility required for 380 children.',
      district: 'Capricorn District, Limpopo'
    }
  ],
  BRA: [
    {
      label: '🇧🇷 Quilombola Road (Portuguese)',
      channel: 'Gov Portal',
      text: 'Precisamos de pavimentação na estrada vicinal que conecta a comunidade quilombola ao posto de saúde da família.',
      district: 'Salvador, Bahia'
    }
  ]
};

export default function SubmitPage() {
  const { nations, activeNation, setActiveNationCode, activeRuleset, districts } = useNation();

  const [formData, setFormData] = useState({
    name: 'Citizen Representation',
    channel: 'Voice',
    district: districts[0] || 'Varanasi, Uttar Pradesh',
    raw_text: ''
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [pipelineStage, setPipelineStage] = useState(1);
  const [resultRequest, setResultRequest] = useState<CitizenRequest | null>(null);

  const handleSelectSample = (sample: { label: string; channel: string; text: string; district: string }) => {
    setFormData({
      ...formData,
      channel: sample.channel,
      district: sample.district,
      raw_text: sample.text
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.raw_text.trim()) return;

    setIsProcessing(true);
    setResultRequest(null);
    setPipelineStage(1);

    const stageInterval = setInterval(() => {
      setPipelineStage((prev) => (prev < 5 ? prev + 1 : prev));
    }, 800);

    try {
      const response = await runPipeline({
        nation_code: activeNation.country_code,
        district: formData.district || districts[0] || 'General District',
        channel: formData.channel,
        raw_text: formData.raw_text,
        submitter_name: formData.name
      });

      setTimeout(() => {
        clearInterval(stageInterval);
        setPipelineStage(5);
        setResultRequest(response.request);
        setIsProcessing(false);
      }, 3400);

    } catch (err: any) {
      clearInterval(stageInterval);
      console.error(err);
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setResultRequest(null);
    setFormData({
      ...formData,
      raw_text: ''
    });
    setPipelineStage(1);
  };

  const nationSamples = (SAMPLE_CHIPS as any)[activeNation.country_code] || SAMPLE_CHIPS.IND;

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex flex-col font-sans">
      <Header />

      <div className="flex-1 flex max-w-[1760px] w-full mx-auto gap-6 px-4 sm:px-6 lg:px-8 py-5">
        <CitizenSidebar onSelectSample={handleSelectSample} samples={nationSamples} />

        <main className="flex-1 p-5 sm:p-6 lg:p-8 space-y-8 min-w-0 bg-white rounded-3xl border border-slate-200/80 shadow-2xs">
          <div className="w-full space-y-8">
            {/* Page Title */}
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 shadow-2xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Citizen Public Intake & Compliance Tracer</span>
              </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Submit Community Infrastructure Request
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto font-normal">
            Submit village, school, water, or municipal grievances in any language. Every representation is normalized, extracted via Gemini, and audited against national statutory rules.
          </p>
        </div>

        {/* Loading Pipeline State */}
        {isProcessing && (
          <StagedPipelineLoader
            currentStage={pipelineStage}
            nationName={activeNation.country_name}
            schemeCode={activeRuleset?.scheme_code || 'National Scheme'}
          />
        )}

        {/* Success Result Card */}
        {!isProcessing && resultRequest && (
          <div className="rounded-3xl border-2 border-emerald-500/30 bg-white p-6 sm:p-8 shadow-lg space-y-6 animate-fadeIn">
            {/* Result Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-sm font-bold text-slate-900">
                    {resultRequest.id}
                  </span>
                  <SourceBadge channel={resultRequest.channel} size="sm" />
                  <NationBadge countryCode={resultRequest.nation_code} size="sm" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">
                  {resultRequest.extracted.request_type}
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <EligibilityBadge status={resultRequest.eligibility} size="lg" />
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Priority</span>
                  <span className="text-xl font-black text-primary">
                    {resultRequest.priority_score} / 100
                  </span>
                </div>
              </div>
            </div>

            {/* 2-Column Audit Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Col: Extracted Data & Statutory Rule Citation */}
              <div className="space-y-4">
                <div className="p-4.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Structured Extraction
                    </span>
                    <AIProvenanceBadge model="Gemini 2.5 Flash" size="sm" />
                  </div>

                  <div className="text-xs space-y-1.5 pt-1">
                    <div><strong className="text-slate-600">Location:</strong> <span className="font-semibold">{resultRequest.extracted.location}</span></div>
                    <div><strong className="text-slate-600">Category:</strong> <span className="font-semibold">{resultRequest.extracted.category}</span></div>
                    <div><strong className="text-slate-600">Land Status:</strong> <span className="font-semibold">{resultRequest.extracted.land_ownership_status}</span></div>
                    <div><strong className="text-slate-600">Est. Cost:</strong> <span className="font-mono font-bold text-primary">{resultRequest.extracted.country_code === 'ZAF' ? 'R' : '₹'} {resultRequest.extracted.estimated_cost.toLocaleString()}</span></div>
                    <div><strong className="text-slate-600">Beneficiaries:</strong> <span className="font-semibold">{resultRequest.extracted.people_affected?.toLocaleString()} Citizens</span></div>
                  </div>
                </div>

                {/* Statutory Ruleset Citation */}
                <div className="p-4.5 rounded-2xl bg-amber-50 border border-amber-200 space-y-2 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                    <BookOpen className="w-4 h-4 text-amber-600" />
                    <span>Statutory Guidelines Citation</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-800">
                    {resultRequest.matched_rule}
                  </p>
                  <p className="text-[11px] font-mono text-amber-800 bg-white p-2 rounded-xl border border-amber-200">
                    📜 {resultRequest.citation}
                  </p>
                </div>
              </div>

              {/* Right Col: Evidence & Ranking Breakdown */}
              <div className="space-y-4">
                <div className="p-4.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                      <Database className="w-3.5 h-3.5 text-primary" />
                      <span>District Evidence Match</span>
                    </span>
                    <span className="text-xs font-extrabold text-emerald-600">
                      Score: {resultRequest.evidence_score} pts
                    </span>
                  </div>

                  {resultRequest.evidence_details ? (
                    <div className="text-xs space-y-1 text-slate-600 pt-1">
                      <p className="font-semibold text-slate-900">
                        {resultRequest.evidence_details.dataset_name}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        <strong>Metric:</strong> {resultRequest.evidence_details.matched_metric}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        <strong>Baseline Value:</strong> {resultRequest.evidence_details.local_value}
                      </p>
                      <p className="text-[11px] text-amber-700 font-medium">
                        <strong>Deficit:</strong> {resultRequest.evidence_details.demand_deficit}
                      </p>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 italic">
                      No baseline dataset registered for this unconfigured nation.
                    </p>
                  )}
                </div>

                <div className="p-4.5 rounded-2xl bg-sky-50 border border-sky-200 text-xs space-y-1.5 shadow-2xs">
                  <span className="font-bold text-sky-900 block">
                    Sovereign Governance Guarantee
                  </span>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    This request has been ingested into the government office ranked pipeline with ID <span className="font-mono font-bold text-slate-900">{resultRequest.id}</span>. It awaits an authorized officer&apos;s administrative determination in the dashboard.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer transition-all apple-press"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Submit Another Request</span>
              </button>

              <Link
                href={`/request/${resultRequest.id}`}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary/90 cursor-pointer transition-all shadow-xs apple-press"
              >
                <span>View Full Audit Trace & Officer Console</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

        {/* Input Form */}
        {!isProcessing && !resultRequest && (
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6">
            {/* Quick Simulation Chips with Press Feedback */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Quick Simulation Templates ({activeNation.country_name})
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {nationSamples.map((sample: any, idx: number) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectSample(sample)}
                    className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-sky-50 text-left text-xs transition-all apple-press cursor-pointer space-y-1 shadow-2xs"
                  >
                    <div className="font-bold text-slate-800 flex items-center justify-between">
                      <span>{sample.label}</span>
                      <SourceBadge channel={sample.channel} size="sm" />
                    </div>
                    <p className="text-[11px] text-slate-500 truncate font-normal">{sample.text}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Main Form */}
            <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t border-slate-100">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    BRICS Nation:
                  </label>
                  <select
                    value={activeNation.country_code}
                    onChange={(e) => setActiveNationCode(e.target.value)}
                    className="w-full text-xs p-3 rounded-2xl border border-slate-200 bg-slate-50 font-bold text-slate-900 cursor-pointer focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
                  >
                    {nations.map((n) => (
                      <option key={n.country_code} value={n.country_code}>
                        {n.flag_emoji} {n.country_name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    District / Region:
                  </label>
                  <select
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    className="w-full text-xs p-3 rounded-2xl border border-slate-200 bg-slate-50 font-medium text-slate-900 cursor-pointer focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
                  >
                    {districts.map((d, i) => (
                      <option key={i} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Intake Channel:
                  </label>
                  <select
                    value={formData.channel}
                    onChange={(e) => setFormData({ ...formData, channel: e.target.value })}
                    className="w-full text-xs p-3 rounded-2xl border border-slate-200 bg-slate-50 font-medium text-slate-900 cursor-pointer focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
                  >
                    <option value="Voice">🎤 Voice Recording</option>
                    <option value="Gov Portal">🌐 Citizen Web Portal</option>
                    <option value="WhatsApp">💬 WhatsApp Grievance</option>
                    <option value="SMS">📱 SMS Text</option>
                    <option value="Petition Letter">📜 Written Petition</option>
                    <option value="Public Meeting">👥 Gram Sabha / Town Hall</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Citizen / Group Name (Optional):
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Village Ward Committee, School PTA, Citizen Representation"
                  className="w-full text-xs p-3 rounded-2xl border border-slate-200 bg-slate-50 text-slate-900 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-slate-700">
                    Grievance Description (Any Language or Script):
                  </label>
                  <span className="text-[11px] text-slate-400 font-medium">
                    Supports Hindi, Tamil, Zulu, Portuguese, etc.
                  </span>
                </div>
                <textarea
                  rows={4}
                  required
                  value={formData.raw_text}
                  onChange={(e) => setFormData({ ...formData, raw_text: e.target.value })}
                  placeholder="Describe the needed water borehole, school classroom wing, health centre ambulance, or road repair..."
                  className="w-full text-xs p-3.5 rounded-2xl border border-slate-200 bg-slate-50 text-slate-900 resize-none focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-between">
                <p className="text-[11px] text-slate-400 max-w-sm font-medium">
                  ⚡ Pipeline runs live Gemini extraction and pluggable compliance checks.
                </p>

                <button
                  type="submit"
                  disabled={!formData.raw_text.trim()}
                  className="flex items-center gap-2 px-6 py-3 rounded-2xl font-extrabold text-xs uppercase tracking-wider bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs hover:shadow-md transition-all apple-press cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>Execute Concord Pipeline</span>
                </button>
              </div>
            </form>
          </div>
        )}
          </div>
        </main>
      </div>
    </div>
  );
}
