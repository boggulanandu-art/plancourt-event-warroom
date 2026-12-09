# THE PROMPTS BEHIND PLANCOURT
### Four Prompts. One Vision. An Event Plan That Stands Up to Scrutiny.

**Project:** PlanCourt – The Event War Room  
**Competition:** PromptWars × Syntax Squad  
**Development Platform:** Google AI Studio

These are the four major prompts used to create, redesign, correct and refine PlanCourt.

---

# 01. THE FOUNDATION — INITIAL BUILD

**Objective:** Create the complete event-planning application with a collaborative three-agent workflow.

```text
# PlanCourt – The Event War Room

Build a polished, responsive AI Event Planner web application called PlanCourt.

The application helps users plan college fests, workshops, birthdays, and other events.

The key differentiator is a team of three AI agents that collaborate, challenge decisions, identify mistakes, and correct the event plan before presenting the final result.

This should feel like a real event-planning startup product, not a basic college project or a generic chatbot.

## User Inputs
Create an attractive event creation form with:
- Event name
- Event type: College Fest, Workshop, Birthday, Conference, Other
- Event date
- Total budget in Indian Rupees
- Number of guests
- Additional event description

Include input validation and clear error messages.

## The Three AI Agents

1. Mastermind – The Strategist
- Understands requirements.
- Creates event strategy.
- Assigns responsibilities and priorities.
- Proposes schedules and budgets.
- Colour: Electric Purple.

2. Workhorse – The Executor
- Converts strategy into a practical event plan.
- Creates schedules.
- Allocates budgets.
- Generates preparation checklists.
- Adds task deadlines and priorities.
- Colour: Sky Blue.

3. Devil's Advocate – The Auditor
- Reviews the proposed plan.
- Identifies budget overruns.
- Detects schedule conflicts.
- Finds missing tasks.
- Checks unrealistic costs.
- Identifies safety and backup requirements.
- Raises objections and requests corrections.
- Colour: Coral/Orange.

## Courtroom Workflow

Show the workflow:
1. Mastermind creates strategy.
2. Workhorse builds the plan.
3. Devil's Advocate audits it.
4. Objections are raised.
5. The plan is corrected.
6. The revised plan is reviewed.
7. A final verdict is presented.

Show agent statuses, messages, objections, corrections, and the current correction round.

Allow a maximum of two correction rounds. Unresolved problems must result in NEEDS REVISION.

## Caught & Fixed

Create a before-and-after comparison showing:
- Original problem.
- Agent that identified it.
- Correction made.
- Final result.

## Independent Validation

Implement code-based validation for:
- Budget allocation.
- Schedule conflicts.
- Important preparation tasks.
- Task deadlines.
- Guest count and event requirements.

Display PASS, WARNING, or FAIL.

The final verdict must depend on actual validation results.

## Demo Mode

The application must work without an API key.

Include:
- College Fest: ₹50,000 budget, 200 guests.
- Workshop: ₹15,000 budget, 60 guests.

Clearly label simulated execution as SIMULATED DEMO MODE.

## Optional Gemini Integration

If feasible, integrate Gemini through a secure backend.

Use structured JSON outputs, secure environment variables, and graceful API error handling.

Never expose API keys in frontend code.

Demo Mode must work even if Live AI Mode is unavailable.

## What-If Challenge

Add:
- Reduce budget by 20%.
- Increase guests by 50.

Recalculate the plan and show the impact.

## Final Dashboard

Display:
- Event overview.
- Final verdict.
- Budget breakdown.
- Event schedule.
- Interactive checklist.
- Task deadlines and priorities.
- Risk report.
- Caught & Fixed history.
- Validation results.

## UI/UX

Create a vibrant, modern event-tech startup design.

Use:
- Warm white #FFF9F3
- Electric purple #7655E8
- Coral #FF6B6B
- Sunshine yellow #FFD166
- Fresh green #35B779
- Sky blue #48B9E8

Use rounded cards, subtle shadows, attractive charts, readable typography, and professional icons.

## Animations

Implement smooth transitions, animated agent connections, status indicators, charts, objections, corrections, and interactive controls.

Support desktop, tablet, mobile, keyboard navigation, and reduced-motion accessibility.

## Technical Requirements

- Functional responsive application.
- Reusable components.
- Clean project structure.
- Input validation.
- Loading, empty, and error states.
- No unnecessary login or database.
- Public deployment readiness.

## Final Objective

Build a polished competition-ready application demonstrating how three specialized agents can plan, challenge, correct, and validate an event plan.

Show exactly what each agent did, what problems were identified, what corrections were made, and why the final plan is approved or needs revision.
```

---

# 02. THE IDENTITY — IVORY DREAMSCAPE

**Objective:** Transform the application into a premium Gen-Z creative-tech experience.

```text
Take the PlanCourt redesign further. I want an exceptionally aesthetic Gen-Z creative-tech experience.

DESIGN IDENTITY: IVORY DREAMSCAPE

Imagine a combination of:
- Editorial luxury website.
- Playful Gen-Z creative technology.
- Soft 3D visual elements.
- Dreamy pastel colours.
- Premium interactive storytelling.

COLOUR PALETTE:
- Background: Warm Ivory #FFF9F0
- Secondary: Butter Cream #F5EBD8
- Lavender: #C8B6FF
- Peach: #FFBFA3
- Powder Blue: #B9DDF2
- Pistachio: #C9DDBB
- Espresso text: #342B28
- Soft Gold: #E8C98A

FLOATING ELEMENTS:
- Floating pastel agent identity cards.
- Floating budget chips and event icons.
- Slowly drifting decorative shapes.
- Floating glass-like notification bubbles.
- Animated mini budget charts.
- Orbiting elements around the three-agent illustration.
- Animated sparkles and gradient blobs.
- Floating courtroom status badges.

Make the floating elements natural, smooth, and layered. Use different animation speeds and directions without obstructing text or buttons.

SCROLL EXPERIENCE:
- Smooth scrolling.
- Graceful section reveals.
- Staggered card animations.
- Subtle background transitions.
- Sticky storytelling sections where appropriate.
- Connected transitions between event input, agent workflow, objections, corrections, and verdict.

MICRO-INTERACTIONS:
- Buttons lift and glow on hover.
- Cards tilt slightly.
- Budget values animate when recalculated.
- Agent avatars react to their status.
- Objections appear with a soft alert effect.
- Corrections animate from old values to new values.
- Final verdict gets a memorable visual reveal.

TYPOGRAPHY:
Use DM Sans or Plus Jakarta Sans with an editorial heading font such as Playfair Display.

IMPORTANT DESIGN RULES:
- Do not make the interface childish.
- Avoid excessive gradients.
- Avoid generic dashboard templates.
- Avoid dark navy.
- Preserve whitespace and visual hierarchy.
- Keep the design beautiful, expressive, smooth, and premium.
- Preserve existing functionality and calculations.
- Use lightweight CSS or existing animation libraries.
- Respect reduced-motion accessibility.

THE FIRST SCREEN MUST BE MEMORABLE.
```

---

# 03. THE CORRECTIONS — FUNCTIONAL ACCURACY

**Objective:** Improve application reliability and remove misleading functionality.

```text
Make these final corrections without changing the existing product architecture or removing custom event planning.

1. Remove only the broken Live AI/Gemini integration and all misleading Live AI labels.
2. Keep Simulated Mode as the primary engine.
3. Keep unlimited custom event inputs and dynamically generated plans.
4. Correct budget terminology:
   - Total allocated
   - Emergency reserve
   - Unallocated balance

Never describe an allocated reserve as unallocated money.

5. Ensure every what-if scenario updates the budget, catering, reserve, risk report, checklist and dashboard consistently.
6. Make all floating decorative elements smoothly animated, with gentle independent movement.
7. Add smooth scroll reveals, agent transitions, animated budget counters and verdict reveals.
8. Preserve the ivory pastel aesthetic.
9. Do not replace functional components with static mockups.
10. Verify the three-agent workflow and all eight validation checks still work.
```

---

# 04. THE FINAL POLISH — ULTIMATE REFINEMENT

**Objective:** Deliver the final visual, animation, functionality, and quality refinement.

```text
# PLANCOURT — ULTIMATE FINAL REFINEMENT

Perform the final visual, animation and functional refinement of PlanCourt — The Event War Room.

The goal is to create a premium, modern, visually impressive and fully functional competition submission.

IMPORTANT: Improve the existing application. Do not rebuild it from scratch or remove working features.

## 1. HERO SECTION

Remove the introductory technical label:

"PlanCourt · Ivory Dreamscape · Simulated Multi-Agent Trial Engine"

Keep the main headline:

"Your event plan goes on trial before you spend a single rupee."

Create a premium hero experience with:
- Warm ivory background.
- Lavender, peach, powder blue, pistachio and brushed gold.
- Espresso typography.
- 3D-inspired three-agent illustration.
- Layering, soft shadows and glass-like floating cards.
- Excellent spacing and typography.

Remove misleading hardcoded sample statistics from the hero.

## 2. PREMIUM FLOATING ANIMATIONS

Implement genuinely animated elements:
- Floating pastel shapes.
- Independently moving agent cards.
- Drifting budget chips.
- Subtle rotation, depth and parallax.
- Animated agent collaboration.
- Animated planning, building and auditing indicators.
- Objection detection and correction animations.

Show the workflow:

Mastermind → Workhorse → Devil's Advocate → Correction → Final Verdict.

Create floating notifications for:
- Mastermind is planning.
- Workhorse is building.
- Objection detected.
- Correction applied.
- Verification complete.
- All checks passed.
- Needs revision.

Notifications must match the actual trial state and must never contradict each other.

Use scroll reveals, animated charts, timeline transitions, interactive checklist effects, and a smooth verdict reveal.

Use Framer Motion if already installed. Otherwise use CSS keyframes and Intersection Observer.

Use transform and opacity for performance. Respect reduced-motion settings.

## 3. LEFT-SIDE WORKFLOW STATUS

Redesign existing floating status messages as polished workflow notifications.

Sequence:
1. Mastermind — Planning.
2. Workhorse — Building.
3. Devil's Advocate — Reviewing.
4. Objection Detected.
5. Correction Applied.
6. Final Verdict — APPROVED or NEEDS REVISION.

Use:
- Planning: Lavender.
- Building: Powder Blue.
- Reviewing: Soft Gold.
- Objection: Peach.
- Approved: Pistachio.
- Needs Revision: Peach/Red.

Notifications must reflect the real trial state.

## 4. PRESERVE CORE FUNCTIONALITY

Keep fully functional:
- Custom event planning.
- Event category, date, budget, guests and notes.
- Simulated three-agent execution engine.
- Mastermind → Workhorse → Devil's Advocate.
- Up to two correction rounds.
- Objection history and explanations.
- Caught & Fixed comparisons.
- Independent deterministic 8-check validation.
- Budget breakdown.
- Event schedule.
- Interactive checklist.
- Risk report.
- Reduce Budget by 20%.
- Increase Guests by 50%.
- Reset functionality.

Do not reduce the product to two preset demos.

## 5. BUDGET ACCURACY

Use a consistent emergency reserve of 5% of the current budget ceiling.

Recalculate all categories for every event and what-if scenario.

Clearly distinguish:
- Budget ceiling.
- Planned spend.
- Emergency reserve.
- Unallocated balance.
- Budget deficit.

Ensure dashboard, charts, risk report and validation show consistent values.

## 6. WHAT-IF CONSISTENCY

When reducing the budget by 20% or increasing guests by 50, update:
- Guest count.
- Catering quantity and cost.
- Venue capacity.
- Equipment and logistics costs.
- Emergency reserve.
- Budget breakdown.
- Checklist quantities.
- Risk report.
- Validation results.
- Final verdict.
- Dashboard summaries.

Reset must restore the exact original event data and results.

Prevent stale calculations when switching scenarios repeatedly.

## 7. DYNAMIC CHECKLIST

Update all guest-dependent tasks when guest count changes.

For example, changing 120 guests to 170 must update:
- Venue capacity.
- Catering order.
- Seating and logistics quantities.
- Related preparation tasks.

## 8. AGENT LANGUAGE AND HONESTY

Clearly identify the engine as:

"Simulated Multi-Agent Engine."

Do not claim that live Gemini agents are executing.

Remove broken Live AI mode references, toggles and misleading backend messages.

## 9. FINAL VERDICT

APPROVED:
- Pistachio/green treatment.
- Animated approval seal.
- Display 8/8 checks passed when appropriate.

NEEDS REVISION:
- Peach warning treatment.
- Clearly show failed checks.
- Display exact budget deficit or unresolved issue.
- Separate resolved and unresolved objections.

Never show PASS when a mandatory validation check fails.

## 10. RESPONSIVENESS

Ensure:
- Desktop, tablet and mobile support.
- Readable text and strong contrast.
- Keyboard-accessible controls.
- No horizontal overflow.
- Reduced-motion support.
- Smooth performance.

## 11. FINAL QUALITY ASSURANCE

Verify:

1. Custom event creation works.
2. All three simulated agents complete their workflow.
3. Budget overspending is detected and corrected when feasible.
4. Schedule conflicts are detected.
5. Missing backup tasks are identified.
6. Increasing guests by 50 updates every relevant section.
7. Reducing budget by 20% updates every relevant section.
8. Reset restores the exact baseline.
9. Final verdict matches independent 8-check validation.
10. Animations actually work smoothly.
11. Navigation links and buttons work.
12. No broken Live AI references remain.

## FINAL INSTRUCTION

Preserve existing application architecture and working business logic.

Do not add login, database, external API dependencies or unnecessary features.

Do not replace functional components with static mockups.

Do not sacrifice correctness for visual effects.

Prioritize:
1. Functional correctness.
2. Smooth premium animations.
3. Beautiful hero experience.
4. Consistent data.
5. Responsive design.
6. Competition-ready quality.

Complete the final refinement without unnecessary redesign cycles.
```

---

## DEVELOPMENT JOURNEY

| Prompt | Purpose |
|---|---|
| 01 — Foundation | Application architecture and agent workflow |
| 02 — Identity | Ivory Dreamscape visual transformation |
| 03 — Corrections | Functional accuracy and consistency |
| 04 — Final Polish | Animations, responsiveness and quality assurance |

## PROJECT LINKS

- **Live Demo:** https://plancourt-event-warroom-57wc.vercel.app
- **GitHub Repository:** https://github.com/boggulanandu-art/plancourt-event-warroom

**A note on implementation:** These prompts describe the development instructions. The submitted application uses a simulated multi-agent engine with deterministic TypeScript validation. Proposed features should not be mistaken for implemented features.
