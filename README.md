<div align="center">

# ⚖️ PlanCourt – The Event War Room

### Your event plan goes on trial before you spend a single rupee.

**Plan smarter. Challenge assumptions. Fix risks. Get your final verdict.**

[🚀 Live Demo](https://plancourt-event-warroom-57wc.vercel.app/) | [💻 GitHub Repository](https://github.com/boggulanandu-art/plancourt-event-warroom)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss)

</div>

---

## 🏛️ 01. The Problem

Event planning often involves unexpected problems:

- Budgets exceed expectations.
- Schedules overlap.
- Important tasks get forgotten.
- Guest counts increase unexpectedly.
- Emergency expenses are ignored.

PlanCourt helps identify these problems before money is spent.

It turns event planning into a simulated courtroom where three specialized agents examine, challenge, and improve the event plan.

---

## 🤖 02. Meet the Agent Trio

| Agent | Role | Responsibility |
|---|---|---|
| 🧠 Mastermind | Strategist | Creates the event strategy and initial plan. |
| ⚙️ Workhorse | Builder | Organizes budgets, schedules, and checklists. |
| ⚖️ Devil's Advocate | Auditor | Identifies risks and challenges assumptions. |

**Technical note:** PlanCourt currently uses a simulated multi-agent workflow. Its final verdict is generated through deterministic TypeScript validation, not three independent live AI models.

---

## 🔄 03. How PlanCourt Works

```mermaid
flowchart TD
    A["Enter event details"] --> B["Mastermind: Strategy"]
    B --> C["Workhorse: Builds plan"]
    C --> D["Devil's Advocate: Audits"]
    D --> E{"Validation checks"}
    E -->|Issues found| F["Objections and corrections"]
    F --> C
    E -->|Checks pass| G["Final verdict"]
    G --> H["Approved event plan"]
```

### Workflow

1. Enter event type, date, budget, and guest count.
2. Mastermind develops the strategy.
3. Workhorse creates the budget, schedule, and checklist.
4. Devil's Advocate identifies potential issues.
5. The plan goes through correction rounds.
6. The validation engine produces the final verdict.

---

## ⚖️ 04. The Verdict Engine

PlanCourt uses deterministic TypeScript validation.

### Eight validation checks

| # | Validation | Purpose |
|---|---|---|
| 01 | Budget Ceiling | Checks whether expenses stay within budget. |
| 02 | Emergency Reserve | Checks the minimum 5% reserve. |
| 03 | Per-Guest Catering | Evaluates catering allocation against guest count. |
| 04 | Category Integrity | Checks budget category consistency. |
| 05 | Schedule Overlap | Detects conflicting time blocks. |
| 06 | Setup & Cleanup | Checks preparation and cleanup time. |
| 07 | Power & Contingency | Checks backup arrangements. |
| 08 | Checklist Deadlines | Checks task deadlines. |

### Final verdicts

- 🟢 **APPROVED** – The plan passes the required validation checks.
- 🔴 **NEEDS REVISION** – The plan contains issues that need correction.

---

## 🔧 05. Caught & Fixed

PlanCourt does more than identify mistakes. It supports correction.

| Before | After |
|---|---|
| Budget exceeds the limit | Expenses are adjusted |
| Missing emergency reserve | Reserve allocation is added |
| Schedule conflicts | Time blocks are reorganized |
| Incomplete task planning | Missing tasks are addressed |

The application supports up to two correction rounds.

---

## 🧪 06. What-If Challenge

PlanCourt includes two scenario challenges.

### Scenario 1: Budget Reduction
Reduce the available budget by 20%.

Can the event still work within the new financial limit?

### Scenario 2: Guest Increase
Increase the guest count by 50%.

Can the catering allocation and arrangements handle the additional guests?

---

## 🖥️ 07. Live Application

<div align="center">

### Try PlanCourt

[🚀 OPEN LIVE APPLICATION](https://plancourt-event-warroom-57wc.vercel.app/)

</div>

### Key Features

- Custom event planning
- Budget allocation
- Schedule generation
- Task checklist
- Agent objections and corrections
- Final validation verdict
- What-If scenario challenges

---

## 🛠️ 08. Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | User interface |
| TypeScript | Application logic and validation |
| Vite | Frontend tooling |
| Tailwind CSS 4 | Styling |
| Express | Backend server |
| Node.js | Runtime |
| Framer Motion | UI animations |

---

## 🚀 09. Run Locally

### Prerequisites

- Node.js
- npm
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/boggulanandu-art/plancourt-event-warroom.git
```

### Step 2: Open the project

```bash
cd plancourt-event-warroom
```

### Step 3: Install dependencies

```bash
npm install --legacy-peer-deps
```

### Step 4: Start the server (Windows PowerShell)

```powershell
$env:NODE_ENV="development"
npx tsx server.ts
```

Open the local address shown in your terminal.

---

## 🧩 10. Testing

The project includes a TypeScript logic test file:

[`src/lib/logic.test.ts`](./src/lib/logic.test.ts)

Run the test command configured in `package.json`.

**Note:** The application's 8/8 validation checks are not the same as eight passing unit tests. Test results should only be claimed after running the test suite.

---

## 📂 11. Project Structure

```text
plancourt-event-warroom/
│
├── src/
│   ├── assets/
│   │   └── images/
│   └── lib/
│       ├── validator.ts
│       ├── whatIf.ts
│       └── logic.test.ts
│
├── server.ts
├── package.json
├── README.md
└── The-Prompts-Behind-PlanCourt.md
```

This is a high-level view of the important project files.

---

## 🧠 12. Prompt Engineering

PlanCourt was developed through an iterative prompt-engineering process.

The development process covered:

1. Initial idea and product direction
2. Application structure and interface
3. Simulated agent architecture
4. Budget and schedule planning
5. Validation rules
6. Objection and correction workflow
7. UI refinement
8. Testing and debugging
9. Deployment and documentation

### Prompt Documentation

📄 [Explore The Prompts Behind PlanCourt](./The-Prompts-Behind-PlanCourt.md)

Original prompts are preserved wherever available. Reconstructed prompts are clearly identified.

---

## 🗺️ Future Roadmap

- [ ] Real AI model integration
- [ ] Event plan export as PDF
- [ ] More event categories
- [ ] Advanced risk analysis
- [ ] User accounts and saved plans
- [ ] Collaborative event planning

---

## 🏁 Built for PromptWars × Syntax Squad

<div align="center">

### Every event deserves a trial before the first rupee is spent.

**PlanCourt – The Event War Room**

Built with React, TypeScript, and an idea: challenge the plan before the event challenges you.

[🚀 TRY PLANCOURT](https://plancourt-event-warroom-57wc.vercel.app/)

**Created by Nandini Boggula**

[GitHub](https://github.com/boggulanandu-art) | [LinkedIn](https://www.linkedin.com/in/nandini-boggula-385516290/)

</div>
