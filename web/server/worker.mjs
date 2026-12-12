// Cloudflare Worker entry: /api/chat goes to the Claude handler; everything else is the built site (dist/).
import { handle } from "./handler.mjs";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/chat") {
      if (request.method !== "POST") {
        return new Response(JSON.stringify({ error: "Use POST." }), { status: 405, headers: { "content-type": "application/json" } });
      }
      return handle(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
