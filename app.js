/* Wartwas Test-App (MVP). Plain JavaScript, kein Build-Schritt.
   Screens: willkommen, setup, start, session, quiz, done, bye, umfrage, bibliothek, karte, debug. */
(function () {
  'use strict';

  const CFG = window.WW_CONFIG;
  const C = window.WW_CONTENT;
  const $app = document.getElementById('app');
  const $toast = document.getElementById('toast');

  // ---------------------------------------------------------------- Daten
  const topicById = Object.fromEntries(C.topics.map((t) => [t.id, t]));
  const seriesById = Object.fromEntries(C.series.map((s) => [s.id, s]));
  const bitById = Object.fromEntries(C.bits.map((b) => [b.id, b]));
  const topicOfBit = (b) => topicById[seriesById[b.series].topic];
  const seriesBits = (sid) => C.bits.filter((b) => b.series === sid).sort((a, b) => a.part - b.part);

  // ---------------------------------------------------------------- Speicher
  const KEY = 'ww_state_v1';
  const EVENTS = 'ww_events_v1';
  const ACTIVE = 'ww_active_v1';
  const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* voll oder gesperrt */ } };
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'id-' + Date.now().toString(36) + Math.random().toString(36).slice(2));

  let S = load(KEY, null);
  if (!S) {
    S = { testerId: uid(), createdAt: new Date().toISOString(), onboarded: false, consent: false, topics: C.topics.map((t) => t.id), modes: { hoeren: true, lesen: true }, done: {}, saved: {}, sessions: [], diary: 0 };
  }
  const persist = () => save(KEY, S);
  persist();

  // Laufende Session (nur im Speicher, plus Merker für Abbruch-Messung)
  let R = null; // { kind, slot, startedAt, busEnd, bits, idx, mode, quiz }
  let pendingSlot = null;

  // ---------------------------------------------------------------- Messung
  function track(name, props) {
    const ev = { id: uid(), t: new Date().toISOString(), tester: S.consent ? S.testerId : null, v: CFG.appVersion, name: name, props: props || {} };
    if (!S.consent && name !== 'card_view' && name !== 'card_cta') return;
    const list = load(EVENTS, []);
    list.push(ev);
    if (list.length > 3000) list.splice(0, list.length - 3000);
    save(EVENTS, list);
    if (CFG.analyticsUrl) {
      const body = JSON.stringify(ev);
      try {
        if (navigator.sendBeacon) navigator.sendBeacon(CFG.analyticsUrl, new Blob([body], { type: 'application/json' }));
        else fetch(CFG.analyticsUrl, { method: 'POST', body: body, headers: { 'Content-Type': 'application/json' }, keepalive: true });
      } catch (e) { /* offline: bleibt lokal */ }
    }
  }

  // ---------------------------------------------------------------- Helfer
  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const go = (route) => { if (location.hash === '#' + route) render(); else location.hash = route; };
  let toastTimer = null;
  function toast(text) {
    $toast.textContent = text; $toast.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { $toast.hidden = true; }, 2400);
  }
  const fmt = (sec) => { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); };
  const dayKey = (d) => { const x = new Date(d); return x.getFullYear() + '-' + (x.getMonth() + 1) + '-' + x.getDate(); };

  const ICON = {
    close: '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M5.5 5.5l11 11M16.5 5.5l-11 11" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    gear: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.8l1.6 2.3 2.7-.6.9 2.6 2.6.9-.6 2.7 2.3 1.6-2.3 1.6.6 2.7-2.6.9-.9 2.6-2.7-.6-1.6 2.3-1.6-2.3-2.7.6-.9-2.6-2.6-.9.6-2.7L2.8 12l2.3-1.6-.6-2.7 2.6-.9.9-2.6 2.7.6z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    bookmark: (on) => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 4h10v16l-5-3.8L7 20z" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    heart: (on) => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    check: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8.5l3 3 7-7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrow: '<svg width="24" height="24" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h9.5M8.5 4L12.5 8l-4 4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    tick: '<svg width="24" height="24" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8.5l3 3 7-7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bus: '<svg width="24" height="24" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 3h10v8.5H3zM3 7.5h10M5 13.5v1M11 13.5v1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    home: 'M4 10.5L12 4l8 6.5V20h-5.5v-5.5h-5V20H4z',
    lib: 'M7 4h10v16l-5-3.8L7 20z',
    prof: 'M15.5 8.5a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0M5 20c.8-3.8 3.6-5.8 7-5.8s6.2 2 7 5.8',
    quiz: 'M12 20.5a8.5 8.5 0 1 0 0-17a8.5 8.5 0 0 0 0 17zM9.6 9.6a2.5 2.5 0 1 1 3.3 2.4c-.6.2-.9.7-.9 1.2v.5M12 16.6v.1',
    share: 'M12 3.5v11M8 7.5l4-4 4 4M7.5 10.5H5.5v10h13v-10h-2',
    hoeren: 'M4 13.5v-2a7 7 0 0 1 14 0v2M4 13.5h3v5H4zM15 13.5h3v5h-3z',
    lesen: 'M11 6.5C9.2 5 6.6 4.6 3.5 5v12c3.1-.4 5.7 0 7.5 1.5M11 6.5c1.8-1.5 4.4-1.9 7.5-1.5v12c-3.1-.4-5.7 0-7.5 1.5M11 6.5v12',
    play: 'M8 5.2v13.6L19 12z',
    pause: 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z'
  };
  const path24 = (d, fill) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="${d}" fill="${fill ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const path22 = (d) => `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="${d}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const topicIcon = (t, size, sw) => `<svg width="${size}" height="${size}" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="${t.icon}" stroke="currentColor" stroke-width="${sw || 1.7}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  function whatti(size, mood) {
    const face = mood === 'staunend'
      ? '<path d="M33 56 Q38 52 44 55" fill="none" stroke="#11201C" stroke-width="2.4" stroke-linecap="round"/><path d="M56 55 Q62 52 67 56" fill="none" stroke="#11201C" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="39" cy="65" rx="5" ry="6.6" fill="#11201C"/><ellipse cx="61" cy="65" rx="5" ry="6.6" fill="#11201C"/><circle cx="40.7" cy="62.8" r="1.6" fill="#fff"/><circle cx="62.7" cy="62.8" r="1.6" fill="#fff"/><ellipse cx="50" cy="78" rx="4.6" ry="5.6" fill="#11201C"/>'
      : '<ellipse cx="40" cy="65" rx="4" ry="5.4" fill="#11201C"/><ellipse cx="60" cy="65" rx="4" ry="5.4" fill="#11201C"/><circle cx="41.3" cy="63.2" r="1.3" fill="#fff"/><circle cx="61.3" cy="63.2" r="1.3" fill="#fff"/><path d="M43 75 Q50 81 57 75" fill="none" stroke="#11201C" stroke-width="3.2" stroke-linecap="round"/>';
    return `<svg width="${size}" height="${Math.round(size * 1.2)}" viewBox="0 0 100 120" role="img" aria-label="Whatti, ein kleines Gehirn mit Gesicht" style="display:block;flex:0 0 auto"><ellipse cx="50" cy="106" rx="24" ry="3.5" fill="#15211e" opacity="0.12"/><path d="M42 86 L40 100 M58 86 L60 100" fill="none" stroke="#C2567A" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="38" cy="101" rx="6.5" ry="3.6" fill="#C2567A"/><ellipse cx="62" cy="101" rx="6.5" ry="3.6" fill="#C2567A"/><path d="M20 72 C8 68 5 52 15 45 C11 32 22 21 35 26 C39 15 53 13 59 22 C67 13 82 17 83 30 C95 32 97 49 89 55 C97 64 90 79 77 78 C73 88 59 90 51 84 C43 91 27 89 25 80 C17 81 13 75 20 72 Z" fill="#F4A3B8"/><path d="M59 22 C67 13 82 17 83 30 C95 32 97 49 89 55 C97 64 90 79 77 78 C73 88 59 90 51 84 C62 80 72 72 76 60 C82 46 74 32 59 22 Z" fill="#E7839F"/><path d="M24 40 C26 33 32 30 38 32" fill="none" stroke="#FCD6E0" stroke-width="4" stroke-linecap="round"/><path d="M51 25 C46 34 55 42 50 52" fill="none" stroke="#C2567A" stroke-width="2.6" stroke-linecap="round"/><path d="M20 52 C25 48 29 54 34 50" fill="none" stroke="#C2567A" stroke-width="2.4" stroke-linecap="round"/><path d="M31 38 C35 35 39 40 44 36" fill="none" stroke="#C2567A" stroke-width="2.4" stroke-linecap="round"/><path d="M60 33 C65 29 70 35 75 31" fill="none" stroke="#C2567A" stroke-width="2.4" stroke-linecap="round"/><path d="M67 47 C72 43 77 49 83 45" fill="none" stroke="#C2567A" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="31" cy="74" rx="5.5" ry="3.2" fill="#D9607F" opacity="0.6"/><ellipse cx="69" cy="74" rx="5.5" ry="3.2" fill="#D9607F" opacity="0.6"/>${face}</svg>`;
  }

  // ---------------------------------------------------------------- Navigation unten
  function navItem(opts) {
    // opts: { label, icon, href?, action?, active?, disabled?, toggle?, fill? }
    const cls = 'nav-item' + (opts.active ? ' active' : '') + (opts.toggle ? ' toggle' : '');
    const inner = `<span class="pill-ic">${opts.raw || path24(opts.icon, opts.active && opts.fill)}</span>${esc(opts.label)}`;
    if (opts.disabled) return `<span class="${cls}" aria-disabled="true" role="button" aria-label="${esc(opts.aria || opts.label)}">${inner}</span>`;
    if (opts.href) return `<a class="${cls}" href="#${opts.href}"${opts.active ? ' aria-current="page"' : ''}>${inner}</a>`;
    return `<button type="button" class="${cls}" data-action="${opts.action}" aria-label="${esc(opts.aria || opts.label)}">${inner}</button>`;
  }
  function navCenter(opts) {
    const inner = `<span class="disc">${opts.icon}</span>${esc(opts.label)}`;
    if (opts.disabled) return `<span class="nav-center" aria-disabled="true" role="button" aria-label="${esc(opts.aria || opts.label)}">${inner}</span>`;
    if (opts.href) return `<a class="nav-center" href="#${opts.href}" aria-label="${esc(opts.aria || opts.label)}">${inner}</a>`;
    return `<button type="button" class="nav-center" data-action="${opts.action}" aria-label="${esc(opts.aria || opts.label)}">${inner}</button>`;
  }
  const tabNav = (active) => `<nav class="nav" aria-label="Hauptnavigation">${navItem({ label: 'Start', icon: ICON.home, href: '/', active: active === 'start', fill: true })}${navItem({ label: 'Bibliothek', icon: ICON.lib, href: '/bibliothek', active: active === 'lib', fill: true })}${navItem({ label: 'Profil', icon: ICON.prof, href: '/setup', active: active === 'prof' })}</nav>`;

  // ---------------------------------------------------------------- Bus-Countdown
  function busHtml() {
    return `<div class="bus" data-bus role="timer"><div class="bus-top"><span class="bus-clock" data-bus-clock>–:––</span><span class="bus-cap" data-bus-cap>bis dein Bus kommt</span></div><div class="bus-track"><div class="bus-road"></div><div class="bus-lane"><div class="bus-car" data-bus-car style="left:0%"><svg width="46" height="26" viewBox="0 0 50 28" fill="none" aria-hidden="true"><rect x="1" y="2" width="46" height="19" rx="5" fill="#ffc23d"/><path d="M41 2h1a5 5 0 0 1 5 5v8h-6z" fill="#f0a91c"/><rect x="5" y="6" width="7" height="6" rx="1.5" fill="#11201c" opacity=".85"/><rect x="14" y="6" width="7" height="6" rx="1.5" fill="#11201c" opacity=".85"/><rect x="23" y="6" width="7" height="6" rx="1.5" fill="#11201c" opacity=".85"/><rect x="33" y="6" width="5" height="12" rx="1.2" fill="#11201c" opacity=".6"/><rect x="1" y="15" width="31" height="2" fill="#0b6b5c"/><circle cx="12" cy="22" r="4.5" fill="#0b0f0e"/><circle cx="37" cy="22" r="4.5" fill="#0b0f0e"/></svg></div></div><div class="bus-stop"><svg width="14" height="40" viewBox="0 0 16 44" fill="none" aria-hidden="true"><path d="M8 14v30" stroke="#8fa39d" stroke-width="2"/><circle cx="8" cy="8" r="7" fill="#ffc23d"/><path d="M5.4 4.5v7M10.6 4.5v7M5.4 8h5.2" stroke="#11201c" stroke-width="1.7" stroke-linecap="round"/></svg>${whatti(32, 'froh')}</div></div></div>`;
  }
  function tickBus() {
    const el = document.querySelector('[data-bus]');
    if (!el || !R || !R.busEnd) return;
    const total = R.busEnd - R.startedAt;
    const left = Math.max(0, R.busEnd - Date.now());
    const pct = Math.min(100, (1 - left / total) * 100);
    const arrived = left <= 0;
    el.classList.toggle('arrived', arrived);
    el.querySelector('[data-bus-clock]').textContent = arrived ? 'Da!' : fmt(left / 1000);
    el.querySelector('[data-bus-cap]').textContent = arrived ? 'Dein Bus ist da' : 'bis dein Bus kommt';
    el.setAttribute('aria-label', arrived ? 'Dein Bus ist da' : 'Noch ' + fmt(left / 1000) + ' bis dein Bus kommt');
    const car = el.querySelector('[data-bus-car]');
    car.style.left = pct + '%'; car.style.transform = 'translateX(-' + pct + '%)';
  }
  setInterval(tickBus, 1000);

  // ---------------------------------------------------------------- Vorlesen
  const Player = {
    bit: null, sentences: [], idx: 0, playing: false, rate: 1, audio: null, supported: 'speechSynthesis' in window,
    load(bit) {
      this.stop();
      this.bit = bit; this.idx = 0; this.playing = false;
      this.sentences = [bit.q].concat(bit.text.join(' ').split(/(?<=[.!?“])\s+/)).filter(Boolean);
      // Audio liegt per Konvention unter audio/<kennung>.mp3. Fehlt die Datei, liest die Gerätestimme vor.
      const a = new Audio(bit.audio || ('audio/' + bit.id + '.mp3'));
      a.preload = 'metadata';
      a.playbackRate = this.rate;
      a.addEventListener('timeupdate', () => this.update());
      a.addEventListener('loadedmetadata', () => this.update());
      a.addEventListener('ended', () => { this.playing = false; this.update(); });
      a.addEventListener('error', () => this.fallback(a));
      this.audio = a;
    },
    fallback(a) {
      if (this.audio !== a) return;
      const wasPlaying = this.playing;
      this.audio = null; this.playing = false;
      if (wasPlaying && this.supported) { this.playing = true; this.speakFrom(0); }
      this.update();
    },
    voice() {
      const vs = speechSynthesis.getVoices().filter((v) => /^de/i.test(v.lang));
      return vs.find((v) => /premium|enhanced|neural|natural/i.test(v.name)) || vs[0] || null;
    },
    speakFrom(i) {
      if (!this.supported) return;
      speechSynthesis.cancel();
      this.idx = Math.max(0, Math.min(i, this.sentences.length - 1));
      const u = new SpeechSynthesisUtterance(this.sentences[this.idx]);
      u.lang = 'de-DE'; u.rate = this.rate;
      const v = this.voice(); if (v) u.voice = v;
      u.onend = () => {
        if (!this.playing) return;
        if (this.idx < this.sentences.length - 1) this.speakFrom(this.idx + 1);
        else { this.playing = false; this.idx = this.sentences.length; this.update(); }
      };
      speechSynthesis.speak(u);
      this.update();
    },
    toggle() {
      if (this.audio) {
        if (this.playing) { this.audio.pause(); this.playing = false; }
        else { const a = this.audio; this.playing = true; const p = a.play(); if (p && p.catch) p.catch(() => this.fallback(a)); }
      } else {
        if (this.playing) { this.playing = false; speechSynthesis.cancel(); }
        else { this.playing = true; this.speakFrom(this.idx >= this.sentences.length ? 0 : this.idx); }
      }
      this.update();
    },
    skip(dir) {
      if (this.audio) { this.audio.currentTime = Math.max(0, Math.min(this.audio.duration || 0, this.audio.currentTime + dir * 15)); return; }
      const n = this.idx + dir;
      if (this.playing) this.speakFrom(n); else { this.idx = Math.max(0, Math.min(n, this.sentences.length - 1)); this.update(); }
    },
    cycleRate() {
      this.rate = this.rate === 1 ? 1.25 : (this.rate === 1.25 ? 1.5 : 1);
      if (this.audio) this.audio.playbackRate = this.rate;
      else if (this.playing) this.speakFrom(this.idx);
      this.update();
    },
    stop() {
      this.playing = false;
      if (this.audio) { this.audio.pause(); }
      if (this.supported) speechSynthesis.cancel();
    },
    progress() {
      if (this.audio) return this.audio.duration ? this.audio.currentTime / this.audio.duration : 0;
      return this.sentences.length ? Math.min(1, this.idx / this.sentences.length) : 0;
    },
    update() {
      const fill = document.querySelector('[data-scrub]');
      if (fill) fill.style.width = (this.progress() * 100).toFixed(1) + '%';
      const btn = document.querySelector('[data-play]');
      if (btn) {
        btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="${this.playing ? ICON.pause : ICON.play}" fill="currentColor"/></svg>`;
        btn.setAttribute('aria-label', this.playing ? 'Pause' : 'Abspielen');
      }
      const sp = document.querySelector('[data-speed]');
      if (sp) { sp.textContent = String(this.rate).replace('.', ',') + '×'; sp.setAttribute('aria-label', 'Tempo ' + String(this.rate).replace('.', ',') + '-fach, tippen zum Ändern'); }
      const pos = document.querySelector('[data-pos]');
      if (pos) pos.textContent = this.audio ? fmt(this.audio.currentTime || 0) : 'Satz ' + Math.min(this.idx + 1, this.sentences.length) + ' von ' + this.sentences.length;
      const voice = document.querySelector('[data-voice]');
      if (voice) voice.textContent = this.audio ? (this.audio.duration ? '−' + fmt(this.audio.duration - (this.audio.currentTime || 0)) : '') : (this.supported ? 'Vorlesestimme des Geräts' : 'Vorlesen hier nicht verfügbar');
      const back = document.querySelector('[data-back]');
      if (back) back.setAttribute('aria-label', this.audio ? '15 Sekunden zurück' : 'Einen Satz zurück');
      const fwd = document.querySelector('[data-fwd]');
      if (fwd) fwd.setAttribute('aria-label', this.audio ? '15 Sekunden vor' : 'Einen Satz vor');
    }
  };
  if (Player.supported) speechSynthesis.onvoiceschanged = () => {};

  // ---------------------------------------------------------------- Auswahl der Bits
  // Zufällig aus den gewählten Themen: zufällige Serie, darin der nächste noch nicht gelernte Teil.
  function randomBit(exclude) {
    exclude = exclude || [];
    // Nur Bits aus den gewählten Themen. Unbekannte Themen-IDs (alte Speicherstände) zählen nicht.
    const valid = S.topics.filter((id) => C.topics.some((t) => t.id === id));
    const topics = valid.length ? valid : C.topics.map((t) => t.id);
    const series = C.series.filter((s) => topics.includes(s.topic));
    const nextOf = (sid) => seriesBits(sid).find((b) => !S.done[b.id] && !exclude.includes(b.id));
    const open = series.filter((s) => nextOf(s.id));
    if (open.length) return nextOf(open[Math.floor(Math.random() * open.length)].id).id;
    const any = C.bits.filter((b) => topics.includes(seriesById[b.series].topic) && !exclude.includes(b.id));
    // Alles aus den Themen schon gesehen: lieber ein Bit aus den Themen wiederholen als ein fremdes Thema zeigen.
    const own = C.bits.filter((b) => topics.includes(seriesById[b.series].topic));
    const last = exclude[exclude.length - 1];
    const pool = any.length ? any : (own.length > 1 ? own.filter((b) => b.id !== last) : own);
    return pool[Math.floor(Math.random() * pool.length)].id;
  }
  const nextBitFor = (exclude) => randomBit(exclude);

  // ---------------------------------------------------------------- Session-Steuerung
  function startSession(bitIds, slot, kind) {
    const now = Date.now();
    R = { kind: kind, slot: slot, startedAt: now, busEnd: slot ? now + slot.minutes * 60000 : null, bits: bitIds, idx: 0, mode: preferredMode(), quiz: null, doneBits: [] };
    save(ACTIVE, { startedAt: now, bits: bitIds });
    const first = bitById[bitIds[0]];
    track('session_start', { topic: topicOfBit(first).id, mode: R.mode, bits: bitIds.length, slot: slot ? slot.id : null, source: kind });
    Player.load(first);
  }
  function preferredMode() { return S.modes.hoeren ? 'hoeren' : 'lesen'; }
  function markBitDone(id) { S.done[id] = Date.now(); if (R && !R.doneBits.includes(id)) R.doneBits.push(id); persist(); }
  function finishSession() {
    if (!R) return;
    const bit = bitById[R.bits[R.idx]];
    markBitDone(bit.id);
    const seconds = Math.round((Date.now() - R.startedAt) / 1000);
    S.sessions.push({ start: R.startedAt, end: Date.now(), seconds: seconds, bits: R.doneBits.slice(), completed: true });
    persist();
    localStorage.removeItem(ACTIVE);
    track('session_done', { seconds: seconds, bits: R.doneBits.length, mode: R.mode });
    R.finished = true;
    Player.stop();
  }
  function abortSession(reason) {
    if (!R || R.finished) return;
    const seconds = Math.round((Date.now() - R.startedAt) / 1000);
    track('session_abort', { seconds: seconds, reason: reason, bitIndex: R.idx });
    if (R.doneBits.length) { S.sessions.push({ start: R.startedAt, end: Date.now(), seconds: seconds, bits: R.doneBits.slice(), completed: false }); persist(); }
    localStorage.removeItem(ACTIVE);
    Player.stop();
    R = null;
  }

  // ---------------------------------------------------------------- Statistik
  function stats() {
    const now = new Date();
    const today = dayKey(now);
    const done = S.sessions;
    const minutesOf = (list) => Math.round(list.reduce((a, s) => a + s.seconds, 0) / 60);
    const todayMin = minutesOf(done.filter((s) => dayKey(s.end) === today));
    const monday = new Date(now); monday.setHours(0, 0, 0, 0); monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    const week = [0, 1, 2, 3, 4, 5, 6].map((i) => { const d = new Date(monday); d.setDate(d.getDate() + i); const k = dayKey(d); return { label: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'][i], min: minutesOf(done.filter((s) => dayKey(s.end) === k)), today: k === today }; });
    const weekMin = week.reduce((a, d) => a + d.min, 0);
    const totalMin = minutesOf(done);
    const bitsLearned = Object.keys(S.done).length;
    let streak = 0; const d = new Date(now);
    const days = new Set(done.map((s) => dayKey(s.end)));
    while (days.has(dayKey(d))) { streak++; d.setDate(d.getDate() - 1); }
    return { todayMin, week, weekMin, totalMin, bitsLearned, streak, level: 1 + Math.floor(bitsLearned / 5) };
  }
  const fmtTotal = (m) => m >= 60 ? Math.floor(m / 60) + ' Std ' + (m % 60) : m + ' Min';

  // ---------------------------------------------------------------- Screens
  const screens = {};

  // ----- Setup / Profil
  screens.setup = function () {
    const first = !S.onboarded;
    const draft = screens.setup.draft || (screens.setup.draft = { topics: S.topics.slice(), modes: Object.assign({}, S.modes), consent: S.consent });
    const ready = draft.topics.length > 0 && (draft.modes.hoeren || draft.modes.lesen) && draft.consent;
    const topics = C.topics.map((t) => { const on = draft.topics.includes(t.id); return `<button type="button" class="pill${on ? ' on' : ''}" data-action="topic" data-id="${t.id}" aria-pressed="${on}"><span style="display:flex;color:${on ? '#fff' : t.color}">${topicIcon(t, 18)}</span>${esc(t.label)}${on ? ICON.check : ''}</button>`; }).join('');
    const modes = [['hoeren', 'Hören'], ['lesen', 'Lesen']].map(([id, label]) => { const on = !!draft.modes[id]; return `<button type="button" class="check-tile${on ? ' on' : ''}" data-action="mode" data-id="${id}" role="checkbox" aria-checked="${on}"><span class="tick">${on ? ICON.check : ''}</span><span style="display:flex;${on ? '' : 'color:var(--petrol)'}">${path22(ICON[id])}</span>${label}</button>`; }).join('');
    return `<div class="screen">
      <div class="header"><div class="logo">Wart<span>was</span></div>${first ? '' : `<a class="icon-btn" href="#/" aria-label="Schließen, zurück zum Start">${ICON.close}</a>`}</div>
      <div class="scroll" style="padding-top:12px;gap:24px">
        <div style="display:flex;flex-direction:column;gap:12px">
          <h1 class="h1">${first ? 'Was macht dich neugierig?' : 'Deine Einstellungen'}</h1>
          <div class="whatti-row">${whatti(60, 'froh')}<p class="bubble">${first ? 'Hi, ich bin Whatti. Sag mir, was dich interessiert, dann fülle ich deine Wartezeit.' : 'Hier änderst du Themen und Lernart.'}</p></div>
        </div>
        <section style="display:flex;flex-direction:column;gap:12px"><div class="section-label">Themen</div><div class="pills">${topics}</div></section>
        <section style="display:flex;flex-direction:column;gap:12px"><div style="display:flex;justify-content:space-between;align-items:baseline"><span class="section-label">So lernst du am liebsten</span><span class="note">mehrere möglich</span></div><div class="checks">${modes}</div></section>
        <label class="consent"><input type="checkbox" data-action="consent" ${draft.consent ? 'checked' : ''}><span>Ich teste Wartwas und bin einverstanden, dass die App anonym zählt, wann und wie ich sie nutze. Keine Namen, keine Standortdaten.</span></label>
        <div class="grow"></div>
        <button type="button" class="btn btn-dark" data-action="setup-save" ${ready ? '' : 'disabled'}>${!draft.topics.length ? 'Wähle mindestens ein Thema' : (!draft.consent ? 'Bitte Einverständnis bestätigen' : (first ? 'Los geht’s' : 'Speichern'))}</button>
        ${first ? '' : '<a class="btn btn-soft" href="#/umfrage">Feedback geben</a>'}
        ${first ? '' : '<button type="button" class="link-btn" data-action="wipe" style="color:var(--red)">Alle Daten auf diesem Gerät löschen</button>'}
      </div>
      ${first ? '' : tabNav('prof')}
    </div>`;
  };

  // ----- Willkommen (erster Screen bei jedem Öffnen der App)
  screens.willkommen = function () {
    const steps = [
      ['1.', 'Zeit wählen', '<path d="M12 7v5l3 2M20 12a8 8 0 1 1-16 0a8 8 0 0 1 16 0"/>'],
      ['2.', 'Entdecken', '<path d="M12 21a9 9 0 1 0 0-18a9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z"/>'],
      ['3.', 'Bus kommt, fertig', '<path d="M5 5.5h14v10H5zM5 11h14M8 18.5v1M16 18.5v1M8.5 15.5h.01M15.5 15.5h.01"/>']
    ].map(([n, l, d]) => `<div class="w-step" role="listitem"><span class="w-ico"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg></span><span><span class="w-num">${n}</span> ${l}</span></div>`).join('');
    const chips = C.topics.map((t) => `<span class="w-chip" style="background:${t.bg};color:${t.color}">${topicIcon(t, 16, 1.8)}${esc(t.label)}</span>`).join('');
    return `<div class="screen" style="background:#fff">
      <div class="header"><div class="logo">Wart<span>was</span></div></div>
      <div class="scroll" style="padding-top:12px;gap:22px">
        <div style="display:flex;flex-direction:column;align-items:flex-start;gap:12px">${whatti(56, 'froh')}<h1 class="h1" style="font-size:32px;line-height:1.12">Warten? Entdeck<br>was Neues.</h1><p class="lead" style="font-size:17px;line-height:1.5;color:#2c3b37">Ein paar Minuten an der Haltestelle reichen für einen Aha-Moment. Statt Scrollen.</p></div>
        <div class="w-steps" role="list" aria-label="So funktioniert’s">${steps}</div>
        <div class="w-topics"><span class="w-topics-title">Deine Themen suchst du dir aus!</span><div class="w-chips">${chips}</div><span class="note">Whatti mischt daraus jedes Mal etwas Neues.</span></div>
        <div class="grow"></div>
        <button type="button" class="btn btn-dark" data-action="welcome-go">Los geht’s</button>
      </div>
    </div>`;
  };

  // ----- Start
  screens.start = function () {
    const sel = pendingSlot;
    const tiles = CFG.timeSlots.map((t, i) => { const on = sel === t.id; return `<button type="button" role="radio" aria-checked="${on}" class="tile${on ? ' on' : ''}" data-action="slot" data-id="${t.id}"><span style="display:flex;align-items:baseline"><span class="num">${t.label}</span><span class="unit">Min</span></span><span class="dot">${on ? ICON.check : ''}</span></button>`; }).join('');
    return `<div class="screen">
      <div class="header"><div class="logo">Wart<span>was</span></div><a class="icon-btn" href="#/setup" aria-label="Einstellungen">${ICON.gear}</a></div>
      <div class="scroll" style="padding-top:16px;gap:22px">
        <div class="whatti-row">${whatti(60, 'froh')}<h1 class="h1">Wie viel Zeit hast du?</h1></div>
        <div class="tiles" role="radiogroup" aria-label="Wartezeit">${tiles}</div>
        <div class="grow"></div>
        <button type="button" class="btn btn-dark" data-action="los" ${sel ? '' : 'aria-disabled="true"'} style="min-height:64px;font-size:22px;font-family:Archivo,sans-serif;font-weight:800">Los <svg width="20" height="20" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M7 4l5 5-5 5" stroke="${sel ? '#ffc23d' : 'currentColor'}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      </div>
      ${tabNav('start')}
    </div>`;
  };

  // ----- Session
  const SWIPE_ARROW_L = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const SWIPE_ARROW_R = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const SWIPE_HAND = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 11V10a2 2 0 0 0-4 0M14 10V9a2 2 0 0 0-4 0v1M10 9.5V4a2 2 0 0 0-4 0v10M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-6-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  let peekBit = null;
  // Anleitungsleiste unter der Karte. Nur solange jemand noch nie erfolgreich gewischt hat.
  function swipeGuide(nextLabel, canNext, canBack) {
    if (S.swipeKnown) return '';
    return `<div class="swipe-guide learn" aria-hidden="true"><span class="sg${canNext ? '' : ' off'}">${SWIPE_ARROW_L}${nextLabel}</span><span class="sg-hand">${SWIPE_HAND}</span><span class="sg${canBack ? '' : ' off'}">Zurück${SWIPE_ARROW_R}</span></div>`;
  }
  screens.session = function () {
    if (!R || R.finished) return redirect('/');
    const bit = bitById[R.bits[R.idx]];
    const t = topicOfBit(bit);
    const s = seriesById[bit.series];
    const last = R.idx === R.bits.length - 1;
    const saved = !!S.saved[bit.id];
    const listen = R.mode === 'hoeren';
    const body = listen
      ? `<div class="illu" style="background:${t.bg};color:${t.color}">${topicIcon(t, 72, 1.3).replace('<svg ', '<svg class="big" ')}</div><p class="kern bit-kern">${esc(bit.kern)}</p>`
      : `<div class="readtext"><p class="hl">${esc(bit.kern)}</p>${bit.text.map((p) => `<p>${esc(p)}</p>`).join('')}</div>`;
    const canBack = R.idx > 0;
    const card = `<div class="swipe-stack"><article class="swipe-card" data-swipe-card>
          <span class="stamp stamp-next" aria-hidden="true">Neues Bit</span><span class="stamp stamp-back" aria-hidden="true">Zurück</span>
          <div class="sc-head"><span class="overline">${esc(s.title)} · Teil ${bit.part}${R.bits.length > 1 ? ` · Bit ${R.idx + 1}` : ''}</span><h1 class="h1">${esc(bit.q)}</h1></div>
          ${body}
        </article></div>
        ${swipeGuide('Neues Bit', true, canBack)}`;
    // Kompakter Player in einer Zeile, damit der Inhalt auf dem Handy genug Platz hat.
    const playerHtml = `<div class="player"><button type="button" class="play" data-action="play" data-play aria-label="Abspielen"></button>
         <div class="p-track"><div class="scrub" aria-hidden="true"><div data-scrub style="width:0%"></div></div><div class="times"><span data-pos></span><span data-voice></span></div></div>
         <button type="button" class="ctrl" data-action="back" data-back aria-label="Zurück"><svg width="24" height="24" viewBox="0 0 30 30" fill="none" aria-hidden="true"><path d="M7.5 9.5A10 10 0 1 1 5 15.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M7.8 4.5v5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button type="button" class="ctrl" data-action="fwd" data-fwd aria-label="Vor"><svg width="24" height="24" viewBox="0 0 30 30" fill="none" aria-hidden="true"><path d="M22.5 9.5A10 10 0 1 0 25 15.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M22.2 4.5v5h-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button type="button" class="ctrl speed" data-action="rate" data-speed>1×</button></div>`;
    const center = last ? navCenter({ label: 'Fertig', icon: ICON.tick, action: 'finish', aria: 'Fertig, Session abschließen' }) : navCenter({ label: 'Weiter', icon: ICON.arrow, action: 'next', aria: 'Weiter zum nächsten Bit' });
    return `<div class="screen">
      <div class="header"><a class="icon-btn" href="#/" data-action="abort" aria-label="Session schließen">${ICON.close}</a><span class="chip" style="background:${t.bg};color:${t.color}">${topicIcon(t, 18, 1.8)}${esc(t.label)}</span><button type="button" class="icon-btn heart${saved ? ' on' : ''}" data-action="save" aria-pressed="${saved}" aria-label="${saved ? 'Aus Bibliothek entfernen' : 'In Bibliothek speichern'}">${ICON.heart(saved)}</button></div>
      <div class="scroll" style="padding-top:8px;gap:12px">
        ${R.busEnd ? busHtml() : ''}
        ${card}
        ${last ? `<button type="button" class="btn btn-soft" data-action="more" style="min-height:48px;font-size:15px;font-weight:600"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.5 7h3l11 10h3M3.5 17h3l3.5-3.2M14 10.2L17.5 7h3M18.5 4.8L20.5 7l-2 2.2M18.5 14.8l2 2.2-2 2.2" stroke="#0b6b5c" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>Noch ein Bit</button>` : ''}
      </div>
      ${listen ? `<div class="player-dock">${playerHtml}</div>` : ''}
      <nav class="nav" aria-label="Navigation und Steuerung">
        ${navItem({ label: 'Bibliothek', icon: ICON.lib, href: '/bibliothek', fill: true })}
        ${navItem({ label: listen ? 'Lesen' : 'Hören', raw: path22(listen ? ICON.lesen : ICON.hoeren), action: 'toggle-mode', toggle: true, aria: listen ? 'Zum Lesen wechseln' : 'Zum Hören wechseln' })}
        ${center}
        ${navItem({ label: 'Quiz', icon: ICON.quiz, action: 'quiz', disabled: !last, aria: last ? 'Quiz zu dieser Session' : 'Quiz gibt es nach dem letzten Bit' })}
        ${navItem({ label: 'Teilen', icon: ICON.share, action: 'share-bit', aria: 'Diese Frage teilen' })}
      </nav>
    </div>`;
  };

  // ----- Quiz
  screens.quiz = function () {
    if (!R || !R.quiz) return redirect('/');
    const q = R.quiz;
    const bit = bitById[q.bits[q.idx]];
    const t = topicOfBit(bit);
    const answered = q.chosen !== null;
    const last = q.idx === q.bits.length - 1;
    const opts = bit.quiz.a.map((text, i) => {
      let cls = 'option';
      if (answered) cls += i === bit.quiz.correct ? ' right' : (i === q.chosen ? ' wrong' : ' dim');
      const letter = answered && i === bit.quiz.correct ? ICON.check : (answered && i === q.chosen ? '✕' : 'ABC'[i]);
      return `<button type="button" class="${cls}" data-action="answer" data-i="${i}" ${answered ? 'disabled' : ''}><span class="letter">${letter}</span><span>${esc(text)}</span></button>`;
    }).join('');
    const verdict = answered ? `<div class="verdict" role="status"><b>${q.chosen === bit.quiz.correct ? 'Richtig!' : 'Knapp daneben.'}${last ? ` <span style="font-weight:500;color:var(--muted)">· ${q.score} von ${q.bits.length} richtig</span>` : ''}</b><span style="font-size:15px;color:var(--muted);line-height:1.5">${esc(bit.quiz.why)}</span></div>` : '';
    const center = !answered ? navCenter({ label: 'Weiter', icon: ICON.arrow, disabled: true, aria: 'Erst eine Antwort antippen' }) : (last ? navCenter({ label: 'Fertig', icon: ICON.tick, action: 'quiz-finish', aria: 'Quiz abschließen' }) : navCenter({ label: 'Weiter', icon: ICON.arrow, action: 'quiz-next', aria: 'Nächste Frage' }));
    const nextLabel = last ? 'Fertig' : 'Weiter';
    return `<div class="screen">
      <div class="header"><button type="button" class="icon-btn" data-action="quiz-finish" aria-label="Quiz beenden">${ICON.close}</button><span class="chip" style="background:${t.bg};color:${t.color}">${topicIcon(t, 18, 1.8)}Quiz</span><span class="counter" aria-label="Frage ${q.idx + 1} von ${q.bits.length}">${q.idx + 1} / ${q.bits.length}</span></div>
      <div class="scroll" style="padding-top:8px;gap:12px">
        ${R.busEnd ? busHtml() : ''}
        <div class="swipe-stack"><article class="swipe-card" data-swipe-card>
          <span class="stamp stamp-next" aria-hidden="true">${nextLabel}</span><span class="stamp stamp-back" aria-hidden="true">Zurück</span>
          <h1 class="h1">${esc(bit.quiz.q)}</h1>
          <div class="options">${opts}</div>
          ${verdict}
        </article></div>
        ${q.bits.length > 1 ? swipeGuide(nextLabel, answered, q.idx > 0) : ''}
      </div>
      <nav class="nav" aria-label="Navigation und Steuerung">
        ${navItem({ label: 'Bibliothek', icon: ICON.lib, href: '/bibliothek', fill: true })}
        ${navItem({ label: 'Teilen', icon: ICON.share, action: 'share-quiz', aria: 'Diese Frage teilen' })}
        ${center}
        ${navItem({ label: 'Überspringen', icon: 'M5.5 6l7 6-7 6M13.5 6l5 6-5 6', action: 'quiz-finish', aria: 'Quiz überspringen' })}
        ${navItem({ label: 'Profil', icon: ICON.prof, href: '/setup' })}
      </nav>
    </div>`;
  };

  // ----- Geschafft
  screens.done = function () {
    if (!R || !R.finished) return redirect('/');
    const st = stats();
    const prevLevel = 1 + Math.floor((st.bitsLearned - R.doneBits.length) / 5);
    const learnedThis = R.doneBits.map((id) => bitById[id]);
    const maxMin = Math.max(5, ...st.week.map((d) => d.min));
    const bars = st.week.map((d) => `<div class="bar-col${d.today ? ' today' : ''}"><div class="track"><div class="fill" style="height:${Math.max(3, Math.round(d.min / maxMin * 44))}px;background:${d.today ? 'var(--green)' : (d.min ? '#b9d8c4' : '#e3e9e6')}"></div></div><span>${d.label}</span></div>`).join('');
    const sessionMin = Math.max(1, Math.round(S.sessions[S.sessions.length - 1].seconds / 60));
    const flies = learnedThis.map((_, i) => `<div class="bitfly" style="animation-delay:${0.3 + i * 0.35}s"></div>`).join('') + (learnedThis.length < 3 ? '<div class="bitfly" style="animation-delay:1.2s"></div>' : '');
    const diary = R.diaryDone ? '<div class="diary"><span class="note">Danke! Deine Antwort hilft uns.</span></div>' : `<div class="diary"><span style="font-weight:600">Kurze Frage, freiwillig</span><span class="note">Wo bist du gerade?</span><div class="row">${['Haltestelle', 'In Bus oder Bahn', 'Woanders'].map((x) => `<button type="button" class="pill${R.diaryWhere === x ? ' on' : ''}" data-action="diary-where" data-v="${x}">${x}</button>`).join('')}</div><span class="note">Was hättest du sonst gemacht?</span><div class="row">${['Social Media', 'Nichts', 'Etwas anderes'].map((x) => `<button type="button" class="pill${R.diaryInstead === x ? ' on' : ''}" data-action="diary-instead" data-v="${x}">${x}</button>`).join('')}</div></div>`;
    return `<div class="screen">
      <div class="header"><a class="icon-btn" href="#/" aria-label="Schließen">${ICON.close}</a><span class="chip" style="background:var(--petrol-soft);color:var(--petrol)">Geschafft</span><span class="counter" title="${st.streak} Tage in Folge" aria-label="${st.streak} Tage in Folge" style="display:flex;align-items:center;gap:4px;color:#d9741c"><svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 14.5c-3 0-5-2-5-4.6C3 7 5.6 5.6 6 2.5c2 1.2 3 3 2.8 4.8.8-.4 1.4-1.2 1.6-2 1.3 1.2 2.6 2.8 2.6 4.6 0 2.6-2 4.6-5 4.6z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>${st.streak}</span></div>
      <div class="scroll" style="padding-top:8px;gap:12px">
        <h1 class="h1" style="font-size:34px">Gewachsen <span style="color:var(--green)">statt gescrollt.</span></h1>
        <div class="scene" role="img" aria-label="Deine ${sessionMin} Minuten fließen als Wissens-Bits zu Whatti. Der Feed schrumpft, Whatti wächst${st.level > prevLevel ? ' auf Stufe ' + st.level : ''}.">
          <div class="ground"></div>
          <div class="feed"><span></span><span></span><span></span></div><span class="feed-label">Doomscrolling</span><span class="minus">−${sessionMin} Min</span>
          <div class="whatti-grow">${whatti(96, 'staunend')}</div>
          ${flies}
          <span class="level">${st.level > prevLevel ? `Whatti · <span class="new">&nbsp;Stufe ${st.level} ↑</span>` : `Whatti · Stufe ${st.level}`}</span>
        </div>
        <button type="button" class="btn btn-soft" data-action="more-done" style="min-height:48px;font-size:15px;font-weight:600"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.5 7h3l11 10h3M3.5 17h3l3.5-3.2M14 10.2L17.5 7h3M18.5 4.8L20.5 7l-2 2.2M18.5 14.8l2 2.2-2 2.2" stroke="#0b6b5c" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>Bus noch nicht da? Noch ein Bit</button>
        <section class="usage" aria-label="Deine Nutzung">
          <div class="usage-top"><div style="display:flex;flex-direction:column;gap:2px"><span class="overline">Heute gut genutzt</span><span style="display:flex;align-items:baseline;gap:6px"><span class="big-num">${st.todayMin}</span><b>Min</b></span><span class="note">statt gescrollt</span></div><div class="bars" role="img" aria-label="Minuten pro Tag diese Woche">${bars}</div></div>
          <div class="stats"><div><b>${st.weekMin} Min</b><span>diese Woche</span></div><div><b>${fmtTotal(st.totalMin)}</b><span>insgesamt</span></div><div><b>${st.bitsLearned}</b><span>Bits gelernt</span></div></div>
        </section>
        ${diary}
        <section class="learned-grid" aria-label="Das hast du heute gelernt"><div class="lg-head"><b>Das hast du heute gelernt</b><span>${learnedThis.length} ${learnedThis.length === 1 ? 'Bit' : 'Bits'}</span></div><div class="lg-tiles">${learnedThis.map((b) => { const tt = topicOfBit(b); return `<div class="lg-tile"><span class="lg-ic" style="background:${tt.bg};color:${tt.color}">${topicIcon(tt, 22)}</span><b>${esc(b.q)}</b><span>${esc(b.kern)}</span></div>`; }).join('')}</div></section>
      </div>
      <nav class="nav" aria-label="Navigation">
        ${navItem({ label: 'Start', icon: ICON.home, href: '/', fill: true })}
        ${navItem({ label: 'Bibliothek', icon: ICON.lib, href: '/bibliothek', fill: true })}
        ${navCenter({ label: 'Bus ist da :)', icon: ICON.bus, href: surveyDue() ? '/umfrage' : '/bye', aria: 'Bus ist da, Wartwas beenden' })}
        ${navItem({ label: 'Teilen', icon: ICON.share, action: 'share-done' })}
        ${navItem({ label: 'Profil', icon: ICON.prof, href: '/setup' })}
      </nav>
    </div>`;
  };

  // ----- Bus ist da
  screens.bye = function () {
    track('bye', {});
    R = null;
    return `<div class="screen" style="background:linear-gradient(160deg,#cfe6df,#eaf4fb);justify-content:center;align-items:center;gap:18px;padding:24px;text-align:center">
      ${whatti(110, 'froh')}
      <h1 class="h1">Gute Fahrt!</h1>
      <p class="lead" style="max-width:300px">Du kannst Wartwas jetzt schließen. Bei der nächsten Wartezeit geht’s weiter.</p>
      <a class="btn btn-soft" href="#/" style="min-width:220px">Zurück zum Start</a>
    </div>`;
  };

  // ----- Umfrage (Feedback der Tester)
  const SURVEY_LIKED = [['themen', 'Die Themen'], ['hoeren', 'Vorlesen'], ['lesen', 'Lesen'], ['whatti', 'Whatti'], ['quiz', 'Quiz'], ['bus', 'Bus-Countdown']];
  function surveyDue() {
    const done = S.sessions.filter((x) => x.completed).length;
    return !S.surveyDone && !S.surveySkipped && done >= (CFG.surveyAfterSessions || 1);
  }
  screens.umfrage = function () {
    const d = screens.umfrage.d || (screens.umfrage.d = { rating: null, again: null, liked: [], text: '', sent: false });
    const after = R ? '/bye' : '/';
    if (d.sent) {
      const manual = !CFG.analyticsUrl;
      return `<div class="screen" style="justify-content:center;align-items:center;gap:18px;padding:24px;text-align:center">
        ${whatti(110, 'froh')}
        <h1 class="h1">Danke!</h1>
        <p class="lead" style="max-width:300px">${manual ? 'Schick deine Antworten jetzt mit einem Tipp an das Wartwas-Team.' : 'Deine Antworten sind beim Wartwas-Team angekommen.'}</p>
        ${manual ? '<button type="button" class="btn btn-dark" data-action="survey-send" style="min-width:260px">Antworten senden</button>' : ''}
        <a class="btn btn-soft" href="#${after}" data-action="survey-close" style="min-width:260px">Weiter</a>
      </div>`;
    }
    const scale = [1, 2, 3, 4, 5].map((n) => `<button type="button" class="scale-btn${d.rating === n ? ' on' : ''}" data-action="sv-rate" data-id="${n}" aria-pressed="${d.rating === n}" aria-label="${n} von 5">${n}</button>`).join('');
    const again = [['ja', 'Ja'], ['vielleicht', 'Vielleicht'], ['nein', 'Nein']].map(([id, l]) => `<button type="button" class="pill${d.again === id ? ' on' : ''}" data-action="sv-again" data-id="${id}" aria-pressed="${d.again === id}">${l}</button>`).join('');
    const liked = SURVEY_LIKED.map(([id, l]) => { const on = d.liked.includes(id); return `<button type="button" class="pill${on ? ' on' : ''}" data-action="sv-like" data-id="${id}" aria-pressed="${on}">${l}</button>`; }).join('');
    const ready = d.rating && d.again;
    return `<div class="screen">
      <div class="header"><div class="logo">Wart<span>was</span></div><a class="icon-btn" href="#${after}" data-action="survey-skip" aria-label="Umfrage überspringen">${ICON.close}</a></div>
      <div class="scroll" style="padding-top:12px;gap:24px">
        <div style="display:flex;flex-direction:column;gap:12px">
          <h1 class="h1">Kurze Frage an dich</h1>
          <div class="whatti-row">${whatti(60, 'froh')}<p class="bubble">Du testest Wartwas. Sag uns in einer Minute, wie es war.</p></div>
        </div>
        <section class="sv-q"><div class="sv-title">Wie gefällt dir Wartwas?</div><div class="scale" role="group" aria-label="Bewertung von 1 bis 5">${scale}</div><div class="scale-legend"><span>gar nicht</span><span>sehr</span></div></section>
        <section class="sv-q"><div class="sv-title">Würdest du Wartwas beim nächsten Warten wieder öffnen?</div><div class="pills">${again}</div></section>
        <section class="sv-q"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px"><span class="sv-title">Was hat dir gefallen?</span><span class="note">mehrere möglich</span></div><div class="pills">${liked}</div></section>
        <section class="sv-q"><label class="sv-title" for="sv-text">Was hat gestört oder gefehlt?</label><textarea id="sv-text" class="sv-text" data-input="sv-text" rows="3" maxlength="600" placeholder="Optional. Bitte keine Namen oder Kontaktdaten.">${esc(d.text)}</textarea></section>
        <div class="grow"></div>
        <button type="button" class="btn btn-dark" data-action="survey-submit" ${ready ? '' : 'disabled'}>${ready ? 'Abschicken' : 'Bitte die ersten zwei Fragen beantworten'}</button>
        <a class="link-btn" href="#${after}" data-action="survey-skip" style="text-align:center;display:block;line-height:44px">Überspringen</a>
      </div>
    </div>`;
  };
  function surveyText(d) {
    const liked = SURVEY_LIKED.filter(([id]) => d.liked.includes(id)).map(([, l]) => l).join(', ') || '–';
    return ['Wartwas Feedback', 'Tester: ' + S.testerId.slice(0, 8), 'Version: ' + CFG.appVersion, 'Gefällt mir: ' + d.rating + ' von 5', 'Wieder öffnen: ' + d.again, 'Gefallen: ' + liked, 'Gestört oder gefehlt: ' + (d.text.trim() || '–')].join('\n');
  }
  async function sendSurvey() {
    const d = screens.umfrage.d; if (!d) return;
    const text = surveyText(d);
    if (CFG.feedbackEmail) { location.href = 'mailto:' + CFG.feedbackEmail + '?subject=' + encodeURIComponent('Wartwas Feedback') + '&body=' + encodeURIComponent(text); return; }
    if (navigator.share) { try { await navigator.share({ title: 'Wartwas Feedback', text: text }); } catch (e) { /* abgebrochen */ } return; }
    try { await navigator.clipboard.writeText(text); toast('Antworten kopiert'); } catch (e) { toast('Kopieren nicht möglich'); }
  }

  // ----- Bibliothek
  screens.bibliothek = function () {
    const ids = Object.keys(S.saved).filter((id) => bitById[id]).sort((a, b) => S.saved[b] - S.saved[a]);
    const groups = C.series.map((s) => ({ s, items: ids.filter((id) => bitById[id].series === s.id).map((id) => bitById[id]).sort((a, b) => a.part - b.part) })).filter((g) => g.items.length);
    const list = groups.map((g) => { const t = topicById[g.s.topic]; return `<section style="display:flex;flex-direction:column;gap:8px"><h2 class="group-title" style="color:${t.color}"><span class="ic" style="background:${t.bg}">${topicIcon(t, 18)}</span>${esc(g.s.title)}</h2>${g.items.map((b) => `<div class="lib-row"><button type="button" class="lib-play" data-action="lib-open" data-id="${b.id}" aria-label="${esc(b.q)} öffnen"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON.play}" fill="currentColor"/></svg></button><button type="button" class="open" data-action="lib-open" data-id="${b.id}"><b>${esc(b.q)}</b><span>Teil ${b.part}${S.done[b.id] ? ' · gelernt' : ''}</span></button><button type="button" class="icon-btn heart on" data-action="lib-remove" data-id="${b.id}" aria-label="${esc(b.q)} aus Bibliothek entfernen">${ICON.heart(true)}</button></div>`).join('')}</section>`; }).join('');
    return `<div class="screen">
      <div class="header" style="padding:0 20px"><div style="display:flex;flex-direction:column;gap:2px"><h1 class="h1">Bibliothek</h1><span class="lead">${ids.length === 1 ? '1 gespeichertes Bit' : ids.length + ' gespeicherte Bits'}</span></div></div>
      <div class="scroll" style="padding-top:16px;gap:20px">
        ${list || `<div class="center" style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:12px;padding:0 20px">${whatti(84, 'froh')}<b style="font-family:Archivo,sans-serif;font-size:20px">Noch nichts gespeichert</b><span class="lead">Tippe in einer Session oben auf das Herz, dann landet das Bit hier.</span></div>`}
      </div>
      ${tabNav('lib')}
    </div>`;
  };

  // ----- Geteilte Karte (Webseite für Empfänger)
  screens.karte = function (id) {
    const bit = bitById[id];
    if (!bit) return redirect('/');
    if (!screens.karte.seen || screens.karte.seen !== id) { screens.karte.seen = id; track('card_view', { bit: id }); }
    const show = screens.karte.show === id;
    return `<div class="screen" style="background:#fff">
      <div class="header" style="padding:0 20px"><div class="logo" style="padding:0">Wart<span>was</span></div></div>
      <div class="scroll" style="padding-top:16px;gap:20px">
        <div style="display:flex;flex-direction:column;gap:12px">${whatti(56, 'froh')}<h1 class="h1">Warten? Entdeck<br>was Neues.</h1><p class="lead" style="font-size:17px;color:#2c3b37">Ein paar Minuten an der Haltestelle reichen für einen Aha-Moment. Statt Scrollen.</p></div>
        <div class="card" style="display:flex;flex-direction:column;gap:8px"><span class="overline">Diese Frage hat dir jemand geschickt</span><b style="font-size:18px;line-height:1.35">${esc(bit.q)}</b>
          ${show ? `<p style="padding:10px 12px;border-radius:12px;background:var(--petrol-soft);font-size:15px;line-height:1.5">${esc(bit.kern)}</p>` : '<button type="button" class="link-btn" data-action="card-show" data-id="' + id + '" style="align-self:flex-start">Antwort zeigen</button>'}
        </div>
        <div class="grow"></div>
        <button type="button" class="btn btn-dark" data-action="card-cta" data-id="${id}">Wartwas ausprobieren</button>
      </div>
    </div>`;
  };

  // ----- Debug / Export
  screens.debug = function () {
    const ev = load(EVENTS, []);
    return `<div class="screen debug">
      <div class="header"><a class="icon-btn" href="#/" aria-label="Zurück">${ICON.close}</a><b>Testdaten</b><span style="width:44px"></span></div>
      <div class="scroll" style="gap:12px">
        <p class="note">Tester-ID: ${esc(S.testerId)}<br>Version: ${esc(CFG.appVersion)}<br>Messpunkte lokal: ${ev.length}<br>Senden an: ${CFG.analyticsUrl ? esc(CFG.analyticsUrl) : 'nicht eingestellt, nur lokal'}</p>
        <button type="button" class="btn btn-dark" data-action="export">Als Datei exportieren</button>
        <pre>${esc(JSON.stringify(ev.slice(-30), null, 1))}</pre>
      </div>
    </div>`;
  };

  function redirect(route) { setTimeout(() => go(route), 0); return '<div class="screen"></div>'; }

  // ---------------------------------------------------------------- Router
  let lastRoute = null;
  function render() {
    const hash = location.hash.replace(/^#/, '') || '/';
    const parts = hash.split('/').filter(Boolean);
    const name = parts[0] || 'start';
    if (lastRoute === 'session' && name !== 'session') Player.stop();
    if (lastRoute === 'setup' && name !== 'setup') screens.setup.draft = null;
    if (lastRoute === 'umfrage' && name !== 'umfrage') screens.umfrage.d = null;
    if (!S.onboarded && !['karte', 'setup', 'debug', 'willkommen'].includes(name)) { location.replace('#/setup'); return; }
    // Wer eine laufende Session über die Leiste verlässt, bricht sie ab.
    if (R && !R.finished && ['start', 'bibliothek', 'setup'].includes(name) && ['session', 'quiz'].includes(lastRoute)) abortSession('navigation');
    const fn = screens[name] || screens.start;
    $app.innerHTML = fn(parts[1]);
    lastRoute = name;
    window.scrollTo(0, 0);
    if (name === 'session') { Player.update(); tickBus(); peekHint(); }
    if (name === 'quiz') tickBus();
    const h = $app.querySelector('h1'); if (h) { h.setAttribute('tabindex', '-1'); }
  }
  window.addEventListener('hashchange', render);

  // ---------------------------------------------------------------- Aktionen
  $app.addEventListener('input', (e) => {
    if (e.target.matches('[data-input="sv-text"]') && screens.umfrage.d) screens.umfrage.d.text = e.target.value;
  });
  $app.addEventListener('change', (e) => {
    if (e.target.matches('[data-action="consent"]')) { screens.setup.draft.consent = e.target.checked; render(); }
  });
  $app.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el || el.getAttribute('aria-disabled') === 'true') return;
    const a = el.dataset.action;
    const id = el.dataset.id;
    const d = screens.setup.draft;
    switch (a) {
      case 'topic': { const i = d.topics.indexOf(id); if (i >= 0) d.topics.splice(i, 1); else d.topics.push(id); render(); break; }
      case 'mode': { const others = Object.keys(d.modes).filter((k) => d.modes[k] && k !== id).length; if (d.modes[id] && !others) { toast('Mindestens eine Lernart bleibt gewählt.'); break; } d.modes[id] = !d.modes[id]; render(); break; }
      case 'consent': break;
      case 'setup-save': {
        const first = !S.onboarded;
        S.topics = d.topics.slice(); S.modes = Object.assign({}, d.modes); S.consent = d.consent; S.onboarded = true; persist();
        track(first ? 'setup_done' : 'settings_changed', { topics: S.topics, modes: Object.keys(S.modes).filter((k) => S.modes[k]) });
        if (first) track('app_open', { first: true });
        screens.setup.draft = null; go('/'); break;
      }
      case 'wipe': {
        if (!confirm('Alle Wartwas-Daten auf diesem Gerät löschen? Das lässt sich nicht rückgängig machen.')) break;
        localStorage.removeItem(KEY); localStorage.removeItem(EVENTS); localStorage.removeItem(ACTIVE); location.hash = '#/setup'; location.reload(); break;
      }
      case 'sv-rate': screens.umfrage.d.rating = Number(id); render(); break;
      case 'sv-again': screens.umfrage.d.again = id; render(); break;
      case 'sv-like': { const l = screens.umfrage.d.liked; const i = l.indexOf(id); if (i >= 0) l.splice(i, 1); else l.push(id); render(); break; }
      case 'survey-submit': {
        const d = screens.umfrage.d; if (!d || !d.rating || !d.again) break;
        track('survey', { rating: d.rating, again: d.again, liked: d.liked.slice(), text: d.text.trim().slice(0, 600), sessions: S.sessions.filter((x) => x.completed).length });
        S.surveyDone = true; persist(); d.sent = true; render(); break;
      }
      case 'survey-send': sendSurvey(); break;
      case 'survey-skip': if (!S.surveyDone) { S.surveySkipped = true; persist(); track('survey_skip', {}); } break;
      case 'survey-close': break;
      case 'welcome-go': go(S.onboarded ? '/' : '/setup'); break;
      case 'slot': pendingSlot = id; render(); break;
      case 'los': {
        const slot = CFG.timeSlots.find((t) => t.id === pendingSlot); if (!slot) break;
        track('time_selected', { slot: slot.id });
        startSession([randomBit([])], slot, 'start');
        pendingSlot = null; go('/session'); break;
      }
      case 'abort': abortSession('close'); break;
      case 'save': {
        const bid = R.bits[R.idx];
        if (S.saved[bid]) { delete S.saved[bid]; } else { S.saved[bid] = Date.now(); track('bit_saved', { bit: bid }); toast('In deiner Bibliothek gespeichert'); }
        persist(); render(); break;
      }
      case 'play': Player.toggle(); break;
      case 'back': Player.skip(-1); break;
      case 'fwd': Player.skip(1); break;
      case 'rate': Player.cycleRate(); break;
      case 'to-read': Player.stop(); R.mode = 'lesen'; track('mode_switch', { to: 'lesen', via: 'player' }); render(); break;
      case 'toggle-mode': if (R.mode === 'hoeren') Player.stop(); R.mode = R.mode === 'hoeren' ? 'lesen' : 'hoeren'; track('mode_switch', { to: R.mode, via: 'nav' }); render(); break;
      case 'next': markBitDone(R.bits[R.idx]); R.idx += 1; Player.load(bitById[R.bits[R.idx]]); render(); enterCard('next'); break;
      case 'finish': finishSession(); go('/done'); break;
      case 'more': moreBit('button'); break;
      case 'more-done': moreAfterDone('button'); break;
      case 'quiz': {
        markBitDone(R.bits[R.idx]);
        R.quiz = { bits: R.bits.slice(), idx: 0, chosen: null, score: 0, answers: [] };
        Player.stop(); track('quiz_start', { questions: R.bits.length }); go('/quiz'); break;
      }
      case 'answer': {
        const q = R.quiz; const i = Number(el.dataset.i); if (q.chosen !== null) break;
        q.chosen = i; q.answers[q.idx] = i;
        if (i === bitById[q.bits[q.idx]].quiz.correct) q.score += 1;
        render(); break;
      }
      case 'quiz-next': quizNext(); break;
      case 'quiz-finish': quizFinish(); break;
      case 'diary-where': R.diaryWhere = el.dataset.v; diaryMaybe(); break;
      case 'diary-instead': R.diaryInstead = el.dataset.v; diaryMaybe(); break;
      case 'share-quiz': shareCard(R && R.quiz ? R.quiz.bits[R.quiz.idx] : null); break;
      case 'share-bit': shareCard(R ? R.bits[R.idx] : null); break;
      case 'share-done': shareCard(R && R.doneBits.length ? R.doneBits[0] : null); break;
      case 'lib-open': startSession([id], null, 'bibliothek'); go('/session'); break;
      case 'lib-remove': delete S.saved[id]; persist(); render(); break;
      case 'card-show': screens.karte.show = id; render(); break;
      case 'card-cta': track('card_cta', { bit: id }); go(S.onboarded ? '/' : '/setup'); break;
      case 'export': {
        const blob = new Blob([JSON.stringify({ tester: S.testerId, version: CFG.appVersion, exportedAt: new Date().toISOString(), state: S, events: load(EVENTS, []) }, null, 1)], { type: 'application/json' });
        const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = 'wartwas-testdaten-' + S.testerId.slice(0, 8) + '.json'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); break;
      }
    }
  });

  // ---------------------------------------------------------------- Noch ein Bit (Button oder Wischen)
  function moreBit(via) {
    if (!R || R.finished) return;
    if (R.idx < R.bits.length - 1) { markBitDone(R.bits[R.idx]); R.idx += 1; Player.load(bitById[R.bits[R.idx]]); render(); enterCard('next'); return; }
    markBitDone(R.bits[R.idx]);
    const nextId = nextBitFor(R.bits);
    R.bits.push(nextId); R.idx += 1;
    track('bit_more', { bits: R.bits.length, bit: nextId, via: via });
    Player.load(bitById[nextId]);
    render();
    enterCard('next');
  }
  // Zurück zum vorherigen Bit dieser Session (Wischen nach rechts).
  function backBit(via) {
    if (!R || R.finished || R.idx === 0) return;
    R.idx -= 1;
    track('bit_back', { idx: R.idx, bits: R.bits.length, via: via });
    Player.load(bitById[R.bits[R.idx]]);
    render();
    enterCard('back');
  }
  function moreAfterDone(via) {
    const busEnd = R && R.busEnd && R.busEnd > Date.now() ? R.busEnd : null;
    const slot = R ? R.slot : null;
    const prev = R ? R.doneBits.slice() : [];
    startSession([nextBitFor(prev)], slot, 'more');
    if (R) R.busEnd = busEnd;
    track('bit_more', { bits: 1, bit: R.bits[0], via: via, from: 'done' });
    go('/session');
    setTimeout(() => enterCard('next'), 0);
  }
  // ---------------------------------------------------------------- Quiz vor/zurück (Button oder Wischen)
  function quizAnsweredCount(q) { return q.bits.filter((_, i) => q.answers[i] !== undefined).length; }
  function quizFinish() {
    const q = R.quiz; const answered = quizAnsweredCount(q);
    track(answered === q.bits.length ? 'quiz_done' : 'quiz_skip', { correct: q.score, total: q.bits.length, answered: answered });
    finishSession(); go('/done');
  }
  function quizNext() {
    const q = R && R.quiz; if (!q || q.chosen === null) return;
    if (q.idx >= q.bits.length - 1) { quizFinish(); return; }
    q.idx += 1; q.chosen = q.answers[q.idx] !== undefined ? q.answers[q.idx] : null;
    render(); enterCard('next');
  }
  // Zurück zur vorherigen Frage: Die bleibt beantwortet und zeigt die eigene Antwort.
  function quizBack(via) {
    const q = R && R.quiz; if (!q || q.idx === 0) return;
    q.idx -= 1; q.chosen = q.answers[q.idx] !== undefined ? q.answers[q.idx] : null;
    track('quiz_back', { idx: q.idx, via: via });
    render(); enterCard('back');
  }
  // Neue Karte rückt aus dem Stapel nach vorn; beim Zurück kommt die alte Karte von links zurück.
  function enterCard(dir) {
    const el = document.querySelector('[data-swipe-card]');
    if (!el) return;
    el.classList.remove('enter-next', 'enter-back'); void el.offsetWidth; el.classList.add(dir === 'back' ? 'enter-back' : 'enter-next');
  }
  // Solange jemand noch nie gewischt hat, wackelt die Karte einmal pro Bit kurz nach links.
  function peekHint() {
    if (S.swipeKnown || !R) return;
    const id = R.bits[R.idx];
    if (peekBit === id) return;
    peekBit = id;
    setTimeout(() => {
      const el = document.querySelector('[data-swipe-card]');
      if (!el || swipe || S.swipeKnown || !R || R.bits[R.idx] !== id) return;
      el.classList.remove('peek'); void el.offsetWidth; el.classList.add('peek');
    }, 1300);
  }

  // Wischen wie bei Tinder: Die Karte folgt dem Finger und kippt leicht.
  // Nur bei den Bits (Session) und im Quiz, nicht auf dem Geschafft-Bildschirm.
  // Session: links = neues Bit, rechts = vorheriges Bit.
  // Quiz: links = nächste Frage (erst nach dem Antworten), rechts = vorherige Frage.
  // Auf dem Handy über Touch-Ereignisse: Die laufen bis zum Loslassen weiter, auch wenn der Browser
  // zwischendurch scrollt. Pointer-Ereignisse brechen auf dem Handy dann ab (pointercancel).
  // Mit der Maus (Desktop) weiter über Pointer-Ereignisse.
  const SWIPE_AT = 90; // px bis zum Auslösen
  let swipe = null;
  const swipeRoute = () => (location.hash.replace(/^#\//, '').split('/')[0]) || 'start';
  const swipeCanBack = (route) => !!R && (route === 'quiz' ? !!R.quiz && R.quiz.idx > 0 : R.idx > 0);
  const swipeCanNext = (route) => !!R && (route === 'quiz' ? !!R.quiz && R.quiz.chosen !== null : true);
  function swipeStart(x, y, target, touch) {
    swipe = null;
    const route = swipeRoute();
    if (!['session', 'quiz'].includes(route)) return;
    if (target.closest(touch ? 'input, textarea, .scrub' : 'button, a, input, textarea, .scrub')) return;
    const area = target.closest('.scroll');
    if (!area) return;
    const el = area.querySelector('[data-swipe-card]');
    if (!el) return;
    swipe = { x: x, y: y, t: Date.now(), route: route, el: el, touch: touch, dir: null };
  }
  function swipePaint(s, dx) {
    let d = dx;
    // Geht in die Richtung nichts: Karte gibt nur leicht nach.
    if (d > 0 && !swipeCanBack(s.route)) d = Math.min(d * 0.25, 40);
    if (d < 0 && !swipeCanNext(s.route)) d = Math.max(d * 0.25, -40);
    s.el.style.transform = 'translateX(' + d + 'px) rotate(' + d * 0.06 + 'deg)';
    s.el.style.setProperty('--next', swipeCanNext(s.route) ? Math.min(Math.max(-d / SWIPE_AT, 0), 1).toFixed(2) : 0);
    s.el.style.setProperty('--back', swipeCanBack(s.route) ? Math.min(Math.max(d / SWIPE_AT, 0), 1).toFixed(2) : 0);
  }
  function swipeSettle(el) {
    el.classList.remove('dragging');
    el.style.transition = 'transform .32s cubic-bezier(.2,1.3,.4,1)';
    el.style.transform = '';
    el.style.removeProperty('--next'); el.style.removeProperty('--back');
    setTimeout(() => { el.style.transition = ''; }, 340);
  }
  function swipeReset() {
    if (!swipe) return;
    const s = swipe; swipe = null;
    if (s.dir === 'h') swipeSettle(s.el);
  }
  function swipeMove(x, y) {
    if (!swipe) return;
    const dx = x - swipe.x, dy = y - swipe.y;
    if (!swipe.dir) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) >= Math.abs(dx)) { swipe = null; return; } // senkrecht: normal scrollen
      swipe.dir = 'h';
      swipe.el.classList.remove('peek', 'enter-next', 'enter-back');
      swipe.el.classList.add('dragging');
      swipe.el.style.transition = 'none';
    }
    if (Math.abs(dy) > 40 && Math.abs(dy) > Math.abs(dx) * 1.2) { swipeReset(); return; } // doch eher gescrollt
    swipePaint(swipe, dx);
  }
  function swipeEnd(x, y) {
    if (!swipe) return;
    const s = swipe; swipe = null;
    if (s.dir !== 'h') return;
    const dx = x - s.x, dy = y - s.y, dt = Date.now() - s.t;
    if (Math.abs(dy) > Math.abs(dx)) { swipeSettle(s.el); return; }
    const flick = Math.abs(dx) > 40 && dt < 260;
    const goNext = dx < 0 && swipeCanNext(s.route) && (dx <= -SWIPE_AT || flick);
    const goBack = dx > 0 && swipeCanBack(s.route) && (dx >= SWIPE_AT || flick);
    if (!goNext && !goBack) { swipeSettle(s.el); return; }
    if (!S.swipeKnown) { S.swipeKnown = true; persist(); }
    const w = Math.max(window.innerWidth, 360) * 1.3;
    s.el.classList.remove('dragging');
    s.el.style.transition = 'transform .2s ease-in, opacity .2s ease-in';
    s.el.style.transform = 'translateX(' + (goNext ? -w : w) + 'px) rotate(' + (goNext ? -16 : 16) + 'deg)';
    s.el.style.opacity = '0';
    setTimeout(() => {
      if (s.route === 'quiz') { if (goBack) quizBack('swipe'); else quizNext(); }
      else if (goBack) backBit('swipe');
      else moreBit('swipe');
    }, 190);
  }
  $app.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) { swipeReset(); return; }
    swipeStart(e.touches[0].clientX, e.touches[0].clientY, e.target, true);
  }, { passive: true });
  $app.addEventListener('touchmove', (e) => { if (swipe && swipe.touch) swipeMove(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  $app.addEventListener('touchend', (e) => { if (swipe && swipe.touch) swipeEnd(e.changedTouches[0].clientX, e.changedTouches[0].clientY); });
  $app.addEventListener('touchcancel', () => { if (swipe && swipe.touch) swipeReset(); });
  $app.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') swipeStart(e.clientX, e.clientY, e.target, false); });
  $app.addEventListener('pointermove', (e) => { if (swipe && !swipe.touch) swipeMove(e.clientX, e.clientY); });
  $app.addEventListener('pointerup', (e) => { if (swipe && !swipe.touch) swipeEnd(e.clientX, e.clientY); });
  $app.addEventListener('pointercancel', () => { if (swipe && !swipe.touch) swipeReset(); });

  function diaryMaybe() {
    if (R.diaryWhere && R.diaryInstead) { track('diary', { where: R.diaryWhere, instead: R.diaryInstead }); R.diaryDone = true; S.diary += 1; persist(); }
    render();
  }

  async function shareCard(bitId) {
    if (!bitId) return;
    const bit = bitById[bitId];
    const base = (CFG.publicUrl || (location.origin + location.pathname)).replace(/#.*$/, '');
    const url = base + '#/karte/' + bitId;
    const text = 'Wart, was?! ' + bit.q;
    if (navigator.share) {
      try { await navigator.share({ title: 'Wartwas', text: text, url: url }); track('card_shared', { bit: bitId, target: 'system' }); } catch (e) { /* abgebrochen */ }
    } else {
      try { await navigator.clipboard.writeText(text + ' ' + url); toast('Link kopiert'); track('card_shared', { bit: bitId, target: 'link' }); } catch (e) { toast(url); }
    }
  }

  // ---------------------------------------------------------------- Start der App
  // Wer den Link öffnet oder die App neu startet, landet immer auf dem Willkommens-Screen.
  // „Los geht’s“ führt neue Tester ins Setup, alle anderen zu „Wie viel Zeit hast du?“.
  // Nur geteilte Karten und #/debug behalten ihr Ziel.
  const entry = location.hash.replace(/^#\/?/, '').split('/')[0];
  if (!['karte', 'debug'].includes(entry)) history.replaceState(null, '', location.pathname + '#/willkommen');
  const active = load(ACTIVE, null);
  if (active && S.consent) { track('session_abort', { reason: 'app_closed', seconds: Math.round((Date.now() - active.startedAt) / 1000) }); localStorage.removeItem(ACTIVE); }
  if (S.onboarded) track('app_open', { first: false });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && S.onboarded && !location.hash.startsWith('#/karte')) track('app_open', { first: false, resume: true }); });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
  render();
})();
