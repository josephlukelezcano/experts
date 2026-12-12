---
name: consent-privacy-check
description: Check an Adobe design or implementation for consent, privacy and data-governance compliance - CMP to setConsent, DULE labels, PII handling, CCPA/GDPR/HIPAA needs, DPA terms. Use before any go-live, activation, or data-sharing decision.
---

# Consent & privacy check

Go through each item and mark it ✅, ⚠️ or ❌ with evidence:

1. **Consent capture:** the CMP maps to Web SDK `setConsent` (Adobe 2.0 or IAB TCF). `defaultConsent: "pending"` when required. Nothing fires before consent, and nothing after a deny.
2. **Consent storage:** consent field group in XDM. Consent policies enforced at activation.
3. **Data labels:** datasets and fields carry DULE labels (C, I, S, contract). Marketing-action policies block disallowed destinations.
4. **PII:** no PII in Analytics. Hashing before ad destinations. Least-privilege access.
5. **Regulation fit:** CCPA/CPRA (the firm acts as a "service provider"), GDPR, HIPAA (Healthcare Shield and a BAA), India DPDP. Privacy Service handles access and delete requests.
6. **Contract:** a DPA is in place, with data use limited to the business purpose (see `docs/contracts-and-liability.md`).
7. **Retention:** TTLs and deletion are configured.

**Output:** a checklist table plus the top fixes. This is general guidance, not legal advice. Recommend counsel review for regulated data.
