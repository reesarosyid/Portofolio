// Pure pixel renderer for the background black hole: render(t, tilt) -> grayscale levels with alpha.
export const WIDTH = 160;
export const HEIGHT = 100;
export const RADIUS = 40; // event horizon in model units, and in pixels for the default view
export const VIEW = { width: WIDTH, height: HEIGHT, cx: WIDTH / 2, cy: HEIGHT / 2, radius: RADIUS, angle: 0, outer: 78, stars: 90, reach: 90 };
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const SHADES = [0, 55, 105, 165, 245];

const clamp = (v) => Math.min(1, Math.max(0, v));
const random = (n) => {
  const v = Math.sin(n * 127.1) * 43758.5453;
  return v - Math.floor(v);
};

// brightness 0..1 of one point, relative to the centre
function light(dx, dy, t, tilt, outer) {
  const r = Math.hypot(dx, dy);
  const squash = 0.2 + tilt * 0.1;
  const d = Math.hypot(dx, dy / squash);
  // accretion disk: the near half crosses in front of the horizon, inner rings turn faster
  if (d > RADIUS + 4 && d < outer && (dy > 0 || r > RADIUS)) {
    const angle = Math.atan2(dy / squash, dx);
    const speed = 2.4 * Math.pow((RADIUS + 4) / d, 3);
    const streak = 0.65 + 0.35 * Math.sin(angle * 3 - t * speed * 2 + d * 0.55);
    return clamp((1 - (d - RADIUS - 4) / (outer - RADIUS - 4)) * 1.5 * streak);
  }
  if (r < RADIUS) return -1; // horizon
  if (r < RADIUS + 1.6) return 0.95; // photon ring
  // light of the far side bent over the top and under the bottom
  const edge = clamp(1 - (r - RADIUS - 1.6) / 8);
  const arc = Math.abs(dy) / r;
  const shimmer = 0.75 + 0.25 * Math.sin(Math.atan2(dy, dx) * 5 + t * 1.6 + r * 0.8);
  return edge * arc * shimmer * (dy < 0 ? 1 : 0.6);
}

export function render(t, tilt = 0, out, view = VIEW) {
  const { width, height, cx, cy, radius, angle, outer, stars, reach } = { ...VIEW, ...view };
  const cos = Math.cos(angle);
  const sin = Math.sin(angle); // positive angle raises the right side of the disk
  out ||= new Uint8ClampedArray(width * height * 4);
  out.fill(0);
  const unit = RADIUS / radius; // pixels -> model units
  const put = (x, y, shade, alpha = 255) => {
    const at = (y * width + x) * 4;
    out[at] = out[at + 1] = out[at + 2] = shade;
    out[at + 3] = alpha;
  };
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = (x - cx) * unit;
      const dy = (y - cy) * unit;
      const value = light(dx * cos - dy * sin, dx * sin + dy * cos, t, tilt, outer);
      if (value < 0) put(x, y, 0);
      else if (value > 0) {
        // ordered dithering: stable between frames, unlike random noise
        const level = Math.floor(value * (SHADES.length - 1) + (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16);
        if (level > 0) put(x, y, SHADES[Math.min(level, SHADES.length - 1)]);
      }
    }
  }
  // stars spiralling inwards
  for (let i = 0; i < stars; i++) {
    const phase = (random(i + 1) + t * (0.03 + 0.04 * random(i + 50))) % 1;
    const r = RADIUS + 2 + (1 - phase) * reach;
    const turn = random(i + 100) * Math.PI * 2 + phase * phase * 7;
    const u = (Math.cos(turn) * r) / unit;
    const v = (Math.sin(turn) * r * 0.65) / unit;
    const x = Math.round(cx + u * cos + v * sin);
    const y = Math.round(cy - u * sin + v * cos);
    if (x >= 0 && x < width && y >= 0 && y < height && Math.hypot(x - cx, y - cy) > radius) put(x, y, 230, 80 + 175 * phase);
  }
  return out;
}
