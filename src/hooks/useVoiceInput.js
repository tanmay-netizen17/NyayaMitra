// ─────────────────────────────────────────────
// NyayaMitra+ | useVoiceInput.js
// Simulates voice input (demo mode).
// Replace with Whisper / Vakyansh in production.
// ─────────────────────────────────────────────

import { useState } from "react";
import { DEMO_VOICE_QUERIES } from "../data/legalResponses";

/**
 * @param {Function} onResult  – called with the transcribed string
 * @param {string}   domain    – active domain id for demo query selection
 */
export function useVoiceInput(onResult, domain) {
  const [isListening, setIsListening] = useState(false);

  const toggle = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    setIsListening(true);

    // Simulate a 2.5 s recognition delay, then return a demo sentence
    setTimeout(() => {
      const demoQuery = DEMO_VOICE_QUERIES[domain] || DEMO_VOICE_QUERIES.labour;
      onResult(demoQuery);
      setIsListening(false);
    }, 2500);
  };

  return { isListening, toggle };
}
