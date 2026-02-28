// ─────────────────────────────────────────────
// NyayaMitra+ | BackButton.jsx
// ─────────────────────────────────────────────

export default function BackButton({ label = "← Back", onClick }) {
  return (
    <button className="back-btn" onClick={onClick}>
      {label}
    </button>
  );
}
