// Emits tokens.json from tokens.css. tokens.css is the only source; this file
// is a derived artefact, committed so design tools can read the values without
// parsing CSS. `bun test` regenerates it in memory and fails on any difference.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dir, "..");

export type Rgba = { r: number; g: number; b: number; a: number };

export interface Tokens {
  colors: { light: Record<string, string>; dark: Record<string, string> };
  fonts: Record<string, string>;
  layers: Record<string, number>;
}

/** Reads `--name: #hex` pairs from one top-level rule, anchored to line start. */
function palette(css: string, selector: string) {
  const start = css.search(new RegExp(`^${selector.replace(/[[\]"=]/g, "\\$&")}\\s*\\{`, "m"));
  if (start < 0) throw new Error(`no rule for ${selector}`);
  const body = css.slice(start, css.indexOf("\n}", start));
  const out: Record<string, string> = {};
  for (const m of body.matchAll(/^ {2}--([a-z-]+):\s*(#[0-9a-f]{6});/gim)) out[m[1]] = m[2].toLowerCase();
  return out;
}

export function readTokens(css = readFileSync(join(ROOT, "tokens.css"), "utf8")): Tokens {
  const fonts: Record<string, string> = {};
  for (const m of css.matchAll(/^ {2}--(font-[a-z-]+):\s*"([^"]+)"/gm)) fonts[m[1]] = m[2];
  const layers: Record<string, number> = {};
  for (const m of css.matchAll(/^ {2}--z-index-([a-z-]+):\s*(\d+);/gm)) layers[m[1]] = Number(m[2]);

  const tokens = {
    colors: {
      light: palette(css, ':root,\n[data-theme="light"]'),
      dark: palette(css, '[data-theme="dark"]'),
    },
    fonts,
    layers,
  };
  if (!Object.keys(tokens.colors.light).length) throw new Error("light palette is empty");
  if (Object.keys(tokens.colors.light).join() !== Object.keys(tokens.colors.dark).join())
    throw new Error("light and dark define different colour names");
  return tokens;
}

export const hexToRgba = (hex: string): Rgba => {
  const n = parseInt(hex.slice(1), 16);
  return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255, a: 1 };
};

const json = (t: Tokens) => `${JSON.stringify(t, null, 2)}\n`;

if (import.meta.main) {
  const path = join(ROOT, "tokens.json");
  writeFileSync(path, json(readTokens()));
  console.log(`wrote ${path}`);
}
