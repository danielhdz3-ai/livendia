/**
 * Marketing público: cada page.tsx debe tener revalidate=false o un layout ancestro con revalidate=false.
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const appDir = path.join(root, "src", "app");
const SKIP = new Set(["dashboard", "admin", "api", "auth", "inquilino", "login", "register", "mis-pedidos"]);
const missing = [];

function layoutHasStatic(dir) {
  while (dir.startsWith(appDir)) {
    const lay = path.join(dir, "layout.tsx");
    if (fs.existsSync(lay) && /export const revalidate\s*=\s*false/.test(fs.readFileSync(lay, "utf8"))) {
      return true;
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return false;
}

function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full);
    else if (ent.name === "page.tsx") {
      const rel = path.relative(appDir, full).replace(/\\/g, "/");
      const top = rel.split("/")[0];
      if (SKIP.has(top)) continue;
      const text = fs.readFileSync(full, "utf8");
      if (/export const revalidate\s*=\s*false/.test(text)) continue;
      if (layoutHasStatic(path.dirname(full))) continue;
      missing.push(path.relative(root, full));
    }
  }
}

walk(appDir);

if (missing.length) {
  console.error("Marketing sin revalidate=false (página ni layout):");
  missing.forEach((f) => console.error(" ", f));
  process.exit(1);
}

console.log("OK — cobertura estática en marketing.");