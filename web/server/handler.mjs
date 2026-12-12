// Shared server logic: the only place the Claude API is called.
// Used by Cloudflare Pages (functions/api/chat.js) and Netlify (netlify/functions/chat.mjs).
// The API key comes from the host's ANTHROPIC_API_KEY environment variable and never reaches the browser.
//
// POST /api/chat with JSON { mode, ... }:
//   mode "chat"   { agent, messages }            -> streams one expert's reply
//   mode "plan"   { question }                   -> JSON: which experts the orchestrator brings in
//   mode "expert" { agent, question, task }      -> streams one expert's part of a team answer
//   mode "merge"  { question, answers: [...] }   -> streams the orchestrator's combined answer
// Each team step is its own request, so no single function call runs long.
import Anthropic from "@anthropic-ai/sdk";
import AGENTS from "./_data/agents.json";

const MODELS = { opus: "claude-opus-5-5", sonnet: "claude-sonnet-5-5", haiku: "claude-haiku-5-5" };
const byId = Object.fromEntries(AGENTS.map((a) => [a.id, a]));
const TEAM = AGENTS.filter((a) => !["orchestrator", "agent-builder"].includes(a.id));
const MAX_HISTORY = 20;
const MAX_CHARS = 20000;

let client; // created per request from the host's environment variables

function json(status, body) {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}

// Server-side refusal fallbacks are available for the Opus and Sonnet 5.5 models (not Haiku).
function baseParams(agent, effort) {
  const model = MODELS[agent.model] || MODELS.sonnet;
  const p = {
    model,
    system: agent.system,
    cache_control: { type: "ephemeral" }, // the long system prompt is reused across turns
    output_config: { effort },
  };
  if (agent.model !== "haiku") {
    p.betas = ["server-side-fallback-2026-07-01"];
    p.fallbacks = "default";
  }
  return p;
}

function cleanMessages(messages) {
  if (!Array.isArray(messages)) return null;
  const out = messages
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .slice(-MAX_HISTORY)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  while (out.length && out[0].role !== "user") out.shift();
  return out.length && out[out.length - 1].role === "user" ? out : null;
}

function streamText(params) {
  const encoder = new TextEncoder();
  const body = new ReadableStream({
    async start(controller) {
      try {
        const stream = client.beta.messages.stream(params);
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") controller.enqueue(encoder.encode("\n\n_(The model declined to answer this request.)_"));
        if (final.stop_reason === "max_tokens") controller.enqueue(encoder.encode("\n\n_(Answer cut off at the length limit. Ask me to continue.)_"));
      } catch (err) {
        controller.enqueue(encoder.encode(`\n\n**Error:** ${friendlyError(err)}`));
      } finally {
        controller.close();
      }
    },
  });
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
}

function friendlyError(err) {
  if (err instanceof Anthropic.AuthenticationError) return "The API key is missing or invalid. Check ANTHROPIC_API_KEY in your host settings.";
  if (err instanceof Anthropic.RateLimitError) return "Rate limit reached. Wait a minute and try again.";
  if (err instanceof Anthropic.BadRequestError) return `The request was rejected: ${err.message}`;
  if (err instanceof Anthropic.APIError) return `Claude API error (${err.status ?? "network"}): ${err.message}`;
  return err?.message || "Unknown error";
}

async function plan(question) {
  const orch = byId.orchestrator;
  const roster = TEAM.map((a) => `- ${a.id} (${a.firstName}): ${a.description}`).join("\n");
  const schema = {
    type: "object",
    properties: {
      summary: { type: "string", description: "One sentence restating the question." },
      experts: {
        type: "array",
        items: {
          type: "object",
          properties: {
            agent: { type: "string", enum: TEAM.map((a) => a.id) },
            why: { type: "string", description: "One short line: why this expert." },
            task: { type: "string", description: "The specific sub-question this expert owns." },
          },
          required: ["agent", "why", "task"],
          additionalProperties: false,
        },
      },
    },
    required: ["summary", "experts"],
    additionalProperties: false,
  };
  const msg = await client.beta.messages.create({
    ...baseParams(orch, "low"),
    max_tokens: 4000,
    output_config: { effort: "low", format: { type: "json_schema", schema } },
    messages: [
      {
        role: "user",
        content:
          `Plan the team for this question. Pick the FEWEST experts that cover it: 1 for a single-topic question, usually 2-4, never more than 4.\n\n` +
          `Team roster:\n${roster}\n\nQuestion:\n${question}`,
      },
    ],
  });
  if (msg.stop_reason === "refusal") throw new Error("The orchestrator declined this request.");
  const text = msg.content.filter((b) => b.type === "text").map((b) => b.text).join("");
  const parsed = JSON.parse(text);
  const seen = new Set();
  parsed.experts = (parsed.experts || [])
    .filter((e) => byId[e.agent] && !seen.has(e.agent) && seen.add(e.agent))
    .slice(0, 4)
    .map((e) => ({ ...e, firstName: byId[e.agent].firstName, model: byId[e.agent].model }));
  if (!parsed.experts.length) throw new Error("The orchestrator did not pick any experts.");
  return parsed;
}

export async function handle(req, env) {
  if (req.method !== "POST") return json(405, { error: "Use POST." });

  const required = env.APP_PASSWORD;
  if (required && req.headers.get("x-app-password") !== required) {
    return json(401, { error: "password" });
  }
  if (!env.ANTHROPIC_API_KEY) {
    return json(500, { error: "ANTHROPIC_API_KEY is not set. Add it in your host's environment variables (Cloudflare: Settings > Variables and Secrets), then redeploy." });
  }
  client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, ...(env.ANTHROPIC_BASE_URL ? { baseURL: env.ANTHROPIC_BASE_URL } : {}) });

  let body;
  try {
    body = await req.json();
  } catch {
    return json(400, { error: "Invalid JSON." });
  }
  const { mode } = body;

  if (mode === "chat") {
    const agent = byId[body.agent];
    const messages = cleanMessages(body.messages);
    if (!agent || !messages) return json(400, { error: "Need a valid agent and messages ending with a user message." });
    return streamText({ ...baseParams(agent, "medium"), max_tokens: 16000, messages });
  }

  if (mode === "plan") {
    const q = String(body.question || "").slice(0, MAX_CHARS).trim();
    if (!q) return json(400, { error: "Need a question." });
    try {
      return json(200, await plan(q));
    } catch (err) {
      return json(502, { error: friendlyError(err) });
    }
  }

  if (mode === "expert") {
    const agent = byId[body.agent];
    const q = String(body.question || "").slice(0, MAX_CHARS);
    const task = String(body.task || "").slice(0, 2000);
    if (!agent || !q) return json(400, { error: "Need an agent and a question." });
    const content =
      `Morgan (the orchestrator) brought you into a team answer.\n\nThe user's question:\n${q}\n\n` +
      `Your part: ${task}\n\nAnswer only your part, in under 350 words: key points, any numbers with their source or ` +
      `"Estimate"/"Assumption" label, risks, and open questions. Other experts cover the other parts.`;
    return streamText({ ...baseParams(agent, "low"), max_tokens: 8000, messages: [{ role: "user", content }] });
  }

  if (mode === "merge") {
    const q = String(body.question || "").slice(0, MAX_CHARS);
    const answers = Array.isArray(body.answers) ? body.answers.slice(0, 4) : [];
    if (!q || !answers.length) return json(400, { error: "Need a question and expert answers." });
    const work = answers
      .filter((a) => byId[a.agent])
      .map((a) => `<expert id="${a.agent}" name="${byId[a.agent].firstName}">\n${String(a.text || "").slice(0, MAX_CHARS)}\n</expert>`)
      .join("\n\n");
    const content =
      `The user asked the whole team:\n${q}\n\nYour experts answered:\n\n${work}\n\n` +
      `Merge their work into ONE answer using your format: Bottom line; Recommendation and next steps; ` +
      `Details by area (credit each expert by first name); Risks and open questions; Sources. ` +
      `Resolve or flag disagreements. Do not add facts the experts did not provide.`;
    return streamText({ ...baseParams(byId.orchestrator, "medium"), max_tokens: 16000, messages: [{ role: "user", content }] });
  }

  return json(400, { error: "Unknown mode." });
}
