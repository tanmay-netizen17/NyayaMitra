// ─────────────────────────────────────────────
// NyayaMitra+ | Header.jsx
// Sticky top bar with logo + language switcher
// ─────────────────────────────────────────────

import { LANGUAGES } from "../../data/constants";

export default function Header({ selectedLang, setSelectedLang, showLangMenu, setShowLangMenu }) {
  const currentLang = LANGUAGES.find((l) => l.code === selectedLang);

  return (
    <div className="header">
      {/* Logo */}
      <div className="logo">
        <div className="logo-icon">⚖️</div>
        <div>
          <div className="logo-text">NyayaMitra+</div>
          <div className="logo-sub">by SocialImpactAI</div>
        </div>
      </div>

      {/* Language selector */}
      <div style={{ position: "relative" }}>
        <button className="lang-btn" onClick={() => setShowLangMenu(!showLangMenu)}>
          🌐 {currentLang?.native}
        </button>

        {showLangMenu && (
          <div className="lang-dropdown">
            {LANGUAGES.map((l) => (
              <div
                key={l.code}
                className={`lang-option ${selectedLang === l.code ? "active" : ""}`}
                onClick={() => { setSelectedLang(l.code); setShowLangMenu(false); }}
              >
                <span>{l.native}</span>
                {selectedLang === l.code && <span>✓</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
