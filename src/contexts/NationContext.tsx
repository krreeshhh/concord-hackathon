'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { NationInfo, RulesetConfig } from '@/types';
import { fetchNations, fetchRuleset, FALLBACK_NATIONS } from '@/lib/api';

interface NationContextType {
  nations: NationInfo[];
  activeNation: NationInfo;
  setActiveNationCode: (code: string) => void;
  activeDistrict: string;
  setActiveDistrict: (district: string) => void;
  activeRuleset: RulesetConfig | null;
  isLoadingRuleset: boolean;
  districts: string[];
  isConfigured: boolean;
}

const NationContext = createContext<NationContextType | undefined>(undefined);

export function NationProvider({ children }: { children: React.ReactNode }) {
  const [nations, setNations] = useState<NationInfo[]>(FALLBACK_NATIONS);
  const [activeNationCode, setActiveNationCodeState] = useState<string>('IND');
  const [activeDistrict, setActiveDistrict] = useState<string>('ALL');
  const [activeRuleset, setActiveRuleset] = useState<RulesetConfig | null>(null);
  const [isLoadingRuleset, setIsLoadingRuleset] = useState<boolean>(true);

  // Load nation registry on mount
  useEffect(() => {
    async function loadNations() {
      const data = await fetchNations();
      if (data && data.length > 0) {
        setNations(data);
      }
    }
    loadNations();
  }, []);

  // Fetch ruleset when active nation changes
  useEffect(() => {
    async function loadRules() {
      setIsLoadingRuleset(true);
      const rules = await fetchRuleset(activeNationCode);
      setActiveRuleset(rules);
      setIsLoadingRuleset(false);
      // Reset district to ALL or first available
      setActiveDistrict('ALL');
    }
    loadRules();
  }, [activeNationCode]);

  const activeNation = nations.find(n => n.country_code === activeNationCode) || nations[0];
  const isConfigured = activeNation.status === 'active';
  const districts = activeNation.districts || [];

  const setActiveNationCode = (code: string) => {
    setActiveNationCodeState(code.toUpperCase());
  };

  return (
    <NationContext.Provider
      value={{
        nations,
        activeNation,
        setActiveNationCode,
        activeDistrict,
        setActiveDistrict,
        activeRuleset,
        isLoadingRuleset,
        districts,
        isConfigured
      }}
    >
      {children}
    </NationContext.Provider>
  );
}

export function useNation() {
  const context = useContext(NationContext);
  if (!context) {
    throw new Error('useNation must be used within a NationProvider');
  }
  return context;
}
