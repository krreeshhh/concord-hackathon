'use client';

import React from 'react';
import { CheckCircle2, XCircle, AlertCircle, HelpCircle } from 'lucide-react';
import { EligibilityStatus } from '@/types';

interface EligibilityBadgeProps {
  status: EligibilityStatus;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export function EligibilityBadge({ status, size = 'md', showIcon = true }: EligibilityBadgeProps) {
  const getBadgeConfig = () => {
    switch (status) {
      case 'eligible':
        return {
          label: 'Eligible',
          icon: CheckCircle2,
          classes: 'bg-emerald-50 text-emerald-800 border-emerald-300'
        };
      case 'ineligible':
        return {
          label: 'Ineligible',
          icon: XCircle,
          classes: 'bg-rose-50 text-rose-800 border-rose-300'
        };
      case 'needs_review':
        return {
          label: 'Needs Review',
          icon: AlertCircle,
          classes: 'bg-amber-50 text-amber-800 border-amber-300'
        };
      case 'no_ruleset_configured':
      default:
        return {
          label: 'Config Pending',
          icon: HelpCircle,
          classes: 'bg-slate-100 text-slate-700 border-slate-300'
        };
    }
  };

  const { label, icon: Icon, classes } = getBadgeConfig();

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[11px] gap-1 font-semibold',
    md: 'px-2.5 py-1 text-xs gap-1.5 font-bold',
    lg: 'px-3.5 py-1.5 text-sm gap-2 font-black'
  }[size];

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4'
  }[size];

  return (
    <span className={`inline-flex items-center rounded-full border shadow-2xs ${classes} ${sizeClasses}`}>
      {showIcon && <Icon className={iconSizes} />}
      <span>{label}</span>
    </span>
  );
}
