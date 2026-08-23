export type RequestStatus = 'pending_review' | 'approved' | 'rejected' | 'escalated' | 'deferred';
export type EligibilityStatus = 'eligible' | 'ineligible' | 'needs_review' | 'no_ruleset_configured';
export type ConfidenceLevel = 'high' | 'medium' | 'needs_review';

export interface ExtractedData {
  request_type: string;
  location: string;
  estimated_cost: number;
  land_ownership_status: string;
  category: string;
  country_code: string;
  summary: string;
  people_affected?: number;
  is_commercial_or_private?: boolean;
}

export interface ComponentScores {
  eligibility_multiplier: number;
  evidence_score: number;
  people_affected_score: number;
  cost_efficiency_score: number;
  equity_bonus: number;
  total_raw_score: number;
}

export interface EvidenceDetails {
  dataset_name: string;
  matched_metric: string;
  local_value: string | number;
  benchmark_value: string | number;
  demand_deficit: string;
  evidence_score: number;
}

export interface CitizenRequest {
  id: string;
  nation_code: string;
  district: string;
  channel: string; // Voice, Text, Photo, SMS, WhatsApp, Public Meeting, Petition Letter, Direct Rep, Social Media, Gov Portal
  raw_text: string;
  normalized_text?: string;
  original_language?: string;
  audio_url?: string;
  image_url?: string;
  submitter_name?: string;
  
  extracted: ExtractedData;
  eligibility: EligibilityStatus;
  matched_rule?: string;
  citation: string;
  confidence: ConfidenceLevel;
  
  evidence_score: number;
  evidence_details?: EvidenceDetails;
  
  priority_score: number;
  component_scores?: ComponentScores;
  
  cluster_id?: string;
  is_duplicate: boolean;
  duplicate_count: number;
  similar_request_ids: string[];
  
  // Human-in-the-loop state (AI CANNOT SET APPROVED/REJECTED)
  status: RequestStatus;
  decision_notes?: string;
  decision_by?: string;
  decision_timestamp?: string;
  
  created_at: string;
  latitude?: number;
  longitude?: number;
  tags?: string[];
}

export interface EligibilityRule {
  rule_id: string;
  category: string;
  condition: string;
  citation: string;
  source_url: string;
  is_prohibited?: boolean;
}

export interface EquityCategory {
  name: string;
  target_pct: number;
  description: string;
}

export interface RulesetConfig {
  country_code: string;
  country_name: string;
  flag_emoji: string;
  scheme_name: string;
  scheme_code: string;
  authority: string;
  currency: string;
  currency_symbol: string;
  locale: string;
  budget_cap: number;
  budget_cap_formatted: string;
  guidelines_version: string;
  official_portal: string;
  eligibility_rules: EligibilityRule[];
  equity_categories?: EquityCategory[] | null;
}

export interface NationInfo {
  country_code: string;
  country_name: string;
  flag_emoji: string;
  status: 'active' | 'pending';
  ruleset_file: string | null;
  scheme_name: string;
  supported_languages: string[];
  districts: string[];
}

export interface DashboardStats {
  total_requests: number;
  eligible_works: number;
  ineligible_works: number;
  needs_review: number;
  avg_priority_score: number;
  budget_cap: number;
  currency_symbol: string;
  recommended_spend: number;
  approved_spend: number;
  budget_utilization_pct: number | null;
  sector_breakdown: Record<string, number>;
}
