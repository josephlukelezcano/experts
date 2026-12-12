# Adobe Experts web app

A React chat app for talking to the 26-agent Adobe consulting team in this repo.

- **Sidebar:** every expert, showing their name, role, personality and model (Opus / Sonnet / Haiku).
- **Chat:** talk to one expert. Each expert answers in character, using its own instructions, skills, `knowledge/` folder and `docs/` research.
- **Ask the whole team:** Morgan (the orchestrator) picks 1–4 experts, they work in parallel, and Morgan merges their work into one answer.

## How it works
| Piece | What it does |
|---|---|
| `scripts/build-agents.mjs` | At build time, reads `.claude/agents/`, `.claude/skills/`, `knowledge/` and `docs/` and turns them into system prompts. When you change an agent or upload a knowledge file, the next deploy picks it up automatically. |
| `netlify/functions/chat.mjs` | Netlify Function at `/api/chat`. It is the only code that calls the Claude API, so **your API key stays on the server and never reaches the browser**. |
| `src/` | The React UI (Vite). |
| `../netlify.toml` | Tells Netlify how to build. No other build settings are needed. |

**Models:** `opus` → `claude-opus-5-5`, `sonnet` → `claude-sonnet-5-5`, `haiku` → `claude-haiku-5-5`, set by each agent's `model:` field. Opus and Sonnet requests turn on Claude's server-side refusal fallback (`fallbacks: "default"`). If the main model declines a request, Claude retries it on a fallback model, and that retry is billed at the fallback model's rates.

**Cost control:**
- Each team question makes at most 6 API calls: 1 plan, up to 4 experts and 1 merge.
- Chat history is capped at the last 20 messages.
- System prompts use prompt caching.
- Set `APP_PASSWORD` so only people you share the password with can spend your credit.

## Deploy on Netlify (step by step)
1. Go to **app.netlify.com** and sign in with GitHub.
2. Click **Add new project → Import an existing project → GitHub**, then pick the **experts** repo.
3. Leave all the build settings as they are. `netlify.toml` handles them.
4. Under **Environment variables**, click **Add variable**:
   - **Key:** `ANTHROPIC_API_KEY`
   - **Value:** your key from **platform.claude.com → API keys**
   - Tick **Contains secret values**.
5. *(Optional)* Add a second variable `APP_PASSWORD` with a password of your choice.
6. Click **Deploy**. Wait about a minute, then open your new `*.netlify.app` address.
7. Ask one question to one expert, then one "Ask the whole team" question.

**Never** paste your API key into chat, into a file, or into GitHub. It belongs only in Netlify's environment variables.

## Run it locally (optional)
```bash
cd web
npm install
npm run build
```
To run the function locally too, use the Netlify CLI (`npx netlify dev`) with `ANTHROPIC_API_KEY` set in your terminal.

## Troubleshooting
| You see | Fix |
|---|---|
| "ANTHROPIC_API_KEY is not set" | Add the variable in Netlify (**Project configuration → Environment variables**), then **Deploys → Trigger deploy**. |
| "The API key is missing or invalid" | Create a new key at platform.claude.com, update the variable, and redeploy. |
| Asked for a password | That's `APP_PASSWORD`. Enter it once and the browser remembers it. |
| Answer stops part-way | The function ran out of time. Ask a shorter question, or ask one expert instead of the whole team. |
| New knowledge file not used | Redeploy. Files are read at build time. |
