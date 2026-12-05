"use client";

import { useState } from "react";

export default function CopyEmail({ email }) {
  const [status, setStatus] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      setStatus("Copy failed, please select the address");
    }
    setTimeout(() => setStatus(""), 2500);
  };

  return (
    <>
      <button type="button" onClick={copy} className="btn-ghost">Copy email</button>
      <span aria-live="polite" className="label">{status}</span>
    </>
  );
}
