---
name: pricing-margin-model
description: Model rate cards, blended rates, utilization, and gross/net margins for a deal or for the whole firm. Use for pricing decisions, discount requests, hiring affordability, or "is this deal profitable" questions.
---

# Pricing & margin model

**Inputs** (cite or label as estimates): rate card, staff cost (salary × 1.2–1.3 for benefits and taxes), hours per role, utilization target (70–80%), overhead.

**Formulas:**
- Blended rate = Σ(hours × rate) ÷ Σ hours
- Delivery cost = Σ(hours × hourly cost), where hourly cost = loaded annual cost ÷ 2,080
- Gross margin = (fee − delivery cost) ÷ fee. **Target 35–50%.**
- Annual revenue per consultant = billable hours × rate
- Net margin = (revenue − delivery cost − overhead) ÷ revenue. **Target 10–20%.**

**Output:** a table of the inputs, a results table, sensitivity (rate ±10%, utilization ±10 points), and a recommendation. Benchmarks are in `docs/services-and-pricing.md` and `docs/startup-and-operating-costs.md`.
