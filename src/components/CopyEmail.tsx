"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex flex-col bg-ink p-6">
      <span className="t-label !text-[#a39d91]">Email</span>
      <a href={`mailto:${email}`} className="mt-3 break-all text-lg hover:text-[#e2643c]">
        {email}
      </a>
      <button
        type="button"
        className="mt-3 self-start font-mono text-xs uppercase tracking-[0.12em] text-[#a39d91] hover:text-paper"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          } catch {
            window.location.href = `mailto:${email}`;
          }
        }}
      >
        <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
      </button>
    </div>
  );
}
