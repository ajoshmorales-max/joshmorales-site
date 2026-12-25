// Visit alerts for the /caresource and /acentra pages (ntfy).
// Saves each page view to the VISITS store (Cloudflare KV) and sends a phone notification (ntfy.sh).
// Saved visits are deleted after a year.
// Needs the Cloudflare Pages secret NTFY_TOPIC. Without it, does nothing.
// Open any page once with ?me=1 to mark your own browser; it is skipped after that.

// These paths must also be listed in _routes.json, or this code never runs for them.
const WATCH = ["/caresource", "/acentra", "/portfolio/denial-letter-checker"];
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|linkedin|slack|whatsapp|telegram|discord|headless|lighthouse|curl|wget|python|go-http|monitor|uptime/i;

function device(ua) {
  if (/iPhone/.test(ua)) return "iPhone";
  if (/iPad/.test(ua)) return "iPad";
  if (/Android/.test(ua)) return "Android";
  if (/Windows/.test(ua)) return "Windows PC";
  if (/Macintosh/.test(ua)) return "Mac";
  return "Unknown device";
}

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const res = await next();

  try {
    if (request.method !== "GET") return res;
    if (!WATCH.some(p => url.pathname === p || url.pathname.startsWith(p + "/"))) return res;
    const type = res.headers.get("content-type") || "";
    if (!type.includes("text/html")) return res;

    const cookie = request.headers.get("cookie") || "";
    if (url.searchParams.get("me") === "1") {
      const out = new Response(res.body, res);
      out.headers.append("Set-Cookie", "jm_me=1; Path=/; Max-Age=31536000; SameSite=Lax; Secure");
      return out;
    }
    if (/(^|;\s*)jm_me=1/.test(cookie)) return res;

    const ua = request.headers.get("user-agent") || "";
    const cf = request.cf || {};
    const net = cf.asOrganization || "unknown network";
    const place = [cf.city, cf.region, cf.country].filter(Boolean).join(", ") || "unknown place";
    const time = new Date().toLocaleTimeString("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit" });
    const ref = request.headers.get("referer");
    const likelyBot = BOT.test(ua) || /microsoft|proofpoint|mimecast|barracuda/i.test(net) && !/Mozilla/.test(ua);

    const lines = [
      `${url.pathname} opened at ${time} ET`,
      `Place: ${place}`,
      `Network: ${net}`,
      `Device: ${device(ua)}`,
    ];
    if (ref && !ref.includes(url.host)) lines.push(`Came from: ${ref}`);
    if (likelyBot) lines.push("Likely an automated link check, not a person");

    if (env.VISITS) {
      const rec = { at: new Date().toISOString(), path: url.pathname, city: cf.city || "", region: cf.region || "", country: cf.country || "",
        network: net, device: device(ua), ref: ref && !ref.includes(url.host) ? ref : "", likelyBot, ua: ua.slice(0, 200) };
      context.waitUntil(env.VISITS.put("v:" + rec.at + ":" + Math.random().toString(36).slice(2, 8), JSON.stringify(rec), { expirationTtl: 31536000 }).catch(() => {}));
    }
    if (env.NTFY_TOPIC) context.waitUntil(fetch("https://ntfy.sh/" + env.NTFY_TOPIC, {
      method: "POST",
      body: lines.join("\n"),
      headers: {
        "Title": (likelyBot ? "Link check: " : "Visit: ") + net,
        "Tags": likelyBot ? "robot" : "eyes",
        "Priority": likelyBot ? "2" : "4",
      },
    }).catch(() => {}));
  } catch (e) { /* never break the page */ }
  return res;
}
