import type {
  BudgetBreakdown,
  ChecklistTask,
  EventBrief,
  EventPlan,
  EventRisk,
  TrialResult,
  ValidationReport,
  WhatIfAnalysis,
  WhatIfDelta,
  WhatIfScenarioType,
} from './types.ts';
import { formatInr, runSmartValidation, sumBudget } from './validator.ts';

function buildScenarioRisks(
  brief: EventBrief,
  budget: BudgetBreakdown,
  validation: ValidationReport
): EventRisk[] {
  const budgetCheck = validation.checks.find((c) => c.id === 'budget-limit');
  const reserveCheck = validation.checks.find((c) => c.id === 'budget-reserve');
  const cateringCheck = validation.checks.find((c) => c.id === 'budget-catering');
  const foodPerGuest = Math.round(budget.foodAndBeverages / Math.max(1, brief.guests));
  const plannedSpend = Math.max(0, validation.totalAllocatedInr - budget.emergencyReserve);

  return [
    {
      id: 'whatif-risk-budget',
      title:
        validation.overspendInr > 0
          ? `Budget deficit of ${formatInr(validation.overspendInr)} above ${formatInr(brief.budgetInr)} ceiling`
          : `Total allocated (${formatInr(validation.totalAllocatedInr)}) fits within ${formatInr(brief.budgetInr)} ceiling`,
      severity: validation.overspendInr > 0 ? 'High' : 'Low',
      mitigation:
        budgetCheck?.detail ??
        `Planned spend ${formatInr(plannedSpend)} + Reserve ${formatInr(budget.emergencyReserve)} = ${formatInr(validation.totalAllocatedInr)} total allocated.`,
      status: budgetCheck?.status ?? 'PASS',
    },
    {
      id: 'whatif-risk-catering',
      title: `Catering allocation at ${formatInr(foodPerGuest)}/guest for ${brief.guests} guests`,
      severity: cateringCheck?.status === 'FAIL' ? 'High' : 'Medium',
      mitigation:
        cateringCheck?.detail ??
        `Allocated ${formatInr(budget.foodAndBeverages)} across ${brief.guests} attendees.`,
      status: cateringCheck?.status ?? 'PASS',
    },
    {
      id: 'whatif-risk-reserve',
      title: `Emergency reserve held at ${formatInr(budget.emergencyReserve)} (5% of ${formatInr(brief.budgetInr)} ceiling)`,
      severity: reserveCheck?.status === 'PASS' ? 'Low' : 'Medium',
      mitigation:
        reserveCheck?.detail ??
        `Emergency reserve held at ${formatInr(budget.emergencyReserve)}.`,
      status: reserveCheck?.status ?? 'PASS',
    },
  ];
}

function updateChecklistForGuestCount(
  baseChecklist: ChecklistTask[],
  baseGuests: number,
  newGuests: number,
  scaledFood: number
): ChecklistTask[] {
  const guestPattern = new RegExp(`\\b${baseGuests}\\b`, 'g');
  const cleaned = baseChecklist
    .filter((t) => !t.id.startsWith('whatif-'))
    .map((task) => ({
      ...task,
      title: task.title.replace(guestPattern, String(newGuests)),
    }));

  const hasVenueCapacityTask = cleaned.some((t) => /venue|hall|seating|capacity/i.test(t.title));
  const hasCateringTask = cleaned.some((t) => /catering|plate|tea|food|refreshment/i.test(t.title));

  const extraTasks: ChecklistTask[] = [
    {
      id: 'whatif-seating',
      title: `Expand venue seating, badge kits & logistics capacity for ${newGuests} guests`,
      deadline: 'T-2 days',
      priority: 'High',
      category: 'Venue & Logistics',
      completed: false,
    },
  ];

  if (!hasVenueCapacityTask) {
    extraTasks.push({
      id: 'whatif-venue-cap',
      title: `Confirm venue capacity & safety exits for ${newGuests} guests`,
      deadline: 'T-5 days',
      priority: 'High',
      category: 'Venue & Logistics',
      completed: false,
    });
  }

  if (!hasCateringTask) {
    extraTasks.push({
      id: 'whatif-catering-count',
      title: `Lock updated catering order (${formatInr(scaledFood)}) for ${newGuests} plates`,
      deadline: 'T-3 days',
      priority: 'High',
      category: 'Catering',
      completed: false,
    });
  }

  return [...cleaned, ...extraTasks];
}

export function applyWhatIfChallenge(
  trial: TrialResult,
  scenario: WhatIfScenarioType
): WhatIfAnalysis {
  const baseBrief = trial.brief;
  const basePlan = trial.finalPlan;
  const baseTotal = sumBudget(basePlan.budget);
  const basePlannedSpend = Math.max(0, baseTotal - basePlan.budget.emergencyReserve);

  if (scenario === 'REDUCE_BUDGET_20') {
    const newBudgetCeiling = Math.round(baseBrief.budgetInr * 0.8);
    const updatedBrief: EventBrief = {
      ...baseBrief,
      budgetInr: newBudgetCeiling,
    };

    const scaleFactor = newBudgetCeiling / Math.max(1, baseTotal);
    const recalculatedBudget: BudgetBreakdown = {
      venue: Math.round(basePlan.budget.venue * (scaleFactor * 0.92)),
      foodAndBeverages: Math.round(basePlan.budget.foodAndBeverages * Math.max(0.82, scaleFactor)),
      decoration: Math.round(basePlan.budget.decoration * (scaleFactor * 0.7)),
      equipment: Math.round(basePlan.budget.equipment * Math.max(0.85, scaleFactor)),
      marketing: Math.round(basePlan.budget.marketing * (scaleFactor * 0.65)),
      transportation: Math.round(basePlan.budget.transportation * (scaleFactor * 0.8)),
      emergencyReserve: Math.round(newBudgetCeiling * 0.05),
    };

    const updatedChecklist: ChecklistTask[] = [
      ...basePlan.checklist.filter((t) => !t.id.startsWith('whatif-')),
      {
        id: 'whatif-budget-cut',
        title: `Renegotiate decor/marketing quotes & lock ${formatInr(recalculatedBudget.foodAndBeverages)} catering cap for ${updatedBrief.guests} guests`,
        deadline: 'T-3 days',
        priority: 'High',
        category: 'Catering',
        completed: false,
      },
    ];

    const draftPlan: EventPlan = {
      ...basePlan,
      planLabel: 'What-If Recalculation (-20% Budget)',
      budget: recalculatedBudget,
      checklist: updatedChecklist,
      notes: `Recalculated after reducing budget ceiling by 20% from ${formatInr(baseBrief.budgetInr)} to ${formatInr(newBudgetCeiling)}.`,
    };

    const validation = runSmartValidation(draftPlan, updatedBrief);
    const recalculatedPlan: EventPlan = {
      ...draftPlan,
      risks: buildScenarioRisks(updatedBrief, recalculatedBudget, validation),
    };

    const newTotal = sumBudget(recalculatedBudget);
    const newPlannedSpend = Math.max(0, newTotal - recalculatedBudget.emergencyReserve);
    const newPerGuest = Math.round(newBudgetCeiling / updatedBrief.guests);
    const oldPerGuest = Math.round(baseBrief.budgetInr / baseBrief.guests);
    const foodPerGuestAfter = Math.round(recalculatedBudget.foodAndBeverages / updatedBrief.guests);
    const deficit = Math.max(0, newTotal - newBudgetCeiling);
    const unallocatedBefore = Math.max(0, baseBrief.budgetInr - baseTotal);
    const unallocatedAfter = Math.max(0, newBudgetCeiling - newTotal);

    const deltas: WhatIfDelta[] = [
      {
        label: 'Budget Ceiling',
        before: formatInr(baseBrief.budgetInr),
        after: formatInr(newBudgetCeiling),
        impact: 'Warning',
      },
      {
        label: 'Planned Spend (Excl. Reserve)',
        before: formatInr(basePlannedSpend),
        after: formatInr(newPlannedSpend),
        impact: newTotal > newBudgetCeiling ? 'Critical' : 'Positive',
      },
      {
        label: 'Emergency Reserve (5%)',
        before: formatInr(basePlan.budget.emergencyReserve),
        after: formatInr(recalculatedBudget.emergencyReserve),
        impact: 'Warning',
      },
      {
        label: 'Total Allocated',
        before: formatInr(baseTotal),
        after: formatInr(newTotal),
        impact: newTotal > newBudgetCeiling ? 'Critical' : 'Positive',
      },
      {
        label: 'Catering Per Guest',
        before: `${formatInr(Math.round(basePlan.budget.foodAndBeverages / baseBrief.guests))}/guest`,
        after: `${formatInr(foodPerGuestAfter)}/guest`,
        impact: validation.checks.find((c) => c.id === 'budget-catering')?.status === 'FAIL' ? 'Critical' : 'Warning',
      },
      {
        label: deficit > 0 ? 'Budget Deficit' : 'Unallocated Balance',
        before: formatInr(unallocatedBefore),
        after: deficit > 0 ? `${formatInr(deficit)} deficit` : formatInr(unallocatedAfter),
        impact: deficit > 0 ? 'Critical' : 'Positive',
      },
    ];

    const feasible = validation.verdict === 'APPROVED';
    const explanation = feasible
      ? `Plan stays feasible with ${formatInr(newTotal)} total allocated (${formatInr(newPlannedSpend)} planned spend + ${formatInr(recalculatedBudget.emergencyReserve)} 5% reserve) under the ${formatInr(newBudgetCeiling)} ceiling, leaving ${formatInr(unallocatedAfter)} unallocated balance while protecting catering (${formatInr(foodPerGuestAfter)}/guest vs ${formatInr(newPerGuest)}/guest ceiling, down from ${formatInr(oldPerGuest)}/guest).`
      : `Plan is NOT feasible under the ${formatInr(newBudgetCeiling)} ceiling: ${validation.verdictSummary} Increase ceiling or reduce catering/decor scope.`;

    return {
      scenario,
      title: 'Reduce Budget by 20%',
      updatedBrief,
      recalculatedPlan,
      validation,
      deltas,
      feasible,
      explanation,
    };
  }

  // INCREASE_GUESTS_50
  const newGuests = baseBrief.guests + 50;
  const updatedBrief: EventBrief = {
    ...baseBrief,
    guests: newGuests,
  };

  const guestRatio = newGuests / Math.max(1, baseBrief.guests);
  const oldFoodPerGuest = basePlan.budget.foodAndBeverages / Math.max(1, baseBrief.guests);
  const scaledFood = Math.round(oldFoodPerGuest * newGuests);
  const scaledTransport = Math.round(basePlan.budget.transportation * Math.min(1.35, 1 + (guestRatio - 1) * 0.5));
  const scaledEquipment = Math.round(basePlan.budget.equipment * Math.min(1.2, 1 + (guestRatio - 1) * 0.25));
  // Emergency reserve always equals exact 5% of current budget ceiling
  const fixedReserve5Pct = Math.round(baseBrief.budgetInr * 0.05);

  const recalculatedBudget: BudgetBreakdown = {
    venue: basePlan.budget.venue,
    foodAndBeverages: scaledFood,
    decoration: basePlan.budget.decoration,
    equipment: scaledEquipment,
    marketing: basePlan.budget.marketing,
    transportation: scaledTransport,
    emergencyReserve: fixedReserve5Pct,
  };

  const updatedChecklist = updateChecklistForGuestCount(
    basePlan.checklist,
    baseBrief.guests,
    newGuests,
    scaledFood
  );

  const draftPlan: EventPlan = {
    ...basePlan,
    planLabel: 'What-If Recalculation (+50 Guests)',
    budget: recalculatedBudget,
    checklist: updatedChecklist,
    notes: `Recalculated variable catering, transport, and equipment for ${newGuests} guests (+50) while holding exact 5% reserve (${formatInr(fixedReserve5Pct)}) against ${formatInr(baseBrief.budgetInr)} budget ceiling.`,
  };

  const validation = runSmartValidation(draftPlan, updatedBrief);
  const recalculatedPlan: EventPlan = {
    ...draftPlan,
    risks: buildScenarioRisks(updatedBrief, recalculatedBudget, validation),
  };

  const newTotal = sumBudget(recalculatedBudget);
  const newPlannedSpend = Math.max(0, newTotal - recalculatedBudget.emergencyReserve);
  const deficit = Math.max(0, newTotal - baseBrief.budgetInr);
  const unallocatedAfter = Math.max(0, baseBrief.budgetInr - newTotal);
  const feasible = validation.verdict === 'APPROVED';

  const deltas: WhatIfDelta[] = [
    {
      label: 'Expected Guests',
      before: `${baseBrief.guests} guests`,
      after: `${newGuests} guests (+50)`,
      impact: 'Warning',
    },
    {
      label: 'Catering Cost (Scaled)',
      before: formatInr(basePlan.budget.foodAndBeverages),
      after: formatInr(scaledFood),
      impact: 'Critical',
    },
    {
      label: 'Planned Spend (Excl. Reserve)',
      before: formatInr(basePlannedSpend),
      after: formatInr(newPlannedSpend),
      impact: deficit > 0 ? 'Critical' : 'Warning',
    },
    {
      label: 'Emergency Reserve (5% of Ceiling)',
      before: formatInr(basePlan.budget.emergencyReserve),
      after: formatInr(fixedReserve5Pct),
      impact: 'Positive',
    },
    {
      label: 'Total Allocated',
      before: formatInr(baseTotal),
      after: formatInr(newTotal),
      impact: deficit > 0 ? 'Critical' : 'Positive',
    },
    {
      label: deficit > 0 ? 'Budget Deficit' : 'Unallocated Balance',
      before: formatInr(Math.max(0, baseBrief.budgetInr - baseTotal)),
      after: deficit > 0 ? `${formatInr(deficit)} deficit` : formatInr(unallocatedAfter),
      impact: deficit > 0 ? 'Critical' : 'Positive',
    },
  ];

  const explanation = feasible
    ? `Adding 50 guests (${newGuests} total) raises planned spend to ${formatInr(newPlannedSpend)} plus ${formatInr(fixedReserve5Pct)} (5%) emergency reserve = ${formatInr(newTotal)} total allocated, fitting within ${formatInr(baseBrief.budgetInr)} (${formatInr(unallocatedAfter)} unallocated balance remaining).`
    : `Adding 50 guests (${newGuests} total) raises planned spend to ${formatInr(newPlannedSpend)} plus ${formatInr(fixedReserve5Pct)} (5%) emergency reserve = ${formatInr(newTotal)} total allocated, creating a budget deficit of ${formatInr(deficit)} above the ${formatInr(baseBrief.budgetInr)} ceiling. Raise the budget by ${formatInr(deficit)} or trim per-guest catering.`;

  return {
    scenario,
    title: 'Increase Guests by 50',
    updatedBrief,
    recalculatedPlan,
    validation,
    deltas,
    feasible,
    explanation,
  };
}
