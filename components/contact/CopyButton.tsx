"use client";

import { useEffect, useRef, useState } from "react";

export default function CopyButton({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — leave button silent rather than faking success.
    }
  };

  return (
    <span className="inline-flex items-center">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={label}
        className="min-h-[36px] rounded-full border border-tb-gold/60 bg-tb-paper px-3.5 py-1 text-micro smallcaps tracking-[0.14em] text-tb-ink/80 transition-[border-color,color] duration-[160ms] ease-tb hover:border-tb-maroon hover:text-tb-maroon"
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? `${label} copied.` : ""}
      </span>
    </span>
  );
}
