# PlanCourt — The Event War Room

**"Your event plan goes on trial before you spend a single rupee."**

PlanCourt is a multi-agent event planning and verification web application where three specialized AI agents—**Mastermind** (Strategist), **Workhorse** (Builder), and **Devil's Advocate** (Auditor)—collaborate across structured critique-and-correction rounds before presenting an independently validated execution blueprint.

## Key Capabilities

1. **Three-Agent Live Courtroom**:
   - **Mastermind** analyzes budget, headcount, and constraints to assign structured tasks and safeguards.
   - **Workhorse** builds 7-category INR budgets, chronological timelines, and preparation checklists.
   - **Devil's Advocate** audits for budget overruns, overlapping time slots, missing setup/cleanup buffers, and missing contingency backups (capped at 2 correction rounds).
2. **Independent Code-Based Smart Validation Engine**:
   - Deterministically verifies budget sums, emergency reserve ratios, per-guest catering viability, 24-hour schedule overlaps, setup/teardown buffers, and critical power/backup checklist tasks (`PASS`, `WARNING`, `FAIL`).
   - Only issues `APPROVED` when all mandatory checks pass; otherwise displays `NEEDS REVISION`.
3. **Caught & Fixed (Before vs After)**:
   - Side-by-side comparison of the flawed initial draft, Devil's Advocate objections, Workhorse revisions, and line-item budget shifts.
4. **Demo Mode (No API Key Required) & Live AI Mode (Gemini)**:
   - Instant **Demo 1: College Fest (₹50,000 · 200 guests)** and **Demo 2: Workshop (₹15,000 · 60 guests)** clearly labelled as `SIMULATED DEMONSTRATION`.
   - Server-side Gemini integration via `@google/genai` (`gemini-4-hydrogen`) using structured JSON outputs (`responseSchema`), keeping API keys strictly on the server.
5. **What-If Challenge Simulator**:
   - Stress-test any approved plan with **Reduce Budget by 20%** or **Increase Guests by 50** to recalculate allocations and re-run validation.

## Local Development

```bash
npm install
cp .env.example .env
# Optional: set GEMINI_API_KEY in .env for Live AI Mode (Demo Mode works without a key)
npm run dev
```

Open `http://localhost:3000`.

## Running Tests & Build Verification

```bash
# Run deterministic unit tests for validation, demo trials, and what-if recalculations
npx --yes tsx --test src/lib/logic.test.ts

# Typecheck & build production bundle
npm run lint
npm run build
```

## Deployment

- **Full-Stack Node / Cloud Run / Render / Railway**: Set `GEMINI_API_KEY` as a server environment variable, run `npm run build`, and start with `npm run dev` or `npx tsx server.ts` (`NODE_ENV=production`).
- **Vercel / Netlify**: Demo Mode and client-side Smart Validation run natively as a Vite SPA (`npm run build` -> `dist/`). To enable Live AI Mode on serverless hosts, deploy `server.ts` as your Node backend or serverless API proxy with `GEMINI_API_KEY`.
