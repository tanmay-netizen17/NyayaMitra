// ─────────────────────────────────────────────
// NyayaMitra+ | useClipboard.js
// Copy-to-clipboard with transient feedback
// ─────────────────────────────────────────────

import { useState } from "react";

/**
 * Returns { copied, copy }
 * copy(text) – copies text and sets `copied = true` for 2 s
 */
export function useClipboard() {
  const [copied, setCopied] = useState(false);

  const copy = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return { copied, copy };
}
