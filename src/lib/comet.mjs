// moves comet particles forward by dt seconds and drops the burnt-out ones
export const advance = (particles, dt) =>
  particles
    .map((p) => ({ ...p, x: p.x + p.vx * dt, y: p.y + p.vy * dt, life: p.life - dt }))
    .filter((p) => p.life > 0);
