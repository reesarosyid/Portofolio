"use client";

import { useEffect, useRef } from "react";
import { advance } from "../lib/comet.mjs";

const TAIL = 0.45; // seconds a piece of the tail stays lit

// Replaces the mouse cursor with a comet. Touch, pen and reduced motion keep the normal behaviour.
export default function Comet() {
  const canvas = useRef(null);

  useEffect(() => {
    const node = canvas.current;
    const context = node.getContext("2d");
    const allowed = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let head = null;
    let over = false; // pointer is on something clickable
    let tail = [];
    let sparks = [];
    let frame = 0;
    let last = 0;

    const dot = (x, y, radius, alpha) => {
      context.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
    };
    const draw = () => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      context.lineCap = "round";
      for (let i = 1; i < tail.length; i++) {
        const strength = tail[i].life / TAIL;
        context.strokeStyle = `rgba(255, 255, 255, ${strength * 0.8})`;
        context.lineWidth = strength * 6;
        context.beginPath();
        context.moveTo(tail[i - 1].x, tail[i - 1].y);
        context.lineTo(tail[i].x, tail[i].y);
        context.stroke();
      }
      sparks.forEach((p) => dot(p.x, p.y, 1.5, Math.min(p.life * 2, 1)));
      if (!head) return;
      dot(head.x, head.y, over ? 11 : 8, 0.18); // glow
      dot(head.x, head.y, 4, 1);
      if (over) {
        context.strokeStyle = "rgba(255, 255, 255, 0.9)";
        context.lineWidth = 1;
        context.beginPath();
        context.arc(head.x, head.y, 15, 0, Math.PI * 2);
        context.stroke();
      }
    };
    // runs only while something is still fading, then rests
    const loop = (now) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      tail = advance(tail, dt);
      sparks = advance(sparks, dt);
      draw();
      frame = tail.length || sparks.length ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };
    const hide = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      head = null;
      tail = [];
      sparks = [];
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      document.documentElement.classList.remove("comet");
    };
    const move = (event) => {
      if (!allowed.matches || event.pointerType !== "mouse") return hide();
      head = { x: event.clientX, y: event.clientY };
      over = Boolean(event.target.closest?.("a, button, summary"));
      tail.push({ ...head, vx: 0, vy: 0, life: TAIL });
      document.documentElement.classList.add("comet");
      wake();
    };
    const burst = (event) => {
      if (!head || event.pointerType !== "mouse") return;
      for (let i = 0; i < 14; i++) {
        const angle = (i / 14) * Math.PI * 2;
        const speed = 60 + Math.random() * 100;
        sparks.push({ x: event.clientX, y: event.clientY, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 0.3 + Math.random() * 0.25 });
      }
      wake();
    };
    const leave = (event) => {
      if (!event.relatedTarget) hide(); // left the window
    };
    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      node.width = window.innerWidth * ratio;
      node.height = window.innerHeight * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", burst);
    document.addEventListener("pointerout", leave);
    window.addEventListener("blur", hide);
    document.addEventListener("visibilitychange", hide);
    allowed.addEventListener("change", hide);
    return () => {
      hide();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", burst);
      document.removeEventListener("pointerout", leave);
      window.removeEventListener("blur", hide);
      document.removeEventListener("visibilitychange", hide);
      allowed.removeEventListener("change", hide);
    };
  }, []);

  // difference blending keeps the white comet visible over white buttons
  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-50 h-screen w-screen mix-blend-difference" />;
}
