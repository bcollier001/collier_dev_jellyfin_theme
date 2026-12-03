// Builds collier-dev.css from src/theme.css + src/logo.svg.
//
// The logo is split into three layered data URIs so CSS can animate the
// pieces independently (see the "Brand mark" section of src/theme.css):
//   __CD_LOGO_C__  the cream C
//   __CD_LOGO_D__  the gray D
//   __CD_LOGO_S__  the teal block, with a looping "hop" animation inside it
//   __CD_LOGO__    the whole static mark
//   __CD_PARTICLES__  src/particles.svg, the animated background's tile
//
// Usage: node scripts/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");

const source = read("src/logo.svg").replace(/<!--[\s\S]*?-->/g, "");
const piece = (cls) => {
  const m = source.match(new RegExp(`<(path|rect)[^>]*class="${cls}"[^>]*/>`));
  if (!m) throw new Error(`src/logo.svg is missing the element with class="${cls}"`);
  return m[0];
};

const open = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">';

// The teal block hops every 7s. transform-box/origin keep the squash anchored
// to the block's own base. Respects reduced motion.
const hop = `<style>
  .s { transform-box: fill-box; transform-origin: 50% 100%; animation: hop 7s ease-in-out 3s infinite; }
  @keyframes hop {
    0%, 86%, 100% { transform: none; }
    89% { transform: translateY(0) scale(1.1, .88); }
    92% { transform: translateY(-46px) scale(.94, 1.08); }
    95% { transform: translateY(0) scale(1.1, .9); }
    97% { transform: translateY(-8px) scale(.98, 1.02); }
  }
  @media (prefers-reduced-motion: reduce) { .s { animation: none; } }
</style>`;

const svgs = {
  __CD_LOGO_C__: `${open}${piece("c")}</svg>`,
  __CD_LOGO_D__: `${open}${piece("d")}</svg>`,
  __CD_LOGO_S__: `${open}${hop}${piece("s")}</svg>`,
  __CD_LOGO__: `${open}${piece("c")}${piece("d")}${piece("s")}</svg>`,
  // background particle tile
  __CD_PARTICLES__: read("src/particles.svg").replace(/<!--[\s\S]*?-->/g, ""),
};

const toUri = (svg) =>
  "data:image/svg+xml," +
  svg
    .replace(/\s+/g, " ")
    .replace(/>\s+</g, "><")
    .replace(/\s*([{};:,>])\s*/g, "$1") // tighten the <style> CSS; harmless in markup
    .replace(/"/g, "'")
    .trim()
    .replace(/%/g, "%25")
    .replace(/#/g, "%23")
    .replace(/</g, "%3C")
    .replace(/>/g, "%3E");

let css = read("src/theme.css");
for (const [token, svg] of Object.entries(svgs)) {
  css = css.split(token).join(toUri(svg));
}
const leftover = css.match(/__CD_[A-Z_]+__/);
if (leftover) throw new Error(`unknown placeholder ${leftover[0]} in src/theme.css`);

writeFileSync(join(root, "collier-dev.css"), css);
console.log(`collier-dev.css written (${(css.length / 1024).toFixed(1)} KB)`);
