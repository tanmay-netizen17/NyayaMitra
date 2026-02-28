// ─────────────────────────────────────────────
// NyayaMitra+ | helpers.js
// Pure utility functions
// ─────────────────────────────────────────────

/**
 * Returns a WhatsApp share URL for a given text
 * @param {string} text
 * @returns {string} URL
 */
export function whatsappShareUrl(text) {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

/**
 * Generates a downloadable text blob and triggers a browser download.
 * In production this would use a PDF library.
 * @param {string} content
 * @param {string} filename
 */
export function downloadAsText(content, filename = "complaint.txt") {
  const blob = new Blob([content], { type: "text/plain" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Formats a confidence number into a human-readable label.
 * @param {number} score  0–100
 * @returns {string}
 */
export function confidenceLabel(score) {
  if (score >= 95) return "Very High";
  if (score >= 85) return "High";
  if (score >= 70) return "Moderate";
  return "Consult Lawyer";
}

/**
 * Returns the CSS colour for a confidence score.
 * @param {number} score
 * @returns {string} hex colour
 */
export function confidenceColor(score) {
  if (score >= 85) return "#7BED9F";
  if (score >= 70) return "#FFC300";
  return "#FF4757";
}
