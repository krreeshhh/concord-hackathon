'use client';

import React, { useEffect, useState } from 'react';
import { LucideIcon } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: number | string;
  prefix?: string;
  suffix?: string;
  icon: LucideIcon;
  subtext?: string;
  color?: 'primary' | 'emerald' | 'amber' | 'sky';
  isMonetary?: boolean;
}

export function KPICard({
  title,
  value,
  prefix = '',
  suffix = '',
  icon: Icon,
  subtext,
  color = 'primary'
}: KPICardProps) {
  const [displayValue, setDisplayValue] = useState<number | string>(typeof value === 'number' ? 0 : value);

  useEffect(() => {
    if (typeof value === 'number') {
      let start = 0;
      const end = value;
      const duration = 650;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(easeOut * (end - start) + start);
        setDisplayValue(current);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setDisplayValue(end);
        }
      };

      requestAnimationFrame(animate);
    } else {
      setDisplayValue(value);
    }
  }, [value]);

  const colorStyles = {
    primary: 'bg-sky-50 text-primary border-sky-200',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    sky: 'bg-blue-50 text-blue-700 border-blue-200'
  }[color];

  return (
    <div className="p-5 rounded-3xl border border-slate-200/90 bg-white shadow-2xs hover:shadow-md hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-300 apple-press cursor-default">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
          {title}
        </span>
        <div className={`p-2.5 rounded-2xl border ${colorStyles} shadow-2xs`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>

      <div className="flex items-baseline gap-1 mb-1">
        {prefix && <span className="text-sm font-bold text-slate-500">{prefix}</span>}
        <span className="text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
          {typeof displayValue === 'number' ? displayValue.toLocaleString() : displayValue}
        </span>
        {suffix && <span className="text-sm font-semibold text-slate-500">{suffix}</span>}
      </div>

      {subtext && (
        <p className="text-[11px] text-slate-500 font-medium">
          {subtext}
        </p>
      )}
    </div>
  );
}
