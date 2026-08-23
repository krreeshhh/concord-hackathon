import { CitizenRequest, RulesetConfig, NationInfo, DashboardStats, RequestStatus } from '@/types';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000/api';

// Initial client-side fallback seed in case backend is offline
export const FALLBACK_NATIONS: NationInfo[] = [
  {
    country_code: 'IND',
    country_name: 'India',
    flag_emoji: '🇮🇳',
    status: 'active',
    ruleset_file: 'india_mplads.json',
    scheme_name: 'MPLADS (Member of Parliament Local Area Development Scheme)',
    supported_languages: ['en', 'hi', 'ta'],
    districts: ['Varanasi, Uttar Pradesh', 'Madurai, Tamil Nadu', 'Wayanad, Kerala', 'Ranchi, Jharkhand', 'Pune, Maharashtra', 'Kamrup, Assam']
  },
  {
    country_code: 'ZAF',
    country_name: 'South Africa',
    flag_emoji: '🇿🇦',
    status: 'active',
    ruleset_file: 'south_africa_mig.json',
    scheme_name: 'MIG (Municipal Infrastructure Grant)',
    supported_languages: ['en', 'zu', 'xh', 'af'],
    districts: ['eThekwini Metropolitan, KwaZulu-Natal', 'City of Johannesburg, Gauteng', 'Capricorn District, Limpopo', 'Nelson Mandela Bay, Eastern Cape', 'Cape Winelands, Western Cape']
  },
  {
    country_code: 'BRA',
    country_name: 'Brazil',
    flag_emoji: '🇧🇷',
    status: 'pending',
    ruleset_file: null,
    scheme_name: 'PPA / PAC (Plano Plurianual)',
    supported_languages: ['pt', 'en'],
    districts: ['Salvador, Bahia', 'Manaus, Amazonas', 'Belo Horizonte, Minas Gerais']
  },
  {
    country_code: 'RUS',
    country_name: 'Russia',
    flag_emoji: '🇷🇺',
    status: 'pending',
    ruleset_file: null,
    scheme_name: 'National Projects (Housing & Urban Environment)',
    supported_languages: ['ru', 'en'],
    districts: ['Kazan, Tatarstan', 'Novosibirsk, Siberia', 'Nizhny Novgorod, Volga']
  },
  {
    country_code: 'CHN',
    country_name: 'China',
    flag_emoji: '🇨🇳',
    status: 'pending',
    ruleset_file: null,
    scheme_name: 'Rural Revitalization National Strategy',
    supported_languages: ['zh', 'en'],
    districts: ['Chengdu, Sichuan', 'Kunming, Yunnan', 'Xi\'an, Shaanxi']
  },
  {
    country_code: 'EGY',
    country_name: 'Egypt',
    flag_emoji: '🇪🇬',
    status: 'pending',
    ruleset_file: null,
    scheme_name: 'Decent Life Initiative (Hayah Karima)',
    supported_languages: ['ar', 'en'],
    districts: ['Asyut, Upper Egypt', 'Beheira, Nile Delta', 'Fayoum, Central Egypt']
  },
  {
    country_code: 'ETH',
    country_name: 'Ethiopia',
    flag_emoji: '🇪🇹',
    status: 'pending',
    ruleset_file: null,
    scheme_name: 'Productive Safety Net & Community Asset Fund',
    supported_languages: ['am', 'en', 'om'],
    districts: ['Oromia Special Zone', 'Hawassa, Sidama', 'Bahir Dar, Amhara']
  },
  {
    country_code: 'IRN',
    country_name: 'Iran',
    flag_emoji: '🇮🇷',
    status: 'pending',
    ruleset_file: null,
    scheme_name: 'Provincial Development & Construction Fund',
    supported_languages: ['fa', 'en'],
    districts: ['Isfahan Province', 'Shiraz, Fars', 'Tabriz, East Azerbaijan']
  },
  {
    country_code: 'SAU',
    country_name: 'Saudi Arabia',
    flag_emoji: '🇸🇦',
    status: 'pending',
    ruleset_file: null,
    scheme_name: 'Quality of Life Municipal Development Program',
    supported_languages: ['ar', 'en'],
    districts: ['Asir Region', 'Qassim Region', 'Eastern Province']
  },
  {
    country_code: 'ARE',
    country_name: 'United Arab Emirates',
    flag_emoji: '🇦🇪',
    status: 'pending',
    ruleset_file: null,
    scheme_name: 'National Community Infrastructure Program',
    supported_languages: ['ar', 'en'],
    districts: ['Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain']
  },
  {
    country_code: 'IDN',
    country_name: 'Indonesia',
    flag_emoji: '🇮🇩',
    status: 'pending',
    ruleset_file: null,
    scheme_name: 'Dana Desa (Village Infrastructure Fund)',
    supported_languages: ['id', 'en'],
    districts: ['Sleman, Yogyakarta', 'Banyuwangi, East Java', 'Badung, Bali']
  }
];

export async function fetchNations(): Promise<NationInfo[]> {
  try {
    const res = await fetch(`${API_BASE}/brics/nations`, { cache: 'no-store' });
    if (res.ok) return await res.json();
  } catch (err) {
    console.warn('[API] Using fallback nation list:', err);
  }
  return FALLBACK_NATIONS;
}

export async function fetchRuleset(countryCode: string): Promise<RulesetConfig | null> {
  try {
    const res = await fetch(`${API_BASE}/rulesets/${countryCode}`, { cache: 'no-store' });
    if (res.ok) return await res.json();
  } catch (err) {
    console.warn(`[API] Failed fetching ruleset for ${countryCode}:`, err);
  }
  return null;
}

export async function fetchRequests(nationCode?: string, district?: string): Promise<CitizenRequest[]> {
  try {
    const params = new URLSearchParams();
    if (nationCode && nationCode !== 'ALL') params.append('nation_code', nationCode);
    if (district && district !== 'ALL') params.append('district', district);
    
    const res = await fetch(`${API_BASE}/requests?${params.toString()}`, { cache: 'no-store' });
    if (res.ok) return await res.json();
  } catch (err) {
    console.warn('[API] Failed fetching requests:', err);
  }
  return [];
}

export async function fetchRequestById(id: string): Promise<CitizenRequest | null> {
  try {
    const res = await fetch(`${API_BASE}/requests/${id}`, { cache: 'no-store' });
    if (res.ok) return await res.json();
  } catch (err) {
    console.warn(`[API] Failed fetching request ${id}:`, err);
  }
  return null;
}

export async function submitHumanDecision(
  id: string,
  status: RequestStatus,
  decisionNotes: string,
  decisionBy: string = 'District Planning Officer'
): Promise<CitizenRequest | null> {
  try {
    const res = await fetch(`${API_BASE}/requests/${id}/decision`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        status,
        decision_notes: decisionNotes,
        decision_by: decisionBy
      })
    });
    if (res.ok) return await res.json();
  } catch (err) {
    console.error(`[API] Error submitting decision for ${id}:`, err);
  }
  return null;
}

export async function runPipeline(payload: {
  nation_code: string;
  district: string;
  channel?: string;
  raw_text: string;
  submitter_name?: string;
  original_language?: string;
}): Promise<{ request: CitizenRequest; stages_completed: string[]; ai_provenance: Record<string, any> }> {
  const res = await fetch(`${API_BASE}/pipeline/run`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    throw new Error(`Pipeline execution failed: ${res.statusText}`);
  }
  return await res.json();
}

export async function fetchDashboardStats(nationCode?: string): Promise<DashboardStats> {
  try {
    const params = new URLSearchParams();
    if (nationCode && nationCode !== 'ALL') params.append('nation_code', nationCode);
    const res = await fetch(`${API_BASE}/stats?${params.toString()}`, { cache: 'no-store' });
    if (res.ok) return await res.json();
  } catch (err) {
    console.warn('[API] Failed fetching dashboard stats:', err);
  }
  return {
    total_requests: 0,
    eligible_works: 0,
    ineligible_works: 0,
    needs_review: 0,
    avg_priority_score: 0.0,
    budget_cap: 50000000,
    currency_symbol: '₹',
    recommended_spend: 0,
    approved_spend: 0,
    budget_utilization_pct: null,
    sector_breakdown: {}
  };
}
