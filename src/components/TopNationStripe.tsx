'use client';

import React from 'react';
import { useNation } from '@/contexts/NationContext';
import { useLanguage } from '@/contexts/LanguageContext';

export function TopNationStripe() {
  const { activeNation } = useNation();
  const { t } = useLanguage();

  const code = activeNation.country_code;

  let stripeBackground = 'linear-gradient(to right, #065A82, #1C7293)';
  let isIndia = code === 'IND';
  let isSouthAfrica = code === 'ZAF';

  if (isIndia) {
    stripeBackground = 'linear-gradient(to right, #FF9933 0%, #FF9933 33.3%, #FFFFFF 33.3%, #FFFFFF 66.6%, #138808 66.6%, #138808 100%)';
  } else if (isSouthAfrica) {
    stripeBackground = 'linear-gradient(to right, #007A4D 0%, #007A4D 25%, #FFB81C 25%, #FFB81C 50%, #DE3831 50%, #DE3831 75%, #002395 75%, #002395 100%)';
  }

  return (
    <div className="relative w-full z-50">
      <div 
        className="h-1 w-full transition-all duration-500 shadow-2xs"
        style={{ background: stripeBackground }}
      />
      {isIndia && (
        <div className="hidden sm:flex absolute right-4 top-1.5 items-center gap-1.5 px-3 py-0.5 rounded-full bg-orange-50 text-orange-800 text-[11px] font-bold tracking-wide border border-orange-200 shadow-2xs">
          <span>🇮🇳</span>
          <span>{t('brics_chair')}</span>
        </div>
      )}
      {isSouthAfrica && (
        <div className="hidden sm:flex absolute right-4 top-1.5 items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold tracking-wide border border-emerald-200 shadow-2xs">
          <span>🇿🇦</span>
          <span>South Africa — CoGTA MIG Framework Active</span>
        </div>
      )}
    </div>
  );
}
