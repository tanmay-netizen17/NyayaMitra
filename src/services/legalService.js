// ─────────────────────────────────────────────
// NyayaMitra+ | legalService.js
// Bridges UI → AI backend (Antigravity / Claude API)
// In demo mode returns mock data instantly.
// ─────────────────────────────────────────────

import { DEMO_RESPONSES } from "../data/legalResponses";

const USE_DEMO = true; // flip to false when backend is live

/**
 * Analyse a user's situation and return legal guidance.
 *
 * @param {string} query     – user's plain-language description
 * @param {string} domain    – selected domain id
 * @param {string} langCode  – BCP-47 language code for response language
 * @returns {Promise<{right, law, steps, confidence}>}
 */
export async function analyzeSituation(query, domain, langCode = "en") {
  if (USE_DEMO) {
    // Simulate network latency
    await new Promise((r) => setTimeout(r, 2200));
    return DEMO_RESPONSES[domain] || DEMO_RESPONSES.labour;
  }

  // ── Production: call Antigravity (Claude API) ──────────────────
  const systemPrompt = await loadSystemPrompt();

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: systemPrompt,
      messages: [
        {
          role: "user",
          content: `Domain: ${domain}\nLanguage: ${langCode}\nSituation: ${query}\n\nRespond in the NyayaMitra+ JSON format: { right, law, steps: string[], confidence: number }`,
        },
      ],
    }),
  });

  const data  = await response.json();
  const text  = data.content.map((c) => c.text || "").join("");
  const clean = text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}

/**
 * Generate a complaint letter for the given domain.
 * In demo mode returns the local template.
 *
 * @param {string} domain
 * @param {string} situationSummary
 * @returns {Promise<string>}
 */
export async function generateComplaint(domain, situationSummary) {
  if (USE_DEMO) {
    const { COMPLAINT_TEMPLATES } = await import("../data/complaintTemplates");
    return COMPLAINT_TEMPLATES[domain] || COMPLAINT_TEMPLATES.labour;
  }

  // Production: request a personalised letter from Claude
  const systemPrompt = await loadSystemPrompt();

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: systemPrompt,
      messages: [
        {
          role: "user",
          content: `Generate a formal complaint letter for domain "${domain}". Situation: "${situationSummary}". Use [PLACEHOLDER] for personal details. Return plain text, no markdown.`,
        },
      ],
    }),
  });

  const data = await response.json();
  return data.content.map((c) => c.text || "").join("");
}

/** Lazily loads the system prompt markdown */
async function loadSystemPrompt() {
  const mod = await import("../prompts/systemPrompt");
  return mod.SYSTEM_PROMPT;
}
