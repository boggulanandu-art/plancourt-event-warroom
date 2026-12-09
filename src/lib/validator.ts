import type {
  BudgetBreakdown,
  EventBrief,
  EventPlan,
  ScheduleActivity,
  ValidationCheck,
  ValidationReport,
} from './types.ts';

export function sumBudget(budget: BudgetBreakdown): number {
  return (
    Math.round(budget.venue) +
    Math.round(budget.foodAndBeverages) +
    Math.round(budget.decoration) +
    Math.round(budget.equipment) +
    Math.round(budget.marketing) +
    Math.round(budget.transportation) +
    Math.round(budget.emergencyReserve)
  );
}

export function parseTimeToMinutes(timeStr: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(timeStr.trim());
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;
  return hours * 60 + minutes;
}

export function formatDuration(startTime: string, endTime: string): string {
  const start = parseTimeToMinutes(startTime);
  const end = parseTimeToMinutes(endTime);
  if (start === null || end === null || end <= start) return 'Invalid';
  const diff = end - start;
  const h = Math.floor(diff / 60);
  const m = diff % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

export interface ScheduleOverlap {
  first: ScheduleActivity;
  second: ScheduleActivity;
  overlapMinutes: number;
}

export function detectScheduleOverlaps(schedule: ScheduleActivity[]): ScheduleOverlap[] {
  const parsed = schedule
    .map((item) => ({
      item,
      start: parseTimeToMinutes(item.startTime),
      end: parseTimeToMinutes(item.endTime),
    }))
    .filter((entry): entry is { item: ScheduleActivity; start: number; end: number } => {
      return entry.start !== null && entry.end !== null && entry.end > entry.start;
    })
    .sort((a, b) => a.start - b.start);

  const overlaps: ScheduleOverlap[] = [];
  for (let i = 0; i < parsed.length; i++) {
    for (let j = i + 1; j < parsed.length; j++) {
      const a = parsed[i];
      const b = parsed[j];
      if (b.start < a.end) {
        overlaps.push({
          first: a.item,
          second: b.item,
          overlapMinutes: Math.min(a.end, b.end) - b.start,
        });
      }
    }
  }
  return overlaps;
}

export function formatInr(amount: number): string {
  const sign = amount < 0 ? '-' : '';
  const abs = Math.abs(Math.round(amount));
  return `${sign}₹${abs.toLocaleString('en-IN')}`;
}

export function runSmartValidation(plan: EventPlan, brief: EventBrief): ValidationReport {
  const checks: ValidationCheck[] = [];

  // 1. BUDGET VALIDATION
  const totalAllocatedInr = sumBudget(plan.budget);
  const reserveInr = Math.round(plan.budget.emergencyReserve);
  const plannedSpendInr = Math.max(0, totalAllocatedInr - reserveInr);
  const availableBudgetInr = Math.round(brief.budgetInr);
  const remainingBudgetInr = availableBudgetInr - totalAllocatedInr;
  const overspendInr = Math.max(0, totalAllocatedInr - availableBudgetInr);

  if (overspendInr > 0) {
    checks.push({
      id: 'budget-limit',
      domain: 'Budget',
      label: 'Total Budget Ceiling',
      status: 'FAIL',
      mandatory: true,
      detail: `Planned spend (${formatInr(plannedSpendInr)}) + Emergency reserve (${formatInr(reserveInr)}) = ${formatInr(totalAllocatedInr)} total allocated, creating a budget deficit of ${formatInr(overspendInr)} above the ${formatInr(availableBudgetInr)} ceiling.`,
    });
  } else {
    checks.push({
      id: 'budget-limit',
      domain: 'Budget',
      label: 'Total Budget Ceiling',
      status: 'PASS',
      mandatory: true,
      detail: `${formatInr(totalAllocatedInr)} total allocated (${formatInr(plannedSpendInr)} planned spend + ${formatInr(reserveInr)} reserve) within ${formatInr(availableBudgetInr)} ceiling (${formatInr(remainingBudgetInr)} unallocated balance).`,
    });
  }

  // Emergency reserve check (exact 5% policy of active budget ceiling)
  const reserveRatio = availableBudgetInr > 0 ? reserveInr / availableBudgetInr : 0;
  if (reserveInr <= 0) {
    checks.push({
      id: 'budget-reserve',
      domain: 'Budget',
      label: 'Emergency Reserve',
      status: 'FAIL',
      mandatory: true,
      detail: 'Emergency reserve is ₹0. At least 5% reserve of the budget ceiling is required to absorb day-of surprises.',
    });
  } else if (reserveRatio < 0.045) {
    checks.push({
      id: 'budget-reserve',
      domain: 'Budget',
      label: 'Emergency Reserve',
      status: 'WARNING',
      mandatory: false,
      detail: `Emergency reserve (${formatInr(reserveInr)}) is ${(reserveRatio * 100).toFixed(1)}% of ceiling; 5% (${formatInr(Math.round(availableBudgetInr * 0.05))}) is recommended.`,
    });
  } else {
    checks.push({
      id: 'budget-reserve',
      domain: 'Budget',
      label: 'Emergency Reserve',
      status: 'PASS',
      mandatory: true,
      detail: `${formatInr(reserveInr)} (${(reserveRatio * 100).toFixed(1)}%) emergency reserve allocated.`,
    });
  }

  // Food realism check per guest
  const foodPerGuest = brief.guests > 0 ? plan.budget.foodAndBeverages / brief.guests : 0;
  const minRealisticFoodPerGuest = brief.eventType === 'Wedding' ? 250 : brief.eventType === 'Conference' ? 150 : 60;
  if (plan.budget.foodAndBeverages <= 0) {
    checks.push({
      id: 'budget-catering',
      domain: 'Budget',
      label: 'Guest Catering Allocation',
      status: 'FAIL',
      mandatory: true,
      detail: 'Food and beverages allocation is ₹0 for guests.',
    });
  } else if (foodPerGuest < minRealisticFoodPerGuest) {
    checks.push({
      id: 'budget-catering',
      domain: 'Budget',
      label: 'Guest Catering Allocation',
      status: 'FAIL',
      mandatory: true,
      detail: `Catering works out to ${formatInr(foodPerGuest)}/guest for ${brief.guests} guests, below viable ₹${minRealisticFoodPerGuest}/guest minimum for a ${brief.eventType}.`,
    });
  } else {
    checks.push({
      id: 'budget-catering',
      domain: 'Budget',
      label: 'Guest Catering Allocation',
      status: 'PASS',
      mandatory: true,
      detail: `${formatInr(foodPerGuest)}/guest allocated across ${brief.guests} guests.`,
    });
  }

  // Negative or zero critical categories check
  const hasNegative = Object.values(plan.budget).some((v) => v < 0);
  if (hasNegative) {
    checks.push({
      id: 'budget-non-negative',
      domain: 'Budget',
      label: 'Category Integrity',
      status: 'FAIL',
      mandatory: true,
      detail: 'One or more budget line items contain negative values.',
    });
  }

  // 2. SCHEDULE VALIDATION
  const invalidTimeEntries = plan.schedule.filter((item) => {
    const s = parseTimeToMinutes(item.startTime);
    const e = parseTimeToMinutes(item.endTime);
    return s === null || e === null || e <= s;
  });

  if (plan.schedule.length === 0 || invalidTimeEntries.length > 0) {
    checks.push({
      id: 'schedule-time-validity',
      domain: 'Schedule',
      label: 'Time Window Validity',
      status: 'FAIL',
      mandatory: true,
      detail:
        plan.schedule.length === 0
          ? 'No scheduled activities found.'
          : `${invalidTimeEntries.map((i) => i.name).join(', ')} has invalid start/end times.`,
    });
  } else {
    checks.push({
      id: 'schedule-time-validity',
      domain: 'Schedule',
      label: 'Time Window Validity',
      status: 'PASS',
      mandatory: true,
      detail: `All ${plan.schedule.length} scheduled blocks have valid start and end times.`,
    });
  }

  const overlaps = detectScheduleOverlaps(plan.schedule);
  if (overlaps.length > 0) {
    const first = overlaps[0];
    checks.push({
      id: 'schedule-overlaps',
      domain: 'Schedule',
      label: 'Activity Overlap Check',
      status: 'FAIL',
      mandatory: true,
      detail: `${overlaps.length} schedule conflict${overlaps.length > 1 ? 's' : ''}: "${first.first.name}" (${first.first.startTime}–${first.first.endTime}) overlaps "${first.second.name}" (${first.second.startTime}–${first.second.endTime}) by ${first.overlapMinutes}m.`,
    });
  } else {
    checks.push({
      id: 'schedule-overlaps',
      domain: 'Schedule',
      label: 'Activity Overlap Check',
      status: 'PASS',
      mandatory: true,
      detail: 'Zero overlapping time slots across the full run-of-show.',
    });
  }

  // Setup & Teardown buffer check
  const hasSetupBlock = plan.schedule.some(
    (s) => s.phase === 'Setup' || /setup|soundcheck|registration|check-in|load-in|prep/i.test(s.name)
  );
  const hasTeardownBlock = plan.schedule.some(
    (s) => s.phase === 'Teardown' || /cleanup|teardown|wrap|strike|pack/i.test(s.name)
  );

  if (!hasSetupBlock || !hasTeardownBlock) {
    checks.push({
      id: 'schedule-buffers',
      domain: 'Schedule',
      label: 'Setup & Cleanup Windows',
      status: !hasSetupBlock ? 'FAIL' : 'WARNING',
      mandatory: !hasSetupBlock,
      detail: !hasSetupBlock
        ? 'Missing dedicated pre-event setup / soundcheck window in the schedule.'
        : 'Schedule includes setup buffer, but lacks an explicit post-event cleanup window.',
    });
  } else {
    checks.push({
      id: 'schedule-buffers',
      domain: 'Schedule',
      label: 'Setup & Cleanup Windows',
      status: 'PASS',
      mandatory: true,
      detail: 'Dedicated pre-event setup and post-event cleanup buffers verified.',
    });
  }

  // 3. TASK & BACKUP VALIDATION
  const taskTexts = plan.checklist.map((t) => `${t.title} ${t.category}`).join(' ').toLowerCase();
  const needsPowerOrTechBackup =
    brief.guests >= 50 ||
    brief.eventType === 'College Fest' ||
    brief.eventType === 'Conference' ||
    brief.eventType === 'Wedding' ||
    brief.eventType === 'Workshop';

  const hasBackupTask =
    /generator|power backup|ups|backup|hotspot|redundan|contingency|avr|inverter/i.test(taskTexts);

  if (needsPowerOrTechBackup && !hasBackupTask) {
    checks.push({
      id: 'tasks-backup',
      domain: 'Tasks',
      label: 'Power & Contingency Backup',
      status: 'FAIL',
      mandatory: true,
      detail: `Missing generator / power / technical backup preparation task for ${brief.guests}-guest ${brief.eventType}.`,
    });
  } else {
    checks.push({
      id: 'tasks-backup',
      domain: 'Tasks',
      label: 'Power & Contingency Backup',
      status: 'PASS',
      mandatory: true,
      detail: 'Verified contingency and power/technical backup tasks are assigned.',
    });
  }

  const hasDeadlines = plan.checklist.length >= 4 && plan.checklist.every((t) => Boolean(t.deadline.trim()));
  if (!hasDeadlines) {
    checks.push({
      id: 'tasks-deadlines',
      domain: 'Tasks',
      label: 'Checklist Deadlines',
      status: 'FAIL',
      mandatory: true,
      detail: 'Preparation checklist requires at least 4 tasks with explicit deadlines.',
    });
  } else {
    const doneCount = plan.checklist.filter((t) => t.completed).length;
    checks.push({
      id: 'tasks-deadlines',
      domain: 'Tasks',
      label: 'Checklist Deadlines',
      status: 'PASS',
      mandatory: true,
      detail: `${plan.checklist.length} dated tasks tracked (${doneCount}/${plan.checklist.length} marked complete).`,
    });
  }

  const failedMandatory = checks.filter((c) => c.mandatory && c.status === 'FAIL');
  const warningCount = checks.filter((c) => c.status === 'WARNING').length;
  const verdict = failedMandatory.length === 0 ? 'APPROVED' : 'NEEDS REVISION';

  const verdictSummary =
    verdict === 'APPROVED'
      ? warningCount > 0
        ? `All mandatory budget, schedule, and backup checks passed (${warningCount} advisory note${warningCount > 1 ? 's' : ''}).`
        : 'All mandatory validation checks passed with zero budget overruns or schedule overlaps.'
      : `${failedMandatory.length} mandatory check${failedMandatory.length > 1 ? 's' : ''} failed: ${failedMandatory.map((f) => f.label).join(', ')}.`;

  return {
    totalAllocatedInr,
    availableBudgetInr,
    remainingBudgetInr,
    overspendInr,
    scheduleConflictCount: overlaps.length + (invalidTimeEntries.length > 0 ? 1 : 0),
    missingTaskCount: (needsPowerOrTechBackup && !hasBackupTask ? 1 : 0) + (!hasDeadlines ? 1 : 0),
    checks,
    verdict,
    verdictSummary,
  };
}
