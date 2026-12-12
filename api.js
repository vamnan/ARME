// Talks to the Google Apps Script backend, or to localStorage in demo mode.
(function () {
  var API_URL = (window.APP_CONFIG && window.APP_CONFIG.API_URL || "").trim();
  var DEMO_KEY = "webinar_demo_registrations";
  var DEMO_SURVEY_KEY = "webinar_demo_survey";
  var DEMO_WORKSHOP_KEY = "workshop_demo_registrations";
  var demo = !API_URL;

  function demoRead(key) {
    try { return JSON.parse(localStorage.getItem(key || DEMO_KEY) || "[]"); } catch (e) { return []; }
  }
  function demoWrite(rows, key) {
    try { localStorage.setItem(key || DEMO_KEY, JSON.stringify(rows)); } catch (e) {}
  }

  // One survey response per email, as on the server: a later response replaces the earlier one.
  function demoSurvey(data) {
    var rows = demoRead(DEMO_SURVEY_KEY);
    var email = String(data.email).trim().toLowerCase();
    var row = Object.assign({}, data, {
      timestamp: new Date().toISOString(),
      email: email,
      usefulness: Number(data.usefulness) || 0,
      waitlist: data.waitlist === true && data.waitlistConsent === true
    });
    delete row.type; delete row.website; delete row.waitlistConsent;
    var i = rows.findIndex(function (r) { return String(r.email).toLowerCase() === email; });
    if (i !== -1) { rows[i] = row; demoWrite(rows, DEMO_SURVEY_KEY); return { ok: true, updated: true }; }
    rows.push(row);
    demoWrite(rows, DEMO_SURVEY_KEY);
    return { ok: true };
  }

  async function submit(data) {
    if (demo) {
      if (data.type === "survey") return demoSurvey(data);
      // Workshop sign-ups live in their own list, as they do in their own sheet tab on the server.
      var key = data.type === "workshop" ? DEMO_WORKSHOP_KEY : DEMO_KEY;
      var rows = demoRead(key);
      var email = String(data.email).toLowerCase();
      var at = rows.findIndex(function (r) { return String(r.email).toLowerCase() === email; });
      if (at !== -1) {
        // As on the server: a repeat workshop sign-up with a slot updates that person's slot.
        if (data.type === "workshop" && data.slot) {
          rows[at].slot = data.slot;
          demoWrite(rows, key);
          return { ok: true, duplicate: true, slotUpdated: true };
        }
        return { ok: true, duplicate: true };
      }
      rows.push(Object.assign({ timestamp: new Date().toISOString() }, data));
      demoWrite(rows, key);
      return { ok: true };
    }
    // text/plain keeps this a "simple" request, so the browser skips the CORS preflight Apps Script can't answer.
    var res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(data)
    });
    return res.json();
  }

  async function list(adminKey) {
    if (demo) return { ok: true, rows: demoRead(), workshop: demoRead(DEMO_WORKSHOP_KEY), survey: demoRead(DEMO_SURVEY_KEY) };
    var res = await fetch(API_URL + "?action=list&key=" + encodeURIComponent(adminKey));
    return res.json();
  }

  window.RegAPI = {
    demo: demo,
    submit: submit,
    list: list,
    seedDemo: function (rows, survey) {
      demoWrite(demoRead().concat(rows));
      if (survey) demoWrite(demoRead(DEMO_SURVEY_KEY).concat(survey), DEMO_SURVEY_KEY);
    },
    clearDemo: function () { demoWrite([]); demoWrite([], DEMO_SURVEY_KEY); demoWrite([], DEMO_WORKSHOP_KEY); }
  };
})();
