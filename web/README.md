# Adobe Experts web app

A React chat app for talking to the 26-agent Adobe consulting team in this repo. Hosted on **Cloudflare Workers** (Cloudflare Pages and Netlify also work).

- **Sidebar:** every expert, showing their name, role, personality and model (Opus / Sonnet / Haiku).
- **Chat:** talk to one expert. Each expert answers in character, using its own instructions, skills, `knowledge/` folder and `docs/` research.
- **Ask the whole team:** Morgan (the orchestrator) picks 1–4 experts, they work in parallel, and Morgan merges their work into one answer.

## How it works
| Piece | What it does |
|---|---|
| `scripts/build-agents.mjs` | At build time, reads `.claude/agents/`, `.claude/skills/`, `knowledge/` and `docs/` and turns them into system prompts. When you change an agent or upload a knowledge file, the next deploy picks it up automatically. |
| `server/handler.mjs` | The only code that calls the Claude API, served at `/api/chat`. **Your API key stays on the server and never reaches the browser.** |
| `server/worker.mjs` + `wrangler.jsonc` | Cloudflare Worker (main host): `/api/chat` goes to the handler, everything else is the built site. |
| `functions/api/chat.js` | Cloudflare *Pages* Function wrapper (if you use Pages instead of Workers). |
| `netlify/functions/chat.mjs` + `../netlify.toml` | Netlify wrapper and build config (backup host). |
| `src/` | The React UI (Vite). `src/demo.js` is a demo mode with sample answers, used only for previews. |

**Models:** `opus` → `claude-opus-5-5`, `sonnet` → `claude-sonnet-5-5`, `haiku` → `claude-haiku-5-5`, set by each agent's `model:` field. Opus and Sonnet requests turn on Claude's server-side refusal fallback (`fallbacks: "default"`). If the main model declines a request, Claude retries it on a fallback model, and that retry is billed at the fallback model's rates.

**Cost control:**
- Each team question makes at most 6 API calls: 1 plan, up to 4 experts and 1 merge.
- Chat history is capped at the last 20 messages.
- System prompts use prompt caching.
- Set `APP_PASSWORD` so only people you share the password with can spend your credit.

## Deploy on Cloudflare Workers (step by step)
1. In **dash.cloudflare.com → Workers & Pages**, create or open the Worker named **experts** that's connected to the GitHub repo.
2. Open **Settings → Build** and set:
   | Field | Value |
   |---|---|
   | Root directory (path) | `web` |
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` |
   | Branch | `main` |
3. Open **Settings → Variables and Secrets → Add**:
   - Type **Secret**, name `ANTHROPIC_API_KEY`, value = your key from **platform.claude.com → API keys**.
   - *(Optional)* Type **Secret**, name `APP_PASSWORD`, value = a password of your choice.
4. Open **Deployments** and redeploy, or push any commit. In the build log, check for `vite build` and `Read 4 files from the assets directory .../web/dist`.
5. Open your `*.workers.dev` address. Ask one expert a question, then ask the whole team one.

**Never** paste your API key into chat, into a file, or into GitHub. It belongs only in your host's secrets.

### Cloudflare Pages instead
Pages also works: root directory `web`, build command `npm run build`, output directory `dist`, with the same variables. It uses `functions/api/chat.js`.

### Deploy on Netlify instead (backup)
Import the repo at app.netlify.com. `netlify.toml` sets the build settings. Add the same `ANTHROPIC_API_KEY` (and optional `APP_PASSWORD`) variables, then deploy.

## Run it locally (optional)
```bash
cd web
npm install
npm run build
```
`npm run preview` shows the page only; chat needs the server function. To run both locally with Cloudflare's runtime, put your key in `web/.dev.vars` (already git-ignored, never commit it) as `ANTHROPIC_API_KEY=...`, then:
```bash
npx wrangler dev
```

## Troubleshooting
| You see | Fix |
|---|---|
| "ANTHROPIC_API_KEY is not set" | Cloudflare: **Settings → Variables and Secrets**, add it as a Secret, then redeploy. |
| Blank page, or the build log shows no `vite build` | Root directory isn't `web` or the build command is missing. See step 2. |
| "The API key is missing or invalid" | Create a new key at platform.claude.com, update the variable, and redeploy. |
| Asked for a password | That's `APP_PASSWORD`. Enter it once and the browser remembers it. |
| Answer stops part-way | The function hit a time or CPU limit. Ask a shorter question, or ask one expert instead of the whole team. |
| New knowledge file not used | Redeploy. Files are read at build time. |
