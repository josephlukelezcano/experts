// Demo mode (VITE_DEMO=1): fake, canned answers so the UI can be tried without an API key.
// Never used in the real Netlify deploy.
import AGENTS from "./agents.public.json";

const byId = Object.fromEntries(AGENTS.map((a) => [a.id, a]));
const TEAM = AGENTS.filter((a) => !["orchestrator", "agent-builder"].includes(a.id));

const KEYWORDS = [
  ["cja-analytics-consultant", /cja|analytics|report|migrat/i],
  ["cfo-finance-advisor", /price|pricing|margin|cost|fee|cash|budget|afford/i],
  ["legal-contracts-advisor", /contract|msa|sow terms|legal|clause|negotiat/i],
  ["sales-bd-lead", /sell|sales|lead|rfp|client|pipeline/i],
  ["business-strategist", /strategy|launch|90 days|niche|grow|firm/i],
  ["talent-recruiting-advisor", /hire|hiring|recruit|staff/i],
  ["ajo-journey-architect", /journey|ajo|email|campaign/i],
  ["aep-data-architect", /xdm|schema|identity|profile|aep/i],
  ["privacy-compliance-advisor", /privacy|gdpr|ccpa|hipaa|consent/i],
  ["marketing-content-strategist", /marketing|linkedin|content|post/i],
];

function pickExperts(q) {
  const hits = KEYWORDS.filter(([, re]) => re.test(q)).map(([id]) => id);
  const ids = [...new Set(hits.length ? hits : ["business-strategist", "cfo-finance-advisor", "sales-bd-lead"])].slice(0, 4);
  if (ids.length === 1) ids.push(ids[0] === "business-strategist" ? "cfo-finance-advisor" : "business-strategist");
  return ids;
}

function expertText(agent, question, task) {
  return `**${agent.firstName} here** (${agent.role}).

_Demo answer: sample text, not live AI._

On "${question.slice(0, 90)}${question.length > 90 ? "…" : ""}", my part is: ${task || "answer from my specialty"}.

| Point | Detail | Label |
|---|---|---|
| Key point 1 | What I would check first in my area | Assumption |
| Key point 2 | A number I would cite from \`docs/\` | Sourced |
| Risk | What could go wrong and how to avoid it | Estimate |

**Open question:** what's the client's size and timeline?`;
}

function chatText(agent, messages) {
  const q = messages[messages.length - 1]?.content || "";
  return `Hi, I'm **${agent.firstName}**, the ${agent.role.charAt(0).toLowerCase() + agent.role.slice(1)}.

_Demo mode: this is a sample answer. Deploy on Netlify with your API key to get real answers._

You asked: "${q.slice(0, 140)}${q.length > 140 ? "…" : ""}"

**How I'd approach it:** ${agent.style}

1. Read my knowledge folder${agent.knowledgeFiles.length > 1 ? ` (${agent.knowledgeFiles.length - 1} document${agent.knowledgeFiles.length > 2 ? "s" : ""})` : ""} and the firm's research in \`docs/\`.
2. Answer in my voice: ${agent.voice.toLowerCase()}
3. Cite the files I used and label any estimates.

**Sources:** ${agent.knowledgeFiles.join(", ") || "docs/"}`;
}

function mergeText(question, answers) {
  const names = answers.map((a) => byId[a.agent]?.firstName).filter(Boolean);
  return `**Bottom line:** _(demo)_ the team's combined answer to "${question.slice(0, 80)}${question.length > 80 ? "…" : ""}" appears here.

**Recommendation and next steps**
1. First action, from ${names[0]}'s input
2. Second action, from ${names[1] || names[0]}'s input
3. Decide and schedule a follow-up

**Details by area**
${answers.map((a) => `- **${byId[a.agent].firstName}, ${byId[a.agent].role}:** summary of their part.`).join("\n")}

**Risks and open questions:** where the experts disagreed, and what's still unknown.

_Sample text. The live app shows real answers from Claude._`;
}

function streamResponse(text) {
  const enc = new TextEncoder();
  const parts = text.match(/[\s\S]{1,14}/g) || [];
  const body = new ReadableStream({
    async start(c) {
      for (const p of parts) {
        c.enqueue(enc.encode(p));
        await new Promise((r) => setTimeout(r, 18));
      }
      c.close();
    },
  });
  return new Response(body, { headers: { "content-type": "text/plain" } });
}

export async function demoPost(body) {
  await new Promise((r) => setTimeout(r, 400));
  if (body.mode === "plan") {
    const experts = pickExperts(body.question).map((id) => ({
      agent: id,
      firstName: byId[id].firstName,
      model: byId[id].model,
      why: byId[id].role,
      task: `Cover the ${byId[id].role.toLowerCase()} side`,
    }));
    return new Response(JSON.stringify({ summary: body.question, experts }), { headers: { "content-type": "application/json" } });
  }
  if (body.mode === "expert") return streamResponse(expertText(byId[body.agent], body.question, body.task));
  if (body.mode === "merge") return streamResponse(mergeText(body.question, body.answers));
  return streamResponse(chatText(byId[body.agent], body.messages));
}

export const DEMO_TEAM_SIZE = TEAM.length;
