import assert from "node:assert/strict";
import { advance } from "../src/lib/comet.mjs";

assert.deepEqual(advance([{ x: 0, y: 0, vx: 10, vy: -10, life: 1 }, { x: 5, y: 5, vx: 0, vy: 0, life: 0.2 }], 0.5), [{ x: 5, y: -5, vx: 10, vy: -10, life: 0.5 }]);

console.log("comet ok");
