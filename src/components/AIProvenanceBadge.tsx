'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';

interface AIProvenanceBadgeProps {
  label?: string;
  model?: string;
  size?: 'sm' | 'md';
}

export function AIProvenanceBadge({ label = 'Google AI (Gemini 2.5)', model, size = 'sm' }: AIProvenanceBadgeProps) {
  const sizeClasses = size === 'sm' 
    ? 'px-2.5 py-0.5 text-[11px] gap-1.5 font-bold' 
    : 'px-3 py-1 text-xs gap-2 font-black';

  return (
    <span 
      className={`inline-flex items-center rounded-full border border-amber-300 bg-amber-50 text-amber-900 shadow-2xs tracking-wide ${sizeClasses}`}
      title="Verified AI output generated via Google Gemini / Vertex AI API"
    >
      <Sparkles className="w-3 h-3 text-amber-600 animate-pulse" />
      <span>{model ? `${label} • ${model}` : label}</span>
    </span>
  );
}
