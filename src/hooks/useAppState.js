// ─────────────────────────────────────────────
// NyayaMitra+ | useAppState.js
// Central app state hook
// ─────────────────────────────────────────────

import { useState } from "react";

/**
 * Manages top-level navigation and shared state for NyayaMitra+
 * Screens: home | domain | query | result | complaint
 */
export function useAppState() {
  const [screen,         setScreen]         = useState("home");
  const [selectedLang,   setSelectedLang]   = useState("en");
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [query,          setQuery]          = useState("");
  const [result,         setResult]         = useState(null);
  const [complaint,      setComplaint]      = useState("");
  const [isLoading,      setIsLoading]      = useState(false);
  const [showLangMenu,   setShowLangMenu]   = useState(false);

  const reset = () => {
    setScreen("home");
    setSelectedDomain(null);
    setQuery("");
    setResult(null);
    setComplaint("");
    setIsLoading(false);
  };

  return {
    screen, setScreen,
    selectedLang, setSelectedLang,
    selectedDomain, setSelectedDomain,
    query, setQuery,
    result, setResult,
    complaint, setComplaint,
    isLoading, setIsLoading,
    showLangMenu, setShowLangMenu,
    reset,
  };
}
