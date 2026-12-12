---
name: risk-register
description: Create or update a risk register for the firm or a client engagement - likelihood, impact, score, owner, mitigation, trigger, and status. Use for project kickoffs, status reports, business planning, or "what could go wrong" questions.
---

# Risk register

| ID | Risk | Category | Likelihood (1–5) | Impact (1–5) | Score | Owner | Mitigation | Trigger/early warning | Status |
|---|---|---|---|---|---|---|---|---|---|

**Categories:** delivery, data/technical, Adobe platform change, licensing, people/key person, commercial/cash, legal/privacy, reputation.

- Score = L × I. **15+ = red**: escalate now. **8–14 = amber**: monitor weekly.
- Start from `docs/risks.md` for firm-level risks.
- For engagements, always consider: client data readiness, license delays, sandbox/access delays, Adobe deprecations (`docs/adobe-platform-snapshot.md` §13), scope creep, key-person dependency.

**Output:** the table sorted by score, plus the top 3 actions this week.
