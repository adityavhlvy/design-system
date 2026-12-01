import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Guards the palette, not the components. Every pair below is a combination the
// site actually renders, so a future colour change that breaks one fails here
// instead of in a screenshot review nobody runs.

const css = readFileSync(join(import.meta.dir, "../tokens.css"), "utf8");

/**
 * Reads `--name: #hex` inside the rule that starts at `selector`. Anchored to
 * the start of a line so the `@custom-variant` mention of `[data-theme="dark"]`
 * at the top of the file is not mistaken for the palette block.
 */
function block(selector: string) {
  const start = css.search(new RegExp(`^${selector.replace(/[[\]]/g, "\\$&")}\\s*\\{`, "m"));
  if (start < 0) throw new Error(`no rule for ${selector}`);
  const body = css.slice(start, css.indexOf("\n}", start));
  return (name: string) => {
    const m = new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, "i").exec(body);
    if (!m) throw new Error(`--${name} is missing from ${selector}`);
    return m[1];
  };
}

const luminance = (hex: string) => {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const linear = channels.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
};

const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const THEMES = [
  { name: "light", selector: '[data-theme="light"]' },
  { name: "dark", selector: '[data-theme="dark"]' },
];

/** 4.5:1 for body text (WCAG 1.4.3 AA), 3:1 for large text and UI boundaries (1.4.11). */
const TEXT = 4.5;
const UI = 3;

for (const { name, selector } of THEMES) {
  const token = block(selector);

  test(`${name}: ink on paper and on sunk`, () => {
    expect(contrast(token("ink"), token("paper"))).toBeGreaterThanOrEqual(TEXT);
    expect(contrast(token("ink"), token("sunk"))).toBeGreaterThanOrEqual(TEXT);
  });

  test(`${name}: mute is readable as secondary text`, () => {
    expect(contrast(token("mute"), token("paper"))).toBeGreaterThanOrEqual(TEXT);
    expect(contrast(token("mute"), token("sunk"))).toBeGreaterThanOrEqual(TEXT);
  });

  test(`${name}: sea accent is readable as text and as a link`, () => {
    expect(contrast(token("sea"), token("paper"))).toBeGreaterThanOrEqual(TEXT);
    expect(contrast(token("sea"), token("sunk"))).toBeGreaterThanOrEqual(TEXT);
  });

  test(`${name}: primary button text on sea`, () => {
    expect(contrast(token("on-sea"), token("sea"))).toBeGreaterThanOrEqual(TEXT);
  });

  test(`${name}: mute passes as a control border`, () => {
    expect(contrast(token("mute"), token("paper"))).toBeGreaterThanOrEqual(UI);
  });

  // `line` is a divider only. Pinned low on purpose: if someone starts using it
  // for a control border, this documents that it cannot carry one.
  test(`${name}: line is a divider, not a control border`, () => {
    expect(contrast(token("line"), token("paper"))).toBeLessThan(UI);
  });
}
