---
name: xdm-identity-design
description: Design XDM schemas and identity strategy for Adobe Experience Platform - schema tables, namespaces, primary identities, graph linking rules, collapse checks. Use for any AEP data modeling, identity, or profile question.
---

# XDM & identity design

**Schema table:** schema | class (Profile / ExperienceEvent / relational) | field groups | key fields (path, type, required) | identity? | profile-enabled? | dataset | ingestion (batch/stream) | TTL

**Identity table:** namespace | type | unique? | priority | source | notes

**Rules:**
- Anchor known people on a CRM/person ID. Use ECID (and optionally FPID) for anonymous visitors.
- Never use shared, household, device-only or agent/employee IDs as person identities.
- Use graph linking rules (unique namespaces and priority) to prevent graph collapse.
- Profile-enable only what segmentation or personalization needs. Profile enablement can't be undone.
- Set TTLs on high-volume event datasets and expire pseudonymous profiles. This controls license cost.
- Hash email and phone (SHA-256, trimmed and lowercased) before advertising use.

**Collapse test:** walk through shared device, call-center agent, test account and family email scenarios. Show how the rules prevent merging.
