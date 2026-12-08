/* Chez Natacha — moteur de l'appli (aucune dépendance) */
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
  let S = { fiches: {}, evals: {} };
  try {
    const raw = localStorage.getItem(C.cleStockage);
    if (raw) { const d = JSON.parse(raw); S = { fiches: d.fiches || {}, evals: d.evals || {} }; }
  } catch (e) { /* stockage indisponible : on garde en mémoire */ }
  function save() { try { localStorage.setItem(C.cleStockage, JSON.stringify(S)); } catch (e) { /* ignore */ } }

  /* =========================================================
     Illustrations : Natacha, oiseaux, icônes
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
      '<circle cx="60" cy="60" r="58" fill="#CFE8F5"/>' +
      '<g clip-path="url(#' + id + ')">' +
      '<path d="M76 28 C104 20 110 56 94 74 C96 54 88 44 78 38Z" fill="#3B2A2A"/>' +
      '<path d="M18 120 C20 90 38 82 60 82 C82 82 100 90 102 120Z" fill="#2F6F8F"/>' +
      '<path d="M50 82 L60 95 L70 82Z" fill="#FFF8EC"/><path d="M60 95 V120" stroke="#FFF8EC" stroke-width="2.5"/>' +
      '<rect x="54" y="68" width="12" height="16" rx="5" fill="#E8B48F"/>' +
      '<ellipse cx="60" cy="50" rx="21" ry="23" fill="#F2C4A0"/>' +
      '<path d="M37 50 C32 26 48 17 62 17 C78 17 87 29 83 46 C80 38 74 31 63 29 C50 29 42 36 37 50Z" fill="#3B2A2A"/>' +
      '<circle cx="80" cy="31" r="4" fill="#FFC857"/>' +
      '<ellipse cx="51" cy="51" rx="3.2" ry="3.9" fill="#1F2A44"/><ellipse cx="69" cy="51" rx="3.2" ry="3.9" fill="#1F2A44"/>' +
      '<circle cx="52.2" cy="49.6" r="1.2" fill="#fff"/><circle cx="70.2" cy="49.6" r="1.2" fill="#fff"/>' +
      brows + mouth +
      '<circle cx="43" cy="60" r="4" fill="#F29C8A" opacity=".5"/><circle cx="77" cy="60" r="4" fill="#F29C8A" opacity=".5"/>' +
      '</g></svg>';
  }

  const BIRDS = {
    oisillon: ['0 0 100 100', '<ellipse cx="46" cy="62" rx="30" ry="24"/><circle cx="60" cy="34" r="17"/><path d="M75 31 L90 37 L75 43Z"/><path d="M52 18 q4 -10 8 -2 q4 -8 8 2z"/><path d="M38 84 v10 M32 94 h12 M54 84 v10 M48 94 h12" stroke="var(--bd,#1F2A44)" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="64" cy="31" r="3" fill="var(--eye,#FFF8EC)"/>'],
    moineau: ['0 0 100 100', '<path d="M66 18 C80 18 86 28 84 36 L96 40 L84 44 C82 58 72 70 56 72 L24 90 L18 84 L40 66 C30 56 34 40 40 32 C46 22 56 18 66 18Z"/><path d="M50 72 v14 M58 70 v16 M44 88 h22" stroke="var(--bd,#1F2A44)" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="72" cy="30" r="3" fill="var(--eye,#FFF8EC)"/>'],
    hirondelle: ['0 0 100 100', '<path d="M50 6 C54 6 56 12 56 18 C70 22 90 30 98 46 C80 42 64 42 56 44 L58 62 L62 98 L52 74 L50 70 L48 74 L38 98 L42 62 L44 44 C36 42 20 42 2 46 C10 30 30 22 44 18 C44 12 46 6 50 6Z"/>'],
    sterne: ['0 0 100 80', '<path d="M6 52 L26 56 C40 50 58 48 72 50 C78 48 84 48 88 51 L98 53 L88 55 C82 60 70 62 58 62 C46 62 34 62 26 64 L8 70 L16 60 Z"/><path d="M40 52 C42 32 54 14 82 4 C72 20 68 36 68 52 Z"/><path d="M30 56 C26 40 30 24 46 10 C42 26 44 40 50 52 Z"/><circle cx="82" cy="52" r="1.8" fill="var(--eye,#FFF8EC)"/>'],
    chouette: ['0 0 100 100', '<path d="M22 22 L34 32 C42 28 58 28 66 32 L78 22 L78 46 C84 60 80 82 66 92 L34 92 C20 82 16 60 22 46Z"/><circle cx="38" cy="44" r="10" fill="var(--eye,#FFF8EC)"/><circle cx="62" cy="44" r="10" fill="var(--eye,#FFF8EC)"/><circle cx="38" cy="44" r="5"/><circle cx="62" cy="44" r="5"/><path d="M46 52 L54 52 L50 62Z" fill="var(--eye,#FFF8EC)"/><path d="M36 94 h8 M56 94 h8" stroke="var(--bd,#1F2A44)" stroke-width="3" stroke-linecap="round"/>'],
    aigle: ['0 0 100 100', '<path d="M50 14 C54 14 56 18 56 24 C68 26 84 22 98 28 L92 33 L100 38 L88 40 L94 46 L80 46 L84 52 L66 52 C62 54 60 58 60 64 L64 90 L50 84 L36 90 L40 64 C40 58 38 54 34 52 L16 52 L20 46 L6 46 L12 40 L0 38 L8 33 L2 28 C16 22 32 26 44 24 C44 18 46 14 50 14Z"/>']
  };
  function birdSVG(key, cls) {
    const b = BIRDS[key] || BIRDS.moineau;
    return '<svg viewBox="' + b[0] + '" class="' + (cls || '') + '" aria-hidden="true" fill="var(--bd,#1F2A44)">' + b[1] + '</svg>';
  }

  const ICONS = {
    maths: '<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M12 90V10l78 80zM30 70V44l26 26z"/></svg>',
    francais: '<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><path d="M50 24C40 16 22 14 8 18v60c14-4 32-2 42 6 10-8 28-10 42-6V18C78 14 60 16 50 24z"/><path d="M50 26v56" stroke="var(--c)" stroke-width="4" fill="none"/></svg>',
    histgeo: '<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><path d="M50 10 L92 32 H8Z M14 38h72v8H14z M20 50h12v30H20z M44 50h12v30H44z M68 50h12v30H68z M10 84h80v8H10z"/></svg>',
    anglais: '<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><path d="M12 14h76a6 6 0 0 1 6 6v46a6 6 0 0 1-6 6H48L26 90V72H12a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6z"/><text x="50" y="55" text-anchor="middle" font-size="34" font-weight="800" fill="var(--c)" font-family="system-ui,sans-serif">Hi!</text></svg>',
    svt: '<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><path d="M86 12C44 8 14 28 14 62c0 8 3 14 6 18C14 88 12 92 12 92h8c2-4 5-8 8-12 6 4 12 6 20 6 34 0 40-44 38-74z"/><path d="M24 80C40 56 58 40 76 28" stroke="var(--c)" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>'
  };

  /* =========================================================
     Progression, niveaux
     ========================================================= */
  function findChap(id) {
    for (const m of MATIERES) for (const c of m.chapitres) if (c.id === id) return { m, c };
    return null;
  }
  const starsOf = id => (S.evals[id] || {}).stars || 0;
  function totalXP() {
    let t = 0;
    MATIERES.forEach(m => m.chapitres.forEach(c => {
      t += (S.fiches[c.id] ? C.xp.ficheLue : 0) + ((S.evals[c.id] || {}).xp || 0);
    }));
    return t;
  }
  function levelIdx(xp) { let k = 0; C.niveaux.forEach((n, i) => { if (xp >= n.xp) k = i; }); return k; }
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
    const xp = totalXP(), i = levelIdx(xp), lv = C.niveaux[i], nx = C.niveaux[i + 1];
    const pct = nx ? Math.round((xp - lv.xp) / (nx.xp - lv.xp) * 100) : 100;
    const left = back
      ? '<a class="back" href="' + back + '">‹ <span>' + esc(backLabel || 'Retour') + '</span></a>'
      : '<a class="brand" href="#/">' + birdSVG('sterne') + '<span>Chez ' + esc(C.prof) + '</span></a>';
    return '<header class="top"><div class="top-in">' + left +
      '<div class="lvl" title="' + (nx ? 'Encore ' + (nx.xp - xp) + ' XP pour devenir ' + nx.nom : 'Niveau maximum !') + '">' +
      '<span class="lvl-ico">' + birdSVG(lv.oiseau) + '</span>' +
      '<span class="lvl-txt"><b>' + esc(lv.nom) + '</b><small>' + xp + ' XP</small></span>' +
      '<span class="lvl-bar"><i style="width:' + pct + '%"></i></span></div></div></header>';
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
    const xp = totalXP(), li = levelIdx(xp);
    const started = Object.keys(S.fiches).length + Object.keys(S.evals).length > 0;
    const sg = suggestion();
    let msg;
    if (!started) {
      msg = '<p>Salut ' + esc(C.prenom) + ' ! Moi, c\'est <b>' + esc(C.prof) + '</b>, ta prof particulière.</p>' +
        '<p>Choisis une matière : on lit une fiche ensemble, puis je t\'interroge pour gagner des étoiles et débloquer des oiseaux !</p>';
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
    const birds = C.niveaux.map((n, i) =>
      '<div class="bird' + (i > li ? ' lock' : '') + (i === li ? ' now' : '') + '">' + birdSVG(n.oiseau) +
      '<b>' + esc(n.nom) + '</b><small>' + (i <= li ? (i === li ? 'Ton niveau' : 'Débloqué') : n.xp + ' XP') + '</small></div>').join('');
    return topbar() + '<main class="wrap">' +
      natacha(msg, 'happy') + advice +
      '<h2 class="sec-title">Choisis ta matière</h2><div class="grid">' + subjects + '</div>' +
      '<h2 class="sec-title">Mes oiseaux</h2><div class="birds">' + birds + '</div>' +
      '<div class="foot">' + (confirmReset
        ? '<p>Tout effacer (étoiles, XP, oiseaux) ?</p><button class="btn alt" data-act="reset-no">Non, garder</button> <button class="btn" data-act="reset-yes">Oui, effacer</button>'
        : '<button class="link" data-act="reset">Effacer ma progression</button>') + '</div>' +
      '</main>';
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
        (ev ? '<span>Meilleur score : ' + ev.best + '/' + ev.total + '</span>' : '') + '</div>' +
        '<div class="acts"><a class="btn' + (lu ? ' alt' : ' main') + '" href="#/f/' + c.id + '">' + (lu ? 'Relire la fiche' : 'Apprendre la fiche') + '</a>' +
        '<a class="btn' + (lu ? ' main' : ' alt') + '" href="#/q/' + c.id + '">' + (ev ? 'Me réévaluer' : 'M\'évaluer') + '</a></div></article>';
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

  function pagesOf(c) {
    return [{ k: 'intro' }].concat(c.fiche.map(s => ({ k: 'sec', s: s })), [{ k: 'retenir' }]);
  }
  function ficheGo(p) {
    if (!F) return;
    const f = findChap(F.id); if (!f) return;
    const n = pagesOf(f.c).length;
    F.page = Math.max(0, Math.min(n - 1, p));
    F.seen[F.page] = true;
    if (F.page === n - 1 && !S.fiches[F.id]) { S.fiches[F.id] = true; F.justXP = true; save(); }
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
      inner = '<article class="card fcard"><h2>' + fmt(esc(s.t)) + '</h2><ul class="pts">' + s.p.map(x => '<li>' + fmt(x) + '</li>').join('') + '</ul>' +
        (s.vocab ? '<dl class="vocab">' + s.vocab.map(v => '<div><dt>' + fmt(v[0]) + '</dt><dd>' + fmt(v[1]) + '</dd></div>').join('') + '</dl>' : '') +
        (s.ex ? '<div class="ex"><strong>Exemple</strong>' + fmt(s.ex) + '</div>' : '') + '</article>' +
        (s.astuce ? natacha('<p>' + fmt(say(s.astuce)) + '</p>', 'think', true) : '');
    } else {
      inner = natacha('<p>' + (F.justXP ? '<span class="xpwin">+' + C.xp.ficheLue + ' XP</span><br>' : '') +
        'Bravo, tu as lu toute la fiche ! Teste-toi : touche chaque carte, réponds dans ta tête, puis regarde la réponse.</p>', 'wow') +
        '<div class="card fcard"><h2>À retenir</h2>' +
        c.retenir.map((r, i) => '<button class="flash' + (F.open[i] ? ' open' : '') + '" data-act="flip" data-i="' + i + '"><div class="q">' + fmt(r[0]) + '</div>' +
          (F.open[i] ? '<div class="r">' + fmt(r[1]) + '</div>' : '<div class="hint">Touche pour voir la réponse</div>') + '</button>').join('') + '</div>';
    }
    const dots = pages.map((_, i) => '<button class="' + (i === F.page ? 'on' : (F.seen[i] ? 'seen' : '')) + '" data-act="gopage" data-i="' + i + '" aria-label="Page ' + (i + 1) + '"></button>').join('');
    const last = F.page === n - 1;
    return topbar('#/m/' + m.id, m.court) + '<main class="wrap" style="--c:' + m.couleur + '">' +
      '<div class="fhead"><small>Fiche · ' + esc(m.nom) + ' · page ' + (F.page + 1) + '/' + n + '</small><h1>' + fmt(esc(c.titre)) + '</h1></div>' + inner + '</main>' +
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
  function freshCur() { return { chosen: null, value: '', matched: [], sel: null, errors: 0, picks: [], shake: null, done: false, correct: null, note: '' }; }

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
    ordre: 'Touche les éléments dans le bon ordre, un par un.'
  };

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
    if (q.t === 'saisie') {
      return '<form class="answer" data-form="saisie" autocomplete="off"><input id="ans" type="text" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" ' +
        'placeholder="Ta réponse…" aria-label="Ta réponse" value="' + esc(cur.value) + '"' + (cur.done ? ' disabled class="' + (cur.correct ? 'ok' : 'ko') + '"' : '') + '>' +
        (cur.done ? '' : '<button class="btn main" type="submit">Valider</button>') + '</form>';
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
    const res = { score: score, n: n, stars: stars, gain: 0, levelUp: null, fact: pick(C.faits) };
    if (!Q.retry) {
      const before = levelIdx(totalXP());
      const prev = S.evals[Q.id];
      const earn = score * C.xp.bonneReponse + stars * C.xp.etoile;
      res.gain = Math.max(0, earn - (prev ? prev.xp || 0 : 0));
      const better = !prev || score > prev.best || (score === prev.best && earn > (prev.xp || 0));
      S.evals[Q.id] = {
        best: better ? score : prev.best, total: n, stars: better ? stars : prev.stars,
        xp: better ? earn : prev.xp, essais: ((prev && prev.essais) || 0) + 1
      };
      save();
      const after = levelIdx(totalXP());
      if (after > before) res.levelUp = C.niveaux[after];
    }
    Q.result = res;
    if (stars >= 2 || (Q.retry && score === n)) setTimeout(confetti, 150);
  }

  function viewResult() {
    const r = Q.result;
    let nat, mood = 'happy';
    if (Q.retry) {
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
      (Q.retry ? '' : '<div class="bigst" role="img" aria-label="' + r.stars + ' étoiles">' + [0, 1, 2].map(i => '<span class="' + (i < r.stars ? 'on' : '') + '">★</span>').join('') + '</div>') +
      (r.gain ? '<span class="xpwin">+' + r.gain + ' XP</span>' : '') +
      (r.levelUp ? '<div class="up">' + birdSVG(r.levelUp.oiseau) + '<div><b>Nouveau niveau !</b><br>Tu es maintenant ' + esc(r.levelUp.nom) + '.</div></div>' : '') +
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
    if (k === 'm' && MATIERES.some(m => m.id === id)) { view = 'matiere'; currentId = id; }
    else if (k === 'f' && findChap(id)) { view = 'fiche'; if (!F || F.id !== id) F = null; F = F || { id: id, page: 0, open: {}, seen: { 0: true }, justXP: false }; }
    else if (k === 'q' && findChap(id)) { view = 'quiz'; if (!Q || Q.id !== id || Q.result || Q.retry) startQuiz(id); }
    else { view = 'home'; }
    if (view !== 'fiche') F = null;
    if (view !== 'quiz' && view !== 'home') { /* garder Q seulement dans l'évaluation */ }
    if (view !== 'quiz') Q = null;
    render();
  }
  window.addEventListener('hashchange', route);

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

    // accueil
    if (act === 'reset') { confirmReset = true; render(); return; }
    if (act === 'reset-no') { confirmReset = false; render(); return; }
    if (act === 'reset-yes') { S = { fiches: {}, evals: {} }; save(); confirmReset = false; render(); return; }

    // fiche
    if (view === 'fiche' && F) {
      if (act === 'fnext') return ficheGo(F.page + 1);
      if (act === 'fprev') return ficheGo(F.page - 1);
      if (act === 'gopage') return ficheGo(i);
      if (act === 'flip') { F.open[i] = !F.open[i]; render(); return; }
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
