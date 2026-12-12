// Paste your Google Apps Script web app URL here after deploying Code.gs (see README.md).
// While this is empty the site runs in DEMO MODE: registrations are kept only in this browser.
window.APP_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbxUtNRH1gtGkEbjrNJjUSCntT50B_iZawqJfKnZn5hcowTbUy7cowS7Rumt3ErZgGxM/exec",

  // Starter workshop, now on the front page (index.html).
  // WORKSHOP_STATUS: "open" shows the registration form on the front page, "soon" and "closed" show a notice instead.
  WORKSHOP_STATUS: "open",

  // Workshop slots that registrants choose from. Each label is stored as-is in the "Preferred slot" column
  // of the Workshop tab, so to change a time just edit the label here (no Apps Script redeploy needed).
  // Leave the list empty to hide the slot question.
  WORKSHOP_SLOTS: [
    "Sat 26 Dec · 6:00–8:00 PM IST",
    "Sun 27 Dec · 10:00 AM–12:00 PM IST",
    "Sun 27 Dec · 6:00–8:00 PM IST"
  ],
  // ₹299 payment-page link (for example a Razorpay Payment Page). When set, a "Pay ₹299" step appears after registering.
  PAY_URL: "",

  // Contact email shown on the workshop and policy pages. Fill this in before going live.
  CONTACT_EMAIL: "",

  // Your Google Form link for post-webinar feedback. The homepage "Give feedback" buttons open it.
  // While this is empty, those buttons stay hidden.
  FEEDBACK_URL: ""
};
