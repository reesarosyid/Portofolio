"use client";

import data from "../data/dataCertificate.json";
import { byCertificate } from "../lib/order.mjs";
import Marquee from "./Marquee";

const certificates = byCertificate(data);

function certificate(item, hidden) {
  const Box = item.link ? "a" : "div";
  const link = item.link ? { href: item.link, target: "_blank", rel: "noreferrer", tabIndex: hidden ? -1 : undefined } : {};
  return (
    <Box {...link} className="card flex h-full w-72 items-start gap-3 p-4">
      {item.img_path && <img src={item.img_path} alt="" className="h-10 w-10 shrink-0 rounded-lg bg-white object-contain p-1 grayscale" />}
      <span className="min-w-0">
        <span className="block text-sm font-medium text-ink">{item.title}</span>
        <span className="mt-1 block font-mono text-xs text-muted">{[item.company, item.issued].filter(Boolean).join(" · ")}</span>
        {item.credentialId && <span className="block break-all font-mono text-xs text-muted">ID {item.credentialId}</span>}
      </span>
    </Box>
  );
}

export default function Certifications() {
  return <Marquee items={certificates} seconds={6} render={certificate} />;
}
