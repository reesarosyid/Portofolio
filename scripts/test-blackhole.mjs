import assert from "node:assert/strict";
import { HEIGHT, RADIUS, WIDTH, render } from "../src/lib/blackhole.mjs";

const pixel = (data, x, y) => [...data.slice((y * WIDTH + x) * 4, (y * WIDTH + x) * 4 + 4)];
const a = render(0);

assert.equal(a.length, WIDTH * HEIGHT * 4);
assert.deepEqual(pixel(a, WIDTH / 2, HEIGHT / 2), [0, 0, 0, 255], "centre is the black horizon");
assert.equal(pixel(a, 0, 0)[3] === 0 || pixel(a, 0, 0)[0] === 230, true, "corner is empty or a star");
assert.ok(pixel(a, WIDTH / 2, HEIGHT / 2 - RADIUS)[0] > 100, "photon ring is bright");
assert.deepEqual(render(0), a, "deterministic");
assert.notDeepEqual(render(1), a, "moves over time");
assert.notDeepEqual(render(0, 1), a, "tilt changes the disk");
for (let i = 0; i < a.length; i += 4) assert.ok(a[i] === a[i + 1] && a[i] === a[i + 2], "monochrome");

const view = { width: 90, height: 140, cx: 60, cy: 40, radius: 20 };
const b = render(0, 0, undefined, view);
assert.equal(b.length, 90 * 140 * 4);
assert.deepEqual([...b.slice((40 * 90 + 60) * 4, (40 * 90 + 60) * 4 + 4)], [0, 0, 0, 255], "horizon follows the given centre");

const square = { width: 200, height: 200, cx: 100, cy: 100, radius: 40, stars: 0 };
const shade = (data, x, y) => data[(y * 200 + x) * 4];
const flat = render(0, 0, undefined, square);
const upright = render(0, 0, undefined, { ...square, angle: Math.PI / 2 });
assert.ok(shade(flat, 160, 100) > 0 && shade(upright, 160, 100) === 0, "the disk leaves the horizontal");
assert.ok(shade(upright, 100, 160) > 0 || shade(upright, 100, 40) > 0, "and turns vertical");

console.log("blackhole ok");
