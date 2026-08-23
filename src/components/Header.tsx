'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNation } from '@/contexts/NationContext';
import { useSidebar } from '@/contexts/SidebarContext';
import { Menu, Building2, UserCircle2, PlusCircle, ShieldCheck } from 'lucide-react';
import { TopNationStripe } from './TopNationStripe';

export function Header() {
  const pathname = usePathname();
  const { language, setLanguage, languages } = useLanguage();
  const { nations, activeNation, setActiveNationCode } = useNation();
  const { toggleSidebar } = useSidebar();

  return (
    <header className="sticky top-0 z-40 w-full apple-glass border-b border-slate-200/80 bg-white/90 transition-all duration-300">
      <TopNationStripe />

      <div className="max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Monogram & Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleSidebar}
            className="lg:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100 apple-press cursor-pointer"
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link href="/" className="flex items-center gap-2.5 group apple-press">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-black font-black text-lg shadow-xs group-hover:shadow-md transition-all">
              C
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base sm:text-lg text-slate-900 tracking-tight">
                  CONCORD
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-sky-50 text-primary border border-sky-200">
                  BRICS
                </span>
              </div>
              <p className="hidden sm:block text-[10px] text-slate-500 -mt-0.5 font-medium">
                Resilience & Compliance Platform
              </p>
            </div>
          </Link>
        </div>

        {/* Middle: Apple-style Segmented Navigation Control (Desktop) */}
        <nav className="hidden md:flex items-center p-1 rounded-2xl bg-slate-100/90 border border-slate-200/70 text-xs font-semibold shadow-2xs">
          <Link
            href="/dashboard"
            className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 apple-press ${
              pathname === '/dashboard'
                ? 'bg-white text-slate-900 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building2 className="w-3.5 h-3.5 text-primary" />
            <span>Dashboard</span>
          </Link>
          <Link
            href="/submit"
            className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 apple-press ${
              pathname === '/submit'
                ? 'bg-white text-slate-900 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UserCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Citizen Portal</span>
          </Link>
          
        </nav>

        {/* Right Controls: Active Nation Selector, Language, White Theme Status Pill */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Nation Selector - DRIVES THE ENTIRE APP */}
          <div className="relative">
            <select
              value={activeNation.country_code}
              onChange={(e) => setActiveNationCode(e.target.value)}
              className="text-xs font-bold pl-3 pr-8 py-2 rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xs focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none cursor-pointer apple-press"
              title="Select BRICS Active Nation"
            >
              {nations.map((n) => (
                <option key={n.country_code} value={n.country_code}>
                  {n.flag_emoji} {n.country_name} {n.status === 'active' ? '✓' : '(Pending)'}
                </option>
              ))}
            </select>
          </div>

          {/* Language Selector */}
          <div className="relative">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className="text-xs font-semibold pl-3 pr-8 py-2 rounded-2xl border border-slate-200 bg-white text-slate-800 shadow-2xs focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none cursor-pointer apple-press"
              title="Select Interface Language"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.flag} {l.nativeLabel}
                </option>
              ))}
            </select>
          </div>

          {/* Clean Sovereign Governance Status Badge */}
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200/80 shadow-2xs">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Human Gov Active</span>
          </div>
        </div>
      </div>
    </header>
  );
}
