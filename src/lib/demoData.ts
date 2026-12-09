import type {
  BudgetBreakdown,
  ChecklistTask,
  CorrectionRecord,
  CourtroomStep,
  EventBrief,
  EventPlan,
  MastermindStrategy,
  ObjectionItem,
  ScheduleActivity,
  TrialResult,
} from './types.ts';
import { formatInr, runSmartValidation, sumBudget } from './validator.ts';

export function buildCollegeFestDemo(): TrialResult {
  const brief: EventBrief = {
    eventName: 'TechnoSpark Annual College Fest',
    eventType: 'College Fest',
    eventDate: '2026-12-20',
    budgetInr: 50000,
    guests: 200,
    description: 'Inter-college coding hackathon, stage cultural showcase, and student food stalls.',
  };

  const strategy: MastermindStrategy = {
    summary:
      'Execute a high-energy 10-hour campus fest for 200 attendees within ₹50,000 (₹250/guest) by anchoring free campus auditorium space and prioritizing power resilience and clean stage handoffs.',
    constraintsAnalysis:
      'At ₹250 per guest, vendor catering and AV sound rentals must stay tightly capped while preserving at least ₹2,500 (5%) as an emergency reserve.',
    budgetCapPerGuest: 250,
    recommendedReserveInr: 2500,
    strategicPillars: [
      'Lock campus auditorium early to keep venue costs under ₹8,000',
      'Separate coding hackathon floor from main stage audio soundcheck',
      'Mandate diesel generator or campus UPS backup before evening stage acts',
      'Maintain a ₹2,500 day-of contingency reserve',
    ],
    mandatorySafeguards: [
      'Minimum 5% emergency reserve (₹2,500)',
      'Zero schedule overlap between Hackathon & Main Stage Soundcheck',
      'Confirmed power generator backup & volunteer medical desk',
    ],
    taskAssignments: [
      {
        id: 't-1',
        title: 'Build 7-category INR budget sheet for 200 guests',
        assignee: 'Workhorse',
        priority: 'High',
        rationale: 'Prevent hidden AV and catering overruns before booking vendors.',
      },
      {
        id: 't-2',
        title: 'Sequence hackathon, stage showcase & setup buffers',
        assignee: 'Workhorse',
        priority: 'High',
        rationale: 'Eliminate audio interference and rushing between acts.',
      },
      {
        id: 't-3',
        title: 'Draft vendor & safety preparation checklist',
        assignee: 'Workhorse',
        priority: 'Medium',
        rationale: 'Ensure power backup and student registrations are locked T-3 days.',
      },
    ],
  };

  const initialPlan: EventPlan = {
    planLabel: 'Initial Draft (Round 0)',
    budget: {
      venue: 10000,
      foodAndBeverages: 20000,
      decoration: 7500,
      equipment: 9500,
      marketing: 4500,
      transportation: 3500,
      emergencyReserve: 0,
    },
    schedule: [
      {
        id: 's-1',
        name: 'Gates Open & Student Check-In',
        startTime: '09:00',
        endTime: '10:00',
        responsibleTeam: 'Registration Desk',
        phase: 'Setup',
      },
      {
        id: 's-2',
        name: 'Inter-College Coding Hackathon',
        startTime: '10:00',
        endTime: '13:00',
        responsibleTeam: 'Tech Committee',
        phase: 'Main Event',
      },
      {
        id: 's-3',
        name: 'Cultural Stage Soundcheck & Mic Rigging',
        startTime: '12:00',
        endTime: '13:30',
        responsibleTeam: 'AV & Stage Crew',
        phase: 'Main Event',
      },
      {
        id: 's-4',
        name: 'Lunch & Campus Food Stalls',
        startTime: '13:30',
        endTime: '14:30',
        responsibleTeam: 'Catering Team',
        phase: 'Break',
      },
      {
        id: 's-5',
        name: 'Cultural Finale & Prize Distribution',
        startTime: '14:30',
        endTime: '17:30',
        responsibleTeam: 'Cultural Lead',
        phase: 'Main Event',
      },
    ],
    checklist: [
      {
        id: 'c-1',
        title: 'Confirm auditorium booking permit with dean office',
        deadline: 'T-7 days',
        priority: 'High',
        category: 'Venue & Logistics',
        completed: true,
      },
      {
        id: 'c-2',
        title: 'Lock catering count & boxed refreshment menu for 200 guests',
        deadline: 'T-5 days',
        priority: 'High',
        category: 'Catering',
        completed: true,
      },
      {
        id: 'c-3',
        title: 'Print campus posters and QR pass badges',
        deadline: 'T-4 days',
        priority: 'Medium',
        category: 'Marketing',
        completed: false,
      },
      {
        id: 'c-4',
        title: 'Deliver stage speakers and cordless mics',
        deadline: 'T-1 day',
        priority: 'High',
        category: 'AV & Tech',
        completed: false,
      },
    ],
    risks: [
      {
        id: 'r-1',
        title: 'Budget overrun of ₹5,000 above approved ₹50,000 ceiling',
        severity: 'High',
        mitigation: 'Trim decor & marketing print spend and reallocate ₹2,500 into reserve.',
        status: 'FAIL',
      },
      {
        id: 'r-2',
        title: 'Soundcheck overlaps Hackathon by 60 minutes (12:00–13:00)',
        severity: 'High',
        mitigation: 'Move soundcheck to 13:00–13:45 after coding submissions lock.',
        status: 'FAIL',
      },
      {
        id: 'r-3',
        title: 'No power generator backup or post-event cleanup window',
        severity: 'High',
        mitigation: 'Add campus generator test task & 17:30–18:15 venue cleanup block.',
        status: 'FAIL',
      },
    ],
    notes: 'First draft compiled quickly for rapid review; exceeded cap and skipped backup checks.',
  };

  const initialValidation = runSmartValidation(initialPlan, brief);

  const objections: ObjectionItem[] = [
    {
      id: 'obj-1',
      round: 1,
      category: 'Budget',
      severity: 'Mandatory',
      title: 'Budget exceeds ₹50,000 limit by ₹5,000',
      detail: 'Initial allocation totals ₹55,000 with ₹0 emergency reserve, leaving zero safety margin.',
      requestedFix: 'Cut ₹7,500 across decor, venue, and transport; restore ₹2,500 emergency reserve so total stays at ₹50,000.',
      resolved: true,
      resolutionNote: 'Trimmed decor to ₹4,500, venue to ₹8,000, transport to ₹2,500, marketing to ₹3,500; added ₹2,500 reserve.',
    },
    {
      id: 'obj-2',
      round: 1,
      category: 'Schedule',
      severity: 'Mandatory',
      title: 'Hackathon overlaps Stage Soundcheck (12:00–13:00)',
      detail: 'Cultural Stage Soundcheck (12:00–13:30) collides with active Hackathon coding (10:00–13:00) and leaves no cleanup window.',
      requestedFix: 'Reschedule Soundcheck after Hackathon wraps at 13:00 and add a dedicated cleanup block at 17:30.',
      resolved: true,
      resolutionNote: 'Moved Soundcheck to 13:00–13:45 during lunch turnover and added 17:30–18:15 Hall Cleanup & Load-Out.',
    },
    {
      id: 'obj-3',
      round: 1,
      category: 'Tasks & Backup',
      severity: 'Mandatory',
      title: 'Generator backup & power failover missing',
      detail: 'For 200 guests and stage AV equipment, a voltage dip or power cut will halt both the hackathon and finale.',
      requestedFix: 'Add mandatory Generator / UPS Backup verification and volunteer first-aid desk task before T-2 days.',
      resolved: true,
      resolutionNote: 'Added 5kVA Generator Backup & UPS Load Test (T-2 days) plus First-Aid & Crowd Safety Station task.',
    },
  ];

  const finalPlan: EventPlan = {
    planLabel: 'Revised & Validated Plan (Round 1)',
    budget: {
      venue: 8000,
      foodAndBeverages: 19500,
      decoration: 4500,
      equipment: 9500,
      marketing: 3500,
      transportation: 2500,
      emergencyReserve: 2500,
    },
    schedule: [
      {
        id: 's-0',
        name: 'Stage Rigging, Power Check & Registration Setup',
        startTime: '08:00',
        endTime: '09:00',
        responsibleTeam: 'Ops & Safety Crew',
        phase: 'Setup',
      },
      {
        id: 's-1',
        name: 'Gates Open & Student Check-In',
        startTime: '09:00',
        endTime: '10:00',
        responsibleTeam: 'Registration Desk',
        phase: 'Setup',
      },
      {
        id: 's-2',
        name: 'Inter-College Coding Hackathon',
        startTime: '10:00',
        endTime: '13:00',
        responsibleTeam: 'Tech Committee',
        phase: 'Main Event',
      },
      {
        id: 's-3',
        name: 'Lunch Break & Cultural Stage Soundcheck',
        startTime: '13:00',
        endTime: '14:15',
        responsibleTeam: 'Catering & AV Crew',
        phase: 'Break',
      },
      {
        id: 's-4',
        name: 'Cultural Finale & Prize Distribution',
        startTime: '14:15',
        endTime: '17:30',
        responsibleTeam: 'Cultural Lead',
        phase: 'Main Event',
      },
      {
        id: 's-5',
        name: 'Hall Cleanup, Equipment Pack & Venue Handover',
        startTime: '17:30',
        endTime: '18:15',
        responsibleTeam: 'Logistics Team',
        phase: 'Teardown',
      },
    ],
    checklist: [
      {
        id: 'c-1',
        title: 'Confirm auditorium booking permit with dean office',
        deadline: 'T-7 days',
        priority: 'High',
        category: 'Venue & Logistics',
        completed: true,
      },
      {
        id: 'c-2',
        title: 'Lock catering count & boxed refreshment menu for 200 guests',
        deadline: 'T-5 days',
        priority: 'High',
        category: 'Catering',
        completed: true,
      },
      {
        id: 'c-3',
        title: 'Digital-first QR invites & minimal directional signage',
        deadline: 'T-4 days',
        priority: 'Medium',
        category: 'Marketing',
        completed: true,
      },
      {
        id: 'c-4',
        title: 'Test 5kVA Generator Backup & UPS failover for stage & hackathon Wi-Fi',
        deadline: 'T-2 days',
        priority: 'High',
        category: 'Power & Backup',
        completed: false,
      },
      {
        id: 'c-5',
        title: 'Deliver stage speakers, cordless mics, and spare HDMI cables',
        deadline: 'T-1 day',
        priority: 'High',
        category: 'AV & Tech',
        completed: false,
      },
      {
        id: 'c-6',
        title: 'Set up volunteer first-aid kit & emergency exit signoff',
        deadline: 'Event Day 08:00',
        priority: 'High',
        category: 'Safety & Ops',
        completed: false,
      },
    ],
    risks: [
      {
        id: 'r-1',
        title: 'Grid power fluctuation during cultural finale',
        severity: 'Medium',
        mitigation: '5kVA generator backup tested at T-2 days and ₹2,500 emergency reserve held.',
        status: 'PASS',
      },
      {
        id: 'r-2',
        title: 'Late hackathon judging delaying finale start',
        severity: 'Low',
        mitigation: '75-minute lunch & stage soundcheck window buffers transitions cleanly.',
        status: 'PASS',
      },
    ],
    notes: 'All mandatory objections addressed in Round 1 and verified by independent code validation.',
  };

  const finalValidation = runSmartValidation(finalPlan, brief);

  const corrections: CorrectionRecord[] = [
    {
      round: 1,
      summary: 'Rebalanced ₹55,000 budget down to ₹50,000, eliminated Hackathon/Soundcheck overlap, and added generator backup + cleanup slot.',
      changesApplied: [
        'Reduced total spend from ₹55,000 to ₹50,000 (saved ₹7,500 on decor/venue/print, funded ₹2,500 reserve)',
        'Separated Hackathon (10:00–13:00) from Stage Soundcheck (13:00–14:15)',
        'Added 08:00–09:00 Power/Rigging Setup and 17:30–18:15 Hall Cleanup blocks',
        'Added T-2 days 5kVA Generator Backup & UPS Load Test checklist item',
      ],
      totalBudgetAfter: sumBudget(finalPlan.budget),
    },
  ];

  const timelineSteps: CourtroomStep[] = [
    {
      id: 'step-1',
      agent: 'mastermind',
      status: 'Analysing',
      round: 0,
      headline: 'Mastermind breaks down ₹50,000 fest strategy',
      message: 'Set ₹250/guest ceiling, mandated ₹2,500 emergency reserve, and separated tech floor from stage audio.',
    },
    {
      id: 'step-2',
      agent: 'workhorse',
      status: 'Working',
      round: 0,
      headline: 'Workhorse compiles initial draft (₹55,000)',
      message: 'Generated 7-line budget, 5-slot schedule, and 4 checklist items for 200 students.',
    },
    {
      id: 'step-3',
      agent: 'advocate',
      status: 'Objecting',
      round: 1,
      headline: "Devil's Advocate raises 3 mandatory objections",
      message: 'Flagged ₹5,000 overspend, 60-minute Hackathon vs Soundcheck overlap, and missing generator backup.',
    },
    {
      id: 'step-4',
      agent: 'workhorse',
      status: 'Correcting',
      round: 1,
      headline: 'Workhorse executes Round 1 corrections',
      message: 'Rebalanced total to ₹50,000 with ₹2,500 reserve, resolved schedule overlap, and scheduled generator test.',
    },
    {
      id: 'step-5',
      agent: 'advocate',
      status: 'Approved',
      round: 1,
      headline: 'Smart Validation & Audit Cleared',
      message: 'All mandatory budget, overlap, setup/cleanup, and backup checks returned PASS.',
    },
  ];

  return {
    id: 'demo-college-fest',
    mode: 'demo',
    demoPresetId: 'college-fest',
    brief,
    strategy,
    initialPlan,
    initialValidation,
    objections,
    corrections,
    finalPlan,
    finalValidation,
    roundsUsed: 1,
    maxRounds: 2,
    timelineSteps,
    createdAt: new Date().toISOString(),
  };
}

export function buildWorkshopDemo(): TrialResult {
  const brief: EventBrief = {
    eventName: 'Hands-On UI & Product Design Workshop',
    eventType: 'Workshop',
    eventDate: '2026-12-18',
    budgetInr: 15000,
    guests: 60,
    description: 'Half-day interactive studio workshop with workbooks, tea/snacks, and live prototyping.',
  };

  const strategy: MastermindStrategy = {
    summary:
      'Deliver a focused 5-hour practical workshop for 60 attendees within ₹15,000 (₹250/guest) with zero AV/Wi-Fi downtime and crisp refreshment transitions.',
    constraintsAnalysis:
      'Workshop budgets fail silently on last-minute dongle/projector rentals and printed workbook waste; lock ₹750 (5%) emergency reserve.',
    budgetCapPerGuest: 250,
    recommendedReserveInr: 750,
    strategicPillars: [
      'Cap food & tea break near ₹100/guest (~₹5,950) to protect AV quality',
      'Mandate 45-min pre-workshop projector, mic, and Wi-Fi stress test',
      'Provide digital workbook PDFs alongside light printed reference sheets',
    ],
    mandatorySafeguards: [
      '₹750 emergency reserve (exact 5% of ceiling)',
      'Backup 4G/5G Wi-Fi hotspot & spare HDMI/USB-C adapters',
      'Zero overlap between Lab Block and Tea Break',
    ],
    taskAssignments: [
      {
        id: 'wt-1',
        title: 'Allocate ₹15,000 across 7 workshop categories',
        assignee: 'Workhorse',
        priority: 'High',
        rationale: 'Balance venue, kits, AV, and snacks for 60 participants.',
      },
      {
        id: 'wt-2',
        title: 'Build tight half-day run-of-show with lab buffer',
        assignee: 'Workhorse',
        priority: 'High',
        rationale: 'Keep hands-on exercises uninterrupted.',
      },
    ],
  };

  const initialPlan: EventPlan = {
    planLabel: 'Initial Draft (Round 0)',
    budget: {
      venue: 4000,
      foodAndBeverages: 6300,
      decoration: 1200,
      equipment: 2500,
      marketing: 1800,
      transportation: 1000,
      emergencyReserve: 0,
    },
    schedule: [
      {
        id: 'ws-1',
        name: 'Participant Check-In & Seating',
        startTime: '09:30',
        endTime: '10:00',
        responsibleTeam: 'Host Team',
        phase: 'Setup',
      },
      {
        id: 'ws-2',
        name: 'Keynote & Hands-On Prototyping Lab',
        startTime: '10:00',
        endTime: '11:45',
        responsibleTeam: 'Lead Instructor',
        phase: 'Main Event',
      },
      {
        id: 'ws-3',
        name: 'Tea Break & Mentor Table Q&A',
        startTime: '11:30',
        endTime: '12:15',
        responsibleTeam: 'Catering & Mentors',
        phase: 'Break',
      },
      {
        id: 'ws-4',
        name: 'Team Demos & Closing Feedback',
        startTime: '12:15',
        endTime: '13:30',
        responsibleTeam: 'Lead Instructor',
        phase: 'Main Event',
      },
    ],
    checklist: [
      {
        id: 'wc-1',
        title: 'Confirm seminar hall chairs and power strips for 60 laptops',
        deadline: 'T-5 days',
        priority: 'High',
        category: 'Venue & Logistics',
        completed: true,
      },
      {
        id: 'wc-2',
        title: 'Order tea, cookies, and sandwich boxes for 60 guests',
        deadline: 'T-2 days',
        priority: 'High',
        category: 'Catering',
        completed: true,
      },
      {
        id: 'wc-3',
        title: 'Print 60 workshop badge cards',
        deadline: 'T-1 day',
        priority: 'Medium',
        category: 'Marketing',
        completed: false,
      },
    ],
    risks: [
      {
        id: 'wr-1',
        title: 'Overspend of ₹1,800 above ₹15,000 limit',
        severity: 'High',
        mitigation: 'Trim printed flyers and stage decor.',
        status: 'FAIL',
      },
    ],
    notes: 'Initial workshop plan overspent on print/decor and overlapped tea break with lab wrap-up.',
  };

  const initialValidation = runSmartValidation(initialPlan, brief);

  const objections: ObjectionItem[] = [
    {
      id: 'wobj-1',
      round: 1,
      category: 'Budget',
      severity: 'Mandatory',
      title: 'Budget exceeds ₹15,000 limit by ₹1,800',
      detail: 'Allocated ₹16,800 with ₹0 emergency reserve.',
      requestedFix: 'Shift marketing to digital campus channels, trim decor, and allocate ₹750 (5%) emergency reserve within ₹15,000.',
      resolved: true,
      resolutionNote: 'Trimmed total allocated to ₹14,600 (₹13,850 planned spend + ₹750 emergency reserve, leaving ₹400 unallocated balance).',
    },
    {
      id: 'wobj-2',
      round: 1,
      category: 'Schedule',
      severity: 'Mandatory',
      title: 'Prototyping Lab overlaps Tea Break (11:30–11:45)',
      detail: 'Lab ends at 11:45 while Tea Break starts at 11:30, plus cleanup block is missing.',
      requestedFix: 'Sequence Tea Break at 11:45–12:15 and add 13:30–14:00 Room Reset & Cleanup.',
      resolved: true,
      resolutionNote: 'Aligned Lab (10:00–11:45) -> Tea Break (11:45–12:15) -> Demos (12:15–13:30) -> Cleanup (13:30–14:00).',
    },
    {
      id: 'wobj-3',
      round: 1,
      category: 'Tasks & Backup',
      severity: 'Mandatory',
      title: 'Missing Wi-Fi/power backup & fewer than 4 checklist tasks',
      detail: '60 laptops require verified extension boards, backup 5G hotspot, and spare HDMI adapters.',
      requestedFix: 'Add pre-event Power & Wi-Fi Hotspot Backup Check and bring checklist to 5 dated tasks.',
      resolved: true,
      resolutionNote: 'Added 5G Hotspot / Power Strip Backup Test and Laptop Charger Safety Check.',
    },
  ];

  const finalPlan: EventPlan = {
    planLabel: 'Revised & Validated Plan (Round 1)',
    budget: {
      venue: 3500,
      foodAndBeverages: 5950,
      decoration: 500,
      equipment: 2400,
      marketing: 700,
      transportation: 800,
      emergencyReserve: 750,
    },
    schedule: [
      {
        id: 'ws-0',
        name: 'Projector, Wi-Fi Hotspot & Power Strip Setup',
        startTime: '08:45',
        endTime: '09:30',
        responsibleTeam: 'Tech Ops',
        phase: 'Setup',
      },
      {
        id: 'ws-1',
        name: 'Participant Check-In & Seating',
        startTime: '09:30',
        endTime: '10:00',
        responsibleTeam: 'Host Team',
        phase: 'Setup',
      },
      {
        id: 'ws-2',
        name: 'Keynote & Hands-On Prototyping Lab',
        startTime: '10:00',
        endTime: '11:45',
        responsibleTeam: 'Lead Instructor',
        phase: 'Main Event',
      },
      {
        id: 'ws-3',
        name: 'Tea Break & Mentor Table Q&A',
        startTime: '11:45',
        endTime: '12:15',
        responsibleTeam: 'Catering & Mentors',
        phase: 'Break',
      },
      {
        id: 'ws-4',
        name: 'Team Demos & Closing Feedback',
        startTime: '12:15',
        endTime: '13:30',
        responsibleTeam: 'Lead Instructor',
        phase: 'Main Event',
      },
      {
        id: 'ws-5',
        name: 'Room Reset, AV Pack-Up & Cleanup',
        startTime: '13:30',
        endTime: '14:00',
        responsibleTeam: 'Host Team',
        phase: 'Teardown',
      },
    ],
    checklist: [
      {
        id: 'wc-1',
        title: 'Confirm seminar hall chairs and power strips for 60 laptops',
        deadline: 'T-5 days',
        priority: 'High',
        category: 'Venue & Logistics',
        completed: true,
      },
      {
        id: 'wc-2',
        title: 'Order tea, cookies, and sandwich boxes for 60 guests',
        deadline: 'T-2 days',
        priority: 'High',
        category: 'Catering',
        completed: true,
      },
      {
        id: 'wc-3',
        title: 'Send digital PDF workbook link & 60 QR check-in passes',
        deadline: 'T-1 day',
        priority: 'Medium',
        category: 'Marketing',
        completed: true,
      },
      {
        id: 'wc-4',
        title: 'Prepare backup 5G Wi-Fi hotspot, UPS strip & spare HDMI/USB-C adapters',
        deadline: 'T-1 day',
        priority: 'High',
        category: 'Power & Backup',
        completed: false,
      },
      {
        id: 'wc-5',
        title: 'Run live projector & audio check before doors open',
        deadline: 'Event Day 08:45',
        priority: 'High',
        category: 'AV & Tech',
        completed: false,
      },
    ],
    risks: [
      {
        id: 'wr-1',
        title: 'Venue Wi-Fi congestion with 60 concurrent laptops',
        severity: 'Medium',
        mitigation: 'Offline asset pack + backup 5G hotspot verified at T-1 day with ₹750 reserve.',
        status: 'PASS',
      },
    ],
    notes: 'Workshop plan allocates ₹14,600 (₹13,850 planned spend + ₹750 5% reserve), leaving ₹400 unallocated balance with zero overlaps.',
  };

  const finalValidation = runSmartValidation(finalPlan, brief);

  const corrections: CorrectionRecord[] = [
    {
      round: 1,
      summary: 'Reduced total allocation from ₹16,800 to ₹14,600, eliminated lab/tea overlap, and added Wi-Fi/power backup checks.',
      changesApplied: [
        'Switched to digital workbooks, reducing marketing/decor by ₹1,800 and funding ₹750 (5%) reserve',
        'Shifted Tea Break to 11:45–12:15 and added 13:30–14:00 Cleanup window',
        'Added T-1 day 5G Wi-Fi Hotspot & UPS Backup Strip task',
      ],
      totalBudgetAfter: sumBudget(finalPlan.budget),
    },
  ];

  const timelineSteps: CourtroomStep[] = [
    {
      id: 'wstep-1',
      agent: 'mastermind',
      status: 'Analysing',
      round: 0,
      headline: 'Mastermind sets ₹15,000 workshop guardrails',
      message: 'Prioritized 60-seat laptop power, tea break pacing, and ₹750 (5%) emergency reserve.',
    },
    {
      id: 'wstep-2',
      agent: 'workhorse',
      status: 'Working',
      round: 0,
      headline: 'Workhorse drafts initial workshop plan (₹16,800)',
      message: 'Outlined venue, snacks, projector rental, and 4 session blocks.',
    },
    {
      id: 'wstep-3',
      agent: 'advocate',
      status: 'Objecting',
      round: 1,
      headline: "Devil's Advocate spots ₹1,800 overrun & overlap",
      message: 'Caught 15-min Lab/Tea overlap, ₹0 reserve, and missing Wi-Fi/power backup.',
    },
    {
      id: 'wstep-4',
      agent: 'workhorse',
      status: 'Correcting',
      round: 1,
      headline: 'Workhorse revises plan to ₹14,600',
      message: 'Eliminated overlap, switched to digital workbooks, and funded ₹750 reserve + backup hotspot.',
    },
    {
      id: 'wstep-5',
      agent: 'advocate',
      status: 'Approved',
      round: 1,
      headline: 'Independent Validation Passed',
      message: 'Workshop schedule, budget ceiling, 5% reserve, and backup checklist cleared.',
    },
  ];

  return {
    id: 'demo-workshop',
    mode: 'demo',
    demoPresetId: 'workshop',
    brief,
    strategy,
    initialPlan,
    initialValidation,
    objections,
    corrections,
    finalPlan,
    finalValidation,
    roundsUsed: 1,
    maxRounds: 2,
    timelineSteps,
    createdAt: new Date().toISOString(),
  };
}

export function buildSimulatedCustomTrial(brief: EventBrief): TrialResult {
  const budget = Math.round(brief.budgetInr);
  const guests = Math.max(1, Math.round(brief.guests));
  const perGuest = Math.round(budget / guests);
  const reserve = Math.round(budget * 0.05);

  const customNote = brief.description?.trim();
  const strategy: MastermindStrategy = {
    summary: `Structure ${brief.eventName} (${brief.eventType}) for ${guests} guests within ${formatInr(budget)} (${formatInr(perGuest)}/guest), safeguarding a ${formatInr(reserve)} emergency reserve.${customNote ? ` Priority focus: ${customNote}.` : ''}`,
    constraintsAnalysis: `Total ceiling is ${formatInr(budget)} across ${guests} guests. Variable catering scales directly with headcount while venue and AV remain semi-fixed.`,
    budgetCapPerGuest: perGuest,
    recommendedReserveInr: reserve,
    strategicPillars: [
      `Protect per-guest catering baseline for ${guests} attendees`,
      'Enforce explicit setup and teardown buffers around main programming',
      'Require power, AV, and medical/safety contingency tasks',
      ...(customNote ? [`Deliver brief priority: ${customNote}`] : []),
    ],
    mandatorySafeguards: [
      `At least ${formatInr(reserve)} emergency reserve`,
      'Zero overlapping schedule blocks',
      'Confirmed power/equipment backup task',
    ],
    taskAssignments: [
      {
        id: 'ct-1',
        title: `Draft 7-category INR budget for ${guests} guests`,
        assignee: 'Workhorse',
        priority: 'High',
        rationale: 'Balance venue, catering, and equipment against fixed budget.',
      },
      {
        id: 'ct-2',
        title: 'Construct conflict-free run-of-show with buffers',
        assignee: 'Workhorse',
        priority: 'High',
        rationale: 'Prevent vendor bottlenecks during transitions.',
      },
    ],
  };

  // Initial draft intentionally has realistic over-allocation (~10% over) + overlap + missing backup
  const initialBudget: BudgetBreakdown = {
    venue: Math.round(budget * 0.24),
    foodAndBeverages: Math.round(budget * 0.42),
    decoration: Math.round(budget * 0.14),
    equipment: Math.round(budget * 0.15),
    marketing: Math.round(budget * 0.08),
    transportation: Math.round(budget * 0.07),
    emergencyReserve: 0,
  };

  const initialSchedule: ScheduleActivity[] = [
    {
      id: 'cs-1',
      name: 'Guest Arrival & Welcome Reception',
      startTime: '10:00',
      endTime: '11:00',
      responsibleTeam: 'Hospitality Desk',
      phase: 'Setup',
    },
    {
      id: 'cs-2',
      name: `${brief.eventType} Core Session`,
      startTime: '11:00',
      endTime: '13:30',
      responsibleTeam: 'Program Team',
      phase: 'Main Event',
    },
    {
      id: 'cs-3',
      name: 'Lunch Service & Stage Transition',
      startTime: '13:00',
      endTime: '14:30',
      responsibleTeam: 'Catering Crew',
      phase: 'Break',
    },
    {
      id: 'cs-4',
      name: 'Closing Showcase & Remarks',
      startTime: '14:30',
      endTime: '16:30',
      responsibleTeam: 'Event Lead',
      phase: 'Main Event',
    },
  ];

  const initialChecklist: ChecklistTask[] = [
    {
      id: 'cc-1',
      title: `Confirm venue capacity for ${guests} guests`,
      deadline: 'T-7 days',
      priority: 'High',
      category: 'Venue & Logistics',
      completed: true,
    },
    {
      id: 'cc-2',
      title: `Finalize catering order for ${guests} plates`,
      deadline: 'T-4 days',
      priority: 'High',
      category: 'Catering',
      completed: false,
    },
    {
      id: 'cc-3',
      title: 'Book sound & lighting equipment',
      deadline: 'T-2 days',
      priority: 'Medium',
      category: 'AV & Tech',
      completed: false,
    },
  ];

  const initialPlan: EventPlan = {
    planLabel: 'Initial Draft (Round 0)',
    budget: initialBudget,
    schedule: initialSchedule,
    checklist: initialChecklist,
    risks: [
      {
        id: 'cr-1',
        title: 'Initial budget overruns total ceiling by ~10%',
        severity: 'High',
        mitigation: 'Trim decor/marketing and carve out emergency reserve.',
        status: 'FAIL',
      },
    ],
    notes: 'Initial working plan before Devil’s Advocate audit.',
  };

  const initialValidation = runSmartValidation(initialPlan, brief);

  // Round 1 revised plan fits inside budget and fixes schedule + tasks
  const reserveAdjusted = Math.round(budget * 0.05);
  const remainingForOps = budget - reserveAdjusted;

  const finalBudget: BudgetBreakdown = {
    venue: Math.round(remainingForOps * 0.21),
    foodAndBeverages: Math.round(remainingForOps * 0.44),
    decoration: Math.round(remainingForOps * 0.1),
    equipment: Math.round(remainingForOps * 0.14),
    marketing: Math.round(remainingForOps * 0.06),
    transportation: Math.max(
      0,
      remainingForOps -
        (Math.round(remainingForOps * 0.21) +
          Math.round(remainingForOps * 0.44) +
          Math.round(remainingForOps * 0.1) +
          Math.round(remainingForOps * 0.14) +
          Math.round(remainingForOps * 0.06))
    ),
    emergencyReserve: reserveAdjusted,
  };

  const finalSchedule: ScheduleActivity[] = [
    {
      id: 'cs-0',
      name: 'Venue Rigging, Power Check & Setup',
      startTime: '08:30',
      endTime: '10:00',
      responsibleTeam: 'Operations Crew',
      phase: 'Setup',
    },
    {
      id: 'cs-1',
      name: 'Guest Arrival & Welcome Reception',
      startTime: '10:00',
      endTime: '11:00',
      responsibleTeam: 'Hospitality Desk',
      phase: 'Setup',
    },
    {
      id: 'cs-2',
      name: `${brief.eventType} Core Session`,
      startTime: '11:00',
      endTime: '13:00',
      responsibleTeam: 'Program Team',
      phase: 'Main Event',
    },
    {
      id: 'cs-3',
      name: 'Lunch Service & Stage Transition',
      startTime: '13:00',
      endTime: '14:15',
      responsibleTeam: 'Catering Crew',
      phase: 'Break',
    },
    {
      id: 'cs-4',
      name: 'Closing Showcase & Remarks',
      startTime: '14:15',
      endTime: '16:30',
      responsibleTeam: 'Event Lead',
      phase: 'Main Event',
    },
    {
      id: 'cs-5',
      name: 'Venue Cleanup & Equipment Load-Out',
      startTime: '16:30',
      endTime: '17:15',
      responsibleTeam: 'Logistics Team',
      phase: 'Teardown',
    },
  ];

  const finalChecklist: ChecklistTask[] = [
    ...initialChecklist,
    {
      id: 'cc-4',
      title: `Arrange seating & check-in kits for ${guests} guests`,
      deadline: 'T-2 days',
      priority: 'High',
      category: 'Venue & Logistics',
      completed: false,
    },
    {
      id: 'cc-5',
      title: 'Confirm generator / UPS power backup and spare AV cables',
      deadline: 'T-2 days',
      priority: 'High',
      category: 'Power & Backup',
      completed: false,
    },
    {
      id: 'cc-6',
      title: 'Verify first-aid kit and emergency contact sheet',
      deadline: 'Event Day 08:30',
      priority: 'High',
      category: 'Safety & Ops',
      completed: false,
    },
  ];

  const finalPlan: EventPlan = {
    planLabel: 'Revised & Validated Plan (Round 1)',
    budget: finalBudget,
    schedule: finalSchedule,
    checklist: finalChecklist,
    risks: [
      {
        id: 'cr-1',
        title: 'Per-guest catering margin tightness',
        severity: perGuest < 150 ? 'High' : 'Medium',
        mitigation: `Allocated ${formatInr(finalBudget.foodAndBeverages)} (${formatInr(Math.round(finalBudget.foodAndBeverages / guests))}/guest) with ${formatInr(reserveAdjusted)} reserve.`,
        status: perGuest < 90 ? 'FAIL' : 'PASS',
      },
      {
        id: 'cr-2',
        title: 'Power or AV interruption during core programming',
        severity: 'Medium',
        mitigation: 'Power backup & spare AV cables scheduled for T-2 days inspection.',
        status: 'PASS',
      },
    ],
    notes: 'Rebalanced after Devil’s Advocate audit to satisfy budget, schedule, and backup checks.',
  };

  const finalValidation = runSmartValidation(finalPlan, brief);
  const initialTotal = sumBudget(initialBudget);
  const finalTotal = sumBudget(finalBudget);

  const objections: ObjectionItem[] = [
    {
      id: 'cobj-1',
      round: 1,
      category: 'Budget',
      severity: 'Mandatory',
      title: `Initial allocation (${formatInr(initialTotal)}) exceeds ${formatInr(budget)} cap`,
      detail: `Overspent by ${formatInr(initialTotal - budget)} with ₹0 emergency reserve.`,
      requestedFix: `Reallocate within ${formatInr(budget)} and carve out ${formatInr(reserveAdjusted)} emergency reserve.`,
      resolved: finalValidation.overspendInr === 0 && finalValidation.verdict === 'APPROVED',
      resolutionNote:
        finalValidation.verdict === 'APPROVED'
          ? `Reduced spend to ${formatInr(finalTotal)} with ${formatInr(reserveAdjusted)} reserve.`
          : 'Budget rebalanced to ceiling, but per-guest catering remains critically tight—needs manual scope cut or higher budget.',
    },
    {
      id: 'cobj-2',
      round: 1,
      category: 'Schedule',
      severity: 'Mandatory',
      title: 'Core Session overlaps Lunch Service (13:00–13:30)',
      detail: '30-minute overlap plus missing pre-event setup and post-event cleanup blocks.',
      requestedFix: 'End Core Session at 13:00 and add dedicated Setup (08:30) and Cleanup (16:30) windows.',
      resolved: true,
      resolutionNote: 'Aligned sequential blocks with 90-min setup and 45-min cleanup.',
    },
    {
      id: 'cobj-3',
      round: 1,
      category: 'Tasks & Backup',
      severity: 'Mandatory',
      title: 'Power backup & safety tasks missing',
      detail: 'Checklist lacked power/UPS backup test and day-of safety verification.',
      requestedFix: 'Add Generator/UPS backup and Safety/First-Aid tasks with deadlines.',
      resolved: true,
      resolutionNote: 'Added T-2 days Power Backup and Event Day Safety tasks.',
    },
  ];

  const corrections: CorrectionRecord[] = [
    {
      round: 1,
      summary: `Rebalanced budget to ${formatInr(finalTotal)}, resolved 30-min overlap, and added backup safeguards.`,
      changesApplied: [
        `Scaled total allocation from ${formatInr(initialTotal)} down to ${formatInr(finalTotal)}`,
        'Ended Core Session at 13:00 before Lunch Service to eliminate overlap',
        'Added 08:30 Setup & Power Check and 16:30 Cleanup blocks',
        'Added Generator/UPS Backup & Safety checklist tasks',
      ],
      totalBudgetAfter: finalTotal,
    },
  ];

  const timelineSteps: CourtroomStep[] = [
    {
      id: 'cstep-1',
      agent: 'mastermind',
      status: 'Analysing',
      round: 0,
      headline: `Mastermind analyses ${brief.eventName}`,
      message: `Established ${formatInr(perGuest)}/guest budget discipline and mandatory safeguards for ${guests} attendees.`,
    },
    {
      id: 'cstep-2',
      agent: 'workhorse',
      status: 'Working',
      round: 0,
      headline: `Workhorse builds initial draft (${formatInr(initialTotal)})`,
      message: 'Drafted 7-category budget, schedule blocks, and baseline checklist.',
    },
    {
      id: 'cstep-3',
      agent: 'advocate',
      status: 'Objecting',
      round: 1,
      headline: "Devil's Advocate challenges draft",
      message: 'Flagged budget overspend, 30-minute schedule overlap, and missing power backup.',
    },
    {
      id: 'cstep-4',
      agent: 'workhorse',
      status: 'Correcting',
      round: 1,
      headline: `Workhorse applies Round 1 fixes (${formatInr(finalTotal)})`,
      message: 'Cut excess overhead, funded reserve, sequenced schedule, and added backup checklist tasks.',
    },
    {
      id: 'cstep-5',
      agent: 'advocate',
      status: finalValidation.verdict === 'APPROVED' ? 'Approved' : 'Needs Revision',
      round: 1,
      headline:
        finalValidation.verdict === 'APPROVED'
          ? 'Smart Validation passed — Plan Approved'
          : 'Mandatory validation issue persists — Needs Revision',
      message: finalValidation.verdictSummary,
    },
  ];

  return {
    id: `sim-${Date.now()}`,
    mode: 'demo',
    brief,
    strategy,
    initialPlan,
    initialValidation,
    objections,
    corrections,
    finalPlan,
    finalValidation,
    roundsUsed: 1,
    maxRounds: 2,
    timelineSteps,
    createdAt: new Date().toISOString(),
  };
}
