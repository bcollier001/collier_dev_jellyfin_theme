// Builds collier-dev.css: inlines src/logo.svg into src/theme.css as a data URI.
// Usage: node scripts/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");

const svg = read("src/logo.svg")
  .replace(/<!--[\s\S]*?-->/g, "")
  .replace(/\s+/g, " ")
  .replace(/>\s+</g, "><")
  .replace(/\s*([{};:,>])\s*/g, "$1") // tighten CSS inside <style>; harmless in markup
  .replace(/"/g, "'")
  .trim();

// Minimal encoding that is safe inside url("...") in CSS.
const uri =
  "data:image/svg+xml," +
  svg
    .replace(/%/g, "%25")
    .replace(/#/g, "%23")
    .replace(/</g, "%3C")
    .replace(/>/g, "%3E");

const css = read("src/theme.css");
if (!css.includes("__CD_LOGO__")) throw new Error("src/theme.css is missing the __CD_LOGO__ placeholder");

const out = css.replace("__CD_LOGO__", uri);
writeFileSync(join(root, "collier-dev.css"), out);
console.log(`collier-dev.css written (${(out.length / 1024).toFixed(1)} KB, logo ${(uri.length / 1024).toFixed(1)} KB)`);
