var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// nd-menu-api.d1.js
var CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Max-Age": "86400"
};
var json = /* @__PURE__ */ __name((o, s = 200, extra = {}) => new Response(JSON.stringify(o), {
  status: s,
  headers: { ...CORS, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...extra }
}), "json");
async function authOwnerPanel(env, key) {
  if (!key)
    return false;
  const saved = await S(env).get("owner:key");
  return !!saved && saved === key;
}
__name(authOwnerPanel, "authOwnerPanel");
async function authKey(env, slug, key) {
  if (!slug || !key)
    return false;
  const saved = await S(env).get("key:" + slug);
  return !!saved && saved === key;
}
__name(authKey, "authKey");
var LIC_DAY = 864e5;
async function getLic(env, slug) {
  const raw = await S(env).get("lic:" + slug);
  if (!raw)
    return null;
  try {
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}
__name(getLic, "getLic");
function licState(lic) {
  if (!lic || !lic.end)
    return { state: "active", daysLeft: null, until: null, plan: lic ? lic.plan : null };
  const end = Number(lic.end);
  const daysLeft = Math.ceil((end - Date.now()) / LIC_DAY);
  const expired = lic.status === "off" || Date.now() > end;
  return { state: expired ? "expired" : "active", plan: lic.plan || "monthly", start: lic.start || null, until: end, daysLeft, off: lic.status === "off" };
}
__name(licState, "licState");
var GRACE_DAYS = 3;
async function noteLic(env, slug, ph) {
  try {
    const warn = typeof ph.daysLeft === "number" && ph.daysLeft <= 7 || ph.phase === "grace" || ph.phase === "locked";
    if (!warn)
      return;
    const day = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    const k = "licnote:" + slug + ":" + day;
    const cur = await S(env).get(k);
    if (cur)
      return;
    await S(env).put(k, JSON.stringify({ slug, phase: ph.phase, daysLeft: ph.daysLeft, graceLeftDays: ph.graceLeftDays || 0, at: Date.now() }), { expirationTtl: 60 * 60 * 24 * 45 });
  } catch (e) {
  }
}
__name(noteLic, "noteLic");
async function licPhase(env, slug) {
  const lic = await getLic(env, slug);
  if (!lic)
    return { phase: "active" };
  const st = licState(lic);
  if (st.state !== "expired")
    return { phase: "active", ...st };
  const graceEnd = Number(lic.end) + GRACE_DAYS * LIC_DAY;
  const now = Date.now();
  if (lic.status !== "off" && now <= graceEnd) {
    return { phase: "grace", graceLeftDays: Math.max(0, Math.ceil((graceEnd - now) / LIC_DAY)), graceUntil: graceEnd, ...st };
  }
  return { phase: "locked", ...st };
}
__name(licPhase, "licPhase");
var enc = new TextEncoder();
var b64 = /* @__PURE__ */ __name((b) => btoa(String.fromCharCode(...new Uint8Array(b))), "b64");
var unb64 = /* @__PURE__ */ __name((s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)), "unb64");
async function pbkdf2(pw, saltB64, iters) {
  const k = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: unb64(saltB64), iterations: iters, hash: "SHA-256" }, k, 256);
  return b64(bits);
}
__name(pbkdf2, "pbkdf2");
async function getPw(env, slug) {
  const raw = await S(env).get("pw:" + slug);
  if (!raw)
    return null;
  try {
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}
__name(getPw, "getPw");
async function setPw(env, slug, pw) {
  const salt = b64(crypto.getRandomValues(new Uint8Array(16)));
  const iters = 1e5;
  const hash = await pbkdf2(pw, salt, iters);
  const at = Date.now();
  await S(env).put("pw:" + slug, JSON.stringify({ salt, iters, hash, at }));
  return at;
}
__name(setPw, "setPw");
function pwCheck(pw) {
  if (typeof pw !== "string" || pw.length < 6)
    return "\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u0644\u0627\u0632\u0645 \u0666 \u062D\u0631\u0648\u0641 \u0623\u0648 \u0623\u0631\u0642\u0627\u0645 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644";
  if (pw.length > 100)
    return "\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u0637\u0648\u064A\u0644\u0629 \u0623\u0648\u064A";
  return "";
}
__name(pwCheck, "pwCheck");
async function newSession(env, slug, role) {
  const t = b64(crypto.getRandomValues(new Uint8Array(32))).replace(/[^A-Za-z0-9]/g, "");
  const pw = await getPw(env, slug);
  await S(env).put("sess:" + t, JSON.stringify({ slug, role: role || "owner", exp: Date.now() + 30 * 864e5, at: pw ? pw.at : 0 }), { expirationTtl: 30 * 86400 });
  return t;
}
__name(newSession, "newSession");
var OPS_EMPTY = { areas: [], tables: [], staff: [], stock: [], recipes: {}, shifts: [], settings: {} };
async function getOps(env, slug) {
  const raw = await S(env).get("ops:" + slug);
  if (!raw)
    return JSON.parse(JSON.stringify(OPS_EMPTY));
  try {
    return Object.assign(JSON.parse(JSON.stringify(OPS_EMPTY)), JSON.parse(raw));
  } catch (e) {
    return JSON.parse(JSON.stringify(OPS_EMPTY));
  }
}
__name(getOps, "getOps");
async function setOps(env, slug, ops) {
  await S(env).put("ops:" + slug, JSON.stringify(ops));
  return ops;
}
__name(setOps, "setOps");
var num = /* @__PURE__ */ __name((v) => {
  const n = Number(v);
  return isFinite(n) ? n : 0;
}, "num");
async function getShopIndex(env) {
  try {
    const raw = await S(env).get("shops:index");
    if (raw) {
      const a = JSON.parse(raw);
      if (Array.isArray(a))
        return a;
    }
  } catch (e) {
  }
  return null;
}
__name(getShopIndex, "getShopIndex");
async function setShopIndex(env, arr) {
  try {
    await S(env).put("shops:index", JSON.stringify(arr.slice(0, 500)));
  } catch (e) {
  }
}
__name(setShopIndex, "setShopIndex");
async function addToShopIndex(env, slug) {
  let arr = await getShopIndex(env);
  if (!arr) {
    try {
      arr = (await S(env).list({ prefix: "cfg:", limit: 500 })).keys.map((k) => k.name.slice(4));
    } catch (e) {
      return;
    }
  }
  if (!arr.includes(slug))
    arr.push(slug);
  await setShopIndex(env, arr);
}
__name(addToShopIndex, "addToShopIndex");
async function removeFromShopIndex(env, slug) {
  let arr = await getShopIndex(env);
  if (!arr) {
    try {
      arr = (await S(env).list({ prefix: "cfg:", limit: 500 })).keys.map((k) => k.name.slice(4));
    } catch (e) {
      arr = [];
    }
  }
  await setShopIndex(env, arr.filter((x) => x !== slug));
}
__name(removeFromShopIndex, "removeFromShopIndex");
async function getOrderIndex(env, slug) {
  try {
    const raw = await S(env).get("oidx:" + slug);
    if (raw) {
      const a = JSON.parse(raw);
      if (Array.isArray(a))
        return a;
    }
  } catch (e) {
  }
  return null;
}
__name(getOrderIndex, "getOrderIndex");
async function pushOrderIndex(env, slug, id) {
  try {
    let arr = await getOrderIndex(env, slug);
    if (!arr)
      arr = [];
    arr = arr.filter((x) => x !== id);
    arr.unshift(id);
    await S(env).put("oidx:" + slug, JSON.stringify(arr.slice(0, 300)), { expirationTtl: 60 * 60 * 24 * 90 });
  } catch (e) {
  }
}
__name(pushOrderIndex, "pushOrderIndex");
async function dropOrderIndex(env, slug, id) {
  try {
    let arr = await getOrderIndex(env, slug);
    if (!arr)
      return;
    await S(env).put("oidx:" + slug, JSON.stringify(arr.filter((x) => x !== id)), { expirationTtl: 60 * 60 * 24 * 90 });
  } catch (e) {
  }
}
__name(dropOrderIndex, "dropOrderIndex");
function b64uDec(s) {
  let t = String(s).replace(/-/g, "+").replace(/_/g, "/");
  while (t.length % 4)
    t += "=";
  return atob(t);
}
__name(b64uDec, "b64uDec");
async function ownerTokenSlug(env, req) {
  try {
    const h = req.headers.get("Authorization") || "";
    const tok = h.replace(/^Bearer\s+/i, "");
    if (!tok || tok.indexOf(".") < 0)
      return "";
    const [p, sig] = tok.split(".");
    const raw = b64uDec(p);
    const secret = env.SECRET || env.PLATFORM_SECRET || "";
    if (!secret)
      return "";
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(raw));
    const mine = btoa(String.fromCharCode(...new Uint8Array(mac))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    if (mine !== sig)
      return "";
    const [slug, role, exp] = raw.split("|");
    if (Number(exp) < Date.now())
      return "";
    return role === "owner" ? slug : "";
  } catch (e) {
    return "";
  }
}
__name(ownerTokenSlug, "ownerTokenSlug");
var imgReady = false;
async function imgEnsure(env) {
  if (!env.ORDERS_DB)
    return false;
  if (imgReady)
    return true;
  try {
    await env.ORDERS_DB.prepare("CREATE TABLE IF NOT EXISTS nd_images (key TEXT PRIMARY KEY, slug TEXT, mime TEXT, data TEXT, created_at INTEGER)").run();
    imgReady = true;
    return true;
  } catch (e) {
    return false;
  }
}
__name(imgEnsure, "imgEnsure");
function imgKey() {
  const b = crypto.getRandomValues(new Uint8Array(12));
  return "i" + Array.from(b).map((x) => ("0" + x.toString(16)).slice(-2)).join("");
}
__name(imgKey, "imgKey");
var kvReady = false;
async function kvEnsure(env) {
  if (kvReady || !env.ORDERS_DB)
    return;
  await env.ORDERS_DB.prepare("CREATE TABLE IF NOT EXISTS menu_kv (k TEXT PRIMARY KEY, v TEXT, exp INTEGER)").run();
  kvReady = true;
}
__name(kvEnsure, "kvEnsure");
function S(env) {
  if (!env.ORDERS_DB)
    return env.ORDERS;
  const db = env.ORDERS_DB;
  return {
    async get(k) {
      try {
        await kvEnsure(env);
        const r = await db.prepare("SELECT v, exp FROM menu_kv WHERE k=?").bind(String(k)).first();
        if (!r) {
          if (env.ORDERS) {
            try {
              const old = await env.ORDERS.get(String(k));
              if (old != null) {
                await db.prepare("INSERT INTO menu_kv (k,v,exp) VALUES (?,?,NULL) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(String(k), String(old)).run();
                return old;
              }
            } catch (e) {
            }
          }
          return null;
        }
        if (r.exp && Number(r.exp) < Date.now()) {
          try {
            await db.prepare("DELETE FROM menu_kv WHERE k=?").bind(String(k)).run();
          } catch (e) {
          }
          return null;
        }
        return r.v;
      } catch (e) {
        return env.ORDERS ? env.ORDERS.get(k) : null;
      }
    },
    async put(k, v, opts) {
      const ttl = opts && opts.expirationTtl ? Date.now() + Number(opts.expirationTtl) * 1e3 : null;
      await kvEnsure(env);
      await db.prepare("INSERT INTO menu_kv (k,v,exp) VALUES (?,?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v, exp=excluded.exp").bind(String(k), String(v), ttl).run();
    },
    async delete(k) {
      await kvEnsure(env);
      await db.prepare("DELETE FROM menu_kv WHERE k=?").bind(String(k)).run();
    },
    async list(opts) {
      await kvEnsure(env);
      const prefix = String(opts && opts.prefix || "");
      const limit = Number(opts && opts.limit || 1e3);
      const r = await db.prepare("SELECT k FROM menu_kv WHERE k LIKE ? ORDER BY k LIMIT ?").bind(prefix.replace(/[%_]/g, (m) => "\\" + m) + "%", limit).all();
      return { keys: (r.results || []).map((x) => ({ name: x.k })) };
    }
  };
}
__name(S, "S");
var hasD1 = /* @__PURE__ */ __name((env) => !!(env && env.ORDERS_DB && env.ORDERS_DB.prepare), "hasD1");
var d1Ready = false;
async function d1Ensure(env) {
  if (d1Ready)
    return;
  await env.ORDERS_DB.prepare("CREATE TABLE IF NOT EXISTS menu_orders (slug TEXT NOT NULL, id TEXT NOT NULL, ts INTEGER NOT NULL, status TEXT, json TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY (slug, id))").run();
  try {
    await env.ORDERS_DB.prepare("CREATE INDEX IF NOT EXISTS idx_orders_slug_ts ON menu_orders (slug, ts DESC)").run();
  } catch (e) {
  }
  d1Ready = true;
}
__name(d1Ensure, "d1Ensure");
async function putOrder(env, slug, rec) {
  if (!hasD1(env)) {
    await S(env).put("ord:" + slug + ":" + rec.id, JSON.stringify(rec), { expirationTtl: 60 * 60 * 24 * 60 });
    return;
  }
  await d1Ensure(env);
  await env.ORDERS_DB.prepare("INSERT INTO menu_orders (slug,id,ts,status,json,created_at) VALUES (?,?,?,?,?,?) ON CONFLICT(slug,id) DO UPDATE SET ts=excluded.ts, status=excluded.status, json=excluded.json").bind(String(slug), String(rec.id), Number(rec.ts) || Date.now(), String(rec.status || "new"), JSON.stringify(rec), Date.now()).run();
}
__name(putOrder, "putOrder");
async function getOrder(env, slug, id) {
  if (!hasD1(env)) {
    const raw = await S(env).get("ord:" + slug + ":" + id);
    return raw ? JSON.parse(raw) : null;
  }
  await d1Ensure(env);
  const r = await env.ORDERS_DB.prepare("SELECT json FROM menu_orders WHERE slug=? AND id=?").bind(String(slug), String(id)).first();
  if (!r || !r.json)
    return null;
  try {
    return JSON.parse(r.json);
  } catch (e) {
    return null;
  }
}
__name(getOrder, "getOrder");
async function listOrders(env, slug, limit) {
  if (!hasD1(env)) {
    const idx = await getOrderIndex(env, slug) || [];
    const rows = await Promise.all(idx.slice(0, limit || 300).map((id) => S(env).get("ord:" + slug + ":" + id)));
    return rows.filter(Boolean).map((x) => {
      try {
        return JSON.parse(x);
      } catch (e) {
        return null;
      }
    }).filter(Boolean);
  }
  await d1Ensure(env);
  const r = await env.ORDERS_DB.prepare("SELECT json FROM menu_orders WHERE slug=? ORDER BY ts DESC LIMIT ?").bind(String(slug), Number(limit) || 300).all();
  return (r.results || []).map((x) => {
    try {
      return JSON.parse(x.json);
    } catch (e) {
      return null;
    }
  }).filter(Boolean);
}
__name(listOrders, "listOrders");
async function delOrder(env, slug, id) {
  if (!hasD1(env)) {
    await S(env).delete("ord:" + slug + ":" + id);
    return;
  }
  await d1Ensure(env);
  await env.ORDERS_DB.prepare("DELETE FROM menu_orders WHERE slug=? AND id=?").bind(String(slug), String(id)).run();
}
__name(delOrder, "delOrder");
async function bustOrdersCache(slug) {
  try {
    await caches.default.delete(new Request("https://cache.nd-menu.internal/orders?slug=" + encodeURIComponent(slug)));
  } catch (e) {
  }
}
__name(bustOrdersCache, "bustOrdersCache");
async function deductStock(env, slug, items) {
  const ops = await getOps(env, slug);
  if (!ops.stock.length)
    return { ops, low: [] };
  let touched = false;
  const byId = {};
  ops.stock.forEach((x) => {
    byId[x.id] = x;
  });
  (items || []).forEach((it) => {
    const rec = ops.recipes[it.i] || ops.recipes[it.n];
    if (!rec)
      return;
    rec.forEach((r) => {
      const st = byId[r.s];
      if (!st)
        return;
      const use = num(r.q) * num(it.q || 1);
      st.qty = Math.round((num(st.qty) - use) * 1e3) / 1e3;
      touched = true;
    });
  });
  if (touched)
    await setOps(env, slug, ops);
  const empty = ops.stock.filter((x) => num(x.qty) <= 0).map((x) => x.id);
  const low = ops.stock.filter((x) => num(x.qty) <= num(x.min || 0)).map((x) => ({ id: x.id, name: x.name, qty: x.qty, unit: x.unit || "" }));
  const off = [];
  if (empty.length) {
    const raw = await S(env).get("cfg:" + slug);
    if (raw) {
      try {
        const cfg = JSON.parse(raw);
        let changed = false;
        (cfg.items || []).forEach((it) => {
          const rec = ops.recipes[it.id];
          if (!rec)
            return;
          if (rec.some((r) => empty.includes(r.s)) && !it.soldOut) {
            it.soldOut = true;
            off.push(it.name);
            changed = true;
          }
        });
        if (changed)
          await S(env).put("cfg:" + slug, JSON.stringify(cfg));
      } catch (e) {
      }
    }
  }
  return { ops, low, off };
}
__name(deductStock, "deductStock");
async function adjustStock(env, slug, lines, sign) {
  if (!slug || !Array.isArray(lines) || !lines.length) return [];
  const key = "cfg:" + slug;
  const raw = await S(env).get(key);
  if (!raw) return [];
  let cfg;
  try { cfg = JSON.parse(raw); } catch (e) { return []; }
  if (!cfg || !Array.isArray(cfg.items)) return [];
  const applied = [];
  for (const line of lines) {
    const it = cfg.items.find((x) => x && x.id === line.id);
    if (!it) continue;
    const tracked = (it.qty === null || it.qty === undefined || it.qty === "") ? null : Number(it.qty);
    if (tracked === null || !isFinite(tracked)) continue;
    const q = Math.max(1, Number(line.q) || 1);
    const next = Math.max(0, tracked + sign * q);
    it.qty = next;
    if (sign < 0 && next === 0) { it.soldOut = true; it.autoSold = true; }
    if (sign > 0 && it.autoSold && next > 0) { it.soldOut = false; delete it.autoSold; }
    applied.push({ id: it.id, q: q });
  }
  if (!applied.length) return [];
  cfg.updatedAt = Date.now();
  await S(env).put(key, JSON.stringify(cfg));
  return applied;
}
__name(adjustStock, "adjustStock");

async function sessionSlug(req, env) {
  const h = req.headers.get("authorization") || "";
  const t = h.toLowerCase().startsWith("bearer ") ? h.slice(7).trim() : "";
  if (!t)
    return null;
  const raw = await S(env).get("sess:" + t);
  if (!raw)
    return null;
  try {
    const s = JSON.parse(raw);
    if (!s.exp || s.exp < Date.now())
      return null;
    const pw = await getPw(env, s.slug);
    if (pw && pw.at !== s.at)
      return null;
    return { slug: s.slug, token: t, role: s.role || "owner" };
  } catch (e) {
    return null;
  }
}
__name(sessionSlug, "sessionSlug");
var MANAGER = ["owner", "manager"];
async function roleOf(req, env, slug, key) {
  const s = await sessionSlug(req, env);
  if (s && s.slug === slug)
    return s.role || "owner";
  if (await authKey(env, slug, key))
    return "owner";
  return "";
}
__name(roleOf, "roleOf");
async function authOwner(req, env, slug, key) {
  if (!slug)
    return false;
  const ph0 = await licPhase(env, slug);
  if (ph0 && ph0.phase === "locked")
    return false;
  const s = await sessionSlug(req, env);
  if (s && s.slug === slug)
    return true;
  const pw = await getPw(env, slug);
  if (pw && !pw.pending)
    return false;
  return await authKey(env, slug, key);
}
__name(authOwner, "authOwner");
var nd_menu_api_d1_default = {
  async fetch(req, env, ctx) {
    if (req.method === "OPTIONS")
      return new Response(null, { headers: CORS });
    const url = new URL(req.url);
    const p = url.pathname.replace(/\/+$/, "");
    try {
      let normPhone = function(p2) {
        let d = String(p2 || "").replace(/[^0-9]/g, "");
        if (!d)
          return "";
        if (d.startsWith("0020"))
          d = d.slice(4);
        else if (d.startsWith("20") && d.length >= 12)
          d = d.slice(2);
        if (d.length === 10 && d.charAt(0) === "1")
          d = "0" + d;
        return d;
      };
      __name(normPhone, "normPhone");
      if (p === "" || p === "/ping")
        return json({ ok: true, service: "nd-menu-api" });
      if ((p === "/api/img" || p === "/img") && req.method === "GET") {
        const key = (url.searchParams.get("key") || "").slice(0, 40);
        if (!key)
          return json({ error: "key \u0645\u0637\u0644\u0648\u0628" }, 400);
        if (!await imgEnsure(env))
          return json({ error: "\u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u0645\u0634 \u062C\u0627\u0647\u0632" }, 503);
        const r = await env.ORDERS_DB.prepare("SELECT mime, data FROM nd_images WHERE key=?").bind(key).first();
        if (!r)
          return new Response("not found", { status: 404, headers: CORS });
        const bin = Uint8Array.from(atob(r.data), (c) => c.charCodeAt(0));
        return new Response(bin, { headers: { ...CORS, "Content-Type": r.mime || "image/webp", "Cache-Control": "public, max-age=31536000, immutable" } });
      }
      if ((p.startsWith("/api/img/") || p.startsWith("/img/")) && req.method === "GET") {
        const key = p.replace(/^\/api\/img\//, "").replace(/^\/img\//, "").slice(0, 40);
        if (!await imgEnsure(env))
          return json({ error: "\u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u0645\u0634 \u062C\u0627\u0647\u0632" }, 503);
        const r = await env.ORDERS_DB.prepare("SELECT mime, data FROM nd_images WHERE key=?").bind(key).first();
        if (!r)
          return new Response("not found", { status: 404, headers: CORS });
        const bin = Uint8Array.from(atob(r.data), (c) => c.charCodeAt(0));
        return new Response(bin, { headers: { ...CORS, "Content-Type": r.mime || "image/webp", "Cache-Control": "public, max-age=31536000, immutable" } });
      }
      if ((p === "/api/upload" || p === "/upload") && req.method === "POST") {
        if (!await imgEnsure(env))
          return json({ error: "\u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u0645\u0634 \u062C\u0627\u0647\u0632" }, 503);
        const b = await req.json().catch(() => ({}));
        let slug = String(b.slug || url.searchParams.get("slug") || "").slice(0, 60);
        const key = String(b.k || url.searchParams.get("k") || "");
        if (!slug)
          return json({ error: "slug \u0645\u0637\u0644\u0648\u0628" }, 400);
        const tokSlug = await ownerTokenSlug(env, req);
        if (tokSlug && !slug)
          slug = tokSlug;
        const okAuth = await authKey(env, slug, key) || tokSlug && tokSlug === slug || !!await (async () => {
          try {
            const s2 = await sessionSlug(req, env);
            return s2 && s2.slug === slug;
          } catch (e) {
            return false;
          }
        })();
        if (!okAuth)
          return json({ error: "unauthorized" }, 401);
        const m = /^data:(image\/[a-z0-9.+-]+);base64,([A-Za-z0-9+/=]+)$/i.exec(String(b.data || ""));
        if (!m)
          return json({ error: "\u0635\u064A\u063A\u0629 \u0627\u0644\u0635\u0648\u0631\u0629 \u0645\u0634 \u0645\u0642\u0628\u0648\u0644\u0629" }, 400);
        if (m[2].length > 9e5)
          return json({ error: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0628\u064A\u0631\u0629 \u2014 \u062C\u0631\u0651\u0628 \u0635\u0648\u0631\u0629 \u0623\u0635\u063A\u0631" }, 413);
        const k = imgKey();
        await env.ORDERS_DB.prepare("INSERT INTO nd_images (key,slug,mime,data,created_at) VALUES (?,?,?,?,?)").bind(k, slug, m[1], m[2], Date.now()).run();
        return json({ ok: true, url: "/api/img/" + k, key: k, bytes: Math.round(m[2].length * 0.75) });
      }
      if (p === "/menu" && req.method === "GET") {
        const slug = (url.searchParams.get("slug") || "").slice(0, 60);
        if (!slug)
          return json({ error: "slug \u0645\u0637\u0644\u0648\u0628" }, 400);
        const raw = await S(env).get("cfg:" + slug);
        if (!raw)
          return json({ error: "no menu" }, 404, { "Cache-Control": "public, max-age=30" });
        const ph = await licPhase(env, slug);
        if (ph.phase === "locked") {
          let nm = "", ph2 = "";
          try {
            const c = JSON.parse(raw);
            nm = c.name || "";
            ph2 = c.phone || c.whatsapp || "";
          } catch (e) {
          }
          return json({ ok: true, locked: true, name: nm, phone: ph2, message: "\u0627\u0644\u062E\u062F\u0645\u0629 \u0645\u062A\u0648\u0642\u0641\u0629 \u0645\u0624\u0642\u062A\u064B\u0627", until: ph.until }, 200, { "Cache-Control": "no-store" });
        }
        return new Response(raw, {
          headers: { ...CORS, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=30" }
        });
      }
      if (p === "/auth/state" && req.method === "GET") {
        const slug = (url.searchParams.get("slug") || "").slice(0, 60);
        if (!slug)
          return json({ error: "slug \u0645\u0637\u0644\u0648\u0628" }, 400);
        const pw = await getPw(env, slug);
        const s = await sessionSlug(req, env);
        return json({ ok: true, configured: !!(pw && !pw.pending), session: !!(s && s.slug === slug) });
      }
      if (p === "/auth/setup" && req.method === "POST") {
        const slug = (url.searchParams.get("slug") || "").slice(0, 60);
        const key = url.searchParams.get("k") || "";
        if (!await authKey(env, slug, key))
          return json({ error: "\u0627\u0644\u0645\u0641\u062A\u0627\u062D \u063A\u0644\u0637" }, 401);
        const cur = await getPw(env, slug);
        if (cur && !cur.pending)
          return json({ error: "\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u0645\u062A\u0639\u064A\u0651\u0646\u0629 \u0628\u0627\u0644\u0641\u0639\u0644" }, 409);
        const b = await req.json().catch(() => ({}));
        const pw = String(b.password || "");
        const bad = pwCheck(pw);
        if (bad)
          return json({ error: bad }, 400);
        await setPw(env, slug, pw);
        const token = await newSession(env, slug);
        return json({ ok: true, token, slug });
      }
      if (p === "/auth/login" && req.method === "POST") {
        const slug = (url.searchParams.get("slug") || "").slice(0, 60);
        if (!slug)
          return json({ error: "slug \u0645\u0637\u0644\u0648\u0628" }, 400);
        const pw = await getPw(env, slug);
        if (!pw || pw.pending)
          return json({ error: "\u0645\u0641\u064A\u0634 \u0643\u0644\u0645\u0629 \u0633\u0631 \u0645\u062A\u0639\u064A\u0651\u0646\u0629 \u0644\u0644\u0645\u0637\u0639\u0645 \u062F\u0647" }, 409);
        const b = await req.json().catch(() => ({}));
        const hash = await pbkdf2(String(b.password || ""), pw.salt, pw.iters);
        if (hash !== pw.hash)
          return json({ error: "\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u063A\u0644\u0637" }, 401);
        const token = await newSession(env, slug);
        return json({ ok: true, token, slug });
      }
      if (p === "/auth/change" && req.method === "POST") {
        const slug = (url.searchParams.get("slug") || "").slice(0, 60);
        const s = await sessionSlug(req, env);
        if (!(s && s.slug === slug))
          return json({ error: "unauthorized" }, 401);
        const pw = await getPw(env, slug);
        if (!pw || pw.pending)
          return json({ error: "\u0645\u0641\u064A\u0634 \u0643\u0644\u0645\u0629 \u0633\u0631 \u0645\u062A\u0639\u064A\u0651\u0646\u0629" }, 409);
        const b = await req.json().catch(() => ({}));
        const cur = await pbkdf2(String(b.current || ""), pw.salt, pw.iters);
        if (cur !== pw.hash)
          return json({ error: "\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u063A\u0644\u0637" }, 401);
        const next = String(b.password || "");
        const bad = pwCheck(next);
        if (bad)
          return json({ error: bad }, 400);
        await setPw(env, slug, next);
        const token = await newSession(env, slug);
        return json({ ok: true, token });
      }
      if (p === "/auth/reset" && req.method === "POST") {
        const slug = (url.searchParams.get("slug") || "").slice(0, 60);
        const key = url.searchParams.get("k") || "";
        if (!await authKey(env, slug, key))
          return json({ error: "\u0627\u0644\u0645\u0641\u062A\u0627\u062D \u063A\u0644\u0637" }, 401);
        await S(env).put("pw:" + slug, JSON.stringify({ pending: true, at: Date.now() }));
        return json({ ok: true });
      }
      if (p === "/auth/logout" && req.method === "POST") {
        const s = await sessionSlug(req, env);
        if (s)
          await S(env).delete("sess:" + s.token);
        return json({ ok: true });
      }
      if (p === "/admin/restaurants" && req.method === "GET") {
        const key = url.searchParams.get("k") || "";
        if (!await authOwnerPanel(env, key))
          return json({ error: "unauthorized" }, 401);
        if (!url.searchParams.get("fresh")) {
          try {
            const cached = await S(env).get("cache:restaurants");
            if (cached) {
              const c = JSON.parse(cached);
              if (c && c.at && Date.now() - c.at < 3e5 && Array.isArray(c.rows)) {
                return json({ ok: true, count: c.rows.length, restaurants: c.rows, cached: true });
              }
            }
          } catch (e) {
          }
        }
        let slugs = await getShopIndex(env);
        if (!slugs) {
          for (let attempt = 0; attempt < 2; attempt++) {
            try {
              slugs = (await S(env).list({ prefix: "cfg:", limit: 500 })).keys.map((k) => k.name.slice(4));
              break;
            } catch (e) {
              if (attempt === 1)
                return json({ error: "\u062E\u062F\u0645\u0629 \u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u0645\u0634\u063A\u0648\u0644\u0629 \u062F\u0644\u0648\u0642\u062A\u064A \u2014 \u062C\u0631\u0651\u0628 \u0628\u0639\u062F \u062F\u0642\u064A\u0642\u0629", retry: true }, 503);
              await new Promise((r) => setTimeout(r, 400));
            }
          }
          if (slugs)
            await setShopIndex(env, slugs);
        }
        if (!slugs)
          slugs = [];
        const list = { keys: slugs.map((sl) => ({ name: "cfg:" + sl })) };
        const counts = {}, lasts = {};
        let ordKeys = [];
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            ordKeys = (await S(env).list({ prefix: "ord:", limit: 1e3 })).keys;
            break;
          } catch (e) {
            ordKeys = [];
            await new Promise((r) => setTimeout(r, 300));
          }
        }
        const bySlug = {};
        for (const ok of ordKeys) {
          const rest = ok.name.slice(4);
          const i = rest.indexOf(":");
          if (i < 1)
            continue;
          const sl = rest.slice(0, i);
          (bySlug[sl] = bySlug[sl] || []).push(ok.name);
        }
        const rows = [];
        for (const k of list.keys) {
          const slug = k.name.slice(4);
          let cfg = null;
          try {
            cfg = JSON.parse(await S(env).get(k.name));
          } catch (e) {
          }
          const lic = await getLic(env, slug);
          const ph = await licPhase(env, slug);
          const shopKey = await S(env).get("key:" + slug);
          const mine = bySlug[slug] || [];
          const ordersCount = mine.length;
          let lastOrder = 0;
          for (const name of mine.slice(-20)) {
            try {
              const o = JSON.parse(await S(env).get(name));
              if (o && o.ts > lastOrder)
                lastOrder = o.ts;
            } catch (e) {
            }
          }
          rows.push({
            slug,
            name: cfg && cfg.name || "",
            phone: cfg && (cfg.phone || cfg.whatsapp) || "",
            items: cfg && Array.isArray(cfg.items) ? cfg.items.length : 0,
            cats: cfg && Array.isArray(cfg.categories) ? cfg.categories.length : 0,
            cfgAt: cfg && cfg.updatedAt || 0,
            serviceMode: cfg && cfg.serviceMode === "takeaway" ? "takeaway" : "tables",
            phase: ph.phase,
            state: ph.state || "none",
            plan: lic && lic.plan || null,
            end: lic && lic.end || null,
            daysLeft: typeof ph.daysLeft === "number" ? ph.daysLeft : null,
            graceLeftDays: ph.graceLeftDays || 0,
            orders: ordersCount,
            lastOrder: lastOrder || 0,
            key: shopKey || ""
          });
        }
        rows.sort((a, b) => String(a.slug).localeCompare(String(b.slug)));
        try {
          await S(env).put("cache:restaurants", JSON.stringify({ at: Date.now(), rows }), { expirationTtl: 900 });
        } catch (e) {
        }
        return json({ ok: true, count: rows.length, restaurants: rows });
      }
      if (p === "/admin/restaurants" && req.method === "POST") {
        const key = url.searchParams.get("k") || "";
        if (!await authOwnerPanel(env, key))
          return json({ error: "unauthorized" }, 401);
        const b = await req.json().catch(() => ({}));
        const slug = String(b.slug || "").trim().toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 40);
        const name = String(b.name || "").trim().slice(0, 80);
        if (!slug || !name)
          return json({ error: "\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u0633\u0644\u0627\u062C \u0645\u0637\u0644\u0648\u0628\u064A\u0646" }, 400);
        if (await S(env).get("cfg:" + slug))
          return json({ error: "\u0627\u0644\u0633\u0644\u0627\u062C \u062F\u0647 \u0645\u0633\u062A\u062E\u062F\u0645 \u0628\u0627\u0644\u0641\u0639\u0644" }, 409);
        const shopKey = "k" + Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 6);
        await S(env).put("key:" + slug, shopKey);
        const mode = b.serviceMode === "takeaway" ? "takeaway" : "tables";
        const accent = /^#[0-9a-fA-F]{6}$/.test(String(b.accent || "")) ? String(b.accent) : "#d9b46a";
        const cats = Array.isArray(b.categories) ? b.categories.slice(0, 20).map((c, i) => ({
          id: String(c.id || "c" + (i + 1)).toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 24) || "c" + (i + 1),
          name: String(c.name || "").slice(0, 40),
          short: String(c.name || "").slice(0, 18)
        })).filter((c) => c.name) : [];
        const cfg = {
          slug,
          name,
          tagline: "",
          about: "",
          logo: String(b.logo || "").slice(0, 300),
          cover: "",
          logoMark: "",
          serviceMode: mode,
          address: "",
          hours: "",
          api: "https://nd-menu-api.wageb-eg.workers.dev",
          whatsapp: "",
          phone: "",
          currency: "\u062C.\u0645",
          theme: { accent },
          deliveryFee: 0,
          minOrder: 0,
          prepTime: 30,
          zones: [],
          payment: { cashOnDelivery: true, onlineUrl: "" },
          payments: [
            { id: "cash", name: "\u0643\u0627\u0634 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645", kind: "cash", enabled: true, detail: "" },
            { id: "vodafone", name: "\u0641\u0648\u062F\u0627\u0641\u0648\u0646 \u0643\u0627\u0634", kind: "wallet", enabled: false, detail: "", number: "" },
            { id: "instapay", name: "\u0625\u0646\u0633\u062A\u0627\u0628\u0627\u064A", kind: "instapay", enabled: false, detail: "", number: "" },
            { id: "visa", name: "\u0641\u064A\u0632\u0627 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645", kind: "card", enabled: true, detail: "" }
          ],
          categories: cats,
          items: [],
          tablesClosed: [],
          updatedAt: Date.now()
        };
        const zonesIn = Array.isArray(b.zones) ? b.zones.slice(0, 40).map((z) => ({
          name: String(z && z.name || z || "").slice(0, 60),
          fee: num(z && z.fee) || 0
        })).filter((z) => z.name) : [];
        if (zonesIn.length)
          cfg.zones = zonesIn;
        else if (mode === "takeaway")
          cfg.zones = [{ name: "\u0627\u0644\u062A\u0648\u0635\u064A\u0644", fee: 0 }];
        await S(env).put("cfg:" + slug, JSON.stringify(cfg));
        const tablesIn = Array.isArray(b.tables) ? b.tables.slice(0, 80) : [];
        if (mode === "tables" && !tablesIn.length)
          for (let i = 1; i <= 8; i++)
            tablesIn.push({ name: "\u0637\u0627\u0648\u0644\u0629 " + i, seats: 4, area: "" });
        if (tablesIn.length) {
          const op = await getOps(env, slug);
          op.tables = tablesIn.map((t, i) => ({
            id: "t" + (i + 1),
            name: String(t && t.name || t || "\u0637\u0627\u0648\u0644\u0629 " + (i + 1)).slice(0, 40),
            area: String(t && t.area || "").slice(0, 40),
            seats: Number(t && t.seats) || 4
          }));
          await setOps(env, slug, op);
        }
        const start = Date.now();
        await S(env).put("lic:" + slug, JSON.stringify({ plan: "monthly", start, end: start + 30 * LIC_DAY, status: "active", at: Date.now() }));
        await addToShopIndex(env, slug);
        try {
          await S(env).delete("cache:restaurants");
        } catch (e) {
        }
        return json({ ok: true, slug, key: shopKey });
      }
      if (p === "/admin/restaurants" && req.method === "DELETE") {
        const key = url.searchParams.get("k") || "";
        if (!await authOwnerPanel(env, key))
          return json({ error: "unauthorized" }, 401);
        const slug = (url.searchParams.get("slug") || "").slice(0, 60);
        if (!slug)
          return json({ error: "slug \u0645\u0637\u0644\u0648\u0628" }, 400);
        for (const prefix of ["ord:" + slug + ":", "licnote:" + slug + ":", "stock:" + slug]) {
          const l = await S(env).list({ prefix, limit: 1e3 });
          for (const x of l.keys)
            await S(env).delete(x.name);
        }
        for (const kk of ["cfg:" + slug, "lic:" + slug, "key:" + slug, "ops:" + slug, "pw:" + slug])
          await S(env).delete(kk);
        await removeFromShopIndex(env, slug);
        try {
          await S(env).delete("cache:restaurants");
        } catch (e) {
        }
        return json({ ok: true, deleted: slug });
      }
      if (p === "/admin/notices" && req.method === "GET") {
        const key = url.searchParams.get("k") || "";
        if (!await authOwnerPanel(env, key))
          return json({ error: "unauthorized" }, 401);
        const list = await S(env).list({ prefix: "licnote:", limit: 200 });
        const rows = [];
        for (const x of list.keys) {
          const v = await S(env).get(x.name);
          if (v) {
            try {
              rows.push(JSON.parse(v));
            } catch (e) {
            }
          }
        }
        rows.sort((a, b) => b.at - a.at);
        return json({ ok: true, count: rows.length, notices: rows.slice(0, 50) });
      }
      if (p === "/license" && req.method === "GET") {
        const slug = (url.searchParams.get("slug") || "").slice(0, 60);
        if (!slug)
          return json({ error: "slug \u0645\u0637\u0644\u0648\u0628" }, 400);
        const lic = await getLic(env, slug);
        const st = licState(lic);
        const ph = await licPhase(env, slug);
        await noteLic(env, slug, ph);
        let name = "", phone = "";
        try {
          const raw = await S(env).get("cfg:" + slug);
          if (raw) {
            const c = JSON.parse(raw);
            name = c.name || "";
            phone = c.phone || c.whatsapp || "";
          }
        } catch (e) {
        }
        return json({ ok: true, slug, ...st, phase: ph.phase, graceLeftDays: ph.graceLeftDays || 0, graceUntil: ph.graceUntil || null, name, phone });
      }
      if (p === "/license/notices" && req.method === "GET") {
        const slug = (url.searchParams.get("slug") || "").slice(0, 60);
        const key = url.searchParams.get("k") || "";
        if (!await authOwner(req, env, slug, key))
          return json({ error: "unauthorized" }, 401);
        const list = await S(env).list({ prefix: "licnote:" + slug + ":", limit: 60 });
        const rows = [];
        for (const x of list.keys) {
          const v = await S(env).get(x.name);
          if (v) {
            try {
              rows.push(JSON.parse(v));
            } catch (e) {
            }
          }
        }
        rows.sort((a, b) => b.at - a.at);
        return json({ ok: true, count: rows.length, notices: rows.slice(0, 30) });
      }
      if (p === "/license" && req.method === "PUT") {
        const slug = (url.searchParams.get("slug") || "").slice(0, 60);
        const key = url.searchParams.get("k") || "";
        const ownerOk = await authOwnerPanel(env, key);
        if (!ownerOk && !await authOwner(req, env, slug, key))
          return json({ error: "unauthorized" }, 401);
        const b = await req.json().catch(() => ({}));
        const cur = await getLic(env, slug);
        const now = Date.now();
        const plan = ["monthly", "yearly"].includes(b.plan) ? b.plan : cur && cur.plan || "monthly";
        const dur = (plan === "yearly" ? 365 : 30) * LIC_DAY;
        const curEnd = Number(cur && cur.end) || 0;
        let start, end;
        if (b.resume) {
          start = Number(cur && cur.start) || now;
          end = curEnd > now ? curEnd : now + dur;
        } else if (b.end) {
          start = Number(b.start) || now;
          end = Number(b.end);
        } else {
          start = now;
          end = Math.max(now, curEnd) + dur;
        }
        const lic = { plan, start, end, status: b.status === "off" ? "off" : "active", at: now };
        await S(env).put("lic:" + slug, JSON.stringify(lic));
        return json({ ok: true, license: lic, ...licState(lic) });
      }
      if (p === "/admin/menu" && req.method === "GET") {
        const slug = (url.searchParams.get("slug") || "").slice(0, 60);
        const key = url.searchParams.get("k") || "";
        if (!await authOwner(req, env, slug, key))
          return json({ error: "unauthorized" }, 401);
        const raw = await S(env).get("cfg:" + slug);
        return json({ ok: true, cfg: raw ? JSON.parse(raw) : null, slug });
      }
      if (p === "/admin/menu" && req.method === "PUT") {
        const slug = (url.searchParams.get("slug") || "").slice(0, 60);
        const key = url.searchParams.get("k") || "";
        if (!await authOwner(req, env, slug, key))
          return json({ error: "unauthorized" }, 401);
        if (!MANAGER.includes(await roleOf(req, env, slug, key)))
          return json({ error: "\u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0629 \u062F\u064A \u0644\u0644\u0645\u062F\u064A\u0631 \u0628\u0633" }, 403);
        const body = await req.text();
        if (body.length > 900 * 1024)
          return json({ error: "\u0627\u0644\u0645\u0644\u0641 \u0643\u0628\u064A\u0631 \u0623\u0648\u064A" }, 413);
        let cfg;
        try {
          cfg = JSON.parse(body);
        } catch (e) {
          return json({ error: "JSON \u063A\u0644\u0637" }, 400);
        }
        if (!cfg || typeof cfg !== "object" || !Array.isArray(cfg.items))
          return json({ error: "\u0628\u064A\u0627\u0646\u0627\u062A \u0646\u0627\u0642\u0635\u0629" }, 400);
        cfg.slug = slug;
        cfg.updatedAt = Date.now();
        await S(env).put("cfg:" + slug, JSON.stringify(cfg));
        return json({ ok: true, updatedAt: cfg.updatedAt, items: cfg.items.length });
      }
      if (p === "/admin/upload" && req.method === "POST") {
        const slug = (url.searchParams.get("slug") || "").slice(0, 60);
        const key = url.searchParams.get("k") || "";
        const id = (url.searchParams.get("id") || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 40);
        if (!await authOwner(req, env, slug, key))
          return json({ error: "unauthorized" }, 401);
        if (!MANAGER.includes(await roleOf(req, env, slug, key)))
          return json({ error: "\u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0629 \u062F\u064A \u0644\u0644\u0645\u062F\u064A\u0631 \u0628\u0633" }, 403);
        if (!id)
          return json({ error: "id \u0645\u0637\u0644\u0648\u0628" }, 400);
        const ct = (req.headers.get("content-type") || "image/jpeg").split(";")[0];
        if (!/^image\/(jpeg|png|webp)$/.test(ct))
          return json({ error: "\u0646\u0648\u0639 \u0627\u0644\u0635\u0648\u0631\u0629 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645" }, 415);
        const buf = await req.arrayBuffer();
        if (!buf.byteLength)
          return json({ error: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0641\u0627\u0636\u064A\u0629" }, 400);
        if (buf.byteLength > 4 * 1024 * 1024)
          return json({ error: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0664 \u0645\u064A\u062C\u0627" }, 413);
        await S(env).put("img:" + slug + ":" + id, buf, {
          metadata: { ct, size: buf.byteLength, at: Date.now() }
        });
        return json({ ok: true, url: url.origin + "/img/" + slug + "/" + id + "?v=" + Date.now(), id });
      }
      if (p.startsWith("/img/") && req.method === "GET") {
        const parts = p.split("/").filter(Boolean);
        if (parts.length < 3)
          return json({ error: "not found" }, 404);
        const slug = parts[1].slice(0, 60), id = parts[2].slice(0, 40);
        const { value, metadata } = await S(env).getWithMetadata("img:" + slug + ":" + id, { type: "arrayBuffer" });
        if (!value)
          return json({ error: "not found" }, 404);
        return new Response(value, {
          headers: {
            ...CORS,
            "Content-Type": metadata && metadata.ct || "image/jpeg",
            "Cache-Control": "public, max-age=31536000, immutable"
          }
        });
      }
      const cusKey = /* @__PURE__ */ __name((slug, ph) => "cus:" + slug + ":" + ph, "cusKey");
      async function getCustomer(env2, slug, ph) {
        if (!ph)
          return null;
        const raw = await S(env2).get(cusKey(slug, ph));
        if (!raw)
          return null;
        try {
          return JSON.parse(raw);
        } catch (e) {
          return null;
        }
      }
      __name(getCustomer, "getCustomer");
      async function putCustomer(env2, slug, c) {
        c.updated = Date.now();
        await S(env2).put(cusKey(slug, c.phone), JSON.stringify(c));
        return c;
      }
      __name(putCustomer, "putCustomer");
      async function upsertCustomer(env2, slug, rec) {
        const ph = normPhone(rec.phone);
        if (!ph || ph.length < 8)
          return null;
        let c = await getCustomer(env2, slug, ph);
        const type = rec.type || "delivery";
        if (!c)
          c = { phone: ph, name: rec.name || "", count: 0, total: 0, first: rec.ts, last: rec.ts, lastId: rec.id, lastType: type, types: {}, orders: [], cxl: [], top: {}, lastItems: [] };
        c.types = c.types || {};
        c.orders = c.orders || [];
        c.cxl = c.cxl || [];
        c.top = c.top || {};
        if (c.orders.indexOf(rec.id) >= 0)
          return c;
        if (c.lastId && c.lastId !== rec.id) {
          c.prevId = c.lastId;
          c.prevTs = c.last;
        }
        c.count = num(c.count) + 1;
        c.total = num(c.total) + num(rec.total);
        c.types[type] = num(c.types[type]) + 1;
        if (rec.name)
          c.name = rec.name;
        if (!c.first || rec.ts < c.first)
          c.first = rec.ts;
        (rec.items || []).forEach((it) => {
          const nm = String(it.n || "").slice(0, 60);
          if (nm)
            c.top[nm] = num(c.top[nm]) + (num(it.q) || 1);
        });
        if (!c.last || rec.ts >= c.last) {
          c.last = rec.ts;
          c.lastId = rec.id;
          c.lastType = type;
          c.lastItems = (rec.items || []).map((it) => ({ n: it.n, q: num(it.q) || 1, p: num(it.p), o: it.o || [] }));
        }
        if (rec.address)
          c.addr = rec.address;
        if (rec.zone)
          c.zone = rec.zone;
        c.orders = c.orders.concat([rec.id]).slice(-80);
        return await putCustomer(env2, slug, c);
      }
      __name(upsertCustomer, "upsertCustomer");
      async function uncountCustomer(env2, slug, rec) {
        const ph = normPhone(rec.phone);
        if (!ph)
          return null;
        const c = await getCustomer(env2, slug, ph);
        if (!c)
          return null;
        c.cxl = c.cxl || [];
        if (c.cxl.indexOf(rec.id) >= 0)
          return c;
        if ((c.orders || []).indexOf(rec.id) < 0)
          return c;
        c.count = Math.max(0, num(c.count) - 1);
        c.total = Math.max(0, num(c.total) - num(rec.total));
        const t = rec.type || "delivery";
        if (c.types && c.types[t])
          c.types[t] = Math.max(0, num(c.types[t]) - 1);
        c.cxl = c.cxl.concat([rec.id]).slice(-200);
        return await putCustomer(env2, slug, c);
      }
      __name(uncountCustomer, "uncountCustomer");
      async function recountCustomer(env2, slug, rec) {
        const ph = normPhone(rec.phone);
        if (!ph)
          return null;
        const c = await getCustomer(env2, slug, ph);
        if (!c)
          return await upsertCustomer(env2, slug, rec);
        c.cxl = c.cxl || [];
        if (c.cxl.indexOf(rec.id) < 0)
          return c;
        c.cxl = c.cxl.filter((x) => x !== rec.id);
        c.count = num(c.count) + 1;
        c.total = num(c.total) + num(rec.total);
        const t = rec.type || "delivery";
        c.types = c.types || {};
        c.types[t] = num(c.types[t]) + 1;
        return await putCustomer(env2, slug, c);
      }
      __name(recountCustomer, "recountCustomer");
      async function rebuildCustomers(env2, slug) {
        const old = await S(env2).list({ prefix: "cus:" + slug + ":", limit: 1e3 });
        const keep = {};
        for (const kk of old.keys) {
          const raw = await S(env2).get(kk.name);
          if (!raw)
            continue;
          try {
            const c = JSON.parse(raw);
            if (c && c.phone && (c.birth || c.note))
              keep[c.phone] = { birth: c.birth || "", note: c.note || "", name: c.name || "" };
          } catch (e) {
          }
        }
        await Promise.all(old.keys.map((x) => S(env2).delete(x.name)));
        const list = await S(env2).list({ prefix: "ord:" + slug + ":", limit: 1e3 });
        const rows = (await Promise.all(list.keys.map((x) => S(env2).get(x.name)))).filter(Boolean).map((r) => {
          try {
            return JSON.parse(r);
          } catch (e) {
            return null;
          }
        }).filter(Boolean).filter((o) => o.status !== "cancel").sort((a, b) => a.ts - b.ts);
        let n = 0;
        for (const o of rows) {
          if (await upsertCustomer(env2, slug, o))
            n++;
        }
        for (const ph of Object.keys(keep)) {
          const c = await getCustomer(env2, slug, ph);
          if (!c)
            continue;
          if (keep[ph].birth)
            c.birth = keep[ph].birth;
          if (keep[ph].note)
            c.note = keep[ph].note;
          await putCustomer(env2, slug, c);
        }
        return { orders: rows.length, touched: n };
      }
      __name(rebuildCustomers, "rebuildCustomers");
      if (p === "/order" && req.method === "POST") {
        const o = await req.json();
        if (!o || !o.slug || !o.id)
          return json({ error: "slug \u0648 id \u0645\u0637\u0644\u0648\u0628\u064A\u0646" }, 400);
        const ph = await licPhase(env, String(o.slug));
        if (ph.phase === "locked")
          return json({ error: "subscription", message: "\u0627\u0644\u062E\u062F\u0645\u0629 \u0645\u062A\u0648\u0642\u0641\u0629 \u0645\u0624\u0642\u062A\u064B\u0627 \u2014 \u0643\u0644\u0651\u0645 \u0627\u0644\u0645\u062D\u0644", until: ph.until }, 402);
        const rec = {
          id: String(o.id).slice(0, 12),
          ts: Number(o.ts) || Date.now(),
          type: ["pickup", "dinein"].includes(o.type) ? o.type : "delivery",
          area: String(o.area || "").slice(0, 40),
          table: String(o.table || "").slice(0, 40),
          zone: String(o.zone || "").slice(0, 60),
          slot: String(o.slot || "").slice(0, 40),
          name: String(o.name || "").slice(0, 80),
          phone: String(o.phone || "").slice(0, 30),
          address: String(o.address || "").slice(0, 300),
          note: String(o.note || "").slice(0, 300),
          pay: String(o.pay || "cash").slice(0, 30),
          payName: String(o.payName || "").slice(0, 60),
          payInfo: String(o.payInfo || "").slice(0, 160),
          items: Array.isArray(o.items) ? o.items.slice(0, 40).map((it) => ({
            n: String(it.n || "").slice(0, 80),
            q: num(it.q) || 1,
            p: num(it.p),
            o: Array.isArray(it.o) ? it.o.slice(0, 6).map((x) => String(x).slice(0, 40)) : [],
            i: String(it.i || "").slice(0, 40),
            d: 0
          })) : [],
          staff: String(o.staff || "").slice(0, 40),
          sub: Number(o.sub) || 0,
          fee: Number(o.fee) || 0,
          total: Number(o.total) || 0,
          status: "new",
          updated: Date.now()
        };
        try {
          const rawCfg = await S(env).get("cfg:" + o.slug);
          if (rawCfg) {
            const cfg = JSON.parse(rawCfg);
            const byId = {};
            (cfg.items || []).forEach((x) => {
              byId[x.id] = x;
            });
            const off2 = (rec.items || []).filter((it) => byId[it.i] && byId[it.i].soldOut).map((it) => it.n);
            if (off2.length)
              return json({ error: "\u062E\u0644\u0635\u0627\u0646: " + off2.join("\u060C ") + " \u2014 \u0634\u064A\u0644\u0647 \u0645\u0646 \u0627\u0644\u0633\u0644\u0629 \u0648\u0643\u0645\u0651\u0644", soldOut: off2 }, 409);
          }
        } catch (e) {
        }
        try {
          const pc = await getCustomer(env, o.slug, normPhone(rec.phone));
          if (pc) {
            if (pc.note)
              rec.custNote = pc.note;
            if (pc.lastId && pc.lastId !== rec.id) {
              rec.prevId = pc.lastId;
              rec.prevTs = pc.last;
            }
            if (pc.count)
              rec.visits = pc.count + 1;
          }
        } catch (e) {
        }
        try {
          const alreadyStored = await getOrder(env, String(o.slug), rec.id);
          if (!alreadyStored) {
            const applied = await adjustStock(env, String(o.slug), (rec.items || []).map((it) => ({ id: it.i, q: it.q })), -1);
            if (applied.length)
              rec.stock = applied;
          } else if (Array.isArray(alreadyStored.stock) && alreadyStored.stock.length) {
            rec.stock = alreadyStored.stock;
          }
        } catch (e) {
        }
        await putOrder(env, o.slug, rec);
        if (!hasD1(env))
          await pushOrderIndex(env, o.slug, rec.id);
        await bustOrdersCache(o.slug);
        try {
          await upsertCustomer(env, o.slug, rec);
        } catch (e) {
        }
        let low = [], off = [];
        try {
          const r = await deductStock(env, o.slug, rec.items);
          low = r.low;
          off = r.off || [];
        } catch (e) {
        }
        return json({ ok: true, id: rec.id, low, off });
      }
      if (p === "/orders" && req.method === "GET") {
        const slug = url.searchParams.get("slug") || "";
        const key = url.searchParams.get("k") || "";
        if (!await authOwner(req, env, slug, key) && !await authKey(env, slug, key))
          return json({ error: "unauthorized" }, 401);
        if (hasD1(env)) {
          const orders2 = await listOrders(env, slug, 300);
          orders2.sort((a, b) => b.ts - a.ts);
          return json({ ok: true, orders: orders2 });
        }
        const idxRaw = await getOrderIndex(env, slug);
        let ids = idxRaw || [];
        let seeded = false;
        try {
          seeded = !!await S(env).get("oidxfull:" + slug);
        } catch (e) {
        }
        if (!seeded) {
          let list = null;
          for (let attempt = 0; attempt < 2; attempt++) {
            try {
              list = await S(env).list({ prefix: "ord:" + slug + ":", limit: 300 });
              break;
            } catch (e) {
              if (attempt === 1) {
                if (!idxRaw)
                  return json({ error: "\u062E\u062F\u0645\u0629 \u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u0645\u0634\u063A\u0648\u0644\u0629 \u062F\u0644\u0648\u0642\u062A\u064A \u2014 \u062C\u0631\u0651\u0628 \u0628\u0639\u062F \u062F\u0642\u064A\u0642\u0629", retry: true }, 503);
                break;
              }
              await new Promise((r) => setTimeout(r, 400));
            }
          }
          if (list) {
            const all = list.keys.map((k) => k.name.slice(("ord:" + slug + ":").length));
            ids = [.../* @__PURE__ */ new Set([...ids, ...all])];
            try {
              await S(env).put("oidx:" + slug, JSON.stringify(ids.slice(0, 300)), { expirationTtl: 60 * 60 * 24 * 90 });
              await S(env).put("oidxfull:" + slug, "1", { expirationTtl: 60 * 60 * 24 * 90 });
            } catch (e) {
            }
          }
        }
        const ck = new Request("https://cache.nd-menu.internal/orders?slug=" + encodeURIComponent(slug));
        try {
          const hit = await caches.default.match(ck);
          if (hit)
            return hit;
        } catch (e) {
        }
        const rows = await Promise.all(ids.slice(0, 300).map((id) => S(env).get("ord:" + slug + ":" + id)));
        const orders = rows.filter(Boolean).map((r) => {
          try {
            return JSON.parse(r);
          } catch (e) {
            return null;
          }
        }).filter(Boolean);
        orders.sort((a, b) => b.ts - a.ts);
        const out = json({ ok: true, orders });
        try {
          const cacheable = new Response(JSON.stringify({ ok: true, orders }), {
            headers: Object.assign({}, CORS, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=6" })
          });
          if (ctx && ctx.waitUntil)
            ctx.waitUntil(caches.default.put(ck, cacheable));
        } catch (e) {
        }
        return out;
      }
      if (p === "/status" && req.method === "POST") {
        const b = await req.json();
        const slug = b.slug || "", key = b.k || "";
        if (!await authOwner(req, env, slug, key))
          return json({ error: "unauthorized" }, 401);
        const k = "ord:" + slug + ":" + String(b.id).slice(0, 12);
        const rec = await getOrder(env, slug, String(b.id).slice(0, 12));
        if (!rec)
          return json({ error: "not found" }, 404);
        if (Array.isArray(b.doneItems)) {
          const idx = b.doneItems.map(Number);
          (rec.items || []).forEach((it, i) => {
            it.d = idx.includes(i) ? 1 : 0;
          });
          const allDone = (rec.items || []).length && (rec.items || []).every((it) => it.d === 1);
          if (allDone && ["new", "prep"].includes(rec.status))
            rec.status = "ready";
        }
        const prevStatus = rec.status;
        if (["new", "prep", "ready", "served", "done", "cancel"].includes(b.status))
          rec.status = b.status;
        try {
          if (rec.status === "cancel" && prevStatus !== "cancel")
            await uncountCustomer(env, slug, rec);
          else if (prevStatus === "cancel" && rec.status !== "cancel")
            await recountCustomer(env, slug, rec);
        } catch (e) {
        }
        try {
          if (rec.status === "cancel" && prevStatus !== "cancel" && Array.isArray(rec.stock) && rec.stock.length)
            await adjustStock(env, slug, rec.stock, 1);
          else if (prevStatus === "cancel" && rec.status !== "cancel" && Array.isArray(rec.stock) && rec.stock.length)
            await adjustStock(env, slug, rec.stock, -1);
        } catch (e) {
        }
        rec.updated = Date.now();
        await putOrder(env, slug, rec);
        await bustOrdersCache(slug);
        return json({ ok: true, order: rec });
      }
      if (p === "/order" && req.method === "DELETE") {
        const slug = url.searchParams.get("slug") || "";
        const key = url.searchParams.get("k") || "";
        if (!await authOwner(req, env, slug, key))
          return json({ error: "unauthorized" }, 401);
        if (!MANAGER.includes(await roleOf(req, env, slug, key)))
          return json({ error: "\u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0629 \u062F\u064A \u0644\u0644\u0645\u062F\u064A\u0631 \u0628\u0633" }, 403);
        const id = (url.searchParams.get("id") || "").slice(0, 12);
        if (id) {
          try {
            const rawO = await getOrder(env, slug, id);
            if (rawO)
              await uncountCustomer(env, slug, rawO);
            if (rawO && Array.isArray(rawO.stock) && rawO.stock.length) {
              try { await adjustStock(env, slug, rawO.stock, 1); } catch (e) {}
            }
          } catch (e) {
          }
          await delOrder(env, slug, id);
          if (!hasD1(env))
            await dropOrderIndex(env, slug, id);
          return json({ ok: true, deleted: 1 });
        }
        let okeys = await getOrderIndex(env, slug) || [];
        if (!okeys.length) {
          const list2 = await S(env).list({ prefix: "ord:" + slug + ":", limit: 1e3 });
          okeys = list2.keys.map((x) => x.name);
        } else {
          okeys = okeys.map((id2) => "ord:" + slug + ":" + id2);
        }
        await Promise.all(okeys.map((n) => S(env).delete(n)));
        try {
          await S(env).delete("oidx:" + slug);
        } catch (e) {
        }
        const list = { keys: okeys };
        const cusAll = await S(env).list({ prefix: "cus:" + slug + ":", limit: 1e3 });
        await Promise.all(cusAll.keys.map((x) => S(env).delete(x.name)));
        return json({ ok: true, deleted: list.keys.length, customers: cusAll.keys.length });
      }
      if (p === "/customers" && req.method === "GET") {
        const slug = url.searchParams.get("slug") || "";
        const key = url.searchParams.get("k") || "";
        if (!await authOwner(req, env, slug, key))
          return json({ error: "unauthorized" }, 401);
        if (!MANAGER.includes(await roleOf(req, env, slug, key)))
          return json({ error: "\u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0629 \u062F\u064A \u0644\u0644\u0645\u062F\u064A\u0631 \u0628\u0633" }, 403);
        const list = await S(env).list({ prefix: "cus:" + slug + ":", limit: 1e3 });
        const rows = (await Promise.all(list.keys.map((x) => S(env).get(x.name)))).filter(Boolean).map((r) => {
          try {
            return JSON.parse(r);
          } catch (e) {
            return null;
          }
        }).filter(Boolean).filter((c) => num(c.count) > 0);
        rows.sort((a, b) => num(b.last) - num(a.last));
        return json({ ok: true, count: rows.length, customers: rows });
      }
      if (p === "/customers/rebuild" && req.method === "POST") {
        const b = await req.json();
        const slug = b.slug || "", key = b.k || "";
        if (!await authOwner(req, env, slug, key))
          return json({ error: "unauthorized" }, 401);
        if (!MANAGER.includes(await roleOf(req, env, slug, key)))
          return json({ error: "\u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0629 \u062F\u064A \u0644\u0644\u0645\u062F\u064A\u0631 \u0628\u0633" }, 403);
        const r = await rebuildCustomers(env, slug);
        return json({ ok: true, ...r });
      }
      if (p === "/customer" && req.method === "PUT") {
        const b = await req.json();
        const slug = b.slug || "", key = b.k || "";
        if (!await authOwner(req, env, slug, key))
          return json({ error: "unauthorized" }, 401);
        if (!MANAGER.includes(await roleOf(req, env, slug, key)))
          return json({ error: "\u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0629 \u062F\u064A \u0644\u0644\u0645\u062F\u064A\u0631 \u0628\u0633" }, 403);
        const ph = normPhone(b.phone);
        if (!ph)
          return json({ error: "\u0631\u0642\u0645 \u0645\u0637\u0644\u0648\u0628" }, 400);
        const c = await getCustomer(env, slug, ph);
        if (!c)
          return json({ error: "not found" }, 404);
        if (typeof b.name === "string")
          c.name = b.name.slice(0, 80);
        if (typeof b.birth === "string")
          c.birth = b.birth.slice(0, 10);
        if (typeof b.note === "string")
          c.note = b.note.slice(0, 200);
        await putCustomer(env, slug, c);
        return json({ ok: true, customer: c });
      }
      if (p === "/customer" && req.method === "DELETE") {
        const slug = url.searchParams.get("slug") || "";
        const key = url.searchParams.get("k") || "";
        if (!await authOwner(req, env, slug, key))
          return json({ error: "unauthorized" }, 401);
        if (!MANAGER.includes(await roleOf(req, env, slug, key)))
          return json({ error: "\u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0629 \u062F\u064A \u0644\u0644\u0645\u062F\u064A\u0631 \u0628\u0633" }, 403);
        const ph = normPhone(url.searchParams.get("phone") || "");
        if (!ph)
          return json({ error: "\u0631\u0642\u0645 \u0645\u0637\u0644\u0648\u0628" }, 400);
        await S(env).delete(cusKey(slug, ph));
        return json({ ok: true, deleted: 1 });
      }
      if (p === "/ops" && req.method === "GET") {
        const slug = url.searchParams.get("slug") || "";
        const key = url.searchParams.get("k") || "";
        if (!await authOwner(req, env, slug, key))
          return json({ error: "unauthorized" }, 401);
        const ops = await getOps(env, slug);
        return json({ ok: true, ops });
      }
      if (p === "/ops" && req.method === "PUT") {
        const b = await req.json();
        const slug = b.slug || "", key = b.k || "";
        if (!await authOwner(req, env, slug, key))
          return json({ error: "unauthorized" }, 401);
        if (!MANAGER.includes(await roleOf(req, env, slug, key)))
          return json({ error: "\u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0629 \u062F\u064A \u0644\u0644\u0645\u062F\u064A\u0631 \u0628\u0633" }, 403);
        const cur = await getOps(env, slug);
        const inc = b.ops || {};
        const next = Object.assign(cur, inc);
        await setOps(env, slug, next);
        return json({ ok: true, ops: next });
      }
      if (p === "/staff/login" && req.method === "POST") {
        const b = await req.json();
        const slug = b.slug || "";
        const pin = String(b.pin || "");
        if (!slug || pin.length < 3)
          return json({ error: "\u0628\u064A\u0627\u0646\u0627\u062A \u0646\u0627\u0642\u0635\u0629" }, 400);
        const ops = await getOps(env, slug);
        const st = (ops.staff || []).find((x) => String(x.pin) === pin && x.active !== false);
        if (!st)
          return json({ error: "\u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0633\u0631\u064A \u063A\u0644\u0637" }, 401);
        const token = await newSession(env, slug, st.role || "waiter");
        return json({ ok: true, token, staff: { id: st.id, name: st.name, role: st.role || "waiter" } });
      }
      if (p === "/stats" && req.method === "GET") {
        const slug = url.searchParams.get("slug") || "";
        const key = url.searchParams.get("k") || "";
        if (!await authOwner(req, env, slug, key))
          return json({ error: "unauthorized" }, 401);
        if (!MANAGER.includes(await roleOf(req, env, slug, key)))
          return json({ error: "\u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0629 \u062F\u064A \u0644\u0644\u0645\u062F\u064A\u0631 \u0628\u0633" }, 403);
        const from = Number(url.searchParams.get("from") || 0);
        const to = Number(url.searchParams.get("to") || Date.now());
        const list = await S(env).list({ prefix: "ord:" + slug + ":", limit: 1e3 });
        const rows = (await Promise.all(list.keys.map((x) => S(env).get(x.name)))).filter(Boolean).map((r) => {
          try {
            return JSON.parse(r);
          } catch (e) {
            return null;
          }
        }).filter(Boolean);
        const inRange = rows.filter((o) => o.ts >= from && o.ts <= to && o.status !== "cancel");
        const byDay = {}, byItem = {}, byType = { delivery: 0, pickup: 0, dinein: 0 }, byHour = {}, byPay = {};
        let revenue = 0;
        inRange.forEach((o) => {
          revenue += num(o.total);
          const d = new Date(o.ts + 2 * 36e5).toISOString().slice(0, 10);
          byDay[d] = byDay[d] || { day: d, count: 0, revenue: 0 };
          byDay[d].count++;
          byDay[d].revenue += num(o.total);
          byType[o.type] = (byType[o.type] || 0) + 1;
          const pk = o.pay || "cash";
          byPay[pk] = (byPay[pk] || 0) + 1;
          const h = new Date(o.ts + 2 * 36e5).getUTCHours();
          byHour[h] = (byHour[h] || 0) + 1;
          (o.items || []).forEach((it) => {
            const kk = it.i || it.n;
            byItem[kk] = byItem[kk] || { id: it.i || "", name: it.n, qty: 0, revenue: 0 };
            byItem[kk].qty += num(it.q) || 1;
            byItem[kk].revenue += num(it.p);
          });
        });
        const top = Object.values(byItem).sort((a, b) => b.qty - a.qty).slice(0, 12);
        return json({
          ok: true,
          count: inRange.length,
          revenue,
          avg: inRange.length ? Math.round(revenue / inRange.length) : 0,
          days: Object.values(byDay).sort((a, b) => a.day < b.day ? -1 : 1),
          top,
          byType,
          byPay,
          hours: Object.keys(byHour).map((h) => ({ h: Number(h), n: byHour[h] })).sort((a, b) => a.h - b.h)
        });
      }
      if (p.startsWith("/p/") && (req.method === "GET" || req.method === "HEAD")) {
        const s2 = p.slice(3).split("/")[0].toLowerCase().replace(/[^a-z0-9-]/g, "");
        if (!s2)
          return new Response("\u0627\u0644\u0645\u062D\u0644 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F", { status: 404, headers: { "content-type": "text/html; charset=utf-8" } });
        const rawCfg2 = await S(env).get("cfg:" + s2);
        if (!rawCfg2)
          return new Response("\u0627\u0644\u0645\u062D\u0644 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F", { status: 404, headers: { "content-type": "text/html; charset=utf-8" } });
        let cfg2 = {};
        try {
          cfg2 = JSON.parse(rawCfg2);
        } catch (e) {
        }
        const esc2 = /* @__PURE__ */ __name((v) => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), "esc2");
        const name2 = cfg2.name || s2;
        const desc2 = String(cfg2.tagline || cfg2.about || "\u0645\u0646\u064A\u0648 \u0648\u0623\u0633\u0639\u0627\u0631 \u0648\u0637\u0644\u0628 \u0623\u0648\u0646\u0644\u0627\u064A\u0646").slice(0, 160);
        const img2 = String(cfg2.cover || cfg2.logo || "").slice(0, 400);
        const abs2 = img2 ? /^https?:/.test(img2) ? img2 : "https://nextdigital-eg.github.io/nd-menu/" + s2 + "/" + img2.replace(/^\/+/, "") : "https://nextdigital-eg.github.io/nd-menu/social-default.jpg";
        let html2 = "";
        try {
          const pr = await fetch("https://nextdigital-eg.github.io/nd-menu/m/index.html", { cf: { cacheTtl: 120, cacheEverything: true } });
          html2 = pr.ok ? await pr.text() : "";
        } catch (e) {
          html2 = "";
        }
        if (!html2)
          return Response.redirect("https://nextdigital-eg.github.io/nd-menu/m/?slug=" + encodeURIComponent(s2), 302);
        const title2 = esc2(name2) + " \xB7 \u0645\u0646\u064A\u0648 \u0648\u0637\u0644\u0628 \u0623\u0648\u0646\u0644\u0627\u064A\u0646";
        html2 = html2.replace(/<title>[^<]*<\/title>/, "<title>" + title2 + "</title>");
        html2 = html2.replace(/<meta property="og:site_name" content="[^"]*">/, '<meta property="og:site_name" content="' + esc2(name2) + '">');
        html2 = html2.replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + title2 + '">');
        html2 = html2.replace(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc2(desc2) + '">');
        html2 = html2.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc2(desc2) + '">');
        html2 = html2.replace(/<meta property="og:image" content="[^"]*">/, '<meta property="og:image" content="' + esc2(abs2) + '">');
        html2 = html2.replace(/<meta property="og:url" content="[^"]*">/, '<meta property="og:url" content="' + esc2("https://nd-menu-api.wageb-eg.workers.dev/p/" + s2) + '">');
        html2 = html2.replace("<head>", '<head><base href="https://nextdigital-eg.github.io/nd-menu/m/">');
        return new Response(req.method === "HEAD" ? null : html2, {
          headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=120" }
        });
      }
      return json({ error: "not found" }, 404);
    } catch (e) {
      return json({ error: String(e && e.message || e) }, 500);
    }
  }
};
export {
  nd_menu_api_d1_default as default
};
//# sourceMappingURL=nd-menu-api.d1.js.map
