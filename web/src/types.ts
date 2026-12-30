/** Kiểu dữ liệu TypeScript cho báo cáo và bộ quy tắc tiền kiểm Day 8 (VinMotion GTM). */

export interface VerticalItem {
  id: string;
  name: string;
  priority: string;
  robot: string;
  deliverable: string;
  headline: string;
  layer1_gen_credits: number;
  layer2_qc_credits: number;
  total_credits: number;
}

export interface GuardrailRule {
  id: string;
  severity: "BLOCK" | "WARN";
  desc: string;
}

export interface SampleBrief {
  id: string;
  label: string;
  text: string;
}

export interface GuardrailFinding {
  rule_id: string;
  severity: "BLOCK" | "WARN";
  matched: string;
  fix: string;
}

export interface GuardrailReport {
  schema: "vita-qa-report/v2";
  credits_spent: 0;
  char_count: number;
  verdict: "PASS" | "WARN" | "BLOCK";
  block_count: number;
  warn_count: number;
  findings: GuardrailFinding[];
}

export interface AgendaItem {
  slot: string;
  owner: string;
  goal: string;
}

export interface ObjectionCard {
  role: string;
  objection: string;
  response: string;
}

export interface PilotGate {
  week: string;
  gate: string;
  criteria: string;
}

export interface ExpansionWave {
  wave: string;
  teams: string;
  kits: number;
  monthly_credits: number;
}

export interface WorkflowNode {
  id: string;
  type: string;
  label: string;
  config?: Record<string, unknown>;
  position: { x: number; y: number };
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  port?: string;
}

export interface WorkflowDoc {
  kind: string;
  version: number;
  workflow: {
    name: string;
    description: string;
    graph: {
      nodes: WorkflowNode[];
      edges: WorkflowEdge[];
    };
  };
}

export interface Day8Report {
  schema: string;
  day: number;
  upstream_source_mode: string;
  upstream: {
    day7: {
      customer_name: string;
      entry_monthly_credits: number;
      scale_12m_monthly_credits: number;
    };
    upstream_metrics: {
      day1_smoke_credits: number;
      day2_probe_credits: number;
      day3_judge_v2_kappa: number;
      day3_eval_saving_pct: number;
      day4_repair_saving_pct: number;
      day6_ltv_cac_ratio: number;
    };
  };
  kpis: {
    vertical_count: number;
    guardrail_rule_count: number;
    objection_count: number;
    workflow_nodes: number;
    workflow_edges: number;
    savings_pct_baseline: number;
  };
  verticals: VerticalItem[];
  guardrail_rules: GuardrailRule[];
  sample_briefs: SampleBrief[];
  meeting_agenda: AgendaItem[];
  objections: ObjectionCard[];
  pilot_gates: PilotGate[];
  expansion_waves: ExpansionWave[];
}
