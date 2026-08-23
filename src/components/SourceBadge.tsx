'use client';

import React from 'react';
import { Mic, FileText, Image as ImageIcon, MessageSquare, Send, Users, Scroll, UserCheck, Share2, Globe } from 'lucide-react';

interface SourceBadgeProps {
  channel: string;
  size?: 'sm' | 'md';
}

export function SourceBadge({ channel, size = 'md' }: SourceBadgeProps) {
  const getIconAndStyle = () => {
    const c = (channel || '').toLowerCase();
    if (c.includes('voice') || c.includes('audio')) {
      return { icon: Mic, bg: 'bg-blue-50 text-blue-700 border-blue-200' };
    }
    if (c.includes('photo') || c.includes('image')) {
      return { icon: ImageIcon, bg: 'bg-purple-50 text-purple-700 border-purple-200' };
    }
    if (c.includes('sms')) {
      return { icon: MessageSquare, bg: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    }
    if (c.includes('whatsapp')) {
      return { icon: Send, bg: 'bg-green-50 text-green-700 border-green-200' };
    }
    if (c.includes('public meeting') || c.includes('gram sabha')) {
      return { icon: Users, bg: 'bg-amber-50 text-amber-800 border-amber-200' };
    }
    if (c.includes('petition') || c.includes('letter')) {
      return { icon: Scroll, bg: 'bg-indigo-50 text-indigo-700 border-indigo-200' };
    }
    if (c.includes('direct') || c.includes('rep')) {
      return { icon: UserCheck, bg: 'bg-sky-50 text-sky-700 border-sky-200' };
    }
    if (c.includes('social')) {
      return { icon: Share2, bg: 'bg-rose-50 text-rose-700 border-rose-200' };
    }
    return { icon: Globe, bg: 'bg-slate-100 text-slate-700 border-slate-200' };
  };

  const { icon: Icon, bg } = getIconAndStyle();
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs gap-1' : 'px-2.5 py-1 text-xs gap-1.5 font-medium';

  return (
    <span className={`inline-flex items-center rounded-full border shadow-2xs ${bg} ${sizeClasses}`}>
      <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      <span>{channel}</span>
    </span>
  );
}
