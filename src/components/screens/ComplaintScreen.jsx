// ─────────────────────────────────────────────
// NyayaMitra+ | ComplaintScreen.jsx
// Editable complaint letter with share/download
// ─────────────────────────────────────────────

import BackButton    from "../shared/BackButton";
import NalsaBanner   from "../shared/NalsaBanner";
import { useClipboard }  from "../../hooks/useClipboard";
import { downloadAsText, whatsappShareUrl } from "../../utils/helpers";

export default function ComplaintScreen({ t, complaint, setComplaint, onBack }) {
  const { copied, copy } = useClipboard();

  return (
    <div className="screen-pad animate-fade-up">
      <BackButton label={t.back} onClick={onBack} />
      <div className="screen-title">{t.generateTitle}</div>

      <textarea
        className="complaint-textarea"
        value={complaint}
        onChange={(e) => setComplaint(e.target.value)}
      />

      <div className="edit-hint">
        {t.editHint || "✏️ Edit the fields in [brackets] with your actual details before sending."}
      </div>

      <div className="complaint-actions">
        {/* WhatsApp */}
        <button
          className="whatsapp-btn"
          onClick={() => window.open(whatsappShareUrl(complaint), "_blank")}
        >
          📤 WhatsApp
        </button>

        {/* Download */}
        <button
          className="download-btn"
          onClick={() => downloadAsText(complaint, "nyayamitra_complaint.txt")}
        >
          ⬇️ {t.download || "Download"}
        </button>

        {/* Copy */}
        <button className="copy-btn" onClick={() => copy(complaint)}>
          {copied ? (t.copied || "Copied!") : (t.copy || "Copy")}
        </button>
      </div>

      <NalsaBanner
        title={t.freeAid   || "Free Legal Aid Available"}
        subtitle={t.nalsaLine || "NALSA Helpline: 15100 · Available Mon–Sat"}
      />
    </div>
  );
}
