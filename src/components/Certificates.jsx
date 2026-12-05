"use client";

import { useRef } from "react";
import certificates from "../data/dataCertificate.json";

function List({ items }) {
  return (
    <ul className="space-y-4">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3">
          {item.img_path && <img src={item.img_path} alt="" className="h-10 w-10 shrink-0 rounded-lg bg-white object-contain p-1 grayscale" />}
          <div className="min-w-0">
            <a href={item.link || undefined} target="_blank" rel="noreferrer" className="text-sm font-medium underline-offset-4 hover:underline">{item.title}</a>
            <p className="font-mono text-xs text-muted">{[item.company, item.issued, item.credentialId && `ID ${item.credentialId}`].filter(Boolean).join(" · ")}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Certificates() {
  const dialog = useRef(null);

  return (
    <div className="card">
      <h3 className="mb-4 font-semibold">Certifications</h3>
      <List items={certificates.slice(0, 3)} />
      <button type="button" onClick={() => dialog.current.showModal()} className="btn-ghost mt-5">
        View all {certificates.length}
      </button>
      <dialog ref={dialog} aria-labelledby="all-certificates" className="max-h-[80vh] w-[min(36rem,92vw)] overflow-y-auto rounded-xl border border-line bg-surface p-6 text-ink backdrop:bg-black/80 backdrop:backdrop-blur-sm">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h3 id="all-certificates" className="text-lg font-semibold">All certifications</h3>
          <button type="button" onClick={() => dialog.current.close()} className="btn-ghost">Close</button>
        </div>
        <List items={certificates} />
      </dialog>
    </div>
  );
}
