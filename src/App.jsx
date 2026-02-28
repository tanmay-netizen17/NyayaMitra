// ─────────────────────────────────────────────
// NyayaMitra+ | App.jsx
// Root component — wires state, routing, services
// ─────────────────────────────────────────────

import "./styles/globals.css";
import "./styles/components.css";

import { useAppState }         from "./hooks/useAppState";
import { getTranslations }     from "./data/translations";
import { analyzeSituation, generateComplaint } from "./services/legalService";

import Header          from "./components/layout/Header";
import BottomNav       from "./components/layout/BottomNav";
import HomeScreen      from "./components/screens/HomeScreen";
import DomainScreen    from "./components/screens/DomainScreen";
import QueryScreen     from "./components/screens/QueryScreen";
import ResultScreen    from "./components/screens/ResultScreen";
import ComplaintScreen from "./components/screens/ComplaintScreen";
import LoadingSpinner  from "./components/shared/LoadingSpinner";

export default function App() {
  const state = useAppState();
  const t     = getTranslations(state.selectedLang);

  // ── Handlers ────────────────────────────────

  const handleDomainSelect = (domainId) => {
    state.setSelectedDomain(domainId);
    state.setScreen("query");
  };

  const handleAnalyze = async () => {
    state.setIsLoading(true);
    state.setScreen("result"); // show loading state inside result area
    try {
      const result = await analyzeSituation(state.query, state.selectedDomain, state.selectedLang);
      state.setResult(result);
    } catch (err) {
      console.error("Analysis error:", err);
    } finally {
      state.setIsLoading(false);
    }
  };

  const handleGenerateComplaint = async () => {
    const letter = await generateComplaint(state.selectedDomain, state.query);
    state.setComplaint(letter);
    state.setScreen("complaint");
  };

  // ── Render ──────────────────────────────────

  return (
    <div className="nyaya-app">
      {/* Sticky Header */}
      <Header
        selectedLang={state.selectedLang}
        setSelectedLang={state.setSelectedLang}
        showLangMenu={state.showLangMenu}
        setShowLangMenu={state.setShowLangMenu}
      />

      {/* Scrollable Content */}
      <div className="content pb-safe">

        {state.screen === "home" && (
          <HomeScreen t={t} onStart={() => state.setScreen("domain")} />
        )}

        {state.screen === "domain" && (
          <DomainScreen
            t={t}
            selectedDomain={state.selectedDomain}
            onSelect={handleDomainSelect}
            onBack={() => state.setScreen("home")}
          />
        )}

        {state.screen === "query" && (
          <QueryScreen
            t={t}
            domain={state.selectedDomain}
            query={state.query}
            setQuery={state.setQuery}
            onAnalyze={handleAnalyze}
            onBack={() => state.setScreen("domain")}
          />
        )}

        {state.screen === "result" && (
          state.isLoading
            ? <LoadingSpinner text={t.loading} />
            : <ResultScreen
                t={t}
                result={state.result}
                onBack={() => state.setScreen("query")}
                onGenerateComplaint={handleGenerateComplaint}
              />
        )}

        {state.screen === "complaint" && (
          <ComplaintScreen
            t={t}
            complaint={state.complaint}
            setComplaint={state.setComplaint}
            onBack={() => state.setScreen("result")}
          />
        )}

      </div>

      {/* Fixed Bottom Nav */}
      <BottomNav screen={state.screen} setScreen={state.setScreen} t={t} />
    </div>
  );
}
