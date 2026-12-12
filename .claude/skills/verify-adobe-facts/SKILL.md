---
name: verify-adobe-facts
description: Check Adobe product facts (release dates, versions, GA/beta status, guardrails, license tiers, deprecations) against official Adobe sources before stating them. Use for any Adobe product claim that is dated, numeric, or availability-related.
---

# Verify Adobe facts

Adobe ships monthly, so the firm's snapshot (`docs/adobe-platform-snapshot.md`) ages quickly.

1. Read the relevant section of `docs/adobe-platform-snapshot.md` first.
2. If the claim is **dated, numeric, or about availability**, verify it on an official source:
   - Experience League release notes: `experienceleague.adobe.com/en/docs/release-notes/experience-cloud/current`
   - Product release notes (AEP, Web SDK, CJA, AJO, Target, AEM) linked from §14 of the snapshot
   - Guardrails pages (search "guardrails" plus the product name)
   - developer.adobe.com for SDKs and APIs
3. State availability precisely: **GA**, **Limited Availability (LA)**, **beta**, or **announced**.
4. If you couldn't verify, write "(to verify)" next to the claim.
5. Use current names (CX Enterprise, Coworker, Optimize activity, Experience Decisioning, Brand Visibility). Give the old name when a client may still use it.
6. If you find the snapshot is wrong or stale, say so and suggest the exact correction.
