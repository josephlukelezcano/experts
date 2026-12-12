# Contracts and Liability

*Researched December 2026. **This is general business information, not legal advice.** Have a licensed attorney in your state draft and review your contracts.*

## Core contract stack
| Document | Purpose | Key clauses |
|---|---|---|
| **Master Services Agreement (MSA)** | Governs the whole relationship | Payment terms, IP ownership, confidentiality, warranties, limitation of liability, indemnities, insurance, termination, governing law, non-solicitation |
| **Statement of Work (SOW)** | Defines each project | Scope (in/out), deliverables, acceptance criteria, assumptions, client responsibilities, timeline, fees, change control |
| **Mutual NDA** | Pre-sales confidentiality | Term, permitted use, return/destruction |
| **Data Processing Agreement (DPA)** | Handling client personal data | Processing only on instructions, security, subprocessors, breach notice, deletion |
| **Subcontractor agreement** | 1099 contractors and partner firms | Flow-down of client terms, IP assignment, confidentiality, insurance, non-solicit |
| **Change Request form** | Controls scope creep | Impact on cost, schedule and risk; signatures required |

## Liability issues specific to Adobe work
1. **You will touch customer personal data.** You'll see profile data, identity graphs, email lists and consent records.
   - Under the **CCPA/CPRA**, a consultant processing personal data for a client is usually a **"service provider."** The written contract must limit use of that data to the business purpose and prohibit selling, sharing or retaining it outside that purpose. ([California AG](https://oag.ca.gov/privacy/ccpa); [Carlton Fields](https://www.carltonfields.com/insights/publications/the-ccpa-s-contractual-requirements-between-covere); [example contract language](https://sanramon.ca.gov/UserFiles/Servers/Server_10826046/File/Business/RFP/RFQ%202025%20-%20GIS%20consultant%20services_final.pdf))
   - Healthcare clients may require a **HIPAA Business Associate Agreement**.
   - EU data may require GDPR terms and standard contractual clauses.
2. **Configuration errors can cost clients money.** Examples: a misconfigured consent setup, wrong data sent to an ad platform, a journey that sends the wrong message to millions, broken revenue tracking.
   - Mitigate with QA gates, client sign-off on go-live, and **limitation of liability** clauses (commonly a cap at fees paid in the prior 12 months, excluding indirect damages; negotiated case by case).
3. **Clients own the Adobe licenses and settings.** Make clear that the client is the Adobe licensee and controls production approvals. The firm works under the client's instructions and access.
4. **Intellectual property.** The client owns deliverables built for them once paid. The firm keeps its pre-existing tools, accelerators, templates and agent team, and grants the client a license to use them.
5. **Access and security.** Use least-privilege Adobe Admin Console and Developer Console access, and no shared credentials. Follow the client's security policies and keep an offboarding checklist.

## Insurance (also see `startup-and-operating-costs.md`)
- **Tech E&O (professional liability):** small IT consultants average about $75/month for $1M/$1M limits. ([Insureon](https://www.insureon.com/technology-business-insurance/it-consultants/cost)) Most client contracts require at least $1M per claim. ([Homewell](https://www.homewellinsurance.com/articles/how-much-does-professional-liability-insurance-cost-for-a-small-it-consulting-business))
- **Cyber liability:** covers breach response, which E&O usually excludes. Many consultancies need both. ([Homewell](https://www.homewellinsurance.com/articles/how-much-does-professional-liability-insurance-cost-for-a-small-it-consulting-business))
- **General liability, workers' comp** (once you have employees), and possibly a fidelity bond.
- Enterprise procurement may require higher limits and an additional-insured endorsement.

## Procurement realities (recommendation)
- Expect vendor onboarding: security questionnaires (SIG/CAIQ), a W-9, insurance certificates, and diversity or small-business forms.
- Large clients will push their own paper. Keep a list of the fallback positions you can accept.
- Net 45–90 payment terms are common at enterprises. Negotiate net 30 and plan cash flow for the longer terms.

## Templates to build (in the agent team's knowledge folder)
MSA, SOW template, Change Request, DPA, subcontractor agreement, an AI-use clause (how the firm uses AI tools on client data), and an insurance certificate checklist.
