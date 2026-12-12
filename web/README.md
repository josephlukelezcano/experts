# Adobe Experts web app

A React chat app for talking to the 26-agent Adobe consulting team in this repo. Hosted on **Cloudflare Pages** (Netlify also works).

- **Sidebar:** every expert, showing their name, role, personality and model (Opus / Sonnet / Haiku).
- **Chat:** talk to one expert. Each expert answers in character, using its own instructions, skills, `knowledge/` folder and `docs/` research.
- **Ask the whole team:** Morgan (the orchestrator) picks 1–4 experts, they work in parallel, and Morgan merges their work into one answer.

## How it works
| Piece | What it does |
|---|---|
| `scripts/build-agents.mjs` | At build time, reads `.claude/agents/`, `.claude/skills/`, `knowledge/` and `docs/` and turns them into system prompts. When you change an agent or upload a knowledge file, the next deploy picks it up automatically. |
| `server/handler.mjs` | The only code that calls the Claude API, served at `/api/chat`. **Your API key stays on the server and never reaches the browser.** |
| `functions/api/chat.js` | Cloudflare Pages Function wrapper (main host). |
| `netlify/functions/chat.mjs` + `../netlify.toml` | Netlify wrapper and build config (backup host). |
| `src/` | The React UI (Vite). `src/demo.js` is a demo mode with sample answers, used only for previews. |

**Models:** `opus` → `claude-opus-5-5`, `sonnet` → `claude-sonnet-5-5`, `haiku` → `claude-haiku-5-5`, set by each agent's `model:` field. Opus and Sonnet requests turn on Claude's server-side refusal fallback (`fallbacks: "default"`). If the main model declines a request, Claude retries it on a fallback model, and that retry is billed at the fallback model's rates.

**Cost control:**
- Each team question makes at most 6 API calls: 1 plan, up to 4 experts and 1 merge.
- Chat history is capped at the last 20 messages.
- System prompts use prompt caching.
- Set `APP_PASSWORD` so only people you share the password with can spend your credit.

## Deploy on Cloudflare Pages (step by step)
1. Go to **dash.cloudflare.com** and sign in (a free account is fine).
2. Open **Workers & Pages → Create → Pages → Connect to Git**. Connect GitHub and pick the **experts** repo.
3. Fill in the build settings exactly:
   | Field | Value |
   |---|---|
   | Production branch | `main` |
   | Framework preset | `None` |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Root directory (advanced) | `web` |
4. Under **Environment variables (advanced)**, add:
   - `ANTHROPIC_API_KEY` = your key from **platform.claude.com → API keys**. Click **Encrypt** so it's stored as a secret.
   - *(Optional)* `APP_PASSWORD` = a password of your choice.
5. Click **Save and Deploy**. Wait 1–2 minutes, then open your `*.pages.dev` address.
6. Ask one expert a question, then ask the whole team one.

If you add or change a variable after the first deploy, go to **Deployments → ⋯ → Retry deployment** so it takes effect.

**Never** paste your API key into chat, into a file, or into GitHub. It belongs only in your host's environment variables.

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
npx wrangler pages dev dist
```

## Troubleshooting
| You see | Fix |
|---|---|
| "ANTHROPIC_API_KEY is not set" | Cloudflare: **Settings → Variables and Secrets**, add it, then **Deployments → Retry deployment**. |
| "The API key is missing or invalid" | Create a new key at platform.claude.com, update the variable, and redeploy. |
| Asked for a password | That's `APP_PASSWORD`. Enter it once and the browser remembers it. |
| Answer stops part-way | The function hit a time or CPU limit. Ask a shorter question, or ask one expert instead of the whole team. |
| New knowledge file not used | Redeploy. Files are read at build time. |
