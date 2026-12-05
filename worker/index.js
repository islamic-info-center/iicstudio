// IIC Studio on Cloudflare: the site is the files in site/ as they are; this Worker only answers the
// WhatsApp webhook, at the same address Netlify used, so Meta's settings do not change.
const VERIFY_TOKEN = "icstudio-38a55f0d590a6047b41b76eb";
const HOOKS = new Set(["/.netlify/functions/wa-webhook", "/api/wa-webhook"]);

function webhook(request) {
  const url = new URL(request.url);
  if (request.method === "GET") {
    const ok = url.searchParams.get("hub.mode") === "subscribe" && url.searchParams.get("hub.verify_token") === VERIFY_TOKEN;
    return ok ? new Response(url.searchParams.get("hub.challenge") || "", { status: 200 }) : new Response("Forbidden", { status: 403 });
  }
  return new Response("ok", { status: 200 });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (HOOKS.has(pathname)) return webhook(request);
    return env.ASSETS.fetch(request);
  },
};
