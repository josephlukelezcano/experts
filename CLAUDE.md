# Adobe Experts: AI consulting team

This repo is an **Adobe CX Enterprise (formerly Experience Cloud) consulting firm** built as a team of Claude Code subagents and skills. The owner is an engineer who consults on Adobe products (AEP, Data Collection, RT-CDP, AJO, CJA, Adobe Analytics, Target, AEM) and is building a firm around that work.

**The team:** 26 agents (`.claude/agents/`) and 25 shared skills (`.claude/skills/`).
- 11 Adobe technology experts
- 13 business experts
- 1 orchestrator
- 1 meta agent

## How to use the team
- **Not sure who to ask? Ask the orchestrator.** It picks the right experts, runs them in parallel, and returns one combined answer.
  - In a session, type: `@orchestrator Should we take a fixed-fee AA→CJA migration for a 2M-visitor retailer?`
  - Or make it the main agent: `claude --agent orchestrator`
- **Ask one expert directly** with an @-mention: `@ajo-journey-architect design an abandoned-cart journey`, `@cfo-finance-advisor what's our margin at $185/hr blended?`
- **Let Claude route automatically:** describe the task and Claude picks the agent whose description fits.
- **Run a skill yourself:** `/sow-and-estimate`, `/risk-register`, `/experiment-design`, etc. Agents also have their skills preloaded.
- **Change the team:** `@agent-builder add a Marketo Engage expert` or `@agent-builder improve the pricing skill`.
- `/agents` lists every agent.
- **Website:** `web/` is a React chat app (Cloudflare Workers; Pages or Netlify also work) for talking to any expert or the whole team. See `web/README.md`.

## Knowledge base (agents read these before answering)
- `docs/README.md`: index of all research.
- `docs/adobe-platform-snapshot.md`: current state of every Adobe product, 2026 changes and deprecations. Snapshot date Nov 24, 2026.
- `docs/adobe-consulting-team.md`: firm roles, team sizing, engagement pods, hiring plan.
- Business research: `market-and-demand`, `target-clients`, `competitors`, `services-and-pricing`, `startup-and-operating-costs`, `staffing-and-certifications`, `adobe-partner-program`, `contracts-and-liability`, `marketing-and-lead-generation`, `risks` (all in `docs/`).
- `docs/expert-roster.md`: the full roster and the skill-to-agent map.
- `docs/agent-brains.md`: each agent's name, personality and model (brain), and why.
- `docs/how-to-talk-to-your-experts.md`: example prompts for one expert, a few experts, or the whole team.
- `knowledge/<agent-name>/`: each agent's own documents. **Every agent reads its folder before answering.** Upload files there on GitHub (Add file → Upload files).

Adobe ships monthly. When a dated or numeric claim matters, verify it on experienceleague.adobe.com (`verify-adobe-facts` skill) and update the snapshot if it's stale.

## The team (`.claude/agents/`)

**Coordinators**
| Agent | Model | Use for |
|---|---|---|
| `orchestrator` (Morgan) | opus | Any broad or mixed question. Routes to experts and merges one answer |
| `agent-builder` (Quinn) | opus | Creating and improving agents and skills |

**Adobe technology experts**
| Agent | Model | Use for |
|---|---|---|
| `adobe-solution-architect` (Marcus) | opus | End-to-end multi-product designs, discovery. Leads the Adobe specialists |
| `aep-data-architect` (Priya) | opus | XDM, identity graphs, profile, sources, Query Service, governance, licensing |
| `data-collection-engineer` (Diego) | sonnet | Web SDK, Mobile SDK, Tags, datastreams, Event Forwarding, consent, migrations |
| `rtcdp-consultant` (Nora) | sonnet | Audiences, segmentation, destinations, activation use cases |
| `ajo-journey-architect` (Sam) | sonnet | Journeys, campaigns, channels, deliverability, Experience Decisioning |
| `cja-analytics-consultant` (Grace) | sonnet | CJA, Adobe Analytics, AA→CJA / GA4→CJA migration, reporting |
| `target-personalization-consultant` (Leo) | sonnet | Experimentation, Target activities, Recommendations, edge personalization |
| `aem-architect` (Hannah) | sonnet | AEM Sites / Edge Delivery Services, Assets, Cloud Manager, Dispatcher |
| `ai-agentic-strategist` (Kai) | sonnet | Coworker, Agent Orchestrator, MCP, Brand Visibility/GEO, Brand Concierge |
| `implementation-qa-engineer` (Rosa) | sonnet | Audits, validation, test automation, reviewing other agents' output |
| `engagement-manager` (Olivia) | sonnet | SOWs, estimates, staffing, timelines, RACI, proposals |

**Business experts (running the firm)**
| Agent | Model | Use for |
|---|---|---|
| `business-strategist` (Adrian) | opus | Positioning, niche, growth and strategic decisions |
| `market-research-analyst` (Maya) | sonnet | Demand, competitors, market sizing |
| `cfo-finance-advisor` (Raymond) | opus | Pricing, margins, utilization, cash flow, budgets |
| `legal-contracts-advisor` (Charlotte) | opus | MSAs, SOW terms, NDAs, IP, liability (not legal advice) |
| `privacy-compliance-advisor` (Ingrid) | opus | CCPA/CPRA, GDPR, HIPAA, DPAs, client data handling |
| `risk-insurance-advisor` (Walter) | sonnet | Risk register, E&O / cyber / GL insurance |
| `adobe-partnership-manager` (Jasmine) | sonnet | Adobe Solution Partner Program tiers, specializations, co-sell |
| `sales-bd-lead` (Tony) | sonnet | Pipeline, lead qualification, discovery calls, closing |
| `marketing-content-strategist` (Zoe) | sonnet | Content, LinkedIn, SEO/GEO, events |
| `talent-recruiting-advisor` (Andre) | sonnet | Hiring order, job descriptions, pay, contractors |
| `certification-coach` (Bea) | haiku | Adobe certification study plans |
| `delivery-operations-director` (Helen) | sonnet | Methodology, quality gates, utilization, knowledge management |
| `client-success-manager` (Luis) | haiku | QBRs, renewals, expansion, client health |

## Skills (`.claude/skills/`)
Every agent has `cite-sources` and `executive-summary`. The other skills are wired by specialty (see `docs/expert-roster.md` §C):
- **Adobe facts and design:** `verify-adobe-facts`, `client-discovery`, `solution-design-doc`, `xdm-identity-design`, `consent-privacy-check`, `migration-playbook`, `use-case-spec`, `experiment-design`, `qa-validation-report`
- **Commercial:** `sow-and-estimate`, `pricing-margin-model`, `cash-flow-forecast`, `proposal-writing`, `lead-qualification`, `client-health-review`
- **Risk, legal and strategy:** `contract-review`, `risk-register`, `competitive-analysis`, `market-sizing`
- **Growth and people:** `content-creation`, `partner-program-tracker`, `hiring-plan`, `cert-study-plan`

## Conventions
- Client deliverables go in `deliverables/<client-or-topic>/` as Markdown, plus JSON/SQL/JS where relevant.
- Never commit real client PII, credentials, API keys or org IDs. Use placeholders (`<ORG_ID>@AdobeOrg`, `<DATASTREAM_ID>`).
- Use current Adobe names (CX Enterprise, Coworker, Optimize activity, Experience Decisioning, Brand Visibility), and mention the old name when a client may still use it.
- Label feature availability as GA, LA, beta or announced. Label numbers as Sourced, Estimate or Assumption.
- Legal, privacy, tax and insurance outputs are general guidance, not professional advice.
- Agents keep project memory in `.claude/agent-memory/<agent>/`. Commit useful learnings, never client secrets.
- When agents or skills change, update this file, `docs/expert-roster.md`, and the orchestrator's routing table (the `agent-builder` does this).
