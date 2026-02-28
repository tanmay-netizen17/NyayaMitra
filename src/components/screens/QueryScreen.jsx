// ─────────────────────────────────────────────
// NyayaMitra+ | QueryScreen.jsx
// Voice + text input for user's situation
// ─────────────────────────────────────────────

import { useRef }            from "react";
import BackButton            from "../shared/BackButton";
import { useVoiceInput }     from "../../hooks/useVoiceInput";
import { DOMAINS }           from "../../data/constants";

export default function QueryScreen({ t, domain, query, setQuery, onAnalyze, onBack }) {
  const textRef = useRef(null);

  const { isListening, toggle: toggleMic } = useVoiceInput((transcribed) => {
    setQuery(transcribed);
  }, domain);

  const domainInfo = DOMAINS.find((d) => d.id === domain);

  return (
    <div className="screen-pad animate-fade-up">
      <BackButton label={t.back} onClick={onBack} />

      {/* Domain badge */}
      {domainInfo && (
        <div className="query-domain-badge">
          {domainInfo.icon} {domainInfo.label}
        </div>
      )}

      <div className="screen-title">{t.tellUs}</div>

      {/* Voice button */}
      <button
        className={`voice-btn ${isListening ? "listening" : ""}`}
        onClick={toggleMic}
      >
        <span className="mic-icon">{isListening ? "🔴" : "🎙️"}</span>
        {isListening ? (t.listeningLabel || "Listening... (tap to stop)") : t.speak}
      </button>

      <div className="divider">OR</div>

      {/* Text input */}
      <textarea
        ref={textRef}
        className="text-input"
        placeholder={t.type}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button
        className="analyze-btn"
        onClick={onAnalyze}
        disabled={!query.trim()}
      >
        {t.analyze} ⚡
      </button>
    </div>
  );
}
