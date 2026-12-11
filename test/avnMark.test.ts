import { expect, test } from "bun:test";
import { FAVICON, MARK, PHI, SMALL } from "../src/avnMark";

const points = (d: string) =>
  [...d.matchAll(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g)].map(([, x, y]) => ({ x: +x, y: +y }));

test("main mark box is φ·H wide", () => {
  expect(MARK.box.w).toBeCloseTo(PHI * MARK.H, 2);
});

test("both marks share one stroke angle", () => {
  expect(SMALL.angle).toBeCloseTo(MARK.angle, 6);
});

test("main mark has a wave, small mark does not", () => {
  expect(MARK.wave).toStartWith("M");
  expect(SMALL.wave).toBe("");
});

// Inner miter points sit between rows by design. Only the outer corners,
// which lie on the cap row (1) and base row (15), must hit pixel corners.
test("favicon outer corners land on the 16 px pixel grid", () => {
  const pts = points(FAVICON);
  const outer = pts.filter((p) => p.y === 1 || p.y === 15);
  expect(outer.length).toBe(6);
  for (const p of pts) {
    expect(Number.isInteger(p.x)).toBe(true);
    expect(p.x).toBeGreaterThanOrEqual(0);
    expect(p.x).toBeLessThanOrEqual(16);
    expect(p.y).toBeGreaterThanOrEqual(1);
    expect(p.y).toBeLessThanOrEqual(15);
  }
});

test("favicon terminals are 2 px wide", () => {
  const row = (y: number) =>
    points(FAVICON)
      .filter((p) => p.y === y)
      .map((p) => p.x)
      .sort((a, b) => a - b);
  const [baseLeft, baseRight] = row(15);
  const top = row(1);
  expect(baseRight - baseLeft).toBe(2);
  expect(top[top.length - 1] - top[top.length - 2]).toBe(2);
});

// A zero-length line before an arc renders as a miter spike in some engines.
// Every emitted segment must have two distinct endpoints.
test("wave has no zero-length segments", () => {
  const cmds = MARK.wave.match(/[MLA][^MLA]*/g) ?? [];
  for (const cmd of cmds) {
    if (cmd[0] !== "L") continue;
    const [from, to] = [cmds[cmds.indexOf(cmd) - 1], cmd].map((c) =>
      points(c).at(-1),
    );
    expect(from).toBeDefined();
    expect(to).toBeDefined();
    expect(`${from?.x},${from?.y}`).not.toBe(`${to?.x},${to?.y}`);
  }
});

// The wave must stay lighter than the zigzag. At equal weight it closes the
// triangle counters as soon as the mark is used at 48 px.
test("wave stroke is t/φ, lighter than the zigzag", () => {
  expect(MARK.waveT).toBeCloseTo(MARK.t / PHI, 3);
  expect(MARK.waveT).toBeLessThan(MARK.t);
  expect(SMALL.waveT).toBeCloseTo(SMALL.t / PHI, 3);
});
