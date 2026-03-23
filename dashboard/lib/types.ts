// Types derived from templates/schemas/

export interface Portfolio {
  updated_at: string;
  budget: { total: number; spent: number };
  totals: {
    mrr: number;
    costs: number;
    profit: number;
    paid_users: number;
    active_projects: number;
    ideas_in_pipeline: number;
    killed_projects: number;
  };
  project_index: ProjectIndexEntry[];
  monthly_log: MonthlyLogEntry[];
}

export interface ProjectIndexEntry {
  id: string;
  name: string;
  status: string;
  health?: string;
}

export interface MonthlyLogEntry {
  month: string;
  revenue: number;
  costs: number;
  profit: number;
  notes?: string;
}

export interface QueueItem {
  id: string;
  created_at: string;
  project: string;
  title: string;
  what: string;
  content: string;
  platform: string;
  url: string;
  why: string;
  priority: "high" | "medium" | "low";
  estimated_minutes: number;
  status: "pending" | "approved" | "done" | "rejected";
  resolved_at: string | null;
  rejection_reason: string | null;
  result_url: string | null;
}

export interface Queue {
  updated_at: string;
  items: QueueItem[];
}

export interface Engagement {
  id: string;
  project_id: string;
  action_id?: string | null;
  platform: string;
  post_url: string;
  post_date: string;
  subreddit_or_target: string;
  impressions: number;
  upvotes: number;
  comments: number;
  clicks: number;
  signups: number;
  conversions: number;
  revenue_attributed: number;
  notes?: string | null;
  updated_at: string;
}

export interface Idea {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
  status: "draft" | "scored" | "validating" | "promoted" | "killed";
  promoted_to?: string | null;
  customer: {
    who: string;
    identity: string;
    pain_frequency: string;
    pain_cost: string;
  };
  product: {
    one_liner: string;
    desire_layers: string[];
  };
  market: {
    congregation: { name: string; url: string; size: string }[];
    alternatives: { name: string; price: string; weakness: string }[];
    gap: string;
  };
  revenue: {
    price_annual?: number | null;
    price_monthly?: number | null;
    free_tier_limit: string;
    price_anchor: string;
  };
  scoring: {
    must_haves: Record<string, boolean>;
    scores: Record<string, number>;
    total: number;
    all_must_haves_pass: boolean;
  };
  biggest_risk: string;
  honest_check: string;
}

export interface Project {
  id: string;
  from_idea?: string;
  name: string;
  slug: string;
  created_at: string;
  updated_at: string;
  status: "building" | "pre-launch" | "live" | "maintenance" | "killed";
  health: "green" | "yellow" | "red";
  launch_date?: string | null;
  product: {
    one_liner: string;
    core_workflow?: string;
    primary_desire?: string;
    tech_stack?: Record<string, { choice: string; cost_monthly: number }>;
    repo_url?: string | null;
    live_url?: string | null;
  };
  pricing: {
    free_tier_limit?: string;
    annual_price?: number | null;
    monthly_price?: number | null;
    price_anchor?: string;
    lemonsqueezy_product_id?: string | null;
    checkout_url?: string | null;
  };
  metrics: {
    mrr: number;
    costs_monthly: number;
    paid_users: number;
    free_users: number;
    churn_rate: number;
    conversion_rate: number;
    arpu_annual?: number;
    gross_margin?: number;
  };
  financials: {
    total_revenue: number;
    total_costs: number;
    total_profit: number;
    monthly: {
      month: string;
      revenue: number;
      costs: number;
      paid_users: number;
      free_users: number;
      churn_count: number;
      new_signups: number;
    }[];
  };
  distribution?: {
    channels: {
      platform: string;
      target: string;
      url: string;
      warmup_status: string;
    }[];
  };
  sprint?: {
    objective: string;
    tasks: { task: string; size: string; done: boolean; completed_at?: string | null }[];
  };
  kill_criteria?: {
    zero_paying_after_30d: boolean;
    churn_above_50pct_90d: boolean;
    zero_referrals_90d: boolean;
    costs_above_30pct_revenue_2mo: boolean;
    should_kill: boolean;
  };
}

export interface DevlogEntry {
  timestamp: string;
  session_type: string;
  objective: string;
  completed: string[];
  blockers: string[];
  decisions: { decision: string; reasoning: string }[];
  next: string;
}
