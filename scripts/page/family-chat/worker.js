// Family tree chat for everyone with the link (from the first tree built this way, 1 Dec 2026).
// The tree page's built-in "Ask about the family" (Claude's sample capability) only works for viewers in the page
// owner's organisation, so this Cloudflare worker runs the same chat for anyone, on the owner's own Claude API key, with a daily cap.
// Everything sits behind /t/<TOKEN>/; the tree data in public/data is only read by this code, never served.
// Data comes from build.mjs (the live page's own code). Tools match the page's ASK_TOOLS.

const API = "https://api.anthropic.com/v1/messages";
const MAX_ROUNDS = 6;
const PRICE = { in: 0.10, cw: 0.125, cr: 0.01, out: 0.50 }; // $ per million tokens, Claude Haiku 5.5, prompts up to 100K

const TOOLS = [
  { name: "relationship", description: "Works out exactly how two people in the tree are related from the parent links, with half and full relations right. Returns a sentence saying what b is to a, and the chain of people between them. Pass ids or names; a defaults to the person chatting.",
    input_schema: { type: "object", properties: { a: { type: "string", description: "id or name of the first person (default: the person chatting)" }, b: { type: "string", description: "id or name of the second person" } }, required: ["b"] } },
  { name: "person_details", description: "The full record for one person: dates and places, every fact, the evidence behind them (index references and documents), badges, events they lived through, and the next research step. Pass an id or a name.",
    input_schema: { type: "object", properties: { id: { type: "string", description: "id or name" } }, required: ["id"] } },
  { name: "search_people", description: "Finds people whose name, place, year or facts contain a word or phrase. Returns up to 15 matches with id, name and relationship to the tree owner.",
    input_schema: { type: "object", properties: { query: { type: "string" } }, required: ["query"] } },
  { name: "research_log", description: "Searches the research log: every search, order and email already done for the tree, where it was done, and what it turned up. Pass a person (id or name), some words (a place, record type or surname), or both. Returns how many matched and up to 10 entries, newest first.",
    input_schema: { type: "object", properties: { person: { type: "string", description: "id or name of someone in the tree" }, query: { type: "string", description: "words that must all appear, e.g. 1915 marriage or Grosmont" } } } },
  { name: "send_to_claude", description: "Passes a correction, question or memory from the person chatting to the tree owner's Claude, which checks it against the records and updates the tree. Use only with the person's own words and after they agree.",
    input_schema: { type: "object", properties: { kind: { type: "string", enum: ["correction", "question", "memory"] }, person: { type: "string", description: "id or name of who it's about, if anyone" }, text: { type: "string", description: "what they said, in their words" } }, required: ["kind", "text"] } },
];

// ---------- data (read through the assets binding, kept per isolate) ----------
const CACHE = new Map();
async function data(env, file, kind = "json") {
  if (CACHE.has(file)) return CACHE.get(file);
  const r = await env.ASSETS.fetch(new Request("https://assets.local/data/" + file));
  if (!r.ok) { if (r.status === 404) return null; throw new Error("data " + file + " " + r.status); }
  const v = kind === "text" ? await r.text() : await r.json();
  if (CACHE.size > 60) CACHE.clear();
  CACHE.set(file, v);
  return v;
}
async function people(env) {
  const key = "people:by";
  if (CACHE.has(key)) return CACHE.get(key);
  const rows = await data(env, "people.json");
  const by = {};
  for (const [id, name, knownAs, short, blood, relation] of rows) by[id] = { id, name, knownAs, short, blood: !!blood, relation };
  const v = { rows, by }; CACHE.set(key, v); return v;
}
function findId(P, s, me) {
  s = String(s || "").trim(); if (P.by[s]) return s;
  const q = s.toLowerCase(); if (!q) return null;
  if (/^(me|you|myself)$/.test(q)) return me;
  const all = Object.values(P.by);
  const exact = all.find(p => p.name.toLowerCase() === q || p.knownAs.toLowerCase() === q || p.short.toLowerCase() === q);
  if (exact) return exact.id;
  const part = all.filter(p => [p.name, p.knownAs, p.short].join(" ").toLowerCase().includes(q));
  return part.length ? part.sort((x, y) => (x.blood === y.blood ? 0 : x.blood ? -1 : 1))[0].id : null;
}

// ---------- tools ----------
async function runTool(env, name, input, ctx) {
  const P = await people(env), nm = id => P.by[id].name;
  if (name === "relationship") {
    const a = findId(P, input.a || ctx.as, ctx.as), b = findId(P, input.b, ctx.as);
    if (!a || !b) throw new Error("Couldn't find that person in the tree. Use an id from the TREE list.");
    if (a === b) return { statement: `${nm(a)} is the same person.` };
    const v = ((await data(env, `r/${a}.json`)) || {})[b];
    if (!v) return { statement: `No family link between ${nm(a)} and ${nm(b)} is in the tree yet.` };
    return { statement: `${nm(b)} is ${a === env.OWNER_ID ? env.OWNER_NAME + "'s" : nm(a) + "'s"} ${v[0]}.`, chain: (v[1] || []).map(id => `${P.by[id] ? nm(id) : id} (${id})`) };
  }
  if (name === "person_details") {
    const id = findId(P, input.id, ctx.as); if (!id) throw new Error("No one by that name or id in the tree.");
    return await data(env, `p/${id}.json`);
  }
  if (name === "search_people") {
    const q = String(input.query || "").toLowerCase().trim(); if (!q) return [];
    const S = await data(env, "search.json");
    return S.filter(([, hay]) => hay.includes(q)).slice(0, 15).map(([id]) => ({ id, name: nm(id), relation: P.by[id].relation }));
  }
  if (name === "research_log") {
    const id = input.person ? findId(P, String(input.person), ctx.as) : null;
    if (input.person && !id) throw new Error("No one by that name or id in the tree.");
    const words = String(input.query || "").toLowerCase().split(/\s+/).filter(Boolean);
    const cut = (s, n) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 3) + "..." : s; };
    const R = await data(env, "research.json");
    const hits = R.filter(e => (!id || e.ids.includes(id)) && words.every(w => [e.what, e.where, e.how, e.result].join(" ").toLowerCase().includes(w)));
    return { matches: hits.length, entries: hits.slice(0, 10).map(e => ({ date: e.date, what: e.what, where: e.where, outcome: e.outcome, result: cut(e.result, 700), people: e.people, links: e.links })) };
  }
  if (name === "send_to_claude") {
    const text = String(input.text || "").slice(0, 2000).trim(); if (!text) throw new Error("Nothing to send.");
    const kind = ["correction", "question", "memory"].includes(input.kind) ? input.kind : "correction";
    const person = findId(P, input.person || "", ctx.as) || "family";
    const at = new Date().toISOString();
    await env.FAMCHAT.put(`inbox:${at}:${crypto.randomUUID().slice(0, 6)}`, JSON.stringify({ kind, person, personName: P.by[person] ? nm(person) : "", text, at, asking: ctx.as, question: ctx.q.slice(0, 500) }));
    return { saved: true };
  }
  throw new Error("Unknown tool " + name);
}

// ---------- Claude, streamed ----------
async function* sse(body) {
  const reader = body.pipeThrough(new TextDecoderStream()).getReader();
  let buf = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += value;
    let i;
    while ((i = buf.indexOf("\n\n")) >= 0) {
      const chunk = buf.slice(0, i); buf = buf.slice(i + 2);
      const line = chunk.split("\n").find(l => l.startsWith("data:"));
      if (line) { try { yield JSON.parse(line.slice(5)); } catch (_) {} }
    }
  }
}

const ukDate = () => new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London" });

async function answer(env, ctx, send) {
  const P = await people(env);
  const context = await data(env, "context.txt", "text");
  let who = `Today's date is ${ukDate()}. This chat runs on a page outside the tree, for anyone in the family with the link.`;
  if (ctx.as !== env.OWNER_ID) who += ` The person chatting has picked ${P.by[ctx.as].name} (${ctx.as}) as "Line to" on the tree, so "me", "I" and "my" mean ${P.by[ctx.as].name}. For how someone is related to them, call relationship with a="${ctx.as}". The relationship labels in the TREE list stay relative to ${env.OWNER_NAME}.`;
  const system = [{ type: "text", text: context, cache_control: { type: "ephemeral" } }, { type: "text", text: who }];
  const messages = [...ctx.history, { role: "user", content: ctx.q }];
  const use = { in: 0, cw: 0, cr: 0, out: 0 };
  let finalText = "";

  for (let round = 0; round < MAX_ROUNDS; round++) {
    const r = await fetch(env.API_URL || API, {
      method: "POST",
      headers: { "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: env.MODEL, max_tokens: 1500, stream: true, thinking: { type: "disabled" }, system, tools: TOOLS, messages }),
    });
    if (!r.ok) {
      const t = (await r.text()).slice(0, 400);
      console.error("anthropic", r.status, t);
      const err = new Error(r.status === 401 || r.status === 403 ? "off" : r.status === 429 || r.status === 529 || r.status >= 500 ? "busy" : "failed");
      throw err;
    }
    if (round) send({ r: round });
    const blocks = []; let stop = null, text = "";
    for await (const ev of sse(r.body)) {
      if (ev.type === "message_start") {
        const u = ev.message.usage || {};
        use.in += u.input_tokens || 0; use.cw += u.cache_creation_input_tokens || 0; use.cr += u.cache_read_input_tokens || 0;
      } else if (ev.type === "content_block_start") {
        const b = ev.content_block;
        blocks[ev.index] = b.type === "tool_use" ? { type: "tool_use", id: b.id, name: b.name, _json: "" } : b.type === "text" ? { type: "text", text: "" } : null;
      } else if (ev.type === "content_block_delta") {
        const b = blocks[ev.index]; if (!b) continue;
        if (ev.delta.type === "text_delta") { b.text += ev.delta.text; text += ev.delta.text; send({ t: ev.delta.text }); }
        else if (ev.delta.type === "input_json_delta") b._json += ev.delta.partial_json;
      } else if (ev.type === "message_delta") {
        stop = ev.delta.stop_reason || stop;
        if (ev.usage && ev.usage.output_tokens) use.out += ev.usage.output_tokens;
      } else if (ev.type === "error") {
        console.error("stream error", JSON.stringify(ev.error));
        throw new Error(/overloaded|rate/i.test(JSON.stringify(ev.error)) ? "busy" : "failed");
      }
    }
    finalText = text;
    if (stop === "refusal") throw new Error("refused");
    const calls = blocks.filter(b => b && b.type === "tool_use");
    if (stop !== "tool_use" || !calls.length) break;
    const content = blocks.filter(b => b && (b.type === "tool_use" || b.text)).map(b => b.type === "tool_use" ? { type: "tool_use", id: b.id, name: b.name, input: b._input = (() => { try { return JSON.parse(b._json || "{}"); } catch (_) { return null; } })() } : { type: "text", text: b.text });
    messages.push({ role: "assistant", content });
    send({ s: "Looking through the tree…" });
    const results = [];
    for (const c of calls) {
      let out, isErr = false;
      if (!c._input || typeof c._input !== "object") { out = "The tool input wasn't valid JSON. Try the call again."; isErr = true; }
      else { try { out = JSON.stringify(await runTool(env, c.name, c._input, ctx)); } catch (e) { out = String(e.message || e); isErr = true; } }
      results.push({ type: "tool_result", tool_use_id: c.id, content: out.slice(0, 60000), ...(isErr ? { is_error: true } : {}) });
    }
    messages.push({ role: "user", content: results });
    if (round === MAX_ROUNDS - 1) finalText = finalText || "That needed too many look-ups. Try asking about one person.";
  }
  return { text: finalText.trim(), use };
}

// ---------- caps ----------
const day = () => new Date().toLocaleDateString("en-CA", { timeZone: "Europe/London" });
async function visitorKey(request, env) {
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip + "|" + env.TOKEN));
  return `v:${day()}:` + [...new Uint8Array(h)].slice(0, 8).map(b => b.toString(16).padStart(2, "0")).join("");
}

// ---------- requests ----------
const HEADERS = { "x-robots-tag": "noindex, nofollow", "referrer-policy": "no-referrer", "x-content-type-options": "nosniff" };
const text = (s, status = 200, h = {}) => new Response(s, { status, headers: { "content-type": "text/plain; charset=utf-8", ...HEADERS, ...h } });
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...HEADERS } });
const SAY = {
  off: "The family chat isn't switched on yet. Try again soon.",
  busy: "Claude is busy just now. Try again in a minute.",
  refused: "Claude didn't answer that one. Try asking it another way.",
  failed: "Claude couldn't answer just now. Try again.",
  day: "The family chat has answered all it can for today. It'll be back tomorrow.",
  mine: "That's a lot of questions for one day. The chat will be back for you tomorrow.",
};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/robots.txt") return text("User-agent: *\nDisallow: /\n");
    const base = `/t/${env.TOKEN}`;
    if (!url.pathname.startsWith(base)) return text("Not found", 404);
    const rest = url.pathname.slice(base.length);
    if (rest === "") return Response.redirect(url.origin + base + "/" + url.search, 302);

    if (rest === "/" && request.method === "GET") {
      const r = await env.ASSETS.fetch(new Request("https://assets.local/chat.html"));
      return new Response(r.body, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache", ...HEADERS,
        "content-security-policy": "default-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'" } });
    }

    if (rest === "/api/meta" && request.method === "GET") {
      const P = await people(env), meta = await data(env, "meta.json");
      const as = P.by[url.searchParams.get("as")] ? url.searchParams.get("as") : env.OWNER_ID;
      return json({ ...meta, tree: env.TREE_URL, owner: env.OWNER_ID, as, asName: P.by[as].short || P.by[as].name, on: !!env.ANTHROPIC_API_KEY });
    }

    if (rest === "/api/ask" && request.method === "POST") {
      const origin = request.headers.get("origin");
      if (origin && origin !== url.origin) return text("Forbidden", 403);
      let body;
      try { const raw = await request.text(); if (raw.length > 80000) throw 0; body = JSON.parse(raw); } catch (_) { return text("Bad request", 400); }
      const P = await people(env);
      const q = String(body.q || "").trim().slice(0, 1500);
      if (!q) return text("Bad request", 400);
      const as = P.by[body.as] ? body.as : env.OWNER_ID;
      // earlier turns: plain text only, alternating, starting with a question and ending with an answer
      let history = (Array.isArray(body.history) ? body.history : []).filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
        .map(m => ({ role: m.role, content: m.content.slice(0, 6000) })).slice(-10);
      while (history.length && history[0].role !== "user") history.shift();
      history = history.filter((m, i) => i === 0 || m.role !== history[i - 1].role);
      if (history.length && history[history.length - 1].role !== "assistant") history.pop();

      const enc = new TextEncoder();
      const { readable, writable } = new TransformStream();
      const w = writable.getWriter();
      const send = o => w.write(enc.encode("data: " + JSON.stringify(o) + "\n\n")).catch(() => {});
      const run = (async () => {
        try {
          if (!env.ANTHROPIC_API_KEY) { send({ e: SAY.off }); return; }
          const vk = await visitorKey(request, env);
          const [tot, mine] = await Promise.all([env.FAMCHAT.get(`n:${day()}`, "json"), env.FAMCHAT.get(vk)]);
          if (tot && tot.n >= Number(env.DAILY_CAP || 150)) { send({ e: SAY.day }); return; }
          if (Number(mine || 0) >= Number(env.PER_VISITOR || 30)) { send({ e: SAY.mine }); return; }
          const res = await answer(env, { q, history, as }, send);
          const t = tot || { n: 0, in: 0, cw: 0, cr: 0, out: 0, usd: 0 };
          t.n++; for (const k of ["in", "cw", "cr", "out"]) t[k] += res.use[k];
          t.usd = Math.round((t.in * PRICE.in + t.cw * PRICE.cw + t.cr * PRICE.cr + t.out * PRICE.out) / 1e6 * 10000) / 10000;
          await Promise.all([
            env.FAMCHAT.put(`n:${day()}`, JSON.stringify(t), { expirationTtl: 60 * 60 * 24 * 120 }),
            env.FAMCHAT.put(vk, String(Number(mine || 0) + 1), { expirationTtl: 60 * 60 * 48 }),
          ]);
          send({ done: 1, text: res.text });
        } catch (e) {
          console.error("ask failed", String(e && e.stack || e));
          send({ e: SAY[e && e.message] || SAY.failed });
        } finally { w.close().catch(() => {}); }
      })();
      ctx.waitUntil(run);
      return new Response(readable, { headers: { "content-type": "text/event-stream; charset=utf-8", "cache-control": "no-store", ...HEADERS } });
    }
    return text("Not found", 404);
  },
};
