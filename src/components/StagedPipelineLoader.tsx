'use client';

import React from 'react';
import { CheckCircle2, Loader2, Sparkles, Calculator, BookOpen, Database, FileText } from 'lucide-react';
import { AIProvenanceBadge } from './AIProvenanceBadge';

interface StagedPipelineLoaderProps {
  currentStage: number;
  nationName?: string;
  schemeCode?: string;
}

export function StagedPipelineLoader({ currentStage, nationName = 'India', schemeCode = 'MPLADS' }: StagedPipelineLoaderProps) {
  const stages = [
    {
      id: 1,
      title: 'Ingesting Representation',
      subtitle: 'Securing raw multilingual citizen narrative & recording ingestion metadata',
      icon: FileText,
      isAi: false
    },
    {
      id: 2,
      title: 'Structured Extraction',
      subtitle: 'Extracting location, scope, cost estimate, and land status via Gemini 2.5 Flash',
      icon: Sparkles,
      isAi: true,
      aiModel: 'Gemini 2.5 Flash'
    },
    {
      id: 3,
      title: 'Statutory Guidelines Check',
      subtitle: `Loading ${nationName} ${schemeCode} ruleset to audit positive provisions and prohibited exclusions`,
      icon: BookOpen,
      isAi: true,
      aiModel: 'Gemini & Ruleset Engine'
    },
    {
      id: 4,
      title: 'Local Demand & Scheme Alignment',
      subtitle: 'Cross-referencing official district baseline datasets for verifiable demand deficit metrics',
      icon: Database,
      isAi: false
    },
    {
      id: 5,
      title: 'Priority Score Indexing',
      subtitle: 'Evaluating multi-factor deterministic mathematical weighting (Zero LLM score tampering)',
      icon: Calculator,
      isAi: false,
      isDeterministic: true
    }
  ];

  return (
    <div className="w-full max-w-2xl mx-auto p-6 sm:p-8 rounded-3xl border border-slate-200/90 bg-white shadow-md space-y-6 animate-fadeIn">
      <div className="text-center space-y-1.5 pb-2 border-b border-slate-100">
        <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">
          Executing Concord Intake Intelligence Pipeline
        </h3>
        <p className="text-xs text-slate-500 font-medium">
          7-Stage Cross-Border Evidence & Compliance Processing
        </p>
      </div>

      <div className="space-y-3.5">
        {stages.map((stage) => {
          const isCompleted = currentStage > stage.id;
          const isRunning = currentStage === stage.id;

          return (
            <div
              key={stage.id}
              className={`p-4 rounded-2xl border transition-all duration-300 flex items-start gap-3.5 ${
                isRunning
                  ? 'bg-sky-50/90 border-primary/40 shadow-xs'
                  : isCompleted
                  ? 'bg-emerald-50/60 border-emerald-200/80'
                  : 'bg-slate-50/60 border-slate-100 opacity-60'
              }`}
            >
              <div className="mt-0.5">
                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                ) : isRunning ? (
                  <Loader2 className="w-5 h-5 text-primary animate-spin" />
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-slate-300 flex items-center justify-center text-[10px] font-bold text-slate-400">
                    {stage.id}
                  </div>
                )}
              </div>

              <div className="flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold ${isRunning ? 'text-primary' : isCompleted ? 'text-emerald-900' : 'text-slate-600'}`}>
                      Stage {stage.id}: {stage.title}
                    </span>
                  </div>

                  {stage.isAi && (
                    <AIProvenanceBadge model={stage.aiModel} size="sm" />
                  )}

                  {stage.isDeterministic && (
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                      Deterministic • Zero LLM Bias
                    </span>
                  )}
                </div>

                <p className="text-[11px] text-slate-500 leading-snug">
                  {stage.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-2 text-center">
        <p className="text-[11px] font-medium text-slate-400 italic">
          &ldquo;No AI in Concord can accept or reject requests. Every output is a flag with an official citation.&rdquo;
        </p>
      </div>
    </div>
  );
}
