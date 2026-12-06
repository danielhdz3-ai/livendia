/**
 * Prepara variables para Cloudflare Worker "livendia" desde .env locales.
 * Uso (cuenta Admin.livendia — wrangler login con esa cuenta primero):
 *   set CLOUDFLARE_ACCOUNT_ID=95bf5241240a2f87a84e86d7185b3cbd
 *   node scripts/sync-cloudflare-env.mjs
 *   npx wrangler secret bulk .tmp-cloudflare-secrets.json --name livendia
 *
 * No commitea .tmp-cloudflare-secrets.json (gitignored).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SOURCES = [".env.livendia.migrate", ".env.local"];
const OUT_JSON = path.join(ROOT, ".tmp-cloudflare-secrets.json");
const SKIP_PREFIX = ["VERCEL_", "NX_"];
const SKIP_KEYS = new Set(["VERCEL_OIDC_TOKEN"]);

/** @param {string} file */
function parseDotEnv(file) {
  const full = path.join(ROOT, file);
  if (!fs.existsSync(full)) return {};
  const out = {};
  for (const line of fs.readFileSync(full, "utf8").split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq < 0) continue;
    const key = t.slice(0, eq).trim();
    let val = t.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    out[key] = val;
  }
  return out;
}

const merged = {};
for (const src of SOURCES) {
  for (const [key, val] of Object.entries(parseDotEnv(src))) {
    if (!val || val === "[SENSITIVE]") continue;
    merged[key] = val;
  }
}

for (const key of Object.keys(merged)) {
  if (SKIP_KEYS.has(key) || SKIP_PREFIX.some((p) => key.startsWith(p))) {
    delete merged[key];
  }
}

// Preview en workers.dev; al conectar livendia.com cambiar a https://livendia.com
merged.NEXT_PUBLIC_APP_URL =
  process.env.CF_APP_URL?.trim() || "https://livendia.admin-livendia.workers.dev";

merged.NEXT_TELEMETRY_DISABLED = "1";

fs.writeFileSync(OUT_JSON, JSON.stringify(merged, null, 0));

console.log(`OK — ${Object.keys(merged).length} claves → ${path.basename(OUT_JSON)}`);
console.log("Claves:", Object.keys(merged).sort().join(", "));
console.log(
  "\nSiguiente (sesión wrangler en cuenta Admin.livendia@gmail.com):\n" +
    "  npx wrangler secret bulk .tmp-cloudflare-secrets.json --name livendia",
);