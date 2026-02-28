// ─────────────────────────────────────────────
// NyayaMitra+ | constants.js
// App-wide constants: languages, domains
// ─────────────────────────────────────────────

export const LANGUAGES = [
  { code: "en", label: "English",  native: "English"    },
  { code: "hi", label: "Hindi",    native: "हिन्दी"       },
  { code: "mr", label: "Marathi",  native: "मराठी"        },
  { code: "ta", label: "Tamil",    native: "தமிழ்"        },
  { code: "te", label: "Telugu",   native: "తెలుగు"       },
  { code: "bn", label: "Bengali",  native: "বাংলা"        },
  { code: "gu", label: "Gujarati", native: "ગુજરાતી"      },
  { code: "kn", label: "Kannada",  native: "ಕನ್ನಡ"        },
];

export const DOMAINS = [
  { id: "labour",   icon: "⚒️",  label: "Labour / Wage Dispute", color: "#FF6B35" },
  { id: "tenant",   icon: "🏠",  label: "Tenant Rights",          color: "#4ECDC4" },
  { id: "domestic", icon: "🛡️", label: "Domestic Violence",      color: "#FF4757" },
  { id: "consumer", icon: "🛒",  label: "Consumer Complaint",     color: "#FFC300" },
  { id: "rti",      icon: "📋",  label: "RTI Filing",             color: "#7BED9F" },
];

export const NAV_ITEMS = [
  { icon: "🏠", label: "Home",       screen: "home"      },
  { icon: "⚖️", label: "Rights",     screen: "domain"    },
  { icon: "📄", label: "Complaints", screen: "complaint" },
  { icon: "🏛️", label: "Legal Aid",  screen: "aid"       },
];

export const HELPLINES = {
  nalsa:    { label: "NALSA Free Legal Aid",    number: "15100"         },
  women:    { label: "Women Helpline",           number: "181"           },
  child:    { label: "Childline",                number: "1098"          },
  consumer: { label: "Consumer Helpline",        number: "1800-11-4000"  },
  labour:   { label: "Labour Helpline",          number: "1800-11-8001"  },
  police:   { label: "Police Emergency",         number: "112"           },
};
