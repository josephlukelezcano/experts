// Cloudflare Pages Function at /api/chat. Secrets come from the project's environment variables.
import { handle } from "../../server/handler.mjs";

export const onRequestPost = ({ request, env }) => handle(request, env);
export const onRequest = () =>
  new Response(JSON.stringify({ error: "Use POST." }), { status: 405, headers: { "content-type": "application/json" } });
