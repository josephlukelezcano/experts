# How to talk to your experts

You have 26 AI experts: 11 Adobe technology experts, 13 business experts, **Morgan** (the orchestrator, who runs the team) and **Quinn** (the agent builder). Names, models and personalities are in `docs/agent-brains.md`.

There are three ways to ask.

---

## 1. Ask one specific expert

Type `@` followed by the agent's name, then your question. In Claude Code the mention shows as `@agent-<name>`.

```
@agent-cja-analytics-consultant We have 40 eVars in Adobe Analytics. How do we decide which ones to rebuild as CJA derived fields vs. new XDM fields?
```

```
@agent-cfo-finance-advisor If our blended rate is $185/hr and utilization is 72%, what's annual revenue per consultant and gross margin at a $120k salary?
```

```
@agent-legal-contracts-advisor Review the MSA in knowledge/legal-contracts-advisor/ and list the top 3 clauses to negotiate. Tell me which documents you used.
```

**Tip:** you can also start a whole session as one expert:
```bash
claude --agent data-collection-engineer
```

---

## 2. Ask the whole team (through Morgan, the orchestrator)

Mention the orchestrator. Morgan decides which experts to bring in, runs them, and gives you one combined answer.

```
@agent-orchestrator Ask the whole team: what are the three biggest things I should do in the next 90 days to launch this firm?
```

Or make Morgan your main agent for the whole session, so every question goes through the team:
```bash
claude --agent orchestrator
```

---

## 3. Example prompts that make several experts work together

Each of these brings in several experts. Morgan coordinates them and merges their work into one answer.

### A. Price a new service package
```
@agent-orchestrator We want to sell a fixed-fee "Adobe Analytics to CJA migration" package to mid-market retailers. Have the CJA consultant scope it, the engagement manager estimate hours, the CFO set a price with at least a 40% margin, and the legal advisor list the SOW terms that protect us. Give me one recommendation with a price range.
```
*Brings in Grace (CJA), Olivia (engagement), Raymond (CFO) and Charlotte (legal).*

### B. Answer an RFP end to end
```
@agent-orchestrator A healthcare company sent an RFP for Real-Time CDP + Journey Optimizer. Should we bid? If yes, outline the architecture, the HIPAA/privacy requirements, a rough team and timeline, and our win strategy against big SIs.
```
*Brings in Tony (sales), Marcus (architecture), Ingrid (privacy), Olivia (engagement) and Maya (competitors).*

### C. Plan the first hire
```
@agent-orchestrator We have $300k of signed work for the next 6 months and I'm the only consultant. Should our first hire be an AEP data architect or an AJO developer, full-time or contractor? Include cash-flow impact, which certifications they need for our Adobe partner tier, and the biggest risks.
```
*Brings in Andre (talent), Raymond (CFO), Jasmine (Adobe partnership), Bea (certifications) and Walter (risk).*

### D. Turn a technical change into business
```
@agent-orchestrator Adobe rebranded AI Assistant to CX Enterprise Coworker this year. Verify what's GA, then give me a "Coworker readiness" service offer, a LinkedIn post to promote it, and a list of the kinds of clients to target.
```
*Brings in Kai (AI strategy), Zoe (marketing), Tony (sales) and Adrian (strategy).*

---

## Good habits

- **Say what you want back:** "a table", "one page", "save it to deliverables/acme/".
- **Ask for sources:** "Tell me which documents you used." Every expert cites `docs/` and its `knowledge/` folder.
- **Give the experts your own documents:** upload them to `knowledge/<agent-name>/` on GitHub, pull, then ask that agent about them.
- **Run a skill directly:** `/risk-register`, `/sow-and-estimate`, `/experiment-design`, `/lead-qualification`, and so on.
- **Change the team:** `@agent-agent-builder add a Marketo Engage expert` or `@agent-agent-builder make Tony's outreach emails shorter`.
- **Never paste** real client PII, passwords, API keys or org IDs into a prompt or a knowledge folder.
