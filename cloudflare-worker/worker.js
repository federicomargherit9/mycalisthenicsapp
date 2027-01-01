/* MyCalisthenicsApp - Web Push sender on Cloudflare Workers.
   Stores one record per browser subscription in KV (PUSH_KV):
   { subscription, reminders: [{key, when, title, body, tag, ...}], sent }
   The cron trigger runs every minute and sends the reminders that are due,
   even when the app is closed. All crypto uses Web Crypto (no dependencies). */

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-MCA-Token, Authorization"
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

function b64urlEncode(input) {
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function b64urlDecode(str) {
  const s = String(str || "").replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(s + "=".repeat((4 - s.length % 4) % 4));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function concatBytes(...arrays) {
  let total = 0;
  arrays.forEach((a) => { total += a.length; });
  const out = new Uint8Array(total);
  let off = 0;
  arrays.forEach((a) => { out.set(a, off); off += a.length; });
  return out;
}

function uint32BE(n) {
  return new Uint8Array([(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]);
}

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(text)));
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

/* ---------- shared token ---------- */

async function checkToken(request, env) {
  const expected = String((env && env.PUSH_TOKEN) || "").trim();
  if (!expected) return { ok: false, status: 500, error: "Missing PUSH_TOKEN secret" };
  let given = String(request.headers.get("X-MCA-Token") || "").trim();
  if (!given) {
    const auth = String(request.headers.get("Authorization") || "").trim();
    const m = /^Bearer\s+(.+)$/i.exec(auth);
    if (m) given = m[1].trim();
  }
  const a = await sha256Hex(given);
  const b = await sha256Hex(expected);
  if (a === b) return { ok: true, status: 200, error: "" };
  return { ok: false, status: 401, error: "Unauthorized" };
}

/* ---------- VAPID ---------- */

function getVapidJwk(env) {
  const raw = env && env.VAPID_PRIVATE_KEY;
  if (!raw) throw new Error("Missing VAPID_PRIVATE_KEY secret");
  const jwk = typeof raw === "string" ? JSON.parse(raw) : raw;
  if (!jwk || jwk.kty !== "EC" || jwk.crv !== "P-256" || !jwk.x || !jwk.y || !jwk.d) {
    throw new Error("VAPID_PRIVATE_KEY is not a P-256 JWK with x, y, d");
  }
  return jwk;
}

async function vapidPublicKey(env) {
  const jwk = getVapidJwk(env);
  return b64urlEncode(concatBytes(new Uint8Array([4]), b64urlDecode(jwk.x), b64urlDecode(jwk.y)));
}

async function createVapidJwt(endpoint, env) {
  const jwk = getVapidJwk(env);
  const privateKey = await crypto.subtle.importKey(
    "jwk",
    { kty: "EC", crv: "P-256", x: jwk.x, y: jwk.y, d: jwk.d, ext: true },
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["sign"]
  );
  const enc = new TextEncoder();
  const header = { typ: "JWT", alg: "ES256" };
  const payload = {
    aud: new URL(endpoint).origin,
    exp: Math.floor(Date.now() / 1000) + 12 * 3600,
    sub: env.VAPID_SUBJECT || "mailto:admin@example.com"
  };
  const signingInput = b64urlEncode(enc.encode(JSON.stringify(header))) + "." + b64urlEncode(enc.encode(JSON.stringify(payload)));
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, privateKey, enc.encode(signingInput));
  return signingInput + "." + b64urlEncode(new Uint8Array(sig));
}

/* ---------- RFC 8291 aes128gcm payload encryption ---------- */

async function hkdf(salt, ikm, info, length) {
  const key = await crypto.subtle.importKey("raw", ikm, { name: "HKDF" }, false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, key, length * 8);
  return new Uint8Array(bits);
}

async function encryptPayload(payloadText, subscription) {
  const uaPublic = b64urlDecode(subscription.keys.p256dh);
  const authSecret = b64urlDecode(subscription.keys.auth);
  if (uaPublic.length !== 65 || uaPublic[0] !== 4) throw new Error("Invalid p256dh key");
  if (authSecret.length !== 16) throw new Error("Invalid auth secret");

  const keyPair = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const asPublic = new Uint8Array(await crypto.subtle.exportKey("raw", keyPair.publicKey));
  const uaKey = await crypto.subtle.importKey("raw", uaPublic, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const sharedSecret = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, keyPair.privateKey, 256));

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const enc = new TextEncoder();
  const keyInfo = concatBytes(enc.encode("WebPush: info\0"), uaPublic, asPublic);
  const ikm = await hkdf(authSecret, sharedSecret, keyInfo, 32);
  const cek = await hkdf(salt, ikm, enc.encode("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await hkdf(salt, ikm, enc.encode("Content-Encoding: nonce\0"), 12);

  const plaintext = concatBytes(enc.encode(String(payloadText)), new Uint8Array([2]));
  const aesKey = await crypto.subtle.importKey("raw", cek, { name: "AES-GCM" }, false, ["encrypt"]);
  const ciphertext = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce, tagLength: 128 }, aesKey, plaintext));

  const recordSize = 4096;
  const header = concatBytes(salt, uint32BE(recordSize), new Uint8Array([asPublic.length]), asPublic);
  return concatBytes(header, ciphertext);
}

/* ---------- send one push message ---------- */

async function sendPush(subscription, payload, env) {
  const bodyText = JSON.stringify(payload);
  const body = await encryptPayload(bodyText, subscription);
  const jwt = await createVapidJwt(subscription.endpoint, env);
  const publicKey = await vapidPublicKey(env);
  const res = await fetch(subscription.endpoint, {
    method: "POST",
    headers: {
      Authorization: "vapid t=" + jwt + ", k=" + publicKey,
      "Content-Encoding": "aes128gcm",
      "Content-Type": "application/octet-stream",
      TTL: "3600",
      Urgency: "normal"
    },
    body
  });
  if (res.status === 404 || res.status === 410) return { gone: true, ok: false, status: res.status };
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    return { gone: false, ok: false, status: res.status, text: text.slice(0, 300) };
  }
  return { gone: false, ok: true, status: res.status };
}

/* ---------- validation ---------- */

function cleanSubscription(raw) {
  if (!raw || typeof raw !== "object") return null;
  const endpoint = String(raw.endpoint || "").trim();
  if (!/^https:\/\//i.test(endpoint) || endpoint.length > 2048) return null;
  const keys = raw.keys && typeof raw.keys === "object" ? raw.keys : null;
  if (!keys) return null;
  const p256dh = String(keys.p256dh || "").trim();
  const auth = String(keys.auth || "").trim();
  if (p256dh.length < 40 || p256dh.length > 300 || auth.length < 10 || auth.length > 100) return null;
  return { endpoint, keys: { p256dh, auth } };
}

function cleanReminders(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  raw.slice(0, 300).forEach((r) => {
    if (!r || typeof r !== "object") return;
    const when = Number(r.when);
    if (!isFinite(when) || when <= 0) return;
    const key = String(r.key || "").slice(0, 300);
    if (!key) return;
    out.push({
      key,
      when: Math.round(when),
      title: String(r.title || "Promemoria allenamento").slice(0, 160),
      body: String(r.body || "").slice(0, 400),
      tag: String(r.tag || "").slice(0, 200),
      entryId: String(r.entryId || "").slice(0, 200),
      ruleId: String(r.ruleId || "").slice(0, 200),
      kind: String(r.kind || "").slice(0, 40)
    });
  });
  return out;
}

/* ---------- cron ---------- */

async function runScheduled(env) {
  const now = Date.now();
  let cursor = null;
  do {
    const page = await env.PUSH_KV.list(cursor ? { cursor } : undefined);
    for (const k of page.keys || []) {
      const rec = await env.PUSH_KV.get(k.name, "json");
      if (!rec || !rec.subscription || !Array.isArray(rec.reminders)) continue;
      const sent = rec.sent && typeof rec.sent === "object" ? rec.sent : {};
      const due = rec.reminders
        .filter((r) => r && r.key && !sent[r.key] && r.when <= now + 30000 && r.when > now - 15 * 60 * 1000)
        .sort((a, b) => a.when - b.when);
      let changed = false;
      let gone = false;
      for (const r of due) {
        const payload = {
          title: r.title || "Promemoria allenamento",
          body: r.body || "",
          tag: r.tag || ("mca-rem-" + r.key),
          data: {
            reminder: true,
            reminderKey: r.key,
            entryId: r.entryId || "",
            ruleId: r.ruleId || "",
            kind: r.kind || "",
            title: r.title || "Promemoria allenamento",
            body: r.body || ""
          }
        };
        try {
          const result = await sendPush(rec.subscription, payload, env);
          if (result.gone) { gone = true; break; }
          if (result.ok) { sent[r.key] = now; changed = true; }
        } catch (e) {
          // Keep the reminder: a later cron run can retry inside the due window.
        }
      }
      if (gone) { await env.PUSH_KV.delete(k.name); continue; }
      const sentCutoff = now - 7 * 24 * 3600 * 1000;
      Object.keys(sent).forEach((sk) => { if (sent[sk] < sentCutoff) { delete sent[sk]; changed = true; } });
      const before = rec.reminders.length;
      rec.reminders = rec.reminders.filter((r) => r && r.when > now - 24 * 3600 * 1000);
      if (rec.reminders.length !== before) changed = true;
      if (changed) {
        rec.sent = sent;
        rec.updatedAt = now;
        await env.PUSH_KV.put(k.name, JSON.stringify(rec));
      }
    }
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: JSON_HEADERS });

    const auth = await checkToken(request, env);
    if (!auth.ok) return json({ error: auth.error }, auth.status);

    if (request.method === "GET" && url.pathname === "/config") {
      try {
        return json({ publicKey: await vapidPublicKey(env) });
      } catch (e) {
        return json({ error: String((e && e.message) || e) }, 500);
      }
    }

    if (request.method === "POST" && url.pathname === "/sync") {
      let body;
      try { body = await request.json(); } catch (e) { return json({ error: "Invalid JSON" }, 400); }
      const subscription = cleanSubscription(body && body.subscription);
      if (!subscription) return json({ error: "Invalid subscription" }, 400);
      const reminders = cleanReminders(body && body.reminders);
      const key = await sha256Hex(subscription.endpoint);
      let record = null;
      try { record = await env.PUSH_KV.get(key, "json"); } catch (e) { record = null; }
      const sent = record && record.sent && typeof record.sent === "object" ? record.sent : {};
      const keep = {};
      reminders.forEach((r) => { if (sent[r.key]) keep[r.key] = sent[r.key]; });
      const now = Date.now();
      const next = { subscription, reminders, sent: keep, updatedAt: now };
      await env.PUSH_KV.put(key, JSON.stringify(next));
      return json({ ok: true, count: reminders.length });
    }

    if (request.method === "POST" && url.pathname === "/unsubscribe") {
      let body;
      try { body = await request.json(); } catch (e) { return json({ error: "Invalid JSON" }, 400); }
      const endpoint = String((body && body.endpoint) || "").trim();
      if (!endpoint) return json({ error: "Missing endpoint" }, 400);
      await env.PUSH_KV.delete(await sha256Hex(endpoint));
      return json({ ok: true });
    }

    if (request.method === "POST" && url.pathname === "/test") {
      let body;
      try { body = await request.json(); } catch (e) { return json({ error: "Invalid JSON" }, 400); }
      const endpoint = String((body && body.endpoint) || "").trim();
      if (!endpoint) return json({ error: "Missing endpoint" }, 400);
      const record = await env.PUSH_KV.get(await sha256Hex(endpoint), "json");
      if (!record || !record.subscription) return json({ error: "Subscription not found: activate from the app first" }, 404);
      const payload = {
        title: "Notifica di prova dal Worker",
        body: "Se la vedi, i promemoria funzionano anche con l'app chiusa.",
        tag: "mca-push-test-" + Date.now(),
        data: { reminder: true, kind: "test", title: "Notifica di prova dal Worker", body: "Se la vedi, i promemoria funzionano anche con l'app chiusa." }
      };
      try {
        const result = await sendPush(record.subscription, payload, env);
        if (result.gone) {
          await env.PUSH_KV.delete(await sha256Hex(endpoint));
          return json({ error: "Subscription expired: activate again from the app" }, 410);
        }
        if (!result.ok) return json({ error: "Push service error", status: result.status, detail: result.text || "" }, 502);
        return json({ ok: true, status: result.status });
      } catch (e) {
        return json({ error: String((e && e.message) || e) }, 500);
      }
    }

    return json({ error: "Not found" }, 404);
  },

  async scheduled(controller, env, ctx) {
    ctx.waitUntil(runScheduled(env));
  }
};
