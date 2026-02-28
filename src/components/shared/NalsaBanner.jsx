// ─────────────────────────────────────────────
// NyayaMitra+ | NalsaBanner.jsx
// Reusable NALSA / legal aid info banner
// ─────────────────────────────────────────────

export default function NalsaBanner({ title, subtitle, style }) {
  return (
    <div className="nalsa-banner" style={style}>
      <span>🏛️</span>
      <div>
        {title && <div className="nalsa-title">{title}</div>}
        <div className="nalsa-sub">{subtitle}</div>
      </div>
    </div>
  );
}
