"use client";

import { useEffect, useState } from "react";

// A short row is repeated so one copy always fills the width; repeats are hidden from assistive tech.
function Row({ items, reverse, render, seconds }) {
  const filled = Array.from({ length: Math.ceil(8 / items.length) }, () => items).flat();
  return (
    <div className="marquee-row">
      <div className={`marquee-track ${reverse ? "marquee-reverse" : ""}`} style={{ "--duration": `${filled.length * seconds}s` }}>
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined} className={`marquee-list ${copy ? "marquee-copy" : ""}`}>
            {filled.map((item, i) => {
              const hidden = copy || i >= items.length;
              return (
                <li key={i} aria-hidden={hidden || undefined} className="shrink-0">
                  {render(item, hidden)}
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Marquee({ items, rows = 1, seconds = 4, render }) {
  // starts as a static grid, so it stays complete without JavaScript or with reduced motion
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotion(!query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  if (!motion) {
    return (
      <ul className="flex flex-wrap gap-3">
        {items.map((item, i) => (
          <li key={i}>{render(item, false)}</li>
        ))}
      </ul>
    );
  }
  const split = Array.from({ length: rows }, (_, r) => items.filter((_, i) => i % rows === r)).filter((row) => row.length);
  // the empty touch handler lets :active (hold to pause) work on iOS
  return (
    <div className="marquee space-y-1" onTouchStart={() => {}}>
      {split.map((row, i) => (
        <Row key={i} items={row} reverse={i % 2 === 1} render={render} seconds={seconds} />
      ))}
    </div>
  );
}
