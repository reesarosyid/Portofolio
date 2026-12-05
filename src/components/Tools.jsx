"use client";

import tools from "../data/dataTool.json";
import Marquee from "./Marquee";

function tool(item, hidden) {
  const box = "group flex min-h-[3.25rem] items-center gap-3 rounded-lg border border-line bg-surface/70 px-4 py-3 hover:border-accent motion-safe:transition motion-safe:hover:-translate-y-1";
  const body = (
    <>
      {item.logo && <img src={item.logo} alt="" className="h-6 w-6 object-contain opacity-60 brightness-0 invert group-hover:opacity-100" />}
      <span className="whitespace-nowrap text-sm text-muted group-hover:text-accent">{item.name}</span>
    </>
  );
  return item.link ? (
    <a href={item.link} target="_blank" rel="noreferrer" tabIndex={hidden ? -1 : undefined} className={box}>{body}</a>
  ) : (
    <div className={box}>{body}</div>
  );
}

export default function Tools() {
  return (
    <div className="mt-12">
      <h3 className="mb-4 text-xl font-semibold">Tools</h3>
      <Marquee items={tools} rows={2} render={tool} />
    </div>
  );
}
