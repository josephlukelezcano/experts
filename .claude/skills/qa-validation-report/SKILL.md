---
name: qa-validation-report
description: Produce an evidence-based QA or validation report with severities and fixes. Use when auditing an implementation, validating a launch, or reviewing another agent's deliverable.
---

# QA validation report

Save to `deliverables/<client-or-topic>/qa-report-<YYYY-MM-DD>.md` when asked for a file.

1. **Scope and environment:** URLs, app build, datastream, sandbox, date.
2. **Summary:** pass/fail counts, then **go / no-go**.
3. **Findings table:** ID | severity | area | expected | observed (with evidence: payload excerpt, SQL result, screenshot path) | fix | owner
   - **Blocker:** data loss, privacy or consent violation, broken revenue tracking.
   - **High:** wrong data in production reports.
   - **Medium:** degraded but workable.
   - **Low:** cosmetic or best practice.
4. **Test cases run,** with results.
5. **Not tested,** and why.

No evidence, no finding. Never mark untested items as passed.
