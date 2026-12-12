import React, { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import AGENTS from "./agents.public.json";
import { demoPost } from "./demo.js";

const DEMO = import.meta.env.VITE_DEMO === "1";

const TEAM_ID = "__team__";
const GROUP_ORDER = ["Coordinators", "Adobe experts", "Business experts"];
const MODEL_LABEL = { opus: "Opus", sonnet: "Sonnet", haiku: "Haiku" };
const byId = Object.fromEntries(AGENTS.map((a) => [a.id, a]));

const PW_KEY = "adobe-experts-password";
const getPassword = () => {
  try {
    return localStorage.getItem(PW_KEY) || "";
  } catch {
    return "";
  }
};
const setPassword = (v) => {
  try {
    localStorage.setItem(PW_KEY, v);
  } catch {}
};

class NeedPassword extends Error {}

async function post(body) {
  if (DEMO) return demoPost(body);
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "content-type": "application/json", "x-app-password": getPassword() },
    body: JSON.stringify(body),
  });
  if (res.status === 401) throw new NeedPassword();
  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try {
      msg = (await res.json()).error || msg;
    } catch {}
    throw new Error(msg);
  }
  return res;
}

async function streamInto(body, onText) {
  const res = await post(body);
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    text += decoder.decode(value, { stream: true });
    onText(text);
  }
  return text;
}

function Avatar({ agent, team }) {
  const letter = team ? "★" : agent.firstName[0];
  return <span className={`avatar c-${team ? "purple" : agent.color}`}>{letter}</span>;
}

function Md({ text }) {
  return (
    <div className="md">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown>
    </div>
  );
}

function TeamTurn({ turn }) {
  return (
    <div className="team-turn">
      {turn.plan && (
        <div className="plan">
          <strong>Morgan is bringing in:</strong>
          <ul>
            {turn.plan.experts.map((e) => (
              <li key={e.agent}>
                <b>{e.firstName}</b> <span className="muted">({byId[e.agent]?.role})</span>: {e.why}
              </li>
            ))}
          </ul>
        </div>
      )}
      {turn.experts?.map((e) => (
        <details key={e.agent} className="expert-part" open={!turn.final}>
          <summary>
            <Avatar agent={byId[e.agent]} /> {byId[e.agent].firstName}'s input {e.done ? "" : <span className="dots">working</span>}
          </summary>
          <Md text={e.text || "…"} />
        </details>
      ))}
      {turn.final !== undefined && (
        <div className="final">
          <div className="final-label">Combined answer from Morgan</div>
          <Md text={turn.final || "…"} />
        </div>
      )}
      {turn.status && <div className="muted small">{turn.status}</div>}
    </div>
  );
}

export default function App() {
  const [current, setCurrent] = useState(TEAM_ID);
  const [threads, setThreads] = useState({}); // id -> messages
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState("");
  const [askPw, setAskPw] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const endRef = useRef(null);
  const listRef = useRef(null);
  const stick = useRef(true); // follow new text only while the reader is at the bottom

  const isTeam = current === TEAM_ID;
  const agent = isTeam ? byId.orchestrator : byId[current];
  const messages = threads[current] || [];

  useEffect(() => {
    const el = listRef.current;
    if (el && stick.current) el.scrollTop = el.scrollHeight;
  }, [messages]);

  function onScroll() {
    const el = listRef.current;
    if (el) stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
  }

  const groups = useMemo(() => {
    const q = filter.toLowerCase();
    const list = AGENTS.filter((a) =>
      [a.firstName, a.id, a.role, a.description].join(" ").toLowerCase().includes(q)
    );
    return GROUP_ORDER.map((g) => [g, list.filter((a) => a.group === g)]).filter(([, l]) => l.length);
  }, [filter]);

  const update = (id, fn) => setThreads((t) => ({ ...t, [id]: fn(t[id] || []) }));
  const patchLast = (id, patch) =>
    update(id, (msgs) => {
      const copy = msgs.slice();
      const last = copy[copy.length - 1];
      copy[copy.length - 1] = { ...last, ...(typeof patch === "function" ? patch(last) : patch) };
      return copy;
    });

  async function askOne(id, history) {
    update(id, (m) => [...m, { role: "assistant", content: "" }]);
    await streamInto({ mode: "chat", agent: id, messages: history }, (text) => patchLast(id, { content: text }));
  }

  async function askTeam(question) {
    const id = TEAM_ID;
    update(id, (m) => [...m, { role: "assistant", team: { status: "Morgan is choosing the experts…" } }]);
    const setTeam = (fn) => patchLast(id, (last) => ({ team: { ...last.team, ...fn(last.team) } }));

    const planRes = await post({ mode: "plan", question });
    const plan = await planRes.json();
    setTeam(() => ({
      plan,
      status: "Experts are working in parallel…",
      experts: plan.experts.map((e) => ({ agent: e.agent, text: "", done: false })),
    }));

    const answers = await Promise.all(
      plan.experts.map(async (e) => {
        const text = await streamInto({ mode: "expert", agent: e.agent, question, task: e.task }, (t) =>
          setTeam((team) => ({ experts: team.experts.map((x) => (x.agent === e.agent ? { ...x, text: t } : x)) }))
        );
        setTeam((team) => ({ experts: team.experts.map((x) => (x.agent === e.agent ? { ...x, done: true } : x)) }));
        return { agent: e.agent, text };
      })
    );

    setTeam(() => ({ final: "", status: "Morgan is combining the answers…" }));
    await streamInto({ mode: "merge", question, answers }, (t) => setTeam(() => ({ final: t })));
    setTeam(() => ({ status: "" }));
  }

  async function send(e) {
    e?.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    setInput("");
    setBusy(true);
    stick.current = true;
    const id = current;
    const prior = (threads[id] || []).filter((m) => !m.team && !m.error);
    update(id, (m) => [...m, { role: "user", content: text }]);
    try {
      if (id === TEAM_ID) await askTeam(text);
      else await askOne(id, [...prior, { role: "user", content: text }].map(({ role, content }) => ({ role, content })));
    } catch (err) {
      if (err instanceof NeedPassword) {
        setAskPw(true);
        update(id, (m) => [...m.filter((x) => !(x.role === "assistant" && !x.content && !x.team?.plan)), { role: "assistant", error: true, content: "This app is password protected. Enter the password, then send your message again." }]);
        setInput(text);
      } else {
        update(id, (m) => [...m, { role: "assistant", error: true, content: `**Error:** ${err.message}` }]);
      }
    } finally {
      setBusy(false);
    }
  }

  function choose(id) {
    stick.current = true;
    setCurrent(id);
    setMenuOpen(false);
  }

  const examples = isTeam
    ? [
        "Should we offer a fixed-fee Adobe Analytics to CJA migration package? Give me a price range.",
        "What are the three biggest things to do in the next 90 days to launch this firm?",
      ]
    : agent.id === "legal-contracts-advisor"
    ? ["Using the sample MSA in your knowledge folder, what are the top three things to negotiate?"]
    : [`What can you help me with, ${agent.firstName}?`];

  return (
    <div className="app">
      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-title">Adobe Experts</div>
          <div className="muted small">{AGENTS.length} AI consultants</div>
          {DEMO && <div className="demo-flag">Demo mode: sample answers</div>}
        </div>
        <button className={`team-btn ${isTeam ? "active" : ""}`} onClick={() => choose(TEAM_ID)}>
          <Avatar team /> <span><b>Ask the whole team</b><br /><span className="small">Morgan routes it to the right experts</span></span>
        </button>
        <input className="search" placeholder="Search experts…" value={filter} onChange={(e) => setFilter(e.target.value)} />
        <div className="agent-list">
          {groups.map(([g, list]) => (
            <div key={g}>
              <div className="group-label">{g}</div>
              {list.map((a) => (
                <button key={a.id} className={`agent ${current === a.id ? "active" : ""}`} onClick={() => choose(a.id)} title={a.voice}>
                  <Avatar agent={a} />
                  <span className="agent-text">
                    <span className="agent-name">
                      {a.firstName} <span className={`badge m-${a.model}`}>{MODEL_LABEL[a.model]}</span>
                    </span>
                    <span className="agent-role">{a.role}</span>
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </aside>

      <main className="chat">
        <header className="chat-head">
          <button className="menu" onClick={() => setMenuOpen((o) => !o)} aria-label="Show experts">☰</button>
          <Avatar agent={agent} team={isTeam} />
          <div className="head-text">
            <div className="head-name">
              {isTeam ? "The whole team" : `${agent.firstName}, ${agent.role}`}{" "}
              <span className={`badge m-${agent.model}`}>{MODEL_LABEL[agent.model]}</span>
            </div>
            <div className="muted small">
              {isTeam ? "Morgan (orchestrator) picks the experts, runs them in parallel and merges one answer." : `${agent.voice} ${agent.style}`}
            </div>
          </div>
        </header>

        <div className="messages" ref={listRef} onScroll={onScroll}>
          {messages.length === 0 && (
            <div className="empty">
              <p>{isTeam ? "Ask anything about Adobe projects or running the firm." : agent.description}</p>
              {!isTeam && agent.knowledgeFiles.length > 1 && (
                <p className="small muted">Knowledge folder: {agent.knowledgeFiles.join(", ")}</p>
              )}
              <div className="examples">
                {examples.map((ex) => (
                  <button key={ex} onClick={() => setInput(ex)}>{ex}</button>
                ))}
              </div>
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`msg ${m.role} ${m.error ? "error" : ""}`}>
              {m.role === "assistant" && !m.team && <Avatar agent={agent} team={isTeam} />}
              <div className="bubble">{m.team ? <TeamTurn turn={m.team} /> : m.role === "user" ? m.content : <Md text={m.content || "…"} />}</div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        {askPw && (
          <form
            className="pw"
            onSubmit={(e) => {
              e.preventDefault();
              setPassword(e.target.pw.value);
              setAskPw(false);
            }}
          >
            <input name="pw" type="password" placeholder="App password" autoFocus />
            <button>Save</button>
          </form>
        )}

        <form className="composer" onSubmit={send}>
          <textarea
            value={input}
            placeholder={isTeam ? "Ask the whole team…" : `Message ${agent.firstName}…`}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) send(e);
            }}
            rows={2}
          />
          <button disabled={busy || !input.trim()}>{busy ? "…" : "Send"}</button>
        </form>
        <div className="foot muted small">AI answers can be wrong. Legal, privacy, tax and insurance answers are general guidance, not professional advice.</div>
      </main>
    </div>
  );
}
