import { expect, test } from "bun:test";
import { join } from "node:path";
import { hexToRgba, readTokens } from "../scripts/build-tokens";

// Tokens reach design tools through tokens.json, so it is a build artefact, not
// a hand-edited file. This fails when someone edits tokens.css and forgets to
// regenerate, or edits tokens.json directly.

const tokens = readTokens();
const committed = (await Bun.file(join(import.meta.dir, "../tokens.json")).json()) as ReturnType<typeof readTokens>;

test("tokens.json matches tokens.css", () => {
  expect(committed).toEqual(tokens);
});

test("the palette is complete in both themes", () => {
  for (const name of ["paper", "sunk", "ink", "mute", "line", "sea", "on-sea"]) {
    expect(tokens.colors.light[name]).toMatch(/^#[0-9a-f]{6}$/);
    expect(tokens.colors.dark[name]).toMatch(/^#[0-9a-f]{6}$/);
  }
});

test("hex converts to normalized channels", () => {
  expect(hexToRgba("#ffffff")).toEqual({ r: 1, g: 1, b: 1, a: 1 });
  expect(hexToRgba("#000000")).toEqual({ r: 0, g: 0, b: 0, a: 1 });
  expect(hexToRgba("#eceee9").r).toBeCloseTo(0.9254902, 6);
});
