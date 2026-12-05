"use client";

import { useState } from "react";

const links = [
  ["#Profile", "Profile"],
  ["#Project", "Project"],
  ["#Experience", "Experience"],
  ["#Education", "Education"],
  ["#Publication", "Publication"],
  ["#Skill&sertification", "Skill & Certification"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-black">Portofolio</div>

        <nav className="hidden md:block">
          <ul className="flex space-x-8">
            {links.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="text-gray-700 font-bold hover:text-yellow-400 hover:border-b-2 hover:border-yellow-400 transition-all duration-300">{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="md:hidden focus:outline-none">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>

      <div className={`${open ? "" : "hidden"} md:hidden bg-white px-6`}>
        {links.map(([href, label]) => (
          <a key={href} href={href} className="block py-2 text-gray-700 font-bold hover:bg-blue-100 transition-all duration-300">{label}</a>
        ))}
      </div>
    </header>
  );
}
