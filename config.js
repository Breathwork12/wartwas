// Wartwas Test-App: Einstellungen für den Feldtest.
// Nur diese Datei muss vor dem Teststart angepasst werden.
window.WW_CONFIG = {
  // Version erscheint in jedem Messpunkt. Bei jeder Änderung an Inhalten oder App erhöhen.
  appVersion: 'mvp-0.1.12',

  // Adresse, an die Messpunkte als JSON geschickt werden (POST).
  // Leer lassen: Messpunkte werden nur lokal gespeichert und lassen sich unter #/debug exportieren.
  analyticsUrl: '',

  // Öffentliche Adresse der App, wird für geteilte Quiz-Karten benutzt.
  // Leer lassen: es wird die aktuelle Adresse verwendet.
  publicUrl: 'https://breathwork12.github.io/wartwas/',

  // Kurze Umfrage: erscheint nach „Bus ist da“, sobald so viele Sessions abgeschlossen sind (einmalig).
  // Tester können sie außerdem jederzeit unter Profil → „Feedback geben“ ausfüllen.
  surveyAfterSessions: 1,

  // Ohne analyticsUrl schicken Tester ihre Antworten selbst ab: an diese Adresse per Mail,
  // oder leer lassen, dann öffnet sich das Teilen-Menü des Handys (z. B. WhatsApp an dich).
  feedbackEmail: '',

  // Minuten für die drei Zeitkacheln (Bus-Countdown). bits = Bits zum Start, weitere holt sich der Nutzer mit „Noch ein Bit“.
  timeSlots: [
    { id: 'kurz', label: '1–3', minutes: 2, bits: 1 },
    { id: 'mittel', label: '4–6', minutes: 5, bits: 1 },
    { id: 'lang', label: '8–10', minutes: 9, bits: 1 }
  ]
};
