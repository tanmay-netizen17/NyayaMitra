// ─────────────────────────────────────────────
// NyayaMitra+ | DomainScreen.jsx
// Domain selection (5 legal areas)
// ─────────────────────────────────────────────

import BackButton  from "../shared/BackButton";
import NalsaBanner from "../shared/NalsaBanner";
import { DOMAINS } from "../../data/constants";

export default function DomainScreen({ t, selectedDomain, onSelect, onBack }) {
  return (
    <div className="screen-pad animate-fade-up">
      <BackButton label={t.back} onClick={onBack} />
      <div className="screen-title">{t.chooseArea}</div>

      <div className="domain-grid">
        {DOMAINS.map((d) => (
          <div
            key={d.id}
            className={`domain-card ${selectedDomain === d.id ? "active" : ""}`}
            onClick={() => onSelect(d.id)}
          >
            <div className="domain-icon" style={{ background: d.color + "22" }}>
              {d.icon}
            </div>
            <div className="domain-label">{d.label}</div>
            <div className="domain-arrow">›</div>
          </div>
        ))}
      </div>

      <NalsaBanner subtitle={t.nalsa || "All information is backed by actual Indian laws and NALSA guidelines."} style={{ marginTop: "20px" }} />
    </div>
  );
}
