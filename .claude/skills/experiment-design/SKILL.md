---
name: experiment-design
description: Design and read experiments - hypothesis, primary and guardrail metrics, sample size, minimum detectable effect, duration, holdouts, and result interpretation. Use for A/B tests, journey experiments, audience holdouts, or "did it work" questions.
---

# Experiment design

1. **Hypothesis:** "Because [insight], changing [X] for [audience] will improve [metric] by [MDE]."
2. **Metrics:** one primary, 1–3 guardrails (e.g., revenue per visitor, unsubscribes).
3. **Sample size:** two-proportion test at α=0.05 and 80% power.
   - n per arm ≈ 16·p(1−p)/δ², where p is the baseline rate and δ is the absolute MDE.
   - Show your work.
4. **Duration:** n ÷ daily eligible traffic per arm. Round up to full weeks, with a minimum of 1–2 business cycles.
5. **Design choice:**
   - A/B for learning.
   - Auto-Allocate to exploit a clear winner.
   - Auto-Target for personalization. It needs a control.
   - Holdout groups for journeys and audiences.
6. **Reading results:** wait for the planned sample, check sample ratio mismatch, report lift with a confidence interval, look at segments without fishing, then decide ship, iterate or kill.

If traffic is too low, say so and suggest a bigger MDE, a higher-traffic page, or a longer run.
