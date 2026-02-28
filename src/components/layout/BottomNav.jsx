// ─────────────────────────────────────────────
// NyayaMitra+ | BottomNav.jsx
// Fixed bottom navigation bar
// ─────────────────────────────────────────────

import { NAV_ITEMS } from "../../data/constants";

export default function BottomNav({ screen, setScreen, t }) {
  return (
    <div className="bottom-nav">
      {NAV_ITEMS.map((nav) => (
        <div
          key={nav.screen}
          className="nav-item"
          onClick={() => nav.screen !== "aid" && setScreen(nav.screen)}
        >
          <div className={`nav-icon ${screen === nav.screen ? "active" : ""}`}>{nav.icon}</div>
          <div className={`nav-label ${screen === nav.screen ? "active" : ""}`}>
            {nav.screen === "home" ? (t.home || nav.label) : nav.label}
          </div>
        </div>
      ))}
    </div>
  );
}
