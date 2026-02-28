// ─────────────────────────────────────────────
// NyayaMitra+ | LoadingSpinner.jsx
// Full-screen loading indicator
// ─────────────────────────────────────────────

export default function LoadingSpinner({ text = "Analyzing your situation..." }) {
  return (
    <div className="loading-screen">
      <div className="loading-ring" />
      <div className="loading-text">{text}</div>
      <div className="loading-dots">
        <span /><span /><span />
      </div>
    </div>
  );
}
