import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCollegeFestDemo, buildSimulatedCustomTrial, buildWorkshopDemo } from './demoData.ts';
import { validateEventForm } from './formValidation.ts';
import { detectScheduleOverlaps, runSmartValidation, sumBudget } from './validator.ts';
import { applyWhatIfChallenge } from './whatIf.ts';

test('Demo 1 College Fest initial draft fails validation and final draft passes all 8 checks', () => {
  const demo = buildCollegeFestDemo();
  assert.equal(demo.initialValidation.verdict, 'NEEDS REVISION');
  assert.equal(demo.initialValidation.overspendInr, 5000);
  assert.equal(demo.initialValidation.scheduleConflictCount, 1);

  assert.equal(demo.finalValidation.verdict, 'APPROVED');
  assert.equal(demo.finalValidation.checks.length, 8);
  assert.equal(demo.finalValidation.checks.filter((c) => c.status === 'PASS').length, 8);
  assert.equal(demo.finalValidation.overspendInr, 0);
  assert.equal(demo.finalValidation.scheduleConflictCount, 0);
  assert.equal(sumBudget(demo.finalPlan.budget), 50000);
  assert.ok(demo.roundsUsed <= 2);

  // Terminology check: allocated reserve is never labelled as unallocated
  const reserveCheck = demo.finalValidation.checks.find((c) => c.id === 'budget-reserve');
  assert.ok(reserveCheck?.detail.includes('emergency reserve allocated'));
});

test('Demo 2 Workshop initial draft fails and final draft passes all 8 checks with 5% reserve within ₹15,000', () => {
  const demo = buildWorkshopDemo();
  assert.equal(demo.initialValidation.verdict, 'NEEDS REVISION');
  assert.ok(demo.initialValidation.overspendInr > 0);
  assert.equal(demo.finalValidation.verdict, 'APPROVED');
  assert.equal(demo.finalValidation.checks.length, 8);
  assert.equal(demo.finalPlan.budget.emergencyReserve, 750);
  assert.ok(sumBudget(demo.finalPlan.budget) <= 15000);
  assert.ok(demo.roundsUsed <= 2);
});

test('Custom simulated trial uses exact 5% emergency reserve and dynamically reflects custom event notes', () => {
  const custom = buildSimulatedCustomTrial({
    eventName: 'Autumn Jazz Courtyard',
    eventType: 'Custom Event',
    eventDate: '2026-12-28',
    budgetInr: 60000,
    guests: 120,
    description: 'Acoustic quartet and warm string lighting',
  });
  assert.equal(custom.finalValidation.verdict, 'APPROVED');
  assert.equal(custom.finalValidation.checks.length, 8);
  assert.equal(custom.finalPlan.budget.emergencyReserve, 3000);
  assert.ok(custom.strategy.strategicPillars.some((p) => p.includes('Acoustic quartet')));
});

test('Schedule overlap detector accurately catches overlapping activities', () => {
  const overlaps = detectScheduleOverlaps([
    { id: '1', name: 'A', startTime: '10:00', endTime: '12:00', responsibleTeam: 'T1', phase: 'Main Event' },
    { id: '2', name: 'B', startTime: '11:30', endTime: '12:30', responsibleTeam: 'T2', phase: 'Break' },
    { id: '3', name: 'C', startTime: '12:30', endTime: '13:30', responsibleTeam: 'T3', phase: 'Teardown' },
  ]);
  assert.equal(overlaps.length, 1);
  assert.equal(overlaps[0].overlapMinutes, 30);
});

test('Smart validation rejects unrealistic per-guest catering even if total fits ceiling', () => {
  const impossible = buildSimulatedCustomTrial({
    eventName: 'Mega Banquet',
    eventType: 'Wedding',
    eventDate: '2026-12-25',
    budgetInr: 10000,
    guests: 500,
  });
  assert.equal(impossible.finalValidation.verdict, 'NEEDS REVISION');
});

test('What-If Reduce Budget by 20% consistently updates budget, catering, 5% reserve, risks, checklist, and validation', () => {
  const demo = buildCollegeFestDemo();
  const whatIf = applyWhatIfChallenge(demo, 'REDUCE_BUDGET_20');
  assert.equal(whatIf.updatedBrief.budgetInr, 40000);
  assert.ok(sumBudget(whatIf.recalculatedPlan.budget) < sumBudget(demo.finalPlan.budget));
  assert.ok(whatIf.recalculatedPlan.budget.foodAndBeverages < demo.finalPlan.budget.foodAndBeverages);
  assert.equal(whatIf.recalculatedPlan.budget.emergencyReserve, 2000);
  assert.ok(whatIf.recalculatedPlan.risks.some((r) => r.id.startsWith('whatif-risk-')));
  assert.ok(whatIf.recalculatedPlan.checklist.some((t) => t.id === 'whatif-budget-cut'));
  assert.equal(whatIf.validation.checks.length, 8);
});

test('What-If Increase Guests by 50 holds exact 5% reserve, updates all 120->170 checklist items, and stays deterministic across repeated switches', () => {
  const custom = buildSimulatedCustomTrial({
    eventName: 'Campus Tech Gala',
    eventType: 'College Fest',
    eventDate: '2026-12-28',
    budgetInr: 45000,
    guests: 120,
    description: 'Annual department meetup',
  });
  const guestSurgeFirst = applyWhatIfChallenge(custom, 'INCREASE_GUESTS_50');
  assert.equal(guestSurgeFirst.updatedBrief.guests, 170);
  assert.equal(guestSurgeFirst.recalculatedPlan.budget.emergencyReserve, Math.round(45000 * 0.05));
  assert.equal(guestSurgeFirst.feasible, false);
  assert.equal(guestSurgeFirst.validation.verdict, 'NEEDS REVISION');
  assert.ok(guestSurgeFirst.validation.overspendInr > 0);
  assert.ok(guestSurgeFirst.recalculatedPlan.risks.some((r) => r.status === 'FAIL'));
  assert.ok(guestSurgeFirst.recalculatedPlan.checklist.some((t) => t.id === 'whatif-seating'));

  // Zero stale "120" guest numbers left anywhere in checklist titles after +50 guests
  const staleTask = guestSurgeFirst.recalculatedPlan.checklist.find((t) => /\b120\b/.test(t.title));
  assert.equal(staleTask, undefined);
  assert.ok(guestSurgeFirst.recalculatedPlan.checklist.some((t) => /\b170\b/.test(t.title)));

  // Baseline trial remains unmutated and switching back & forth yields exact deterministic numbers
  assert.equal(custom.brief.guests, 120);
  assert.ok(custom.finalPlan.checklist.some((t) => /\b120\b/.test(t.title)));
  applyWhatIfChallenge(custom, 'REDUCE_BUDGET_20');
  const guestSurgeSecond = applyWhatIfChallenge(custom, 'INCREASE_GUESTS_50');
  assert.equal(
    sumBudget(guestSurgeSecond.recalculatedPlan.budget),
    sumBudget(guestSurgeFirst.recalculatedPlan.budget)
  );
});

test('Event form validation catches empty fields and invalid numbers', () => {
  const invalid = validateEventForm({
    eventName: 'Hi',
    eventType: 'Workshop',
    eventDate: '',
    budgetInr: '500',
    guests: '0',
    description: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.eventName);
  assert.ok(invalid.errors.eventDate);
  assert.ok(invalid.errors.budgetInr);
  assert.ok(invalid.errors.guests);

  const valid = validateEventForm({
    eventName: 'Design Summit',
    eventType: 'Conference',
    eventDate: '2026-12-22',
    budgetInr: '80000',
    guests: '150',
    description: 'Product leaders meetup',
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.parsed?.budgetInr, 80000);
});
