import { readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

// Critical path = JS the prerendered home page references directly (blocks hydration).
// next/dynamic chunks (Splash Cursor, Starfield) load after first paint and are not counted.
// Baseline 2026-12-02: 258_358 bytes gzipped; budget adds ~10% headroom. Tighten after wins, never raise without a reason here.
const BUDGET_BYTES = 285_000;

const root = process.cwd();
let html;
try {
  html = readFileSync(join(root, ".next/server/app/index.html"), "utf-8");
} catch {
  console.error("check-bundle-size: .next/server/app/index.html not found. Run `npm run build` first.");
  process.exit(1);
}

const files = [...new Set(html.match(/\/_next\/static\/[^"']+\.js/g) ?? [])];
const size = files.reduce((total, src) => total + gzipSync(readFileSync(join(root, ".next", src.slice("/_next".length)))).length, 0);

const kb = (n) => `${(n / 1024).toFixed(1)} KB`;
if (size > BUDGET_BYTES) {
  console.error(
    `check-bundle-size: critical-path JS is ${kb(size)} gzipped (${files.length} files), over the ${kb(BUDGET_BYTES)} budget. ` +
      "Something heavy became eager: find it with `npx next analyze` and lazy-load it with next/dynamic if it is not needed for first paint.",
  );
  process.exit(1);
}
console.log(`check-bundle-size: critical-path JS is ${kb(size)} gzipped (${files.length} files), within the ${kb(BUDGET_BYTES)} budget.`);
