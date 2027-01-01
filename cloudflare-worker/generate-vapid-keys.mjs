// Generates the VAPID key pair for the Cloudflare Worker.
// Run: node generate-vapid-keys.mjs
import { webcrypto as crypto } from "node:crypto";

const { publicKey, privateKey } = await crypto.subtle.generateKey(
  { name: "ECDSA", namedCurve: "P-256" },
  true,
  ["sign", "verify"]
);
const jwk = await crypto.subtle.exportKey("jwk", privateKey);
const pubRaw = new Uint8Array(await crypto.subtle.exportKey("raw", publicKey));
const b64url = (bytes) => Buffer.from(bytes).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

const privateJwk = { kty: jwk.kty, crv: jwk.crv, x: jwk.x, y: jwk.y, d: jwk.d };

console.log("");
console.log("1) Secret VAPID_PRIVATE_KEY (una sola riga, copiala quando lanci: npx wrangler secret put VAPID_PRIVATE_KEY)");
console.log(JSON.stringify(privateJwk));
console.log("");
console.log("2) Chiave pubblica di controllo (il Worker la ricava da solo dalla privata):");
console.log(b64url(pubRaw));
console.log("");
