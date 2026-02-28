// ─────────────────────────────────────────────
// NyayaMitra+ | ResultScreen.jsx
// Displays AI legal analysis: right, law, steps, confidence
// ─────────────────────────────────────────────

import BackButton from "../shared/BackButton";
import { confidenceColor } from "../../utils/helpers";

export default function ResultScreen({ t, result, onBack, onGenerateComplaint }) {
  if (!result) return null;

  return (
    <div className="screen-pad animate-fade-up">
      <BackButton label={t.back} onClick={onBack} />
      <div className="screen-title" style={{ color: "#7BED9F" }}>
        {t.rightsFound || "✅ Your Rights Found"}
      </div>

      {/* Right */}
      <div className="result-card" style={{ borderColor: "rgba(255,107,0,0.2)" }}>
        <div className="result-card-header" style={{ color: "#FF8C42" }}>
          <span>⚖️</span> {t.yourRight}
        </div>
        <div className="result-card-body" style={{ fontSize: "16px", fontWeight: "600", color: "#E8EAF0" }}>
          {result.right}
        </div>
      </div>

      {/* Law */}
      <div className="result-card">
        <div className="result-card-header" style={{ color: "#4ECDC4" }}>
          <span>📚</span> {t.relevantLaw}
        </div>
        <div className="result-card-body">{result.law}</div>
      </div>

      {/* Steps */}
      <div className="result-card">
        <div className="result-card-header" style={{ color: "#FFC300" }}>
          <span>📋</span> {t.whatToDo}
        </div>
        <ul className="step-list">
          {result.steps.map((step, i) => (
            <li key={i} className="step-item">
              <div className="step-num">{i + 1}</div>
              <div className="result-card-body" style={{ margin: 0 }}>{step}</div>
            </li>
          ))}
        </ul>
      </div>

      {/* Confidence */}
      <div className="result-card">
        <div className="result-card-header" style={{ color: "#7BED9F" }}>
          <span>🤖</span> {t.confidence}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "22px", fontWeight: "700", color: confidenceColor(result.confidence) }}>
            {result.confidence}%
          </span>
          <span style={{ fontSize: "11px", color: "#607080" }}>{t.aiVerified || "AI Verified"}</span>
        </div>
        <div className="confidence-bar-bg" style={{ marginTop: "8px" }}>
          <div className="confidence-bar-fill" style={{ width: `${result.confidence}%` }} />
        </div>
      </div>

      {/* Actions */}
      <div className="action-row">
        <button className="action-btn btn-primary" onClick={onGenerateComplaint}>
          {t.generateComplaint}
        </button>
        <button className="action-btn btn-secondary">
          {t.findAid}
        </button>
      </div>
    </div>
  );
}
