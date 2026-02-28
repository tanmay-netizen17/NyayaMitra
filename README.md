# ⚖️ NyayaMitra+
> *Justice simplified. Rights empowered.*

AI-powered multilingual legal simplification assistant for India's underserved citizens.
Built for **SocialImpactAI Hackathon** · Sponsored by **System+**

---

## 🗂️ Folder Structure

```
nyayamitra/
├── index.html                        # App shell
├── package.json
├── vite.config.js
│
├── public/                           # Static assets (favicon, PWA icons)
│
└── src/
    ├── main.jsx                      # React DOM entry point
    ├── App.jsx                       # Root component — wires everything
    │
    ├── components/
    │   ├── layout/
    │   │   ├── Header.jsx            # Sticky top bar + language switcher
    │   │   └── BottomNav.jsx         # Fixed bottom navigation
    │   │
    │   ├── screens/
    │   │   ├── HomeScreen.jsx        # Landing / hero
    │   │   ├── DomainScreen.jsx      # 5-domain selection
    │   │   ├── QueryScreen.jsx       # Voice + text input
    │   │   ├── ResultScreen.jsx      # AI legal analysis output
    │   │   └── ComplaintScreen.jsx   # Editable complaint letter
    │   │
    │   └── shared/
    │       ├── BackButton.jsx        # Reusable back navigation
    │       ├── LoadingSpinner.jsx    # Full-screen loader
    │       └── NalsaBanner.jsx       # NALSA / legal aid callout
    │
    ├── data/
    │   ├── constants.js              # LANGUAGES, DOMAINS, NAV_ITEMS, HELPLINES
    │   ├── translations.js           # UI strings for en / hi (+ more)
    │   ├── legalResponses.js         # Demo AI responses per domain
    │   └── complaintTemplates.js     # Complaint letter templates
    │
    ├── hooks/
    │   ├── useAppState.js            # Central state management
    │   ├── useVoiceInput.js          # Voice recognition (demo / Whisper)
    │   └── useClipboard.js           # Copy-to-clipboard with feedback
    │
    ├── services/
    │   └── legalService.js           # Bridges UI ↔ Antigravity (Claude API)
    │
    ├── prompts/
    │   └── systemPrompt.js           # Master system prompt for Antigravity AI
    │
    ├── styles/
    │   ├── globals.css               # CSS variables, reset, animations
    │   └── components.css            # All component class definitions
    │
    └── utils/
        └── helpers.js                # whatsappShareUrl, downloadAsText, confidenceColor
```

---

## 🚀 Quick Start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # Production build → dist/
```

---

## 🤖 AI Backend (Antigravity)

The system prompt in `src/prompts/systemPrompt.js` is the master instruction set for the AI.

To enable live AI:
1. Open `src/services/legalService.js`
2. Set `const USE_DEMO = false;`
3. Ensure `ANTHROPIC_API_KEY` is available in your environment (handled by proxy)

The service calls `claude-sonnet-4-20250514` via the Anthropic `/v1/messages` endpoint.

---

## 🌐 Phase 1 Domains

| Domain             | Key Law                          | Authority              |
|--------------------|----------------------------------|------------------------|
| Labour/Wages       | Payment of Wages Act 1936        | Labour Commissioner    |
| Tenant Rights      | Rent Control Act (state)         | Rent Controller        |
| Domestic Violence  | PWDVA 2005                       | Protection Officer     |
| Consumer Complaint | Consumer Protection Act 2019     | Consumer Commission    |
| RTI Filing         | Right to Information Act 2005    | Public Info Officer    |

---

## 🛡️ Ethical Guardrails

- No harmful advice
- All responses cite actual Indian law
- Escalates to NALSA (15100) for complex cases
- Privacy-first: no login, no personal data stored
- Mental health sensitivity for domestic violence cases

---

## 📊 Impact Targets

| Timeline  | Target                                  |
|-----------|-----------------------------------------|
| 6 months  | 1 lakh users · 94% AI accuracy          |
| 1 year    | 10 lakh users · NALSA integration       |

---

*Built with 💛 for every Indian who deserves justice.*
*"Justice should not depend on English fluency."*
