"use client";

import { useState } from "react";

export default function CopyExample({ text }: { text: string }) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied");
    } catch {
      setStatus("Select and copy the text below.");
    }
  }

  return (
    <div className="mt-4 rounded-xl border border-line bg-canvas-raised p-4">
      <div className="mb-3 flex items-center gap-3 text-sm">
        <button type="button" className="text-link font-bold" onClick={copy}>Copy example</button>
        <span role="status">{status}</span>
      </div>
      <pre className="whitespace-pre-wrap font-mono text-sm text-cream"><code>{text}</code></pre>
    </div>
  );
}
