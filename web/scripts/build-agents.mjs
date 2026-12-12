// Reads the agent team from this repo at build time and writes:
//   src/agents.public.json               -> names, roles, models for the browser (no prompts)
//   netlify/functions/_data/agents.json  -> full system prompts for the server function only
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "..", "..");
const read = (p) => fs.readFileSync(path.join(repo, p), "utf8");
const exists = (p) => fs.existsSync(path.join(repo, p));

const TEXT_EXT = new Set([".md", ".txt", ".csv", ".json", ".yaml", ".yml", ".sql", ".js", ".html"]);

const GROUPS = {
  coordinator: ["orchestrator", "agent-builder"],
  adobe: [
    "adobe-solution-architect", "aep-data-architect", "data-collection-engineer", "rtcdp-consultant",
    "ajo-journey-architect", "cja-analytics-consultant", "target-personalization-consultant",
    "aem-architect", "ai-agentic-strategist", "implementation-qa-engineer", "engagement-manager",
  ],
};
const groupOf = (id) =>
  GROUPS.coordinator.includes(id) ? "Coordinators" : GROUPS.adobe.includes(id) ? "Adobe experts" : "Business experts";

function parseAgent(file) {
  const raw = read(file);
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`Bad frontmatter in ${file}`);
  return { fm: YAML.parse(m[1]), body: m[2].trim() };
}

function personaField(body, label) {
  const m = body.match(new RegExp(`- \\*\\*${label}:\\*\\* (.+)`));
  return m ? m[1].trim() : "";
}

function skillBody(name) {
  const p = `.claude/skills/${name}/SKILL.md`;
  if (!exists(p)) return null;
  return read(p).replace(/^---\n[\s\S]*?\n---\n/, "").trim();
}

function knowledgeFiles(id) {
  const dir = path.join(repo, "knowledge", id);
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const f of fs.readdirSync(dir).sort()) {
    const full = path.join(dir, f);
    if (!fs.statSync(full).isFile()) continue;
    const rel = `knowledge/${id}/${f}`;
    if (TEXT_EXT.has(path.extname(f).toLowerCase())) out.push({ path: rel, text: fs.readFileSync(full, "utf8") });
    else out.push({ path: rel, text: `(${path.extname(f)} file: not readable in the web app. Ask the user to add a .md or .txt version.)` });
  }
  return out;
}

const WEB_NOTE = `# Where you are running
You are answering inside the firm's web chat app, not inside Claude Code.
- You cannot run tools, open files, browse the web or call other agents here. Every repo file your instructions mention is included below.
- Instructions that say "save to deliverables/..." mean: give the full content in your reply instead.
- You cannot verify Adobe facts live here. If something may have changed since the snapshot date, say so and mark it "(to verify)".
- If another teammate should handle part of the question, name them (first name and role).
- Format replies in Markdown. Keep them focused; use tables where they help.`;

const agentFiles = fs.readdirSync(path.join(repo, ".claude/agents")).filter((f) => f.endsWith(".md")).sort();
const agents = agentFiles.map((f) => {
  const { fm, body } = parseAgent(`.claude/agents/${f}`);
  const id = fm.name;
  const firstName = personaField(body, "Name") || id;
  const description = String(fm.description).replace(/^\([^)]*\)\s*/, "");
  const docs = [...new Set(body.match(/docs\/[\w-]+\.md/g) || [])].filter(exists);
  const skills = (fm.skills || []).map((s) => ({ name: s, text: skillBody(s) })).filter((s) => s.text);
  const knowledge = knowledgeFiles(id);

  const parts = [
    WEB_NOTE,
    "# Your agent definition\n" + body,
    skills.length ? "# Your skills (procedures you follow)\n" + skills.map((s) => `## Skill: ${s.name}\n${s.text}`).join("\n\n") : "",
    knowledge.length
      ? "# Your knowledge folder (highest-priority source; cite file paths)\n" +
        knowledge.map((k) => `<file path="${k.path}">\n${k.text}\n</file>`).join("\n\n")
      : "",
    docs.length
      ? "# Shared research files (cite file paths)\n" + docs.map((d) => `<file path="${d}">\n${read(d)}\n</file>`).join("\n\n")
      : "",
  ].filter(Boolean);

  return {
    id,
    firstName,
    model: fm.model || "sonnet",
    color: fm.color || "blue",
    group: groupOf(id),
    role: description.split(". ")[0].replace(/\.$/, ""),
    description,
    voice: personaField(body, "Voice"),
    style: personaField(body, "Working style"),
    knowledgeFiles: knowledge.map((k) => k.path),
    system: parts.join("\n\n"),
  };
});

const pub = agents.map(({ system, ...rest }) => rest);
fs.writeFileSync(path.join(here, "..", "src", "agents.public.json"), JSON.stringify(pub, null, 2));
const dataDir = path.join(here, "..", "netlify", "functions", "_data");
fs.mkdirSync(dataDir, { recursive: true });
fs.writeFileSync(path.join(dataDir, "agents.json"), JSON.stringify(agents));

const kb = Math.round(agents.reduce((n, a) => n + a.system.length, 0) / 1024);
console.log(`Built ${agents.length} agents (${kb} KB of prompts) from .claude/agents, .claude/skills, knowledge/ and docs/.`);
