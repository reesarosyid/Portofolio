"use client";

import { useEffect, useRef } from "react";
import { render } from "../lib/blackhole.mjs";

// Fixed page background; the horizon sits where [data-blackhole-anchor] is when the page is at the top.
export default function BlackHole() {
  const canvas = useRef(null);

  useEffect(() => {
    const node = canvas.current;
    const anchor = document.querySelector("[data-blackhole-anchor]");
    const context = node.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let view;
    let image;
    let frame = 0;
    let last = 0;
    let time = 0;
    let tilt = 0;
    let target = 0;
    let held = false;

    const draw = () => {
      render(time, tilt, image.data, view);
      context.putImageData(image, 0, 0);
    };
    const resize = () => {
      const box = node.getBoundingClientRect();
      const wide = box.width >= 1024;
      const scale = wide ? 5 : 3; // screen pixels per art pixel
      const centre = (anchor || node).getBoundingClientRect();
      const horizon = (wide ? 200 : 115) / scale;
      const reach = (Math.hypot(box.width, box.height) / scale) * (40 / horizon); // to the far corner, in model units
      view = {
        width: Math.ceil(box.width / scale),
        height: Math.ceil(box.height / scale),
        cx: (centre.left + centre.width / 2 - box.left) / scale,
        cy: (centre.top + window.scrollY + centre.height / 2) / scale,
        radius: horizon,
        angle: 0.35, // about 20 degrees
        outer: 140,
        stars: 220,
        reach,
      };
      node.width = view.width;
      node.height = view.height;
      image = context.createImageData(view.width, view.height);
      draw();
    };
    const loop = (now) => {
      frame = requestAnimationFrame(loop);
      if (now - last < 33) return; // about 30 fps
      const step = Math.min(now - last, 100) / 1000;
      last = now;
      if (held) return;
      time += step;
      tilt += (target - tilt) * 0.08;
      draw();
    };
    // run only while the tab is active and motion is allowed
    const sync = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && !reduced.matches) frame = requestAnimationFrame(loop);
    };
    const move = (event) => {
      if (event.pointerType === "mouse") target = (event.clientY / window.innerHeight) * 2 - 1;
    };
    // holding a finger on the screen freezes the animation
    const hold = (event) => {
      held = event.pointerType === "touch";
    };
    const release = () => {
      held = false;
    };
    const sized = new ResizeObserver(resize);

    resize(); // the loop needs a frame buffer before the observer first reports
    sized.observe(node);
    sync();
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", hold);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    return () => {
      cancelAnimationFrame(frame);
      sized.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", hold);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, []);

  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh w-full [image-rendering:pixelated]" />;
}
