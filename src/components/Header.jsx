"use client";

import { useEffect, useState } from "react";
import profile from "../data/dataProfile.json";

const links = ["About", "Projects", "Publications", "Experience", "Skills", "Certifications", "Awards", "Contact"];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("about");

  useEffect(() => {
    const ids = links.map((label) => label.toLowerCase());
    // the current section is the last one whose top has passed the upper third of the screen
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = ids.filter((id) => document.getElementById(id).getBoundingClientRect().top <= window.innerHeight / 3);
      setActive(atEnd ? ids[ids.length - 1] : passed[passed.length - 1] || ids[0]);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const items = links.map((label) => {
    const current = active === label.toLowerCase();
    return (
      <li key={label}>
        <a href={`#${label.toLowerCase()}`} aria-current={current ? "location" : undefined} onClick={() => setOpen(false)} className={`block border-b py-2 text-sm motion-safe:transition-colors hover:text-accent lg:py-1 ${current ? "border-accent text-accent" : "border-transparent text-muted"}`}>
          {label}
        </a>
      </li>
    );
  });

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/[0.85] backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
        <a href="#about" className="font-semibold">{profile.short_name || profile.name}</a>
        <ul className="hidden gap-5 lg:flex">{items}</ul>
        <button type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className="rounded p-2 lg:hidden">
          <span className="sr-only">Menu</span>
          <svg aria-hidden="true" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>
      <div aria-hidden="true" className="progress absolute inset-x-0 -bottom-px h-px bg-accent" />
      <ul id="mobile-menu" className={`${open ? "" : "hidden"} border-t border-line bg-bg px-5 py-2 lg:hidden`}>{items}</ul>
    </header>
  );
}
