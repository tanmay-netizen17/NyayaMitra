// ─────────────────────────────────────────────
// NyayaMitra+ | legalResponses.js
// Demo AI responses per domain
// ─────────────────────────────────────────────

export const DEMO_RESPONSES = {
  labour: {
    right: "Right to Fair Wages & Payment on Time",
    law: "Payment of Wages Act, 1936 | Minimum Wages Act, 1948 | POSH Act, 2013",
    steps: [
      "File a complaint with the Labour Commissioner in your district",
      "Send a legal notice to your employer via registered post",
      "Approach Labour Court if wages withheld for more than 2 months",
      "You can claim up to 10x the withheld amount as compensation",
    ],
    confidence: 94,
  },
  tenant: {
    right: "Right to Peaceful Enjoyment of Rented Premises",
    law: "Rent Control Act (State-specific) | Transfer of Property Act, 1882",
    steps: [
      "No landlord can evict without a court order",
      "Give written notice to landlord demanding resolution",
      "File complaint with Rent Controller/Court in your district",
      "Police can intervene if forceful eviction is attempted",
    ],
    confidence: 91,
  },
  domestic: {
    right: "Right to Protection from Domestic Violence",
    law: "Protection of Women from Domestic Violence Act, 2005 | IPC Section 498A",
    steps: [
      "Contact the nearest Protection Officer (available in every district)",
      "File FIR at the nearest police station",
      "Seek emergency shelter at One Stop Centre (Sakhi Centre)",
      "Get a Protection Order from Magistrate Court within 3 days",
    ],
    confidence: 97,
  },
  consumer: {
    right: "Right to Redressal for Defective Goods/Services",
    law: "Consumer Protection Act, 2019 | Consumer Protection (E-Commerce) Rules, 2020",
    steps: [
      "File complaint on consumerhelpline.gov.in or call 1800-11-4000",
      "Send demand notice to seller/company within 2 years of purchase",
      "File case in District Consumer Commission (up to ₹50 lakh disputes)",
      "No lawyer needed for claims below ₹5 lakh",
    ],
    confidence: 89,
  },
  rti: {
    right: "Right to Information from any Government Body",
    law: "Right to Information Act, 2005",
    steps: [
      "Write RTI application in simple language (no format needed)",
      "Pay ₹10 fee via postal order or online at rtionline.gov.in",
      "Information must be provided within 30 days",
      "Appeal to First Appellate Authority if information is denied",
    ],
    confidence: 98,
  },
};

/** Demo voice queries per domain used to simulate voice recognition */
export const DEMO_VOICE_QUERIES = {
  labour:   "My employer has not paid my salary for 3 months",
  tenant:   "My landlord is threatening to throw me out without notice",
  domestic: "My husband is physically abusing me",
  consumer: "I bought a phone that stopped working in 2 weeks",
  rti:      "I want to know the status of my ration card application",
};
