'use client';

import React from 'react';

interface NationBadgeProps {
  countryCode: string;
  countryName?: string;
  flagEmoji?: string;
  isConfigured?: boolean;
  size?: 'sm' | 'md';
}

const NATION_MAP: Record<string, { name: string; flag: string; configured: boolean }> = {
  IND: { name: 'India', flag: '🇮🇳', configured: true },
  ZAF: { name: 'South Africa', flag: '🇿🇦', configured: true },
  BRA: { name: 'Brazil', flag: '🇧🇷', configured: false },
  RUS: { name: 'Russia', flag: '🇷🇺', configured: false },
  CHN: { name: 'China', flag: '🇨🇳', configured: false },
  EGY: { name: 'Egypt', flag: '🇪🇬', configured: false },
  ETH: { name: 'Ethiopia', flag: '🇪🇹', configured: false },
  IRN: { name: 'Iran', flag: '🇮🇷', configured: false },
  SAU: { name: 'Saudi Arabia', flag: '🇸🇦', configured: false },
  ARE: { name: 'UAE', flag: '🇦🇪', configured: false },
  IDN: { name: 'Indonesia', flag: '🇮🇩', configured: false }
};

export function NationBadge({ countryCode, countryName, flagEmoji, isConfigured, size = 'md' }: NationBadgeProps) {
  const code = (countryCode || 'IND').toUpperCase();
  const info = NATION_MAP[code] || { name: countryName || code, flag: flagEmoji || '🌐', configured: isConfigured ?? false };
  const flag = flagEmoji || info.flag;
  const name = countryName || info.name;
  const active = isConfigured !== undefined ? isConfigured : info.configured;

  const sizeClass = size === 'sm' ? 'text-xs px-2.5 py-0.5 gap-1.5' : 'text-xs px-3 py-1 gap-2 font-medium';

  return (
    <span className={`inline-flex items-center rounded-full border shadow-2xs ${sizeClass} ${
      active 
        ? 'bg-slate-50 text-slate-900 border-slate-200 font-semibold' 
        : 'bg-slate-50 text-slate-600 border-slate-200'
    }`}>
      <span className="text-sm">{flag}</span>
      <span className="font-bold">{name}</span>
      {!active && (
        <span className="ml-1 text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.2 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
          Pending
        </span>
      )}
    </span>
  );
}
