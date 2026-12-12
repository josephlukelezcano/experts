---
name: migration-playbook
description: Plan a phased Adobe migration - AA to CJA, GA4 to CJA, at.js/AppMeasurement to Web SDK, Offer Decisioning to Experience Decisioning, AEM 6.5/AMS to Cloud Service or Edge Delivery. Use when a client must move off a legacy Adobe product, API, or library.
---

# Migration playbook

**Standard phases:**
1. **Assess:** inventory what exists today (variables, components, activities, offers, templates), what's actually used, deadlines (e.g., Analytics 1.4 API retired Aug 2026), dependencies.
2. **Design:** target-state mapping table (old → new | setting translation | owner | status).
3. **Build:** in a dev sandbox or environment, with automation where possible.
4. **Parallel run:** both systems live. Reconcile the numbers and explain every variance.
5. **Cut over:** go/no-go checklist, rollback plan, communications.
6. **Decommission and train:** remove legacy code, train users, update documentation.

**Migration-specific notes:**
- **AA→CJA:** design the schema for CJA, not as an eVar copy. Data view persistence and attribution replace eVar settings. Coworker can migrate components (Oct 2026), but validate them.
- **at.js→Web SDK:** mbox → decision scope; params → `data.__adobe.target`; A4T configured via the datastream; check prehiding/flicker.
- **Offer Decisioning→Experience Decisioning:** use the Decisioning migration APIs.
- **AEM 6.5→Cloud/EDS:** Best Practices Analyzer, Content Transfer Tool, code refactoring.

**Output:** phase plan with durations, a RACI, risks, and a success criteria table. Cross-check facts with `verify-adobe-facts`.
