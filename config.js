// Paste your Google Apps Script web app URL here after deploying Code.gs (see README.md).
// While this is empty the site runs in DEMO MODE: registrations are kept only in this browser.
window.APP_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbxUtNRH1gtGkEbjrNJjUSCntT50B_iZawqJfKnZn5hcowTbUy7cowS7Rumt3ErZgGxM/exec",

  // The front page no longer takes registrations (information-only since Dec 2026). Kept for the older pages.
  WORKSHOP_STATUS: "closed",
  // ₹299 payment-page link (for example a Razorpay Payment Page). When set, a "Pay ₹299" step appears after registering.
  PAY_URL: "",

  // ARME WhatsApp group: every "Join" button on the front page opens this link.
  WHATSAPP_URL: "https://chat.whatsapp.com/LxAS6HMD7XsHWfgJI4HHlN",

  // Front-page countdowns. Use the date, time and IST offset, for example "2027-01-10T18:00:00+05:30".
  // Leave empty to show "to be announced" instead of a countdown.
  WORKSHOP1_START: "2026-12-27T18:00:00+05:30",
  NEXT_SERIES_START: "",

  // Contact email shown on the workshop and policy pages. Fill this in before going live.
  CONTACT_EMAIL: "",

  // Your Google Form link for post-webinar feedback. The homepage "Give feedback" buttons open it.
  // While this is empty, those buttons stay hidden.
  FEEDBACK_URL: ""
};
