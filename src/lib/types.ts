export type EventType =
  | 'College Fest'
  | 'Workshop'
  | 'Birthday Party'
  | 'Conference'
  | 'Wedding'
  | 'Custom Event';

export type TrialMode = 'demo' | 'live';

export type AgentId = 'mastermind' | 'workhorse' | 'advocate';

export type AgentStatus =
  | 'Waiting'
  | 'Analysing'
  | 'Working'
  | 'Reviewing'
  | 'Objecting'
  | 'Correcting'
  | 'Approved'
  | 'Needs Revision';

export type ValidationLevel = 'PASS' | 'WARNING' | 'FAIL';

export type VerdictDecision = 'APPROVED' | 'NEEDS REVISION';

export interface EventBrief {
  eventName: string;
  eventType: EventType;
  eventDate: string; // YYYY-MM-DD
  budgetInr: number;
  guests: number;
  description?: string;
}

export interface TaskAssignment {
  id: string;
  title: string;
  assignee: 'Workhorse';
  priority: 'High' | 'Medium' | 'Low';
  rationale: string;
}

export interface MastermindStrategy {
  summary: string;
  constraintsAnalysis: string;
  budgetCapPerGuest: number;
  recommendedReserveInr: number;
  strategicPillars: string[];
  mandatorySafeguards: string[];
  taskAssignments: TaskAssignment[];
}

export interface BudgetBreakdown {
  venue: number;
  foodAndBeverages: number;
  decoration: number;
  equipment: number;
  marketing: number;
  transportation: number;
  emergencyReserve: number;
}

export interface ScheduleActivity {
  id: string;
  name: string;
  startTime: string; // HH:MM (24h)
  endTime: string;   // HH:MM (24h)
  responsibleTeam: string;
  phase: 'Setup' | 'Main Event' | 'Break' | 'Teardown';
}

export interface ChecklistTask {
  id: string;
  title: string;
  deadline: string;
  priority: 'High' | 'Medium' | 'Low';
  category: 'Power & Backup' | 'Venue & Logistics' | 'Catering' | 'AV & Tech' | 'Safety & Ops' | 'Marketing';
  completed: boolean;
}

export interface EventRisk {
  id: string;
  title: string;
  severity: 'High' | 'Medium' | 'Low';
  mitigation: string;
  status: ValidationLevel;
}

export interface EventPlan {
  planLabel: string;
  budget: BudgetBreakdown;
  schedule: ScheduleActivity[];
  checklist: ChecklistTask[];
  risks: EventRisk[];
  notes: string;
}

export interface ObjectionItem {
  id: string;
  round: number;
  category: 'Budget' | 'Schedule' | 'Tasks & Backup' | 'Logistics';
  severity: 'Mandatory' | 'Advisory';
  title: string;
  detail: string;
  requestedFix: string;
  resolved: boolean;
  resolutionNote?: string;
}

export interface CorrectionRecord {
  round: number;
  summary: string;
  changesApplied: string[];
  totalBudgetAfter: number;
}

export interface ValidationCheck {
  id: string;
  domain: 'Budget' | 'Schedule' | 'Tasks';
  label: string;
  status: ValidationLevel;
  mandatory: boolean;
  detail: string;
}

export interface ValidationReport {
  totalAllocatedInr: number;
  availableBudgetInr: number;
  remainingBudgetInr: number;
  overspendInr: number;
  scheduleConflictCount: number;
  missingTaskCount: number;
  checks: ValidationCheck[];
  verdict: VerdictDecision;
  verdictSummary: string;
}

export interface CourtroomStep {
  id: string;
  agent: AgentId;
  status: AgentStatus;
  round: number;
  headline: string;
  message: string;
}

export interface TrialResult {
  id: string;
  mode: TrialMode;
  demoPresetId?: 'college-fest' | 'workshop';
  brief: EventBrief;
  strategy: MastermindStrategy;
  initialPlan: EventPlan;
  initialValidation: ValidationReport;
  objections: ObjectionItem[];
  corrections: CorrectionRecord[];
  finalPlan: EventPlan;
  finalValidation: ValidationReport;
  roundsUsed: number;
  maxRounds: number;
  timelineSteps: CourtroomStep[];
  createdAt: string;
}

export type WhatIfScenarioType = 'REDUCE_BUDGET_20' | 'INCREASE_GUESTS_50';

export interface WhatIfDelta {
  label: string;
  before: string;
  after: string;
  impact: 'Positive' | 'Warning' | 'Critical';
}

export interface WhatIfAnalysis {
  scenario: WhatIfScenarioType;
  title: string;
  updatedBrief: EventBrief;
  recalculatedPlan: EventPlan;
  validation: ValidationReport;
  deltas: WhatIfDelta[];
  feasible: boolean;
  explanation: string;
  agentReviewNote?: string;
}
