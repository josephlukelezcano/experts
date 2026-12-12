// Netlify Function at /api/chat (optional host; Cloudflare Pages is the main one).
import { handle } from "../../server/handler.mjs";

export default (req) => handle(req, process.env);
export const config = { path: "/api/chat" };
