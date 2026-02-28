// ─────────────────────────────────────────────
// NyayaMitra+ | HomeScreen.jsx
// Landing / hero screen
// ─────────────────────────────────────────────

export default function HomeScreen({ t, onStart }) {
  const features = [
    { icon: "🎙️", title: t.voiceFirst    || "Voice-First",      desc: t.voiceFirstDesc    || "Speak in your language, no typing needed" },
    { icon: "⚖️", title: t.situationBased || "Situation-Based", desc: t.situationDesc     || "Tell us what happened — we find the law"  },
    { icon: "📄", title: t.autoComplaint  || "Auto-Complaint",  desc: t.autoComplaintDesc || "Generate legal letters in one tap"         },
  ];

  return (
    <div>
      {/* Hero */}
      <div className="hero">
        <div className="hero-badge">🇮🇳 Powered by AI · 22 Languages</div>

        <h1>
          <span className="hero-accent">न्याय</span> for Every Indian
        </h1>
        <h1 style={{ marginTop: "-6px" }}>{t.tagline}</h1>
        <p>{t.sub}</p>

        {/* Stats */}
        <div className="stats-row">
          <div className="stat">
            <div className="stat-num">1500+</div>
            <div className="stat-label">{t.lawsCovered || "Laws Covered"}</div>
          </div>
          <div className="stat">
            <div className="stat-num">22</div>
            <div className="stat-label">{t.languages || "Languages"}</div>
          </div>
          <div className="stat">
            <div className="stat-num">{t.alwaysFree || "Free"}</div>
            <div className="stat-label">{t.always || "Always"}</div>
          </div>
        </div>

        <button className="cta-btn" onClick={onStart}>
          {t.start} →
        </button>

        <div className="trust-row">
          <div className="trust-badge">✅ {t.noLoginRequired || "No Login Required"}</div>
          <div className="trust-badge">🔒 {t.dataPrivate     || "Your Data is Private"}</div>
          <div className="trust-badge">🤝 {t.nalsaAligned    || "NALSA Aligned"}</div>
        </div>
      </div>

      {/* Feature cards */}
      <div style={{ padding: "0 20px 24px" }}>
        {features.map((f, i) => (
          <div key={i} className="feature-card">
            <div className="feature-icon">{f.icon}</div>
            <div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-desc">{f.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
