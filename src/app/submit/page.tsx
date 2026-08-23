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
  Database,
  MessageSquare,
  Mic,
  Camera,
  Scroll,
  Users,
  Globe,
  Play,
  Pause,
  MapPin,
  Sparkles,
  CheckCheck
} from 'lucide-react';

const SIMULATION_CHANNELS = [
  { id: 'WhatsApp', label: 'WhatsApp', icon: Send, color: 'text-emerald-700 bg-emerald-50 border-emerald-300' },
  { id: 'SMS', label: 'SMS Shortcode', icon: MessageSquare, color: 'text-sky-700 bg-sky-50 border-sky-300' },
  { id: 'Voice', label: 'Voice Helpline', icon: Mic, color: 'text-blue-700 bg-blue-50 border-blue-300' },
  { id: 'Petition Letter', label: 'Written Petition', icon: Scroll, color: 'text-indigo-700 bg-indigo-50 border-indigo-300' },
  { id: 'Photo', label: 'Field Photo', icon: Camera, color: 'text-purple-700 bg-purple-50 border-purple-300' },
  { id: 'Public Meeting', label: 'Gram Sabha', icon: Users, color: 'text-amber-700 bg-amber-50 border-amber-300' },
  { id: 'Gov Portal', label: 'Web Portal', icon: Globe, color: 'text-slate-700 bg-slate-100 border-slate-300' },
];

const COMPREHENSIVE_SAMPLES: Record<string, any[]> = {
  IND: [
    {
      id: 'ind-1',
      label: 'WhatsApp Voice (Hindi): Water Crisis',
      channel: 'WhatsApp',
      category: 'Drinking Water',
      name: 'Ram Charan (Sewapuri Ward Rep)',
      text: 'हमारे गांव सेवापुरी ब्लॉक में 300 से अधिक अनुसूचित जाति परिवार रहते हैं। यहां का हैंडपंप 6 महीने से खराब है और पानी में फ्लोराइड आ रहा है। एक गहरा सौर ऊर्जा नलकूप और पाइपलाइन की सख्त जरूरत है।',
      district: 'Varanasi, Uttar Pradesh',
      meta: 'WhatsApp Voice Audio (0:42) • +91 98401 23456',
      badge: 'SC Habitation Quota'
    },
    {
      id: 'ind-2',
      label: 'SMS Grievance (Tamil): Science Lab',
      channel: 'SMS',
      category: 'Education Infrastructure',
      name: 'M. Selvam (School PTA President)',
      text: 'மேலூர் அரசு ஆதிதிராவிடர் நல மேல்நிலைப் பள்ளியில் 450 மாணவ மாணவிகள் படிக்கின்றனர். இங்கு அறிவியல் ஆய்வகம் மற்றும் 2 கூடுதல் வகுப்பறைகள் அமைத்து தர வேண்டும்.',
      district: 'Madurai, Tamil Nadu',
      meta: 'SMS via 1905 Citizen Shortcode • +91 94432 88910',
      badge: 'STEM Laboratory'
    },
    {
      id: 'ind-3',
      label: 'IVR Helpline (English): Hill Culvert',
      channel: 'Voice',
      category: 'Roads & Bridges',
      name: 'Amina Joseph (Meppadi Resident)',
      text: 'The Meppadi hill tribal settlement road was washed away during torrential monsoon rains. 80 tribal families are isolated. Need a reinforced concrete culvert and approach road urgently.',
      district: 'Wayanad, Kerala',
      meta: 'Recorded Call #IVR-8821 (1:14) • Citizen Toll-Free',
      badge: 'Tribal Area Priority'
    },
    {
      id: 'ind-4',
      label: 'Written Petition (Hindi): PHC Ambulance',
      channel: 'Petition Letter',
      category: 'Public Health & Sanitation',
      name: 'Sewapuri Gram Panchayat Board',
      text: 'सेवापुरी प्राथमिक स्वास्थ्य केंद्र (PHC) में गंभीर मरीजों और गर्भवती महिलाओं के लिए 24 घंटे बुनियादी जीवन रक्षक एम्बुलेंस एवं 10 बिस्तरों वाले वार्ड विस्तार की तत्काल आवश्यकता है।',
      district: 'Varanasi, Uttar Pradesh',
      meta: 'Formal Gram Sabha Stamped Memo Ref: GS/2026/044',
      badge: 'Health Sub-Centre'
    },
    {
      id: 'ind-5',
      label: 'Field Photo (English): Defunct Tank',
      channel: 'Photo',
      category: 'Drinking Water',
      name: 'Ramesh Patel (Community Surveyor)',
      text: 'Defunct 20,000L community overhead tank at Pindra block junction showing structural cracks and dried borewell. 420 households currently fetching water from 3km away.',
      district: 'Varanasi, Uttar Pradesh',
      meta: 'Field Photo Upload (GPS: 25.4121° N, 82.8834° E)',
      badge: 'Geo-Inspected'
    },
    {
      id: 'ind-6',
      label: 'Gram Sabha (Hindi): Solar Lighting',
      channel: 'Public Meeting',
      category: 'Renewable Energy',
      name: 'Kamrup Rural Development Committee',
      text: 'ग्राम सभा की बैठक में सर्वसम्मति से प्रस्ताव पारित: मुख्य बाजार चौराहे से प्राथमिक विद्यालय तक 20 सोलर स्ट्रीट लाइटें लगाई जाएं ताकि रात्रि में सुरक्षा सुनिश्चित हो सके।',
      district: 'Kamrup, Assam',
      meta: 'Resolution #4/2026 Passed by 68 Attending Villagers',
      badge: 'Solar Lighting'
    },
    {
      id: 'ind-7',
      label: 'Commercial Work (Ineligible Test)',
      channel: 'Gov Portal',
      category: 'Private Works',
      name: 'K. Agarwal (Private Merchant)',
      text: 'Grant ₹5 Lakhs from government funds to build a boundary wall and new tile roof for my private commercial grocery retail shop in the town market.',
      district: 'Varanasi, Uttar Pradesh',
      meta: 'Web Submission • Portal ID: CIT-IND-8910',
      badge: 'Statutory Exclusion Test'
    }
  ],
  ZAF: [
    {
      id: 'zaf-1',
      label: 'WhatsApp Voice (Zulu): Bulk Water',
      channel: 'WhatsApp',
      category: 'Basic Water Supply',
      name: 'Themba Khumalo (Ward 44 Committee)',
      text: 'Sidinga amapayipi amanzi ahlanzekile kanye namathangi omphakathi e-Inanda Ward 44. Imindeni engaphezu kuka-600 ayinawo amanzi ahlanzekile ngenxa yomthombo owomile.',
      district: 'eThekwini Metropolitan, KwaZulu-Natal',
      meta: 'WhatsApp Voice Audio (0:54) • +27 82 555 1290',
      badge: 'Indigent Water Quota'
    },
    {
      id: 'zaf-2',
      label: 'SMS Alert (English): VIP Sanitation',
      channel: 'SMS',
      category: 'Sanitation',
      name: 'Principal M. Sithole (Moletjie School)',
      text: 'The rural primary school and community creche in Moletjie village has dangerous collapsed pit latrines. Urgent ventilated improved pit (VIP) sanitation facility required for 380 children.',
      district: 'Capricorn District, Limpopo',
      meta: 'SMS via CoGTA Municipal Hotkey 31022',
      badge: 'VIP Latrine Sanitation'
    },
    {
      id: 'zaf-3',
      label: 'IVR Helpline (Xhosa): Stormwater',
      channel: 'Voice',
      category: 'Municipal Roads',
      name: 'Nelson Mandela Bay Resident Action',
      text: 'Stormwater overflow is regularly flooding Gqeberha secondary access road causing severe structural erosion and isolating 500 informal settlement households.',
      district: 'Nelson Mandela Bay, Eastern Cape',
      meta: 'Recorded Municipal Helpline Call #ZAF-4412',
      badge: 'Stormwater Infrastructure'
    },
    {
      id: 'zaf-4',
      label: 'Ward Resolution (English): ECD Center',
      channel: 'Public Meeting',
      category: 'Community Facilities',
      name: 'Cape Winelands Farmworkers Council',
      text: 'Construct a multi-purpose early childhood development (ECD) center and satellite primary health post for 250 seasonal agricultural worker families.',
      district: 'Cape Winelands, Western Cape',
      meta: 'Council Minute Item #12/B • 92 Signatories',
      badge: 'ECD Community Center'
    },
    {
      id: 'zaf-5',
      label: 'Commercial Farm (Ineligible Test)',
      channel: 'Gov Portal',
      category: 'Private Works',
      name: 'J. Van Der Merwe (Private Farm Owner)',
      text: 'Municipal grant of R450,000 requested to pave private gravel driveway inside commercial vineyard tourist tasting facility.',
      district: 'Cape Winelands, Western Cape',
      meta: 'Portal Submission • Case #ZA-9912',
      badge: 'MIG Exclusion Test'
    }
  ],
  BRA: [
    {
      id: 'bra-1',
      label: 'WhatsApp (Portuguese): Estrada Vicinal',
      channel: 'WhatsApp',
      category: 'Roads & Infrastructure',
      name: 'Associação Comunitária Quilombola',
      text: 'Precisamos de pavimentação na estrada vicinal que conecta a comunidade quilombola ao posto de saúde da família. Em dias de chuva o transporte escolar não consegue passar.',
      district: 'Salvador, Bahia',
      meta: 'WhatsApp Mensagem de Voz (0:36) • +55 71 9988-1234',
      badge: 'Comunidade Tradicional'
    },
    {
      id: 'bra-2',
      label: 'SMS (Portuguese): Purificação Solar',
      channel: 'SMS',
      category: 'Drinking Water',
      name: 'Líder Comunitário Manaus',
      text: 'Comunidade ribeirinha precisa de sistema de captação e purificação de água movido a energia solar para 120 famílias sem acesso à água tratada.',
      district: 'Manaus, Amazonas',
      meta: 'SMS via Central Cidadão 156',
      badge: 'Água Ribeirinha'
    }
  ]
};

export default function SubmitPage() {
  const { nations, activeNation, setActiveNationCode, activeRuleset, districts } = useNation();

  const [formData, setFormData] = useState({
    name: 'Ram Charan (Sewapuri Ward Rep)',
    channel: 'WhatsApp',
    district: districts[0] || 'Varanasi, Uttar Pradesh',
    raw_text: 'हमारे गांव सेवापुरी ब्लॉक में 300 से अधिक अनुसूचित जाति परिवार रहते हैं। यहां का हैंडपंप 6 महीने से खराब है और पानी में फ्लोराइड आ रहा है। एक गहरा सौर ऊर्जा नलकूप और पाइपलाइन की सख्त जरूरत है।'
  });

  const [selectedChannelTab, setSelectedChannelTab] = useState<string>('ALL');
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [pipelineStage, setPipelineStage] = useState<number>(1);
  const [resultRequest, setResultRequest] = useState<CitizenRequest | null>(null);

  const nationSamples = COMPREHENSIVE_SAMPLES[activeNation.country_code] || COMPREHENSIVE_SAMPLES.IND;

  const filteredSamples = selectedChannelTab === 'ALL'
    ? nationSamples
    : nationSamples.filter(s => s.channel.toLowerCase() === selectedChannelTab.toLowerCase());

  const handleSelectSample = (sample: any) => {
    setFormData({
      name: sample.name || 'Citizen Representation',
      channel: sample.channel,
      district: sample.district,
      raw_text: sample.text
    });
    setIsPlayingAudio(false);
  };

  const handleChannelSelect = (channelId: string) => {
    setFormData(prev => ({ ...prev, channel: channelId }));
    const matchingSample = nationSamples.find(s => s.channel.toLowerCase() === channelId.toLowerCase());
    if (matchingSample) {
      handleSelectSample(matchingSample);
    }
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
    setIsPlayingAudio(false);
  };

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

        {/* Omni-Channel Intake Studio */}
        {!isProcessing && !resultRequest && (
          <div className="space-y-6">
            {/* Channel Selector Tab Strip */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  1. Select Ingestion Channel Simulation
                </span>
                <span className="text-[11px] text-slate-400 font-medium">
                  All channels normalize multilingual scripts into structured pipeline schema
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                {SIMULATION_CHANNELS.map((ch) => {
                  const Icon = ch.icon;
                  const isSelected = formData.channel.toLowerCase() === ch.id.toLowerCase();

                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => handleChannelSelect(ch.id)}
                      className={`p-3 rounded-2xl border text-center transition-all duration-200 apple-press cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                        isSelected
                          ? 'bg-primary text-white border-primary shadow-sm scale-[1.02] font-bold ring-2 ring-primary/20'
                          : 'bg-white border-slate-200 hover:border-primary/40 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-primary'}`} />
                      <span className="text-xs leading-tight line-clamp-1">{ch.label.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Simulated Channel Live Canvas Preview */}
            <div className="rounded-3xl border border-slate-200/90 bg-slate-50/70 p-5 space-y-4 shadow-2xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <SourceBadge channel={formData.channel} size="md" />
                  <span className="text-xs font-bold text-slate-700">
                    {formData.channel} Channel Mockup Simulation
                  </span>
                </div>
                <span className="text-[10px] font-mono uppercase bg-white px-2.5 py-1 rounded-full border border-slate-200 text-slate-500 font-bold">
                  Live Preview
                </span>
              </div>

              {/* Channel-Specific Simulation UI Cards */}
              {formData.channel.toLowerCase().includes('whatsapp') && (
                <div className="bg-[#EFEAE2] rounded-2xl p-4 border border-[#DAD2C7] space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-[#D4C9BC] text-xs font-bold text-[#075E54]">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-[#25D366] text-white flex items-center justify-center text-[10px] font-bold">
                        W
                      </div>
                      <span>WhatsApp Civic Line • {formData.name || '+91 98401 23456'}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-normal">Encrypted Transmission</span>
                  </div>

                  {/* WhatsApp Voice Note Player Simulation */}
                  <div className="bg-white rounded-2xl p-3 border border-slate-200 flex items-center justify-between gap-3 shadow-2xs max-w-md">
                    <button
                      type="button"
                      onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                      className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xs apple-press cursor-pointer shrink-0"
                    >
                      {isPlayingAudio ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                    </button>
                    <div className="flex-1">
                      <div className="flex items-center gap-1 h-4">
                        {[40, 60, 30, 90, 45, 80, 55, 70, 35, 85, 65, 50, 75, 40, 95, 30].map((h, i) => (
                          <span
                            key={i}
                            className={`w-1 rounded-full transition-all ${
                              isPlayingAudio ? 'bg-[#25D366] animate-pulse' : 'bg-slate-300'
                            }`}
                            style={{ height: `${h}%` }}
                          />
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono mt-1">
                        <span>{isPlayingAudio ? '0:24' : '0:42'}</span>
                        <span className="text-[#075E54] font-bold">Voice Note Audio</span>
                      </div>
                    </div>
                    <CheckCheck className="w-4 h-4 text-[#34B7F1] shrink-0" />
                  </div>

                  <div className="bg-white rounded-2xl p-3.5 border border-slate-200 text-xs text-slate-800 shadow-2xs space-y-1">
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Incoming Voice Transcription:</div>
                    <p className="font-medium leading-relaxed">{formData.raw_text || 'No text selected...'}</p>
                  </div>
                </div>
              )}

              {formData.channel.toLowerCase().includes('sms') && (
                <div className="bg-slate-900 rounded-2xl p-4 text-white space-y-3 shadow-sm">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-sky-400" />
                      <span className="font-mono font-bold text-sky-300">To: 1905 (Citizen Toll-Free SMS Gateway)</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">Carrier: Direct Cellular</span>
                  </div>
                  <div className="bg-slate-800/90 rounded-2xl p-3.5 border border-slate-700 text-xs space-y-1">
                    <div className="text-[10px] font-bold text-slate-400 uppercase">From: {formData.name || '+91 94432 88910'}</div>
                    <p className="font-medium text-slate-100 leading-relaxed font-mono">{formData.raw_text}</p>
                  </div>
                </div>
              )}

              {formData.channel.toLowerCase() === 'voice' && (
                <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-blue-900">
                    <div className="flex items-center gap-2">
                      <Mic className="w-4 h-4 text-blue-600" />
                      <span>Toll-Free Grievance Recording #IVR-8821</span>
                    </div>
                    <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-mono">1:14 Duration</span>
                  </div>
                  <div className="bg-white rounded-2xl p-3.5 border border-blue-200 text-xs text-slate-800 space-y-1 shadow-2xs">
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Speech-to-Text Transcription:</div>
                    <p className="font-medium leading-relaxed">{formData.raw_text}</p>
                  </div>
                </div>
              )}

              {formData.channel.toLowerCase().includes('petition') && (
                <div className="bg-amber-50/60 border border-amber-200/90 rounded-2xl p-4 space-y-2 font-serif">
                  <div className="flex items-center justify-between text-xs font-bold text-amber-900 border-b border-amber-200 pb-2">
                    <span>📜 Formal Gram Sabha Petition Representation</span>
                    <span className="text-[10px] font-mono bg-white px-2 py-0.5 rounded-full border border-amber-300">Signed & Stamped</span>
                  </div>
                  <p className="text-xs text-slate-800 leading-relaxed italic p-2 bg-white rounded-xl border border-amber-200">
                    &quot;{formData.raw_text}&quot;
                  </p>
                </div>
              )}

              {formData.channel.toLowerCase().includes('photo') && (
                <div className="bg-purple-50/60 border border-purple-200/90 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-purple-900">
                    <div className="flex items-center gap-1.5">
                      <Camera className="w-4 h-4 text-purple-600" />
                      <span>Field Photo & Geo-Verification Upload</span>
                    </div>
                    <span className="text-[10px] font-mono text-purple-800 bg-white px-2 py-0.5 rounded-full border border-purple-200">
                      GPS: 25.4121° N, 82.8834° E
                    </span>
                  </div>
                  <p className="text-xs text-slate-800 leading-relaxed p-3 bg-white rounded-xl border border-purple-200">
                    {formData.raw_text}
                  </p>
                </div>
              )}

              {formData.channel.toLowerCase().includes('public meeting') && (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-amber-900">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-amber-700" />
                      <span>Panchayat Town Hall Meeting Resolution</span>
                    </div>
                    <span className="text-[10px] font-mono bg-white px-2 py-0.5 rounded-full border border-amber-200 text-amber-800">
                      Quorum Passed (68 Citizens)
                    </span>
                  </div>
                  <p className="text-xs text-slate-800 leading-relaxed p-3 bg-white rounded-xl border border-amber-200">
                    {formData.raw_text}
                  </p>
                </div>
              )}

              {formData.channel.toLowerCase().includes('gov portal') && (
                <div className="bg-slate-100 border border-slate-200 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <div className="flex items-center gap-1.5">
                      <Globe className="w-4 h-4 text-primary" />
                      <span>National Citizen Development Portal Submission</span>
                    </div>
                    <span className="text-[10px] font-mono bg-white px-2 py-0.5 rounded-full border border-slate-200 text-slate-600">
                      Direct Web Form
                    </span>
                  </div>
                  <p className="text-xs text-slate-800 leading-relaxed p-3 bg-white rounded-xl border border-slate-200">
                    {formData.raw_text}
                  </p>
                </div>
              )}
            </div>

            {/* Quick Load Scenario Presets */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  2. Quick Load Multi-Channel Scenarios ({activeNation.country_name})
                </span>
                <span className="text-[11px] text-primary font-bold">
                  Click any scenario to populate
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredSamples.map((sample: any) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => handleSelectSample(sample)}
                    className="p-4 rounded-2xl border border-slate-200/90 bg-slate-50 hover:bg-emerald-50/50 hover:border-emerald-300 text-left transition-all apple-press cursor-pointer space-y-2 shadow-2xs group"
                  >
                    <div className="flex items-center justify-between font-bold text-slate-800 group-hover:text-emerald-950">
                      <span className="text-xs line-clamp-1">{sample.label}</span>
                      <SourceBadge channel={sample.channel} size="sm" />
                    </div>
                    <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed font-normal">
                      {sample.text}
                    </p>
                    <div className="flex items-center justify-between pt-1 border-t border-slate-200/60 text-[10px] text-slate-400 font-mono">
                      <span>{sample.district}</span>
                      <span className="text-emerald-700 font-bold bg-white px-2 py-0.5 rounded-full border border-slate-200">
                        {sample.badge}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Form Editor & Execution Button */}
            <form onSubmit={handleSubmit} className="space-y-4 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  3. Fine-Tune Representation & Submit to Pipeline
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Active BRICS Nation:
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
                    District / Municipal Boundary:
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
                    Selected Transmission Channel:
                  </label>
                  <select
                    value={formData.channel}
                    onChange={(e) => setFormData({ ...formData, channel: e.target.value })}
                    className="w-full text-xs p-3 rounded-2xl border border-slate-200 bg-slate-50 font-bold text-slate-900 cursor-pointer focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
                  >
                    <option value="WhatsApp">🟢 WhatsApp Voice / Chat</option>
                    <option value="SMS">💬 SMS Shortcode 1905</option>
                    <option value="Voice">🎙️ Toll-Free Voice Helpline</option>
                    <option value="Petition Letter">📜 Written Petition Letter</option>
                    <option value="Photo">📷 Geo-Tagged Field Photo</option>
                    <option value="Public Meeting">👥 Gram Sabha Town Hall</option>
                    <option value="Gov Portal">🌐 Sovereign Citizen Web Portal</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Citizen / Community Submitter Identifier:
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
                    Representation Narrative (Any Language, Script, or Dialect):
                  </label>
                  <span className="text-[11px] text-slate-400 font-medium">
                    Automatic Google Translation & Script Preservation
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

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-[11px] text-slate-400 font-medium">
                  ⚡ Pipeline executes 5-stage ingestion: Normalization → Gemini Extraction → Clustering → Evidence Match → Statutory Rule Audit.
                </p>

                <button
                  type="submit"
                  disabled={!formData.raw_text.trim()}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl font-extrabold text-xs uppercase tracking-wider bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs hover:shadow-md transition-all apple-press cursor-pointer disabled:opacity-50"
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
