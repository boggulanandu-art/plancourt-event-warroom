\<div align="center">

\<img src="[https://raw.githubusercontent.com/boggulanandu-art/plancourt-event-warroom/main/src/assets/images/hero_event_warroom_1796788345167.jpg](https://raw.githubusercontent.com/boggulanandu-art/plancourt-event-warroom/main/src/assets/images/hero_event_warroom_1796788345167.jpg)" alt="PlanCourt – The Event War Room" width="100%"/>

# ⚖️ PlanCourt – The Event War Room

### Your event plan goes on trial before you spend a single rupee.

**Plan smarter. Challenge assumptions. Fix risks. Get your final verdict.**

\<br/>

\<a href="[https://plancourt-event-warroom-57wc.vercel.app/](https://plancourt-event-warroom-57wc.vercel.app/)">
&#x20; \<img src="[https://img.shields.io/badge/🚀\_Live_Demo-Visit_PlanCourt-6C63FF?style=for-the-badge](https://img.shields.io/badge/🚀_Live_Demo-Visit_PlanCourt-6C63FF?style=for-the-badge)" alt="Live Demo"/>
\</a>
\<a href="[https://github.com/boggulanandu-art/plancourt-event-warroom](https://github.com/boggulanandu-art/plancourt-event-warroom)">
&#x20; \<img src="[https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github](https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge\&logo=github)" alt="GitHub"/>
\</a>

\<br/>\<br/>

\<img src="[https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black](https://img.shields.io/badge/React-19-61DAFB?style=flat-square\&logo=react\&logoColor=black)"/>
\<img src="[https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square\&logo=typescript\&logoColor=white)"/>
\<img src="[https://img.shields.io/badge/Vite-Frontend-646CFF?style=flat-square&logo=vite&logoColor=white](https://img.shields.io/badge/Vite-Frontend-646CFF?style=flat-square\&logo=vite\&logoColor=white)"/>
\<img src="[https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square\&logo=tailwindcss\&logoColor=white)"/>
\<img src="[https://img.shields.io/badge/Express-Backend-000000?style=flat-square&logo=express&logoColor=white](https://img.shields.io/badge/Express-Backend-000000?style=flat-square\&logo=express\&logoColor=white)"/>
\<img src="[https://img.shields.io/badge/Node.js-Runtime-339933?style=flat-square&logo=nodedotjs&logoColor=white](https://img.shields.io/badge/Node.js-Runtime-339933?style=flat-square\&logo=nodedotjs\&logoColor=white)"/>

\</div>

---

## 🏛️ Chapter 01: The Problem

Planning an event looks simple until the actual problems appear.

- Budgets exceed expectations.
- Schedules overlap.
- Important tasks get forgotten.
- Guest counts increase unexpectedly.
- Emergency expenses are ignored.

Most event planners discover these problems when it is already too late.

### The PlanCourt Approach

PlanCourt turns event planning into a simulated courtroom.

Instead of accepting a plan immediately, three specialized agents examine it, challenge it, and work toward a more reliable final plan.

**The goal:** identify planning mistakes before money is spent.

---

## 🤖 Chapter 02: Meet the Agent Trio

\<div align="center">

\<table> \<tr> \<td align="center" width="33%"> \<img src="[https://raw.githubusercontent.com/boggulanandu-art/plancourt-event-warroom/main/src/assets/images/mastermind_1796788365159.jpg](https://raw.githubusercontent.com/boggulanandu-art/plancourt-event-warroom/main/src/assets/images/mastermind_1796788365159.jpg)" width="100%" alt="Mastermind agent"/> \<h3>🧠 Mastermind\</h3> \<b>The Strategist\</b> \<p>Creates the event strategy, understands requirements, and proposes the initial plan.\</p> \</td> \<td align="center" width="33%"> \<img src="[https://raw.githubusercontent.com/boggulanandu-art/plancourt-event-warroom/main/src/assets/images/workhorse_1796788383434.jpg](https://raw.githubusercontent.com/boggulanandu-art/plancourt-event-warroom/main/src/assets/images/workhorse_1796788383434.jpg)" width="100%" alt="Workhorse agent"/> \<h3>⚙️ Workhorse\</h3> \<b>The Builder\</b> \<p>Organizes budgets, schedules, tasks, and practical execution details.\</p> \</td> \<td align="center" width="33%"> \<img src="[https://raw.githubusercontent.com/boggulanandu-art/plancourt-event-warroom/main/src/assets/images/devils_advocate_1796788402876.jpg](https://raw.githubusercontent.com/boggulanandu-art/plancourt-event-warroom/main/src/assets/images/devils_advocate_1796788402876.jpg)" width="100%" alt="Devil's Advocate agent"/> \<h3>⚖️ Devil's Advocate\</h3> \<b>The Auditor\</b> \<p>Challenges assumptions, detects risks, and checks whether the plan is realistic.\</p> \</td> \</tr> \</table>

\</div>

> **Technical note:** The current implementation uses a simulated multi-agent workflow. The agents represent distinct planning roles; the verdict is produced by deterministic TypeScript validation, not three independent live AI models.

---

## 🔄 Chapter 03: How PlanCourt Works

The planning process follows a trial-based workflow.

```mermaid
flowchart TD
    A["User enters event details"] --> B["Mastermind: Strategy"]
    B --> C["Workhorse: Builds the plan"]
    C --> D["Devil's Advocate: Audits the plan"]
    D --> E{"Validation checks"}
    E -->|Issues found| F["Objections and corrections"]
    F --> C
    E -->|Checks pass| G["Final verdict"]
    G --> H["Approved event plan"]
```

### The workflow

1. **Input:** Enter event type, date, budget, and guest count.
2. **Strategy:** Mastermind develops the planning approach.
3. **Execution:** Workhorse creates the budget, schedule, and checklist.
4. **Audit:** Devil's Advocate identifies potential issues.
5. **Correction:** The plan is revised to address objections.
6. **Verdict:** The validation engine returns the final result.

---

## ⚖️ Chapter 04: The Verdict Engine

A plan should not be approved simply because it looks good.

PlanCourt uses a deterministic TypeScript validation engine to check important planning constraints.

### Eight validation checks

| #  | Validation          | What it checks                                        |
| -- | ------------------- | ----------------------------------------------------- |
| 01 | Budget Ceiling      | Total expenses stay within the available budget.      |
| 02 | Emergency Reserve   | At least 5% is reserved for unexpected expenses.      |
| 03 | Per-Guest Catering  | Catering allocation is evaluated against guest count. |
| 04 | Category Integrity  | Budget categories remain valid and consistent.        |
| 05 | Schedule Overlap    | Conflicting time blocks are detected.                 |
| 06 | Setup & Cleanup     | Preparation and cleanup time are considered.          |
| 07 | Power & Contingency | Backup arrangements are considered.                   |
| 08 | Checklist Deadlines | Important tasks have appropriate deadlines.           |

### Possible verdicts

| Verdict           | Meaning                                         |
| ----------------- | ----------------------------------------------- |
| 🟢 APPROVED       | The plan passes the required validation checks. |
| 🔴 NEEDS REVISION | The plan contains issues that need correction.  |

The same inputs and rules produce reproducible validation results.

---

## 🔧 Chapter 05: Caught & Fixed

The important part of planning is not just finding mistakes. It is correcting them.

PlanCourt highlights objections and shows how the plan changes during the correction cycle.

| Before                    | After                       |
| ------------------------- | --------------------------- |
| Budget exceeds the limit  | Expenses are adjusted       |
| Missing emergency reserve | Reserve allocation is added |
| Schedule conflicts        | Time blocks are reorganized |
| Incomplete task planning  | Missing tasks are addressed |

The application supports up to two correction rounds before presenting the final verdict.

---

## 🧪 Chapter 06: What-If Challenge

Real events rarely go exactly as planned.

PlanCourt includes two scenario challenges to test how a plan responds to unexpected changes.

### Scenario 1: Budget Reduction

**Challenge:** Reduce the available budget by 20%.

Can the event still work within the new financial limit?

### Scenario 2: Guest Increase

**Challenge:** Increase the guest count by 50%.

Can the catering allocation, schedule, and other arrangements handle the additional guests?

These scenarios help identify weaknesses before the actual event.

---

## 🖥️ Chapter 07: Product Preview

Try the live application:

\<div align="center">

\<a href="[https://plancourt-event-warroom-57wc.vercel.app/](https://plancourt-event-warroom-57wc.vercel.app/)">
&#x20; \<img src="[https://img.shields.io/badge/OPEN_LIVE_APPLICATION-6C63FF?style=for-the-badge&logo=vercel&logoColor=white](https://img.shields.io/badge/OPEN_LIVE_APPLICATION-6C63FF?style=for-the-badge\&logo=vercel\&logoColor=white)" alt="Open PlanCourt"/>
\</a>

\</div>

The application provides:

- Custom event planning
- Budget allocation
- Schedule generation
- Task checklist
- Agent objections and corrections
- Final validation verdict
- What-If scenario challenges

---

## 🛠️ Chapter 08: Technology Stack

| Technology     | Purpose                                |
| -------------- | -------------------------------------- |
| React 19       | User interface                         |
| TypeScript     | Application logic and validation       |
| Vite           | Frontend development and build tooling |
| Tailwind CSS 4 | Styling                                |
| Express        | Backend server                         |
| Node.js        | Runtime environment                    |
| Framer Motion  | UI animations                          |

### Architecture Overview

PlanCourt separates the user interface, planning workflow, and validation logic.

- **Frontend:** Collects event information and displays planning results.
- **Planning workflow:** Coordinates the three simulated agent roles.
- **Validation engine:** Checks the generated plan using deterministic rules.
- **Backend:** Provides the application server.

---

## 🚀 Chapter 09: Run Locally

Want to explore or contribute to PlanCourt?

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/boggulanandu-art/plancourt-event-warroom.git
```

### 2. Open the project

```bash
cd plancourt-event-warroom
```

### 3. Install dependencies

```bash
npm install --legacy-peer-deps
```

### 4. Start the development server on Windows PowerShell

```powershell
$env:NODE_ENV="development"
npx tsx server.ts
```

Open the local address shown in your terminal.

> The dependency installation command above uses `--legacy-peer-deps` to accommodate the dependency resolution used during development.

---

## 🧩 Chapter 10: Testing

PlanCourt includes a TypeScript logic test file:

[`src/lib/logic.test.ts`](./src/lib/logic.test.ts)

The test file is intended to cover planning and validation logic.

Run the test command configured in the project's `package.json`.

**Testing status:** Do not interpret the application's 8/8 validation checks as eight passing unit tests. Unit-test results should only be reported after running the test suite and confirming its output.

---

## 📂 Chapter 11: Project Structure

Important implementation files include:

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
└── Submission Prompts.md
```

This is a high-level view of the key files discussed in the project documentation, not a complete inventory of every repository file.

---

## 🧠 Chapter 12: Prompt Engineering

PlanCourt was developed through an iterative prompt-engineering process.

The development process covered:

1. Initial idea and product direction
2. Application structure and interface
3. Simulated agent architecture
4. Budget and schedule planning
5. Deterministic validation rules
6. Objection and correction workflow
7. UI refinement
8. Testing and debugging
9. Deployment and documentation

### Prompt Documentation

The development prompts are preserved separately.

📄 [**Explore Submission Prompts**](./Submission%20Prompts.md)

Original prompts are preserved verbatim wherever available. Reconstructed prompts are identified as reconstructed rather than presented as exact historical wording.

---

## 🗺️ Roadmap

Potential future improvements:

- [ ] Real AI model integration
- [ ] Event plan export as PDF
- [ ] More event categories
- [ ] Advanced risk analysis
- [ ] User accounts and saved plans
- [ ] Collaborative event planning

These are future possibilities, not features currently claimed as implemented.

---

## 🏁 Built for PromptWars × Syntax Squad

\<div align="center">

### Every event deserves a trial before the first rupee is spent.

**PlanCourt – The Event War Room**

Built with React, TypeScript, and an idea: challenge the plan before the event challenges you.

\<br/>

\<a href="[https://plancourt-event-warroom-57wc.vercel.app/](https://plancourt-event-warroom-57wc.vercel.app/)">
&#x20; \<img src="[https://img.shields.io/badge/TRY_PLANCOURT-Visit_Live_Demo-6C63FF?style=for-the-badge](https://img.shields.io/badge/TRY_PLANCOURT-Visit_Live_Demo-6C63FF?style=for-the-badge)" alt="Try PlanCourt"/>
\</a>

\<br/>\<br/>

**Created by Nandini Boggula**

[GitHub](https://github.com/boggulanandu-art) · [LinkedIn](https://www.linkedin.com/in/nandini-boggula-385516290/)

\</div>
