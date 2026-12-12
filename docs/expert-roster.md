# Expert Roster: Adobe CX Enterprise Consulting Firm

These are the experts a consultant needs to **deliver Adobe CX Enterprise work** and **run the consulting firm** behind it. The roster draws on the research in this folder (see [README.md](./README.md)). Each role becomes a Claude Code agent. Step 5 also adds an **orchestrator** (routes questions) and an **agent-builder** (creates and improves agents).

**24 experts**: 11 Adobe product and delivery experts (already in `.claude/agents/`) plus 13 business experts (new).

---

## A. Adobe product & delivery experts (existing)

| # | Agent | One-line job description |
|---|---|---|
| 1 | `adobe-solution-architect` | Designs end-to-end, multi-product Adobe solutions from client goals, and leads the technical specialists. |
| 2 | `aep-data-architect` | Designs XDM schemas, identity graphs, profiles, ingestion and data governance in Adobe Experience Platform. |
| 3 | `data-collection-engineer` | Implements and migrates Web SDK, Mobile SDK, Tags, datastreams, Event Forwarding and consent. |
| 4 | `rtcdp-consultant` | Builds audiences and activation use cases in Real-Time CDP that turn data into revenue. |
| 5 | `ajo-journey-architect` | Designs and builds Journey Optimizer journeys, campaigns, channels, deliverability and decisioning. |
| 6 | `cja-analytics-consultant` | Owns Customer Journey Analytics and Adobe Analytics, reporting, and AA/GA4 → CJA migrations. |
| 7 | `target-personalization-consultant` | Runs experimentation and personalization programs with Adobe Target and statistical rigor. |
| 8 | `aem-architect` | Architects AEM Sites, Edge Delivery Services, Assets and Cloud Manager, and connects content to data. |
| 9 | `ai-agentic-strategist` | Advises on CX Enterprise Coworker, Agent Orchestrator, MCP, Brand Visibility (GEO) and Brand Concierge. |
| 10 | `implementation-qa-engineer` | Audits and validates implementations and other agents' work, with evidence. |
| 11 | `engagement-manager` | Scopes engagements and writes SOWs, estimates, staffing plans, timelines and RACIs. |

## B. Business experts for running the firm (new)

| # | Agent | One-line job description | Grounded in |
|---|---|---|---|
| 12 | `business-strategist` | Sets firm strategy, positioning, niche (vertical + cross-product) and long-term growth/exit plan. | competitors, market-and-demand, risks |
| 13 | `market-research-analyst` | Tracks Adobe CXO demand, the CDP market, competitor moves and partner M&A to find opportunities. | market-and-demand, competitors |
| 14 | `cfo-finance-advisor` | Owns pricing models, unit economics, utilization, margins, cash flow, runway and budgets. | services-and-pricing, startup-and-operating-costs |
| 15 | `legal-contracts-advisor` | Drafts and reviews MSAs, SOW terms, NDAs, subcontractor agreements and IP clauses (not a substitute for an attorney). | contracts-and-liability |
| 16 | `privacy-compliance-advisor` | Guides CCPA/CPRA service-provider duties, GDPR, HIPAA BAAs, DPAs and client data-handling rules. | contracts-and-liability, adobe-platform-snapshot |
| 17 | `risk-insurance-advisor` | Maintains the firm risk register and advises on E&O, cyber and general liability coverage. | risks, startup-and-operating-costs |
| 18 | `adobe-partnership-manager` | Manages the Adobe Solution Partner Program, specializations, deployment tracking and Adobe co-sell. | adobe-partner-program |
| 19 | `sales-bd-lead` | Builds pipeline, qualifies leads, runs discovery calls and closes deals with target clients. | target-clients, marketing-and-lead-generation |
| 20 | `marketing-content-strategist` | Runs LinkedIn thought leadership, migration-focused content, SEO/GEO, events and lead magnets. | marketing-and-lead-generation |
| 21 | `talent-recruiting-advisor` | Plans hiring order, writes job descriptions, benchmarks pay and advises on contractor vs. employee. | staffing-and-certifications, adobe-consulting-team |
| 22 | `certification-coach` | Builds study plans and tracks Adobe certifications for consultants and partner-tier requirements. | staffing-and-certifications, adobe-partner-program |
| 23 | `delivery-operations-director` | Runs delivery operations: methodology, QA gates, tooling, utilization, quality and knowledge management. | adobe-consulting-team, risks |
| 24 | `client-success-manager` | Keeps clients healthy after launch: retainers, QBRs, renewals, expansion and satisfaction. | services-and-pricing, target-clients |

**Added in step 5 (built; not advisory experts):** `orchestrator`, which reads every question and routes it to the right expert(s), and `agent-builder`, which creates and improves agents and skills.

---

## C. Shared skills

Skills are reusable procedures. One skill can be used by several agents.

| # | Skill | What it does | Used by |
|---|---|---|---|
| 1 | `cite-sources` | Ground answers in `docs/` and `knowledge/`, cite files and URLs, and label estimates | **All agents** |
| 2 | `verify-adobe-facts` | Check dates, versions, guardrails and GA status against Experience League before stating them | adobe-solution-architect, aep-data-architect, data-collection-engineer, rtcdp-consultant, ajo-journey-architect, cja-analytics-consultant, target-personalization-consultant, aem-architect, ai-agentic-strategist, implementation-qa-engineer, adobe-partnership-manager, certification-coach |
| 3 | `client-discovery` | Run structured discovery: goals, KPIs, licenses, stack, identity, consent, team, timeline | adobe-solution-architect, engagement-manager, sales-bd-lead, business-strategist |
| 4 | `solution-design-doc` | Produce the standard solution design document format | adobe-solution-architect, aep-data-architect, aem-architect, ai-agentic-strategist |
| 5 | `xdm-identity-design` | Schema tables, identity namespaces, linking rules, graph-collapse checks | aep-data-architect, data-collection-engineer, rtcdp-consultant, cja-analytics-consultant |
| 6 | `consent-privacy-check` | Check consent flow, DULE labels, PII handling and DPA requirements | data-collection-engineer, aep-data-architect, rtcdp-consultant, ajo-journey-architect, privacy-compliance-advisor, implementation-qa-engineer |
| 7 | `migration-playbook` | Phased migration plans (AA→CJA, at.js/AppMeasurement→Web SDK, Offer Decisioning→Experience Decisioning, AEM 6.5→Cloud/EDS) | data-collection-engineer, cja-analytics-consultant, target-personalization-consultant, ajo-journey-architect, aem-architect, engagement-manager |
| 8 | `use-case-spec` | Write activation, journey or personalization use-case specs with measurement | rtcdp-consultant, ajo-journey-architect, target-personalization-consultant, adobe-solution-architect |
| 9 | `experiment-design` | Hypothesis, sample size, MDE, duration, holdouts and result reading | target-personalization-consultant, ajo-journey-architect, rtcdp-consultant, cja-analytics-consultant |
| 10 | `qa-validation-report` | Evidence-based QA report with severity and fixes | implementation-qa-engineer, delivery-operations-director, data-collection-engineer |
| 11 | `sow-and-estimate` | Work breakdown, role hours, contingency, assumptions and exclusions | engagement-manager, cfo-finance-advisor, sales-bd-lead, adobe-solution-architect |
| 12 | `pricing-margin-model` | Rate cards, blended rate, utilization, gross/net margin per deal or firm | cfo-finance-advisor, engagement-manager, business-strategist, client-success-manager |
| 13 | `cash-flow-forecast` | Monthly revenue, payroll, AR terms, runway and scenarios | cfo-finance-advisor, business-strategist, risk-insurance-advisor |
| 14 | `contract-review` | Review MSA/SOW/DPA clauses against the firm's standard positions and flag risks | legal-contracts-advisor, privacy-compliance-advisor, risk-insurance-advisor, engagement-manager |
| 15 | `risk-register` | Identify, rate and track risks with mitigations and warning indicators | risk-insurance-advisor, business-strategist, delivery-operations-director, engagement-manager |
| 16 | `competitive-analysis` | Compare competitors on tier, specialization, pricing and positioning | market-research-analyst, business-strategist, sales-bd-lead, marketing-content-strategist |
| 17 | `market-sizing` | Size the opportunity from Adobe financials, market reports and account lists | market-research-analyst, business-strategist |
| 18 | `lead-qualification` | Score leads against the ideal client profile and trigger events | sales-bd-lead, marketing-content-strategist, adobe-partnership-manager |
| 19 | `proposal-writing` | Client-ready executive summaries, proposals and RFP answers | sales-bd-lead, engagement-manager, adobe-solution-architect, marketing-content-strategist |
| 20 | `content-creation` | LinkedIn posts, articles, checklists and webinar outlines in the firm's voice | marketing-content-strategist, ai-agentic-strategist, cja-analytics-consultant |
| 21 | `partner-program-tracker` | Track certifications, specializations, deployments and tier progress | adobe-partnership-manager, certification-coach, talent-recruiting-advisor |
| 22 | `hiring-plan` | Hiring sequence, job descriptions, pay benchmarks, interview scorecards | talent-recruiting-advisor, delivery-operations-director, cfo-finance-advisor |
| 23 | `cert-study-plan` | Study plan for a specific Adobe exam, with Experience League resources | certification-coach, talent-recruiting-advisor |
| 24 | `client-health-review` | QBR prep, health score, renewal risk, expansion opportunities | client-success-manager, engagement-manager, sales-bd-lead |
| 25 | `executive-summary` | Condense any analysis into a one-page leadership brief | **All agents** |

---

## D. Coverage check
| Domain | Experts |
|---|---|
| Business strategy & market | business-strategist, market-research-analyst |
| Technical (Adobe) | agents 1–10 |
| Operations & delivery | delivery-operations-director, engagement-manager, implementation-qa-engineer |
| Finance | cfo-finance-advisor |
| Legal, privacy & risk | legal-contracts-advisor, privacy-compliance-advisor, risk-insurance-advisor |
| Sales & marketing | sales-bd-lead, marketing-content-strategist, adobe-partnership-manager |
| People | talent-recruiting-advisor, certification-coach |
| Clients | client-success-manager |
