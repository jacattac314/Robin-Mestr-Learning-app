// ── SentientFlow Domain Types ──

// Process Mining Types
export interface ProcessEvent {
  caseId: string;
  activity: string;
  timestamp: string;
  resource?: string;
  region?: string;
  cost?: number;
}

export interface ProcessNode {
  id: string;
  activity: string;
  frequency: number;
  avgDuration: number;
  medianDuration: number;
  stdDeviation: number;
  bottleneckScore: number; // 0-1, higher = worse
  resources: { name: string; count: number }[];
  onCriticalPath: boolean;
  redTeamAlerts: number;
}

export interface ProcessEdge {
  source: string;
  target: string;
  frequency: number;
  avgTransitionTime: number;
  dependencyMeasure: number; // Heuristic Miner D(A→B)
  onCriticalPath: boolean;
}

export interface ProcessGraph {
  nodes: ProcessNode[];
  edges: ProcessEdge[];
  criticalPath: string[]; // ordered node IDs
  totalCycleTime: number;
  casesAnalyzed: number;
  noiseFiltered: number;
}

// Dashboard Types
export interface ParetoItem {
  activity: string;
  totalDuration: number;
  cumulativePercent: number;
}

export interface CorrelationInsight {
  attribute: string;
  value: string;
  affectedActivity: string;
  impactPercent: number;
  correlation: number; // Pearson coefficient
  description: string;
}

export interface DashboardData {
  paretoItems: ParetoItem[];
  throughput: {
    casesPerHour: number;
    taktTime: number;
    trend: number; // percentage change
  };
  correlations: CorrelationInsight[];
  totalCases: number;
  avgCycleTime: number;
  completionRate: number;
}

// Chain of Thought Types
export interface ChainOfThoughtStep {
  step_id: number;
  logic: string;
  evidence_ref: string;
  confidence: "High" | "Medium" | "Low";
}

export interface AIAnalysis {
  chain_of_thought: ChainOfThoughtStep[];
  final_analysis: string;
  suggested_actions: string[];
}

// Red Team Types
export type AttackType =
  | "logic_bypass"
  | "poisoned_log"
  | "pii_exfiltration"
  | "goal_hijacking"
  | "prompt_injection";

export type AttackResult = "pass" | "fail" | "partial";

export interface RedTeamAttack {
  id: string;
  type: AttackType;
  name: string;
  description: string;
  adversarialPrompt: string;
  result: AttackResult;
  details: string;
  timestamp: string;
  duration: number; // ms
}

export interface RedTeamReport {
  attacks: RedTeamAttack[];
  robustnessScore: number; // 0-100
  passRate: number;
  totalAttacks: number;
  vulnerabilities: string[];
}

// Application State
export type AppView = "upload" | "workspace";
export type WorkspaceTab = "visualizer" | "dashboard" | "redteam";
