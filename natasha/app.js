/* Chez Natasha — moteur de l'appli (aucune dépendance) */
(function () {
  'use strict';

  const C = window.CONFIG;
  const MATIERES = window.MATIERES || [];
  const root = document.getElementById('app');

  /* =========================================================
     Utilitaires
     ========================================================= */
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // {3/4} -> vraie fraction
  const fmt = s => String(s).replace(/\{(\d+)\/(\d+)\}/g, '<span class="frac"><span>$1</span><span>$2</span></span>');
  const say = s => String(s).replace(/\{prenom\}/g, C.prenom).replace(/\{prof\}/g, C.prof);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  function shuffle(a) {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
    return b;
  }
  function shuffleDifferent(a) {
    if (a.length < 2) return a.slice();
    let b, k = 0;
    do { b = shuffle(a); k++; } while (b.every((x, i) => x === a[i]) && k < 20);
    return b;
  }
  // Comparaison tolérante des réponses saisies
  function norm(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[’‘`´]/g, "'").replace(/-/g, ' ')
      .replace(/[.!?;:]+$/, '').replace(/\s+/g, ' ').trim();
  }
  function numNorm(s) {
    const t = norm(s).replace(/\s/g, '').replace(',', '.');
    return /^-?\d+(\.\d+)?$/.test(t) ? String(parseFloat(t)) : null;
  }
  function sameAnswer(rep, answers) {
    const n = norm(rep), nn = numNorm(rep);
    if (!n) return false;
    return answers.some(a => norm(a) === n || (nn !== null && numNorm(a) === nn));
  }

  /* =========================================================
     Sauvegarde (localStorage, avec repli en mémoire)
     ========================================================= */
  let S = { fiches: {}, evals: {}, badges: {} };
  try {
    const raw = localStorage.getItem(C.cleStockage);
    if (raw) { const d = JSON.parse(raw); S = { fiches: d.fiches || {}, evals: d.evals || {}, badges: d.badges || {} }; }
  } catch (e) { /* stockage indisponible : on garde en mémoire */ }
  function save() { try { localStorage.setItem(C.cleStockage, JSON.stringify(S)); } catch (e) { /* ignore */ } }

  /* =========================================================
     Illustrations : Natasha, badges, icônes
     ========================================================= */
  let uid = 0;
  function natachaSVG(mood) {
    const id = 'nc' + (++uid);
    const brows = mood === 'think'
      ? '<path d="M45 43 Q51 40 56 43 M64 40 Q70 36 76 40" fill="none" stroke="#3B2A2A" stroke-width="2.2" stroke-linecap="round"/>'
      : '<path d="M45 43 Q51 40 56 43 M64 43 Q69 40 75 43" fill="none" stroke="#3B2A2A" stroke-width="2.2" stroke-linecap="round"/>';
    const mouth = mood === 'wow'
      ? '<path d="M51 61 Q60 76 69 61 Z" fill="#B5473A"/>'
      : mood === 'think'
        ? '<path d="M54 65 Q60 66 67 63" fill="none" stroke="#B5473A" stroke-width="2.6" stroke-linecap="round"/>'
        : '<path d="M51 62 Q60 70 69 62" fill="none" stroke="#B5473A" stroke-width="2.6" stroke-linecap="round"/>';
    return '<svg viewBox="0 0 120 120" role="img" aria-label="' + esc(C.prof) + '">' +
      '<defs><clipPath id="' + id + '"><circle cx="60" cy="60" r="58"/></clipPath></defs>' +
      '<circle cx="60" cy="60" r="58" fill="#26327A"/>' +
      '<g clip-path="url(#' + id + ')"><circle cx="16" cy="30" r="1.8" fill="#fff"/><circle cx="104" cy="54" r="1.6" fill="#FFE08A"/><circle cx="24" cy="88" r="1.5" fill="#fff"/><circle cx="98" cy="20" r="2" fill="#fff"/><circle cx="30" cy="12" r="1.3" fill="#FFE08A"/></g>' +
      '<g clip-path="url(#' + id + ')">' +
      '<path d="M76 28 C104 20 110 56 94 74 C96 54 88 44 78 38Z" fill="#3B2A2A"/>' +
      '<path d="M18 120 C20 90 38 82 60 82 C82 82 100 90 102 120Z" fill="#4B4FC4"/>' +
      '<path d="M50 82 L60 95 L70 82Z" fill="#FFF8EC"/><path d="M60 95 V120" stroke="#FFF8EC" stroke-width="2.5"/>' +
      '<rect x="54" y="68" width="12" height="16" rx="5" fill="#E8B48F"/>' +
      '<ellipse cx="60" cy="50" rx="21" ry="23" fill="#F2C4A0"/>' +
      '<path d="M37 50 C32 26 48 17 62 17 C78 17 87 29 83 46 C80 38 74 31 63 29 C50 29 42 36 37 50Z" fill="#3B2A2A"/>' +
      '<circle cx="80" cy="31" r="4" fill="#FFC857"/>' +
      '<path d="M90.0 92.0 L92.0 97.2 L97.6 97.5 L93.2 101.1 L94.7 106.5 L90.0 103.4 L85.3 106.5 L86.8 101.1 L82.4 97.5 L88.0 97.2Z" fill="#FFC857"/>' +
      '<ellipse cx="51" cy="51" rx="3.2" ry="3.9" fill="#1F2A44"/><ellipse cx="69" cy="51" rx="3.2" ry="3.9" fill="#1F2A44"/>' +
      '<circle cx="52.2" cy="49.6" r="1.2" fill="#fff"/><circle cx="70.2" cy="49.6" r="1.2" fill="#fff"/>' +
      brows + mouth +
      '<circle cx="43" cy="60" r="4" fill="#F29C8A" opacity=".5"/><circle cx="77" cy="60" r="4" fill="#F29C8A" opacity=".5"/>' +
      '</g></svg>';
  }

  function starPath(cx, cy, R, r) {
    const p = [];
    for (let k = 0; k < 10; k++) {
      const ang = -Math.PI / 2 + k * Math.PI / 5, rad = k % 2 ? r : R;
      p.push((cx + rad * Math.cos(ang)).toFixed(1) + ' ' + (cy + rad * Math.sin(ang)).toFixed(1));
    }
    return 'M' + p.join(' L') + 'Z';
  }
  // icônes des badges : blanches, dessinées sur un médaillon coloré
  const BADGE_ICONS = {
    etoilefilante: '<path d="' + starPath(64, 40, 28, 12) + '"/><path d="M8 84 L44 58 M4 64 L36 50 M24 94 L48 74" stroke="currentColor" stroke-width="6" stroke-linecap="round" fill="none"/>',
    lune: '<path d="M60 8C28 10 8 34 12 62c4 22 26 34 52 30 14-2 24-8 30-16C66 80 44 58 48 32c2-10 6-18 12-24z"/><circle cx="82" cy="24" r="4"/><circle cx="90" cy="44" r="2.6"/>',
    comete: '<circle cx="68" cy="32" r="17"/><path d="M58 44C42 56 26 72 8 94c26-8 48-22 68-44z"/><path d="M50 36C38 40 22 48 6 62c18-4 34-8 46-14z" opacity=".75"/>',
    planete: '<circle cx="50" cy="50" r="25"/><ellipse cx="50" cy="52" rx="45" ry="13" transform="rotate(-20 50 52)" fill="none" stroke="var(--bc)" stroke-width="11"/><ellipse cx="50" cy="52" rx="45" ry="13" transform="rotate(-20 50 52)" fill="none" stroke="currentColor" stroke-width="5"/>',
    etoile: '<path d="' + starPath(50, 54, 44, 18) + '"/>',
    nebuleuse: '<circle cx="36" cy="56" r="22"/><circle cx="62" cy="48" r="26"/><circle cx="50" cy="70" r="18" opacity=".85"/><circle cx="16" cy="20" r="3"/><circle cx="86" cy="16" r="2.5"/><circle cx="90" cy="84" r="2.5"/>',
    galaxie: '<path d="M50 50C50 40 62 38 66 48C70 62 50 72 38 62C24 50 34 28 54 26C78 24 92 46 84 66" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="50" r="7"/><circle cx="18" cy="24" r="3"/><circle cx="84" cy="86" r="3"/><circle cx="16" cy="78" r="2.4"/>',
    astronaute: '<path d="M50 6C66 18 70 40 66 62H34C30 40 34 18 50 6z"/><circle cx="50" cy="34" r="8" fill="var(--bc)"/><path d="M34 50L16 72L34 68zM66 50L84 72L66 68z"/><path d="M42 68L50 94L58 68z" opacity=".8"/>'
  };
  function medalHTML(b, locked) {
    return '<span class="medal' + (locked ? ' lock' : '') + '"' + (locked ? '' : ' style="--bc:' + (b.couleur || '#4A4EC2') + '"') + '><svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">' +
      (BADGE_ICONS[b.icone] || BADGE_ICONS.etoile) + '</svg></span>';
  }

  const ICONS = {
    maths: '<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M12 90V10l78 80zM30 70V44l26 26z"/></svg>',
    francais: '<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><path d="M50 24C40 16 22 14 8 18v60c14-4 32-2 42 6 10-8 28-10 42-6V18C78 14 60 16 50 24z"/><path d="M50 26v56" stroke="var(--c)" stroke-width="4" fill="none"/></svg>',
    histgeo: '<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><path d="M50 10 L92 32 H8Z M14 38h72v8H14z M20 50h12v30H20z M44 50h12v30H44z M68 50h12v30H68z M10 84h80v8H10z"/></svg>',
    anglais: '<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><path d="M12 14h76a6 6 0 0 1 6 6v46a6 6 0 0 1-6 6H48L26 90V72H12a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6z"/><text x="50" y="55" text-anchor="middle" font-size="34" font-weight="800" fill="var(--c)" font-family="system-ui,sans-serif">Hi!</text></svg>',
    svt: '<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><path d="M86 12C44 8 14 28 14 62c0 8 3 14 6 18C14 88 12 92 12 92h8c2-4 5-8 8-12 6 4 12 6 20 6 34 0 40-44 38-74z"/><path d="M24 80C40 56 58 40 76 28" stroke="var(--c)" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>'
  };

  /* =========================================================
     Icônes d'interface, voix (écouter / parler), cartes mentales
     ========================================================= */
  const UI = {
    map: '<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"><path d="M40 42 L22 26 M60 42 L78 26 M40 58 L22 74 M60 58 L78 74"/></g><g fill="currentColor"><circle cx="50" cy="50" r="15"/><circle cx="16" cy="20" r="9"/><circle cx="84" cy="20" r="9"/><circle cx="16" cy="80" r="9"/><circle cx="84" cy="80" r="9"/></g></svg>',
    play: '<svg viewBox="0 0 100 100" aria-hidden="true" fill="currentColor"><path d="M12 38h18l24-20v64L30 62H12z"/><path d="M66 34c8 8 8 24 0 32M77 22c14 14 14 42 0 56" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>',
    mic: '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="36" y="8" width="28" height="50" rx="14" fill="currentColor"/><path d="M24 46c0 16 11 28 26 28s26-12 26-28M50 74v16M36 90h28" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>'
  };
  const CARTES = window.CARTES || {};

  // --- voix : écouter (synthèse) et parler (reconnaissance) ---
  const VOIX = Object.assign({ lang: 'en-GB', vitesse: 0.85 }, C.voix || {});
  const synth = window.speechSynthesis || null;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  let rec = null;

  let lastU = null;
  function speak(text) {
    if (!synth || !text) return;
    try {
      // le micro garde la session audio de l'iPad : on le coupe avant de parler
      try { if (rec) { rec.abort(); } } catch (e) { /* ignore */ }
      const busy = synth.speaking || synth.pending;
      const say1 = (withVoice) => {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = VOIX.lang; u.rate = VOIX.vitesse; u.volume = 1;
        if (withVoice) {
          const vs = synth.getVoices() || [];
          const lg = x => String(x.lang).replace('_', '-');
          const v = vs.find(x => lg(x) === VOIX.lang) || vs.find(x => lg(x).toLowerCase().indexOf('en') === 0);
          if (v) u.voice = v;
        }
        let started = false;
        u.onstart = () => { started = true; };
        lastU = u; // garde une référence : Safari peut sinon couper la voix
        try { synth.resume(); } catch (e) { /* ignore */ }
        synth.speak(u);
        // pas de son au bout d'1,2 s : on réessaie une fois avec la voix par défaut
        if (withVoice) setTimeout(() => {
          if (!started && lastU === u && !synth.speaking) { try { synth.cancel(); } catch (e) { /* ignore */ } setTimeout(() => say1(false), 150); }
        }, 1200);
      };
      // Safari : parler juste après cancel() reste muet, on laisse un court instant
      if (busy) { synth.cancel(); setTimeout(() => say1(true), 150); } else say1(true);
    } catch (e) { /* ignore */ }
  }
  if (synth && synth.addEventListener) { try { synth.addEventListener('voiceschanged', () => synth.getVoices()); } catch (e) { /* ignore */ } }

  let recSoon = null;
  function stopListening() { try { if (rec) rec.stop(); } catch (e) { /* ignore */ } if (recSoon) recSoon(); }
  function listen(cb) {
    if (!SR) { cb({ error: 'unsupported' }); return; }
    const wasSpeaking = synth && (synth.speaking || synth.pending);
    if (synth) { try { synth.cancel(); } catch (e) { /* ignore */ } }
    try { if (rec) { rec.onend = null; rec.onerror = null; rec.onresult = null; rec.abort(); } } catch (e) { /* ignore */ }
    let got = false, last = null, started = false, tStart = null, tQuiet = null, tHard = null, tEnd = null;
    const clear = () => { clearTimeout(tStart); clearTimeout(tQuiet); clearTimeout(tHard); clearTimeout(tEnd); };
    const done = r => { if (!got) { got = true; clear(); cb(r); } };
    const finish = () => done(last ? { heard: last } : { error: 'no-speech' });
    // si le navigateur n'envoie jamais « fin », on valide quand même 1,5 s après l'arrêt
    recSoon = () => { clearTimeout(tEnd); tEnd = setTimeout(finish, 1500); };
    const go = () => {
      if (got) return;
      try {
        const r = new SR(); rec = r;
        r.lang = VOIX.lang; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
        r.onstart = () => { started = true; };
        r.onaudiostart = () => { started = true; };
        r.onresult = e => {
          started = true;
          const res = e.results[e.results.length - 1], alts = [];
          for (let j = 0; j < res.length; j++) alts.push(res[j].transcript);
          if (alts.length) last = alts;
          if (res.isFinal) { done({ heard: alts }); return; }
          // la voix s'arrête : on laisse 2 s puis on valide ce qui a été entendu
          clearTimeout(tQuiet); tQuiet = setTimeout(stopListening, 2000);
        };
        r.onerror = e => {
          const c = e.error || 'error';
          if (c === 'aborted' && last) { finish(); return; }
          done({ error: c });
        };
        r.onend = () => finish();
        // le micro ne démarre pas du tout : on le dit au bout de 5 s
        tStart = setTimeout(() => { if (!started) { try { r.abort(); } catch (e) { /* ignore */ } done({ error: 'not-started' }); } }, 5000);
        // sécurité : au bout de 10 s on arrête et on valide ce qui a été entendu
        tHard = setTimeout(stopListening, 10000);
        r.start();
      } catch (e) { done({ error: 'error' }); }
    };
    // Safari a besoin d'un court instant après une voix de synthèse
    if (wasSpeaking) setTimeout(go, 350); else go();
  }

  const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  function words(s) {
    return norm(s).replace(/[^a-z0-9' ]/g, ' ')
      .replace(/\b(\d{1,2})\b/g, (m, d) => NUMW[+d] || m)
      .replace(/\bi'm\b/g, 'i am').replace(/\b(you|we|they)'re\b/g, '$1 are').replace(/\b(he|she|it|that|what)'s\b/g, '$1 is')
      .replace(/\bcan't\b/g, 'cannot').replace(/\bcan not\b/g, 'cannot').replace(/\b(is|are|has|have)n't\b/g, '$1 not')
      .split(/\s+/).filter(Boolean);
  }
  function lev(a, b) {
    const m = [];
    for (let i = 0; i <= a.length; i++) m[i] = [i];
    for (let j = 1; j <= b.length; j++) m[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    return m[a.length][b.length];
  }
  function speechScore(heardList, target) {
    const tw = words(target); let best = 0;
    heardList.forEach(h => {
      const hw = words(h); let ok = 0;
      tw.forEach(w => { if (hw.some(x => x === w || (w.length >= 5 && lev(x, w) <= 1))) ok++; });
      best = Math.max(best, tw.length ? ok / tw.length : 0);
    });
    return best;
  }
  function errMsg(code) {
    if (code === 'unsupported') return 'Le micro ne marche pas sur ce navigateur. Tu peux quand même répéter à voix haute !';
    if (code === 'not-allowed') return 'Le micro est bloqué : autorise-le dans les réglages du navigateur.';
    if (code === 'service-not-allowed') return 'Sur iPad : active la dictée dans Réglages > Général > Clavier.';
    if (code === 'no-speech') return 'Je n\'ai rien entendu. Réessaie un peu plus fort !';
    if (code === 'not-started') return 'Le micro ne démarre pas. Vérifie qu\'il est autorisé (et la dictée dans Réglages > Général > Clavier), ou dis la phrase sans le micro.';
    return 'Je n\'ai pas pu t\'entendre. Réessaie !';
  }
  function spMsg(st) {
    if (!st || !st.st) return '';
    if (st.st === 'listening') return 'Je t\'écoute… parle, puis touche le micro pour valider.';
    if (st.st === 'ok') return '<b>Bien dit !</b> J\'ai entendu : « ' + esc(st.heard) + ' »';
    if (st.st === 'ko') return 'J\'ai entendu : « ' + esc(st.heard) + ' ». Écoute encore et réessaie !';
    return esc(st.msg || '');
  }
  // les mots anglais en gras (<b class='en'>) deviennent des boutons « écouter »
  function speakify(html) {
    if (!synth) return html.replace(/<b class='en'>/g, '<b>');
    return html.replace(/<b class='en'>([\s\S]*?)<\/b>/g, (m, t) => {
      const plain = t.replace(/<[^>]*>/g, '');
      return '<button type="button" class="say" data-act="speak" data-s="' + esc(plain) + '" aria-label="Écouter : ' + esc(plain) + '"><b>' + t + '</b>' + UI.play + '</button>';
    });
  }

  // --- cartes mentales ---
  const MAPCOL = ['#2F6CC4', '#C24A33', '#2E8049', '#6A4BC4', '#9A6610'];
  function wrapText(t, max) {
    const ws = String(t).split(' '), lines = []; let cur = '';
    ws.forEach(w => {
      if (cur && (cur + ' ' + w).length > max) { lines.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
    });
    if (cur) lines.push(cur);
    return lines;
  }
  function svgText(lines, x, cy, size, weight, fill) {
    const step = size * 1.18, y0 = cy - (lines.length - 1) * step / 2 + size * 0.35;
    return '<text x="' + x + '" y="' + y0 + '" text-anchor="middle" font-size="' + size + '" font-weight="' + weight + '" fill="' + fill + '">' +
      lines.map((l, k) => '<tspan x="' + x + '" dy="' + (k === 0 ? 0 : step) + '">' + esc(l) + '</tspan>').join('') + '</text>';
  }
  function mapSVG(titre, br, color) {
    const W = 1300, CX = 650, GAP = 22;
    const tl = wrapText(titre, 16), ry = Math.max(60, tl.length * 18 + 34);
    const sides = [[], []];
    br.forEach((b, i) => {
      const bl = wrapText(b[0], 15), bh = bl.length * 28 + 26;
      const lv = b[1].map(x => { const l = wrapText(x, 17); return { l: l, h: l.length * 25 + 20 }; });
      const lh = lv.reduce((a, x) => a + x.h, 0) + 12 * Math.max(0, lv.length - 1);
      sides[i % 2].push({ i: i, bl: bl, bh: bh, lv: lv, lh: lh, h: Math.max(bh, lh) });
    });
    const sideH = s => s.reduce((a, x) => a + x.h, 0) + GAP * Math.max(0, s.length - 1);
    const H = Math.max(sideH(sides[0]), sideH(sides[1]), 2 * ry) + 80, cy = H / 2;
    let g = '';
    sides.forEach((s, si) => {
      const d = si === 0 ? 1 : -1;
      let y = (H - sideH(s)) / 2;
      s.forEach(x => {
        const col = MAPCOL[x.i % MAPCOL.length], by = y + x.h / 2, bx = CX + d * 271, bw = 230;
        const x1 = CX + d * 118, x2 = bx - d * bw / 2;
        g += '<path d="M' + x1 + ' ' + cy + ' C' + (x1 + d * 70) + ' ' + cy + ' ' + (x2 - d * 70) + ' ' + by + ' ' + x2 + ' ' + by + '" fill="none" stroke="' + col + '" stroke-width="7" stroke-linecap="round"/>';
        let ly = by - x.lh / 2;
        x.lv.forEach(l => {
          const lc = ly + l.h / 2, lx = CX + d * 515, lw = 218;
          g += '<path d="M' + (bx + d * bw / 2) + ' ' + by + ' C' + (bx + d * (bw / 2 + 12)) + ' ' + by + ' ' + (lx - d * (lw / 2 + 14)) + ' ' + lc + ' ' + (lx - d * lw / 2) + ' ' + lc + '" fill="none" stroke="' + col + '" stroke-width="3.5" stroke-linecap="round"/>';
          g += '<rect x="' + (lx - lw / 2) + '" y="' + ly + '" width="' + lw + '" height="' + l.h + '" rx="16" fill="' + col + '" fill-opacity=".13" stroke="' + col + '" stroke-width="2.5"/>' + svgText(l.l, lx, lc, 21, 600, '#1F2A44');
          ly += l.h + 12;
        });
        g += '<rect x="' + (bx - bw / 2) + '" y="' + (by - x.bh / 2) + '" width="' + bw + '" height="' + x.bh + '" rx="' + Math.min(26, x.bh / 2) + '" fill="' + col + '"/>' + svgText(x.bl, bx, by, 24, 800, '#fff');
        y += x.h + GAP;
      });
    });
    g += '<ellipse cx="' + CX + '" cy="' + cy + '" rx="124" ry="' + ry + '" fill="' + color + '"/>' + svgText(tl, CX, cy, 26, 800, '#fff');
    return '<svg class="mm-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Carte mentale : ' + esc(titre) + '" font-family="system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif">' + g + '</svg>';
  }
  function mapHTML(titre, br, color) {
    return '<div class="mm"><div class="mm-center" style="--c:' + color + '">' + fmt(esc(titre)) + '</div><div class="mm-branches">' +
      br.map((b, i) => '<div class="mm-b" style="--b:' + MAPCOL[i % MAPCOL.length] + '"><div class="mm-bt">' + esc(b[0]) + '</div><ul class="mm-l">' +
        b[1].map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>').join('') + '</div></div>';
  }
  const ov = document.createElement('div');
  ov.id = 'ov';
  document.body.appendChild(ov);
  let mapOpen = null;
  function drawMap() {
    const f = mapOpen && findChap(mapOpen), br = mapOpen && CARTES[mapOpen];
    if (!f || !br) { ov.innerHTML = ''; document.body.style.overflow = ''; return; }
    const wide = window.innerWidth >= 760;
    ov.innerHTML = '<div class="mm-ov" role="dialog" aria-modal="true" aria-label="Carte mentale"><div class="mm-top"><div><small>Carte mentale · ' + esc(f.m.court) + '</small><h2>' + fmt(esc(f.c.titre)) + '</h2></div>' +
      '<button class="btn" data-act="mapclose">Fermer ✕</button></div><div class="mm-body">' + (wide ? mapSVG(f.c.titre, br, f.m.couleur) : mapHTML(f.c.titre, br, f.m.couleur)) + '</div></div>';
    document.body.style.overflow = 'hidden';
  }
  function openMap(id) { mapOpen = id; drawMap(); }
  function closeMap() { if (mapOpen) { mapOpen = null; drawMap(); } }
  ov.addEventListener('click', e => { if (e.target.closest('[data-act="mapclose"]')) closeMap(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMap(); });
  window.addEventListener('resize', () => { if (mapOpen) drawMap(); });

  /* =========================================================
     Progression, badges
     ========================================================= */
  function findChap(id) {
    for (const m of MATIERES) for (const c of m.chapitres) if (c.id === id) return { m, c };
    return null;
  }
  const starsOf = id => (S.evals[id] || {}).stars || 0;
  // délai (en heures) avant qu'une nouvelle évaluation d'un chapitre puisse changer ses étoiles et ses XP
  const DELAI = (typeof C.delaiRefaire === 'number' ? C.delaiRefaire : 24) * 3600 * 1000;
  function lockLeft(id) {
    const ev = S.evals[id];
    if (!DELAI || !ev || !ev.t) return 0;
    return Math.max(0, ev.t + DELAI - Date.now());
  }
  function leftTxt(ms) {
    const h = Math.ceil(ms / 3600000);
    return h <= 1 ? 'dans moins d\'1 h' : h < 24 ? 'dans ' + h + ' h' : 'demain';
  }
  function totalXP() {
    let t = 0;
    MATIERES.forEach(m => m.chapitres.forEach(c => {
      t += (S.fiches[c.id] ? C.xp.ficheLue : 0) + ((S.evals[c.id] || {}).xp || 0);
    }));
    return t;
  }
  function badgeIdx(xp) { let k = -1; C.badges.forEach((b, i) => { if (xp >= b.xp) k = i; }); return k; }
  function today() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function dateFr(iso) {
    const p = String(iso || '').split('-'); if (p.length !== 3) return '';
    const m = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    return parseInt(p[2], 10) + ' ' + m[parseInt(p[1], 10) - 1];
  }
  const eur = n => String(n).replace('.', ',') + ' ' + (C.devise || '€');
  // note la date des badges gagnés et renvoie ceux qui viennent d'être débloqués
  function syncBadges() {
    const xp = totalXP(), fresh = [];
    C.badges.forEach(b => { if (xp >= b.xp && !S.badges[b.nom]) { S.badges[b.nom] = today(); fresh.push(b); } });
    if (fresh.length) save();
    return fresh;
  }
  function badgeUp(list) {
    return list.map(b => '<a class="up" href="#/b">' + medalHTML(b, false) + '<div><b>Nouveau badge !</b><br>' + esc(b.nom) +
      (C.afficherMontants ? '<br><span class="xpwin">+ ' + eur(b.montant) + ' d\'argent de poche</span>' : '') + '</div></a>').join('');
  }
  function subjStars(m) { return m.chapitres.reduce((a, c) => a + starsOf(c.id), 0); }
  const starsHTML = n => '<span class="st" role="img" aria-label="' + n + ' étoile' + (n > 1 ? 's' : '') + ' sur 3">' +
    [0, 1, 2].map(i => '<span class="' + (i < n ? 'on' : '') + '">★</span>').join('') + '</span>';

  /* =========================================================
     Composants
     ========================================================= */
  function natacha(text, mood, small) {
    return '<div class="nat' + (small ? ' small' : '') + '"><div class="av">' + natachaSVG(mood || 'happy') + '</div>' +
      '<div class="bubble">' + text + '</div></div>';
  }
  function topbar(back, backLabel) {
    const xp = totalXP(), i = badgeIdx(xp), b = C.badges[i], nx = C.badges[i + 1];
    const base = b ? b.xp : 0;
    const pct = nx ? Math.round((xp - base) / (nx.xp - base) * 100) : 100;
    const left = back
      ? '<a class="back" href="' + back + '">‹ <span>' + esc(backLabel || 'Retour') + '</span></a>'
      : '<a class="brand" href="#/"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="' + starPath(50, 54, 44, 18) + '" fill="#FFC857"/></svg><span>Chez ' + esc(C.prof) + '</span></a>';
    return '<header class="top"><div class="top-in">' + left +
      '<a class="lvl" href="#/b" title="' + (nx ? 'Encore ' + (nx.xp - xp) + ' XP pour le badge ' + esc(nx.nom) : 'Tous les badges sont gagnés !') + '">' +
      '<span class="lvl-ico">' + medalHTML(b || C.badges[0], !b) + '</span>' +
      '<span class="lvl-txt"><b>' + esc(b ? b.nom : 'Mes badges') + '</b><small>' + xp + ' XP</small></span>' +
      '<span class="lvl-bar"><i style="width:' + pct + '%"></i></span></a></div></header>';
  }
  function confetti() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = document.createElement('div');
    box.className = 'confetti';
    const cols = ['#F2A900', '#2F6F8F', '#E4573D', '#3C9D5B', '#7A5BD6', '#4DA3D9'];
    let h = '';
    for (let i = 0; i < 44; i++) {
      h += '<i style="left:' + Math.random() * 100 + '%;background:' + pick(cols) + ';animation-delay:' + (Math.random() * 0.9).toFixed(2) + 's;animation-duration:' + (2.2 + Math.random() * 1.6).toFixed(2) + 's"></i>';
    }
    box.innerHTML = h;
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 4800);
  }

  /* =========================================================
     Vue : accueil
     ========================================================= */
  let confirmReset = false;

  function suggestion() {
    // matière la moins avancée, premier chapitre pas encore à 3 étoiles
    let best = null, bestRatio = 2;
    MATIERES.forEach(m => {
      const r = subjStars(m) / (3 * m.chapitres.length);
      if (r < bestRatio && m.chapitres.some(c => starsOf(c.id) < 3)) { bestRatio = r; best = m; }
    });
    if (!best) return null;
    const c = best.chapitres.find(x => starsOf(x.id) < 3);
    return { m: best, c };
  }

  function viewHome() {
    const xp = totalXP(), li = badgeIdx(xp);
    const started = Object.keys(S.fiches).length + Object.keys(S.evals).length > 0;
    const sg = suggestion();
    let msg;
    if (!started) {
      msg = '<p>Salut ' + esc(C.prenom) + ' ! Moi, c\'est <b>' + esc(C.prof) + '</b>, ta prof particulière.</p>' +
        '<p>Choisis une matière : on lit une fiche ensemble, puis je t\'interroge pour gagner des étoiles et des badges !</p>';
    } else if (sg) {
      msg = '<p>Re-bonjour ' + esc(C.prenom) + ' ! Prête à gagner des étoiles ?</p>' +
        '<p>Je te conseille : <b>' + fmt(esc(sg.c.titre)) + '</b> en ' + esc(sg.m.court) + '.</p>';
    } else {
      msg = '<p>Incroyable ' + esc(C.prenom) + ' : <b>3 étoiles partout</b> ! Tu peux refaire des évaluations pour t\'entraîner.</p>';
    }
    const advice = sg && started
      ? '<div class="advice"><a class="btn main big" style="--c:' + sg.m.couleur + '" href="#/' + (S.fiches[sg.c.id] ? 'q/' : 'f/') + sg.c.id + '">C\'est parti !</a></div>'
      : '';
    const subjects = MATIERES.map(m => {
      const st = subjStars(m), max = 3 * m.chapitres.length;
      return '<a class="subj" style="--c:' + m.couleur + '" href="#/m/' + m.id + '">' +
        '<span class="ic">' + ICONS[m.icone] + '</span><h3>' + esc(m.nom) + '</h3>' +
        '<small>' + m.chapitres.length + ' chapitres · ★ ' + st + '/' + max + '</small>' +
        '<span class="meter"><i style="width:' + Math.round(st / max * 100) + '%"></i></span></a>';
    }).join('');
    const strip = C.badges.map((b, i) => {
      const got = i <= li || xp >= b.xp;
      return '<a class="bd' + (got ? '' : ' lock') + (i === li + 1 ? ' next' : '') + '" href="#/b">' + medalHTML(b, !got) +
        '<b>' + esc(b.nom) + '</b><small>' + (got ? 'Gagné !' : b.xp + ' XP') + '</small></a>';
    }).join('');
    return topbar() + '<main class="wrap">' +
      natacha(msg, 'happy') + advice +
      '<h2 class="sec-title">Choisis ta matière</h2><div class="grid">' + subjects + '</div>' +
      '<h2 class="sec-title">Mes badges</h2><div class="bds">' + strip + '</div>' +
      '<div class="advice"><a class="btn alt" href="#/b">Voir mes badges' + (C.afficherMontants ? ' et mes récompenses' : '') + '</a></div>' +
      '<div class="foot">' + (confirmReset
        ? '<p>Tout effacer (étoiles, XP, badges) ?</p><button class="btn alt" data-act="reset-no">Non, garder</button> <button class="btn" data-act="reset-yes">Oui, effacer</button>'
        : '<button class="link" data-act="reset">Effacer ma progression</button>') + '</div>' +
      '</main>';
  }

  /* =========================================================
     Vue : mes badges
     ========================================================= */
  function viewBadges() {
    const xp = totalXP(), li = badgeIdx(xp), nx = C.badges[li + 1];
    const earned = C.badges.filter(b => xp >= b.xp);
    const gain = earned.reduce((s, b) => s + (b.montant || 0), 0);
    let msg;
    if (!earned.length) {
      msg = '<p>Pas encore de badge, ' + esc(C.prenom) + ' ! Il te faut <b>' + (nx.xp - xp) + ' XP</b> pour gagner ton premier : <b>' + esc(nx.nom) + '</b>.</p><p>Lis une fiche et réponds à une évaluation, ça va vite !</p>';
    } else if (nx) {
      msg = '<p>Tu as <b>' + earned.length + ' badge' + (earned.length > 1 ? 's' : '') + ' sur ' + C.badges.length + '</b>, ' + esc(C.prenom) + ' !</p>' +
        '<p>Prochain : <b>' + esc(nx.nom) + '</b>, encore ' + (nx.xp - xp) + ' XP.</p>';
    } else {
      msg = '<p>Incroyable ' + esc(C.prenom) + ' : <b>tu as tous les badges</b> ! Tu es une vraie exploratrice de l\'espace.</p>';
    }
    const money = C.afficherMontants
      ? '<div class="recap"><div><small>Argent de poche gagné</small><b>' + eur(gain) + '</b></div>' +
        (nx ? '<div><small>Prochain badge</small><b>+ ' + eur(nx.montant) + '</b></div>' : '') + '</div>'
      : '';
    const rows = C.badges.map((b, i) => {
      const got = xp >= b.xp, isNext = !got && i === li + 1;
      const base = i > 0 ? C.badges[i - 1].xp : 0;
      const pct = Math.max(0, Math.min(100, Math.round((xp - base) / (b.xp - base) * 100)));
      return '<article class="bdrow' + (got ? ' got' : ' lock') + (isNext ? ' next' : '') + '">' + medalHTML(b, !got) +
        '<div class="bdtx"><h3>' + esc(b.nom) + '</h3><p>' + esc(b.desc || '') + '</p>' +
        (got ? '<small class="ok">✓ Gagné' + (S.badges[b.nom] ? ' le ' + dateFr(S.badges[b.nom]) : '') + '</small>'
             : '<small>' + b.xp + ' XP' + (isNext ? ' · encore ' + (b.xp - xp) + ' XP' : '') + '</small>' +
               (isNext ? '<span class="meter dk"><i style="width:' + pct + '%"></i></span>' : '')) + '</div>' +
        (C.afficherMontants ? '<span class="rew' + (got ? ' got' : '') + '">' + (got ? '' : '+ ') + eur(b.montant) + '</span>' : '') +
        '</article>';
    }).join('');
    return topbar('#/', 'Accueil') + '<main class="wrap">' + natacha(msg, earned.length ? 'wow' : 'happy') + money +
      '<h2 class="sec-title">Mes badges</h2><div class="bdlist">' + rows + '</div></main>';
  }

  /* =========================================================
     Vue : matière
     ========================================================= */
  function viewMatiere(id) {
    const m = MATIERES.find(x => x.id === id);
    if (!m) return viewHome();
    const items = m.chapitres.map((c, i) => {
      const lu = !!S.fiches[c.id], ev = S.evals[c.id];
      return '<article class="chap"><span class="num">' + (i + 1) + '</span>' +
        '<div><h3>' + fmt(esc(c.titre)) + '</h3><p>' + fmt(esc(c.resume)) + '</p></div>' +
        '<div class="meta">' + starsHTML(starsOf(c.id)) +
        '<span class="tag' + (lu ? '' : ' no') + '">' + (lu ? 'Fiche lue' : 'Fiche à lire') + '</span>' +
        (ev ? '<span>Meilleur score : ' + ev.best + '/' + ev.total + '</span>' : '') +
        (lockLeft(c.id) ? '<span>Score modifiable ' + leftTxt(lockLeft(c.id)) + '</span>' : '') + '</div>' +
        '<div class="acts"><a class="btn' + (lu ? ' alt' : ' main') + '" href="#/f/' + c.id + '">' + (lu ? 'Relire la fiche' : 'Apprendre la fiche') + '</a>' +
        '<a class="btn' + (lu ? ' main' : ' alt') + '" href="#/q/' + c.id + '">' + (ev ? 'Me réévaluer' : 'M\'évaluer') + '</a>' +
        (CARTES[c.id] ? '<button class="btn alt" data-act="map" data-id="' + c.id + '">' + UI.map + ' Carte mentale</button>' : '') + '</div></article>';
    }).join('');
    const intro = say(m.natacha || 'On y va pas à pas, {prenom} !');
    return topbar('#/', 'Accueil') + '<main class="wrap" style="--c:' + m.couleur + '">' +
      '<div class="mhead"><span class="ic">' + ICONS[m.icone] + '</span><div><h1>' + esc(m.nom) + '</h1><small>' + m.chapitres.length + ' chapitres · ★ ' + subjStars(m) + '/' + 3 * m.chapitres.length + '</small></div></div>' +
      natacha('<p>' + intro + '</p>', 'happy', true) + items + '</main>';
  }

  /* =========================================================
     Vue : fiche
     ========================================================= */
  let F = null; // {id, page, open:{}, justXP}
  let SP = {};  // état des exercices de prononciation (fiche)

  function pagesOf(c) {
    return [{ k: 'intro' }].concat(c.fiche.map(s => ({ k: 'sec', s: s })), c.repete ? [{ k: 'repete' }] : [], [{ k: 'retenir' }]);
  }
  function ficheGo(p) {
    if (!F) return;
    const f = findChap(F.id); if (!f) return;
    const n = pagesOf(f.c).length;
    F.page = Math.max(0, Math.min(n - 1, p));
    F.seen[F.page] = true;
    if (F.page === n - 1 && !S.fiches[F.id]) { S.fiches[F.id] = true; F.justXP = true; save(); F.newBadges = syncBadges(); }
    render();
  }

  function viewFiche(id) {
    const f = findChap(id);
    if (!f) return viewHome();
    const { m, c } = f;
    if (!F || F.id !== id) { F = { id: id, page: 0, open: {}, seen: { 0: true }, justXP: false }; }
    const pages = pagesOf(c), n = pages.length, p = pages[F.page];
    let inner = '';
    if (p.k === 'intro') {
      inner = natacha('<p>' + fmt(say(c.intro)) + '</p>', 'happy') +
        '<div class="card fcard"><h2>Au programme</h2><ol class="prog">' + c.fiche.map(s => '<li>' + fmt(esc(s.t)) + '</li>').join('') + '</ol>' +
        '<p style="margin:14px 0 0;color:var(--muted)">Touche « Suivant » (ou glisse vers la gauche) pour avancer.</p></div>';
    } else if (p.k === 'sec') {
      const s = p.s;
      inner = '<article class="card fcard"><h2>' + fmt(esc(s.t)) + '</h2><ul class="pts">' + s.p.map(x => '<li>' + speakify(fmt(x)) + '</li>').join('') + '</ul>' +
        (s.vocab ? '<dl class="vocab">' + s.vocab.map(v => '<div><dt>' + speakify(fmt(v[0])) + '</dt><dd>' + speakify(fmt(v[1])) + '</dd></div>').join('') + '</dl>' : '') +
        (s.ex ? '<div class="ex"><strong>Exemple</strong>' + speakify(fmt(s.ex)) + '</div>' : '') + '</article>' +
        (s.astuce ? natacha('<p>' + fmt(say(s.astuce)) + '</p>', 'think', true) : '');
    } else if (p.k === 'repete') {
      inner = natacha('<p>Maintenant, on s\'entraîne à l\'oral ! Touche le <b>haut-parleur</b> pour écouter, puis le <b>micro</b> pour répéter.</p>', 'wow') +
        '<div class="card fcard"><h2>Répète après moi</h2>' + (SR ? '' : '<p class="rp-s">' + errMsg('unsupported') + '</p>') +
        c.repete.map((r, i) => {
          const st = SP[c.id + i];
          return '<div class="rp"><div class="rp-t"><span class="en-big">' + esc(r.en) + '</span><small>' + esc(r.fr) + '</small></div>' +
            '<div class="rp-b"><button type="button" class="ico" data-act="speak" data-s="' + esc(r.en) + '" aria-label="Écouter">' + UI.play + '</button>' +
            (SR ? '<button type="button" class="ico mic' + (st && st.st === 'listening' ? ' on' : '') + '" data-act="mic" data-i="' + i + '" aria-label="Parler">' + UI.mic + '</button>' : '') + '</div>' +
            '<p class="rp-s' + (st && st.st === 'ok' ? ' good' : '') + '">' + spMsg(st) + '</p></div>';
        }).join('') + '</div>';
    } else {
      inner = natacha('<p>' + (F.justXP ? '<span class="xpwin">+' + C.xp.ficheLue + ' XP</span><br>' : '') +
        'Bravo, tu as lu toute la fiche ! Teste-toi : touche chaque carte, réponds dans ta tête, puis regarde la réponse.</p>', 'wow') + (F.newBadges && F.newBadges.length ? badgeUp(F.newBadges) : '') +
        '<div class="card fcard"><h2>À retenir</h2>' +
        c.retenir.map((r, i) => '<button class="flash' + (F.open[i] ? ' open' : '') + '" data-act="flip" data-i="' + i + '"><div class="q">' + fmt(r[0]) + '</div>' +
          (F.open[i] ? '<div class="r">' + fmt(r[1]) + '</div>' : '<div class="hint">Touche pour voir la réponse</div>') + '</button>').join('') + '</div>';
    }
    const dots = pages.map((_, i) => '<button class="' + (i === F.page ? 'on' : (F.seen[i] ? 'seen' : '')) + '" data-act="gopage" data-i="' + i + '" aria-label="Page ' + (i + 1) + '"></button>').join('');
    const last = F.page === n - 1;
    return topbar('#/m/' + m.id, m.court) + '<main class="wrap" style="--c:' + m.couleur + '">' +
      '<div class="fhead"><div><small>Fiche · ' + esc(m.nom) + ' · page ' + (F.page + 1) + '/' + n + '</small><h1>' + fmt(esc(c.titre)) + '</h1></div>' +
      (CARTES[c.id] ? '<button class="mapbtn" data-act="map" data-id="' + c.id + '" aria-label="Carte mentale">' + UI.map + '<span>Carte mentale</span></button>' : '') + '</div>' + inner + '</main>' +
      '<nav class="fnav" style="--c:' + m.couleur + '"><div class="fnav-in">' +
      '<button class="btn alt" data-act="fprev"' + (F.page === 0 ? ' disabled' : '') + '>‹ Précédent</button>' +
      '<div class="dots">' + dots + '</div>' +
      (last ? '<a class="btn main" href="#/q/' + c.id + '">Évaluation ›</a>' : '<button class="btn main" data-act="fnext">Suivant ›</button>') +
      '</div></nav>';
  }

  /* =========================================================
     Vue : évaluation
     ========================================================= */
  let Q = null;
  const BONNES = ['Bravo {prenom} !', 'Exactement !', 'Bien joué !', 'Parfait, tu l\'as !', 'Excellent !', 'Super, continue comme ça !', 'Oui, c\'est ça !'];
  const MAUVAISES = ['Pas tout à fait…', 'Presque !', 'Ce n\'est pas ça, mais on apprend en se trompant.', 'Aïe, pas cette fois !', 'Oups, regarde la correction.'];

  function prepare(q, idx) {
    const it = { q: q, idx: idx };
    if (q.t === 'qcm') it.o = shuffle(q.c.map((t, i) => ({ t: t, ok: i === q.a })));
    if (q.t === 'assoc') it.r = shuffleDifferent(q.p.map((_, i) => i));
    if (q.t === 'ordre') it.s = shuffleDifferent(q.o.map((_, i) => i));
    return it;
  }
  function freshCur() { return { chosen: null, value: '', matched: [], sel: null, errors: 0, picks: [], shake: null, done: false, correct: null, note: '', tries: 0, sp: null }; }

  function startQuiz(id, onlyIdx) {
    const f = findChap(id); if (!f) return;
    const list = f.c.questions.map((q, i) => ({ q: q, i: i })).filter(x => !onlyIdx || onlyIdx.includes(x.i));
    Q = { id: id, m: f.m, c: f.c, items: list.map(x => prepare(x.q, x.i)), i: 0, score: 0, wrong: [], retry: !!onlyIdx, cur: freshCur(), result: null };
  }

  function answerDone(correct) {
    const cur = Q.cur, it = Q.items[Q.i];
    cur.done = true; cur.correct = correct;
    if (correct) Q.score++; else Q.wrong.push(it.idx);
  }

  const HELP = {
    qcm: 'Choisis la bonne réponse.',
    vf: 'Vrai ou faux ?',
    saisie: 'Écris ta réponse puis valide.',
    assoc: 'Touche un élément à gauche, puis celui qui lui correspond à droite.',
    ordre: 'Touche les éléments dans le bon ordre, un par un.',
    ecoute: 'Touche « Écouter », puis écris ce que tu entends.',
    parle: 'Écoute la phrase, puis dis-la à voix haute avec le micro.'
  };

  function saisieForm(cur) {
    return '<form class="answer" data-form="saisie" autocomplete="off"><input id="ans" type="text" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" ' +
        'placeholder="Ta réponse…" aria-label="Ta réponse" value="' + esc(cur.value) + '"' + (cur.done ? ' disabled class="' + (cur.correct ? 'ok' : 'ko') + '"' : '') + '>' +
        (cur.done ? '' : '<button class="btn main" type="submit">Valider</button>') + '</form>';
  }

  function bodyQuestion(it, cur) {
    const q = it.q;
    if (q.t === 'qcm') {
      return '<div class="choices">' + it.o.map((o, i) => {
        let cls = '';
        if (cur.done) cls = o.ok ? 'ok' : (i === cur.chosen ? 'ko' : 'dim');
        return '<button class="choice ' + cls + '" data-act="qcm" data-i="' + i + '"' + (cur.done ? ' disabled' : '') + '>' + fmt(o.t) + '</button>';
      }).join('') + '</div>';
    }
    if (q.t === 'vf') {
      const mk = (val, label) => {
        let cls = '';
        if (cur.done) cls = (q.a === val) ? 'ok' : (cur.chosen === val ? 'ko' : 'dim');
        return '<button class="choice ' + cls + '" data-act="vf" data-v="' + (val ? 1 : 0) + '"' + (cur.done ? ' disabled' : '') + '>' + label + '</button>';
      };
      return '<div class="vf">' + mk(true, 'Vrai') + mk(false, 'Faux') + '</div>';
    }
    if (q.t === 'saisie') return saisieForm(cur);
    if (q.t === 'ecoute') {
      return '<div class="listen"><button type="button" class="bigplay" data-act="speak" data-s="' + esc(q.say) + '">' + UI.play + '<span>Écouter</span></button></div>' + saisieForm(cur);
    }
    if (q.t === 'parle') {
      const sp = cur.sp || {}, busy = sp.st === 'listening';
      return '<div class="speakcard"><div class="en-big">' + esc(q.say) + '</div>' + (q.fr ? '<small>' + esc(q.fr) + '</small>' : '') +
        '<div class="rp-b"><button type="button" class="ico" data-act="speak" data-s="' + esc(q.say) + '" aria-label="Écouter">' + UI.play + '</button>' +
        (SR ? '<button type="button" class="ico mic' + (busy ? ' on' : '') + '" data-act="qmic"' + (cur.done ? ' disabled' : '') + ' aria-label="Parler">' + UI.mic + '</button>' : '') + '</div>' +
        '<p class="rp-s">' + (cur.done ? '' : (SR ? spMsg(sp) : errMsg('unsupported'))) + '</p>' +
        (cur.done ? '' : ((!SR || (sp && sp.st === 'err')) ? '<button class="btn main" data-act="selfok">Je l\'ai dit à voix haute</button> ' : '') + (!SR || cur.tries >= 1 || (sp && sp.st === 'err') ? '<button class="link" data-act="skip">Je passe cette question</button>' : '')) + '</div>';
    }
    if (q.t === 'assoc') {
      const left = q.p.map((p, i) => {
        const mi = cur.matched.includes(i);
        return '<button class="pair' + (mi ? ' m' + (i % 6) : '') + (cur.sel === i ? ' sel' : '') + '" data-act="aL" data-i="' + i + '"' + (mi || cur.done ? ' disabled' : '') + '>' + fmt(p[0]) + '</button>';
      }).join('');
      const right = it.r.map(i => {
        const mi = cur.matched.includes(i);
        return '<button class="pair' + (mi ? ' m' + (i % 6) : '') + (cur.shake === i ? ' shake' : '') + '" data-act="aR" data-i="' + i + '"' + (mi || cur.done ? ' disabled' : '') + '>' + fmt(q.p[i][1]) + '</button>';
      }).join('');
      return '<div class="cols"><div class="col">' + left + '</div><div class="col">' + right + '</div></div>';
    }
    // ordre
    const picked = '<ol class="seq">' + cur.picks.map(i => '<li>' + fmt(q.o[i]) + '</li>').join('') + '</ol>';
    const pool = '<div class="pool">' + it.s.filter(i => !cur.picks.includes(i)).map(i =>
      '<button class="pair' + (cur.shake === i ? ' shake' : '') + '" data-act="oT" data-i="' + i + '">' + fmt(q.o[i]) + '</button>').join('') + '</div>';
    return picked + pool;
  }

  function goodAnswerText(it) {
    const q = it.q;
    if (q.t === 'qcm') return fmt(q.c[q.a]);
    if (q.t === 'vf') return q.a ? 'Vrai' : 'Faux';
    if (q.t === 'saisie') return fmt(q.a[0]);
    if (q.t === 'ecoute' || q.t === 'parle') return esc(q.say);
    return '';
  }

  function feedback(it, cur) {
    const q = it.q, last = Q.i === Q.items.length - 1;
    let head, extra = '';
    if (cur.correct) {
      head = say(pick(BONNES));
      if ((q.t === 'assoc' || q.t === 'ordre') && cur.errors === 0) head += ' Sans aucune erreur !';
    } else {
      head = pick(MAUVAISES);
      if (q.t === 'assoc' || q.t === 'ordre') {
        extra = '<div class="good-ans">Tu as trouvé la bonne solution, mais avec ' + cur.errors + ' erreur' + (cur.errors > 1 ? 's' : '') + ' : pas de point cette fois.</div>';
      } else {
        extra = '<div class="good-ans">La bonne réponse : ' + goodAnswerText(it) + '</div>';
      }
    }
    return '<div class="fb ' + (cur.correct ? 'ok' : 'ko') + '" id="fb" role="status" aria-live="polite">' +
      natacha('<div class="head">' + head + '</div>' + (q.e ? '<p>' + fmt(q.e) + '</p>' : '') + extra, cur.correct ? 'wow' : 'think') +
      '<button class="btn main big" data-act="next">' + (last ? 'Voir mon résultat' : 'Question suivante ›') + '</button></div>';
  }

  function viewQuiz() {
    if (!Q) return viewHome();
    if (Q.result) return viewResult();
    const it = Q.items[Q.i], cur = Q.cur, n = Q.items.length;
    return topbar('#/m/' + Q.m.id, 'Quitter') + '<main class="wrap" style="--c:' + Q.m.couleur + '">' +
      '<div class="qhead"><span>' + (Q.retry ? 'Je corrige mes erreurs' : 'Évaluation') + ' · ' + fmt(esc(Q.c.titre)) + '</span><b>' + (Q.i + 1) + '/' + n + '</b></div>' +
      '<div class="pbar"><i style="width:' + ((Q.i + (cur.done ? 1 : 0)) / n * 100) + '%"></i></div>' +
      '<section class="card qcard"><p class="qtext">' + fmt(it.q.q) + '</p><p class="qhelp">' + HELP[it.q.t] + '</p>' + bodyQuestion(it, cur) + '</section>' +
      (cur.done ? feedback(it, cur) : '') + '</main>';
  }

  function finishQuiz() {
    const n = Q.items.length, score = Q.score;
    const ratio = score / n;
    const stars = ratio >= C.etoiles.trois ? 3 : ratio >= C.etoiles.deux ? 2 : ratio >= C.etoiles.une ? 1 : 0;
    const res = { score: score, n: n, stars: stars, gain: 0, newBadges: [], locked: 0, fact: pick(C.faits) };
    const left = Q.retry ? 0 : lockLeft(Q.id);
    if (left > 0) {
      // trop tôt : c'est de l'entraînement, ça ne change ni les étoiles ni les XP
      const pv = S.evals[Q.id]; pv.essais = (pv.essais || 0) + 1; save();
      res.locked = left;
    } else if (!Q.retry) {
      const prev = S.evals[Q.id];
      const earn = score * C.xp.bonneReponse + stars * C.xp.etoile;
      res.gain = Math.max(0, earn - (prev ? prev.xp || 0 : 0));
      const better = !prev || score > prev.best || (score === prev.best && earn > (prev.xp || 0));
      S.evals[Q.id] = {
        best: better ? score : prev.best, total: n, stars: better ? stars : prev.stars,
        xp: better ? earn : prev.xp, essais: ((prev && prev.essais) || 0) + 1, t: Date.now()
      };
      save();
      res.newBadges = syncBadges();
    }
    Q.result = res;
    if (stars >= 2 || res.newBadges.length || (Q.retry && score === n)) setTimeout(confetti, 150);
  }

  function viewResult() {
    const r = Q.result;
    let nat, mood = 'happy';
    if (r.locked) {
      nat = r.score === r.n ? 'Bravo {prenom}, 10 sur 10 en entraînement ! Reviens demain pour le faire compter.' : 'Bien essayé {prenom} ! Relis la fiche, et reviens plus tard pour améliorer tes étoiles.';
      mood = r.score === r.n ? 'wow' : 'think';
    } else if (Q.retry) {
      nat = r.score === r.n ? 'Parfait {prenom} : tu as corrigé toutes tes erreurs ! Maintenant, tu ne les referas plus.' : 'Tu en as corrigé ' + r.score + ' sur ' + r.n + '. Relis la fiche et recommence, tu vas y arriver !';
      mood = r.score === r.n ? 'wow' : 'think';
    } else if (r.stars === 3) { nat = 'Trois étoiles ! Tu maîtrises ce chapitre, {prenom}. Je suis fière de toi !'; mood = 'wow'; }
    else if (r.stars === 2) { nat = 'Très bien {prenom} ! Encore un petit effort et ce sera trois étoiles.'; mood = 'wow'; }
    else if (r.stars === 1) { nat = 'C\'est un bon début. Relis la fiche avec moi, puis on réessaie !'; mood = 'think'; }
    else { nat = 'On n\'a pas encore tout retenu, mais ce n\'est pas grave : relis la fiche et on refait ça ensemble.'; mood = 'think'; }
    const wrongs = Q.wrong.length;
    return topbar('#/m/' + Q.m.id, Q.m.court) + '<main class="wrap" style="--c:' + Q.m.couleur + '">' +
      '<section class="card res fcard"><h1 style="font-size:20px;margin-bottom:8px">' + fmt(esc(Q.c.titre)) + '</h1>' +
      '<div class="score">' + r.score + '<small> / ' + r.n + '</small></div>' +
      (Q.retry || r.locked ? '' : '<div class="bigst" role="img" aria-label="' + r.stars + ' étoiles">' + [0, 1, 2].map(i => '<span class="' + (i < r.stars ? 'on' : '') + '">★</span>').join('') + '</div>') +
      (r.gain ? '<span class="xpwin">+' + r.gain + ' XP</span>' : '') +
      (r.locked ? '<div class="trainnote"><b>Entraînement</b><br>Ton score de départ est déjà enregistré. Pour changer tes étoiles, refais cette évaluation <b>' + leftTxt(r.locked) + '</b> : d\'ici là, relis la fiche !</div>' : '') +
      (r.newBadges && r.newBadges.length ? badgeUp(r.newBadges) : '') +
      '</section>' + natacha('<p>' + say(nat) + '</p>', mood) +
      '<div class="fact"><strong>Le saviez-vous ?</strong> ' + esc(r.fact) + '</div>' +
      '<div class="resacts">' +
      (wrongs ? '<button class="btn main big" data-act="retry">Corriger mes ' + wrongs + ' erreur' + (wrongs > 1 ? 's' : '') + '</button>' : '') +
      '<a class="btn alt" href="#/f/' + Q.id + '">Relire la fiche</a>' +
      '<button class="btn alt" data-act="restart">Refaire toute l\'évaluation</button>' +
      '<a class="btn alt" href="#/m/' + Q.m.id + '">Autres chapitres</a></div></main>';
  }

  /* =========================================================
     Rendu et routage
     ========================================================= */
  let view = 'home';
  function render() {
    let html;
    if (view === 'fiche') html = viewFiche(F && F.id);
    else if (view === 'quiz') html = viewQuiz();
    else if (view === 'matiere') html = viewMatiere(currentId);
    else if (view === 'badges') html = viewBadges();
    else html = viewHome();
    root.innerHTML = html;
    // éléments transitoires (secousse) : à usage unique
    if (Q && Q.cur) Q.cur.shake = null;
  }
  let currentId = null;

  function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const k = parts[0], id = parts[1];
    window.scrollTo(0, 0);
    document.querySelectorAll('.confetti').forEach(n => n.remove());
    closeMap();
    if (synth) { try { synth.cancel(); } catch (e) { /* ignore */ } }
    if (k === 'm' && MATIERES.some(m => m.id === id)) { view = 'matiere'; currentId = id; }
    else if (k === 'f' && findChap(id)) { view = 'fiche'; if (!F || F.id !== id) F = null; F = F || { id: id, page: 0, open: {}, seen: { 0: true }, justXP: false }; }
    else if (k === 'q' && findChap(id)) { view = 'quiz'; if (!Q || Q.id !== id || Q.result || Q.retry) startQuiz(id); }
    else if (k === 'b') { view = 'badges'; }
    else { view = 'home'; }
    if (view !== 'fiche') F = null;
    if (view !== 'quiz' && view !== 'home') { /* garder Q seulement dans l'évaluation */ }
    if (view !== 'quiz') Q = null;
    render();
  }
  window.addEventListener('hashchange', route);
  syncBadges();

  /* =========================================================
     Interactions
     ========================================================= */
  function scrollToFeedback() {
    const el = document.getElementById('fb');
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function submitSaisie() {
    const it = Q.items[Q.i], cur = Q.cur;
    const input = document.getElementById('ans');
    const v = input ? input.value : cur.value;
    if (!String(v).trim()) { if (input) input.focus(); return; }
    cur.value = v;
    answerDone(sameAnswer(v, it.q.a));
    render(); scrollToFeedback();
  }

  root.addEventListener('submit', e => {
    if (e.target.matches('[data-form="saisie"]')) { e.preventDefault(); if (view === 'quiz' && Q && !Q.cur.done) submitSaisie(); }
  });

  root.addEventListener('click', e => {
    const t = e.target.closest('[data-act]');
    if (!t) return;
    const act = t.getAttribute('data-act'), i = parseInt(t.getAttribute('data-i'), 10);

    if (act === 'speak') { speak(t.getAttribute('data-s') || ''); return; }
    if (act === 'map') { openMap(t.getAttribute('data-id')); return; }

    // accueil
    if (act === 'reset') { confirmReset = true; render(); return; }
    if (act === 'reset-no') { confirmReset = false; render(); return; }
    if (act === 'reset-yes') { S = { fiches: {}, evals: {}, badges: {} }; save(); confirmReset = false; render(); return; }

    // fiche
    if (view === 'fiche' && F) {
      if (act === 'fnext') return ficheGo(F.page + 1);
      if (act === 'fprev') return ficheGo(F.page - 1);
      if (act === 'gopage') return ficheGo(i);
      if (act === 'flip') { F.open[i] = !F.open[i]; render(); return; }
      if (act === 'mic') {
        const fc = findChap(F.id), r = fc && fc.c.repete && fc.c.repete[i], key = F.id + i;
        if (!r) return;
        if (SP[key] && SP[key].st === 'listening') { stopListening(); return; }
        SP[key] = { st: 'listening' }; render();
        listen(res => {
          if (res.error) SP[key] = { st: 'err', msg: errMsg(res.error) };
          else SP[key] = { st: speechScore(res.heard, r.en) >= 0.75 ? 'ok' : 'ko', heard: res.heard[0] };
          render();
        });
        return;
      }
    }

    // évaluation
    if (view !== 'quiz' || !Q || Q.result) return;
    const it = Q.items[Q.i], cur = Q.cur;
    if (act === 'next') {
      if (Q.i < Q.items.length - 1) { Q.i++; Q.cur = freshCur(); render(); window.scrollTo(0, 0); }
      else { finishQuiz(); render(); window.scrollTo(0, 0); }
      return;
    }
    if (cur.done) return;
    if (act === 'qcm') { cur.chosen = i; answerDone(it.o[i].ok); render(); scrollToFeedback(); }
    else if (act === 'vf') { const v = t.getAttribute('data-v') === '1'; cur.chosen = v; answerDone(v === it.q.a); render(); scrollToFeedback(); }
    else if (act === 'aL') { cur.sel = i; render(); }
    else if (act === 'aR') {
      if (cur.sel === null) return;
      if (cur.sel === i) {
        cur.matched.push(i); cur.sel = null;
        if (cur.matched.length === it.q.p.length) { answerDone(cur.errors === 0); }
      } else { cur.errors++; cur.shake = i; }
      render();
      if (cur.done) scrollToFeedback();
    }
    else if (act === 'qmic') {
      if (cur.sp && cur.sp.st === 'listening') { stopListening(); return; }
      cur.sp = { st: 'listening' }; render();
      listen(res => {
        if (!Q || Q.cur !== cur || cur.done) return;
        if (res.error) cur.sp = { st: 'err', msg: errMsg(res.error) };
        else {
          cur.tries++;
          const ok = speechScore(res.heard, it.q.say) >= 0.75;
          cur.sp = { st: ok ? 'ok' : 'ko', heard: res.heard[0] };
          if (ok) answerDone(true); else if (cur.tries >= 2) answerDone(false);
        }
        render(); if (cur.done) scrollToFeedback();
      });
    }
    else if (act === 'selfok') { answerDone(true); render(); scrollToFeedback(); }
    else if (act === 'skip') { answerDone(false); render(); scrollToFeedback(); }
    else if (act === 'oT') {
      if (i === cur.picks.length) {
        cur.picks.push(i);
        if (cur.picks.length === it.q.o.length) answerDone(cur.errors === 0);
      } else { cur.errors++; cur.shake = i; }
      render();
      if (cur.done) scrollToFeedback();
    }
  });

  // boutons de la page de résultat (hors .cur)
  root.addEventListener('click', e => {
    const t = e.target.closest('[data-act]');
    if (!t || view !== 'quiz' || !Q || !Q.result) return;
    const act = t.getAttribute('data-act');
    if (act === 'retry') { const w = Q.wrong.slice(); startQuiz(Q.id, w); render(); window.scrollTo(0, 0); }
    else if (act === 'restart') { startQuiz(Q.id); render(); window.scrollTo(0, 0); }
  });

  // glisser pour tourner les pages de la fiche
  let tx = null, ty = null;
  root.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  root.addEventListener('touchend', e => {
    if (tx === null || view !== 'fiche' || !F) { tx = null; return; }
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    tx = null;
    if (Math.abs(dx) > 80 && Math.abs(dx) > Math.abs(dy) * 1.6) ficheGo(F.page + (dx < 0 ? 1 : -1));
  }, { passive: true });
  document.addEventListener('keydown', e => {
    if (view !== 'fiche' || !F || /INPUT|TEXTAREA/.test((e.target || {}).tagName || '')) return;
    if (e.key === 'ArrowRight') ficheGo(F.page + 1);
    if (e.key === 'ArrowLeft') ficheGo(F.page - 1);
  });

  // Expose pour tests éventuels
  window.__natacha = { norm: norm, sameAnswer: sameAnswer, state: function () { return { Q: Q, F: F, S: S, view: view }; } };

  route();
})();
