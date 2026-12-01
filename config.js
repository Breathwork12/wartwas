// Wartwas Test-App: Einstellungen für den Feldtest.
// Nur diese Datei muss vor dem Teststart angepasst werden.
window.WW_CONFIG = {
  // Version erscheint in jedem Messpunkt. Bei jeder Änderung an Inhalten oder App erhöhen.
  appVersion: 'mvp-0.1.16',

  // Google-Tabelle für das Feedback: die Web-App-Adresse aus Google Apps Script (endet auf /exec).
  // Anleitung: einrichtung/google-tabelle.md. Leer lassen: Tester schicken ihr Feedback selbst ab (siehe feedbackEmail).
  feedbackUrl: 'https://script.google.com/macros/s/AKfycbxB4nerX7Yq19czF4LQYzp1SZ5RDiAtbJPIU52rSjEfWQf97OUeQ462awVs8L7nxbDrnA/exec',

  // Adresse, an die Messpunkte gehen (POST). Hier darf dieselbe Adresse wie bei feedbackUrl stehen,
  // dann landen die Messpunkte im Blatt „Ereignisse“ derselben Tabelle.
  // Leer lassen: Messpunkte werden nur lokal gespeichert und lassen sich unter #/debug exportieren.
  analyticsUrl: 'https://script.google.com/macros/s/AKfycbxB4nerX7Yq19czF4LQYzp1SZ5RDiAtbJPIU52rSjEfWQf97OUeQ462awVs8L7nxbDrnA/exec',

  // Öffentliche Adresse der App, wird für geteilte Quiz-Karten benutzt.
  // Leer lassen: es wird die aktuelle Adresse verwendet.
  publicUrl: 'https://breathwork12.github.io/wartwas/',

  // Nur ohne feedbackUrl: Tester schicken ihre Antworten an diese Adresse per Mail,
  // oder leer lassen, dann öffnet sich das Teilen-Menü des Handys (z. B. WhatsApp an dich).
  feedbackEmail: '',

  // Minuten für die drei Zeitkacheln (Bus-Countdown). bits = Bits zum Start, weitere holt sich der Nutzer per Wischen.
  timeSlots: [
    { id: 'kurz', label: '1–3', minutes: 2, bits: 1 },
    { id: 'mittel', label: '4–6', minutes: 5, bits: 1 },
    { id: 'lang', label: '8–10', minutes: 9, bits: 1 }
  ]
};
