{
let LANG = 'cs'; const __LANG0 = (() => { try { const v = JSON.parse(localStorage.getItem('gn_lang')); if (v === 'en' || v === 'cs') return v; } catch (e) {} return /^(cs|sk)/i.test(navigator.language || '') ? 'cs' : 'en'; })();
const tr = (en, cs) => LANG === 'cs' ? cs : en;
const bi = (en, cs) => ({ en, cs });
const T = x => x == null ? '' : typeof x === 'string' ? x : (x[LANG] || x.en || '');
const num = x => LANG === 'cs' ? String(x).replace('.', ',') : String(x);
const fmtL = (n, l) => Number(n).toLocaleString(l === 'cs' ? 'cs-CZ' : 'en-GB');
const fmt = n => fmtL(n, LANG);
const diceCs = n => n === 1 ? 'jednou kostkou' : `${n} kostkami`;
const pts = n => `${n} ${n === 1 ? 'bod' : n >= 2 && n <= 4 ? 'body' : 'bodů'}`;
const GAMES = {};
const clone = o => JSON.parse(JSON.stringify(o));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const SHARE_URL = 'https://claude.ai/artifact/JMUnURPFBxMKbAyYYRmSF8';
/* ===================== CZECH (GERMAN-SUITED) 32-CARD DECK ===================== */
// card id = suit * 8 + rank; suits: 0 hearts (srdce), 1 leaves (listy/zelené), 2 acorns (žaludy), 3 bells (kule)
// ranks: 0=7, 1=8, 2=9, 3=10, 4=Unter (spodek), 5=Ober (svršek), 6=King (král), 7=Ace (eso)
const DK = (() => {
  const suit = c => Math.floor(c / 8), rank = c => c % 8;
  const RLBL = { en: ['7', '8', '9', '10', 'J', 'Q', 'K', 'A'], cs: ['7', '8', '9', '10', 'J', 'Q', 'K', 'E'] };
  const RNAME_EN = ['Seven', 'Eight', 'Nine', 'Ten', 'Unter', 'Ober', 'King', 'Ace'];
  const SNAME_EN = ['Hearts', 'Leaves', 'Acorns', 'Bells'];
  const RNAME_CS = ['sedma', 'osma', 'devítka', 'desítka', 'spodek', 'svršek', 'král', 'eso'];
  // gender of the Czech rank noun: f = feminine, m = masculine, n = neuter
  const RGEN_CS = ['f', 'f', 'f', 'f', 'm', 'm', 'm', 'n'];
  const SADJ_CS = { f: ['srdcová', 'zelená', 'žaludská', 'kulová'], m: ['srdcový', 'zelený', 'žaludský', 'kulový'], n: ['srdcové', 'zelené', 'žaludské', 'kulové'] };
  const SNAME_CS = ['srdce', 'listy', 'žaludy', 'kule'];
  const COLORS = ['#d42a1c', '#2f8a3b', '#8a5a1f', '#d48a00'];
  const name = c => LANG === 'cs' ? `${SADJ_CS[RGEN_CS[rank(c)]][suit(c)]} ${RNAME_CS[rank(c)]}` : `${RNAME_EN[rank(c)]} of ${SNAME_EN[suit(c)]}`;
  const suitName = s => LANG === 'cs' ? SNAME_CS[s] : SNAME_EN[s];
  const SuitName = s => { const t = suitName(s); return t[0].toUpperCase() + t.slice(1); };
  const icon = (s, cls = '') => `<svg class="si ${cls}" viewBox="0 0 24 24" aria-hidden="true" style="color:${COLORS[s]}"><use href="#su-${s}"/></svg>`;
  // classic Czech suit symbols (multi-coloured, like printed mariášky)
  const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <symbol id="su-0" viewBox="0 0 24 24"><path fill="#d3212d" stroke="#7d0b14" stroke-width=".7" d="M12 21.2S3.2 15.6 3.2 9.6C3.2 6.4 5.5 4.3 8.2 4.3c1.7 0 3 .8 3.8 2.1.8-1.3 2.1-2.1 3.8-2.1 2.7 0 5 2.1 5 5.3 0 6-8.8 11.6-8.8 11.6z"/><path d="M6.4 8.6c.3-1.5 1.3-2.4 2.6-2.5" stroke="#fff" stroke-width="1.1" fill="none" stroke-linecap="round" opacity=".7"/></symbol>
    <symbol id="su-1" viewBox="0 0 24 24"><path fill="#2f8f3c" stroke="#14521f" stroke-width=".7" d="M12 1.8C16.6 5.4 19 9.4 18.2 13.6c-.6 3.4-3.2 5.4-5.7 5.8v3H11.5v-3c-2.5-.4-5.1-2.4-5.7-5.8C5 9.4 7.4 5.4 12 1.8z"/><path d="M12 4.6v14.6M12 9.2 9.1 6.9M12 9.2l2.9-2.3M12 12.6 8.4 9.9M12 12.6l3.6-2.7M12 16 8.6 13.4M12 16l3.4-2.6" stroke="#bfe6a8" stroke-width=".75" fill="none" stroke-linecap="round"/></symbol>
    <symbol id="su-2" viewBox="0 0 24 24"><ellipse cx="12" cy="15.4" rx="5.3" ry="6.4" fill="#e0a63c" stroke="#7a4b12" stroke-width=".7"/><path d="M10 12.5c-.6 2.2-.4 4.6.6 6.6" stroke="#fff3c4" stroke-width="1" fill="none" stroke-linecap="round" opacity=".8"/><path d="M5.3 10.6c0-3.6 3-6 6.7-6s6.7 2.4 6.7 6c0 .9-.6 1.4-1.4 1.4H6.7c-.8 0-1.4-.5-1.4-1.4z" fill="#6b4219" stroke="#3d2408" stroke-width=".7"/><path d="M7 9.4l10 0M7.6 7.4h8.8M8.6 5.8h6.8M9 5.2l-.8 6.4M12 4.7v7M15 5.2l.8 6.4" stroke="#a7783f" stroke-width=".55" fill="none"/><path d="M12 4.7V1.6" stroke="#3d2408" stroke-width="1.3" stroke-linecap="round"/></symbol>
    <symbol id="su-3" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8.4" fill="#f1bb2b" stroke="#8a5d00" stroke-width=".7"/><path d="M3.8 11.6h16.4v2.9H3.8z" fill="#d22b2b"/><path d="M3.8 11.6h16.4M3.8 14.5h16.4" stroke="#7d0b14" stroke-width=".5"/><circle cx="12" cy="18" r="1.4" fill="#3a2200"/><path d="M12 19.2v2.2" stroke="#3a2200" stroke-width="1.2" stroke-linecap="round"/><circle cx="12" cy="3.6" r="1.5" fill="none" stroke="#8a5d00" stroke-width="1"/><path d="M7.2 8.4c1-1.4 2.4-2.1 3.8-2.2" stroke="#fff6cf" stroke-width="1.2" fill="none" stroke-linecap="round"/></symbol>
  </defs></svg>`;
  const ROMAN = ['VII', 'VIII', 'IX', 'X'];
  const ROBE = ['#c33a2f', '#2f7d3a', '#8a5a2b', '#c9951c'], ROBE2 = ['#7f1d17', '#1c4d24', '#55361a', '#80600f'];
  const sym = (s, x, y, w, rot) => `<use href="#su-${s}" x="${x - w / 2}" y="${y - w / 2}" width="${w}" height="${w}"${rot ? ` transform="rotate(180 ${x} ${y})"` : ''}/>`;
  // pip positions on a 50 × 70 card
  const C8 = [[16, 17], [34, 17], [16, 30], [34, 30], [16, 43], [34, 43], [16, 56], [34, 56]];
  const PIPS = {
    0: [[16, 17], [34, 17], [25, 27], [16, 39], [34, 39], [16, 56], [34, 56]],
    1: C8,
    2: C8.concat([[25, 36.5]]),
    3: C8.concat([[25, 23.5], [25, 49.5]])
  };
  function figure(s, r) {
    const robe = ROBE[s], dark = ROBE2[s];
    const king = r === 6, ober = r === 5;
    let g = `<rect x="4" y="4" width="42" height="62" rx="2" fill="#fbf3df"/>`;
    // legs and robe
    g += `<path d="M18 66l1.5-10h4l.5 10zM27 66l.5-10h4L33 66z" fill="${king ? dark : '#e9e1cf'}" stroke="#5b4a33" stroke-width=".4"/>`;
    g += `<path d="M14.5 ${king ? 66 : 58}L17 35.5Q25 31.5 33 35.5L35.5 ${king ? 66 : 58}Z" fill="${robe}" stroke="${dark}" stroke-width=".6"/>`;
    g += `<path d="M15.5 47h19" stroke="#e9c35a" stroke-width="1.6"/><path d="M25 36v${king ? 30 : 22}" stroke="#e9c35a" stroke-width=".8" stroke-dasharray="1.2 1.6"/>`;
    // arms
    g += ober ? `<path d="M31.5 37.5 37 22" stroke="${robe}" stroke-width="3.4" stroke-linecap="round"/><circle cx="37.3" cy="21" r="1.6" fill="#f3cfa8"/>`
      : `<path d="M31.5 38l3.8 9" stroke="${robe}" stroke-width="3.4" stroke-linecap="round"/><circle cx="35.6" cy="48" r="1.6" fill="#f3cfa8"/>`;
    g += `<path d="M18.5 38l-3.4 9" stroke="${robe}" stroke-width="3.4" stroke-linecap="round"/><circle cx="14.8" cy="48" r="1.6" fill="#f3cfa8"/>`;
    // ruff collar, head, face
    g += `<ellipse cx="25" cy="33.6" rx="7.2" ry="2.4" fill="#fff" stroke="#8c7b62" stroke-width=".4"/>`;
    g += `<circle cx="25" cy="26" r="5.6" fill="#f3cfa8" stroke="#a57a55" stroke-width=".45"/><circle cx="23" cy="25.4" r=".55" fill="#2b1d12"/><circle cx="27" cy="25.4" r=".55" fill="#2b1d12"/>`;
    g += `<path d="M22.6 28.6q2.4 1.2 4.8 0" stroke="#6b4a2e" stroke-width=".8" fill="none" stroke-linecap="round"/>`;
    if (king) {
      g += `<path d="M20 29q5 7 10 0q-1 4.6-5 5.4q-4-.8-5-5.4z" fill="#f4f1ea" stroke="#9c9486" stroke-width=".4"/>`;
      g += `<path d="M19.2 21.6l1-5.2 2.4 2.6 2.4-4 2.4 4 2.4-2.6 1 5.2z" fill="#f0c23a" stroke="#8a5d00" stroke-width=".5"/><circle cx="25" cy="15" r=".9" fill="#d22b2b"/>`;
      g += `<path d="M36 47V29" stroke="#c99a1d" stroke-width="1.3"/><circle cx="36" cy="28" r="1.8" fill="#f0c23a" stroke="#8a5d00" stroke-width=".4"/>`;
      g += sym(s, 39, 12, 10);
    } else {
      // feathered cap
      g += `<path d="M18.6 22.4q6.4-6.2 12.8 0z" fill="${ober ? dark : robe}" stroke="#2b1d12" stroke-width=".4"/><ellipse cx="25" cy="22.4" rx="7.6" ry="1.4" fill="${ober ? robe : dark}"/>`;
      g += `<path d="M29.5 19.5q5-4.5 7.5-.8q-4 .2-6.4 3" fill="#fff" stroke="#8c7b62" stroke-width=".4"/>`;
      g += ober ? sym(s, 38, 13, 12) : sym(s, 36, 56, 12);
      if (!ober) g += `<path d="M14 49l-3 13" stroke="#9aa3ad" stroke-width="1.2"/><path d="M12.4 50.5h3.4" stroke="#8a5d00" stroke-width="1"/>`;
    }
    return g;
  }
  // card faces: photographs of the classic Bohemian (William Tell) pattern, one file per card in cards/
  const cardHTML = (c, extra = '', attrs = '') => {
    if (c == null) return `<div class="card dk back ${extra}" ${attrs}></div>`;
    const r = rank(c);
    const idx = (LANG === 'cs' ? RLBL.cs : RLBL.en)[r];
    return `<div class="card dk photo ${extra}" ${attrs} aria-label="${esc(name(c))}"><img src="cards/cz-${c}.webp" alt="" draggable="false" loading="eager"></div>`;
  };
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      let r;
      try { const u = new Uint32Array(1); crypto.getRandomValues(u); r = u[0] % (i + 1); } catch (e) { r = Math.floor(Math.random() * (i + 1)); }
      [a[i], a[r]] = [a[r], a[i]];
    }
    return a;
  }
  return { suit, rank, name, suitName, SuitName, icon, cardHTML, shuffle, SPRITE, COLORS };
})();

/* ===================== FRENCH CARDS, MULTI-DECK (Žolíky, Kanasta, Autobus) ===================== */
// id = deck * 54 + local; local 0..51 = suit * 13 + (rank - 1), rank 1 = ace … 13 = king; local 52, 53 = jokers
const JESTER = `<svg viewBox="0 0 60 80" aria-hidden="true"><path d="M16 60h14v20H11z" fill="#e8432a"/><path d="M30 60h14l5 20H30z" fill="#7a2bc2"/><circle cx="30" cy="70" r="2.2" fill="#ffd56b"/><path d="M13 58l5-7 5 7 4-7 3 7 3-7 4 7 5-7 5 7q-17 8-34 0z" fill="#fffdf8" stroke="#7a2bc2" stroke-width="1.4" stroke-linejoin="round"/><circle cx="30" cy="43" r="11" fill="#ffe2c6" stroke="#7a4b2a" stroke-width="1.2"/><circle cx="26" cy="41" r="1.5" fill="#22161b"/><circle cx="34" cy="41" r="1.5" fill="#22161b"/><circle cx="23.5" cy="46" r="2.2" fill="#ff9e9e" opacity=".7"/><circle cx="36.5" cy="46" r="2.2" fill="#ff9e9e" opacity=".7"/><path d="M25 46.5q5 5 10 0" stroke="#22161b" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M19 31Q12 22 5 9q12 5 18 18z" fill="#e8432a" stroke="#22161b" stroke-width="1"/><path d="M41 31q7-9 14-22-12 5-18 18z" fill="#6d8f2a" stroke="#22161b" stroke-width="1"/><path d="M21 31Q24 12 30 4q6 8 9 27z" fill="#7a2bc2" stroke="#22161b" stroke-width="1"/><rect x="16" y="28" width="28" height="7" rx="3" fill="#ffd56b" stroke="#22161b" stroke-width="1"/><path d="M20 31.5l2-2 2 2-2 2zm8 0l2-2 2 2-2 2zm8 0l2-2 2 2-2 2z" fill="#e8432a"/><circle cx="5" cy="9" r="3.4" fill="#ffd56b" stroke="#22161b" stroke-width="1"/><circle cx="30" cy="4" r="3.4" fill="#ffd56b" stroke="#22161b" stroke-width="1"/><circle cx="55" cy="9" r="3.4" fill="#ffd56b" stroke="#22161b" stroke-width="1"/></svg>`;
const FR = (() => {
  const loc = c => c % 54;
  const isJ = c => loc(c) >= 52;
  const rank = c => isJ(c) ? 0 : loc(c) % 13 + 1;
  const suit = c => isJ(c) ? -1 : Math.floor(loc(c) / 13);
  const red = c => suit(c) === 1 || suit(c) === 2;
  const SUITS = ['♠', '♥', '♦', '♣'];
  const RL = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  const label = r => RL[r === 14 ? 1 : r];
  const name = c => isJ(c) ? tr('Joker', 'žolík') : RL[rank(c)] + SUITS[suit(c)] + '\uFE0E';
  function deck(decks, jokers) {
    const out = [];
    for (let d = 0; d < decks; d++) { for (let i = 0; i < 52; i++) out.push(d * 54 + i); if (jokers) out.push(d * 54 + 52, d * 54 + 53); }
    return out;
  }
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      let r; try { const u = new Uint32Array(1); crypto.getRandomValues(u); r = u[0] % (i + 1); } catch (e) { r = Math.floor(Math.random() * (i + 1)); }
      [a[i], a[r]] = [a[r], a[i]];
    }
    return a;
  }
  // as = {r, s} lets a joker show which card it stands for inside a meld
  const card = (c, extra = '', attrs = '', as) => {
    if (c == null) return `<div class="card fr back ${extra}" ${attrs}></div>`;
    if (isJ(c)) return `<div class="card fr joker ${extra}" ${attrs} aria-label="${esc(name(c))}"><span class="ci">${tr('JK', 'Ž')}</span><span class="cc jest">${JESTER}</span>${as && as.r ? `<span class="jas">${label(as.r)}${as.s >= 0 ? SUITS[as.s] + '︎' : ''}</span>` : ''}</div>`;
    return `<div class="card fr f4 s${suit(c)} ${extra}" ${attrs} aria-label="${esc(name(c))}"><span class="ci">${RL[rank(c)]}<br>${SUITS[suit(c)]}︎</span><span class="cc">${SUITS[suit(c)]}︎</span></div>`;
  };
  const sortHand = (h, how) => h.slice().sort(how === 'suit'
    ? (a, b) => (isJ(a) - isJ(b)) || suit(a) - suit(b) || rank(a) - rank(b) || a - b
    : (a, b) => (isJ(a) - isJ(b)) || rank(a) - rank(b) || suit(a) - suit(b) || a - b);
  return { isJ, rank, suit, red, name, label, deck, shuffle, card, sortHand, SUITS };
})();

/* ===================== CHESS ===================== */
GAMES.chess = (() => {
  const N8 = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
  const K8 = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  const DIAG = [[-1,-1],[-1,1],[1,-1],[1,1]], ORTH = [[-1,0],[1,0],[0,-1],[0,1]];
  const GLYPH = { K:'♚', Q:'♛', R:'♜', B:'♝', N:'♞', P:'♟' };
  const VAL = { P:1, N:3, B:3, R:5, Q:9, K:0 };
  const sqName = i => 'abcdefgh'[i & 7] + (8 - (i >> 3));
  const at = (b, r, f) => (r >= 0 && r < 8 && f >= 0 && f < 8) ? b[r * 8 + f] : undefined;
  const opp = c => c === 'w' ? 'b' : 'w';

  function startBoard() {
    const b = Array(64).fill(null), back = 'RNBQKBNR';
    for (let f = 0; f < 8; f++) { b[f] = 'b' + back[f]; b[8 + f] = 'bP'; b[48 + f] = 'wP'; b[56 + f] = 'w' + back[f]; }
    return b;
  }
  function attacked(b, sq, by) {
    const r = sq >> 3, f = sq & 7;
    const pr = by === 'w' ? r + 1 : r - 1;
    for (const df of [-1, 1]) if (at(b, pr, f + df) === by + 'P') return true;
    for (const [dr, df] of N8) if (at(b, r + dr, f + df) === by + 'N') return true;
    for (const [dr, df] of K8) if (at(b, r + dr, f + df) === by + 'K') return true;
    for (const [dirs, a, c] of [[DIAG, 'B', 'Q'], [ORTH, 'R', 'Q']]) {
      for (const [dr, df] of dirs) {
        let rr = r + dr, ff = f + df;
        for (;;) {
          const p = at(b, rr, ff);
          if (p === undefined) break;
          if (p) { if (p === by + a || p === by + c) return true; break; }
          rr += dr; ff += df;
        }
      }
    }
    return false;
  }
  const kingSq = (b, c) => b.indexOf(c + 'K');
  const inCheck = (b, c) => attacked(b, kingSq(b, c), opp(c));

  function pseudo(s) {
    const b = s.board, c = s.turn, o = opp(c), mv = [];
    for (let i = 0; i < 64; i++) {
      const p = b[i];
      if (!p || p[0] !== c) continue;
      const r = i >> 3, f = i & 7, t = p[1];
      const add = (to, x) => mv.push(Object.assign({ from: i, to }, x || {}));
      if (t === 'P') {
        const d = c === 'w' ? -1 : 1, start = c === 'w' ? 6 : 1, last = c === 'w' ? 0 : 7, r1 = r + d;
        const pawn = to => { if ((to >> 3) === last) for (const pr of 'QRBN') add(to, { promo: pr }); else add(to); };
        if (at(b, r1, f) === null) {
          pawn(r1 * 8 + f);
          if (r === start && at(b, r + 2 * d, f) === null) add((r + 2 * d) * 8 + f, { double: true });
        }
        for (const df of [-1, 1]) {
          const q = at(b, r1, f + df);
          if (q && q[0] === o) pawn(r1 * 8 + f + df);
          else if (q === null && s.ep === r1 * 8 + f + df) add(s.ep, { ep: true });
        }
      } else if (t === 'N' || t === 'K') {
        for (const [dr, df] of (t === 'N' ? N8 : K8)) {
          const q = at(b, r + dr, f + df);
          if (q === undefined || (q && q[0] === c)) continue;
          add((r + dr) * 8 + f + df);
        }
        if (t === 'K') {
          const home = c === 'w' ? 60 : 4, ks = c === 'w' ? 'K' : 'k', qs = c === 'w' ? 'Q' : 'q';
          if (i === home && !attacked(b, home, o)) {
            if (s.castle.includes(ks) && b[home + 1] === null && b[home + 2] === null && b[home + 3] === c + 'R' &&
                !attacked(b, home + 1, o) && !attacked(b, home + 2, o)) add(home + 2, { castle: 'K' });
            if (s.castle.includes(qs) && b[home - 1] === null && b[home - 2] === null && b[home - 3] === null && b[home - 4] === c + 'R' &&
                !attacked(b, home - 1, o) && !attacked(b, home - 2, o)) add(home - 2, { castle: 'Q' });
          }
        }
      } else {
        const dirs = t === 'B' ? DIAG : t === 'R' ? ORTH : DIAG.concat(ORTH);
        for (const [dr, df] of dirs) {
          let rr = r + dr, ff = f + df;
          for (;;) {
            const q = at(b, rr, ff);
            if (q === undefined || (q && q[0] === c)) break;
            add(rr * 8 + ff);
            if (q) break;
            rr += dr; ff += df;
          }
        }
      }
    }
    return mv;
  }
  function applyBoard(s, m) {
    const b = s.board.slice(), p = b[m.from], c = p[0];
    let captured = b[m.to];
    b[m.to] = m.promo ? c + m.promo : p; b[m.from] = null;
    if (m.ep) { const cap = m.to + (c === 'w' ? 8 : -8); captured = b[cap]; b[cap] = null; }
    if (m.castle === 'K') { b[m.to - 1] = b[m.to + 1]; b[m.to + 1] = null; }
    if (m.castle === 'Q') { b[m.to + 1] = b[m.to - 2]; b[m.to - 2] = null; }
    return { b, captured };
  }
  function legal(s) {
    return pseudo(s).filter(m => !inCheck(applyBoard(s, m).b, s.turn));
  }
  function quick(s, m) {
    const { b } = applyBoard(s, m), p = s.board[m.from], c = s.turn;
    let cr = s.castle;
    if (p[1] === 'K') cr = cr.replace(c === 'w' ? /[KQ]/g : /[kq]/g, '');
    const corner = { 63: 'K', 56: 'Q', 7: 'k', 0: 'q' };
    if (corner[m.from]) cr = cr.replace(corner[m.from], '');
    if (corner[m.to]) cr = cr.replace(corner[m.to], '');
    return { board: b, turn: opp(c), castle: cr, ep: m.double ? (m.from + m.to) / 2 : -1 };
  }
  const posKey = s => s.board.map(p => p || '-').join('') + s.turn + s.castle + s.ep;

  function san(s, m, all) {
    const p = s.board[m.from], t = p[1];
    if (m.castle) return m.castle === 'K' ? 'O-O' : 'O-O-O';
    const cap = s.board[m.to] || m.ep;
    let out = '';
    if (t === 'P') { if (cap) out = 'abcdefgh'[m.from & 7] + 'x'; }
    else {
      out = t;
      const rivals = all.filter(o => o.to === m.to && o.from !== m.from && s.board[o.from] === p);
      if (rivals.length) {
        const sameFile = rivals.some(o => (o.from & 7) === (m.from & 7));
        const sameRank = rivals.some(o => (o.from >> 3) === (m.from >> 3));
        if (!sameFile) out += 'abcdefgh'[m.from & 7];
        else if (!sameRank) out += 8 - (m.from >> 3);
        else out += sqName(m.from);
      }
      if (cap) out += 'x';
    }
    out += sqName(m.to);
    if (m.promo) out += '=' + m.promo;
    return out;
  }
  function insufficient(b) {
    const pcs = b.map((p, i) => p && p[1] !== 'K' ? [p, i] : null).filter(Boolean);
    if (pcs.length === 0) return true;
    if (pcs.length === 1 && (pcs[0][0][1] === 'B' || pcs[0][0][1] === 'N')) return true;
    if (pcs.every(([p]) => p[1] === 'B')) {
      const colours = new Set(pcs.map(([, i]) => ((i >> 3) + (i & 7)) % 2));
      return colours.size === 1;
    }
    return false;
  }
  function doMove(s, m) {
    const all = legal(s);
    const n = clone(s);
    const { b, captured } = applyBoard(s, m);
    let notation = san(s, m, all);
    const c = s.turn, p = s.board[m.from];
    n.board = b;
    if (captured) n.taken[c].push(captured[1]);
    let cr = s.castle;
    if (p[1] === 'K') cr = cr.replace(c === 'w' ? /[KQ]/g : /[kq]/g, '');
    const corner = { 63: 'K', 56: 'Q', 7: 'k', 0: 'q' };
    if (corner[m.from]) cr = cr.replace(corner[m.from], '');
    if (corner[m.to]) cr = cr.replace(corner[m.to], '');
    n.castle = cr;
    n.ep = m.double ? (m.from + m.to) / 2 : -1;
    n.half = (p[1] === 'P' || captured) ? 0 : s.half + 1;
    n.turn = opp(c);
    n.last = [m.from, m.to];
    const replies = legal(n);
    const chk = inCheck(b, n.turn);
    if (chk) notation += replies.length ? '+' : '#';
    n.moves.push(notation);
    const key = posKey(n);
    n.hist.push(key);
    if (!replies.length) {
      n.result = chk ? { winners: [seatOf(n, c)], text: bi('checkmate', 'mat') }
                     : { winners: [], text: bi('stalemate', 'pat') };
    } else if (n.half >= 100) n.result = { winners: [], text: bi('50-move rule', 'pravidlo 50 tahů') };
    else if (n.hist.filter(k => k === key).length >= 3) n.result = { winners: [], text: bi('threefold repetition', 'trojí opakování pozice') };
    else if (insufficient(b)) n.result = { winners: [], text: bi('insufficient material', 'nedostatečný materiál') };
    return n;
  }
  const seatOf = (s, c) => c === 'w' ? s.white : 1 - s.white;
  const colName = c => c === 'w' ? tr('White', 'Bílý') : tr('Black', 'Černý');
  const pieceName = p => (p[0] === 'w' ? tr('white ', 'bílý ') : tr('black ', 'černý ')) +
    ({ K: tr('king', 'král'), Q: tr('queen', 'dáma'), R: tr('rook', 'věž'), B: tr('bishop', 'střelec'), N: tr('knight', 'jezdec'), P: tr('pawn', 'pěšec') })[p[1]];

  function init(opts, n, prev) {
    const s = { board: startBoard(), turn: 'w', castle: 'KQkq', ep: -1, half: 0, last: null, moves: [], hist: [],
      taken: { w: [], b: [] }, white: prev ? 1 - prev.white : (opts.colour === 'random' ? (Math.random() < .5 ? 0 : 1) : opts.colour === 'black' ? 1 : 0), result: null };
    s.hist.push(posKey(s));
    return s;
  }

  function render(el, s, ctx) {
    const ui = ctx.ui;
    const mySide = ctx.local ? null : (ctx.seat === s.white ? 'w' : ctx.seat === 1 - s.white ? 'b' : null);
    const flip = ctx.local ? false : mySide === 'b';
    const canMove = !s.result && ctx.canAct(seatOf(s, s.turn));
    const moves = canMove ? legal(s) : [];
    if (ui.rev !== ctx.rev) { ui.rev = ctx.rev; ui.sel = null; ui.promo = null; }
    const targets = ui.sel != null ? moves.filter(m => m.from === ui.sel) : [];
    const checkSq = inCheck(s.board, s.turn) ? kingSq(s.board, s.turn) : -1;
    let cells = '';
    for (let k = 0; k < 64; k++) {
      const i = flip ? 63 - k : k, r = i >> 3, f = i & 7, p = s.board[i];
      const cls = ['sq', (r + f) % 2 ? 'dk' : 'lt'];
      if (s.last && s.last.includes(i)) cls.push('lastmv');
      if (ui.sel === i) cls.push('sel');
      if (i === checkSq) cls.push('check');
      const tg = targets.find(m => m.to === i);
      if (tg) cls.push(p || tg.ep ? 'cap' : 'dot');
      const lblF = (flip ? r === 0 : r === 7) ? `<span class="cf">${'abcdefgh'[f]}</span>` : '';
      const lblR = (flip ? f === 7 : f === 0) ? `<span class="cr">${8 - r}</span>` : '';
      cells += `<button class="${cls.join(' ')}" data-i="${i}" aria-label="${sqName(i)}${p ? ' ' + pieceName(p) : ''}">${lblR}${lblF}${p ? `<span class="pc ${p[0]}">${GLYPH[p[1]]}︎</span>` : ''}</button>`;
    }
    const takenRow = c => {
      const list = s.taken[c].slice().sort((a, b) => VAL[b] - VAL[a]);
      const mat = s.taken[c].reduce((a, t) => a + VAL[t], 0) - s.taken[opp(c)].reduce((a, t) => a + VAL[t], 0);
      return `<div class="taken">${list.map(t => `<span class="pc ${opp(c)}">${GLYPH[t]}︎</span>`).join('')}${mat > 0 ? `<b>+${mat}</b>` : ''}</div>`;
    };
    const topC = flip ? 'w' : 'b', botC = flip ? 'b' : 'w';
    const pairs = [];
    const loc = m => LANG === 'cs' && m ? m.replace(/[QRBN]/g, ch => ({ Q: 'D', R: 'V', B: 'S', N: 'J' })[ch]) : (m || '');
    for (let i = 0; i < s.moves.length; i += 2) pairs.push(`<li><span>${loc(s.moves[i])}</span><span>${loc(s.moves[i + 1])}</span></li>`);
    el.innerHTML = `
      <div class="chess-wrap">
        <div class="board-col">
          <div class="pline">${ctx.chip(seatOf(s, topC), colName(topC), s.turn === topC)}${takenRow(topC)}</div>
          <div class="chessboard${flip ? ' flipped' : ''}">${cells}
            ${ui.promo ? `<div class="promo"><p>${tr('Promote to', 'Proměnit pěšce na')}</p><div>${'QRBN'.split('').map(t => `<button data-pr="${t}"><span class="pc ${s.turn}">${GLYPH[t]}︎</span></button>`).join('')}</div><button class="link" data-pr="x">${tr('Cancel', 'Zrušit')}</button></div>` : ''}
          </div>
          <div class="pline">${ctx.chip(seatOf(s, botC), colName(botC), s.turn === botC)}${takenRow(botC)}</div>
        </div>
        <div class="side-col">
          <h4>${tr('Moves', 'Tahy')}</h4>
          ${pairs.length ? `<ol class="movelist">${pairs.join('')}</ol>` : `<p class="muted">${tr('No moves yet', 'Zatím žádné tahy')}</p>`}
        </div>
      </div>`;
    const ml = el.querySelector('.movelist'); if (ml) ml.scrollTop = ml.scrollHeight;
    el.querySelector('.chessboard').onclick = e => {
      const pr = e.target.closest('[data-pr]');
      if (pr) {
        const t = pr.dataset.pr;
        if (t !== 'x') { const m = moves.find(m => m.from === ui.promo.from && m.to === ui.promo.to && m.promo === t); ctx.commit(doMove(s, m)); }
        ui.promo = null; ui.sel = null; ctx.rerender(); return;
      }
      const b = e.target.closest('[data-i]'); if (!b || !canMove) return;
      const i = +b.dataset.i, p = s.board[i];
      const ms = targets.filter(m => m.to === i);
      if (ms.length) {
        if (ms.length > 1) { ui.promo = { from: ui.sel, to: i }; ctx.rerender(); return; }
        ui.sel = null; ctx.commit(doMove(s, ms[0])); return;
      }
      ui.sel = (p && p[0] === s.turn && ui.sel !== i) ? i : null;
      ctx.rerender();
    };
  }
  function status(s) {
    const c = s.turn;
    const chk = inCheck(s.board, c);
    return { turnSeat: seatOf(s, c), text: c === 'w' ? tr(`White to move${chk ? ' — check!' : ''}`, `Na tahu je bílý${chk ? ' — šach!' : ''}`) : tr(`Black to move${chk ? ' — check!' : ''}`, `Na tahu je černý${chk ? ' — šach!' : ''}`) };
  }
  return {
    id: 'chess', players: [2, 2], draws: true,
    get title() { return tr('Chess', 'Šachy'); },
    get tag() { return tr('Strategy · 2 players', 'Strategie · 2 hráči'); },
    get blurb() { return tr('The full game: castling, en passant, promotion and every draw rule.', 'Kompletní pravidla: rošáda, braní mimochodem, proměna pěšce i všechny remízy.'); },
    get options() { return [{ key: 'colour', label: tr('Host plays', 'Zakladatel hraje za'), choices: [['white', tr('White', 'Bílé')], ['black', tr('Black', 'Černé')], ['random', tr('Random', 'Náhodně')]], def: 'white' }]; },
    init, render, status,
    seatLabel: (s, seat) => colName(seat === s.white ? 'w' : 'b'),
    get rules() { return tr(`<p>Standard FIDE rules. Click a piece to see where it can go, then click a highlighted square. Castling: move the king two squares. Pawns reaching the last rank let you pick a promotion piece.</p>
      <p>Draws happen automatically on stalemate, threefold repetition, the 50-move rule, or insufficient mating material — or by agreement using <b>Offer draw</b>.</p>`,
      `<p>Hraje se podle standardních pravidel FIDE. Klikněte na figuru, ukážou se pole, kam může táhnout; pak klikněte na zvýrazněné pole. Rošáda: táhněte králem o dvě pole. Když pěšec dojde na poslední řadu, vyberete si, v jakou figuru se promění.</p>
      <p>Remíza nastane automaticky při patu, trojím opakování pozice, podle pravidla 50 tahů nebo při nedostatečném materiálu k matu. Remízu lze také uzavřít dohodou tlačítkem <b>Nabídnout remízu</b>.</p>`); },
    _test: { init, legal, doMove, san, quick, inCheck }
  };
})();

/* ===================== GO ===================== */
GAMES.go = (() => {
  const nb = (n, i) => {
    const r = Math.floor(i / n), c = i % n, out = [];
    if (r > 0) out.push(i - n); if (r < n - 1) out.push(i + n);
    if (c > 0) out.push(i - 1); if (c < n - 1) out.push(i + 1);
    return out;
  };
  function group(b, n, i) {
    const col = b[i], stones = [i], seen = new Set([i]); let libs = new Set();
    for (let k = 0; k < stones.length; k++) for (const j of nb(n, stones[k])) {
      if (b[j] === '.') libs.add(j);
      else if (b[j] === col && !seen.has(j)) { seen.add(j); stones.push(j); }
    }
    return { stones, libs: libs.size };
  }
  const other = c => c === 'b' ? 'w' : 'b';
  // returns {board, caps} or {err}
  function tryPlay(s, i) {
    const n = s.n, c = s.turn;
    if (s.board[i] !== '.') return { err: 'occupied' };
    const b = s.board.split(''); b[i] = c;
    let caps = 0;
    for (const j of nb(n, i)) if (b[j] === other(c)) {
      const g = group(b, n, j);
      if (g.libs === 0) for (const k of g.stones) { b[k] = '.'; caps++; }
    }
    if (group(b, n, i).libs === 0) return { err: tr('Suicide is not allowed — that stone would have no liberties.', 'Sebevražedný tah není dovolen — kámen by neměl žádnou svobodu.') };
    const nbStr = b.join('');
    if (nbStr === s.prev) return { err: tr('Ko — you must play somewhere else first.', 'Ko — nejdřív musíte zahrát jinam.') };
    return { board: nbStr, caps };
  }
  function score(s) {
    const n = s.n, dead = new Set(s.dead), b = s.board.split('').map((v, i) => dead.has(i) ? '.' : v);
    const terr = Array(n * n).fill(null), seen = new Set();
    let tb = 0, tw = 0;
    for (let i = 0; i < n * n; i++) {
      if (b[i] !== '.' || seen.has(i)) continue;
      const region = [i], borders = new Set(); seen.add(i);
      for (let k = 0; k < region.length; k++) for (const j of nb(n, region[k])) {
        if (b[j] === '.') { if (!seen.has(j)) { seen.add(j); region.push(j); } } else borders.add(b[j]);
      }
      if (borders.size === 1) {
        const o = [...borders][0];
        for (const r of region) terr[r] = o;
        if (o === 'b') tb += region.length; else tw += region.length;
      }
    }
    const sb = b.filter(v => v === 'b').length, sw = b.filter(v => v === 'w').length;
    return { terr, black: sb + tb, white: sw + tw + s.komi };
  }
  const seatOf = (s, c) => c === 'b' ? s.black : 1 - s.black;
  function init(opts, n, prev) {
    const size = +opts.size || 9;
    return { n: size, board: '.'.repeat(size * size), prev: null, turn: 'b', passes: 0, caps: { b: 0, w: 0 }, komi: +opts.komi,
      black: prev ? 1 - prev.black : 0, phase: 'play', dead: [], accept: [false, false], last: -1, moveNo: 0, result: null };
  }
  function play(s, i) {
    const r = tryPlay(s, i); if (r.err) return r;
    const n = clone(s);
    n.prev = s.board; n.board = r.board; n.caps[s.turn] += r.caps; n.turn = other(s.turn); n.passes = 0; n.last = i; n.moveNo++;
    return { state: n };
  }
  function pass(s) {
    const n = clone(s);
    n.prev = s.board; n.turn = other(s.turn); n.passes++; n.last = -2; n.moveNo++;
    if (n.passes >= 2) { n.phase = 'score'; n.dead = []; n.accept = [false, false]; }
    return n;
  }
  function render(el, s, ctx) {
    const ui = ctx.ui, n = s.n;
    if (ui.rev !== ctx.rev) { ui.rev = ctx.rev; ui.msg = ''; }
    const myTurn = !s.result && s.phase === 'play' && ctx.canAct(seatOf(s, s.turn));
    const scoring = s.phase === 'score' && !s.result;
    const sc = s.phase === 'score' ? score(s) : null;
    const pad = 1, W = n + 1, star = n === 9 ? [2, 6, 4] : n === 13 ? [3, 9, 6] : [3, 15, 9];
    let svg = `<svg viewBox="0 0 ${W} ${W}" class="goboard" role="img" aria-label="${tr('Go board', 'Deska go')}">
      <defs><radialGradient id="gb" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#6b6b72"/><stop offset=".45" stop-color="#202024"/><stop offset="1" stop-color="#050506"/></radialGradient>
      <radialGradient id="gw" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e9e6df"/><stop offset="1" stop-color="#b9b4a8"/></radialGradient></defs>
      <rect x="0" y="0" width="${W}" height="${W}" rx=".25" class="gowood"/>`;
    for (let k = 0; k < n; k++) {
      svg += `<line x1="${pad}" y1="${pad + k}" x2="${pad + n - 1}" y2="${pad + k}" class="gl"/><line x1="${pad + k}" y1="${pad}" x2="${pad + k}" y2="${pad + n - 1}" class="gl"/>`;
    }
    const pts = [[star[0], star[0]], [star[0], star[1]], [star[1], star[0]], [star[1], star[1]], [star[2], star[2]]];
    for (const [x, y] of pts) svg += `<circle cx="${pad + x}" cy="${pad + y}" r=".09" class="gstar"/>`;
    const deadSet = new Set(s.dead);
    for (let i = 0; i < n * n; i++) {
      const x = pad + i % n, y = pad + Math.floor(i / n), v = s.board[i];
      if (v !== '.') {
        svg += `<circle cx="${x + .04}" cy="${y + .06}" r=".46" fill="rgba(0,0,0,.28)"/>`;
        svg += `<circle cx="${x}" cy="${y}" r=".47" fill="url(#g${v})" ${deadSet.has(i) ? 'opacity=".38"' : ''}/>`;
        if (i === s.last) svg += `<circle cx="${x}" cy="${y}" r=".18" fill="none" stroke="${v === 'b' ? '#fff' : '#000'}" stroke-width=".07"/>`;
      }
      if (sc && sc.terr[i]) svg += `<rect x="${x - .14}" y="${y - .14}" width=".28" height=".28" fill="${sc.terr[i] === 'b' ? '#111' : '#fff'}" stroke="#555" stroke-width=".03"/>`;
      svg += `<rect x="${x - .5}" y="${y - .5}" width="1" height="1" class="ghit${v === '.' && myTurn ? ' empty ' + s.turn : ''}" data-i="${i}"/>`;
    }
    svg += '</svg>';
    const scoreBox = sc ? `<div class="goscore"><div><b>${tr('Black', 'Černý')}</b> ${num(sc.black)}</div><div><b>${tr('White', 'Bílý')}</b> ${num(sc.white)} <small>${tr('(incl. komi', '(včetně komi')} ${num(s.komi)})</small></div></div>` : '';
    el.innerHTML = `<div class="go-wrap">
      <div class="board-col">
        <div class="pline">${ctx.chip(1 - s.black, tr('White', 'Bílý'), s.turn === 'w' && s.phase === 'play')}<span class="muted">${tr('captured', 'zajato')} ${s.caps.w}</span></div>
        <div class="goframe">${svg}</div>
        <div class="pline">${ctx.chip(s.black, tr('Black', 'Černý'), s.turn === 'b' && s.phase === 'play')}<span class="muted">${tr('captured', 'zajato')} ${s.caps.b}</span></div>
      </div>
      <div class="side-col">
        ${s.phase === 'play' ? `<p class="muted">${s.last === -2 ? tr('Last move: pass. ', 'Poslední tah: pas. ') : ''}${tr('Move', 'Tah')} ${s.moveNo + 1}</p>
          <button class="btn" data-a="pass" ${myTurn ? '' : 'disabled'}>${tr('Pass', 'Pas')}</button>` : ''}
        ${scoring ? `<p>${tr('<b>Scoring.</b> Click any group to mark it dead or alive. The game ends when both players accept.', '<b>Počítání.</b> Kliknutím na skupinu ji označíte jako mrtvou nebo živou. Hra skončí, až oba hráči skóre přijmou.')}</p>${scoreBox}
          <div class="row">${[0, 1].map(seat => ctx.canAct(seat) ? `<button class="btn ${s.accept[seat] ? 'ghost' : ''}" data-a="acc" data-s="${seat}">${s.accept[seat] ? tr('Accepted ✓', 'Přijato ✓') : tr('Accept score', 'Přijmout skóre')}${ctx.local ? ' (' + (seat === s.black ? tr('Black', 'Černý') : tr('White', 'Bílý')) + ')' : ''}</button>` : '').join('')}
          ${ctx.local || ctx.seat != null ? `<button class="btn ghost" data-a="resume">${tr('Resume play', 'Pokračovat ve hře')}</button>` : ''}</div>
          <p class="muted">${[0, 1].map(seat => `${esc(ctx.name(seat))}: ${s.accept[seat] ? tr('accepted', 'přijato') : tr('waiting', 'čeká se')}`).join(' · ')}</p>` : ''}
        ${s.result && sc ? scoreBox : ''}
        ${ui.msg ? `<p class="warn">${esc(ui.msg)}</p>` : ''}
      </div></div>`;
    el.querySelector('.goboard').onclick = e => {
      const t = e.target.closest('[data-i]'); if (!t) return;
      const i = +t.dataset.i;
      if (scoring) {
        if (ctx.seat == null && !ctx.local) return;
        if (s.board[i] === '.') return;
        const g = group(s.board, n, i).stones;
        const n2 = clone(s), d = new Set(n2.dead), isDead = d.has(i);
        // toggle the connected group (and same-colour stones touching through dead neighbours stay separate)
        for (const k of g) isDead ? d.delete(k) : d.add(k);
        n2.dead = [...d]; n2.accept = [false, false];
        ctx.commit(n2); return;
      }
      if (!myTurn) return;
      const r = play(s, i);
      if (r.err) { if (r.err !== 'occupied') { ui.msg = r.err; ctx.rerender(); } return; }
      ctx.commit(r.state);
    };
    el.querySelector('.side-col').onclick = e => {
      const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'pass' && myTurn) ctx.commit(pass(s));
      if (a.dataset.a === 'resume') { const n2 = clone(s); n2.phase = 'play'; n2.passes = 0; n2.dead = []; ctx.commit(n2); }
      if (a.dataset.a === 'acc') {
        const n2 = clone(s), seat = +a.dataset.s; n2.accept[seat] = !n2.accept[seat];
        if (n2.accept[0] && n2.accept[1]) {
          const f = score(n2), diff = Math.abs(f.black - f.white);
          const by = bi(`by ${diff} points`, `o ${String(diff).replace('.', ',')} bodu`);
          n2.result = f.black > f.white ? { winners: [s.black], text: by } : { winners: [1 - s.black], text: by };
        }
        ctx.commit(n2);
      }
    };
  }
  function status(s) {
    if (s.phase === 'score') return { turnSeat: -1, text: tr('Both passed — mark dead stones and accept the score', 'Oba pasovali — označte mrtvé kameny a přijměte skóre') };
    return { turnSeat: seatOf(s, s.turn), text: s.turn === 'b' ? tr('Black to play', 'Na tahu je černý') : tr('White to play', 'Na tahu je bílý') };
  }
  return {
    id: 'go', title: 'Go', players: [2, 2], draws: false,
    get tag() { return tr('Strategy · 2 players', 'Strategie · 2 hráči'); },
    get blurb() { return tr('Surround territory on a 9×9 or 13×13 board. Area scoring with komi.', 'Obkličujte území na desce 9×9 nebo 13×13. Plošné počítání s komi.'); },
    get options() { return [
      { key: 'size', label: tr('Board', 'Deska'), choices: [['9', '9 × 9'], ['13', '13 × 13']], def: '9' },
      { key: 'komi', label: tr('Komi (White bonus)', 'Komi (body navíc pro bílého)'), choices: [['6.5', num(6.5)], ['7.5', num(7.5)], ['0.5', num(0.5)]], def: '6.5' }]; },
    init, render, status,
    seatLabel: (s, seat) => seat === s.black ? tr('Black', 'Černý') : tr('White', 'Bílý'),
    get rules() { return tr(`<p>Black plays first. Place a stone on an empty intersection; groups with no liberties are captured. Suicide is illegal, and the ko rule stops you from instantly recreating the previous position.</p>
      <p>When both players pass in a row, the game moves to scoring: click groups to mark them dead, and press <b>Accept score</b>. Area scoring — your stones plus empty points you surround — and White adds komi. Half-point komi means no ties.</p>`,
      `<p>Začíná černý. Kameny se pokládají na volné průsečíky; skupina bez svobod je zajata. Sebevražedný tah je zakázán a pravidlo ko brání tomu, abyste okamžitě obnovili předchozí pozici.</p>
      <p>Když oba hráči pasují po sobě, začne počítání: klikněte na skupiny, které jsou mrtvé, a stiskněte <b>Přijmout skóre</b>. Počítá se plošně — vaše kameny plus prázdné body, které obklopujete — a bílý dostane navíc komi. Díky půlbodovému komi nemůže dojít k remíze.</p>`); },
    _test: { init, play, pass, score, tryPlay }
  };
})();

/* ===================== DRAUGHTS ===================== */
GAMES.draughts = (() => {
  // pieces: 'd' dark man, 'D' dark king, 'l' light man, 'L' light king. Dark starts at the bottom (rows 5-7) and moves up.
  const DIRS = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  const colorOf = p => p ? p.toLowerCase() : null;
  const isKing = p => p === 'D' || p === 'L';
  const fwd = c => c === 'd' ? -1 : 1;
  const lastRow = c => c === 'd' ? 0 : 7;
  const ok = (r, f) => r >= 0 && r < 8 && f >= 0 && f < 8;

  function startBoard() {
    const b = Array(64).fill(null);
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) if ((r + f) % 2 === 1) {
      if (r < 3) b[r * 8 + f] = 'l'; else if (r > 4) b[r * 8 + f] = 'd';
    }
    return b;
  }
  function captures(b, from, variant) {
    const piece = b[from], c = colorOf(piece), seqs = [];
    const bb = b.slice(); bb[from] = null;
    const dfs = (pos, king, caps, path) => {
      let found = false;
      const r = pos >> 3, f = pos & 7;
      for (const [dr, df] of DIRS) {
        if (!king && variant === 'english' && dr !== fwd(c)) continue;
        if (king && variant === 'russian') {
          let rr = r + dr, ff = f + df;
          while (ok(rr, ff) && bb[rr * 8 + ff] === null) { rr += dr; ff += df; }
          if (!ok(rr, ff)) continue;
          const mid = rr * 8 + ff, q = bb[mid];
          if (!q || colorOf(q) === c || caps.includes(mid)) continue;
          rr += dr; ff += df;
          while (ok(rr, ff) && bb[rr * 8 + ff] === null) {
            const land = rr * 8 + ff;
            found = true;
            dfs(land, true, caps.concat(mid), path.concat(land));
            rr += dr; ff += df;
          }
        } else {
          const mr = r + dr, mf = f + df, lr = r + 2 * dr, lf = f + 2 * df;
          if (!ok(lr, lf)) continue;
          const mid = mr * 8 + mf, land = lr * 8 + lf, q = bb[mid];
          if (!q || colorOf(q) === c || caps.includes(mid) || bb[land] !== null) continue;
          found = true;
          const promotes = !king && lr === lastRow(c);
          if (promotes && variant === 'english') seqs.push({ from, path: path.concat(land), caps: caps.concat(mid) });
          else dfs(land, king || promotes, caps.concat(mid), path.concat(land));
        }
      }
      if (!found && path.length) seqs.push({ from, path, caps });
    };
    dfs(from, isKing(piece), [], []);
    return seqs;
  }
  function simple(b, from, variant) {
    const piece = b[from], c = colorOf(piece), out = [], r = from >> 3, f = from & 7;
    for (const [dr, df] of DIRS) {
      if (!isKing(piece) && dr !== fwd(c)) continue;
      let rr = r + dr, ff = f + df;
      while (ok(rr, ff) && b[rr * 8 + ff] === null) {
        out.push({ from, path: [rr * 8 + ff], caps: [] });
        if (!(isKing(piece) && variant === 'russian')) break;
        rr += dr; ff += df;
      }
    }
    return out;
  }
  function legal(s) {
    const c = s.turn; let caps = [], quiet = [];
    for (let i = 0; i < 64; i++) if (colorOf(s.board[i]) === c) {
      caps = caps.concat(captures(s.board, i, s.variant));
      if (!caps.length) quiet = quiet.concat(simple(s.board, i, s.variant));
    }
    return caps.length ? caps : quiet;
  }
  function apply(s, m) {
    const n = clone(s), b = n.board, p = b[m.from], c = colorOf(p);
    b[m.from] = null;
    for (const k of m.caps) b[k] = null;
    const to = m.path[m.path.length - 1];
    let promoted = isKing(p);
    if (!promoted) {
      if (s.variant === 'russian') {
        // in Russian rules a man that touches the last row mid-capture is crowned
        promoted = m.path.some(sq => (sq >> 3) === lastRow(c));
      } else promoted = (to >> 3) === lastRow(c);
    }
    b[to] = promoted ? c.toUpperCase() : p;
    n.quiet = (m.caps.length || !isKing(p)) ? 0 : s.quiet + 1;
    n.turn = c === 'd' ? 'l' : 'd';
    n.last = [m.from, ...m.path];
    n.lastCaps = m.caps;
    n.moveNo++;
    if (!legal(n).length) n.result = { winners: [seatOf(n, c)], text: bi('the opponent has no legal move', 'soupeř nemá žádný tah') };
    else if (n.quiet >= 80) n.result = { winners: [], text: bi('40 moves each with no capture and no man moved', '40 tahů každého bez braní a bez tahu kamenem') };
    return n;
  }
  const seatOf = (s, c) => c === 'd' ? s.dark : 1 - s.dark;
  const sideName = c => c === 'd' ? tr('Dark', 'Tmavé') : tr('Light', 'Světlé');
  function init(opts, n, prev) {
    return { board: startBoard(), turn: 'd', variant: opts.variant || 'english', dark: prev ? 1 - prev.dark : 0,
      quiet: 0, last: null, lastCaps: [], moveNo: 0, result: null };
  }
  function render(el, s, ctx) {
    const ui = ctx.ui;
    if (ui.rev !== ctx.rev) { ui.rev = ctx.rev; ui.sel = null; ui.path = []; }
    const mySide = ctx.local ? null : (ctx.seat === s.dark ? 'd' : ctx.seat === 1 - s.dark ? 'l' : null);
    const flip = mySide === 'l';
    const canMove = !s.result && ctx.canAct(seatOf(s, s.turn));
    const moves = canMove ? legal(s) : [];
    const movable = new Set(moves.map(m => m.from));
    const cand = ui.sel != null ? moves.filter(m => m.from === ui.sel && ui.path.every((p, k) => m.path[k] === p)) : [];
    const nextSq = new Set(cand.map(m => m.path[ui.path.length]).filter(v => v != null));
    const midCaps = new Set(cand.length ? cand[0].caps.slice(0, ui.path.length) : []);
    const mustCap = moves.length && moves[0].caps.length;
    let cells = '';
    for (let k = 0; k < 64; k++) {
      const i = flip ? 63 - k : k, r = i >> 3, f = i & 7;
      let p = s.board[i];
      const cls = ['dsq', (r + f) % 2 ? 'dk' : 'lt'];
      if (s.last && s.last.includes(i)) cls.push('lastmv');
      if (nextSq.has(i)) cls.push('dot');
      if (ui.sel === i) cls.push('sel');
      if (ui.path.length && i === ui.path[ui.path.length - 1]) { cls.push('sel'); }
      if (movable.has(i) && ui.sel == null && mustCap) cls.push('must');
      let pc = '';
      if (ui.path.length && i === ui.sel) p = null;
      if (ui.path.length && i === ui.path[ui.path.length - 1]) p = s.board[ui.sel];
      if (p) pc = `<span class="man ${colorOf(p)}${isKing(p) ? ' king' : ''}${midCaps.has(i) ? ' ghost' : ''}"></span>`;
      cells += `<button class="${cls.join(' ')}" data-i="${i}" ${(r + f) % 2 ? '' : 'tabindex="-1"'}>${pc}</button>`;
    }
    el.innerHTML = `<div class="chess-wrap">
      <div class="board-col">
        <div class="pline">${ctx.chip(seatOf(s, flip ? 'd' : 'l'), sideName(flip ? 'd' : 'l'), s.turn === (flip ? 'd' : 'l'))}<span class="muted">${tr('taken', 'sebráno')}: ${12 - s.board.filter(p => colorOf(p) === (flip ? 'l' : 'd')).length}</span></div>
        <div class="dboard">${cells}</div>
        <div class="pline">${ctx.chip(seatOf(s, flip ? 'l' : 'd'), sideName(flip ? 'l' : 'd'), s.turn === (flip ? 'l' : 'd'))}<span class="muted">${tr('taken', 'sebráno')}: ${12 - s.board.filter(p => colorOf(p) === (flip ? 'd' : 'l')).length}</span></div>
      </div>
      <div class="side-col">
        <p><b>${s.variant === 'english' ? tr('English draughts', 'Anglická dáma') : tr('Russian draughts', 'Ruská dáma')}</b></p>
        <p class="muted">${mustCap && canMove ? tr('A capture is available — you must take.', 'Můžete brát — braní je povinné.') : ''} ${ui.path.length ? tr('Keep clicking the next landing square to continue the jump.', 'Pokračujte ve skoku kliknutím na další dopadové pole.') : ''}</p>
        ${ui.sel != null ? `<button class="btn ghost" data-a="cancel">${tr('Cancel selection', 'Zrušit výběr')}</button>` : ''}
      </div></div>`;
    el.querySelector('.dboard').onclick = e => {
      const t = e.target.closest('[data-i]'); if (!t || !canMove) return;
      const i = +t.dataset.i;
      if (nextSq.has(i)) {
        ui.path.push(i);
        const done = cand.filter(m => m.path.length === ui.path.length && m.path.every((p, k) => p === ui.path[k]));
        if (done.length) { const m = done[0]; ui.sel = null; ui.path = []; ctx.commit(apply(s, m)); return; }
        ctx.rerender(); return;
      }
      if (ui.path.length) return;
      ui.sel = movable.has(i) && ui.sel !== i ? i : null;
      ctx.rerender();
    };
    const cb = el.querySelector('[data-a=cancel]');
    if (cb) cb.onclick = () => { ui.sel = null; ui.path = []; ctx.rerender(); };
  }
  function status(s) {
    return { turnSeat: seatOf(s, s.turn), text: s.turn === 'd' ? tr('Dark to move', 'Na tahu jsou tmavé') : tr('Light to move', 'Na tahu jsou světlé') };
  }
  return {
    id: 'draughts', players: [2, 2], draws: true,
    get title() { return tr('Draughts', 'Dáma'); },
    get tag() { return tr('Classic · 2 players', 'Klasika · 2 hráči'); },
    get blurb() { return tr('Checkers with forced captures and multi-jumps. English or Russian (flying kings).', 'Povinné braní a vícenásobné skoky. Anglická, nebo ruská pravidla s dlouhými dámami.'); },
    get options() { return [{ key: 'variant', label: tr('Rules', 'Pravidla'), choices: [['english', tr('English (checkers)', 'Anglická dáma')], ['russian', tr('Russian · flying kings', 'Ruská · dlouhé dámy')]], def: 'english' }]; },
    init, render, status,
    seatLabel: (s, seat) => sideName(seat === s.dark ? 'd' : 'l'),
    get rules() { return tr(`<p>8×8 board, dark squares only, Dark moves first. Men move one square diagonally forward. Captures are compulsory and you must finish a multi-jump; pieces that can capture are outlined.</p>
      <p><b>English:</b> men capture forward only; a man that reaches the far row is crowned and the move ends; kings move and jump one square in any diagonal direction.</p>
      <p><b>Russian:</b> men may also capture backwards; kings fly any distance and may land on any empty square beyond a captured piece; a man crowned mid-capture keeps jumping as a king. You may choose any capture sequence (not necessarily the longest).</p>
      <p>You lose when you have no legal move. Draw by agreement, or automatically after 40 moves each with no captures and no man moves.</p>`,
      `<p>Hraje se na desce 8×8 jen na tmavých polích, začínají tmavé. Kameny táhnou o jedno pole šikmo vpřed. Braní je povinné a vícenásobný skok musíte dokončit; kameny, které mohou brát, jsou zvýrazněné.</p>
      <p><b>Anglická dáma:</b> kameny berou jen dopředu; kámen, který dojde na poslední řadu, se promění v dámu a tah končí; dáma táhne i skáče o jedno pole libovolným šikmým směrem.</p>
      <p><b>Ruská dáma:</b> kameny smějí brát i dozadu; dáma je „dlouhá“ — táhne o libovolný počet polí a za braným kamenem může dopadnout na kterékoli volné pole; kámen, který se promění uprostřed braní, pokračuje ve skoku už jako dáma. Můžete zvolit kteroukoli posloupnost braní (ne nutně nejdelší).</p>
      <p>Prohrává ten, kdo nemá žádný povolený tah. Remíza nastane dohodou, nebo automaticky po 40 tazích každého hráče bez braní a bez tahu kamenem.</p>`); },
    _test: { init, legal, apply }
  };
})();

/* ===================== CONNECT FOUR ===================== */
GAMES.connect4 = (() => {
  const W = 7, H = 6;
  function findWin(b, i, c) {
    const r0 = Math.floor(i / W), c0 = i % W;
    for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
      const line = [i];
      for (const s of [1, -1]) {
        let r = r0 + dr * s, cc = c0 + dc * s;
        while (r >= 0 && r < H && cc >= 0 && cc < W && b[r * W + cc] === c) { line.push(r * W + cc); r += dr * s; cc += dc * s; }
      }
      if (line.length >= 4) return line;
    }
    return null;
  }
  const seatOf = (s, c) => c === 'R' ? s.red : 1 - s.red;
  function drop(s, col) {
    let row = -1;
    for (let r = H - 1; r >= 0; r--) if (s.board[r * W + col] === '.') { row = r; break; }
    if (row < 0) return null;
    const n = clone(s), i = row * W + col, b = n.board.split('');
    b[i] = s.turn; n.board = b.join(''); n.last = i; n.moves++;
    const w = findWin(n.board, i, s.turn);
    if (w) { n.win = w; n.result = { winners: [seatOf(s, s.turn)], text: bi('four in a row', 'čtyři v řadě') }; }
    else if (n.moves === W * H) n.result = { winners: [], text: bi('the frame is full', 'všechna pole jsou zaplněná') };
    n.turn = s.turn === 'R' ? 'Y' : 'R';
    return n;
  }
  function init(opts, n, prev) {
    return { board: '.'.repeat(W * H), turn: 'R', red: prev ? 1 - prev.red : 0, last: -1, moves: 0, win: null, result: null };
  }
  function render(el, s, ctx) {
    const ui = ctx.ui;
    const canMove = !s.result && ctx.canAct(seatOf(s, s.turn));
    const win = new Set(s.win || []);
    const animate = ui.seenMoves !== undefined && ui.seenMoves !== s.moves;
    ui.seenMoves = s.moves;
    let cells = '';
    for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) {
      const i = r * W + c, v = s.board[i];
      cells += `<div class="c4cell">${v !== '.' ? `<span class="disc ${v}${win.has(i) ? ' win' : ''}${i === s.last && animate ? ' drop' : ''}" style="--r:${r + 1}"></span>` : ''}</div>`;
    }
    const full = c => s.board[c] !== '.';
    el.innerHTML = `<div class="c4-wrap">
      <div class="pline">${ctx.chip(s.red, tr('Red', 'Červené'), s.turn === 'R' && !s.result)}${ctx.chip(1 - s.red, tr('Yellow', 'Žluté'), s.turn === 'Y' && !s.result)}</div>
      <div class="c4">
        <div class="c4cols">${[...Array(W).keys()].map(c => `<button class="c4col ${s.turn}" data-c="${c}" ${canMove && !full(c) ? '' : 'disabled'} aria-label="${tr('Drop in column', 'Vhodit do sloupce')} ${c + 1}"><span class="ghost disc ${s.turn}"></span></button>`).join('')}</div>
        <div class="c4grid">${cells}</div>
      </div>
      <p class="muted small">${canMove ? tr('Click a column (or press 1–7) to drop your disc.', 'Klikněte na sloupec (nebo stiskněte 1–7) a vhoďte žeton.') : ''}</p>
    </div>`;
    el.querySelector('.c4cols').onclick = e => {
      const b = e.target.closest('[data-c]'); if (!b || !canMove) return;
      const n = drop(s, +b.dataset.c); if (n) ctx.commit(n);
    };
    ui.key = e => {
      if (!canMove || !/^[1-7]$/.test(e.key) || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
      const n = drop(s, +e.key - 1); if (n) ctx.commit(n);
    };
  }
  function status(s) { return { turnSeat: seatOf(s, s.turn), text: s.turn === 'R' ? tr('Red to play', 'Na tahu je červený') : tr('Yellow to play', 'Na tahu je žlutý') }; }
  return {
    id: 'connect4', players: [2, 2], draws: true,
    get title() { return tr('Connect Four', 'Čtyři v řadě'); },
    get tag() { return tr('Quick · 2 players', 'Rychlovka · 2 hráči'); },
    get blurb() { return tr('Drop discs into a 7×6 frame. Four in a row — any direction — wins.', 'Vhazujte žetony do rámu 7×6. Vyhrává čtveřice v řadě v jakémkoli směru.'); },
    options: [], init, render, status,
    seatLabel: (s, seat) => seat === s.red ? tr('Red', 'Červené') : tr('Yellow', 'Žluté'),
    get rules() { return tr(`<p>Players take turns dropping a disc into one of seven columns; it falls to the lowest empty space. The first to line up <b>four</b> of their colour horizontally, vertically or diagonally wins. If the frame fills with no line, it's a draw. Red goes first, and colours swap on each rematch.</p>`,
      `<p>Hráči se střídají ve vhazování žetonů do jednoho ze sedmi sloupců; žeton propadne na nejnižší volné místo. Vyhrává ten, kdo první spojí <b>čtyři</b> žetony své barvy vodorovně, svisle nebo šikmo. Když se rám zaplní a nikdo čtveřici nemá, je to remíza. Začíná červený a při odvetě si hráči barvy vymění.</p>`); },
    _test: { init, drop }
  };
})();

/* ===================== FIVE IN A ROW (infinite tic-tac-toe) ===================== */
GAMES.gomoku = (() => {
  const key = (x, y) => x + ',' + y;
  function findWin(moves, x, y, mark) {
    const occ = new Map(moves.map(m => [key(m[0], m[1]), m[2]]));
    for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
      const line = [[x, y]];
      for (const sgn of [1, -1]) {
        let k = 1;
        while (occ.get(key(x + dx * k * sgn, y + dy * k * sgn)) === mark) { line.push([x + dx * k * sgn, y + dy * k * sgn]); k++; }
      }
      if (line.length >= 5) return line;
    }
    return null;
  }
  function place(s, x, y) {
    if (s.moves.some(m => m[0] === x && m[1] === y)) return null;
    const n = clone(s), mark = s.turn;
    n.moves.push([x, y, mark]);
    const w = findWin(n.moves, x, y, mark);
    if (w) { n.win = w; n.result = { winners: [seatOf(n, mark)], text: bi(`${w.length} in a row`, `${w.length} v řadě`) }; }
    n.turn = mark === 'X' ? 'O' : 'X';
    return n;
  }
  const seatOf = (s, m) => m === 'X' ? s.xSeat : 1 - s.xSeat;
  function init(opts, n, prev) {
    return { moves: [], turn: 'X', xSeat: prev ? 1 - prev.xSeat : 0, win: null, result: null };
  }
  function render(el, s, ctx) {
    const ui = ctx.ui;
    if (!ui.view) ui.view = { cx: 0, cy: 0, size: 34 };
    if (ui.rev !== ctx.rev) {
      ui.rev = ctx.rev; ui.ghost = null;
      // keep the latest move on screen
      const last = s.moves[s.moves.length - 1];
      if (last && ui.cw) {
        const v = ui.view, hw = ui.cw / 2 / v.size, hh = ui.ch / 2 / v.size;
        if (Math.abs(last[0] + .5 - v.cx) > hw - 1 || Math.abs(last[1] + .5 - v.cy) > hh - 1) { v.cx = last[0] + .5; v.cy = last[1] + .5; }
      }
    }
    const canMove = !s.result && ctx.canAct(seatOf(s, s.turn));
    el.innerHTML = `<div class="gk-wrap">
      <div class="pline">${ctx.chip(s.xSeat, 'X', s.turn === 'X')}${ctx.chip(1 - s.xSeat, 'O', s.turn === 'O')}<span class="muted">${tr('moves', 'tahů')}: ${s.moves.length}</span></div>
      <div class="gkframe"><canvas></canvas>
        <div class="gktools"><button class="btn sm" data-z="in" aria-label="${tr('Zoom in', 'Přiblížit')}">+</button><button class="btn sm" data-z="out" aria-label="${tr('Zoom out', 'Oddálit')}">−</button><button class="btn sm" data-z="c">${tr('Centre', 'Na střed')}</button></div>
      </div>
      <p class="muted small">${tr('Drag to move around the endless board; scroll or pinch to zoom.', 'Tažením se posouváte po nekonečné ploše, kolečkem nebo sevřením prstů měníte přiblížení.')} ${matchMedia('(pointer:coarse)').matches ? tr('Tap once to preview, tap again to place.', 'Jedním klepnutím značku ukážete, druhým ji položíte.') : tr('Click a square to place your mark.', 'Kliknutím na políčko položíte svou značku.')}</p>
    </div>`;
    const frame = el.querySelector('.gkframe'), cv = frame.querySelector('canvas'), g = cv.getContext('2d');
    const probe = document.createElement('i'); probe.style.display = 'none'; frame.appendChild(probe);
    const col = n => { probe.style.color = `var(${n})`; return getComputedStyle(probe).color; };
    const occ = new Map(s.moves.map((m, i) => [key(m[0], m[1]), i]));
    const winSet = new Set((s.win || []).map(([x, y]) => key(x, y)));
    function draw() {
      const W = frame.clientWidth, H = frame.clientHeight, dpr = window.devicePixelRatio || 1;
      ui.cw = W; ui.ch = H;
      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const v = ui.view, sz = v.size;
      g.fillStyle = col('--paper'); g.fillRect(0, 0, W, H);
      const x0 = Math.floor(v.cx - W / 2 / sz) - 1, x1 = Math.ceil(v.cx + W / 2 / sz) + 1;
      const y0 = Math.floor(v.cy - H / 2 / sz) - 1, y1 = Math.ceil(v.cy + H / 2 / sz) + 1;
      const sx = x => (x - v.cx) * sz + W / 2, sy = y => (y - v.cy) * sz + H / 2;
      g.strokeStyle = col('--grid'); g.lineWidth = 1;
      g.beginPath();
      for (let x = x0; x <= x1; x++) { const px = Math.round(sx(x)) + .5; g.moveTo(px, 0); g.lineTo(px, H); }
      for (let y = y0; y <= y1; y++) { const py = Math.round(sy(y)) + .5; g.moveTo(0, py); g.lineTo(W, py); }
      g.stroke();
      const lastI = s.moves.length - 1;
      const mark = (x, y, m, alpha, hi) => {
        const cx = sx(x + .5), cy = sy(y + .5), r = sz * .32;
        g.globalAlpha = alpha;
        if (hi) { g.fillStyle = col('--hi'); g.fillRect(sx(x) + 1, sy(y) + 1, sz - 1, sz - 1); }
        g.lineWidth = Math.max(2, sz * .11); g.lineCap = 'round';
        if (m === 'X') { g.strokeStyle = col('--x'); g.beginPath(); g.moveTo(cx - r, cy - r); g.lineTo(cx + r, cy + r); g.moveTo(cx + r, cy - r); g.lineTo(cx - r, cy + r); g.stroke(); }
        else { g.strokeStyle = col('--o'); g.beginPath(); g.arc(cx, cy, r * 1.05, 0, Math.PI * 2); g.stroke(); }
        g.globalAlpha = 1;
      };
      s.moves.forEach((m, i) => {
        if (m[0] < x0 || m[0] > x1 || m[1] < y0 || m[1] > y1) return;
        mark(m[0], m[1], m[2], 1, winSet.has(key(m[0], m[1])) || i === lastI);
      });
      if (ui.ghost) mark(ui.ghost[0], ui.ghost[1], s.turn, .4, false);
      // arrow towards the action when it is off-screen
      if (s.moves.length) {
        const m = s.moves[lastI], px = sx(m[0] + .5), py = sy(m[1] + .5);
        if (px < 0 || px > W || py < 0 || py > H) {
          const ang = Math.atan2(py - H / 2, px - W / 2), R = Math.min(W, H) / 2 - 22;
          const ax = W / 2 + Math.cos(ang) * R, ay = H / 2 + Math.sin(ang) * R;
          g.fillStyle = col('--accent'); g.beginPath();
          g.moveTo(ax + Math.cos(ang) * 12, ay + Math.sin(ang) * 12);
          g.lineTo(ax + Math.cos(ang + 2.4) * 10, ay + Math.sin(ang + 2.4) * 10);
          g.lineTo(ax + Math.cos(ang - 2.4) * 10, ay + Math.sin(ang - 2.4) * 10); g.fill();
        }
      }
    }
    ui.draw = draw;
    if (ui.ro) ui.ro.disconnect();
    ui.ro = new ResizeObserver(draw); ui.ro.observe(frame);
    const toCell = (ex, ey) => {
      const r = cv.getBoundingClientRect(), v = ui.view;
      return [Math.floor((ex - r.left - r.width / 2) / v.size + v.cx), Math.floor((ey - r.top - r.height / 2) / v.size + v.cy)];
    };
    const ptrs = new Map(); let drag = null, pinch = null;
    cv.onpointerdown = e => {
      cv.setPointerCapture(e.pointerId);
      ptrs.set(e.pointerId, [e.clientX, e.clientY]);
      if (ptrs.size === 1) drag = { x: e.clientX, y: e.clientY, cx: ui.view.cx, cy: ui.view.cy, moved: false, type: e.pointerType };
      if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), size: ui.view.size }; drag = null; }
    };
    cv.onpointermove = e => {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.set(e.pointerId, [e.clientX, e.clientY]);
      if (pinch && ptrs.size === 2) {
        const [a, b] = [...ptrs.values()];
        ui.view.size = Math.max(12, Math.min(80, pinch.size * Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch.d)); draw(); return;
      }
      if (drag) {
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (Math.hypot(dx, dy) > 6) drag.moved = true;
        if (drag.moved) { ui.view.cx = drag.cx - dx / ui.view.size; ui.view.cy = drag.cy - dy / ui.view.size; draw(); }
      }
    };
    cv.onpointerup = cv.onpointercancel = e => {
      ptrs.delete(e.pointerId);
      if (ptrs.size < 2) pinch = null;
      if (!drag || e.type === 'pointercancel') { drag = null; return; }
      const d = drag; drag = null;
      if (d.moved || !canMove) return;
      const [x, y] = toCell(e.clientX, e.clientY);
      if (occ.has(key(x, y))) return;
      if (d.type === 'touch' && !(ui.ghost && ui.ghost[0] === x && ui.ghost[1] === y)) { ui.ghost = [x, y]; draw(); return; }
      ui.ghost = null;
      const n = place(s, x, y); if (n) ctx.commit(n);
    };
    cv.onwheel = e => { e.preventDefault(); ui.view.size = Math.max(12, Math.min(80, ui.view.size * (e.deltaY < 0 ? 1.1 : 1 / 1.1))); draw(); };
    el.querySelector('.gktools').onclick = e => {
      const z = e.target.closest('[data-z]'); if (!z) return;
      const v = ui.view;
      if (z.dataset.z === 'in') v.size = Math.min(80, v.size * 1.2);
      if (z.dataset.z === 'out') v.size = Math.max(12, v.size / 1.2);
      if (z.dataset.z === 'c') {
        if (s.moves.length) {
          const xs = s.moves.map(m => m[0]), ys = s.moves.map(m => m[1]);
          v.cx = (Math.min(...xs) + Math.max(...xs) + 1) / 2; v.cy = (Math.min(...ys) + Math.max(...ys) + 1) / 2;
        } else { v.cx = 0; v.cy = 0; }
      }
      draw();
    };
    draw();
  }
  function status(s) { return { turnSeat: seatOf(s, s.turn), text: s.turn === 'X' ? tr('X to play', 'Na tahu je křížek') : tr('O to play', 'Na tahu je kolečko') }; }
  return {
    id: 'gomoku', players: [2, 2], draws: true,
    get title() { return tr('Five in a Row', 'Piškvorky'); },
    get tag() { return tr('Quick · 2 players', 'Rychlovka · 2 hráči'); },
    get blurb() { return tr('Tic-tac-toe on an endless board. First to line up five wins.', 'Piškvorky na nekonečné ploše. Vyhrává ten, kdo první postaví pět v řadě.'); },
    options: [],
    init, render, status,
    seatLabel: (s, seat) => seat === s.xSeat ? 'X' : 'O',
    get rules() { return tr(`<p>Take turns placing X and O anywhere on an unlimited grid. The first player to get <b>five or more</b> in an unbroken line — across, down or diagonally — wins. X starts; players swap who goes first on each rematch.</p>`,
      `<p>Hráči střídavě kladou křížky a kolečka kamkoli na neomezenou plochu. Vyhrává ten, kdo první vytvoří nepřerušenou řadu <b>pěti nebo více</b> značek — vodorovně, svisle nebo šikmo. Začíná křížek; při odvetě se hráči v zahájení střídají.</p>`); },
    _test: { init, place }
  };
})();

/* ===================== BATTLESHIPS ===================== */
GAMES.battleship = (() => {
  const N = 10, COLS = 'ABCDEFGHIJ';
  const FLEET = [['Carrier', 5], ['Battleship', 4], ['Cruiser', 3], ['Submarine', 3], ['Destroyer', 2]];
  const cellName = i => COLS[i % N] + (Math.floor(i / N) + 1);
  const SHIP_CS = { Carrier: 'Letadlová loď', Battleship: 'Bitevní loď', Cruiser: 'Křižník', Submarine: 'Ponorka', Destroyer: 'Torpédoborec' };
  const shipName = n => LANG === 'cs' ? (SHIP_CS[n] || n) : n;
  function shipCells(start, len, horiz) {
    const r = Math.floor(start / N), c = start % N, out = [];
    for (let k = 0; k < len; k++) {
      const rr = horiz ? r : r + k, cc = horiz ? c + k : c;
      if (rr >= N || cc >= N) return null;
      out.push(rr * N + cc);
    }
    return out;
  }
  function fits(ships, cells, skip) {
    const taken = new Set(ships.filter((s, k) => k !== skip && s.cells).flatMap(s => s.cells));
    return cells.every(i => !taken.has(i));
  }
  function randomFleet() {
    for (;;) {
      const ships = [], used = new Set();
      let ok = true;
      for (const [n, len] of FLEET) {
        let placed = false;
        for (let t = 0; t < 200 && !placed; t++) {
          const h = Math.random() < .5, cells = shipCells(Math.floor(Math.random() * N * N), len, h);
          if (!cells) continue;
          // keep a one-square gap around ships so random fleets look natural
          const near = cells.some(i => { const r = Math.floor(i / N), c = i % N;
            for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) { const rr = r + dr, cc = c + dc; if (rr >= 0 && rr < N && cc >= 0 && cc < N && used.has(rr * N + cc)) return true; } return false; });
          if (near) continue;
          cells.forEach(i => used.add(i)); ships.push({ n, len, cells }); placed = true;
        }
        if (!placed) { ok = false; break; }
      }
      if (ok) return ships;
    }
  }
  const bothReady = s => s.ready['0'] && s.ready['1'];
  function fire(s, me, i) {
    const n = clone(s), foe = String(1 - me), fleet = n.fleets[foe];
    if (n.shots[me].some(x => x.i === i)) return null;
    const ship = fleet.find(sh => sh.cells.includes(i));
    const shot = { i, hit: !!ship };
    n.shots[me].push(shot);
    let sunk = null;
    if (ship) {
      const hits = new Set(n.shots[me].filter(x => x.hit).map(x => x.i));
      if (ship.cells.every(c => hits.has(c))) { sunk = ship.n; shot.sunk = ship.n; }
    }
    n.last = { by: me, i, hit: !!ship, sunk };
    const allHits = new Set(n.shots[me].filter(x => x.hit).map(x => x.i));
    if (fleet.every(sh => sh.cells.every(c => allHits.has(c)))) {
      n.result = { winners: [me], text: bi(`the whole fleet sunk in ${n.shots[me].length} shots`, `celá flotila potopena za ${n.shots[me].length} výstřelů`) };
    }
    n.turn = ship && s.opts.again === 'on' ? me : 1 - me;
    return n;
  }
  function init(opts, n, prev) {
    const first = prev ? 1 - prev.first : 0;
    return { opts: { again: opts.again || 'off' }, fleets: {}, ready: {}, shots: { 0: [], 1: [] }, turn: first, first, last: null, result: null };
  }

  function gridHTML(cls, cellFn) {
    let h = `<div class="bsgrid ${cls}"><span></span>${[...COLS].map(c => `<span class="lbl">${c}</span>`).join('')}`;
    for (let r = 0; r < N; r++) {
      h += `<span class="lbl">${r + 1}</span>`;
      for (let c = 0; c < N; c++) h += cellFn(r * N + c);
    }
    return h + '</div>';
  }
  function render(el, s, ctx) {
    const ui = ctx.ui;
    const placing = !bothReady(s);
    // which seat's view is on screen
    let need;
    if (placing) need = !s.ready['0'] ? 0 : !s.ready['1'] ? 1 : null;
    else need = s.turn;
    let me = ctx.local ? ui.revealed : ctx.seat;
    const curtain = ctx.local && !s.result && (ui.revealed == null || (ui.revealed !== need && !ui.justShot));
    if (ctx.local && s.result && me == null) me = s.result.winners[0] ?? 0;
    if (curtain) {
      el.innerHTML = `<div class="bs-wrap"><div class="curtain bscurtain"><p>${tr('Pass the device to', 'Předejte zařízení — na řadě je')} <b>${esc(ctx.name(need))}</b></p>
        <p class="muted">${placing ? tr('Time to hide your fleet.', 'Teď rozmístíte svou flotilu.') : tr('Your turn to fire.', 'Jste na řadě se střelbou.')} ${tr("Don't let the other player look!", 'Ať se soupeř nedívá!')}</p>
        <button class="btn big" data-a="reveal">${tr("I'm", 'Jsem')} ${esc(ctx.name(need))} — ${tr('show my board', 'ukázat moje moře')}</button></div></div>`;
      el.querySelector('[data-a=reveal]').onclick = () => { ui.revealed = need; ui.justShot = false; ui.place = null; ctx.rerender(); };
      return;
    }
    if (me == null) { // spectator
      el.innerHTML = `<div class="bs-wrap"><p class="muted">${placing ? tr('The admirals are hiding their fleets…', 'Admirálové rozmísťují své flotily…') : tr('You are watching the battle.', 'Sledujete bitvu.')}</p>
        <div class="bsboards">${[0, 1].map(p => `<div><h4>${tr('Shots', 'Střelba')}: ${esc(ctx.name(p))} → ${esc(ctx.name(1 - p))}</h4>${gridHTML('small', i => {
          const sh = s.shots[p].find(x => x.i === i); return `<span class="bc ${sh ? (sh.hit ? 'hit' : 'miss') : ''}"></span>`; })}</div>`).join('')}</div></div>`;
      return;
    }
    const key = String(me);
    if (placing && !s.ready[key]) return renderPlace(el, s, ctx, me);
    const foe = 1 - me;
    if (placing) {
      el.innerHTML = `<div class="bs-wrap"><div class="curtain"><p>${tr('Fleet hidden. Waiting for', 'Flotila je ukrytá. Čeká se, až lodě rozmístí')} <b>${esc(ctx.name(foe))}</b><span class="dots"></span></p></div>
        <div class="bsboards one"><div><h4>${tr('Your fleet', 'Vaše flotila')}</h4>${ownGrid(s, me)}</div></div></div>`;
      return;
    }
    const myTurn = !s.result && s.turn === me && ctx.canAct(me) && !(ctx.local && ui.justShot);
    const myShots = new Map(s.shots[me].map(x => [x.i, x]));
    const sunkCells = new Set(s.fleets[String(foe)].filter(sh => sh.cells.every(c => myShots.get(c)?.hit)).flatMap(sh => sh.cells));
    const revealFoe = !!s.result;
    const foeShips = new Set(revealFoe ? s.fleets[String(foe)].flatMap(sh => sh.cells) : []);
    const last = s.last;
    let msg = '';
    if (last) {
      const mine = last.by === me, c = cellName(last.i);
      const outcome = last.sunk ? tr(`hit and sank ${mine ? 'their' : 'your'} ${shipName(last.sunk)}!`, `zásah, loď potopena: ${shipName(last.sunk).toLowerCase()}!`) : last.hit ? tr('hit!', 'zásah!') : tr('miss.', 'vedle.');
      msg = tr(`${mine ? 'You' : esc(ctx.name(last.by))} fired at ${c} — <b>${outcome}</b>`, `${mine ? 'Váš výstřel' : 'Soupeřův výstřel'} na ${c}: <b>${outcome}</b>`);
    }
    const enemy = gridHTML('target' + (myTurn ? ' live' : ''), i => {
      const sh = myShots.get(i);
      const cls = ['bc', sh ? (sh.hit ? 'hit' : 'miss') : '', sunkCells.has(i) ? 'sunk' : '', foeShips.has(i) && !sh ? 'ship' : '', last && last.by === me && last.i === i ? 'lastshot' : ''].join(' ');
      return sh || !myTurn ? `<span class="${cls}"></span>` : `<button class="${cls}" data-i="${i}" aria-label="${tr('Fire at', 'Vystřelit na')} ${cellName(i)}"></button>`;
    });
    const fleetList = p => s.fleets[String(p)].map(sh => {
      const hits = new Set(s.shots[1 - p].filter(x => x.hit).map(x => x.i));
      const sunk = sh.cells.every(c => hits.has(c));
      return `<li class="${sunk ? 'gone' : ''}"><span class="pegs">${sh.cells.map(c => `<i class="${hits.has(c) ? 'h' : ''}"></i>`).join('')}</span>${esc(shipName(sh.n))}</li>`;
    }).join('');
    el.innerHTML = `<div class="bs-wrap">
      <p class="bsmsg">${msg || `${tr('First to fire:', 'První střílí')} ${esc(ctx.name(s.first))}`}</p>
      ${ctx.local && ui.justShot && !s.result ? `<div class="row"><button class="btn sun" data-a="pass">${s.turn === me ? tr('Fire again', 'Střílet znovu') : `${tr('Done — next up:', 'Hotovo — na řadě je')} ${esc(ctx.name(s.turn))}`}</button></div>` : ''}
      <div class="bsboards">
        <div><h4>${tr('Enemy waters', 'Nepřátelské moře')} ${myTurn ? `<span class="tag">— ${tr('pick a square to fire at', 'vyberte pole a vystřelte')}</span>` : ''}</h4>${enemy}
          <ul class="fleetlist enemy">${s.fleets[String(foe)].map(sh => {
            const sunk = sh.cells.every(c => myShots.get(c)?.hit);
            return `<li class="${sunk ? 'gone' : ''}"><span class="pegs">${sh.cells.map(() => '<i></i>').join('')}</span>${esc(shipName(sh.n))}</li>`; }).join('')}</ul></div>
        <div><h4>${tr('Your fleet', 'Vaše flotila')}</h4>${ownGrid(s, me)}<ul class="fleetlist">${fleetList(me)}</ul></div>
      </div></div>`;
    el.querySelector('.bs-wrap').onclick = e => {
      const a = e.target.closest('[data-a]');
      if (a && a.dataset.a === 'pass') { ui.justShot = false; if (s.turn !== me) ui.revealed = null; ctx.rerender(); return; }
      const b = e.target.closest('[data-i]'); if (!b || !myTurn) return;
      const n = fire(s, me, +b.dataset.i);
      if (n) { if (ctx.local) ui.justShot = true; ctx.commit(n); }
    };
  }
  function ownGrid(s, me) {
    const fleet = s.fleets[String(me)] || [];
    const shipAt = new Map(); fleet.forEach(sh => sh.cells.forEach((c, k) => shipAt.set(c, { sh, k })));
    const inc = new Map((s.shots[1 - me] || []).map(x => [x.i, x]));
    const last = s.last;
    return gridHTML('own small', i => {
      const sa = shipAt.get(i), sh = inc.get(i);
      let cls = 'bc';
      if (sa) { const h = sa.sh.cells[1] === sa.sh.cells[0] + 1; cls += ` ship ${h ? 'hz' : 'vt'}${sa.k === 0 ? ' head' : ''}${sa.k === sa.sh.len - 1 ? ' tail' : ''}`; }
      if (sh) cls += sh.hit ? ' hit' : ' miss';
      if (last && last.by !== me && last.i === i) cls += ' lastshot';
      return `<span class="${cls}"></span>`;
    });
  }
  function renderPlace(el, s, ctx, me) {
    const ui = ctx.ui;
    if (!ui.place || ui.place.seat !== me) ui.place = { seat: me, ships: FLEET.map(([n, len]) => ({ n, len, cells: null })), horiz: true, cur: 0, hover: null };
    const P = ui.place;
    const nextFree = () => { const k = P.ships.findIndex(sh => !sh.cells); return k; };
    if (P.cur != null && P.ships[P.cur] && P.ships[P.cur].cells) P.cur = nextFree();
    if (P.cur === -1) P.cur = null;
    const cur = P.cur != null ? P.ships[P.cur] : null;
    const preview = cur && P.hover != null ? shipCells(P.hover, cur.len, P.horiz) : null;
    const previewOk = preview && fits(P.ships, preview, P.cur);
    const at = new Map(); P.ships.forEach((sh, k) => sh.cells && sh.cells.forEach((c, j) => at.set(c, { k, j, sh })));
    const pv = new Set(preview || []);
    const done = P.ships.every(sh => sh.cells);
    const grid = gridHTML('place', i => {
      const a = at.get(i);
      let cls = 'bc';
      if (a) { cls += ` ship ${a.sh.cells.length > 1 && a.sh.cells[1] === a.sh.cells[0] + 1 ? 'hz' : 'vt'}${a.j === 0 ? ' head' : ''}${a.j === a.sh.len - 1 ? ' tail' : ''}`; }
      if (pv.has(i)) cls += previewOk ? ' pv' : ' pvbad';
      return `<button class="${cls}" data-i="${i}" aria-label="${cellName(i)}"></button>`;
    });
    el.innerHTML = `<div class="bs-wrap">
      <p class="bsmsg">${P.horiz ? tr('<b>Place your fleet.</b> Pick a ship, then click where its left end goes. Click a placed ship to move it. Press R to rotate.', '<b>Rozmístěte flotilu.</b> Vyberte loď a klikněte, kam má přijít její levý konec. Kliknutím na umístěnou loď ji přesunete. Klávesou R ji otočíte.')
        : tr('<b>Place your fleet.</b> Pick a ship, then click where its top end goes. Click a placed ship to move it. Press R to rotate.', '<b>Rozmístěte flotilu.</b> Vyberte loď a klikněte, kam má přijít její horní konec. Kliknutím na umístěnou loď ji přesunete. Klávesou R ji otočíte.')}</p>
      <div class="bsboards place">
        <div>${grid}</div>
        <div class="dock">
          <ul class="shiplist">${P.ships.map((sh, k) => `<li><button class="shipbtn ${k === P.cur ? 'on' : ''} ${sh.cells ? 'set' : ''}" data-k="${k}"><span class="pegs">${'<i></i>'.repeat(sh.len)}</span>${esc(shipName(sh.n))} <small>${sh.len}</small></button></li>`).join('')}</ul>
          <div class="row"><button class="btn sm ghost" data-a="rot">${tr('Rotate', 'Otočit')}: ${P.horiz ? tr('across', 'vodorovně') : tr('down', 'svisle')}</button><button class="btn sm ghost" data-a="rand">${tr('Random', 'Náhodně')}</button><button class="btn sm ghost" data-a="clear">${tr('Clear', 'Vymazat')}</button></div>
          <button class="btn big" data-a="ready" ${done ? '' : 'disabled'}>${tr('Ready — hide my fleet', 'Hotovo — ukrýt flotilu')}</button>
        </div>
      </div></div>`;
    const g = el.querySelector('.bsgrid');
    g.onpointerover = e => { const b = e.target.closest('[data-i]'); if (!b || P.hover === +b.dataset.i) return; P.hover = +b.dataset.i; ctx.rerender(); };
    g.onpointerleave = () => { P.hover = null; ctx.rerender(); };
    el.querySelector('.bs-wrap').onclick = e => {
      const b = e.target.closest('[data-i]');
      if (b) {
        const i = +b.dataset.i, a = at.get(i);
        if (a && !cur) { P.ships[a.k].cells = null; P.cur = a.k; P.hover = i; ctx.rerender(); return; }
        if (a && cur && a.k !== P.cur) { P.ships[a.k].cells = null; P.cur = a.k; ctx.rerender(); return; }
        if (!cur) return;
        const cells = shipCells(i, cur.len, P.horiz);
        if (cells && fits(P.ships, cells, P.cur)) { cur.cells = cells; P.cur = nextFree(); if (P.cur === -1) P.cur = null; }
        ctx.rerender(); return;
      }
      const k = e.target.closest('[data-k]');
      if (k) { const idx = +k.dataset.k; if (P.ships[idx].cells) P.ships[idx].cells = null; P.cur = idx; ctx.rerender(); return; }
      const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'rot') { P.horiz = !P.horiz; ctx.rerender(); }
      if (a.dataset.a === 'rand') { const f = randomFleet(); P.ships = f.map(sh => ({ n: sh.n, len: sh.len, cells: sh.cells })); P.cur = null; ctx.rerender(); }
      if (a.dataset.a === 'clear') { P.ships.forEach(sh => sh.cells = null); P.cur = 0; ctx.rerender(); }
      if (a.dataset.a === 'ready' && done) {
        const fleet = P.ships.map(sh => ({ n: sh.n, len: sh.len, cells: sh.cells }));
        ui.place = null;
        if (ctx.local) ui.revealed = null;
        ctx.merge({ fleets: { [String(me)]: fleet }, ready: { [String(me)]: true } });
      }
    };
    ui.key = e => { if ((e.key === 'r' || e.key === 'R') && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { P.horiz = !P.horiz; ctx.rerender(); } };
  }
  function status(s, ctx) {
    if (!bothReady(s)) return { turnSeat: -1, text: tr('Hide your fleets', 'Rozmístěte flotily') };
    return { turnSeat: s.turn, text: `${tr('Firing:', 'Střílí')} ${ctx.name(s.turn)}` };
  }
  return {
    id: 'battleship', players: [2, 2], draws: false,
    get title() { return tr('Battleships', 'Lodě'); },
    get tag() { return tr('Hidden fleets · 2 players', 'Skryté flotily · 2 hráči'); },
    get blurb() { return tr('Hide five ships on a 10×10 grid, then hunt down the enemy fleet.', 'Ukryjte pět lodí na mřížce 10×10 a pak vystopujte nepřátelskou flotilu.'); },
    get options() { return [{ key: 'again', label: tr('After a hit', 'Po zásahu'), choices: [['off', tr('Turns alternate', 'Hráči se střídají')], ['on', tr('Shooter fires again', 'Střelec střílí znovu')]], def: 'off' }]; },
    init, render, status,
    get rules() { return tr(`<p>Each admiral secretly places a Carrier (5), Battleship (4), Cruiser (3), Submarine (3) and Destroyer (2) on their 10×10 grid — across or down, not diagonally. Use <b>Random</b> for a quick setup.</p>
      <p>Take turns firing at a square in enemy waters. You'll hear <b>hit</b>, <b>miss</b>, or which ship you <b>sank</b>. The first to sink the whole enemy fleet wins. With the optional rule, a hit earns another shot.</p>`,
      `<p>Každý admirál tajně rozmístí na své mřížce 10×10 letadlovou loď (5), bitevní loď (4), křižník (3), ponorku (3) a torpédoborec (2) — vodorovně nebo svisle, ne šikmo. Pro rychlé rozmístění použijte <b>Náhodně</b>.</p>
      <p>Hráči se střídají ve střelbě na pole v nepřátelském moři. Dozvíte se, zda jde o <b>zásah</b>, zda jste se trefili <b>vedle</b>, nebo kterou loď jste <b>potopili</b>. Vyhrává ten, kdo první potopí celou nepřátelskou flotilu. S volitelným pravidlem smí střelec po zásahu střílet znovu.</p>`); },
    _test: { init, fire, randomFleet }
  };
})();

/* ===================== PRŠÍ ===================== */
GAMES.prsi = (() => {
  const { suit, rank } = DK;
  const SEVEN = 0, UNTER = 4, OBER = 5, ACE = 7, GREEN_UNTER = 1 * 8 + UNTER;
  const cardsCs = n => n === 1 ? '1 kartu' : n <= 4 ? `${n} karty` : `${n} karet`;
  const cardsEn = n => n === 1 ? '1 card' : `${n} cards`;
  const ordCs = n => `${n}.`;
  const ordEn = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');

  const active = s => [...Array(s.n).keys()].filter(p => !s.out.includes(p));
  const nextSeat = (s, p) => { for (let k = 1; k <= s.n; k++) { const q = (p + k) % s.n; if (!s.out.includes(q)) return q; } return p; };
  const top = s => s.pile[s.pile.length - 1];
  function canPlay(s, c) {
    if (s.seven) return rank(c) === SEVEN || (s.opts.green === 'on' && c === GREEN_UNTER);
    if (s.ace) return rank(c) === ACE;
    if (rank(c) === OBER) return true;
    return suit(c) === s.suit || rank(c) === rank(top(s));
  }
  function refill(s) {
    if (s.stock.length) return;
    const t = s.pile.pop();
    s.stock = DK.shuffle(s.pile); s.pile = [t];
  }
  function draw(s, p, k) {
    let got = 0;
    for (let i = 0; i < k; i++) { refill(s); if (!s.stock.length) break; s.hands[p].push(s.stock.pop()); got++; }
    return got;
  }
  const log = (s, e) => { s.log.unshift(e); s.log = s.log.slice(0, 5); };
  function finishCheck(s, p) {
    if (s.hands[p].length) return;
    s.out.push(p);
    log(s, { k: 'out', p, place: s.out.length });
    const left = active(s);
    if (s.opts.end === 'first' || left.length <= 1) {
      if (s.opts.end === 'first') {
        s.tally[p]++;
        s.result = { winners: [p], text: bi('out of cards first', 'bez karet jako první') };
      } else {
        const loser = left[0];
        s.tally[loser]++;
        s.result = { winners: s.out.slice(), loser, text: bi('was left holding cards', 'zůstává s kartami v ruce') };
      }
    }
  }
  function act(s0, p, a, card, chosen) {
    if (s0.result || s0.turn !== p) return null;
    const s = clone(s0), h = s.hands[p];
    if (a === 'play') {
      if (!h.includes(card) || !canPlay(s, card)) return null;
      h.splice(h.indexOf(card), 1);
      s.pile.push(card);
      const r = rank(card);
      if (s.seven && card === GREEN_UNTER && r !== SEVEN) { s.seven = 0; s.suit = suit(card); log(s, { k: 'cancel', p, c: card }); }
      else if (r === SEVEN) { s.seven++; s.suit = suit(card); log(s, { k: 'play', p, c: card }); }
      else if (r === ACE) { s.ace = true; s.suit = suit(card); log(s, { k: 'play', p, c: card }); }
      else if (r === OBER) {
        if (chosen == null || chosen < 0 || chosen > 3) return null;
        s.suit = chosen; log(s, { k: 'play', p, c: card, to: chosen });
      } else { s.suit = suit(card); log(s, { k: 'play', p, c: card }); }
      finishCheck(s, p);
      if (!s.result) s.turn = nextSeat(s, p);
      return s;
    }
    if (a === 'draw') {
      if (s.ace) return null;
      const k = s.seven ? 2 * s.seven : 1;
      const got = draw(s, p, k);
      log(s, { k: 'draw', p, n: got });
      s.seven = 0;
      s.turn = nextSeat(s, p);
      return s;
    }
    if (a === 'stand') {
      if (!s.ace) return null;
      s.ace = false; log(s, { k: 'stand', p });
      s.turn = nextSeat(s, p);
      return s;
    }
    return null;
  }
  function init(opts, n, prev) {
    const dealer = prev ? (prev.dealer + 1) % n : n - 1;
    const deck = DK.shuffle([...Array(32).keys()]);
    const per = +opts.cards || 4;
    const hands = [...Array(n)].map(() => []);
    for (let k = 0; k < per; k++) for (let i = 1; i <= n; i++) hands[(dealer + i) % n].push(deck.pop());
    const first = deck.pop();
    const s = { opts: { cards: String(per), end: opts.end || 'first', green: opts.green || 'off' }, n, hands, stock: deck, pile: [first],
      suit: suit(first), seven: rank(first) === SEVEN ? 1 : 0, ace: rank(first) === ACE, dealer, turn: (dealer + 1) % n, out: [], log: [],
      tally: prev && prev.tally && prev.tally.length === n ? prev.tally.slice() : Array(n).fill(0), round: prev ? (prev.round || 1) + 1 : 1, result: null };
    return s;
  }

  function evText(e, ctx) {
    const who = esc(ctx.name(e.p));
    if (e.k === 'play') return `${who}: ${esc(DK.name(e.c))}${e.to != null ? ` → ${DK.icon(e.to)} ${esc(DK.suitName(e.to))}` : ''}`;
    if (e.k === 'cancel') return tr(`${who}: ${esc(DK.name(e.c))} — sevens cancelled`, `${who}: ${esc(DK.name(e.c))} — sedmy jsou zrušené`);
    if (e.k === 'draw') return tr(`${who} draws ${cardsEn(e.n)}`, `${who} si lízá ${cardsCs(e.n)}`);
    if (e.k === 'stand') return tr(`${who} stands`, `${who} stojí`);
    if (e.k === 'out') return tr(`${who} is out — ${ordEn(e.place)} place`, `${who} je bez karet — ${ordCs(e.place)} místo`);
    return '';
  }
  function render(el, s, ctx) {
    const ui = ctx.ui;
    if (ui.rev !== ctx.rev) { ui.rev = ctx.rev; ui.pick = null; }
    if (ui.round !== s.round) { ui.round = s.round; ui.revealed = null; }
    let me = ctx.local ? ui.revealed : ctx.seat;
    const curtain = ctx.local && !s.result && ui.revealed !== s.turn;
    if (ctx.local && s.result) me = null;
    const myTurn = !s.result && me != null && s.turn === me && ctx.canAct(me) && !curtain;
    const t = top(s);
    const others = [...Array(s.n).keys()].filter(p => p !== me);
    const tallyLbl = s.opts.end === 'first' ? tr('wins', 'výhry') : tr('losses', 'prohry');
    const seat = p => {
      const outAt = s.out.indexOf(p);
      return `<div class="pseat ${p === s.turn && !s.result ? 'now' : ''}">${ctx.chip(p, '', p === s.turn && !s.result)}
        <div class="opphand">${s.result ? s.hands[p].map(c => DK.cardHTML(c, 'sm')).join('') : s.hands[p].map(() => DK.cardHTML(null, 'sm')).join('')}</div>
        <small>${outAt >= 0 ? tr(`out — ${ordEn(outAt + 1)}`, `bez karet — ${ordCs(outAt + 1)} místo`) : `${tr('cards', 'karet')}: ${s.hands[p].length}`} · ${tallyLbl}: ${s.tally[p]}</small></div>`;
    };
    let alert = '';
    if (!s.result) {
      if (s.seven) alert = tr(`Sevens in play: the next player draws ${2 * s.seven} unless they play a 7${s.opts.green === 'on' ? ' or the green Unter' : ''}.`, `Platí sedmy: další hráč si lízne ${cardsCs(2 * s.seven)}, pokud nezahraje sedmu${s.opts.green === 'on' ? ' nebo zeleného spodka' : ''}.`);
      else if (s.ace) alert = tr('Ace in play: the next player stands unless they play an ace.', 'Platí eso: další hráč stojí, pokud nezahraje eso.');
    }
    let hand = '', prompt = '';
    if (curtain) {
      hand = `<div class="curtain"><p>${tr('Pass the device to', 'Předejte zařízení — na řadě je')} <b>${esc(ctx.name(s.turn))}</b></p><button class="btn" data-a="reveal">${tr("I'm", 'Jsem')} ${esc(ctx.name(s.turn))} — ${tr('show my cards', 'ukázat moje karty')}</button></div>`;
    } else if (me != null) {
      const h = s.hands[me].slice().sort((a, b) => suit(a) - suit(b) || rank(a) - rank(b));
      if (myTurn) prompt = s.seven ? tr(`Play a seven or draw ${cardsEn(2 * s.seven)}.`, `Zahrajte sedmu, nebo si lízněte ${cardsCs(2 * s.seven)}.`)
        : s.ace ? tr('Play an ace or stand.', 'Zahrajte eso, nebo stůjte.')
        : tr('Play a card of the same suit or rank, an Ober on anything — or draw a card.', 'Zahrajte kartu stejné barvy nebo hodnoty, svrška na cokoli — nebo si lízněte.');
      else if (!s.result) prompt = `${tr('Waiting for', 'Na tahu je')} ${esc(ctx.name(s.turn))}<span class="dots"></span>`;
      hand = `<div class="myhand" style="--n:${h.length}">${h.map(c => DK.cardHTML(c, [myTurn && canPlay(s, c) ? 'ok' : myTurn ? 'no' : ''].join(' '), `data-c="${c}" role="button" tabindex="0"`)).join('')}</div>
        <div class="handbar"><p class="muted">${prompt}</p>
        <div class="row">${myTurn ? (s.ace ? `<button class="btn ghost" data-a="stand">${tr('Stand', 'Stát')}</button>`
          : `<button class="btn ghost" data-a="draw">${s.seven ? tr(`Draw ${cardsEn(2 * s.seven)}`, `Líznout si ${cardsCs(2 * s.seven)}`) : tr('Draw a card', 'Líznout si')}</button>`) : ''}</div></div>`;
    } else if (!s.result) hand = `<p class="muted">${tr('You are watching.', 'Jen se díváte.')}</p>`;
    const picker = ui.pick != null ? `<div class="suitpick"><p>${tr('Choose the new suit', 'Zvolte novou barvu')}</p><div class="row">${[0, 1, 2, 3].map(x => `<button class="btn ghost" data-suit="${x}">${DK.icon(x)} ${esc(DK.SuitName(x))}</button>`).join('')}</div><button class="link" data-suit="x">${tr('Cancel', 'Zrušit')}</button></div>` : '';
    el.innerHTML = `<div class="felt dkfelt">
      <div class="seats">${(me == null ? [...Array(s.n).keys()] : others).map(seat).join('')}</div>
      <div class="piles">
        <button class="pile ${myTurn && !s.ace ? 'live' : ''}" data-a="draw" ${myTurn && !s.ace ? '' : 'disabled'} aria-label="${tr('Stock', 'Balíček')}">${DK.cardHTML(null)}<span>${tr('left', 'zbývá')}: ${s.stock.length}</span></button>
        <div class="pile">${DK.cardHTML(t)}<span>${tr('Suit', 'Barva')}: ${DK.icon(s.suit)} ${esc(DK.suitName(s.suit))}</span></div>
        <div class="prompt">${alert ? `<p class="alert">${alert}</p>` : ''}<ul class="evlog">${s.log.map(e => `<li>${evText(e, ctx)}</li>`).join('')}</ul></div>
      </div>
      ${picker}
      <div class="mine">${me != null && !curtain ? `<p class="mylabel">${ctx.chip(me, '', myTurn)} <small>${tallyLbl}: ${s.tally[me]}</small></p>` : ''}${hand}</div>
      <p class="muted small">${tr('Round', 'Kolo')} ${s.round} · ${tr('dealer', 'rozdává')}: ${esc(ctx.name(s.dealer))}</p>
    </div>`;
    el.querySelector('.felt').onclick = e => {
      const r = e.target.closest('[data-a=reveal]');
      if (r) { ui.revealed = s.turn; ctx.rerender(); return; }
      const sp = e.target.closest('[data-suit]');
      if (sp) {
        const v = sp.dataset.suit; const c = ui.pick; ui.pick = null;
        if (v !== 'x') { const n = act(s, me, 'play', c, +v); if (n) { if (ctx.local) ui.revealed = null; ctx.commit(n); return; } }
        ctx.rerender(); return;
      }
      if (!myTurn) return;
      const cd = e.target.closest('[data-c]');
      if (cd) {
        const c = +cd.dataset.c;
        if (!canPlay(s, c)) return;
        if (rank(c) === OBER && !s.seven && !s.ace) { ui.pick = c; ctx.rerender(); return; }
        const n = act(s, me, 'play', c); if (n) { if (ctx.local) ui.revealed = null; ctx.commit(n); }
        return;
      }
      const a = e.target.closest('[data-a]');
      if (a && (a.dataset.a === 'draw' || a.dataset.a === 'stand')) { const n = act(s, me, a.dataset.a); if (n) { if (ctx.local) ui.revealed = null; ctx.commit(n); } }
    };
    el.querySelectorAll('.myhand [data-c]').forEach(c => c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); } });
  }
  function status(s, ctx) {
    return { turnSeat: s.turn, text: s.seven ? tr(`Sevens — ${ctx.name(s.turn)} must answer`, `Sedmy — odpovídá ${ctx.name(s.turn)}`) : s.ace ? tr(`Ace — ${ctx.name(s.turn)} must answer`, `Eso — odpovídá ${ctx.name(s.turn)}`) : `${tr('Turn:', 'Na tahu:')} ${ctx.name(s.turn)}` };
  }
  return {
    id: 'prsi', title: 'Prší', players: [2, 5], ownScores: true, draws: false, czech: true,
    get tag() { return tr('Czech cards · 2–5 players', 'Mariášky · 2–5 hráčů'); },
    get blurb() { return tr('The Czech classic: match suit or rank, sevens make you draw, aces stop you, the Ober changes suit.', 'Česká klasika: přiznej barvu nebo hodnotu, sedma líže, eso stojí, svršek mění barvu.'); },
    get options() { return [
      { key: 'cards', label: tr('Cards in hand', 'Karet do ruky'), choices: [['4', '4'], ['5', '5']], def: '4' },
      { key: 'end', label: tr('End of round', 'Konec kola'), choices: [['first', tr('First out wins', 'Kdo první nemá karty, vyhrává')], ['last', tr('Play on — last player loses', 'Hraje se dál — poslední prohrává')]], def: 'first' },
      { key: 'green', label: tr('Green Unter', 'Zelený spodek'), choices: [['off', tr('Ordinary card', 'Obyčejná karta')], ['on', tr('Cancels sevens', 'Ruší sedmy')]], def: 'off' }]; },
    init, render, status,
    head: (s, ctx) => s.result && s.result.loser != null ? tr(`${ctx.name(s.result.loser)} loses`, `Prohrává ${ctx.name(s.result.loser)}`) : null,
    get rules() { return tr(`<p>Played with the 32-card Czech deck (Hearts, Leaves, Acorns, Bells; 7 to Ace). Everyone gets 4 cards (or 5); the next card is turned up. On your turn play one card matching the top card's <b>suit or rank</b>, or draw one card — a drawn card can't be played until your next turn.</p>
      <p><b>Seven:</b> the next player must play a seven or draw 2 cards; sevens stack (4, 6, 8…). <b>Ace:</b> the next player must play an ace or stand (miss the turn). <b>Ober:</b> can go on any card (except an active seven or ace) and you choose the new suit. With the optional rule, the <b>green Unter</b> cancels the sevens.</p>
      <p>The turned-up card counts too: a seven or ace starts in effect. When the stock runs out, the played cards are reshuffled. Choose whether the round ends when the first player runs out of cards, or play on until only one player is left holding cards.</p>`,
      `<p>Hraje se s 32 mariášovými kartami (srdce, listy, žaludy, kule; od sedmy po eso). Každý dostane 4 karty (nebo 5), další karta se otočí lícem nahoru. Na tahu zahrajete jednu kartu stejné <b>barvy nebo hodnoty</b>, jako je vrchní karta, nebo si líznete jednu kartu — líznutou kartu můžete zahrát až v dalším tahu.</p>
      <p><b>Sedma:</b> další hráč musí zahrát sedmu, nebo si líznout 2 karty; sedmy se sčítají (4, 6, 8…). <b>Eso:</b> další hráč musí zahrát eso, nebo stojí (vynechá tah). <b>Svršek:</b> lze ho zahrát na jakoukoli kartu (kromě platné sedmy nebo esa) a zvolíte novou barvu. S volitelným pravidlem <b>zelený spodek</b> sedmy ruší.</p>
      <p>Platí i otočená karta: sedma nebo eso na začátku rovnou působí. Když dojde balíček, zahrané karty se zamíchají a líže se z nich. Můžete si zvolit, zda kolo skončí, jakmile se první hráč zbaví karet, nebo se hraje dál, dokud s kartami nezůstane poslední hráč.</p>`); },
    _test: { init, act, canPlay }
  };
})();

/* ===================== MARIÁŠ (volený, 3 hráči) ===================== */
GAMES.marias = (() => {
  const M_EN = `<p><b>Volený mariáš</b> for three players with the 32-card Czech deck. The player left of the dealer is <b>forehand</b>: they see their first 7 cards and pick trumps (or take a random card “from the people”), then get the rest — 12 cards; the others have 10.</p>
  <p>Forehand discards 2 cards to the <b>talon</b> and announces: <b>Game</b> (with trumps), optionally adding <b>Seven</b> (win the last trick with the trump seven) and/or <b>Hundred</b> (reach 100 points using the trump marriage), or <b>Betl</b> (take no tricks) or <b>Durch</b> (take every trick), both without trumps. In a trump game, aces and tens can't go to the talon. The other two answer <b>Good</b>, or <b>Bad</b> — then that player takes the talon, discards 2 and must play a higher game (Betl, then Durch).</p>
  <p>Then the defenders may <b>flek</b> (double), the declarer can answer <b>Re</b>, then Tutti and Boty — each doubles the stakes.</p>
  <p><b>Play:</b> you must follow suit and must try to win the trick by playing higher; if you can't follow suit you must trump (and overtrump if possible). In trump games the order is A 10 K Q J 9 8 7 (Ober = Q, Unter = J); in betl and durch A K Q J 10 9 8 7. Forehand leads in a trump game; in betl and durch the declarer leads.</p>
  <p><b>Points:</b> each ace and ten 10, the last trick 10 (90 in all). Playing an Ober while holding its King scores a <b>marriage</b>: 20, or 40 in trumps. The declarer wins the Game with more points than both defenders together.</p>
  <p><b>Payments</b> (each defender ↔ declarer): Game 1, Seven 2, Hundred 4 (doubling for every 10 above 100; a failed Hundred costs 4 at 90, 8 at 80…), silent hundred 2, silent seven 1, killed silent seven 1, Betl 5, Durch 10. Everything in a trump game is doubled when hearts are trumps, and each flek doubles again.</p>`;
  const M_CS = `<p><b>Volený mariáš</b> pro tři hráče s 32 mariášovými kartami. Hráč vlevo od rozdávajícího je <b>forhont</b>: vidí svých prvních 7 karet a zvolí trumf (nebo si ho vybere naslepo „z lidu“), pak dostane zbytek — celkem 12 karet; ostatní mají po 10.</p>
  <p>Forhont odhodí 2 karty do <b>talonu</b> a hlásí: <b>hru</b> (s trumfy), případně navíc <b>sedmu</b> (poslední štych vyhraje trumfovou sedmou) a/nebo <b>kilo</b> (100 bodů s trumfovou hláškou), nebo <b>betl</b> (neuhrát žádný štych) či <b>durch</b> (uhrát všechny štychy), obojí bez trumfů. Při hře s trumfy nesmí do talonu esa ani desítky. Ostatní dva odpovídají <b>Dobrý</b>, nebo <b>Špatný</b> — pak si tento hráč vezme talon, odhodí 2 karty a musí hrát vyšší hru (betl, potom durch).</p>
  <p>Potom smí obrana dát <b>flek</b> (zdvojnásobit), aktér může odpovědět <b>re</b>, dál následuje tutti a boty — každé hlášení sázku zdvojnásobí.</p>
  <p><b>Hra:</b> musíte přiznat barvu a pokud možno přebít; když barvu nemáte, musíte trumfovat (a pokud to jde, přetrumfnout). Ve hře s trumfy platí pořadí E 10 K Q J 9 8 7 (svršek = Q, spodek = J), v betlu a durchu E K Q J 10 9 8 7. Ve hře s trumfy vynáší forhont, v betlu a durchu vynáší aktér.</p>
  <p><b>Body:</b> každé eso a desítka 10, poslední štych 10 (dohromady 90). Kdo vynese svrška a drží k němu krále, získá <b>hlášku</b>: 20, v trumfech 40. Aktér vyhrává hru, má-li víc bodů než oba obránci dohromady.</p>
  <p><b>Placení</b> (každý obránce ↔ aktér): hra 1, sedma 2, kilo 4 (za každých 10 bodů nad 100 dvojnásob; prohrané kilo stojí 4 při 90 bodech, 8 při 80…), tiché sto 2, tichá sedma 1, zabitá tichá sedma 1, betl 5, durch 10. Při trumfech v srdcích se ve hře s trumfy platí všechno dvojnásob a každý flek sázku znovu zdvojnásobí.</p>`;
  const { suit, rank } = DK;
  const SEVEN = 0, TEN = 3, OBER = 5, KING = 6, ACE = 7;
  // strength in suit games: A 10 K O U 9 8 7 ; in betl/durch: A K O U 10 9 8 7
  const STR_SUIT = [0, 1, 2, 6, 3, 4, 5, 7];
  const strength = (c, type) => type === 'hra' ? STR_SUIT[rank(c)] : rank(c);
  const sharp = c => rank(c) === ACE || rank(c) === TEN;
  const FLEK_NAMES = ['', 'Flek', 'Re', 'Tutti', 'Boty'];
  const MAX_FLEK = 4;
  const ORDER = { hra: 0, betl: 1, durch: 2 };
  const nxt = (p, k = 1) => (p + k) % 3;

  function winnerOf(trick, type, trump) {
    let best = trick[0];
    for (const t of trick.slice(1)) {
      const bt = type === 'hra' && suit(best.c) === trump, tt = type === 'hra' && suit(t.c) === trump;
      if (tt && !bt) best = t;
      else if (suit(t.c) === suit(best.c) && strength(t.c, type) > strength(best.c, type)) best = t;
    }
    return best;
  }
  function legal(hand, trick, type, trump) {
    if (!trick.length) return hand.slice();
    const led = suit(trick[0].c), best = winnerOf(trick, type, trump).c;
    const follow = hand.filter(c => suit(c) === led);
    if (follow.length) {
      const trumped = type === 'hra' && led !== trump && suit(best) === trump;
      if (trumped) return follow;
      const higher = follow.filter(c => strength(c, type) > strength(best, type));
      return higher.length ? higher : follow;
    }
    if (type === 'hra') {
      const trumps = hand.filter(c => suit(c) === trump);
      if (trumps.length) {
        if (suit(best) === trump) { const hi = trumps.filter(c => strength(c, type) > strength(best, type)); return hi.length ? hi : trumps; }
        return trumps;
      }
    }
    return hand.slice();
  }
  const sortHand = (h, type, trump) => h.slice().sort((a, b) => {
    const sa = suit(a) === trump ? -1 : suit(a), sb = suit(b) === trump ? -1 : suit(b);
    return sa - sb || strength(b, type || 'hra') - strength(a, type || 'hra');
  });

  function deal(s) {
    const deck = DK.shuffle([...Array(32).keys()]);
    s.forhont = nxt(s.dealer);
    s.hands = [[], [], []];
    s.hands[s.forhont] = deck.splice(0, 12);
    s.hidden = s.hands[s.forhont].slice(7);
    s.hands[nxt(s.forhont)] = deck.splice(0, 10);
    s.hands[nxt(s.forhont, 2)] = deck.splice(0, 10);
    Object.assign(s, { talon: [], trump: null, trumpCard: null, phase: 'trump', actor: s.forhont, contract: null, bidAsk: [], flek: 0, flekSide: 'def', flekAsk: [],
      trick: [], leader: null, turn: s.forhont, won: [0, 0, 0], pts: [0, 0, 0], mar: [], lastTrick: null, prevTrick: null, outcome: null, fromPeople: false });
    return s;
  }
  function init(opts, n, prev) {
    const s = { opts: { deals: opts.deals || '12' }, n: 3, dealNo: 1, dealer: prev ? nxt(prev.firstDealer) : Math.floor(Math.random() * 3), scores: [0, 0, 0], result: null };
    s.firstDealer = s.dealer;
    return deal(s);
  }
  const needSeat = s => s.phase === 'trump' || s.phase === 'declare' ? s.actor : s.phase === 'bid' ? s.bidAsk[0] : s.phase === 'flek' ? s.flekAsk[0] : s.phase === 'play' ? s.turn : null;
  const canSedma = (h, trump) => h.includes(trump * 8 + SEVEN);
  const canKilo = (h, trump) => h.includes(trump * 8 + KING) && h.includes(trump * 8 + OBER);
  function checkDeclare(s, p, d) {
    const h = s.hands[p];
    if (!d || !ORDER.hasOwnProperty(d.type) || !Array.isArray(d.talon) || d.talon.length !== 2 || d.talon[0] === d.talon[1]) return false;
    if (!d.talon.every(c => h.includes(c))) return false;
    if (s.contract && ORDER[d.type] <= ORDER[s.contract.type]) return false;
    if (d.type === 'hra') {
      if (p !== s.forhont || s.contract) return false;
      if (d.talon.some(c => sharp(c) || c === s.trumpCard)) return false;
      const rest = h.filter(c => !d.talon.includes(c));
      if (d.sedma && !canSedma(rest, s.trump)) return false;
      if (d.kilo && !canKilo(rest, s.trump)) return false;
    }
    return true;
  }
  function startPlay(s) {
    s.phase = 'play';
    s.leader = s.contract.type === 'hra' ? s.forhont : s.actor;
    s.turn = s.leader; s.trick = [];
  }
  function act(s0, p, a, arg) {
    const s = clone(s0);
    if (s.phase === 'end') {
      if (a !== 'next' || s.result) return null;
      s.dealNo++; s.dealer = nxt(s.dealer);
      return deal(s);
    }
    if (needSeat(s) !== p) return null;
    if (s.phase === 'trump') {
      let c;
      if (a === 'trump') { c = arg; if (!s.hands[p].includes(c) || s.hidden.includes(c)) return null; }
      else if (a === 'people') { c = s.hidden[Math.floor(Math.random() * s.hidden.length)]; s.fromPeople = true; }
      else return null;
      s.trumpCard = c; s.trump = suit(c); s.hidden = []; s.phase = 'declare';
      return s;
    }
    if (s.phase === 'declare') {
      if (a !== 'declare' || !checkDeclare(s, p, arg)) return null;
      s.hands[p] = s.hands[p].filter(c => !arg.talon.includes(c));
      s.talon = arg.talon.slice();
      const first = !s.contract;
      s.contract = { type: arg.type, sedma: arg.type === 'hra' && !!arg.sedma, kilo: arg.type === 'hra' && !!arg.kilo };
      if (arg.type !== 'hra') { s.trump = null; }
      s.actor = p;
      s.bidAsk = s.contract.type === 'durch' ? [] : [nxt(p), nxt(p, 2)];
      s.phase = s.bidAsk.length ? 'bid' : 'flek';
      if (s.phase === 'flek') { s.flekSide = 'def'; s.flekAsk = [nxt(p), nxt(p, 2)]; }
      return s;
    }
    if (s.phase === 'bid') {
      if (a === 'good') {
        s.bidAsk.shift();
        if (!s.bidAsk.length) { s.phase = 'flek'; s.flekSide = 'def'; s.flekAsk = [nxt(s.actor), nxt(s.actor, 2)]; }
        return s;
      }
      if (a === 'bad') {
        if (s.contract.type === 'durch') return null;
        s.hands[p] = s.hands[p].concat(s.talon); s.talon = [];
        s.actor = p; s.phase = 'declare'; s.bidAsk = [];
        return s;
      }
      return null;
    }
    if (s.phase === 'flek') {
      if (a === 'good') {
        s.flekAsk.shift();
        if (!s.flekAsk.length) startPlay(s);
        return s;
      }
      if (a === 'flek') {
        if (s.flek >= MAX_FLEK) return null;
        s.flek++;
        if (s.flek >= MAX_FLEK) { startPlay(s); return s; }
        if (s.flekSide === 'def') { s.flekSide = 'act'; s.flekAsk = [s.actor]; }
        else { s.flekSide = 'def'; s.flekAsk = [nxt(s.actor), nxt(s.actor, 2)]; }
        return s;
      }
      return null;
    }
    if (s.phase === 'play') {
      if (a !== 'play') return null;
      const c = arg, h = s.hands[p], type = s.contract.type;
      if (!h.includes(c) || !legal(h, s.trick, type, s.trump).includes(c)) return null;
      if (type === 'hra' && rank(c) === OBER && h.includes(suit(c) * 8 + KING)) s.mar.push({ p, s: suit(c), v: suit(c) === s.trump ? 40 : 20 });
      h.splice(h.indexOf(c), 1);
      s.trick.push({ p, c });
      if (s.trick.length < 3) { s.turn = nxt(p); return s; }
      const w = winnerOf(s.trick, type, s.trump);
      const last = s.hands.every(x => !x.length);
      s.won[w.p]++;
      s.pts[w.p] += s.trick.filter(t => sharp(t.c)).length * 10 + (last ? 10 : 0);
      s.prevTrick = { cards: s.trick, w: w.p };
      if (last) s.lastTrick = { cards: s.trick, w: w.p, wc: w.c };
      s.trick = []; s.leader = w.p; s.turn = w.p;
      const early = (type === 'betl' && w.p === s.actor) || (type === 'durch' && w.p !== s.actor);
      if (last || early) finish(s);
      return s;
    }
    return null;
  }
  function finish(s) {
    const A = s.actor, D = [nxt(A), nxt(A, 2)], type = s.contract.type, items = [];
    const mult = 2 ** s.flek, hearts = type === 'hra' && s.trump === 0 ? 2 : 1;
    if (type === 'hra') {
      const ptsA = s.pts[A], ptsD = s.pts[D[0]] + s.pts[D[1]];
      const marA = s.mar.filter(m => m.p === A).reduce((x, m) => x + m.v, 0), marD = s.mar.filter(m => m.p !== A).reduce((x, m) => x + m.v, 0);
      const info = { ptsA, ptsD, marA, marD };
      if (s.contract.kilo) {
        const K = ptsA + (s.mar.some(m => m.p === A && m.s === s.trump) ? 40 : 0);
        const win = K >= 100;
        items.push({ k: 'kilo', win, amt: (win ? 4 * 2 ** ((K - 100) / 10) : 4 * 2 ** ((90 - K) / 10)) * mult * hearts, val: K });
      } else {
        const totA = ptsA + marA, totD = ptsD + marD;
        if (totA >= 100) items.push({ k: 'sto', win: true, amt: 2 * 2 ** ((totA - 100) / 10) * mult * hearts, val: totA });
        else if (totD >= 100) items.push({ k: 'stoD', win: false, amt: 2 * 2 ** ((totD - 100) / 10) * mult * hearts, val: totD });
        else items.push({ k: 'hra', win: totA > totD, amt: mult * hearts, a: totA, d: totD });
      }
      const L = s.lastTrick, t7 = s.trump * 8 + SEVEN;
      const played7 = L ? L.cards.find(t => t.c === t7) : null;
      if (s.contract.sedma) items.push({ k: 'sedma', win: !!(played7 && played7.p === A && L.w === A), amt: 2 * mult * hearts });
      else if (played7) {
        const side = played7.p === A;
        if (L.wc === t7) items.push({ k: 'tsedma', win: side, amt: hearts });
        else items.push({ k: 'zsedma', win: !side, amt: hearts });
      }
      s.outcome = { items, info };
    } else {
      const win = type === 'betl' ? s.won[A] === 0 : s.won[A] === 10;
      items.push({ k: type, win, amt: (type === 'betl' ? 5 : 10) * mult });
      s.outcome = { items, info: null };
    }
    const net = items.reduce((x, it) => x + (it.win ? it.amt : -it.amt), 0);
    s.outcome.net = net;
    s.scores[A] += 2 * net; D.forEach(d => s.scores[d] -= net);
    s.phase = 'end';
    const deals = +s.opts.deals;
    if (deals && s.dealNo >= deals) {
      const hi = Math.max(...s.scores);
      s.result = { winners: [0, 1, 2].filter(p => s.scores[p] === hi), text: bi(`${hi > 0 ? '+' : ''}${hi} after ${deals} deals`, `${hi > 0 ? '+' : ''}${hi} po ${deals} rozdáních`) };
    }
  }

  /* ---------- text ---------- */
  const typeName = t => ({ hra: tr('Game', 'Hra'), betl: 'Betl', durch: 'Durch' })[t];
  function contractText(s, showTrump) {
    if (!s.contract) return '';
    const c = s.contract;
    let t = typeName(c.type);
    if (c.type === 'hra') {
      if (c.kilo) t = tr('Hundred', 'Kilo');
      if (c.sedma) t += tr(' + Seven', ' + sedma');
      t += showTrump ? ` — ${tr('trumps', 'trumfy')}: ${DK.icon(s.trump)} ${esc(DK.suitName(s.trump))}` : ` — ${tr('trumps hidden', 'trumf zatím skrytý')}`;
    }
    if (s.flek) t += ` · ${FLEK_NAMES[s.flek]}`;
    return t;
  }
  const itemName = it => ({
    hra: tr('Game', 'Hra'), kilo: tr('Hundred (kilo)', 'Kilo'), sto: tr('Silent hundred', 'Tiché sto'), stoD: tr('Silent hundred against', 'Tiché sto proti'),
    sedma: tr('Seven', 'Sedma'), tsedma: tr('Silent seven', 'Tichá sedma'), zsedma: tr('Killed silent seven', 'Zabitá tichá sedma'), betl: 'Betl', durch: 'Durch' })[it.k];
  const unitsCs = n => n === 1 ? 'bod' : n >= 2 && n <= 4 ? 'body' : 'bodů';

  function render(el, s, ctx) {
    const ui = ctx.ui;
    if (ui.rev !== ctx.rev) { ui.rev = ctx.rev; ui.sel = []; }
    if (ui.deal !== s.dealNo) { ui.deal = s.dealNo; ui.revealed = null; ui.decl = null; }
    const need = needSeat(s);
    let me = ctx.local ? ui.revealed : ctx.seat;
    const curtain = ctx.local && s.phase !== 'end' && ui.revealed !== need;
    if (ctx.local && s.phase === 'end') me = null;
    const mine = me != null && !curtain && need === me && ctx.canAct(me);
    const showTrump = s.contract && s.contract.type === 'hra' && (s.phase === 'flek' || s.phase === 'play' || s.phase === 'end' || me === s.forhont);
    const type = s.contract ? s.contract.type : 'hra';
    const role = p => s.contract ? (p === s.actor ? tr('declarer', 'aktér') : tr('defender', 'obrana')) : (p === s.forhont ? tr('forehand', 'forhont') : '');
    const seatBox = p => `<div class="pseat ${need === p ? 'now' : ''}">${ctx.chip(p, role(p), need === p && s.phase !== 'end')}
      <div class="opphand">${s.hands[p].map(() => DK.cardHTML(null, 'xs')).join('')}</div>
      <small>${tr('tricks', 'štychy')}: ${s.won[p]} · ${tr('score', 'skóre')}: ${s.scores[p] > 0 ? '+' : ''}${s.scores[p]}</small></div>`;
    const order = me != null ? [nxt(me), nxt(me, 2)] : [0, 1, 2];
    // trick on the table
    const slot = p => { const t = s.trick.find(x => x.p === p); return `<div class="tslot ${p === me ? 'me' : ''}">${t ? DK.cardHTML(t.c) : '<div class="card empty"></div>'}<small>${esc(ctx.name(p))}</small></div>`; };
    const marText = s.mar.length ? `<p class="small">${tr('Marriages', 'Hlášky')}: ${s.mar.map(m => `${esc(ctx.name(m.p))} ${DK.icon(m.s)} ${m.v}`).join(' · ')}</p>` : '';
    let panel = '';
    const H = me != null ? s.hands[me] : [];
    if (curtain) {
      panel = `<div class="curtain"><p>${tr('Pass the device to', 'Předejte zařízení — na řadě je')} <b>${esc(ctx.name(need))}</b></p><button class="btn" data-a="reveal">${tr("I'm", 'Jsem')} ${esc(ctx.name(need))} — ${tr('show my cards', 'ukázat moje karty')}</button></div>`;
    } else if (s.phase === 'trump') {
      panel = mine ? `<p>${tr('<b>You are forehand.</b> You see your first 7 cards. Click a card to make its suit trumps — or choose a card at random from the other five.', '<b>Jste forhont.</b> Vidíte prvních 7 karet. Kliknutím na kartu zvolíte její barvu jako trumfovou — nebo vyberte trumf naslepo ze zbylých pěti karet.')}</p>
        <div class="row"><button class="btn ghost" data-a="people">${tr('Trumps at random (“from the people”)', 'Trumf z lidu')}</button></div>`
        : `<p class="muted">${tr('Forehand is choosing trumps:', 'Forhont volí trumf:')} ${esc(ctx.name(s.forhont))}<span class="dots"></span></p>`;
    } else if (s.phase === 'declare') {
      if (mine) {
        const d = ui.decl || (ui.decl = { type: s.contract ? (s.contract.type === 'hra' ? 'betl' : 'durch') : 'hra', sedma: false, kilo: false });
        const opts = ['hra', 'betl', 'durch'].filter(t => !s.contract ? (t !== 'hra' || me === s.forhont) : ORDER[t] > ORDER[s.contract.type]);
        if (!opts.includes(d.type)) d.type = opts[0];
        const rest = H.filter(c => !ui.sel.includes(c));
        const okSedma = d.type === 'hra' && canSedma(rest, s.trump), okKilo = d.type === 'hra' && canKilo(rest, s.trump);
        if (!okSedma) d.sedma = false; if (!okKilo) d.kilo = false;
        const valid = checkDeclare(s, me, { type: d.type, sedma: d.sedma, kilo: d.kilo, talon: ui.sel });
        panel = `<p>${s.contract ? tr(`You took the talon. Discard 2 cards and announce a higher game than ${typeName(s.contract.type)}.`, `Vzali jste talon. Odhoďte 2 karty a hlaste vyšší hru než ${typeName(s.contract.type).toLowerCase()}.`)
            : tr(`Trumps: ${DK.icon(s.trump)} ${esc(DK.suitName(s.trump))}. Choose your game and pick 2 cards for the talon${d.type === 'hra' ? ' (not aces, tens or the trump card)' : ''}.`, `Trumfy: ${DK.icon(s.trump)} ${esc(DK.suitName(s.trump))}. Zvolte hru a vyberte 2 karty do talonu${d.type === 'hra' ? ' (ne esa, desítky ani trumfovou kartu)' : ''}.`)}</p>
          <div class="seg">${opts.map(t => `<label><input type="radio" name="mtype" value="${t}" ${d.type === t ? 'checked' : ''}><span>${typeName(t)}</span></label>`).join('')}
          ${d.type === 'hra' ? `<label><input type="checkbox" name="msedma" ${d.sedma ? 'checked' : ''} ${okSedma ? '' : 'disabled'}><span>+ ${tr('Seven', 'sedma')}</span></label>
            <label><input type="checkbox" name="mkilo" ${d.kilo ? 'checked' : ''} ${okKilo ? '' : 'disabled'}><span>${tr('Hundred (kilo)', 'Kilo')}</span></label>` : ''}</div>
          <div class="row"><span class="muted small">${tr('Talon', 'Talon')}: ${ui.sel.map(c => esc(DK.name(c))).join(', ') || '—'}</span>
          <button class="btn hot" data-a="declare" ${valid ? '' : 'disabled'}>${tr('Announce', 'Hlásit')}</button></div>`;
      } else panel = `<p class="muted">${tr('Declarer is choosing the game:', 'Hru volí')} ${esc(ctx.name(s.actor))}<span class="dots"></span></p>`;
    } else if (s.phase === 'bid') {
      const higher = s.contract.type !== 'durch';
      panel = mine ? `<p>${esc(ctx.name(s.actor))} ${tr('announced', 'hlásí')}: <b>${contractText(s, false)}</b></p>
        <div class="row"><button class="btn" data-a="good">${tr('Good', 'Dobrý')}</button>${higher ? `<button class="btn ghost" data-a="bad">${tr('Bad — I’ll play a higher game', 'Špatný — hraju vyšší hru')}</button>` : ''}</div>`
        : `<p class="muted">${esc(ctx.name(s.actor))} ${tr('announced', 'hlásí')}: <b>${contractText(s, showTrump)}</b>. ${tr('Answering:', 'Odpovídá')} ${esc(ctx.name(need))}<span class="dots"></span></p>`;
    } else if (s.phase === 'flek') {
      const word = FLEK_NAMES[s.flek + 1];
      panel = mine ? `<p><b>${contractText(s, true)}</b></p><p>${s.flekSide === 'def' ? tr('Defenders: accept, or double the stakes?', 'Obrana: platí, nebo zdvojnásobíte sázku?') : tr('Declarer: accept, or double again?', 'Aktér: platí, nebo znovu zdvojnásobíte?')}</p>
        <div class="row"><button class="btn" data-a="good">${tr('Good', 'Dobrý')}</button><button class="btn hot" data-a="flek">${word}!</button></div>`
        : `<p class="muted"><b>${contractText(s, showTrump)}</b> · ${tr('Deciding on flek:', 'O fleku rozhoduje')} ${esc(ctx.name(need))}<span class="dots"></span></p>`;
    } else if (s.phase === 'play') {
      panel = `<p class="small"><b>${contractText(s, true)}</b>${s.trumpCard != null && type === 'hra' ? ` · ${tr('trump card', 'trumfová karta')}: ${esc(DK.name(s.trumpCard))}` : ''}</p>${marText}
        <p class="muted small">${mine ? tr('Your turn — playable cards are lifted.', 'Jste na tahu — karty, které smíte zahrát, jsou zvednuté.') : `${tr('Turn:', 'Na tahu:')} ${esc(ctx.name(s.turn))}`}</p>`;
    } else if (s.phase === 'end') {
      const o = s.outcome, A = s.actor;
      const amtTxt = it => { const v = it.win ? it.amt : -it.amt; return `${v > 0 ? '+' : ''}${v}`; };
      panel = `<div class="mend"><h3>${o.net > 0 ? tr(`${ctx.name(A)} wins the game`, `${ctx.name(A)} hru vyhrává`) : o.net < 0 ? tr(`The defenders beat ${ctx.name(A)}`, 'Hru vyhrává obrana') : tr('Even result', 'Nerozhodný výsledek')}</h3>
        <p><b>${contractText(s, true)}</b></p>
        ${o.info ? `<p class="small">${tr('Card points', 'Body ze štychů')}: ${esc(ctx.name(A))} ${o.info.ptsA}${o.info.marA ? ` + ${o.info.marA}` : ''} · ${tr('defenders', 'obrana')} ${o.info.ptsD}${o.info.marD ? ` + ${o.info.marD}` : ''}</p>` : ''}
        ${marText}
        <table class="mtab">${o.items.map(it => `<tr><td>${itemName(it)}${it.val != null ? ` (${it.val})` : ''}</td><td>${it.win ? tr('declarer', 'aktér') : tr('defenders', 'obrana')}</td><td>${amtTxt(it)}</td></tr>`).join('')}
          <tr><td colspan="2"><b>${tr('Each defender pays the declarer', 'Každý obránce platí aktérovi')}</b></td><td><b>${o.net > 0 ? '+' : ''}${o.net}</b></td></tr></table>
        <p class="muted small">${tr('Units are doubled for each flek and when hearts are trumps.', 'Za každý flek a při trumfech v srdcích se platí dvojnásob.')}</p>
        ${!s.result && (ctx.seat != null || ctx.local) ? `<button class="btn" data-a="next">${tr('Deal again', 'Rozdat znovu')}</button>` : ''}</div>`;
    }
    // my hand
    let handHTML = '';
    if (me != null && !curtain) {
      let shown = H;
      if (s.phase === 'trump' && me === s.forhont) shown = H.filter(c => !s.hidden.includes(c));
      const sorted = sortHand(shown, s.contract ? type : 'hra', s.trump);
      const playable = new Set(s.phase === 'play' && mine ? legal(H, s.trick, type, s.trump) : []);
      handHTML = `<div class="myhand" style="--n:${sorted.length + (s.phase === 'trump' && me === s.forhont ? s.hidden.length : 0)}">${sorted.map(c => DK.cardHTML(c, [ui.sel.includes(c) ? 'up' : '', playable.has(c) ? 'ok' : (s.phase === 'play' && mine ? 'no' : ''), c === s.trumpCard && s.phase !== 'play' && s.phase !== 'end' ? 'trumpc' : ''].join(' '), `data-c="${c}" role="button" tabindex="0"`)).join('')}
        ${s.phase === 'trump' && me === s.forhont ? s.hidden.map(() => DK.cardHTML(null)).join('') : ''}</div>`;
    } else if (me == null && s.phase !== 'end') handHTML = `<p class="muted">${tr('You are watching.', 'Jen se díváte.')}</p>`;
    const endHands = s.phase === 'end' && s.prevTrick ? `<div class="small muted">${tr('Last trick taken by', 'Poslední štych bere')} ${esc(ctx.name(s.prevTrick.w))}: ${s.prevTrick.cards.map(t => esc(DK.name(t.c))).join(', ')}</div>` : '';
    el.innerHTML = `<div class="felt dkfelt mfelt">
      <div class="seats">${order.map(seatBox).join('')}</div>
      <div class="mtable">
        ${s.phase === 'play' || (s.phase === 'end' && s.trick.length) ? `<div class="trick">${[...order, me].filter(p => p != null).map(slot).join('')}</div>` : ''}
        ${s.phase === 'play' && s.prevTrick ? `<div class="prevtrick small muted">${tr('Previous trick', 'Předchozí štych')}: ${s.prevTrick.cards.map(t => esc(DK.name(t.c))).join(', ')} → ${esc(ctx.name(s.prevTrick.w))}</div>` : ''}
        <div class="mpanel">${panel}${endHands}</div>
      </div>
      <div class="mine">${me != null && !curtain ? `<p class="mylabel">${ctx.chip(me, role(me), mine)} <small>${tr('tricks', 'štychy')}: ${s.won[me]} · ${tr('score', 'skóre')}: ${s.scores[me] > 0 ? '+' : ''}${s.scores[me]}</small></p>` : ''}${handHTML}</div>
      <p class="muted small">${tr('Deal', 'Rozdání')} ${s.dealNo}${+s.opts.deals ? ` / ${s.opts.deals}` : ''} · ${tr('dealer', 'rozdává')}: ${esc(ctx.name(s.dealer))} · ${tr('forehand', 'forhont')}: ${esc(ctx.name(s.forhont))}</p>
    </div>`;
    const root = el.querySelector('.felt');
    root.onchange = e => {
      const d = ui.decl; if (!d) return;
      if (e.target.name === 'mtype') d.type = e.target.value;
      if (e.target.name === 'msedma') d.sedma = e.target.checked;
      if (e.target.name === 'mkilo') d.kilo = e.target.checked;
      ctx.rerender();
    };
    root.onclick = e => {
      if (e.target.closest('input,label')) return;
      const a = e.target.closest('[data-a]');
      const send = (k, arg) => { const n = act(s, me == null ? (ctx.seat ?? 0) : me, k, arg); if (n) { ui.sel = []; if (ctx.local && needSeat(n) !== me) ui.revealed = null; ctx.commit(n); } };
      if (a) {
        const k = a.dataset.a;
        if (k === 'reveal') { ui.revealed = need; ctx.rerender(); return; }
        if (k === 'next') { const n = act(s, 0, 'next'); if (n) ctx.commit(n); return; }
        if (!mine) return;
        if (k === 'declare') { const d = ui.decl; send('declare', { type: d.type, sedma: d.sedma, kilo: d.kilo, talon: ui.sel.slice() }); ui.decl = null; return; }
        send(k); return;
      }
      const cd = e.target.closest('[data-c]'); if (!cd || !mine) return;
      const c = +cd.dataset.c;
      if (s.phase === 'trump') { send('trump', c); return; }
      if (s.phase === 'declare') { ui.sel = ui.sel.includes(c) ? ui.sel.filter(x => x !== c) : ui.sel.concat(c).slice(-2); ctx.rerender(); return; }
      if (s.phase === 'play') send('play', c);
    };
    el.querySelectorAll('.myhand [data-c]').forEach(c => c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); } });
  }
  function status(s, ctx) {
    const need = needSeat(s);
    const t = { trump: tr('Choosing trumps', 'Volba trumfů'), declare: tr('Announcing the game', 'Hlášení hry'), bid: tr('Good or bad?', 'Dobrý, nebo špatný?'), flek: 'Flek?', play: tr('Playing tricks', 'Hraje se'), end: tr('Deal finished', 'Rozdání skončilo') }[s.phase];
    return { turnSeat: need == null ? -1 : need, text: t };
  }
  return {
    id: 'marias', title: 'Mariáš', players: [3, 3], ownScores: true, draws: false, czech: true,
    get tag() { return tr('Czech cards · 3 players', 'Mariášky · 3 hráči'); },
    get blurb() { return tr('Volený mariáš: choose trumps, play game, seven, hundred, betl or durch — and flek!', 'Volený mariáš: volba trumfů, hra, sedma, kilo, betl i durch — a samozřejmě flek!'); },
    get options() { return [{ key: 'deals', label: tr('Length', 'Délka'), choices: [['6', tr('6 deals', '6 rozdání')], ['12', tr('12 deals', '12 rozdání')], ['0', tr('No limit', 'Bez omezení')]], def: '12' }]; },
    init, render, status,
    get rules() { return LANG === 'cs' ? M_CS : M_EN; },
    _test: { init, act, legal, winnerOf, needSeat }
  };
})();

/* ===================== GIN RUMMY ===================== */
GAMES.gin = (() => {
  const RULES_EN = `<p>Each player gets 10 cards. Melds are <b>sets</b> (3–4 of a rank) or <b>runs</b> (3+ in sequence, same suit; ace is low). Cards not in melds are <b>deadwood</b>: aces 1, number cards face value, J/Q/K 10.</p>
      <p><b>First turn:</b> the non-dealer may take the up-card or pass, then the dealer may; if both pass, the non-dealer draws from the stock. After that, draw from the stock or the discard pile, then discard (not the card you just took from the pile).</p>
      <p><b>Knock</b> when your deadwood after discarding is 10 or less. The opponent may lay off cards on your melds. Lower deadwood wins the difference. If the defender ties or beats you it's an <b>undercut</b>: they score the difference + 25. <b>Gin</b> (0 deadwood) scores 25 + opponent's deadwood with no lay-offs; <b>Big Gin</b> (all 11 cards melded) scores 31 + deadwood.</p>
      <p>If only two cards remain in the stock after a discard, the hand is dead. Deal alternates. First to the target wins; the final tally adds 25 per hand won and a 100 game bonus, and doubles the winner's score + bonus for a shutout.</p>
      <p><b>Jokers</b> (optional) are wild in sets and runs and count <b>15</b> as deadwood. The game finds your best melds automatically and highlights them; tap two cards while waiting to rearrange your hand.</p>`;
  const RULES_CS = `<p>Každý hráč dostane 10 karet. Kombinace jsou <b>skupiny</b> (3–4 karty stejné hodnoty) a <b>postupky</b> (aspoň 3 karty po sobě v jedné barvě; eso je nejnižší). Karty mimo kombinace jsou <b>mrtvé karty</b>: eso za 1, číselné karty podle hodnoty, J/Q/K za 10.</p>
      <p><b>První tah:</b> nerozdávající si může vzít otočenou kartu, nebo pasovat; potom se rozhoduje rozdávající. Pokud oba pasují, nerozdávající si lízne z balíčku. Dál platí: líznete si z balíčku nebo z odhazovací hromádky a pak odhodíte kartu (ne tu, kterou jste právě vzali z hromádky).</p>
      <p><b>Klepnout</b> můžete, když vám po odhození zůstanou mrtvé karty za 10 a méně bodů. Soupeř pak smí přiložit své karty k vašim kombinacím. Kdo má méně mrtvých karet, získá rozdíl. Pokud má soupeř stejně nebo méně, jde o <b>přebití</b>: soupeř získá rozdíl + 25. <b>Gin</b> (žádné mrtvé karty) dává 25 + soupeřovy mrtvé karty a soupeř nesmí přikládat; <b>velký gin</b> (všech 11 karet v kombinacích) dává 31 + mrtvé karty.</p>
      <p>Pokud po odhození zbývají v balíčku jen dvě karty, rozdání končí bez výsledku. Rozdávající se střídají. Vyhrává ten, kdo první dosáhne cílového počtu bodů; v konečném vyúčtování se přičte 25 za každé vyhrané rozdání a bonus 100 za zápas, a pokud soupeř nevyhrál ani jedno rozdání, body i bonus vítěze se zdvojnásobí.</p>
      <p><b>Žolíci</b> (volitelně) mohou ve skupinách i postupkách zastoupit libovolnou kartu; jako mrtvá karta se žolík počítá za <b>15</b>. Hra sama najde vaše nejlepší kombinace a zvýrazní je; když nejste na tahu, můžete klepnutím na dvě karty přeskládat ruku.</p>`;
  const SUITS = ['♠', '♥', '♦', '♣'];
  const RANKS = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  const rank = c => c % 13 + 1, suit = c => Math.floor(c / 13), isJ = c => c >= 52;
  const val = c => isJ(c) ? 15 : Math.min(10, rank(c));
  const cname = c => isJ(c) ? tr('Joker', 'žolík') : RANKS[rank(c)] + SUITS[suit(c)];
  const KIND = { Gin: ['Gin', 'Gin'], 'Big Gin': ['Big Gin', 'Velký gin'], Knock: ['Knock', 'Klepnutí'], Undercut: ['Undercut', 'Přebití'] };
  const kindName = k => KIND[k] ? tr(KIND[k][0], KIND[k][1]) : k;

  function combos(arr, k) {
    if (k === 0) return [[]];
    if (arr.length < k) return [];
    const [h, ...t] = arr;
    return combos(t, k - 1).map(c => [h, ...c]).concat(combos(t, k));
  }
  function candidates(cards) {
    const out = [], jok = [], at = {};
    cards.forEach((c, i) => { if (isJ(c)) jok.push(i); else at[c] = i; });
    for (let r = 1; r <= 13; r++) {
      const nat = [];
      for (let s = 0; s < 4; s++) if (at[s * 13 + r - 1] !== undefined) nat.push(at[s * 13 + r - 1]);
      for (let m = 1; m < (1 << nat.length); m++) {
        const pick = nat.filter((_, k) => (m >> k) & 1);
        for (let j = 0; j <= jok.length; j++) {
          const tot = pick.length + j;
          if (tot < 3 || tot > 4) continue;
          for (const jc of combos(jok, j)) out.push({ type: 'set', rank: r, idx: pick.concat(jc) });
        }
      }
    }
    for (let s = 0; s < 4; s++) for (let lo = 1; lo <= 11; lo++) {
      for (let hi = lo + 2; hi <= 13; hi++) {
        const nat = [], miss = [];
        for (let r = lo; r <= hi; r++) { const i = at[s * 13 + r - 1]; if (i !== undefined) nat.push(i); else miss.push(r); }
        if (miss.length > jok.length) break;
        if (!nat.length) continue;
        for (const jc of combos(jok, miss.length)) out.push({ type: 'run', suit: s, lo, hi, idx: nat.concat(jc) });
      }
    }
    return out.map(c => Object.assign(c, { mask: c.idx.reduce((a, i) => a | (1 << i), 0) }));
  }
  // best arrangement of a hand: {dead, melds:[{type,rank|suit,lo,hi,cards}], deadCards}
  function solve(cards) {
    const cand = candidates(cards), memo = new Map();
    const f = mask => {
      if (!mask) return { dead: 0, pick: [] };
      if (memo.has(mask)) return memo.get(mask);
      const low = mask & -mask, li = 31 - Math.clz32(low);
      const r1 = f(mask ^ low);
      let best = { dead: r1.dead + val(cards[li]), pick: r1.pick };
      for (const c of cand) if ((c.mask & low) && (c.mask & mask) === c.mask) {
        const r = f(mask ^ c.mask);
        if (r.dead < best.dead) best = { dead: r.dead, pick: [c].concat(r.pick) };
      }
      memo.set(mask, best);
      return best;
    };
    const res = f((1 << cards.length) - 1);
    const used = new Set();
    const melds = res.pick.map(c => {
      c.idx.forEach(i => used.add(i));
      const ids = c.idx.map(i => cards[i]);
      if (c.type === 'set') return { type: 'set', rank: c.rank, cards: ids.filter(x => !isJ(x)).sort((a, b) => a - b).concat(ids.filter(isJ)) };
      const nat = ids.filter(x => !isJ(x)), jk = ids.filter(isJ), ordered = [];
      for (let r = c.lo; r <= c.hi; r++) { const n = nat.find(x => rank(x) === r); ordered.push(n !== undefined ? n : jk.pop()); }
      return { type: 'run', suit: c.suit, lo: c.lo, hi: c.hi, cards: ordered };
    });
    const deadCards = cards.filter((_, i) => !used.has(i));
    return { dead: res.dead, melds, deadCards };
  }
  function tryLayoff(melds, list) {
    const ms = melds.map(m => ({ type: m.type, rank: m.rank, suit: m.suit, lo: m.lo, hi: m.hi, n: m.cards.length }));
    let pend = list.filter(c => !isJ(c));
    const jk = list.filter(isJ), placed = [];
    let changed = true;
    while (changed && pend.length) {
      changed = false;
      for (const c of pend.slice()) {
        const r = rank(c), s = suit(c);
        let m = ms.find(m => m.type === 'run' && m.suit === s && (r === m.lo - 1 || r === m.hi + 1));
        if (m) { if (r === m.lo - 1) m.lo--; else m.hi++; }
        else m = ms.find(m => m.type === 'set' && m.rank === r && m.n < 4);
        if (m) { m.n++; pend.splice(pend.indexOf(c), 1); placed.push([c, ms.indexOf(m)]); changed = true; }
      }
    }
    if (pend.length) return null;
    for (const j of jk) {
      const m = ms.find(m => m.type === 'set' && m.n < 4) || ms.find(m => m.type === 'run' && (m.lo > 1 || m.hi < 13));
      if (!m) return null;
      if (m.type === 'run') { if (m.hi < 13) m.hi++; else m.lo--; }
      m.n++; placed.push([j, ms.indexOf(m)]);
    }
    return placed;
  }
  // defender's best result with lay-offs onto the knocker's melds
  function defend(hand, kMelds) {
    const possible = hand.filter(c => isJ(c) || kMelds.some(m => (m.type === 'set' && m.rank === rank(c)) || (m.type === 'run' && m.suit === suit(c))));
    let best = Object.assign(solve(hand), { layoffs: [] });
    for (let m = 1; m < (1 << possible.length); m++) {
      const L = possible.filter((_, k) => (m >> k) & 1);
      const pl = tryLayoff(kMelds, L);
      if (!pl) continue;
      const rest = hand.filter(c => !L.includes(c));
      const r = solve(rest);
      if (r.dead < best.dead) best = Object.assign(r, { layoffs: pl });
    }
    return best;
  }

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      let r;
      try { const u = new Uint32Array(1); crypto.getRandomValues(u); r = u[0] % (i + 1); } catch (e) { r = Math.floor(Math.random() * (i + 1)); }
      [a[i], a[r]] = [a[r], a[i]];
    }
    return a;
  }
  function deal(s) {
    const deck = shuffle([...Array(s.opts.jokers === '2' ? 54 : 52).keys()]);
    const nd = 1 - s.dealer;
    s.hands = [[], []];
    for (let k = 0; k < 10; k++) { s.hands[nd].push(deck.pop()); s.hands[s.dealer].push(deck.pop()); }
    s.discard = [deck.pop()]; s.deck = deck;
    s.phase = 'first'; s.firstStep = 0; s.turn = nd; s.stockOnly = false; s.fromDiscard = null; s.show = null; s.drew = null;
    return s;
  }
  function init(opts, n, prev) {
    const s = { opts: { jokers: opts.jokers || '0', target: +opts.target || 100 }, scores: [0, 0], wins: [0, 0], handNo: 1,
      dealer: prev ? 1 - prev.firstDealer : Math.random() < .5 ? 0 : 1, result: null, log: [] };
    s.firstDealer = s.dealer;
    return deal(s);
  }
  function finishHand(s, kind, knocker) {
    const k = knocker, o = 1 - k;
    const K = solve(s.hands[k]);
    const O = kind === 'knock' ? defend(s.hands[o], K.melds) : Object.assign(solve(s.hands[o]), { layoffs: [] });
    let winner, pts, label;
    if (kind === 'gin') { winner = k; pts = 25 + O.dead; label = 'Gin'; }
    else if (kind === 'biggin') { winner = k; pts = 31 + O.dead; label = 'Big Gin'; }
    else if (K.dead < O.dead) { winner = k; pts = O.dead - K.dead; label = 'Knock'; }
    else { winner = o; pts = K.dead - O.dead + 25; label = 'Undercut'; }
    s.scores[winner] += pts; s.wins[winner]++;
    const arr = [null, null];
    arr[k] = { melds: K.melds, dead: K.deadCards, deadVal: K.dead, layoffs: [] };
    arr[o] = { melds: O.melds, dead: O.deadCards, deadVal: O.dead, layoffs: O.layoffs.map(([c, i]) => [c, i]) };
    s.show = { kind: label, knocker: k, winner, pts, by: arr };
    s.phase = 'show';
    if (s.scores[winner] >= s.opts.target) {
      const loser = 1 - winner, shut = s.wins[loser] === 0;
      const tally = [0, 1].map(p => s.scores[p] + 25 * s.wins[p] + (p === winner ? 100 : 0));
      if (shut) tally[winner] = (s.scores[winner] + 100) * 2 + 25 * s.wins[winner];
      s.tally = tally; s.shutout = shut;
      s.result = { winners: [winner], text: bi(`match won ${s.scores[winner]}–${s.scores[loser]}${shut ? ' — a shutout!' : ''}`, `zápas ${s.scores[winner]}:${s.scores[loser]}${shut ? ' — soupeř nevyhrál ani jedno rozdání!' : ''}`) };
    }
    return s;
  }
  function act(s0, seat, a, card) {
    const s = clone(s0), h = s.hands[seat];
    if (s.phase === 'show') {
      if (a === 'next' && !s.result) { s.handNo++; s.dealer = 1 - s.dealer; return deal(s); }
      return null;
    }
    if (s.turn !== seat) return null;
    if (s.phase === 'first') {
      if (a === 'take' || a === 'pile') { const c = s.discard.pop(); h.push(c); s.fromDiscard = c; s.drew = c; s.phase = 'discard'; return s; }
      if (a === 'pass') {
        if (s.firstStep === 0) { s.firstStep = 1; s.turn = s.dealer; }
        else { s.turn = 1 - s.dealer; s.phase = 'draw'; s.stockOnly = true; }
        return s;
      }
      return null;
    }
    if (s.phase === 'draw') {
      if (a === 'stock' && s.deck.length) { const c = s.deck.pop(); h.push(c); s.drew = c; s.fromDiscard = null; s.stockOnly = false; s.phase = 'discard'; return s; }
      if (a === 'pile' && !s.stockOnly && s.discard.length) { const c = s.discard.pop(); h.push(c); s.drew = c; s.fromDiscard = c; s.phase = 'discard'; return s; }
      return null;
    }
    if (s.phase === 'discard') {
      if (a === 'biggin') { if (solve(h).dead !== 0) return null; return finishHand(s, 'biggin', seat); }
      if (!h.includes(card) || card === s.fromDiscard) return null;
      h.splice(h.indexOf(card), 1);
      s.discard.push(card);
      if (a === 'knock') {
        const d = solve(h).dead;
        if (d > 10) return null;
        return finishHand(s, d === 0 ? 'gin' : 'knock', seat);
      }
      if (a === 'discard') {
        if (s.deck.length <= 2) { s.phase = 'show'; s.show = { kind: 'Dead hand', winner: -1, pts: 0, by: [0, 1].map(p => { const r = solve(s.hands[p]); return { melds: r.melds, dead: r.deadCards, deadVal: r.dead, layoffs: [] }; }) }; return s; }
        s.turn = 1 - seat; s.phase = 'draw'; s.fromDiscard = null; s.drew = null; return s;
      }
    }
    return null;
  }

  const cardHTML = (c, extra = '', attrs = '') => {
    if (c == null) return `<div class="card back ${extra}" ${attrs}></div>`;
    if (isJ(c)) return `<div class="card joker ${extra}" ${attrs} aria-label="${tr('Joker', 'Žolík')}"><span class="ci">${tr('JK', 'Ž')}</span><span class="cc jest">${JESTER}</span></div>`;
    return `<div class="card f4 s${suit(c)} ${extra}" ${attrs} aria-label="${cname(c)}"><span class="ci">${RANKS[rank(c)]}<br>${SUITS[suit(c)]}︎</span><span class="cc">${SUITS[suit(c)]}︎</span></div>`;
  };
  function sortHand(hand, how) {
    if (how === 'rank') return hand.slice().sort((a, b) => (isJ(a) ? 99 : rank(a)) - (isJ(b) ? 99 : rank(b)) || a - b);
    if (how === 'suit') return hand.slice().sort((a, b) => a - b);
    const r = solve(hand);
    return r.melds.flatMap(m => m.cards).concat(r.deadCards.slice().sort((a, b) => (isJ(a) ? 99 : rank(a)) - (isJ(b) ? 99 : rank(b))));
  }

  function render(el, s, ctx) {
    const ui = ctx.ui;
    if (!ui.order) ui.order = [[], []];
    if (ui.rev !== ctx.rev) { ui.rev = ctx.rev; ui.sel = null; }
    if (ui.hand !== s.handNo) { ui.hand = s.handNo; ui.order = [sortHand(s.hands[0], 'melds'), sortHand(s.hands[1], 'melds')]; ui.revealed = null; }
    for (const p of [0, 1]) {
      const h = s.hands[p];
      ui.order[p] = ui.order[p].filter(c => h.includes(c)).concat(h.filter(c => !ui.order[p].includes(c)));
    }
    const showing = s.phase === 'show';
    // whose hand is face-up at the bottom
    let me = ctx.local ? s.turn : ctx.seat;
    if (ctx.local && showing) me = ui.revealed != null ? ui.revealed : s.turn;
    const spectator = me == null;
    if (spectator) me = 0;
    const them = 1 - me;
    const curtain = ctx.local && !showing && ui.revealed !== s.turn;
    const myTurn = !showing && s.turn === me && ctx.canAct(me) && !curtain;
    const hand = ui.order[me];
    const sel = ui.sel;
    let info = '', deadNow = null;
    if (!spectator && !curtain) {
      if (hand.length === 11 && sel != null) { deadNow = solve(hand.filter(c => c !== sel)).dead; info = `${tr('Deadwood after discarding', 'Mrtvé karty po odhození')} ${cname(sel)}: <b>${deadNow}</b>`; }
      else if (hand.length === 10) { deadNow = solve(hand).dead; info = `${tr('Deadwood', 'Mrtvé karty')}: <b>${deadNow}</b>`; }
      else if (hand.length === 11) info = `${tr('Choose a card to discard. Lowest possible deadwood:', 'Vyberte kartu k odhození. Nejnižší možný součet mrtvých karet:')} <b>${Math.min(...hand.filter(c => c !== s.fromDiscard).map(c => solve(hand.filter(x => x !== c)).dead))}</b>`;
    }
    const arr = !spectator && !curtain ? solve(hand.length === 11 && sel != null ? hand.filter(c => c !== sel) : hand) : null;
    const melded = new Set(arr ? arr.melds.flatMap(m => m.cards) : []);
    const top = s.discard[s.discard.length - 1];
    const canStock = myTurn && s.phase === 'draw' && s.deck.length;
    const canPile = myTurn && ((s.phase === 'draw' && !s.stockOnly) || (s.phase === 'first')) && top != null;
    let prompt = '';
    if (!showing) {
      const who = ctx.name(s.turn);
      if (s.phase === 'first') prompt = s.turn === me && myTurn ? tr(`Take the up-card (${cname(top)}) or pass?`, `Vezmete si otočenou kartu (${cname(top)}), nebo pasujete?`) : `${tr('Deciding on the up-card:', 'O otočené kartě rozhoduje')} ${esc(who)}`;
      else if (s.phase === 'draw') prompt = myTurn ? (s.stockOnly ? tr('Both passed — draw from the stock', 'Oba pasovali — lízněte si z balíčku') : tr('Draw from the stock or the discard pile', 'Lízněte si z balíčku, nebo z odhazovací hromádky')) : `${tr('Drawing:', 'Lízá si')} ${esc(who)}`;
      else prompt = myTurn ? tr('Discard a card — or knock if your deadwood is 10 or less', 'Odhoďte kartu — nebo klepněte, pokud máte mrtvé karty za 10 a méně') : `${tr('Discarding:', 'Odhazuje')} ${esc(who)}`;
    }
    const meldsView = (p) => {
      const b = s.show.by[p];
      const lay = new Map(b.layoffs.map(([c, i]) => [c, i]));
      return `<div class="meldrow">${b.melds.map(m => `<div class="meld">${m.cards.map(c => cardHTML(c, 'sm')).join('')}</div>`).join('')}
        ${b.layoffs.length ? `<div class="meld layoff"><small>${tr('Laid off', 'Přiloženo')}</small>${b.layoffs.map(([c]) => cardHTML(c, 'sm')).join('')}</div>` : ''}
        ${b.dead.length ? `<div class="meld dead"><small>${tr('Deadwood', 'Mrtvé karty')} ${b.deadVal}</small>${b.dead.map(c => cardHTML(c, 'sm')).join('')}</div>` : `<div class="meld dead"><small>${tr('No deadwood', 'Žádné mrtvé karty')}</small></div>`}</div>`;
    };
    const score = `<div class="ginscore"><div><span>${ctx.chip(0, '', false)}</span><b>${s.scores[0]}</b><small>${tr('hands won', 'výher')}: ${s.wins[0]}</small></div><div><span>${ctx.chip(1, '', false)}</span><b>${s.scores[1]}</b><small>${tr('hands won', 'výher')}: ${s.wins[1]}</small></div><p class="muted">${tr('Hand', 'Rozdání')} ${s.handNo} · ${tr('playing to', 'hraje se do')} ${s.opts.target}${s.opts.jokers === '2' ? tr(' · with jokers', ' · se žolíky') : ''} · ${tr('dealer', 'rozdává')}: ${esc(ctx.name(s.dealer))}</p></div>`;
    let center;
    if (showing) {
      const sh = s.show;
      center = `<div class="ginshow">
        <h3>${sh.winner < 0 ? tr('Dead hand — the stock ran out, no score', 'Rozdání bez výsledku — došel balíček, nikdo nebodoval') : `${esc(kindName(sh.kind))}! ${esc(ctx.name(sh.winner))} ${tr('scores', 'získává')} ${tr(String(sh.pts), pts(sh.pts))}`}</h3>
        ${[s.show.knocker != null ? s.show.knocker : 0, s.show.knocker != null ? 1 - s.show.knocker : 1].map(p => `<div class="showp"><p><b>${esc(ctx.name(p))}</b>${p === sh.knocker ? tr(' — went out', ' — ukončuje rozdání') : ''}</p>${meldsView(p)}</div>`).join('')}
        ${s.result ? `<div class="tally"><p>${tr(`<b>Final tally</b> (score + 25 per hand won + 100 game bonus${s.shutout ? ', doubled for a shutout' : ''}):`, `<b>Konečné vyúčtování</b> (body + 25 za každé vyhrané rozdání + 100 bonus za zápas${s.shutout ? ', zdvojnásobeno, protože soupeř nevyhrál ani jedno rozdání' : ''}):`)}</p><p>${esc(ctx.name(0))}: <b>${s.tally[0]}</b> · ${esc(ctx.name(1))}: <b>${s.tally[1]}</b></p></div>`
          : (ctx.seat != null || ctx.local ? `<button class="btn" data-a="next">${tr('Deal next hand', 'Rozdat další kolo')}</button>` : '')}
      </div>`;
    } else {
      center = `<div class="piles">
        <button class="pile ${canStock ? 'live' : ''}" data-a="stock" ${canStock ? '' : 'disabled'} aria-label="${tr('Stock', 'Balíček')}">${cardHTML(null)}<span>${tr('left', 'zbývá')}: ${s.deck.length}</span></button>
        <button class="pile ${canPile ? 'live' : ''}" data-a="pile" ${canPile ? '' : 'disabled'} aria-label="${tr('Discard pile', 'Odhazovací hromádka')}">${top != null ? cardHTML(top) : '<div class="card empty"></div>'}<span>${tr('Discards', 'Odhozené')}</span></button>
        <div class="prompt"><p>${prompt}</p>
          ${myTurn && s.phase === 'first' ? `<div class="row"><button class="btn" data-a="take">${tr('Take up-card', 'Vzít kartu')}</button><button class="btn ghost" data-a="pass">${tr('Pass', 'Pas')}</button></div>` : ''}
        </div></div>`;
    }
    const oppCards = showing ? '' : `<div class="opphand">${s.hands[them].map(() => cardHTML(null, 'sm')).join('')}</div>`;
    let mine;
    if (curtain) {
      mine = `<div class="curtain"><p>${tr('Pass the device to', 'Předejte zařízení — na řadě je')} <b>${esc(ctx.name(s.turn))}</b></p><button class="btn" data-a="reveal">${tr("I'm", 'Jsem')} ${esc(ctx.name(s.turn))} — ${tr('show my cards', 'ukázat moje karty')}</button></div>`;
    } else if (showing) mine = '';
    else if (spectator) mine = `<div class="opphand">${s.hands[me].map(() => cardHTML(null, 'sm')).join('')}</div><p class="muted">${tr('You are watching.', 'Jen se díváte.')}</p>`;
    else {
      const ableKnock = myTurn && s.phase === 'discard' && sel != null && sel !== s.fromDiscard && deadNow != null && hand.length === 11;
      mine = `<div class="myhand" style="--n:${hand.length}">${hand.map(c => cardHTML(c, [c === sel ? 'up' : '', melded.has(c) ? 'melded' : '', c === s.drew && s.turn === me ? 'new' : '', myTurn && s.phase === 'discard' && c === s.fromDiscard ? 'locked' : ''].join(' '), `data-c="${c}" role="button" tabindex="0"`)).join('')}</div>
        <div class="handbar">
          <p class="muted">${info}${s.fromDiscard != null && myTurn && s.phase === 'discard' ? ` · ${tr(`you can't discard the ${cname(s.fromDiscard)} you just took`, `právě vzatou kartu ${cname(s.fromDiscard)} nesmíte odhodit`)}` : ''}</p>
          <div class="row">
            <span class="muted small">${tr('Sort', 'Seřadit')}</span><button class="btn sm ghost" data-sort="melds">${tr('Melds', 'Kombinace')}</button><button class="btn sm ghost" data-sort="rank">${tr('Rank', 'Hodnota')}</button><button class="btn sm ghost" data-sort="suit">${tr('Suit', 'Barva')}</button>
            ${myTurn && s.phase === 'discard' ? `
              <button class="btn" data-a="discard" ${sel != null && sel !== s.fromDiscard ? '' : 'disabled'}>${tr('Discard', 'Odhodit')}</button>
              <button class="btn hot" data-a="knock" ${ableKnock && deadNow <= 10 ? '' : 'disabled'}>${ableKnock && deadNow === 0 ? 'Gin!' : tr('Knock', 'Klepnout')}</button>
              ${hand.length === 11 && solve(hand).dead === 0 ? `<button class="btn hot" data-a="biggin">${tr('Big Gin!', 'Velký gin!')}</button>` : ''}` : ''}
          </div></div>`;
    }
    el.innerHTML = `<div class="felt">
      <div class="opp">${ctx.chip(them, '', !showing && s.turn === them)}${oppCards}</div>
      ${center}
      <div class="mine">${mine}</div>
      ${score}
    </div>`;
    el.querySelector('.felt').onclick = e => {
      const so = e.target.closest('[data-sort]');
      if (so) { ui.order[me] = sortHand(ui.order[me], so.dataset.sort); ctx.rerender(); return; }
      const cd = e.target.closest('[data-c]');
      if (cd && myTurn && s.phase === 'discard') { const c = +cd.dataset.c; ui.sel = ui.sel === c ? null : c; ctx.rerender(); return; }
      if (cd && !myTurn) { // allow rearranging: click two cards to swap
        const c = +cd.dataset.c;
        if (ui.sel == null) ui.sel = c; else { const o = ui.order[me], a = o.indexOf(ui.sel), b = o.indexOf(c); if (a >= 0 && b >= 0) [o[a], o[b]] = [o[b], o[a]]; ui.sel = null; }
        ctx.rerender(); return;
      }
      const a = e.target.closest('[data-a]'); if (!a) return;
      const k = a.dataset.a;
      if (k === 'reveal') { ui.revealed = s.turn; ctx.rerender(); return; }
      if (k === 'next') { const n = act(s, ctx.seat == null ? 0 : ctx.seat, 'next'); if (n) ctx.commit(n); return; }
      if (!myTurn) return;
      const n = act(s, me, k, ui.sel);
      if (n) { ui.sel = null; if (ctx.local && n.turn !== s.turn) ui.revealed = null; ctx.commit(n); }
    };
    el.querySelectorAll('.myhand [data-c]').forEach(c => c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); } });
  }
  function status(s, ctx) {
    if (s.phase === 'show') return { turnSeat: -1, text: s.result ? tr('Match over', 'Zápas skončil') : tr('Hand over — deal the next one', 'Rozdání skončilo — rozdejte další') };
    return { turnSeat: s.turn, text: s.phase === 'first' ? tr('Up-card decision', 'Rozhodnutí o otočené kartě') : s.phase === 'draw' ? tr('Drawing', 'Líznutí') : tr('Discarding', 'Odhazování') };
  }
  return {
    id: 'gin', title: 'Gin Rummy', players: [2, 2], ownScores: true, draws: false,
    get tag() { return tr('Cards · 2 players', 'Karty · 2 hráči'); },
    get blurb() { return tr('Build sets and runs, knock with 10 or less, or go Gin. Jokers optional.', 'Skládejte skupiny a postupky, klepněte s 10 a méně body, nebo dejte gin. Žolíky volitelně.'); },
    get options() { return [
      { key: 'target', label: tr('Play to', 'Hraje se do'), choices: [['100', tr('100 points', '100 bodů')], ['50', tr('50 points', '50 bodů')]], def: '100' },
      { key: 'jokers', label: tr('Jokers', 'Žolíky'), choices: [['0', tr('No jokers', 'Bez žolíků')], ['2', tr('2 jokers (wild)', '2 žolíci (zastoupí kartu)')]], def: '0' }]; },
    init, render, status,
    get rules() { return LANG === 'cs' ? RULES_CS : RULES_EN; },

    _test: { solve, defend, init, act, deal }
  };
})();

/* ===================== OPEN FACE CHINESE POKER (Pineapple, progressive fantasy) ===================== */
GAMES.ofc = (() => {
  const OFC_EN = `<p><b>Pineapple Open-Face Chinese Poker.</b> Each player builds three poker hands face up: <b>Top</b> (3 cards), <b>Middle</b> (5) and <b>Bottom</b> (5). The bottom must be at least as strong as the middle, and the middle at least as strong as the top — otherwise the hand is <b>fouled</b>.</p>
  <p>First you get 5 cards and place them all. Then, four times, you get 3 cards: place 2 and discard 1 face down. Players act in turn and see each other's boards.</p>
  <p><b>Scoring</b> against each opponent: 1 point per row won, +3 more for winning all three rows (a scoop). A fouled hand loses all rows and the scoop (6 points) and earns no royalties. Royalties are added on top:</p>
  <p>Top: pair of 6s 1 … pair of aces 9; trips 2s 10 … trips aces 22. Middle: trips 2, straight 4, flush 8, full house 12, quads 20, straight flush 30, royal 50. Bottom: straight 2, flush 4, full house 6, quads 10, straight flush 15, royal 25.</p>
  <p><b>Progressive Fantasy:</b> finish without fouling with QQ on top and your next hand is dealt 14 cards at once, KK 15, AA 16, trips 17 — set 13 and discard the rest; your board stays hidden until the showdown. <b>Re-Fantasy</b> (14 cards) if, while in Fantasy, you make trips on top, a full house or better in the middle, or quads or better on the bottom.</p>
  <p><b>Jokers</b> (optional) are wild. When your board is complete each joker becomes the best card for its spot that still keeps your rows in order — so a joker never fouls you if any other value would avoid it. The score is a running balance — points you lose come off what you won — and the match goes to the first player who is <b>ahead by the target</b> (100 by default).</p>`;
  const OFC_CS = `<p><b>Pineapple Open-Face Chinese Poker.</b> Každý hráč skládá lícem nahoru tři pokerové ruce: <b>horní řadu</b> (3 karty), <b>prostřední</b> (5) a <b>spodní</b> (5). Spodní řada musí být aspoň tak silná jako prostřední a prostřední aspoň tak silná jako horní — jinak je ruka <b>faul</b>.</p>
  <p>Nejdřív dostanete 5 karet a rozložíte všechny. Potom čtyřikrát dostanete 3 karty: 2 umístíte a 1 odhodíte lícem dolů. Hráči se střídají a vidí si navzájem na stůl.</p>
  <p><b>Bodování</b> proti každému soupeři: 1 bod za každou vyhranou řadu a další 3 body za výhru ve všech třech řadách (scoop). Faul prohrává všechny řady i scoop (6 bodů) a nezískává žádné bonusy. K tomu se připočítávají bonusy (royalties):</p>
  <p>Horní řada: pár šestek 1 … pár es 9; trojice dvojek 10 … trojice es 22. Prostřední: trojice 2, postupka 4, barva 8, full house 12, čtveřice 20, postupka v barvě 30, královská postupka 50. Spodní: postupka 2, barva 4, full house 6, čtveřice 10, postupka v barvě 15, královská postupka 25.</p>
  <p><b>Progresivní fantasy:</b> když dohrajete bez faulu s párem dam nahoře, v příští hře dostanete najednou 14 karet, s králi 15, s esy 16 a s trojicí 17 — rozložíte 13 a zbytek odhodíte; váš stůl zůstane skrytý až do vyhodnocení. <b>Opakovaná fantasy</b> (14 karet) následuje, když ve fantasy uděláte nahoře trojici, uprostřed full house nebo lepší, nebo dole čtveřici či lepší.</p>
  <p><b>Žolíci</b> (volitelně) zastoupí libovolnou kartu. Na hotovém stole se každý žolík stane nejlepší kartou pro své místo, při které řady zůstanou ve správném pořadí — žolík vám tedy nikdy nezpůsobí faul, pokud se mu dá jinou hodnotou vyhnout. Skóre je průběžný zůstatek — prohrané body se odečítají od vyhraných — a zápas vyhrává ten, kdo jako první <b>povede o cílový počet bodů</b> (standardně 100).</p>`;
  // cards 0..51: rank = c % 13 (0 = deuce … 12 = ace), suit = c / 13 ; 52, 53 = jokers
  const R = c => c % 13, S = c => Math.floor(c / 13), isJ = c => c >= 52;
  const RL = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  const SUITS = ['♠', '♥', '♦', '♣'];
  const CAP = { top: 3, mid: 5, bot: 5 };
  const ROWS = ['top', 'mid', 'bot'];

  /* ---------- hand evaluation (no jokers) ---------- */
  function ev5(cs) {
    const rs = cs.map(R).sort((a, b) => b - a), cnt = {};
    rs.forEach(r => cnt[r] = (cnt[r] || 0) + 1);
    const groups = Object.entries(cnt).map(([r, n]) => [n, +r]).sort((a, b) => b[0] - a[0] || b[1] - a[1]);
    const flush = cs.every(c => S(c) === S(cs[0]));
    const uniq = [...new Set(rs)];
    let straightHi = -1;
    if (uniq.length === 5) {
      if (uniq[0] - uniq[4] === 4) straightHi = uniq[0];
      else if (uniq.join() === '12,3,2,1,0') straightHi = 3; // wheel A-2-3-4-5
    }
    if (straightHi >= 0 && flush) return [8, straightHi];
    if (groups[0][0] === 4) return [7, groups[0][1], groups[1][1]];
    if (groups[0][0] === 3 && groups[1][0] === 2) return [6, groups[0][1], groups[1][1]];
    if (flush) return [5, ...rs];
    if (straightHi >= 0) return [4, straightHi];
    if (groups[0][0] === 3) return [3, groups[0][1], groups[1][1], groups[2][1]];
    if (groups[0][0] === 2 && groups[1][0] === 2) return [2, groups[0][1], groups[1][1], groups[2][1]];
    if (groups[0][0] === 2) return [1, groups[0][1], groups[1][1], groups[2][1], groups[3][1]];
    return [0, ...rs];
  }
  function ev3(cs) {
    const rs = cs.map(R).sort((a, b) => b - a);
    if (rs[0] === rs[2]) return [3, rs[0]];
    if (rs[0] === rs[1]) return [1, rs[0], rs[2]];
    if (rs[1] === rs[2]) return [1, rs[1], rs[0]];
    return [0, ...rs];
  }
  const cmp = (a, b) => { for (let i = 0; i < Math.max(a.length, b.length); i++) { const x = a[i] ?? -1, y = b[i] ?? -1; if (x !== y) return x > y ? 1 : -1; } return 0; };
  // best value with jokers acting as any card not already in the row
  function evalRow(cs) {
    const f = cs.length === 3 ? ev3 : ev5;
    const nat = cs.filter(c => !isJ(c)), j = cs.length - nat.length;
    if (!j) return f(cs);
    let best = null;
    const used = new Set(nat);
    const rec = (arr, k, from) => {
      if (!k) { const v = f(arr); if (!best || cmp(v, best) > 0) best = v; return; }
      for (let c = from; c < 52; c++) if (!used.has(c)) { used.add(c); rec(arr.concat(c), k - 1, c + 1); used.delete(c); }
    };
    rec(nat, j, 0);
    return best;
  }
  function royalty(row, v) {
    const cat = v[0];
    if (row === 'top') return cat === 3 ? 10 + v[1] : cat === 1 && v[1] >= 4 ? v[1] - 3 : 0;
    if (row === 'mid') return cat === 8 ? (v[1] === 12 ? 50 : 30) : [0, 0, 0, 2, 4, 8, 12, 20][cat];
    return cat === 8 ? (v[1] === 12 ? 25 : 15) : [0, 0, 0, 0, 2, 4, 6, 10][cat];
  }
  // every distinct value a row can take (jokers may be any card not already in that row)
  const valCache = new Map();
  function rowValues(cs) {
    const nat = cs.filter(c => !isJ(c)), j = cs.length - nat.length;
    const f = cs.length === 3 ? ev3 : ev5;
    if (!j) return [f(cs)];
    const key = cs.slice().sort((a, b) => a - b).join(',');
    if (valCache.has(key)) return valCache.get(key);
    const seen = new Map(), used = new Set(nat);
    const rec = (arr, k, from) => {
      if (!k) { const v = f(arr), t = v.join(','); if (!seen.has(t)) seen.set(t, v); return; }
      for (let c = from; c < 52; c++) if (!used.has(c)) { used.add(c); rec(arr.concat(c), k - 1, c + 1); used.delete(c); }
    };
    rec(nat, j, 0);
    const list = [...seen.values()].sort((a, b) => cmp(b, a));
    if (valCache.size > 5000) valCache.clear();
    valCache.set(key, list);
    return list;
  }
  // Resolve jokers for the whole board: pick values that avoid a foul whenever possible,
  // then maximise royalties (and a Fantasy-qualifying top), then row strength bottom → middle → top.
  function judge(rows) {
    const L = { top: rowValues(rows.top), mid: rowValues(rows.mid), bot: rowValues(rows.bot) };
    let best = null, bestKey = null;
    const fantTop = v => v[0] === 3 || (v[0] === 1 && v[1] >= 10);
    for (const b of L.bot) for (const m of L.mid) {
      if (cmp(m, b) > 0) continue;
      for (const t of L.top) {
        if (cmp(t, m) > 0) continue;
        const roy = royalty('top', t) + royalty('mid', m) + royalty('bot', b);
        const key = [roy + (fantTop(t) ? 10 : 0), ...b, -1, ...m, -1, ...t];
        if (!best || cmp(key, bestKey) > 0) { best = { top: t, mid: m, bot: b }; bestKey = key; }
        break; // tops are sorted strongest first: the first legal one is the best for this middle
      }
    }
    if (!best) { // no way to avoid a foul: show each row at its strongest
      const v = { top: L.top[0], mid: L.mid[0], bot: L.bot[0] };
      return { v, foul: true, roy: { top: 0, mid: 0, bot: 0 }, total: 0 };
    }
    const roy = { top: royalty('top', best.top), mid: royalty('mid', best.mid), bot: royalty('bot', best.bot) };
    return { v: best, foul: false, roy, total: roy.top + roy.mid + roy.bot };
  }
  // cards for next hand: progressive fantasy from a normal hand, re-fantasy (14) from a fantasy hand
  function fantasyNext(j, inFant) {
    if (j.foul) return 0;
    if (inFant) return (j.v.top[0] === 3 || j.v.mid[0] >= 6 || j.v.bot[0] >= 7) ? 14 : 0;
    if (j.v.top[0] === 3) return 17;
    if (j.v.top[0] === 1 && j.v.top[1] >= 10) return 14 + (j.v.top[1] - 10); // QQ 14, KK 15, AA 16
    return 0;
  }

  /* ---------- game flow ---------- */
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { let r; try { const u = new Uint32Array(1); crypto.getRandomValues(u); r = u[0] % (i + 1); } catch (e) { r = Math.floor(Math.random() * (i + 1)); } [a[i], a[r]] = [a[r], a[i]]; } return a; }
  const order = s => [...Array(s.n).keys()].map(k => (s.dealer + 1 + k) % s.n);
  function dealTo(s, p) {
    const k = s.round === 1 ? (s.fant[p] || 5) : 3;
    s.dealt[p] = s.deck.splice(0, k);
  }
  function newHand(s) {
    s.deck = shuffle([...Array(s.opts.jokers === '2' ? 54 : 52).keys()]);
    s.rows = [...Array(s.n)].map(() => ({ top: [], mid: [], bot: [] }));
    s.dealt = [...Array(s.n)].map(() => []);
    s.discards = [...Array(s.n)].map(() => 0);
    s.fant = s.nextFant.slice(); s.nextFant = Array(s.n).fill(0);
    s.round = 1; s.phase = 'play'; s.show = null;
    s.turn = order(s)[0]; dealTo(s, s.turn);
    return s;
  }
  function init(opts, n, prev) {
    const s = { opts: { target: +opts.target || 100, jokers: opts.jokers || '0' }, n, scores: Array(n).fill(0), handNo: 1,
      dealer: prev ? (prev.firstDealer + 1) % n : n - 1, nextFant: Array(n).fill(0), result: null };
    s.firstDealer = s.dealer;
    return newHand(s);
  }
  const needed = (s, p) => s.round === 1 ? (s.fant[p] ? 13 : 5) : 2;
  function advance(s) {
    const ord = order(s);
    let idx = ord.indexOf(s.turn);
    for (;;) {
      idx++;
      if (idx >= ord.length) { idx = 0; s.round++; }
      if (s.round > 5) return showdown(s);
      const p = ord[idx];
      if (s.round > 1 && s.fant[p]) { if (ord.every(q => s.fant[q])) return showdown(s); continue; }
      s.turn = p; dealTo(s, p); return s;
    }
  }
  function act(s0, p, a, arg) {
    const s = clone(s0);
    if (a === 'next') { if (s.phase !== 'show' || s.result) return null; s.handNo++; s.dealer = (s.dealer + 1) % s.n; return newHand(s); }
    if (s.phase !== 'play' || s.turn !== p || a !== 'place' || !arg) return null;
    const dealt = s.dealt[p], add = { top: arg.top || [], mid: arg.mid || [], bot: arg.bot || [] };
    const placed = ROWS.flatMap(r => add[r]);
    if (new Set(placed).size !== placed.length || !placed.every(c => dealt.includes(c))) return null;
    if (placed.length !== needed(s, p)) return null;
    for (const r of ROWS) { if (s.rows[p][r].length + add[r].length > CAP[r]) return null; }
    for (const r of ROWS) s.rows[p][r] = s.rows[p][r].concat(add[r]);
    s.discards[p] += dealt.length - placed.length;
    s.dealt[p] = [];
    return advance(s);
  }
  function showdown(s) {
    s.phase = 'show';
    const J = s.rows.map(judge);
    const gain = Array(s.n).fill(0), pairs = [];
    for (let a = 0; a < s.n; a++) for (let b = a + 1; b < s.n; b++) {
      const A = J[a], B = J[b];
      let rowsA = 0, scoop = 0, roy = 0;
      if (A.foul && B.foul) { rowsA = 0; }
      else if (A.foul) { rowsA = -3; scoop = -3; roy = -B.total; }
      else if (B.foul) { rowsA = 3; scoop = 3; roy = A.total; }
      else {
        const res = ROWS.map(r => cmp(A.v[r], B.v[r]));
        rowsA = res.reduce((x, y) => x + y, 0);
        if (res.every(x => x > 0)) scoop = 3; else if (res.every(x => x < 0)) scoop = -3;
        roy = A.total - B.total;
      }
      const tot = rowsA + scoop + roy;
      gain[a] += tot; gain[b] -= tot;
      pairs.push({ a, b, rows: rowsA, scoop, roy, tot });
    }
    gain.forEach((v, i) => s.scores[i] += v);
    s.nextFant = J.map((j, i) => fantasyNext(j, !!s.fant[i]));
    s.show = { J, pts: gain, pairs };
    const hi = Math.max(...s.scores);
    if (hi >= s.opts.target) {
      s.result = { winners: [...Array(s.n).keys()].filter(i => s.scores[i] === hi), text: s.n === 2 ? bi(`ahead by ${hi} points`, `náskok ${pts(hi)}`) : bi(`net +${hi} points`, `čistý zisk +${pts(hi)}`) };
      s.nextFant = Array(s.n).fill(0);
    }
    return s;
  }

  /* ---------- names ---------- */
  const CAT = [['High card', 'Nejvyšší karta'], ['Pair', 'Pár'], ['Two pair', 'Dva páry'], ['Trips', 'Trojice'], ['Straight', 'Postupka'], ['Flush', 'Barva'], ['Full house', 'Full house'], ['Quads', 'Čtveřice'], ['Straight flush', 'Postupka v barvě']];
  const PL = ['2s', '3s', '4s', '5s', '6s', '7s', '8s', '9s', '10s', 'Jacks', 'Queens', 'Kings', 'Aces'];
  function handName(v) {
    if (v[0] === 8 && v[1] === 12) return tr('Royal flush', 'Královská postupka');
    const GEN_CS = ['dvojek', 'trojek', 'čtyřek', 'pětek', 'šestek', 'sedmiček', 'osmiček', 'devítek', 'desítek', 'kluků', 'dam', 'králů', 'es'];
    if (v[0] === 1) return tr(`Pair of ${PL[v[1]]}`, `Pár ${GEN_CS[v[1]]}`);
    if (v[0] === 3) return tr(`Three ${PL[v[1]]}`, `Trojice ${GEN_CS[v[1]]}`);
    if (v[0] === 7) return tr(`Four ${PL[v[1]]}`, `Čtveřice ${GEN_CS[v[1]]}`);
    return tr(CAT[v[0]][0], CAT[v[0]][1]);
  }
  const ROWNAME = r => ({ top: tr('Top', 'Horní řada'), mid: tr('Middle', 'Prostřední řada'), bot: tr('Bottom', 'Spodní řada') })[r];
  const cardHTML = (c, extra = '', attrs = '') => {
    if (c == null) return `<div class="card back ${extra}" ${attrs}></div>`;
    if (isJ(c)) return `<div class="card joker ${extra}" ${attrs} aria-label="${tr('Joker', 'Žolík')}"><span class="ci">${tr('JK', 'Ž')}</span><span class="cc jest">${JESTER}</span></div>`;
    return `<div class="card f4 s${S(c)} ${extra}" ${attrs} aria-label="${RL[R(c)]}${SUITS[S(c)]}"><span class="ci">${RL[R(c)]}<br>${SUITS[S(c)]}︎</span><span class="cc">${SUITS[S(c)]}︎</span></div>`;
  };
  const sortCards = cs => cs.slice().sort((a, b) => (isJ(b) ? 99 : R(b)) - (isJ(a) ? 99 : R(a)) || a - b);

  function render(el, s, ctx) {
    const ui = ctx.ui;
    if (ui.rev !== ctx.rev) { ui.rev = ctx.rev; ui.pend = { top: [], mid: [], bot: [] }; ui.sel = null; }
    if (ui.hand !== s.handNo) { ui.hand = s.handNo; ui.revealed = null; }
    const showing = s.phase === 'show';
    let me = ctx.local ? ui.revealed : ctx.seat;
    const curtain = ctx.local && !showing && ui.revealed !== s.turn;
    if (ctx.local && showing) me = null;
    const myTurn = !showing && me != null && s.turn === me && ctx.canAct(me) && !curtain;
    const P = ui.pend;
    const pendAll = ROWS.flatMap(r => P[r]);
    const hand = myTurn ? s.dealt[me].filter(c => !pendAll.includes(c)) : [];
    const need = myTurn ? needed(s, me) : 0;
    // board view for a player (with my pending cards merged in)
    const boardRows = p => { const b = s.rows[p]; return p === me && myTurn ? { top: b.top.concat(P.top), mid: b.mid.concat(P.mid), bot: b.bot.concat(P.bot) } : b; };
    const hiddenBoard = p => !showing && s.fant[p] && p !== me;
    function board(p, big) {
      const rows = boardRows(p), full = ROWS.every(r => rows[r].length === CAP[r]);
      const j = full ? judge(rows) : null;
      const sj = showing ? s.show.J[p] : null;
      return `<div class="ofcboard ${big ? 'big' : ''} ${(sj || j) && (sj || j).foul ? 'fouled' : ''}">
        ${ROWS.map(r => {
          const cards = rows[r], jj = sj || j, v = jj ? jj.v[r] : cards.length === CAP[r] ? evalRow(cards) : null;
          const tgt = myTurn && p === me && cards.length < CAP[r] && ui.sel != null;
          const roy = jj ? jj.roy[r] : v ? royalty(r, v) : 0;
          return `<div class="ofcrow r-${r} ${tgt ? 'target' : ''}" ${p === me && myTurn ? `data-row="${r}"` : ''}>
            <div class="slots">${[...Array(CAP[r]).keys()].map(k => {
              const c = cards[k];
              if (c == null) return `<div class="card slot ${big ? '' : 'sm'}"></div>`;
              if (hiddenBoard(p)) return cardHTML(null, big ? '' : 'sm');
              const pend = p === me && myTurn && P[r].includes(c);
              return cardHTML(c, `${big ? '' : 'sm'} ${pend ? 'pend' : ''}`, pend ? `data-back="${c}" role="button" tabindex="0"` : '');
            }).join('')}</div>
            <small class="rowinfo">${ROWNAME(r)}${v && !hiddenBoard(p) ? ` · ${handName(v)}${roy ? ` · <b>+${roy}</b>` : ''}` : ''}</small></div>`;
        }).join('')}
        ${(sj || j) && (sj || j).foul && !hiddenBoard(p) ? `<p class="foul">${tr('Foul! Rows must get stronger from top to bottom.', 'Faul! Řady musí odshora dolů sílit.')}</p>` : ''}
      </div>`;
    }
    const seatHead = p => `<div class="pline">${ctx.chip(p, s.fant[p] ? `${tr('Fantasy', 'Fantasy')} ${s.fant[p]}` : '', !showing && s.turn === p)}<small>${tr('score', 'skóre')}: ${s.scores[p] > 0 ? '+' : ''}${s.scores[p]}</small></div>`;
    const others = [...Array(s.n).keys()].filter(p => p !== me);
    let center = '';
    if (showing) {
      const sh = s.show;
      center = `<div class="ofcshow"><h3>${tr('Showdown', 'Vyhodnocení')}</h3>
        <table class="mtab">${sh.pairs.map(x => `<tr><td>${esc(ctx.name(x.a))} – ${esc(ctx.name(x.b))}</td><td>${tr('rows', 'řady')} ${sgn(x.rows)}${x.scoop ? ` · scoop ${sgn(x.scoop)}` : ''} · ${tr('royalties', 'bonusy')} ${sgn(x.roy)}</td><td><b>${sgn(x.tot)}</b></td></tr>`).join('')}</table>
        <p>${[...Array(s.n).keys()].map(p => `${esc(ctx.name(p))}: <b>${sgn(sh.pts[p])}</b>`).join(' · ')}</p>
        ${s.nextFant.some(x => x) ? `<p class="fant">${s.nextFant.map((k, p) => k ? tr(`${esc(ctx.name(p))} goes to Fantasy with ${k} cards!`, `${esc(ctx.name(p))} jde do fantasy s ${k} kartami!`) : '').filter(Boolean).join(' ')}</p>` : ''}
        ${!s.result && (ctx.seat != null || ctx.local) ? `<button class="btn" data-a="next">${tr('Deal next hand', 'Rozdat další hru')}</button>` : ''}</div>`;
    } else if (curtain) {
      center = `<div class="curtain"><p>${tr('Pass the device to', 'Předejte zařízení — na řadě je')} <b>${esc(ctx.name(s.turn))}</b></p><button class="btn" data-a="reveal">${tr("I'm", 'Jsem')} ${esc(ctx.name(s.turn))} — ${tr('show my cards', 'ukázat moje karty')}</button></div>`;
    } else if (myTurn) {
      const placedN = pendAll.length, ok = placedN === need;
      const fant = s.round === 1 && s.fant[me];
      const msg = fant ? tr(`Fantasy! Set 13 of your ${s.dealt[me].length} cards; the rest are discarded.`, `Fantasy! Rozložte 13 z ${s.dealt[me].length} karet, zbytek se odhodí.`)
        : s.round === 1 ? tr('Place all 5 cards.', 'Rozložte všech 5 karet.') : tr('Place 2 cards — the third is discarded face down.', 'Umístěte 2 karty — třetí se odhodí lícem dolů.');
      center = `<div class="ofcdeal"><p><b>${msg}</b> ${tr('Tap a card, then a row.', 'Klepněte na kartu a pak na řadu.')}</p>
        <div class="dealt">${hand.map(c => cardHTML(c, ui.sel === c ? 'up' : '', `data-c="${c}" role="button" tabindex="0"`)).join('') || ''}</div>
        <div class="row"><span class="muted small">${tr('placed', 'umístěno')} ${placedN}/${need}</span>
          ${placedN ? `<button class="btn sm ghost" data-a="undo">${tr('Take back', 'Vrátit')}</button>` : ''}
          <button class="btn hot" data-a="confirm" ${ok ? '' : 'disabled'}>${tr('Confirm', 'Potvrdit')}</button></div></div>`;
    } else if (me != null) {
      center = `<p class="muted">${s.fant[me] && s.rows[me].top.length === 3 ? tr('Your Fantasy hand is set — waiting for the others.', 'Vaše fantasy je rozložená — čeká se na ostatní.') + ' ' : ''}${tr('Waiting for', 'Na tahu je')} ${esc(ctx.name(s.turn))}<span class="dots"></span></p>`;
    }
    el.innerHTML = `<div class="felt ofcfelt">
      <div class="ofcopps">${(me == null ? [...Array(s.n).keys()] : others).map(p => `<div>${seatHead(p)}${board(p, me == null && showing)}</div>`).join('')}</div>
      ${me != null && !curtain ? `<div class="ofcme">${seatHead(me)}${board(me, true)}</div>` : ''}
      <div class="ofccenter">${center}</div>
      <p class="ofclead">${leadText(s, ctx)}</p>
      <p class="muted small">${tr('Hand', 'Hra')} ${s.handNo} · ${tr('round', 'kolo')} ${showing ? 5 : s.round}/5 · ${tr('playing to', 'hraje se do')} ${s.opts.target}${s.opts.jokers === '2' ? tr(' · with jokers', ' · se žolíky') : ''}</p>
    </div>`;
    const root = el.querySelector('.felt');
    root.onclick = e => {
      const a = e.target.closest('[data-a]');
      if (a) {
        const k = a.dataset.a;
        if (k === 'reveal') { ui.revealed = s.turn; ctx.rerender(); return; }
        if (k === 'next') { const n = act(s, 0, 'next'); if (n) ctx.commit(n); return; }
        if (k === 'undo') { ui.pend = { top: [], mid: [], bot: [] }; ui.sel = null; ctx.rerender(); return; }
        if (k === 'confirm' && myTurn) { const n = act(s, me, 'place', P); if (n) { if (ctx.local) ui.revealed = null; ctx.commit(n); } return; }
      }
      if (!myTurn) return;
      const cd = e.target.closest('[data-c]');
      if (cd) { const c = +cd.dataset.c; ui.sel = ui.sel === c ? null : c; ctx.rerender(); return; }
      const row = e.target.closest('[data-row]');
      const back = e.target.closest('[data-back]');
      const roomIn = r => s.rows[me][r].length + P[r].length < CAP[r];
      if (row && ui.sel != null && roomIn(row.dataset.row) && pendAll.length < need) {
        const r = row.dataset.row;
        P[r].push(ui.sel);
        ui.sel = null;
        ctx.rerender(); return;
      }
      if (back) { const c = +back.dataset.back; for (const r of ROWS) P[r] = P[r].filter(x => x !== c); ui.sel = c; ctx.rerender(); }
    };
    root.querySelectorAll('[data-c],[data-back]').forEach(c => c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); } });
  }
  const sgn = v => (v > 0 ? '+' : '') + v;
  // the running score is a net balance: points won and lost cancel out, and the match goes to whoever is up by the target
  function leadText(s, ctx) {
    const hi = Math.max(...s.scores), leaders = [...Array(s.n).keys()].filter(p => s.scores[p] === hi);
    if (s.n === 2) {
      const lead = Math.abs(s.scores[0] - s.scores[1]) / 2;
      if (!lead) return tr(`All square — first to be ${s.opts.target} points up wins.`, `Vyrovnáno — vyhrává ten, kdo jako první povede o ${pts(s.opts.target)}.`);
      const p = leaders[0], left = Math.max(0, s.opts.target - lead);
      return tr(`<b>${esc(ctx.name(p))} leads by ${lead}</b>${left ? ` · ${left} more to win` : ''}`, `<b>${esc(ctx.name(p))} vede o ${pts(lead)}</b>${left ? ` · k výhře chybí ${pts(left)}` : ''}`);
    }
    return [...Array(s.n).keys()].map(p => `${esc(ctx.name(p))} <b>${sgn(s.scores[p])}</b>`).join(' · ') + ` · ${tr(`first to +${s.opts.target} net wins`, `vyhrává první, kdo bude v čistém plusu ${s.opts.target}`)}`;
  }
  function status(s, ctx) {
    if (s.phase === 'show') return { turnSeat: -1, text: s.result ? tr('Match over', 'Zápas skončil') : tr('Hand finished', 'Hra skončila') };
    return { turnSeat: s.turn, text: `${tr('Round', 'Kolo')} ${s.round}/5 · ${tr('Turn:', 'Na tahu:')} ${ctx.name(s.turn)}` };
  }
  return {
    id: 'ofc', players: [2, 3], ownScores: false, draws: false,
    get title() { return tr('Open-Face Chinese Poker', 'Čínský poker (OFC)'); },
    get tag() { return tr('Cards · 2–3 players', 'Karty · 2–3 hráči'); },
    get blurb() { return tr('Pineapple OFC to 100: build three poker hands, avoid fouling, chase royalties and Fantasy.', 'Pineapple OFC do 100 bodů: postavte tři pokerové ruce, vyhněte se faulu a mířte na bonusy a fantasy.'); },
    get options() { return [
      { key: 'target', label: tr('Play to', 'Hraje se do'), choices: [['100', tr('100 points', '100 bodů')], ['50', tr('50 points', '50 bodů')], ['200', tr('200 points', '200 bodů')]], def: '100' },
      { key: 'jokers', label: tr('Jokers', 'Žolíky'), choices: [['0', tr('No jokers', 'Bez žolíků')], ['2', tr('2 jokers (wild)', '2 žolíci (zastoupí kartu)')]], def: '0' }]; },
    seatLabel: (s, p) => s.fant[p] ? `${tr('Fantasy', 'Fantasy')} ${s.fant[p]}` : '',
    init, render, status,
    get rules() { return LANG === 'cs' ? OFC_CS : OFC_EN; },
    _test: { init, act, judge, evalRow, royalty, fantasyNext, cmp, showdown, needed }
  };
})();

/* ===================== FARKLE ===================== */
GAMES.farkle = (() => {
  const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  // best score using every die in `dice`, or -Infinity if some die doesn't score
  function score(dice) {
    const c0 = [0, 0, 0, 0, 0, 0, 0]; dice.forEach(d => c0[d]++);
    const memo = new Map(), Z = [0, 0, 0, 0, 0, 0, 0];
    const f = c => {
      const k = c.join('');
      if (memo.has(k)) return memo.get(k);
      const n = c.reduce((a, b) => a + b, 0);
      if (n === 0) return 0;
      let best = -Infinity;
      const tryR = (pts, rem) => { const r = f(rem); if (r > -Infinity && pts + r > best) best = pts + r; };
      if (n === 6) {
        const vals = c.slice(1).filter(x => x > 0).sort().join();
        if (vals === '1,1,1,1,1,1') tryR(1500, Z);
        if (vals === '2,2,2') tryR(1500, Z);
        if (vals === '2,4') tryR(1500, Z);
        if (vals === '3,3') tryR(2500, Z);
      }
      for (let v = 1; v <= 6; v++) {
        if (c[v] >= 1 && (v === 1 || v === 5)) { const r = c.slice(); r[v]--; tryR(v === 1 ? 100 : 50, r); }
        for (const k of [3, 4, 5, 6]) if (c[v] >= k) {
          const r = c.slice(); r[v] -= k;
          tryR(k === 3 ? (v === 1 ? 1000 : v * 100) : k === 4 ? 1000 : k === 5 ? 2000 : 3000, r);
        }
      }
      memo.set(k, best);
      return best;
    };
    return f(c0);
  }
  function scoresAny(dice) {
    const c = [0, 0, 0, 0, 0, 0, 0]; dice.forEach(d => c[d]++);
    if (c[1] || c[5] || c.some(x => x >= 3)) return true;
    if (dice.length === 6) { const v = c.slice(1).filter(x => x > 0).sort().join(); if (v === '2,2,2' || v === '2,4') return true; }
    return false;
  }
  const rollDie = () => { try { const u = new Uint32Array(1); crypto.getRandomValues(u); return u[0] % 6 + 1; } catch (e) { return 1 + Math.floor(Math.random() * 6); } };
  function init(opts, n, prev) {
    const start = prev ? (prev.starter + 1) % n : 0;
    return { opts: { target: +opts.target || 10000, entry: +opts.entry || 0, penalty: opts.penalty === 'on' }, n,
      scores: Array(n).fill(0), farkles: Array(n).fill(0), turn: start, starter: start, dice: [], kept: [], turnPts: 0, left: 6,
      phase: 'roll', rollId: 0, hot: false, final: null, log: [], result: null };
  }
  const log = (s, t) => { s.log.unshift(t); s.log = s.log.slice(0, 8); };
  function endTurn(s) {
    if (s.final) {
      s.final.left--;
      if (s.final.left <= 0) {
        const hi = Math.max(...s.scores), w = s.scores.map((v, i) => v === hi ? i : -1).filter(i => i >= 0);
        s.result = { winners: w, text: bi(`with ${fmtL(hi, 'en')} points`, `s ${fmtL(hi, 'cs')} body`) };
      }
    }
    s.turn = (s.turn + 1) % s.n; s.dice = []; s.kept = []; s.turnPts = 0; s.left = 6; s.phase = 'roll'; s.hot = false;
    return s;
  }
  function act(s0, a, sel, names) {
    const s = clone(s0), who = names(s.turn);
    let pick = [];
    if (sel && sel.length) {
      pick = sel.map(i => s.dice[i]);
      const sc = score(pick);
      if (!(sc > 0)) return null;
      s.turnPts += sc; s.kept.push(pick); s.left -= pick.length;
      s.hot = s.left === 0;
      if (s.left === 0) s.left = 6;
    }
    if (a === 'roll') {
      if (s.phase === 'choose' && !pick.length) return null;
      if (s.phase === 'bust') return null;
      if (s.hot) s.kept = [];
      s.dice = Array.from({ length: s.left }, rollDie); s.rollId++;
      if (!scoresAny(s.dice)) {
        s.phase = 'bust'; s.farkles[s.turn]++;
        let pen = '';
        if (s.opts.penalty && s.farkles[s.turn] >= 3) { s.scores[s.turn] -= 1000; s.farkles[s.turn] = 0; pen = true; }
        log(s, bi(`${who} farkled${s.turnPts ? ', losing ' + fmtL(s.turnPts, 'en') : ''}${pen ? ' — third in a row, −1,000' : ''}`,
          `${who}: farkle${s.turnPts ? `, přichází o ${fmtL(s.turnPts, 'cs')} bodů` : ''}${pen ? ' — potřetí za sebou, −1 000' : ''}`));
        s.turnPts = 0;
      } else s.phase = 'choose';
      return s;
    }
    if (a === 'bank') {
      if (s.phase !== 'choose' || !pick.length) return null;
      if (s.scores[s.turn] === 0 && s.turnPts < s.opts.entry) return null;
      s.scores[s.turn] += s.turnPts; s.farkles[s.turn] = 0;
      log(s, bi(`${who} banked ${fmtL(s.turnPts, 'en')}`, `${who} zapisuje ${fmtL(s.turnPts, 'cs')} bodů`));
      if (!s.final && s.scores[s.turn] >= s.opts.target) { s.final = { by: s.turn, left: s.n }; log(s, bi(`${who} reached ${fmtL(s.opts.target, 'en')} — everyone else gets one last turn`, `${who} dosahuje ${fmtL(s.opts.target, 'cs')} — všichni ostatní mají ještě jeden poslední tah`)); }
      return endTurn(s);
    }
    if (a === 'next' && s.phase === 'bust') return endTurn(s);
    return null;
  }
  const dieHTML = (v, cls, attrs) => `<button class="die ${cls}" ${attrs} aria-label="Die showing ${v}">${[...Array(9).keys()].map(k => `<i class="${PIPS[v].includes(k) ? 'on' : ''}"></i>`).join('')}</button>`;
  function render(el, s, ctx) {
    const ui = ctx.ui;
    if (ui.rev !== ctx.rev) { ui.rev = ctx.rev; ui.sel = []; }
    const tumble = ui.lastRoll !== s.rollId; ui.lastRoll = s.rollId;
    const mine = !s.result && ctx.canAct(s.turn);
    const selDice = ui.sel.map(i => s.dice[i]);
    const selScore = selDice.length ? score(selDice) : 0;
    const valid = selScore > 0;
    const pending = s.turnPts + (valid ? selScore : 0);
    const needEntry = s.scores[s.turn] === 0 && s.opts.entry > 0;
    const canBank = mine && s.phase === 'choose' && valid && (!needEntry || pending >= s.opts.entry);
    const leftAfter = valid ? (s.left - selDice.length || 6) : s.left;
    const max = Math.max(s.opts.target, ...s.scores);
    const rows = [...Array(s.n).keys()].map(p => `<li class="${p === s.turn && !s.result ? 'now' : ''}">
        ${ctx.chip(p, '', p === s.turn && !s.result)}<b>${fmt(s.scores[p])}</b>
        <span class="bar"><span style="width:${Math.max(0, s.scores[p]) / max * 100}%"></span></span></li>`).join('');
    let tray = '';
    if (s.phase === 'roll') tray = `<p class="trayhint">${mine ? (s.hot ? tr('Hot dice! Roll all six again.', 'Horké kostky! Hoďte znovu všemi šesti.') : tr('Roll to start your turn.', 'Hoďte kostkami a začněte tah.')) : `${tr('About to roll:', 'Hází')} ${esc(ctx.name(s.turn))}`}</p>`;
    else tray = s.dice.map((v, i) => dieHTML(v, [ui.sel.includes(i) ? 'held' : '', tumble ? 'tumble' : '', s.phase === 'bust' ? 'bust' : ''].join(' '), `data-d="${i}" style="--k:${i}" ${mine && s.phase === 'choose' ? '' : 'tabindex="-1"'}`)).join('');
    el.innerHTML = `<div class="fk-wrap">
      <div class="fk-main">
        <div class="tray${s.phase === 'bust' ? ' busted' : ''}">${tray}${s.phase === 'bust' ? '<div class="farkle-stamp">Farkle!</div>' : ''}</div>
        <div class="kept">${s.kept.map(g => `<div class="kgroup">${g.map(v => dieHTML(v, 'sm', 'tabindex="-1" disabled')).join('')}</div>`).join('') || `<span class="muted small">${tr('Dice you set aside this turn appear here', 'Tady se objeví kostky, které v tomto tahu odložíte')}</span>`}</div>
        <div class="turnbar">
          <div><small>${tr('Turn total', 'Body v tomto tahu')}</small><strong>${fmt(pending)}</strong>${valid && selDice.length ? `<small class="ok">+${fmt(selScore)} ${tr('selected', 'vybráno')}</small>` : selDice.length ? `<small class="warn">${tr('Every selected die must score', 'Každá vybraná kostka musí bodovat')}</small>` : ''}</div>
          <div class="row">
            ${mine && s.phase === 'roll' ? `<button class="btn big" data-a="roll">${tr(`Roll ${s.left} ${s.left === 1 ? 'die' : 'dice'}`, `Hodit ${diceCs(s.left)}`)}</button>` : ''}
            ${mine && s.phase === 'choose' ? `<button class="btn" data-a="roll" ${valid ? '' : 'disabled'}>${tr(`Keep &amp; roll ${leftAfter}`, `Odložit a hodit ${diceCs(leftAfter)}`)}</button>
              <button class="btn hot" data-a="bank" ${canBank ? '' : 'disabled'}>${tr('Bank', 'Zapsat')} ${fmt(pending)}</button>` : ''}
            ${mine && s.phase === 'bust' ? `<button class="btn" data-a="next">${tr('Pass the dice', 'Předat kostky')}</button>` : ''}
          </div>
          ${needEntry && mine ? `<p class="muted small">${tr(`You need ${s.opts.entry} in one turn to get on the board.`, `K prvnímu zápisu potřebujete v jednom tahu aspoň ${s.opts.entry} bodů.`)}</p>` : ''}
        </div>
      </div>
      <div class="fk-side">
        <ol class="fkscores">${rows}</ol>
        <p class="muted small">${tr('First to', 'Hraje se do')} ${fmt(s.opts.target)}${s.final ? tr(' — final round in progress', ' — probíhá poslední kolo') : ''}</p>
        <ul class="fklog">${s.log.map(t => `<li>${esc(T(t))}</li>`).join('')}</ul>
        <details class="pay"><summary>${tr('Scoring', 'Bodování')}</summary><table>
          ${[[tr('Single 1 / single 5', 'Jednička / pětka'), '100 / 50'], [tr('Three 1s', 'Tři jedničky'), fmt(1000)], [tr('Three of 2–6', 'Tři stejné (2–6)'), tr('face × 100', 'hodnota × 100')],
            [tr('Four of a kind', 'Čtyři stejné'), fmt(1000)], [tr('Five of a kind', 'Pět stejných'), fmt(2000)], [tr('Six of a kind', 'Šest stejných'), fmt(3000)],
            [tr('1-2-3-4-5-6 straight', 'Postupka 1–6'), fmt(1500)], [tr('Three pairs', 'Tři páry'), fmt(1500)], [tr('Four of a kind + a pair', 'Čtyři stejné + pár'), fmt(1500)], [tr('Two triplets', 'Dvě trojice'), fmt(2500)]]
            .map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table></details>
      </div></div>`;
    el.querySelector('.fk-wrap').onclick = e => {
      const d = e.target.closest('[data-d]');
      if (d && mine && s.phase === 'choose') {
        const i = +d.dataset.d; ui.sel = ui.sel.includes(i) ? ui.sel.filter(x => x !== i) : ui.sel.concat(i);
        ctx.rerender(); return;
      }
      const a = e.target.closest('[data-a]'); if (!a || !mine) return;
      const n = act(s, a.dataset.a, ui.sel, ctx.name);
      if (n) ctx.commit(n);
    };
  }
  function status(s, ctx) {
    return { turnSeat: s.turn, text: s.phase === 'bust' ? `Farkle: ${ctx.name(s.turn)}!` : `${tr('Turn:', 'Na tahu:')} ${ctx.name(s.turn)}` };
  }
  return {
    id: 'farkle', title: 'Farkle', players: [2, 6], ownScores: true, draws: false,
    get tag() { return tr('Dice · 2–6 players', 'Kostky · 2–6 hráčů'); },
    get blurb() { return tr('Push your luck with six dice. Bank your points before you farkle.', 'Pokoušejte štěstí se šesti kostkami. Zapište si body dřív, než přijde farkle.'); },
    get options() { return [
      { key: 'target', label: tr('Play to', 'Hraje se do'), choices: [['10000', fmt(10000)], ['5000', fmt(5000)]], def: '10000' },
      { key: 'entry', label: tr('Opening minimum', 'Minimum pro první zápis'), choices: [['0', tr('None', 'Bez minima')], ['500', tr('500 to get on the board', '500 bodů na první zápis')]], def: '0' },
      { key: 'penalty', label: tr('Three farkles in a row', 'Tři farkly za sebou'), choices: [['off', tr('No penalty', 'Bez trestu')], ['on', tr('−1,000 points', '−1 000 bodů')]], def: 'off' }]; },
    init, render, status,
    get rules() { return tr(`<p>Roll six dice. After each roll you must set aside at least one scoring die (tap them), then either roll the rest or bank your turn total. If a roll contains nothing that scores, that's a <b>Farkle</b> — you lose everything from this turn.</p>
      <p>Score all six dice and you have <b>hot dice</b>: roll all six again and keep building. Every die you set aside must be part of a scoring combination. When someone banks past the target, everybody else gets one final turn; the highest score wins.</p>`,
      `<p>Házíte šesti kostkami. Po každém hodu musíte odložit aspoň jednu bodující kostku (klepnutím ji vyberete) a pak buď hodit zbývajícími kostkami, nebo si body z tahu zapsat. Pokud v hodu není nic, co boduje, je to <b>farkle</b> — přicházíte o všechny body z tohoto tahu.</p>
      <p>Když bodují všech šest kostek, máte <b>horké kostky</b>: hodíte znovu všemi šesti a body se dál sčítají. Každá odložená kostka musí být součástí bodující kombinace. Jakmile někdo zapíše body nad cílovou hranici, každý další hráč má ještě jeden poslední tah; vyhrává nejvyšší skóre.</p>`); },
    _test: { score, scoresAny, init, act }
  };
})();

/* ===================== ŠIBENICE / HANGMAN DUEL ===================== */
GAMES.hangman = (() => {
  const rnd = n => Math.floor(Math.random() * n);
  // base letter: strip accents so S finds S and Š, U finds U, Ú and Ů, etc.
  const base = ch => ch.normalize('NFD').replace(/\p{M}/gu, '').toUpperCase();
  const norm = w => [...w.normalize('NFC').toUpperCase()];
  const valid = (w, len) => { const a = norm(w.trim()); return a.length === len && a.every(ch => /\p{L}/u.test(ch)); };
  const WORDS = {
    cs: {
      4: ['auto', 'kolo', 'ryba', 'voda', 'pero', 'šála', 'sova', 'dýně', 'žába', 'řeka', 'okno', 'hora', 'lípa', 'mrak', 'sníh'],
      5: ['kočka', 'lampa', 'škola', 'hrnek', 'strom', 'louka', 'kniha', 'tráva', 'ježek', 'mléko', 'zámek', 'cesta', 'ořech', 'kráva', 'brouk'],
      6: ['slunce', 'hruška', 'jahoda', 'okurka', 'houska', 'rybník', 'medvěd', 'svíčka', 'kostel', 'hrozny', 'podzim', 'kaštan', 'ptáček', 'žirafa', 'zvonek'],
      7: ['květina', 'polévka', 'letadlo', 'zahrada', 'kamarád', 'pohádka', 'kopřiva', 'borůvka', 'motýlek', 'tramvaj', 'veverka', 'hlemýžď', 'semafor'],
      8: ['sklenice', 'papoušek', 'sněhulák', 'čokoláda', 'pastelka', 'dinosaur', 'kalendář', 'mravenec', 'knihovna', 'brambora', 'zmrzlina', 'houpačka', 'kukuřice', 'karafiát'],
      9: ['vlaštovka', 'rozhledna', 'kamarádka', 'nemocnice', 'čarodějka', 'knihovník', 'popelnice', 'prázdniny', 'zahradník', 'dobrodruh'],
      10: ['pampeliška', 'šachovnice', 'narozeniny', 'lokomotiva', 'rozcestník', 'kalkulačka']
    },
    en: {
      4: ['tree', 'fish', 'lamp', 'book', 'moon', 'star', 'frog', 'ship', 'cake', 'door', 'rain', 'wolf'],
      5: ['apple', 'chair', 'river', 'house', 'cloud', 'train', 'horse', 'plant', 'bread', 'snake', 'tiger', 'piano'],
      6: ['garden', 'rabbit', 'orange', 'window', 'pencil', 'bridge', 'castle', 'spider', 'rocket', 'forest', 'turtle', 'pirate'],
      7: ['dolphin', 'kitchen', 'blanket', 'picture', 'chicken', 'balloon', 'giraffe', 'diamond', 'monster', 'rainbow', 'captain', 'lantern'],
      8: ['elephant', 'mountain', 'umbrella', 'dinosaur', 'sandwich', 'treasure', 'computer', 'airplane', 'snowball', 'starfish', 'hospital', 'notebook'],
      9: ['chocolate', 'butterfly', 'adventure', 'crocodile', 'telescope', 'pineapple', 'astronaut', 'cardboard', 'spaceship', 'carpenter', 'waterfall', 'blueberry'],
      10: ['strawberry', 'lighthouse', 'motorcycle', 'basketball', 'chandelier', 'watermelon', 'helicopter', 'skateboard', 'toothbrush']
    }
  };
  const FREQ = { cs: 'OEAINSTRVLKDUPMCZYHJBGFXWQ', en: 'ETAOINSRHLDCUMFPGWYBVKXJQZ' };
  const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  const revealedBy = (s, p) => { const w = s.words[String(1 - p)]; return w ? w.map(ch => s.guessed[p].includes(base(ch))) : []; };
  function init(opts, n, prev) {
    const first = prev ? 1 - prev.first : 0;
    return { opts: { len: +opts.len || 6, lang: opts.lang || 'cs', max: +opts.max || 8 }, words: {}, ready: {}, guessed: { 0: [], 1: [] }, miss: [0, 0], tries: { 0: [], 1: [] },
      turn: first, first, last: null, result: null };
  }
  function finishCheck(s, p) {
    if (revealedBy(s, p).every(Boolean)) s.result = { winners: [p], text: bi('uncovered the whole word', 'odkryto celé slovo') };
    if (!s.result && s.miss[p] >= s.opts.max) s.result = { winners: [1 - p], text: bi('the other player was hanged', 'soupeř skončil na šibenici') };
  }
  function act(s0, p, a, v) {
    if (s0.result) return null;
    const s = clone(s0);
    if (a === 'word') { // secret word entry (merged separately online; this path is for bots / pass-and-play)
      if (!valid(v, s.opts.len)) return null;
      s.words[String(p)] = norm(v.trim()); s.ready[String(p)] = true; return s;
    }
    if (!(s.ready['0'] && s.ready['1']) || s.turn !== p) return null;
    const target = s.words[String(1 - p)];
    if (a === 'letter') {
      const L = base(v);
      if (!ALPHA.includes(L) || s.guessed[p].includes(L)) return null;
      s.guessed[p].push(L);
      const hit = target.some(ch => base(ch) === L);
      if (!hit) { s.miss[p]++; s.turn = 1 - p; }
      s.last = { p, kind: 'letter', v: L, hit, n: target.filter(ch => base(ch) === L).length };
      finishCheck(s, p);
      return s;
    }
    if (a === 'guessword') {
      const g = norm(String(v).trim());
      if (g.length !== target.length) return null;
      const ok = g.every((ch, i) => base(ch) === base(target[i]));
      s.tries[p].push(g.join(''));
      if (ok) { target.forEach(ch => { const L = base(ch); if (!s.guessed[p].includes(L)) s.guessed[p].push(L); }); s.last = { p, kind: 'word', v: g.join(''), hit: true }; s.result = { winners: [p], text: bi('guessed the whole word', 'slovo uhodnuto') }; return s; }
      s.miss[p]++; s.turn = 1 - p; s.last = { p, kind: 'word', v: g.join(''), hit: false };
      finishCheck(s, p);
      return s;
    }
    return null;
  }

  /* ---------- drawing ---------- */
  function gallows(misses, max, lost) {
    const parts = Math.min(10, Math.round(misses * 10 / max));
    const P = [
      '<path d="M10 112h70" />', '<path d="M28 112V10" />', '<path d="M28 10h48" />', '<path d="M28 30 48 10" />',
      '<path d="M76 10v14" />', '<circle cx="76" cy="33" r="9" />', '<path d="M76 42v30" />', '<path d="M76 50 62 62" />',
      '<path d="M76 50 90 62" />', '<path d="M76 72 64 94M76 72l12 22" />'];
    return `<svg viewBox="0 0 100 120" class="gallows ${lost ? 'lost' : ''}" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round">
      ${P.map((d, i) => `<g class="${i < parts ? 'on' : 'off'}">${d}</g>`).join('')}</g></svg>`;
  }
  const slots = (letters, show, extraCls) => `<div class="hwslots">${letters.map((ch, i) => `<span class="${show[i] ? 'open' : ''} ${extraCls ? extraCls(i) : ''}">${show[i] ? esc(ch) : ''}</span>`).join('')}</div>`;

  function render(el, s, ctx) {
    const ui = ctx.ui;
    if (ui.rev !== ctx.rev) { ui.rev = ctx.rev; }
    const setup = !(s.ready['0'] && s.ready['1']);
    let need = setup ? (!s.ready['0'] ? 0 : !s.ready['1'] ? 1 : null) : s.turn;
    let me = ctx.local ? ui.revealed : ctx.seat;
    const curtain = ctx.local && !s.result && (ui.revealed == null || (ui.revealed !== need && !ui.justMissed));
    if (ctx.local && s.result) me = null;
    const len = s.opts.len;
    if (curtain) {
      el.innerHTML = `<div class="hm-wrap"><div class="curtain bscurtain"><p>${tr('Pass the device to', 'Předejte zařízení — na řadě je')} <b>${esc(ctx.name(need))}</b></p>
        <p class="muted">${setup ? tr('Time to choose your secret word.', 'Teď zvolíte své tajné slovo.') : tr('Your turn to guess.', 'Jste na řadě s hádáním.')} ${tr("Don't let the other player look!", 'Ať se soupeř nedívá!')}</p>
        <button class="btn big" data-a="reveal">${tr("I'm", 'Jsem')} ${esc(ctx.name(need))}</button></div></div>`;
      el.querySelector('[data-a=reveal]').onclick = () => { ui.revealed = need; ui.justMissed = false; ctx.rerender(); };
      return;
    }
    if (setup && me != null && !s.ready[String(me)]) {
      const val = ui.draft || '';
      const ok = valid(val, len), cnt = norm(val.trim()).length;
      el.innerHTML = `<div class="hm-wrap"><div class="hmsetup">
        <h3>${tr('Choose a secret word', 'Zvolte tajné slovo')}</h3>
        <p class="muted">${tr(`Exactly ${len} letters. Your opponent will try to guess it.`, `Přesně ${len} písmen. Soupeř ho bude hádat.`)}</p>
        <form class="row" id="hmform" autocomplete="off"><input id="hmword" maxlength="${len + 4}" value="${esc(val)}" spellcheck="false" autocapitalize="characters" aria-label="${tr('Secret word', 'Tajné slovo')}">
          <button class="btn" ${ok ? '' : 'disabled'}>${tr('Hide my word', 'Ukrýt slovo')}</button></form>
        <p class="small ${cnt && !ok ? 'warn' : 'muted'}">${cnt ? tr(`${cnt} / ${len} letters`, `${cnt} / ${len} písmen`) : ''}${cnt && !ok && cnt === len ? ' — ' + tr('letters only, please', 'jen písmena, prosím') : ''}</p>
        <button class="link" data-a="rand">${tr('Pick a random word for me', 'Vyberte mi náhodné slovo')}</button>
      </div></div>`;
      const inp = el.querySelector('#hmword');
      inp.focus(); inp.setSelectionRange(val.length, val.length);
      inp.oninput = () => { ui.draft = inp.value; ctx.rerender(); };
      el.querySelector('#hmform').onsubmit = e => { e.preventDefault(); if (!valid(ui.draft || '', len)) return; const w = norm(ui.draft.trim()); ui.draft = ''; if (ctx.local) ui.revealed = null; ctx.merge({ words: { [String(me)]: w }, ready: { [String(me)]: true } }); };
      el.querySelector('[data-a=rand]').onclick = () => { const list = (WORDS[s.opts.lang] || WORDS.en)[len] || []; ui.draft = list[rnd(list.length)] || ''; ctx.rerender(); };
      return;
    }
    if (setup) {
      el.innerHTML = `<div class="hm-wrap"><div class="curtain"><p>${me == null ? tr('The players are choosing their words…', 'Hráči vybírají slova…') : `${tr('Your word is hidden. Waiting for', 'Vaše slovo je ukryté. Čeká se na hráče')} <b>${esc(ctx.name(1 - me))}</b><span class="dots"></span>`}</p></div></div>`;
      return;
    }
    const lastMsg = s.last ? (() => {
      const who = s.last.p === me ? tr('You', 'Vy') : esc(ctx.name(s.last.p));
      if (s.last.kind === 'word') return s.last.hit ? tr(`${who} guessed the word!`, `${who}: slovo uhodnuto!`) : tr(`${who} guessed “${esc(s.last.v)}” — wrong.`, `${who}: „${esc(s.last.v)}“ — špatně.`);
      return s.last.hit ? tr(`${who}: ${s.last.v} — yes (${s.last.n}×), guess again`, `${who}: ${s.last.v} — ano (${s.last.n}×), hádá znovu`) : tr(`${who}: ${s.last.v} — no`, `${who}: ${s.last.v} — ne`);
    })() : `${tr('Starts:', 'Začíná')} ${esc(ctx.name(s.first))}`;
    const board = p => {
      // p = guesser; shows the word of 1-p as p sees it
      const target = s.words[String(1 - p)], rev = revealedBy(s, p), done = !!s.result;
      const showAll = done || (me != null && 1 - p === me);
      return slots(target, target.map((_, i) => rev[i] || showAll), i => rev[i] ? 'hit' : '');
    };
    const myTurn = !s.result && me != null && s.turn === me && ctx.canAct(me) && !(ctx.local && ui.justMissed);
    const viewer = me == null ? 0 : me, opp = 1 - viewer;
    const kb = ALPHA.map(L => {
      const used = s.guessed[viewer].includes(L), hit = used && s.words[String(opp)].some(ch => base(ch) === L);
      return `<button class="key ${used ? (hit ? 'hit' : 'miss') : ''}" data-k="${L}" ${myTurn && !used ? '' : 'disabled'}>${L}</button>`;
    }).join('');
    el.innerHTML = `<div class="hm-wrap">
      <p class="bsmsg">${lastMsg}</p>
      ${s.result ? `<p class="hmreveal">${[0, 1].map(q => `${esc(ctx.name(q))}: <b>${esc(s.words[String(q)].join(''))}</b>`).join(' · ')}</p>` : ''}
      ${ctx.local && ui.justMissed && !s.result ? `<div class="row"><button class="btn sun" data-a="pass">${tr('Done — next up:', 'Hotovo — na řadě je')} ${esc(ctx.name(s.turn))}</button></div>` : ''}
      <div class="hmgrid">
        <section class="hmside main">
          <h4>${me == null ? `${esc(ctx.name(viewer))} ${tr('guesses', 'hádá')}` : tr("Your opponent's word", 'Slovo soupeře')} <small>${tr('mistakes', 'chyby')}: ${s.miss[viewer]} / ${s.opts.max}</small></h4>
          <div class="hmrow">${gallows(s.miss[viewer], s.opts.max, s.result && s.result.winners[0] !== viewer)}${board(viewer)}</div>
          <div class="keys">${kb}</div>
          ${myTurn ? `<form class="row hmguess" id="hmguess" autocomplete="off"><input id="hmg" maxlength="${len + 4}" placeholder="${tr('Guess the whole word…', 'Hádat celé slovo…')}" spellcheck="false"><button class="btn ghost">${tr('Guess word', 'Hádat slovo')}</button></form>
            <p class="muted small">${tr('A wrong word guess counts as a mistake.', 'Špatně uhodnuté slovo se počítá jako chyba.')}</p>` : ''}
        </section>
        <section class="hmside">
          <h4>${me == null ? `${esc(ctx.name(opp))} ${tr('guesses', 'hádá')}` : tr('Your word', 'Vaše slovo')} <small>${tr('their mistakes', 'chyby soupeře')}: ${s.miss[opp]} / ${s.opts.max}</small></h4>
          <div class="hmrow small">${gallows(s.miss[opp], s.opts.max, s.result && s.result.winners[0] !== opp)}${board(opp)}</div>
          <p class="muted small">${tr('Letters they tried', 'Zkoušená písmena')}: ${s.guessed[opp].map(L => `<span class="${s.words[String(viewer)].some(ch => base(ch) === L) ? 'ok' : 'warn'}">${L}</span>`).join(' ') || '—'}</p>
        </section>
      </div></div>`;
    const send = (k, v) => { const n = act(s, me, k, v); if (n) { if (ctx.local && n.turn !== me && !n.result) ui.justMissed = true; ctx.commit(n); } };
    el.querySelector('.hm-wrap').onclick = e => {
      const b = e.target.closest('[data-k]'); if (b && myTurn) { send('letter', b.dataset.k); return; }
      const a = e.target.closest('[data-a=pass]'); if (a) { ui.justMissed = false; ui.revealed = null; ctx.rerender(); }
    };
    const f = el.querySelector('#hmguess');
    if (f) f.onsubmit = e => { e.preventDefault(); const v = el.querySelector('#hmg').value; if (norm(v.trim()).length !== len) { el.querySelector('#hmg').classList.add('bad'); return; } send('guessword', v); };
    ui.key = e => {
      if (!myTurn || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
      const L = base(e.key || ''); if (L.length === 1 && ALPHA.includes(L) && !s.guessed[me].includes(L)) send('letter', L);
    };
  }
  function status(s, ctx) {
    if (!(s.ready['0'] && s.ready['1'])) return { turnSeat: -1, text: tr('Choose your secret words', 'Zvolte tajná slova') };
    return { turnSeat: s.turn, text: `${tr('Guessing:', 'Hádá')} ${ctx.name(s.turn)}` };
  }

  /* ---------- bot ---------- */
  function bot(s, p) {
    if (s.result) return null;
    const lang = s.opts.lang, len = s.opts.len;
    if (!s.ready[String(p)]) { const list = (WORDS[lang] || WORDS.en)[len] || []; const w = list.length ? list[rnd(list.length)] : 'x'.repeat(len); return act(s, p, 'word', w); }
    if (s.turn !== p) return null;
    const target = s.words[String(1 - p)], rev = revealedBy(s, p), g = s.guessed[p];
    const known = target.map((ch, i) => rev[i] ? base(ch) : null);
    const missed = g.filter(L => !target.some(ch => base(ch) === L));
    const cands = ((WORDS[lang] || WORDS.en)[len] || []).map(w => norm(w).map(base)).filter(w =>
      w.length === len && w.every((L, i) => known[i] ? L === known[i] : !g.includes(L)) && !missed.some(L => w.includes(L)));
    const open = rev.filter(x => !x).length;
    if (cands.length === 1 && open >= 2 && Math.random() < 0.85) return act(s, p, 'guessword', cands[0].join(''));
    const left = ALPHA.filter(L => !g.includes(L));
    let pickL;
    if (cands.length && Math.random() > 0.12) {
      const cnt = {}; cands.forEach(w => new Set(w).forEach(L => { if (!g.includes(L)) cnt[L] = (cnt[L] || 0) + 1; }));
      pickL = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
    }
    if (!pickL) pickL = (FREQ[lang] || FREQ.en).split('').find(L => left.includes(L)) || left[0];
    return act(s, p, 'letter', pickL);
  }

  return {
    id: 'hangman', players: [2, 2], draws: false,
    get title() { return tr('Hangman Duel', 'Šibenice'); },
    get tag() { return tr('Words · 2 players', 'Slova · 2 hráči'); },
    get blurb() { return tr('Each of you hides a word of the same length — take turns guessing the other one before you hang.', 'Každý ukryje slovo stejné délky a střídavě hádáte to soupeřovo — dřív, než skončíte na šibenici.'); },
    get options() { return [
      { key: 'len', label: tr('Word length', 'Délka slova'), choices: [4, 5, 6, 7, 8, 9, 10].map(n => [String(n), tr(`${n} letters`, `${n} písmen`)]), def: '6' },
      { key: 'max', label: tr('Mistakes allowed', 'Povolené chyby'), choices: [['6', '6'], ['8', '8'], ['10', '10']], def: '8' },
      { key: 'lang', label: tr('Computer’s words', 'Slova počítače'), choices: [['cs', tr('Czech', 'české')], ['en', tr('English', 'anglické')]], def: LANG === 'cs' ? 'cs' : 'en' }]; },
    seatLabel: (s, p) => `${tr('mistakes', 'chyby')} ${s.miss[p]}/${s.opts.max}`,
    init, render, status, bot,
    toAct(s) { if (s.result) return []; if (!(s.ready['0'] && s.ready['1'])) return [0, 1].filter(p => !s.ready[String(p)]); return [s.turn]; },
    get botNote() { return tr('Picks a word from its own list. When guessing it keeps a list of words that still fit the letters it has seen and tries the letter found in the most of them (falling back on the most common letters of the language); once only one word fits, it usually goes for the whole word.', 'Své slovo vybírá z vlastního seznamu. Při hádání si drží seznam slov, která ještě odpovídají známým písmenům, a zkouší písmeno, které je v nejvíce z nich (jinak nejčastější písmena jazyka); když zbude jediné slovo, obvykle ho rovnou tipne.'); },
    get rules() { return tr(`<p>Both players secretly choose a word with the same number of letters. Then you take turns guessing letters in your <b>opponent's</b> word. A correct letter is revealed everywhere it appears and you <b>guess again</b>; a wrong letter adds a piece to your gallows and the turn passes.</p>
      <p>Letters are matched without accents: guessing <b>S</b> reveals both S and Š, <b>E</b> reveals E, É and Ě, <b>U</b> reveals U, Ú and Ů, and so on — the word always shows its true letters. On your turn you may also guess the whole word; a wrong guess counts as a mistake.</p>
      <p>The first to uncover the other player's word wins. If you reach the mistake limit first, you are hanged and lose. Any word goes — there is no dictionary check — and both words are shown at the end, so everyone can see what they were up against.</p>`,
      `<p>Oba hráči tajně zvolí slovo se stejným počtem písmen. Pak se střídáte v hádání písmen ve slově <b>soupeře</b>. Správné písmeno se odkryje všude, kde ve slově je, a <b>hádáte znovu</b>; špatné písmeno přidá dílek na vaši šibenici a na řadu přijde soupeř.</p>
      <p>Písmena se porovnávají bez diakritiky: <b>S</b> odkryje S i Š, <b>E</b> odkryje E, É i Ě, <b>U</b> odkryje U, Ú i Ů a tak dál — ve slově se vždy ukáže jeho skutečná podoba. Na tahu můžete také hádat celé slovo; špatný tip se počítá jako chyba.</p>
      <p>Vyhrává ten, kdo první odkryje slovo soupeře. Kdo dřív dosáhne limitu chyb, skončí na šibenici a prohrává. Slovník se nekontroluje — platí jakékoli slovo — a na konci hry se obě slova ukážou, takže každý uvidí, s čím se potýkal.</p>`); },
    _test: { init, act, base, valid, WORDS, bot, revealedBy }
  };
})();

/* ===================== ŽOLÍKY (Czech rummy) ===================== */
GAMES.zoliky = (() => {
  const { isJ, rank, suit } = FR;
  const runVal = r => r === 1 ? 1 : r === 14 ? 11 : r >= 11 ? 10 : r;
  const setVal = r => r === 1 ? 11 : r >= 11 ? 10 : r;
  const handVal = c => isJ(c) ? 50 : setVal(rank(c));

  // validate a meld; returns {type, r|s, lo, hi, cards:[{c, r, s}]} or null
  function makeMeld(cards) {
    if (cards.length < 3) return null;
    const nat = cards.filter(c => !isJ(c)), jk = cards.filter(isJ);
    if (nat.length < 2) return null;
    const r0 = rank(nat[0]);
    if (nat.every(c => rank(c) === r0) && cards.length <= 4) {
      const suits = nat.map(suit);
      if (new Set(suits).size === suits.length) {
        const free = [0, 1, 2, 3].filter(x => !suits.includes(x));
        return { type: 'set', r: r0, cards: nat.map(c => ({ c, r: r0, s: suit(c) })).concat(jk.map((c, i) => ({ c, r: r0, s: free[i] ?? -1 }))) };
      }
    }
    const s0 = suit(nat[0]);
    if (!nat.every(c => suit(c) === s0)) return null;
    for (const aceHigh of [false, true]) {
      const rs = nat.map(c => rank(c) === 1 && aceHigh ? 14 : rank(c));
      if (new Set(rs).size !== rs.length) continue;
      const lo = Math.min(...rs), hi = Math.max(...rs), n = cards.length;
      if (hi - lo + 1 > n) continue;
      let extra = n - (hi - lo + 1), L = lo, H = hi;
      while (extra > 0 && H < 14 && !(L === 1 && H === 13)) { H++; extra--; }
      while (extra > 0 && L > 1 && !(H === 14 && L === 2)) { L--; extra--; }
      if (extra > 0) continue;
      const by = new Map(nat.map((c, i) => [rs[i], c])), jq = jk.slice(), seq = [];
      for (let r = L; r <= H; r++) seq.push(by.has(r) ? { c: by.get(r), r, s: s0 } : { c: jq.shift(), r, s: s0 });
      return { type: 'run', s: s0, lo: L, hi: H, cards: seq };
    }
    return null;
  }
  const meldValue = m => m.type === 'set' ? setVal(m.r) * m.cards.length : m.cards.reduce((a, x) => a + runVal(x.r), 0);
  const pureRun = m => m.type === 'run' && !m.cards.some(x => isJ(x.c));
  function tryAdd(m, c) {
    const nm = makeMeld(m.cards.map(x => x.c).concat(c));
    if (!nm || nm.type !== m.type || (m.type === 'set' ? nm.r !== m.r : nm.s !== m.s)) return null;
    return nm;
  }
  function trySwap(m, c) {
    if (isJ(c)) return null;
    for (const x of m.cards) if (isJ(x.c)) {
      const nm = makeMeld(m.cards.map(y => y.c).filter(y => y !== x.c).concat(c));
      if (nm && nm.type === m.type && nm.cards.length === m.cards.length && (m.type === 'set' ? nm.r === m.r : nm.s === m.s && nm.lo === m.lo && nm.hi === m.hi)) return { nm, joker: x.c };
    }
    return null;
  }

  /* ---------- flow ---------- */
  function deal(s) {
    const deck = FR.shuffle(FR.deck(2, true));
    s.hands = [...Array(s.n)].map(() => deck.splice(0, 12));
    s.turn = (s.dealer + 1) % s.n;
    s.hands[s.turn].push(deck.pop());           // the starting player gets 13 cards and doesn't draw
    s.discard = []; s.stock = deck;
    s.table = []; s.laid = Array(s.n).fill(false); s.phase = 'play'; s.took = null; s.mustUse = null; s.last = null; s.show = null; s.nextId = 1;
    return s;
  }
  function init(opts, n, prev) {
    const s = { opts: { first: opts.first || 'pure', limit: +opts.limit || 0 }, n, scores: Array(n).fill(0), round: 1,
      dealer: prev ? (prev.firstDealer + 1) % n : n - 1, result: null };
    s.firstDealer = s.dealer;
    return deal(s);
  }
  function refill(s) {
    if (s.stock.length || s.discard.length < 2) return;
    const t = s.discard.pop(); s.stock = FR.shuffle(s.discard); s.discard = [t];
  }
  function endRound(s, out) {
    s.phase = 'show';
    const pen = s.hands.map((h, p) => p === out ? 0 : h.reduce((a, c) => a + handVal(c), 0));
    pen.forEach((v, p) => s.scores[p] += v);
    s.show = { out, pen };
    if (!s.opts.limit || s.scores.some(v => v >= s.opts.limit)) {
      const lo = Math.min(...s.scores);
      s.result = { winners: [...Array(s.n).keys()].filter(p => s.scores[p] === lo), text: s.opts.limit ? bi(`fewest penalty points (${lo})`, `nejméně trestných bodů (${lo})`) : bi('out of cards first', 'bez karet jako první') };
    }
    return s;
  }
  function act(s0, p, a, arg) {
    const s = clone(s0);
    if (a === 'next') { if (s.phase !== 'show' || s.result) return null; s.round++; s.dealer = (s.dealer + 1) % s.n; return deal(s); }
    if (s.phase === 'show' || s.result || s.turn !== p) return null;
    const h = s.hands[p];
    const remove = cs => { for (const c of cs) { const i = h.indexOf(c); if (i < 0) return false; h.splice(i, 1); } return true; };
    if (s.phase === 'draw') {
      if (a === 'stock') { refill(s); if (!s.stock.length) return null; const c = s.stock.pop(); h.push(c); s.phase = 'play'; s.took = null; s.last = { k: 'stock', p }; return s; }
      if (a === 'take') { if (!s.discard.length) return null; const c = s.discard.pop(); h.push(c); s.phase = 'play'; s.took = c; s.mustUse = c; s.last = { k: 'take', p, c }; return s; }
      return null;
    }
    if (a === 'untake') { if (s.mustUse == null || !h.includes(s.mustUse)) return null; h.splice(h.indexOf(s.mustUse), 1); s.discard.push(s.mustUse); s.mustUse = null; s.took = null; s.phase = 'draw'; return s; }
    if (a === 'laydown') {
      if (s.laid[p] || !Array.isArray(arg) || !arg.length) return null;
      const all = arg.flat();
      if (new Set(all).size !== all.length || !all.every(c => h.includes(c))) return null;
      const melds = arg.map(makeMeld);
      if (melds.some(m => !m)) return null;
      const total = melds.reduce((x, m) => x + meldValue(m), 0);
      if (total < 42) return null;
      if (s.opts.first === 'pure' && !melds.some(pureRun)) return null;
      if (s.mustUse != null && !all.includes(s.mustUse)) return null;
      remove(all);
      melds.forEach(m => s.table.push(Object.assign({ id: s.nextId++, owner: p }, m)));
      s.laid[p] = true; s.mustUse = null; s.last = { k: 'laydown', p, v: total };
      if (!h.length) return endRound(s, p);
      return s;
    }
    if (!s.laid[p]) { if (a !== 'discard') return null; }
    if (a === 'meld') {
      const m = makeMeld(arg || []); if (!m || !arg.every(c => h.includes(c))) return null;
      remove(arg); if (arg.includes(s.mustUse)) s.mustUse = null; s.table.push(Object.assign({ id: s.nextId++, owner: p }, m)); s.last = { k: 'meld', p };
      if (!h.length) return endRound(s, p);
      return s;
    }
    if (a === 'layoff' || a === 'swap') {
      const { id, c } = arg || {}; const mi = s.table.findIndex(m => m.id === id); if (mi < 0 || !h.includes(c)) return null;
      const m = s.table[mi];
      if (a === 'layoff') { const nm = tryAdd(m, c); if (!nm) return null; remove([c]); s.table[mi] = Object.assign({ id: m.id, owner: m.owner }, nm); s.last = { k: 'layoff', p, c }; }
      else { const r = trySwap(m, c); if (!r) return null; remove([c]); h.push(r.joker); s.table[mi] = Object.assign({ id: m.id, owner: m.owner }, r.nm); s.last = { k: 'swap', p, c }; }
      if (c === s.mustUse) s.mustUse = null;
      if (!h.length) return endRound(s, p);
      return s;
    }
    if (a === 'discard') {
      const c = arg;
      if (!h.includes(c) || (c === s.took && h.length > 1) || s.mustUse != null) return null;
      remove([c]); s.discard.push(c); s.last = { k: 'discard', p, c };
      if (!h.length) return endRound(s, p);
      s.turn = (p + 1) % s.n; s.phase = 'draw'; s.took = null;
      return s;
    }
    return null;
  }

  /* ---------- best melds in a hand (bot + hints) ---------- */
  function bestMelds(hand) {
    const idx = hand.map((c, i) => i), jokers = idx.filter(i => isJ(hand[i])), nat = idx.filter(i => !isJ(hand[i]));
    const cands = [];
    // sets
    for (let r = 1; r <= 13; r++) {
      const bySuit = {}; nat.forEach(i => { if (rank(hand[i]) === r && bySuit[suit(hand[i])] == null) bySuit[suit(hand[i])] = i; });
      const ids = Object.values(bySuit);
      for (let m = 1; m < (1 << ids.length); m++) {
        const pick = ids.filter((_, k) => (m >> k) & 1);
        if (pick.length < 2) continue;
        for (let j = 0; j <= Math.min(jokers.length, 4 - pick.length); j++) if (pick.length + j >= 3) cands.push({ nat: pick, j });
      }
    }
    // runs
    for (let s = 0; s < 4; s++) for (const aceHigh of [false, true]) {
      const at = {}; nat.forEach(i => { if (suit(hand[i]) !== s) return; let r = rank(hand[i]); if (r === 1 && aceHigh) r = 14; if (at[r] == null) at[r] = i; });
      for (let lo = aceHigh ? 2 : 1; lo <= 12; lo++) for (let hi = lo + 2; hi <= (aceHigh ? 14 : 13); hi++) {
        const pick = [], miss = [];
        for (let r = lo; r <= hi; r++) (at[r] != null ? pick : miss).push(at[r] != null ? at[r] : r);
        if (miss.length > jokers.length) break;
        if (pick.length >= 2) cands.push({ nat: pick, j: miss.length });
      }
    }
    cands.forEach(c => c.mask = c.nat.reduce((a, i) => a | (1 << i), 0));
    const memo = new Map();
    const f = (mask, jl) => { // returns {pen, picks}
      const key = mask * 8 + jl;
      if (memo.has(key)) return memo.get(key);
      const natLeft = nat.filter(i => (mask >> i) & 1);
      if (!natLeft.length) { const r = { pen: jl * 50, picks: [] }; memo.set(key, r); return r; }
      const li = natLeft[0], bit = 1 << li;
      const r1 = f(mask & ~bit, jl);
      let best = { pen: r1.pen + handVal(hand[li]), picks: r1.picks };
      for (const c of cands) if ((c.mask & bit) && (c.mask & mask) === c.mask && c.j <= jl) {
        const r = f(mask & ~c.mask, jl - c.j);
        if (r.pen < best.pen) best = { pen: r.pen, picks: [c].concat(r.picks) };
      }
      memo.set(key, best); return best;
    };
    const res = f(nat.reduce((a, i) => a | (1 << i), 0), jokers.length);
    let jq = jokers.slice();
    const melds = res.picks.map(c => c.nat.map(i => hand[i]).concat(jq.splice(0, c.j).map(i => hand[i])));
    return { melds: melds.filter(m => makeMeld(m)), pen: res.pen };
  }

  /* ---------- rendering ---------- */
  const meldHTML = (m, click, small = true) => `<div class="zm ${m.type} ${click ? 'live' : ''}" ${click ? `data-m="${m.id}" role="button" tabindex="0"` : ''}>${m.cards.map(x => FR.card(x.c, small ? 'sm' : '', '', isJ(x.c) ? { r: x.r, s: x.s } : null)).join('')}</div>`;
  function render(el, s, ctx) {
    const ui = ctx.ui;
    if (ui.rev !== ctx.rev) { ui.rev = ctx.rev; ui.sel = []; }
    if (ui.round !== s.round) { ui.round = s.round; ui.staged = []; ui.revealed = null; ui.sort = ui.sort || 'rank'; }
    const showing = s.phase === 'show';
    let me = ctx.local ? ui.revealed : ctx.seat;
    const curtain = ctx.local && !showing && ui.revealed !== s.turn;
    if (ctx.local && showing) me = null;
    const myTurn = !showing && me != null && s.turn === me && ctx.canAct(me) && !curtain;
    const staged = ui.staged || [];
    const stagedCards = staged.flat();
    const hand = me != null ? FR.sortHand(s.hands[me].filter(c => !stagedCards.includes(c)), ui.sort) : [];
    const sel = ui.sel.filter(c => hand.includes(c));
    const top = s.discard[s.discard.length - 1];
    const laid = me != null && s.laid[me];
    const seatBox = p => `<div class="pseat ${p === s.turn && !showing ? 'now' : ''}">${ctx.chip(p, '', p === s.turn && !showing)}
      <div class="opphand">${showing ? s.hands[p].map(c => FR.card(c, 'xs')).join('') : s.hands[p].map(() => FR.card(null, 'xs')).join('')}</div>
      <small>${tr('cards', 'karet')}: ${s.hands[p].length} · ${s.laid[p] ? tr('laid down', 'vyloženo') : tr('not laid down', 'nevyloženo')} · ${tr('penalty', 'trestné body')}: ${s.scores[p]}</small></div>`;
    const others = [...Array(s.n).keys()].filter(p => p !== me);
    let center = '', mine = '';
    if (showing) {
      const sh = s.show;
      center = `<div class="ginshow"><h3>${tr(`${esc(ctx.name(sh.out))} went out!`, `${esc(ctx.name(sh.out))} je bez karet!`)}</h3>
        <table class="mtab">${[...Array(s.n).keys()].map(p => `<tr><td>${esc(ctx.name(p))}</td><td>${p === sh.out ? tr('out', 'bez karet') : s.hands[p].map(c => FR.card(c, 'xs')).join('')}</td><td>+${sh.pen[p]}</td><td><b>${s.scores[p]}</b></td></tr>`).join('')}</table>
        ${!s.result && (ctx.seat != null || ctx.local) ? `<button class="btn" data-a="next">${tr('Deal next round', 'Rozdat další kolo')}</button>` : ''}</div>`;
    } else {
      const canDraw = myTurn && s.phase === 'draw';
      const stVal = staged.reduce((a, m) => a + meldValue(makeMeld(m)), 0), stPure = staged.some(m => pureRun(makeMeld(m)));
      let prompt;
      if (!myTurn) prompt = `${tr('Turn:', 'Na tahu:')} ${esc(ctx.name(s.turn))}<span class="dots"></span>`;
      else if (s.phase === 'draw') prompt = tr('Draw from the stock' + (laid ? ' or take the top discard' : '') + '.', 'Lízněte si z balíčku' + (laid ? ', nebo vezměte horní odhozenou kartu' : '') + '.') + ' ' + (laid ? tr('(If you take the discard, you must use it this turn.)', '(Když vezmete odhozenou kartu, musíte ji v tomto tahu použít.)') : tr('(Before laying down you may take the discard only to use it in your first lay-down.)', '(Před vyložením smíte vzít odhozenou kartu jen tehdy, když ji hned použijete při vyložení.)'));
      else if (!laid) prompt = tr(`Build melds worth at least 42${s.opts.first === 'pure' ? ', including a pure run (no joker)' : ''}, or discard to end your turn.`, `Sestavte kombinace za aspoň 42 bodů${s.opts.first === 'pure' ? ' včetně čisté postupky (bez žolíka)' : ''}, nebo odhoďte kartu a ukončete tah.`);
      else if (s.mustUse != null) prompt = tr('Use the card you took from the discards (highlighted) — meld it or lay it off — then discard. Or put it back and draw from the stock.', 'Použijte kartu, kterou jste vzali z odhozených (zvýrazněná) — vyložte ji nebo přiložte — a pak odhoďte. Nebo ji vraťte a lízněte si z balíčku.');
      else prompt = tr('Meld, lay off on any meld (select a card, then tap the meld) or swap a joker — then discard.', 'Vykládejte, přikládejte k jakékoli kombinaci (vyberte kartu a klepněte na kombinaci) nebo vyměňte žolíka — pak odhoďte kartu.');
      center = `<div class="piles">
        <button class="pile ${canDraw ? 'live' : ''}" data-a="stock" ${canDraw ? '' : 'disabled'}>${FR.card(null)}<span>${tr('left', 'zbývá')}: ${s.stock.length}</span></button>
        <button class="pile ${canDraw && top != null ? 'live' : ''}" data-a="take" ${canDraw && top != null ? '' : 'disabled'}>${top != null ? FR.card(top) : '<div class="card empty"></div>'}<span>${tr('Discards', 'Odhozené')}</span></button>
        <div class="prompt"><p>${prompt}</p>
          ${myTurn && s.mustUse != null ? `<button class="btn sm ghost" data-a="untake">${tr('Put it back and draw from the stock', 'Vrátit kartu a líznout si z balíčku')}</button>` : ''}
        </div></div>
        ${staged.length ? `<div class="staged"><p><b>${tr('First lay-down', 'První vyložení')}:</b> ${stVal} / 42 ${s.opts.first === 'pure' ? (stPure ? '· ' + tr('pure run ✓', 'čistá postupka ✓') : '· ' + tr('needs a pure run', 'chybí čistá postupka')) : ''}</p>
          <div class="zmelds">${staged.map((m, i) => `<div class="zm stg" data-st="${i}" role="button" tabindex="0" title="${tr('Tap to take back', 'Klepnutím vrátíte')}">${makeMeld(m).cards.map(x => FR.card(x.c, 'sm', '', isJ(x.c) ? x : null)).join('')}<small>${meldValue(makeMeld(m))}</small></div>`).join('')}</div>
          <div class="row"><button class="btn hot" data-a="laydown" ${stVal >= 42 && (s.opts.first !== 'pure' || stPure) ? '' : 'disabled'}>${tr('Lay down', 'Vyložit')}</button><button class="btn sm ghost" data-a="unstage">${tr('Take all back', 'Vrátit vše')}</button></div></div>` : ''}`;
    }
    if (curtain) mine = `<div class="curtain"><p>${tr('Pass the device to', 'Předejte zařízení — na řadě je')} <b>${esc(ctx.name(s.turn))}</b></p><button class="btn" data-a="reveal">${tr("I'm", 'Jsem')} ${esc(ctx.name(s.turn))} — ${tr('show my cards', 'ukázat moje karty')}</button></div>`;
    else if (me != null && !showing) {
      const selMeld = sel.length >= 3 ? makeMeld(sel) : null;
      mine = `<p class="mylabel">${ctx.chip(me, laid ? tr('laid down', 'vyloženo') : '', myTurn)} <small>${tr('penalty', 'trestné body')}: ${s.scores[me]}</small></p>
        <div class="myhand" style="--n:${hand.length}">${hand.map(c => FR.card(c, [sel.includes(c) ? 'up' : '', c === s.took ? 'new' : ''].join(' '), `data-c="${c}" role="button" tabindex="0"`)).join('')}</div>
        <div class="handbar"><p class="muted small">${sel.length ? (selMeld ? `${tr('Selected meld', 'Vybraná kombinace')}: ${meldValue(selMeld)} ${tr('pts', 'b.')}` : sel.length >= 3 ? tr('Not a valid meld', 'Neplatná kombinace') : tr(`${sel.length} selected`, `vybráno: ${sel.length}`)) : ''}</p>
        <div class="row"><span class="muted small">${tr('Sort', 'Seřadit')}</span><button class="btn sm ghost" data-sort="rank">${tr('Rank', 'Hodnota')}</button><button class="btn sm ghost" data-sort="suit">${tr('Suit', 'Barva')}</button>
          ${myTurn && s.phase === 'play' ? `<button class="btn" data-a="meld" ${selMeld ? '' : 'disabled'}>${laid ? tr('Meld', 'Vyložit') : tr('Add to lay-down', 'Přidat k vyložení')}</button>
            <button class="btn ghost" data-a="discard" ${sel.length === 1 && !staged.length && s.mustUse == null ? '' : 'disabled'}>${tr('Discard', 'Odhodit')}</button>` : ''}</div></div>`;
    }
    el.innerHTML = `<div class="felt zfelt">
      <div class="seats">${(me == null ? [...Array(s.n).keys()] : others).map(seatBox).join('')}</div>
      <div class="ztable">${s.table.length ? s.table.map(m => meldHTML(m, myTurn && laid && s.phase === 'play' && sel.length === 1)).join('') : `<p class="muted small">${tr('No melds on the table yet', 'Na stole zatím nejsou žádné kombinace')}</p>`}</div>
      ${center}
      <div class="mine">${mine}</div>
      <p class="muted small">${tr('Round', 'Kolo')} ${s.round} · ${tr('dealer', 'rozdává')}: ${esc(ctx.name(s.dealer))}${s.opts.limit ? ` · ${tr('game ends at', 'hra končí při')} ${s.opts.limit} ${tr('penalty points', 'trestných bodech')}` : ''}</p>
    </div>`;
    const commit = n => { if (n) { if (ctx.local && n.turn !== me) ui.revealed = null; ctx.commit(n); return true; } return false; };
    el.querySelector('.felt').onclick = e => {
      const so = e.target.closest('[data-sort]'); if (so) { ui.sort = so.dataset.sort; ctx.rerender(); return; }
      const a = e.target.closest('[data-a]');
      if (a) {
        const k = a.dataset.a;
        if (k === 'reveal') { ui.revealed = s.turn; ctx.rerender(); return; }
        if (k === 'next') { commit(act(s, 0, 'next')); return; }
        if (!myTurn) return;
        if (k === 'stock' || k === 'take' || k === 'untake') { commit(act(s, me, k)); return; }
        if (k === 'meld') {
          if (!laid) { ui.staged = staged.concat([sel]); ui.sel = []; ctx.rerender(); return; }
          if (commit(act(s, me, 'meld', sel))) ui.sel = []; return;
        }
        if (k === 'unstage') { ui.staged = []; ctx.rerender(); return; }
        if (k === 'laydown') { if (commit(act(s, me, 'laydown', staged))) ui.staged = []; return; }
        if (k === 'discard') { commit(act(s, me, 'discard', sel[0])); return; }
      }
      const st = e.target.closest('[data-st]'); if (st) { ui.staged = staged.filter((_, i) => i !== +st.dataset.st); ctx.rerender(); return; }
      const m = e.target.closest('[data-m]');
      if (m && myTurn && sel.length === 1) {
        const id = +m.dataset.m;
        if (!commit(act(s, me, 'layoff', { id, c: sel[0] }))) commit(act(s, me, 'swap', { id, c: sel[0] }));
        return;
      }
      const cd = e.target.closest('[data-c]');
      if (cd && me != null) { const c = +cd.dataset.c; ui.sel = sel.includes(c) ? sel.filter(x => x !== c) : sel.concat(c); ctx.rerender(); }
    };
    el.querySelectorAll('[data-c],[data-m],[data-st]').forEach(c => c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); } });
  }
  function status(s, ctx) {
    if (s.phase === 'show') return { turnSeat: -1, text: s.result ? tr('Game over', 'Konec hry') : tr('Round over', 'Kolo skončilo') };
    return { turnSeat: s.turn, text: `${tr('Turn:', 'Na tahu:')} ${ctx.name(s.turn)}` };
  }

  /* ---------- bot ---------- */
  function bot(s, p) {
    if (s.result || s.phase === 'show' || s.turn !== p) return null;
    let st = s;
    const h0 = () => st.hands[p];
    const step = (a, arg) => { const n = act(st, p, a, arg); if (n) st = n; return !!n; };
    const canLay = melds => { const ms = melds.map(makeMeld); return ms.reduce((x, m) => x + meldValue(m), 0) >= 42 && (st.opts.first !== 'pure' || ms.some(pureRun)); };
    if (st.phase === 'draw') {
      const top = st.discard[st.discard.length - 1];
      let took = false;
      if (top != null) {
        if (st.laid[p]) {
          const before = bestMelds(h0()).pen, after = bestMelds(h0().concat(top)).pen;
          if (after < before - 3 || st.table.some(m => tryAdd(m, top))) took = step('take');
        } else {
          const bm = bestMelds(h0().concat(top));
          if (bm.melds.some(m => m.includes(top)) && canLay(bm.melds)) took = step('take');
        }
      }
      if (!took && !step('stock')) return null;
    }
    // lay down / meld
    const bm = bestMelds(h0());
    if (!st.laid[p]) {
      if (bm.melds.length && canLay(bm.melds) && (st.mustUse == null || bm.melds.flat().includes(st.mustUse)) && h0().length - bm.melds.flat().length >= 0) step('laydown', bm.melds);
      if (st.mustUse != null) { step('untake'); step('stock'); }
    } else for (const m of bm.melds) step('meld', m);
    if (st.phase === 'show') return st;
    if (st.laid[p]) {
      let again = true;
      while (again && h0().length > 1) {
        again = false;
        for (const c of h0().slice()) {
          if (isJ(c) && h0().length > 2) continue;
          const m = st.table.find(m => tryAdd(m, c));
          if (m && step('layoff', { id: m.id, c })) { again = true; break; }
          const sw = st.table.find(m => trySwap(m, c));
          if (sw && step('swap', { id: sw.id, c })) { again = true; break; }
        }
        if (again) { const b2 = bestMelds(h0()); for (const m of b2.melds) step('meld', m); }
      }
      if (st.phase === 'show') return st;
      if (st.mustUse != null && h0().includes(st.mustUse)) {
        const mu = st.mustUse, m = st.table.find(m => tryAdd(m, mu));
        if (!(m && step('layoff', { id: m.id, c: mu }))) { step('untake'); step('stock'); }
        if (st.phase === 'show') return st;
      }
    }
    // discard: highest-penalty card that isn't part of a planned meld and can't be laid off
    const keep = new Set(bestMelds(h0()).melds.flat());
    const options = h0().filter(c => c !== st.took || h0().length === 1);
    const pool = options.filter(c => !keep.has(c) && !isJ(c));
    const near = c => h0().some(d => d !== c && !isJ(d) && ((rank(d) === rank(c) && suit(d) !== suit(c)) || (suit(d) === suit(c) && Math.abs(rank(d) - rank(c)) <= 2)));
    const choice = (pool.length ? pool : options).slice().sort((a, b) => (near(a) - near(b)) || handVal(b) - handVal(a))[0];
    step('discard', choice);
    return st;
  }

  return {
    id: 'zoliky', players: [2, 5], ownScores: true, draws: false,
    get title() { return tr('Žolíky (Rummy)', 'Žolíky'); },
    get tag() { return tr('Cards · 2–5 players', 'Karty · 2–5 hráčů'); },
    get blurb() { return tr('Czech rummy with two decks and four jokers: lay down 42 points, then lay off and swap jokers.', 'Česká klasika se dvěma balíčky a čtyřmi žolíky: vyložte 42 bodů, pak přikládejte a měňte žolíky.'); },
    get options() { return [
      { key: 'first', label: tr('First lay-down (42 points)', 'První vyložení (42 bodů)'), choices: [['pure', tr('Must include a pure run', 'Musí obsahovat čistou postupku')], ['any', tr('Any melds', 'Libovolné kombinace')]], def: 'pure' },
      { key: 'limit', label: tr('Game length', 'Délka hry'), choices: [['0', tr('One round', 'Jedno kolo')], ['300', tr('Until 300 penalty points', 'Do 300 trestných bodů')], ['500', tr('Until 500 penalty points', 'Do 500 trestných bodů')]], def: '300' }]; },
    init, render, status, bot,
    toAct: s => s.result || s.phase === 'show' ? [] : [s.turn],
    get botNote() { return tr('Finds the best way to split its hand into sets and runs. It lays down as soon as it has 42 points (with a pure run if required), then melds, lays off and swaps jokers whenever it can. It takes the discard only when it clearly helps, and throws away high, isolated cards first — never a joker.', 'Hledá nejlepší rozdělení ruky na skupiny a postupky. Vyloží, jakmile má 42 bodů (s čistou postupkou, pokud se vyžaduje), pak vykládá, přikládá a mění žolíky, kdykoli to jde. Odhozenou kartu bere jen tehdy, když mu opravdu pomůže, a jako první odhazuje vysoké osamocené karty — nikdy žolíka.'); },
    get rules() { return tr(`<p>Two decks with four jokers. Everyone gets 12 cards; the player after the dealer gets 13 and starts without drawing. On your turn draw a card from the stock (or take the top discard), then make your moves and end by discarding one card.</p>
      <p><b>Melds:</b> sets of 3–4 cards of one rank in different suits, and runs of 3+ cards in one suit (the ace can be low A-2-3 or high Q-K-A, not both). Jokers are wild; every meld needs at least two natural cards. <b>First lay-down:</b> melds worth at least <b>42 points</b> (number cards face value, J/Q/K 10, ace 11 — or 1 in A-2-3; a joker counts as the card it replaces)${''}, depending on the option also including a <b>pure run</b> without a joker. If you take the discard you must use it in the same turn — before you have laid down, as part of that lay-down; after that, in a meld or laid off on the table.</p>
      <p>After laying down you can add cards to any meld on the table and swap a joker for the real card it stands for. The first player to get rid of all cards ends the round; everyone else scores penalty points for the cards left in hand (joker 50, ace 11, J/Q/K 10, others face value). The lowest total wins.</p>`,
      `<p>Hraje se se dvěma balíčky a čtyřmi žolíky. Každý dostane 12 karet, hráč po rozdávajícím 13 a začíná bez líznutí. Na tahu si líznete kartu z balíčku (nebo vezmete horní odhozenou), provedete své tahy a tah ukončíte odhozením jedné karty.</p>
      <p><b>Kombinace:</b> skupiny 3–4 karet stejné hodnoty v různých barvách a postupky aspoň 3 karet v jedné barvě (eso může být dole A-2-3 nebo nahoře Q-K-A, ne obojí). Žolíci zastoupí libovolnou kartu; každá kombinace musí mít aspoň dvě pravé karty. <b>První vyložení:</b> kombinace v hodnotě aspoň <b>42 bodů</b> (číselné karty podle hodnoty, J/Q/K 10, eso 11 — v postupce A-2-3 jen 1; žolík má hodnotu karty, kterou zastupuje), podle nastavení včetně <b>čisté postupky</b> bez žolíka. Kdo vezme odhozenou kartu, musí ji v tomtéž tahu použít — před prvním vyložením jako jeho součást, potom v kombinaci nebo přiložením ke stolu.</p>
      <p>Po vyložení můžete přikládat karty ke všem kombinacím na stole a vyměnit žolíka za pravou kartu, kterou zastupuje. Kdo se první zbaví všech karet, ukončí kolo; ostatním se počítají trestné body za karty v ruce (žolík 50, eso 11, J/Q/K 10, ostatní podle hodnoty). Vyhrává nejnižší součet.</p>`); },
    _test: { init, act, makeMeld, meldValue, tryAdd, trySwap, bestMelds, bot }
  };
})();

/* ===================== KANASTA (2 players, or 4 in partnerships) ===================== */
GAMES.kanasta = (() => {
  const { isJ, rank, suit, red } = FR;
  const wild = c => isJ(c) || rank(c) === 2;
  const red3 = c => !isJ(c) && rank(c) === 3 && red(c);
  const black3 = c => !isJ(c) && rank(c) === 3 && !red(c);
  const val = c => isJ(c) ? 50 : (rank(c) === 2 || rank(c) === 1) ? 20 : rank(c) >= 8 ? 10 : 5;
  const RANKS = [1, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
  const minNeed = sc => sc < 0 ? 15 : sc < 1500 ? 50 : sc < 3000 ? 90 : 120;
  const teamOf = (s, p) => s.n === 4 ? p % 2 : p;
  const members = (s, t) => s.n === 4 ? [t, t + 2] : [t];
  const isCanasta = m => m.length >= 7;
  const natural = m => !m.some(wild);
  const needCanastas = s => s.n === 2 ? 2 : 1;
  const canastas = (s, t) => Object.values(s.melds[t]).filter(isCanasta).length;
  // a meld for one rank: >= 3 cards, >= 2 natural, <= 3 wild, naturals all of that rank
  function meldOK(cards, r) {
    const nat = cards.filter(c => !wild(c)), w = cards.length - nat.length;
    return cards.length >= 3 && nat.length >= 2 && w <= 3 && nat.every(c => rank(c) === r) && RANKS.includes(r);
  }
  const rankOf = cards => { const n = cards.find(c => !wild(c)); return n == null ? null : rank(n); };

  function drawCards(s, p, k) {
    const t = teamOf(s, p);
    for (let i = 0; i < k; i++) {
      if (!s.stock.length) return false;
      let c = s.stock.pop();
      while (red3(c)) { s.red3[t].push(c); if (!s.stock.length) return false; c = s.stock.pop(); }
      s.hands[p].push(c);
    }
    return true;
  }
  function deal(s) {
    const deck = FR.shuffle(FR.deck(2, true));
    s.stock = deck; s.hands = [...Array(s.n)].map(() => []); s.red3 = [[], []]; s.melds = [{}, {}]; s.initDone = [false, false];
    const per = s.n === 2 ? 15 : 11;
    for (let p = 0; p < s.n; p++) drawCards(s, p, per);
    let up = s.stock.pop(); s.pile = [up]; s.frozen = false;
    while (wild(up) || red3(up)) { if (wild(up)) s.frozen = true; up = s.stock.pop(); s.pile.push(up); }
    s.turn = (s.dealer + 1) % s.n; s.phase = 'draw'; s.last = null; s.show = null; s.wentDown = false;
    return s;
  }
  function init(opts, n, prev) {
    const s = { opts: { target: +opts.target || 5000 }, n, scores: [0, 0], round: 1, dealer: prev ? (prev.firstDealer + 1) % n : n - 1, result: null };
    s.firstDealer = s.dealer;
    return deal(s);
  }
  function endRound(s, out) {
    s.phase = 'show';
    const det = [0, 1].map(t => {
      const melded = Object.values(s.melds[t]).flat().reduce((a, c) => a + val(c), 0);
      const bonus = Object.values(s.melds[t]).filter(isCanasta).reduce((a, m) => a + (natural(m) ? 500 : 300), 0);
      const r3n = s.red3[t].length, r3 = (r3n === 4 ? 800 : r3n * 100) * (s.initDone[t] ? 1 : -1);
      const goOut = out != null && teamOf(s, out) === t ? (s.concealed ? 200 : 100) : 0;
      const hand = members(s, t).reduce((a, p) => a + s.hands[p].reduce((x, c) => x + val(c), 0), 0);
      return { melded, bonus, r3, goOut, hand, total: melded + bonus + r3 + goOut - hand };
    });
    det.forEach((d, t) => s.scores[t] += d.total);
    s.show = { out, det };
    const hi = Math.max(...s.scores);
    if (hi >= s.opts.target) {
      const t = s.scores[0] >= s.scores[1] ? 0 : 1;
      s.result = { winners: members(s, t), text: bi(`${s.scores[t]} points`, pts(s.scores[t])) };
    }
    return s;
  }
  // can player p empty their hand now?
  const mayGoOut = (s, p) => canastas(s, teamOf(s, p)) >= needCanastas(s);
  function addMelds(s, t, list) { // list of card arrays; each forms or extends a meld; returns false if invalid
    const M = clone(s.melds[t]);
    for (const cards of list) {
      const r = cards.r != null ? cards.r : rankOf(cards);
      if (r == null) return false;
      const all = (M[r] || []).concat(cards);
      if (!meldOK(all, r)) return false;
      M[r] = all;
    }
    s.melds[t] = M; return true;
  }
  function act(s0, p, a, arg) {
    const s = clone(s0);
    if (a === 'next') { if (s.phase !== 'show' || s.result) return null; s.round++; s.dealer = (s.dealer + 1) % s.n; return deal(s); }
    if (s.phase === 'show' || s.result || s.turn !== p) return null;
    const h = s.hands[p], t = teamOf(s, p);
    const take = cs => { const cp = cs.slice(); for (const c of cp) { const i = h.indexOf(c); if (i < 0) return false; h.splice(i, 1); } return true; };
    const has = cs => { const tmp = h.slice(); return cs.every(c => { const i = tmp.indexOf(c); if (i < 0) return false; tmp.splice(i, 1); return true; }); };
    if (s.phase === 'draw') {
      if (a === 'stock') {
        if (!s.stock.length) return endRound(s, null);
        drawCards(s, p, s.n === 2 ? 2 : 1); s.phase = 'play'; s.last = { k: 'stock', p }; s.turnStartInit = s.initDone[t];
        return s;
      }
      if (a === 'pile') {
        const top = s.pile[s.pile.length - 1];
        if (top == null || wild(top) || black3(top) || red3(top)) return null;
        const withC = (arg && arg.with) || [], extra = (arg && arg.extra) || [];
        if (!has(withC.concat(extra.flat()))) return null;
        const r = rank(top);
        const frozen = s.frozen || !s.initDone[t];
        if (frozen && !(withC.filter(c => !wild(c) && rank(c) === r).length >= 2)) return null;
        if (!s.melds[t][r] && withC.length < 2) return null;
        const trial = clone(s);
        const group = withC.concat(top); group.r = r;
        if (!addMelds(trial, t, [group].concat(extra))) return null;
        if (!s.initDone[t]) {
          const v = group.reduce((x, c) => x + val(c), 0) + extra.flat().reduce((x, c) => x + val(c), 0);
          if (v < minNeed(s.scores[t])) return null;
        }
        s.turnStartInit = s.initDone[t];
        take(withC.concat(extra.flat()));
        s.melds[t] = trial.melds[t];
        s.pile.pop();
        for (const c of s.pile) { if (red3(c)) s.red3[t].push(c); else h.push(c); }
        s.pile = []; s.frozen = false; s.initDone[t] = true; s.phase = 'play'; s.last = { k: 'pile', p, c: top };
        if (!h.length) { if (!mayGoOut(s, p)) return null; s.concealed = !s.turnStartInit; return endRound(s, p); }
        return s;
      }
      return null;
    }
    if (a === 'initial' || a === 'meld') {
      const list = a === 'initial' ? (arg || []) : [arg && arg.cards ? Object.assign(arg.cards.slice(), { r: arg.r }) : null];
      if (!list.length || list.some(x => !x || !x.length)) return null;
      const all = list.flat();
      if (!has(all)) return null;
      if (a === 'initial') {
        if (s.initDone[t]) return null;
        const v = all.reduce((x, c) => x + val(c), 0);
        if (v < minNeed(s.scores[t])) return null;
      } else if (!s.initDone[t]) return null;
      const trial = clone(s);
      if (!addMelds(trial, t, list)) return null;
      if (h.length - all.length < 2 && !canastasAfter(trial, t)) return null;
      take(all); s.melds[t] = trial.melds[t]; s.initDone[t] = true; s.last = { k: 'meld', p };
      if (!h.length) { s.concealed = !s.turnStartInit; return endRound(s, p); }
      return s;
    }
    if (a === 'discard') {
      const c = arg;
      if (!h.includes(c) || red3(c)) return null;
      if (h.length === 1 && !mayGoOut(s, p)) return null;
      take([c]); s.pile.push(c); if (wild(c)) s.frozen = true; s.last = { k: 'discard', p, c };
      if (!h.length) { s.concealed = !s.turnStartInit; return endRound(s, p); }
      s.turn = (p + 1) % s.n; s.phase = 'draw';
      return s;
    }
    return null;
  }
  const canastasAfter = (s, t) => Object.values(s.melds[t]).filter(isCanasta).length >= (s.n === 2 ? 2 : 1);

  /* ---------- rendering ---------- */
  const RLAB = r => FR.label(r);
  function render(el, s, ctx) {
    const ui = ctx.ui;
    if (ui.rev !== ctx.rev) { ui.rev = ctx.rev; ui.sel = []; }
    if (ui.round !== s.round) { ui.round = s.round; ui.staged = []; ui.revealed = null; }
    const showing = s.phase === 'show';
    let me = ctx.local ? ui.revealed : ctx.seat;
    const curtain = ctx.local && !showing && ui.revealed !== s.turn;
    if (ctx.local && showing) me = null;
    const myTurn = !showing && me != null && s.turn === me && ctx.canAct(me) && !curtain;
    const T = me != null ? teamOf(s, me) : 0, O = 1 - T;
    const staged = ui.staged || [];
    const stagedCards = staged.flat();
    const hand = me != null ? (() => { const tmp = s.hands[me].slice(); stagedCards.forEach(c => { const i = tmp.indexOf(c); if (i >= 0) tmp.splice(i, 1); }); return FR.sortHand(tmp, 'rank'); })() : [];
    const sel = ui.sel.filter(c => hand.includes(c));
    const top = s.pile[s.pile.length - 1];
    const teamName = t => s.n === 4 ? members(s, t).map(p => ctx.name(p)).join(' + ') : ctx.name(t);
    const meldsHTML = (t, live) => {
      const ms = Object.entries(s.melds[t]).sort((a, b) => (+a[0] === 1 ? 14 : +a[0]) - (+b[0] === 1 ? 14 : +b[0]));
      return ms.length ? ms.map(([r, cards]) => `<div class="km ${isCanasta(cards) ? (natural(cards) ? 'can nat' : 'can') : ''} ${live ? 'live' : ''}" ${live ? `data-r="${r}" role="button" tabindex="0"` : ''}>
          <div class="kstack">${cards.slice(0, 7).map(c => FR.card(c, 'xs')).join('')}</div><small>${RLAB(+r)} · ${cards.length}${isCanasta(cards) ? ` · ${natural(cards) ? tr('natural canasta', 'čistá kanasta') : tr('canasta', 'kanasta')}` : ''}</small></div>`).join('')
        : `<span class="muted small">${tr('no melds yet', 'zatím nic vyloženo')}</span>`;
    };
    const teamBox = t => `<div class="kteam ${t === T ? 'mine' : ''}"><div class="kthead"><b>${esc(teamName(t))}</b>
        <span>${tr('score', 'skóre')} ${s.scores[t]} · ${tr('red 3s', 'červené trojky')}: ${s.red3[t].length}${s.red3[t].length ? ' ' + s.red3[t].map(c => FR.card(c, 'xs')).join('') : ''}${!s.initDone[t] ? ` · ${tr('needs', 'potřebuje')} ${minNeed(s.scores[t])} ${tr('to open', 'na vyložení')}` : ''}</span></div>
      <div class="kmelds">${meldsHTML(t, t === T && myTurn && s.phase === 'play' && s.initDone[T] && sel.length)}</div></div>`;
    const seatBox = p => `<div class="pseat ${p === s.turn && !showing ? 'now' : ''}">${ctx.chip(p, s.n === 4 ? (teamOf(s, p) === T ? tr('partner', 'spoluhráč') : tr('opponent', 'soupeř')) : '', p === s.turn && !showing)}
      <div class="opphand">${s.hands[p].slice(0, 14).map(() => FR.card(null, 'xs')).join('')}</div><small>${tr('cards', 'karet')}: ${s.hands[p].length}</small></div>`;
    let center = '', mine = '';
    if (showing) {
      const d = s.show.det;
      center = `<div class="ginshow"><h3>${s.show.out != null ? tr(`${esc(ctx.name(s.show.out))} went out!`, `${esc(ctx.name(s.show.out))} ukončuje kolo!`) : tr('The stock ran out', 'Došel balíček')}</h3>
        <table class="mtab"><tr><td></td><td>${esc(teamName(0))}</td><td>${esc(teamName(1))}</td></tr>
        ${[['melded', tr('Melded cards', 'Vyložené karty')], ['bonus', tr('Canasta bonuses', 'Bonusy za kanasty')], ['r3', tr('Red 3s', 'Červené trojky')], ['goOut', tr('Going out', 'Ukončení')], ['hand', tr('Cards left in hand', 'Karty v ruce')]]
          .map(([k, l]) => `<tr><td>${l}</td><td>${k === 'hand' ? -d[0][k] : d[0][k]}</td><td>${k === 'hand' ? -d[1][k] : d[1][k]}</td></tr>`).join('')}
        <tr><td><b>${tr('This round', 'Toto kolo')}</b></td><td><b>${d[0].total}</b></td><td><b>${d[1].total}</b></td></tr><tr><td>${tr('Total', 'Celkem')}</td><td>${s.scores[0]}</td><td>${s.scores[1]}</td></tr></table>
        ${!s.result && (ctx.seat != null || ctx.local) ? `<button class="btn" data-a="next">${tr('Deal next round', 'Rozdat další kolo')}</button>` : ''}</div>`;
    } else {
      const canDraw = myTurn && s.phase === 'draw';
      const pileOK = top != null && !wild(top) && !black3(top);
      const stVal = stagedCards.reduce((a, c) => a + val(c), 0);
      let prompt;
      if (!myTurn) prompt = `${tr('Turn:', 'Na tahu:')} ${esc(ctx.name(s.turn))}<span class="dots"></span>`;
      else if (s.phase === 'draw') prompt = tr(`Draw ${s.n === 2 ? '2 cards' : 'a card'} from the stock, or take the whole discard pile: select the cards from your hand that make a meld with the top card${s.initDone[T] ? '' : ' (and stage any other melds you need to reach the opening minimum)'}, then tap Take pile.`, `Lízněte si ${s.n === 2 ? '2 karty' : 'kartu'} z balíčku, nebo vezměte celý odhazovací balíček: vyberte karty z ruky, které s horní kartou tvoří kombinaci${s.initDone[T] ? '' : ' (a případně připravte další kombinace, abyste dosáhli minima na vyložení)'}, a klepněte na Vzít balíček.`);
      else if (!s.initDone[T]) prompt = tr(`Your side hasn't opened: stage melds worth at least ${minNeed(s.scores[T])}, then lay them down — or just discard.`, `Vaše strana ještě nevyložila: připravte kombinace v hodnotě aspoň ${minNeed(s.scores[T])} a vyložte je — nebo jen odhoďte kartu.`);
      else prompt = tr('Meld, add to your side\'s melds (select cards, then tap the meld), then discard.', 'Vykládejte nebo přikládejte ke kombinacím své strany (vyberte karty a klepněte na kombinaci), pak odhoďte kartu.');
      center = `<div class="piles">
        <button class="pile ${canDraw ? 'live' : ''}" data-a="stock" ${canDraw ? '' : 'disabled'}>${FR.card(null)}<span>${tr('left', 'zbývá')}: ${s.stock.length}</span></button>
        <div class="pile">${top != null ? FR.card(top) : '<div class="card empty"></div>'}<span>${tr('pile', 'balíček')}: ${s.pile.length}${s.frozen ? ` · ${tr('frozen', 'zmrazený')}` : ''}${top != null && black3(top) ? ` · ${tr('blocked', 'blokovaný')}` : ''}</span></div>
        <div class="prompt"><p>${prompt}</p>${canDraw && pileOK ? `<button class="btn" data-a="pile">${tr('Take pile', 'Vzít balíček')}</button>` : ''}</div></div>
        ${staged.length ? `<div class="staged"><p><b>${tr('Staged melds', 'Připravené kombinace')}:</b> ${stVal}${!s.initDone[T] ? ` / ${minNeed(s.scores[T])}` : ''}</p>
          <div class="zmelds">${staged.map((m, i) => `<div class="zm stg" data-st="${i}" role="button" tabindex="0">${m.map(c => FR.card(c, 'sm')).join('')}</div>`).join('')}</div>
          <div class="row">${myTurn && s.phase === 'play' && !s.initDone[T] ? `<button class="btn hot" data-a="initial" ${stVal >= minNeed(s.scores[T]) ? '' : 'disabled'}>${tr('Lay down', 'Vyložit')}</button>` : ''}<button class="btn sm ghost" data-a="unstage">${tr('Take all back', 'Vrátit vše')}</button></div></div>` : ''}`;
    }
    if (curtain) mine = `<div class="curtain"><p>${tr('Pass the device to', 'Předejte zařízení — na řadě je')} <b>${esc(ctx.name(s.turn))}</b></p><button class="btn" data-a="reveal">${tr("I'm", 'Jsem')} ${esc(ctx.name(s.turn))} — ${tr('show my cards', 'ukázat moje karty')}</button></div>`;
    else if (me != null && !showing) {
      const r = rankOf(sel), okNew = sel.length >= 3 && r != null && meldOK(sel, r);
      mine = `<p class="mylabel">${ctx.chip(me, '', myTurn)}</p>
        <div class="myhand" style="--n:${hand.length}">${hand.map(c => FR.card(c, sel.includes(c) ? 'up' : '', `data-c="${c}" role="button" tabindex="0"`)).join('')}</div>
        <div class="handbar"><p class="muted small">${sel.length ? tr(`${sel.length} selected · ${sel.reduce((a, c) => a + val(c), 0)} pts`, `vybráno: ${sel.length} · ${sel.reduce((a, c) => a + val(c), 0)} b.`) : ''}</p>
        <div class="row">${myTurn && s.phase === 'play' ? `<button class="btn" data-a="meld" ${okNew || (s.initDone[T] && r != null && s.melds[T][r]) ? '' : 'disabled'}>${s.initDone[T] ? tr('Meld', 'Vyložit') : tr('Stage meld', 'Připravit kombinaci')}</button>
          <button class="btn ghost" data-a="discard" ${sel.length === 1 && !staged.length ? '' : 'disabled'}>${tr('Discard', 'Odhodit')}</button>` : ''}
          ${myTurn && s.phase === 'draw' && sel.length >= 3 && r != null && meldOK(sel, r) && !s.initDone[T] ? `<button class="btn ghost" data-a="stage">${tr('Stage meld', 'Připravit kombinaci')}</button>` : ''}</div></div>`;
    }
    el.innerHTML = `<div class="felt kfelt">
      <div class="seats">${[...Array(s.n).keys()].filter(p => p !== me).map(seatBox).join('')}</div>
      ${teamBox(O)}
      ${center}
      ${teamBox(T)}
      <div class="mine">${mine}</div>
      <p class="muted small">${tr('Round', 'Kolo')} ${s.round} · ${tr('playing to', 'hraje se do')} ${s.opts.target} · ${s.n === 2 ? tr('draw 2, two canastas needed to go out', 'líže se po 2, k ukončení jsou potřeba dvě kanasty') : tr('partners sit opposite, one canasta needed to go out', 'spoluhráči sedí naproti, k ukončení stačí jedna kanasta')}</p>
    </div>`;
    const commit = n => { if (n) { if (ctx.local && n.turn !== me) ui.revealed = null; ctx.commit(n); return true; } return false; };
    el.querySelector('.felt').onclick = e => {
      const a = e.target.closest('[data-a]');
      if (a) {
        const k = a.dataset.a;
        if (k === 'reveal') { ui.revealed = s.turn; ctx.rerender(); return; }
        if (k === 'next') { commit(act(s, 0, 'next')); return; }
        if (!myTurn) return;
        if (k === 'stock') { commit(act(s, me, 'stock')); return; }
        if (k === 'pile') { if (commit(act(s, me, 'pile', { with: sel, extra: staged }))) ui.staged = []; return; }
        if (k === 'stage') { ui.staged = staged.concat([sel]); ui.sel = []; ctx.rerender(); return; }
        if (k === 'unstage') { ui.staged = []; ctx.rerender(); return; }
        if (k === 'initial') { if (commit(act(s, me, 'initial', staged))) ui.staged = []; return; }
        if (k === 'meld') {
          if (!s.initDone[T]) { ui.staged = staged.concat([sel]); ui.sel = []; ctx.rerender(); return; }
          commit(act(s, me, 'meld', { cards: sel, r: rankOf(sel) })); return;
        }
        if (k === 'discard') { commit(act(s, me, 'discard', sel[0])); return; }
      }
      const st = e.target.closest('[data-st]'); if (st) { ui.staged = staged.filter((_, i) => i !== +st.dataset.st); ctx.rerender(); return; }
      const m = e.target.closest('[data-r]');
      if (m && myTurn && sel.length) { commit(act(s, me, 'meld', { cards: sel, r: +m.dataset.r })); return; }
      const cd = e.target.closest('[data-c]');
      if (cd && me != null) { const c = +cd.dataset.c; ui.sel = sel.includes(c) ? sel.filter(x => x !== c) : sel.concat(c); ctx.rerender(); }
    };
    el.querySelectorAll('[data-c],[data-r],[data-st]').forEach(c => c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); } });
  }
  function status(s, ctx) {
    if (s.phase === 'show') return { turnSeat: -1, text: s.result ? tr('Game over', 'Konec hry') : tr('Round over', 'Kolo skončilo') };
    return { turnSeat: s.turn, text: `${tr('Turn:', 'Na tahu:')} ${ctx.name(s.turn)}` };
  }

  /* ---------- bot ---------- */
  function bot(s, p) {
    if (s.result || s.phase === 'show' || s.turn !== p) return null;
    let st = s;
    const t = teamOf(s, p), O = 1 - t;
    const step = (a, arg) => { const n = act(st, p, a, arg); if (n) st = n; return !!n; };
    const H = () => st.hands[p];
    const groups = hand => { const g = {}; hand.forEach(c => { if (!wild(c) && !red3(c) && !black3(c)) (g[rank(c)] = g[rank(c)] || []).push(c); }); return g; };
    const wilds = hand => hand.filter(wild).sort((a, b) => (rank(a) === 2 ? 0 : 1) - (rank(b) === 2 ? 0 : 1));
    // plan new melds from hand: naturals >= 3, or 2 naturals + a deuce when needed
    function plan(hand, needVal) {
      const g = groups(hand), ws = wilds(hand), out = [];
      Object.entries(g).forEach(([r, cs]) => { if (cs.length >= 3 && !st.melds[t][r]) out.push(Object.assign(cs.slice(), { r: +r })); });
      let v = out.flat().reduce((a, c) => a + val(c), 0);
      if (needVal && v < needVal) for (const [r, cs] of Object.entries(g)) {
        if (v >= needVal || !ws.length) break;
        if (cs.length === 2 && !st.melds[t][r]) { const m = Object.assign(cs.concat(ws.shift()), { r: +r }); out.push(m); v += m.reduce((a, c) => a + val(c), 0); }
      }
      return { melds: out, v };
    }
    if (st.phase === 'draw') {
      const top = st.pile[st.pile.length - 1];
      let took = false;
      if (top != null && !wild(top) && !black3(top) && !red3(top)) {
        const r = rank(top), nat = H().filter(c => !wild(c) && rank(c) === r);
        const frozen = st.frozen || !st.initDone[t];
        if (st.initDone[t] && !frozen && st.melds[t][r]) took = step('pile', { with: [], extra: [] });
        else if (nat.length >= 2) {
          const withC = nat.slice(0, 2);
          if (st.initDone[t]) took = step('pile', { with: withC, extra: [] });
          else {
            const rest = H().filter(c => !withC.includes(c));
            const need = minNeed(st.scores[t]) - withC.concat(top).reduce((a, c) => a + val(c), 0);
            const pl = plan(rest, Math.max(0, need));
            const extra = pl.melds.filter(m => m.r !== r);
            took = step('pile', { with: withC, extra });
          }
        }
      }
      if (!took && !step('stock')) return st;
      if (st.phase === 'show') return st;
    }
    // open / meld
    if (!st.initDone[t]) {
      const pl = plan(H(), minNeed(st.scores[t]));
      if (pl.v >= minNeed(st.scores[t]) && H().length - pl.melds.flat().length >= 2) step('initial', pl.melds);
    }
    if (st.initDone[t]) {
      const pl = plan(H(), 0);
      for (const m of pl.melds) if (H().length - m.length >= 2 || canastasAfter(st, t)) step('meld', { cards: m, r: m.r });
      // add naturals to existing melds
      for (const [r] of Object.entries(st.melds[t])) {
        const nat = H().filter(c => !wild(c) && rank(c) === +r);
        if (nat.length && (H().length - nat.length >= 2 || canastasAfter(st, t))) step('meld', { cards: nat, r: +r });
      }
      // wilds to finish a canasta
      for (const [r, m] of Object.entries(st.melds[t])) {
        const ws = wilds(H()), needW = 7 - m.length, wInM = m.filter(wild).length;
        if (m.length >= 5 && m.length < 7 && ws.length >= needW && wInM + needW <= 3 && H().length - needW >= 2) step('meld', { cards: ws.slice(0, needW), r: +r });
      }
    }
    if (st.phase === 'show') return st;
    // discard
    const h = H();
    const oppRanks = new Set(Object.keys(st.melds[O]).map(Number));
    const g = groups(h);
    const score = c => {
      if (black3(c)) return -100;
      if (wild(c)) return 1000 + val(c);
      const r = rank(c), cnt = (g[r] || []).length;
      return (st.melds[t][r] ? 300 : 0) + cnt * 40 + (oppRanks.has(r) ? 200 : 0) + val(c);
    };
    const order = h.slice().sort((a, b) => score(a) - score(b));
    for (const c of order) if (step('discard', c)) return st;
    return st;
  }

  return {
    id: 'kanasta', players: [2, 4], ownScores: true, draws: false, allowed: n => n === 2 || n === 4,
    get title() { return tr('Canasta', 'Kanasta'); },
    get tag() { return tr('Cards · 2 or 4 players', 'Karty · 2 nebo 4 hráči'); },
    get blurb() { return tr('Build canastas of seven, grab the discard pile and race to 5,000. Two players or partners.', 'Skládejte sedmikaretní kanasty, berte odhozený balíček a závoďte do 5 000. Ve dvou nebo ve dvojicích.'); },
    get options() { return [{ key: 'target', label: tr('Play to', 'Hraje se do'), choices: [['5000', fmt(5000)], ['3000', fmt(3000)], ['1500', fmt(1500)]], def: '5000' }]; },
    seatLabel: (s, p) => s.n === 4 ? (p % 2 ? tr('team B', 'dvojice B') : tr('team A', 'dvojice A')) : '',
    init, render, status, bot,
    toAct: s => s.result || s.phase === 'show' ? [] : [s.turn],
    get botNote() { return tr('Takes the discard pile whenever it can use the top card, opens as soon as its melds reach the minimum, melds every rank where it holds three naturals, uses wild cards mostly to finish canastas, and discards black 3s and lonely low cards — avoiding ranks your side could pick up.', 'Bere odhozený balíček, kdykoli může využít horní kartu, vykládá, jakmile kombinace dosáhnou minima, vykládá každou hodnotu, kterou má třikrát, divoké karty používá hlavně k dokončení kanast a odhazuje černé trojky a osamocené nízké karty — hodnotám, které by si mohla vzít vaše strana, se vyhýbá.'); },
    get rules() { return tr(`<p class="muted small">Four-colour deck: <b>red 3s</b> are ♥︎ and ♦︎, <b>black 3s</b> are ♠︎ and ♣︎.</p><p>Two decks with four jokers. <b>Jokers and 2s are wild.</b> Melds are sets of the same rank (aces and 4s up to kings) with at least two natural cards and at most three wild cards; each side has one meld per rank. Seven cards make a <b>canasta</b>: 500 points if natural, 300 if it contains wild cards.</p>
      <p><b>Two players:</b> 15 cards each, draw 2 cards a turn, you need two canastas to go out. <b>Four players</b> (partners sit opposite): 11 cards each, draw 1, one canasta to go out. Every turn: draw from the stock or take the whole discard pile, meld, then discard one card.</p>
      <p>To take the pile you must meld its top card at once with two natural cards of that rank from your hand (or, if the pile isn't frozen and your side has opened, add it to your meld of that rank, or use one natural and one wild). The pile is <b>frozen</b> for a side that hasn't opened, and for everyone once a wild card is discarded on it; a black 3 on top blocks it. Red 3s are laid out at once and replaced; they're worth 100 each (800 for all four) — or minus that if your side hasn't melded.</p>
      <p>Your side's first meld of a round must reach a minimum: 15 if your score is below 0, 50 up to 1,495, 90 up to 2,995, then 120. Card values: joker 50, ace and 2 20, 8–K 10, 4–7 and black 3 5. Going out is worth 100 (200 if done in one turn without having melded before); cards left in hand count against you.</p>`,
      `<p class="muted small">Čtyřbarevné karty: <b>červené trojky</b> jsou ♥︎ a ♦︎, <b>černé trojky</b> ♠︎ a ♣︎.</p><p>Hraje se se dvěma balíčky a čtyřmi žolíky. <b>Žolíci a dvojky jsou divoké karty.</b> Kombinace jsou skupiny stejné hodnoty (esa a čtyřky až králové) s aspoň dvěma pravými kartami a nejvýš třemi divokými; každá strana má pro každou hodnotu jen jednu kombinaci. Sedm karet tvoří <b>kanastu</b>: čistá má 500 bodů, s divokými kartami 300.</p>
      <p><b>Dva hráči:</b> každý 15 karet, líže se po 2 kartách, k ukončení kola jsou potřeba dvě kanasty. <b>Čtyři hráči</b> (spoluhráči sedí naproti): každý 11 karet, líže se po 1, stačí jedna kanasta. Každý tah: lízněte z balíčku, nebo vezměte celý odhozený balíček, vykládejte a odhoďte jednu kartu.</p>
      <p>Kdo bere odhozený balíček, musí horní kartu hned vyložit se dvěma pravými kartami stejné hodnoty z ruky (pokud balíček není zmrazený a vaše strana už vyložila, smíte ji přiložit ke své kombinaci té hodnoty nebo použít jednu pravou a jednu divokou kartu). Balíček je <b>zmrazený</b> pro stranu, která ještě nevyložila, a pro všechny, jakmile se na něj odhodí divoká karta; černá trojka nahoře ho blokuje. Červené trojky se hned vykládají a nahrazují; mají 100 bodů (všechny čtyři 800) — nebo stejně mínus, pokud vaše strana nic nevyložila.</p>
      <p>První vyložení strany v kole musí dosáhnout minima: 15 při záporném skóre, 50 do 1 495, 90 do 2 995, pak 120. Hodnoty karet: žolík 50, eso a dvojka 20, 8–K 10, 4–7 a černá trojka 5. Ukončení kola má 100 bodů (200, pokud hráč vše vyložil v jediném tahu bez předchozího vyložení); karty, které zůstanou v ruce, se odečítají.</p>`); },
    _test: { init, act, meldOK, bot, val, minNeed }
  };
})();

/* ===================== AUTOBUS (patience race) ===================== */
GAMES.autobus = (() => {
  const { rank, red } = FR;
  const KING = 13, TOP = 12;
  function canPlay(s, pile, c) {
    const need = pile ? pile.length + 1 : 1;
    if (need > TOP) return false;
    if (rank(c) === KING) return true;
    if (rank(c) !== need) return false;
    if (s.opts.colour === 'any' || !pile) return true;
    const nat = pile.find(x => rank(x.c) !== KING);
    return !nat || red(nat.c) === red(c);
  }
  const topOf = a => a[a.length - 1];
  // when the draw pile runs out, finished piles are shuffled in; if there are none, the unfinished piles in the middle are (so the game never stalls)
  function refillDeck(s) {
    if (s.deck.length) return;
    if (s.done.length) { s.deck = FR.shuffle(s.done); s.done = []; return; }
    if (s.center.length) { s.deck = FR.shuffle(s.center.flat().map(x => x.c)); s.center = []; }
  }
  function fillHand(s, p) { while (s.hands[p].length < 5) { refillDeck(s); if (!s.deck.length) break; s.hands[p].push(s.deck.pop()); } }
  function init(opts, n, prev) {
    const size = Math.min(+opts.pile || 20, n === 4 ? 20 : 30);
    const deck = FR.shuffle(FR.deck(2, false));
    const stocks = [...Array(n)].map(() => deck.splice(0, size));
    const s = { opts: { pile: String(size), colour: opts.colour || 'same', discard: opts.discard || 'any' }, n, stocks, hands: [...Array(n)].map(() => []),
      discards: [...Array(n)].map(() => [[], [], [], []]), center: [], deck, done: [], turn: prev ? (prev.starter + 1) % n : 0, last: null, result: null };
    s.starter = s.turn;
    for (let p = 0; p < n; p++) fillHand(s, p);
    return s;
  }
  // safety valve: if nobody plays from their own pile for 25 full rounds, the smallest own pile wins
  function endTurn(s, p) {
    s.quiet = (s.quiet || 0) + 1;
    if (s.quiet >= 25 * s.n) {
      const lo = Math.min(...s.stocks.map(x => x.length));
      s.result = { winners: [...Array(s.n).keys()].filter(q => s.stocks[q].length === lo), text: bi('stalemate — smallest own pile', 'hra uvízla — nejmenší vlastní balíček') };
      return s;
    }
    s.turn = (p + 1) % s.n; fillHand(s, s.turn);
    return s;
  }
  function takeSrc(s, p, src, peek) {
    if (src.from === 'hand') { const i = s.hands[p].indexOf(src.c); if (i < 0) return null; return peek ? src.c : s.hands[p].splice(i, 1)[0]; }
    if (src.from === 'stock') { const st = s.stocks[p]; if (!st.length) return null; return peek ? topOf(st) : st.pop(); }
    if (src.from === 'disc') { const d = s.discards[p][src.i]; if (!d || !d.length) return null; return peek ? topOf(d) : d.pop(); }
    return null;
  }
  function act(s0, p, a, arg) {
    if (s0.result || s0.turn !== p) return null;
    const s = clone(s0);
    if (a === 'play') {
      const { src, target } = arg || {};
      const c = takeSrc(s, p, src || {}, true); if (c == null) return null;
      const pile = target === 'new' ? null : s.center[target];
      if (target !== 'new' && !pile) return null;
      if (!canPlay(s, pile, c)) return null;
      takeSrc(s, p, src);
      if (target === 'new') s.center.push([{ c }]); else pile.push({ c });
      const idx = target === 'new' ? s.center.length - 1 : target;
      if (s.center[idx].length === TOP) { s.done.push(...s.center[idx].map(x => x.c)); s.center.splice(idx, 1); }
      s.last = { k: 'play', p, c, from: src.from };
      if (src.from === 'stock') s.quiet = 0;
      if (!s.stocks[p].length) { s.result = { winners: [p], text: bi('own pile emptied first', 'vlastní balíček vyprázdněn jako první') }; return s; }
      if (!s.hands[p].length) fillHand(s, p);
      return s;
    }
    if (a === 'pass') { // only when there's nothing in hand to put down (all cards are in play)
      if (s.hands[p].length) return null;
      s.last = { k: 'pass', p }; return endTurn(s, p);
    }
    if (a === 'discard') {
      const { c, i } = arg || {};
      if (!s.hands[p].includes(c) || !(i >= 0 && i < 4)) return null;
      const piles = s.discards[p];
      if (s.opts.discard === 'same') {
        const ok = q => !q.length || rank(topOf(q)) === rank(c);
        if (!ok(piles[i]) && piles.some(ok)) return null;
      }
      s.hands[p].splice(s.hands[p].indexOf(c), 1); piles[i].push(c);
      s.last = { k: 'discard', p, c };
      return endTurn(s, p);
    }
    return null;
  }

  /* ---------- rendering ---------- */
  function render(el, s, ctx) {
    const ui = ctx.ui;
    if (ui.rev !== ctx.rev) { ui.rev = ctx.rev; ui.src = null; }
    let me = ctx.local ? ui.revealed : ctx.seat;
    const curtain = ctx.local && !s.result && ui.revealed !== s.turn;
    if (ctx.local && s.result) me = null;
    const myTurn = !s.result && me != null && s.turn === me && ctx.canAct(me) && !curtain;
    const src = ui.src;
    const srcCard = src && me != null ? takeSrc(s, me, src, true) : null;
    const isSel = (from, x) => src && src.from === from && (from === 'stock' || (from === 'hand' ? src.c === x : src.i === x));
    const centerHTML = s.center.map((pile, i) => {
      const ok = myTurn && srcCard != null && canPlay(s, pile, srcCard);
      const nat = pile.find(x => rank(x.c) !== KING);
      return `<button class="abpile ${ok ? 'target' : ''}" data-t="${i}" ${ok ? '' : 'tabindex="-1"'}>${FR.card(topOf(pile).c)}<small>${tr('next', 'další')}: <b>${FR.label(pile.length + 1)}</b>${s.opts.colour === 'same' && nat ? ` · ${red(nat.c) ? '♥︎♦︎' : '♠︎♣︎'}` : ''}</small></button>`;
    }).join('') + (() => { const ok = myTurn && srcCard != null && canPlay(s, null, srcCard); return `<button class="abpile new ${ok ? 'target' : ''}" data-t="new" ${ok ? '' : 'tabindex="-1"'}><div class="card empty"></div><small>${tr('new pile: A', 'nová řada: A')}</small></button>`; })();
    const playerArea = (p, mine) => {
      const st = s.stocks[p];
      return `<div class="abplayer ${mine ? 'mine' : ''} ${p === s.turn && !s.result ? 'now' : ''}">
        <div class="pline">${ctx.chip(p, '', p === s.turn && !s.result)}<small>${tr('own pile', 'vlastní balíček')}: <b>${st.length}</b></small></div>
        <div class="abrow">
          <button class="abstock ${mine && myTurn ? 'live' : ''} ${mine && isSel('stock') ? 'sel' : ''}" ${mine && myTurn && st.length ? 'data-src="stock"' : 'tabindex="-1"'}>${st.length ? FR.card(topOf(st), mine ? '' : 'sm') : '<div class="card empty"></div>'}<small>${tr('pile', 'balíček')} ${st.length}</small></button>
          <div class="abdiscs">${s.discards[p].map((d, i) => {
            const target = mine && myTurn && src && src.from === 'hand';
            return `<button class="abdisc ${mine && isSel('disc', i) ? 'sel' : ''} ${target ? 'target' : ''}" ${mine && myTurn ? `data-d="${i}"` : 'tabindex="-1"'}>${d.length ? FR.card(topOf(d), mine ? 'sm' : 'xs') : `<div class="card empty ${mine ? 'sm' : 'xs'}"></div>`}${d.length > 1 ? `<small>${d.length}</small>` : ''}</button>`;
          }).join('')}</div>
        </div></div>`;
    };
    let mineHTML = '';
    if (curtain) mineHTML = `<div class="curtain"><p>${tr('Pass the device to', 'Předejte zařízení — na řadě je')} <b>${esc(ctx.name(s.turn))}</b></p><button class="btn" data-a="reveal">${tr("I'm", 'Jsem')} ${esc(ctx.name(s.turn))} — ${tr('show my cards', 'ukázat moje karty')}</button></div>`;
    else if (me != null) {
      const prompt = !myTurn ? (s.result ? '' : `${tr('Turn:', 'Na tahu:')} ${esc(ctx.name(s.turn))}<span class="dots"></span>`)
        : src ? (src.from === 'hand' ? tr('Tap a highlighted pile in the middle to play it — or one of your four discard piles to end your turn.', 'Klepněte na zvýrazněnou řadu uprostřed a kartu zahrajte — nebo na jednu ze svých čtyř odkládacích hromádek a ukončete tah.') : tr('Tap a highlighted pile in the middle.', 'Klepněte na zvýrazněnou řadu uprostřed.'))
        : tr('Pick a card — from your own pile, your discard piles or your hand. End your turn by putting a hand card on one of your discard piles.', 'Vyberte kartu — z vlastního balíčku, z odkládacích hromádek nebo z ruky. Tah ukončíte odložením karty z ruky na jednu z odkládacích hromádek.');
      mineHTML = `${playerArea(me, true)}
        <div class="myhand" style="--n:${s.hands[me].length}">${s.hands[me].map(c => FR.card(c, isSel('hand', c) ? 'up' : '', myTurn ? `data-h="${c}" role="button" tabindex="0"` : '')).join('')}</div>
        <p class="muted small">${prompt}</p>${myTurn && !s.hands[me].length ? `<button class="btn" data-a="pass">${tr('End turn', 'Ukončit tah')}</button>` : ''}`;
    }
    el.innerHTML = `<div class="felt abfelt">
      <div class="seats">${[...Array(s.n).keys()].filter(p => p !== me).map(p => playerArea(p, false)).join('')}</div>
      <div class="abcenter">${centerHTML}</div>
      <div class="mine">${mineHTML}</div>
      <p class="muted small">${tr('Draw pile', 'Dobírací balíček')}: ${s.deck.length} · ${s.opts.colour === 'same' ? tr('build in one colour group (♥︎♦︎ or ♠︎♣︎)', 'skládá se v jedné skupině barev (♥︎♦︎ nebo ♠︎♣︎)') : tr('any colour', 'barva nerozhoduje')} · ${tr('kings are wild', 'králové jsou žolíci')}</p>
    </div>`;
    const commit = n => { if (n) { if (ctx.local && n.turn !== me) ui.revealed = null; ui.src = null; ctx.commit(n); return true; } return false; };
    el.querySelector('.felt').onclick = e => {
      const r = e.target.closest('[data-a=reveal]'); if (r) { ui.revealed = s.turn; ctx.rerender(); return; }
      if (!myTurn) return;
      if (e.target.closest('[data-a=pass]')) { commit(act(s, me, 'pass')); return; }
      const t = e.target.closest('[data-t]');
      if (t && src) { commit(act(s, me, 'play', { src, target: t.dataset.t === 'new' ? 'new' : +t.dataset.t })); return; }
      const d = e.target.closest('[data-d]');
      if (d) {
        const i = +d.dataset.d;
        if (src && src.from === 'hand') { commit(act(s, me, 'discard', { c: src.c, i })); return; }
        if (s.discards[me][i].length) { ui.src = isSel('disc', i) ? null : { from: 'disc', i }; ctx.rerender(); }
        return;
      }
      if (e.target.closest('[data-src=stock]')) { ui.src = isSel('stock') ? null : { from: 'stock' }; ctx.rerender(); return; }
      const h = e.target.closest('[data-h]');
      if (h) { const c = +h.dataset.h; ui.src = isSel('hand', c) ? null : { from: 'hand', c }; ctx.rerender(); }
    };
  }
  function status(s, ctx) { return { turnSeat: s.turn, text: `${tr('Turn:', 'Na tahu:')} ${ctx.name(s.turn)}` }; }

  /* ---------- bot ---------- */
  function bot(s, p) {
    if (s.result || s.turn !== p) return null;
    let st = s;
    const step = (a, arg) => { const n = act(st, p, a, arg); if (n) st = n; return !!n; };
    const targets = c => { const t = st.center.map((pl, i) => canPlay(st, pl, c) ? i : -1).filter(i => i >= 0); if (canPlay(st, null, c)) t.push('new'); return t; };
    const playFirst = (src, c, allowKingAsNew) => {
      const t = targets(c).filter(x => x !== 'new' || rank(c) === 1 || allowKingAsNew);
      return t.length ? step('play', { src, target: t[0] }) : false;
    };
    // try to bring a pile up to (v - 1) so the stock card fits next; returns true if a chain was played
    function chainTo(v) {
      for (let i = 0; i < st.center.length; i++) {
        const pl = st.center[i]; let need = pl.length + 1;
        if (need >= v) continue;
        const plan = [], usedH = [], usedD = [];
        let ok = true;
        for (let want = need; want < v; want++) {
          let found = null;
          for (let d = 0; d < 4 && !found; d++) { const q = st.discards[p][d]; if (q.length && !usedD.includes(d) && rank(q[q.length - 1]) === want && (st.opts.colour === 'any' || !pl.find(x => rank(x.c) !== KING) || red(q[q.length - 1]) === red(pl.find(x => rank(x.c) !== KING).c))) { found = { from: 'disc', i: d }; usedD.push(d); } }
          if (!found) { const hc = st.hands[p].find(c => !usedH.includes(c) && rank(c) === want && (st.opts.colour === 'any' || !pl.find(x => rank(x.c) !== KING) || red(c) === red(pl.find(x => rank(x.c) !== KING).c))); if (hc != null) { found = { from: 'hand', c: hc }; usedH.push(hc); } }
          if (!found) { const k = st.hands[p].find(c => !usedH.includes(c) && rank(c) === KING); if (k != null) { found = { from: 'hand', c: k }; usedH.push(k); } }
          if (!found) { ok = false; break; }
          plan.push(found);
        }
        if (ok) { for (const src of plan) if (!step('play', { src, target: i })) return false; return true; }
      }
      return false;
    }
    let guard = 0;
    while (!st.result && guard++ < 60) {
      const top = st.stocks[p][st.stocks[p].length - 1];
      if (top != null && playFirst({ from: 'stock' }, top, false)) continue;
      if (top != null && rank(top) !== KING && rank(top) > 1 && chainTo(rank(top))) continue;
      // start a pile with an ace from hand or discards
      const ace = st.hands[p].find(c => rank(c) === 1);
      if (ace != null && step('play', { src: { from: 'hand', c: ace }, target: 'new' })) continue;
      let moved = false;
      for (let d = 0; d < 4 && !moved; d++) { const q = st.discards[p][d]; if (q.length) { const c = q[q.length - 1]; if (rank(c) !== KING && playFirst({ from: 'disc', i: d }, c, false)) moved = true; } }
      if (moved) continue;
      for (const c of st.hands[p].slice().sort((a, b) => rank(a) - rank(b))) { if (rank(c) !== KING && playFirst({ from: 'hand', c }, c, false)) { moved = true; break; } }
      if (moved) continue;
      break;
    }
    if (st.result) return st;
    // discard: stack on a matching or one-higher card, keep kings
    const h = st.hands[p], piles = st.discards[p];
    let best = null, bv = -Infinity;
    for (const c of h) for (let i = 0; i < 4; i++) {
      const q = piles[i], t = q.length ? rank(q[q.length - 1]) : null;
      let v = rank(c) === KING ? -50 : 0;
      if (t == null) v += 5; else if (t === rank(c)) v += 12; else if (t === rank(c) + 1) v += 10; else v -= Math.abs(t - rank(c));
      v += rank(c) * 0.3;
      if (v > bv && act(st, p, 'discard', { c, i })) { bv = v; best = { c, i }; }
    }
    if (best) step('discard', best); else step('pass');
    return st;
  }

  return {
    id: 'autobus', players: [2, 4], ownScores: false, draws: false,
    get title() { return 'Autobus'; },
    get tag() { return tr('Cards · 2–4 players', 'Karty · 2–4 hráči'); },
    get blurb() { return tr('A patience race: build shared piles from ace to queen and be first to empty your own pile.', 'Závod v pasiánsu: skládejte společné řady od esa po dámu a vyprázdněte svůj balíček jako první.'); },
    get options() { return [
      { key: 'pile', label: tr('Own pile size', 'Velikost vlastního balíčku'), choices: [['10', '10'], ['15', '15'], ['20', '20'], ['30', tr('30 (2–3 players)', '30 (2–3 hráči)')]], def: '20' },
      { key: 'colour', label: tr('Building', 'Skládání'), choices: [['any', tr('Any colour', 'Libovolná barva')], ['same', tr('Same colour group (♥︎♦︎ / ♠︎♣︎)', 'Stejná skupina barev (♥︎♦︎ / ♠︎♣︎)')]], def: 'any' },
      { key: 'discard', label: tr('Discard piles', 'Odkládací hromádky'), choices: [['any', tr('Any card on any pile', 'Jakákoli karta kamkoli')], ['same', tr('One number per pile', 'Na hromádce jen jedno číslo')]], def: 'any' }]; },
    seatLabel: (s, p) => `${tr('pile', 'balíček')} ${s.stocks[p].length}`,
    init, render, status, bot,
    toAct: s => s.result ? [] : [s.turn],
    get botNote() { return tr('Always plays its own pile first. If the top card doesn\'t fit yet, it looks for a run of cards from its discard piles, hand and kings that builds a pile up to it. Otherwise it starts piles with aces, plays discard tops and hand cards to keep its hand moving, and saves kings for the moments they free its own pile.', 'Vždy nejdřív hraje z vlastního balíčku. Když horní karta zatím nepasuje, hledá řadu karet z odkládacích hromádek, z ruky a s králi, která k ní řadu doplní. Jinak zakládá řady esy, hraje horní karty z hromádek a karty z ruky, aby se mu ruka obměňovala, a krále si šetří na chvíle, kdy uvolní jeho vlastní balíček.'); },
    get rules() { return tr(`<p>Two decks without jokers. Everyone gets their own face-down pile with the top card face up, and a hand of five cards. In the middle the players build shared piles from <b>ace up to queen</b> — in any colour, or only within one colour group (♥︎♦︎ or ♠︎♣︎) if you pick that option. <b>Kings are wild</b> and can stand for any card. A finished pile (up to the queen) is cleared away.</p>
      <p>On your turn your hand is topped up to five. Play as many cards as you like to the middle — from the top of your own pile, the tops of your four discard piles, or your hand; if your hand runs out, you draw five more. End your turn by placing one hand card on one of your discard piles.</p>
      <p>When the draw pile runs out, finished piles are shuffled to make a new one — and if there aren't any, the unfinished piles from the middle are used. The first player to empty their own pile wins. (If nobody can play from their own pile for 25 rounds, the smallest own pile wins.)</p>`,
      `<p>Hraje se se dvěma balíčky bez žolíků. Každý dostane vlastní balíček lícem dolů s otočenou vrchní kartou a do ruky pět karet. Uprostřed hráči společně skládají řady od <b>esa po dámu</b> — v libovolné barvě, nebo jen v jedné skupině barev (♥︎♦︎ nebo ♠︎♣︎), pokud zvolíte tuto možnost. <b>Králové jsou žolíci</b> a zastoupí jakoukoli kartu. Hotová řada (až po dámu) se odklidí.</p>
      <p>Na začátku tahu si doberete do pěti karet. Zahrajte doprostřed libovolně mnoho karet — z vrchu vlastního balíčku, z vrchu svých čtyř odkládacích hromádek nebo z ruky; když vám dojdou karty v ruce, doberete si dalších pět. Tah ukončíte položením jedné karty z ruky na některou z odkládacích hromádek.</p>
      <p>Když dojde dobírací balíček, zamíchají se hotové řady a vznikne nový — a pokud žádné nejsou, použijí se rozestavěné řady ze středu. Vyhrává ten, kdo první vyprázdní svůj vlastní balíček. (Pokud nikdo 25 kol nezahraje z vlastního balíčku, vyhrává nejmenší vlastní balíček.)</p>`); },
    _test: { init, act, canPlay, bot }
  };
})();

/* ===================== DURAK ===================== */
GAMES.durak = (() => {
  // cards are FR ids 0..51 restricted to 6..A; value 6..14
  const S = c => FR.suit(c), V = c => FR.rank(c) === 1 ? 14 : FR.rank(c);
  const DECK = () => { const d = []; for (let s = 0; s < 4; s++) for (let r = 6; r <= 14; r++) d.push(s * 13 + (r === 14 ? 0 : r - 1)); return d; };
  const beats = (s, d, a) => (S(d) === S(a) && V(d) > V(a)) || (S(d) === s.trump && S(a) !== s.trump);
  const active = s => [...Array(s.n).keys()].filter(p => !s.out.includes(p));
  const nextActive = (s, p) => { for (let k = 1; k <= s.n; k++) { const q = (p + k) % s.n; if (!s.out.includes(q)) return q; } return p; };
  const attackersOf = s => { const out = [s.attacker]; let q = s.attacker; for (let k = 1; k < s.n; k++) { q = nextActive(s, q); if (q !== s.defender && q !== s.attacker && !out.includes(q)) out.push(q); } return out; };
  const tableRanks = s => new Set(s.table.flatMap(t => [t.a, t.d].filter(x => x != null).map(V)));
  const undefended = s => s.table.filter(t => t.d == null).length;
  const capacity = s => Math.min(6, s.defStart) - s.table.length;

  function startBout(s, attacker) {
    s.attacker = attacker; s.defender = nextActive(s, attacker);
    s.table = []; s.taking = false; s.defStart = s.hands[s.defender].length;
    s.queue = attackersOf(s); s.qi = 0; s.passes = 0; s.phase = 'attack'; s.turn = attacker;
  }
  function init(opts, n, prev) {
    const deck = FR.shuffle(DECK());
    const hands = [...Array(n)].map(() => deck.splice(0, 6));
    const trumpCard = deck[0]; // bottom of the stock (drawn last), shown face up
    const s = { opts: { variant: opts.variant || 'podkidnoy' }, n, deck, hands, trump: S(trumpCard), trumpCard, out: [], discarded: 0, last: null, result: null,
      tally: prev && prev.tally && prev.tally.length === n ? prev.tally.slice() : Array(n).fill(0), round: prev ? (prev.round || 1) + 1 : 1 };
    // first attack: the loser of the previous game attacks the next player… or the lowest trump holder
    let first = 0;
    if (prev && prev.loser != null && prev.loser < n) first = (prev.loser + n - 1) % n;
    else { let best = 99; hands.forEach((h, p) => h.forEach(c => { if (S(c) === s.trump && V(c) < best) { best = V(c); first = p; } })); }
    startBout(s, first);
    return s;
  }
  function refillAndCheck(s, order) {
    for (const p of order) while (s.hands[p].length < 6 && s.deck.length) s.hands[p].push(s.deck.pop());
    if (!s.deck.length) for (const p of active(s)) if (!s.hands[p].length) s.out.push(p);
    const left = active(s);
    if (left.length <= 1) {
      if (left.length === 1) { const L = left[0]; s.loser = L; s.tally[L]++; s.result = { winners: [...Array(s.n).keys()].filter(p => p !== L), loser: L, text: bi('last one left holding cards', 'poslední s kartami v ruce') }; }
      else s.result = { winners: [], text: bi('everyone went out together — a draw', 'všichni se zbavili karet naráz — remíza') };
      return true;
    }
    return false;
  }
  function endBout(s) {
    const atk = attackersOf(s), def = s.defender;
    if (s.taking) {
      s.hands[def].push(...s.table.flatMap(t => [t.a, t.d].filter(x => x != null)));
      s.table = [];
      s.last = { k: 'took', p: def };
      if (refillAndCheck(s, atk.concat(def))) return s;
      startBout(s, nextActive(s, def));
    } else {
      s.discarded += s.table.flatMap(t => [t.a, t.d].filter(x => x != null)).length;
      s.table = [];
      s.last = { k: 'bito', p: def };
      if (refillAndCheck(s, atk.concat(def))) return s;
      startBout(s, s.out.includes(def) ? nextActive(s, def) : def);
    }
    return s;
  }
  // after any change, attackers get a fresh round of chances to add cards
  function toAttackers(s) { s.phase = 'attack'; s.queue = attackersOf(s); s.qi = 0; s.passes = 0; s.turn = s.queue[0]; }
  function act(s0, p, a, arg) {
    if (s0.result || s0.turn !== p) return null;
    const s = clone(s0), h = s.hands[p];
    const remove = cs => cs.forEach(c => h.splice(h.indexOf(c), 1));
    if (s.phase === 'attack') {
      if (a === 'add') {
        const cs = arg || [];
        if (!cs.length || !cs.every(c => h.includes(c)) || new Set(cs).size !== cs.length) return null;
        if (!s.table.length) { if (p !== s.attacker || !cs.every(c => V(c) === V(cs[0]))) return null; }
        else { const rk = tableRanks(s); if (!cs.every(c => rk.has(V(c)))) return null; }
        if (cs.length > capacity(s)) return null;
        if (!s.taking && undefended(s) + cs.length > s.hands[s.defender].length) return null;
        remove(cs); cs.forEach(c => s.table.push({ a: c, d: null }));
        s.last = { k: 'add', p, cs };
        if (s.taking) { s.passes = 0; return s; } // keep throwing in while the defender takes
        s.phase = 'defend'; s.turn = s.defender; return s;
      }
      if (a === 'pass') {
        if (!s.table.length) return null; // the opening attack can't be skipped
        s.passes++; s.qi++;
        if (s.qi >= s.queue.length) { // everyone has had a say
          if (s.taking || undefended(s) === 0) return endBout(s);
          s.phase = 'defend'; s.turn = s.defender; return s;
        }
        s.turn = s.queue[s.qi]; return s;
      }
      return null;
    }
    if (s.phase === 'defend') {
      if (a === 'beat') {
        const { i, c } = arg || {};
        const t = s.table[i];
        if (!t || t.d != null || !h.includes(c) || !beats(s, c, t.a)) return null;
        remove([c]); t.d = c; s.last = { k: 'beat', p, c };
        if (undefended(s) === 0) { if (!h.length || capacity(s) <= 0) return endBout(s); toAttackers(s); }
        return s;
      }
      if (a === 'take') { s.taking = true; s.last = { k: 'take', p }; toAttackers(s); if (capacity(s) <= 0) return endBout(s); return s; }
      if (a === 'transfer') {
        const cs = arg || [];
        if (s.opts.variant !== 'perevodnoy' || !cs.length || s.table.some(t => t.d != null) || !cs.every(c => h.includes(c))) return null;
        const r = V(s.table[0].a);
        if (!s.table.every(t => V(t.a) === r) || !cs.every(c => V(c) === r)) return null;
        const nd = nextActive(s, p);
        if (nd === s.attacker && active(s).length === 2) return null;
        if (s.hands[nd].length < s.table.length + cs.length) return null;
        remove(cs); cs.forEach(c => s.table.push({ a: c, d: null }));
        s.attacker = p; s.defender = nd; s.defStart = s.hands[nd].length;
        s.last = { k: 'transfer', p, cs };
        s.phase = 'defend'; s.turn = nd; return s;
      }
    }
    return null;
  }

  /* ---------- rendering ---------- */
  function render(el, s, ctx) {
    const ui = ctx.ui;
    if (ui.rev !== ctx.rev) { ui.rev = ctx.rev; ui.sel = []; }
    if (ui.round !== s.round) { ui.round = s.round; ui.revealed = null; }
    let me = ctx.local ? ui.revealed : ctx.seat;
    const curtain = ctx.local && !s.result && ui.revealed !== s.turn;
    if (ctx.local && s.result) me = null;
    const myTurn = !s.result && me != null && s.turn === me && ctx.canAct(me) && !curtain;
    const hand = me != null ? s.hands[me].slice().sort((a, b) => (S(a) === s.trump) - (S(b) === s.trump) || S(a) - S(b) || V(a) - V(b)) : [];
    const sel = ui.sel.filter(c => hand.includes(c));
    const role = p => s.out.includes(p) ? tr('out', 'venku') : p === s.defender ? tr('defending', 'brání') : p === s.attacker ? tr('attacking', 'útočí') : '';
    const seat = p => `<div class="pseat ${p === s.turn && !s.result ? 'now' : ''}">${ctx.chip(p, role(p), p === s.turn && !s.result)}
      <div class="opphand">${(s.result ? s.hands[p].map(c => FR.card(c, 'xs')) : s.hands[p].map(() => FR.card(null, 'xs'))).join('')}</div>
      <small>${tr('cards', 'karet')}: ${s.hands[p].length} · ${tr('durak', 'durak')}: ${s.tally[p]}×</small></div>`;
    const defending = myTurn && s.phase === 'defend';
    const table = s.table.map((t, i) => `<div class="dpair ${defending && t.d == null && sel.length === 1 && beats(s, sel[0], t.a) ? 'target' : ''}" ${defending && t.d == null ? `data-i="${i}" role="button" tabindex="0"` : ''}>
        ${FR.card(t.a)}${t.d != null ? FR.card(t.d, 'def') : ''}</div>`).join('') || `<p class="muted small">${tr('The table is empty', 'Stůl je prázdný')}</p>`;
    let prompt = '', buttons = '';
    if (!s.result && me != null && !curtain) {
      if (!myTurn) prompt = `${tr('Waiting for', 'Na tahu je')} ${esc(ctx.name(s.turn))}<span class="dots"></span>`;
      else if (s.phase === 'attack') {
        const first = !s.table.length;
        const okAdd = sel.length && (first ? sel.every(c => V(c) === V(sel[0])) : sel.every(c => tableRanks(s).has(V(c)))) && sel.length <= capacity(s) && (s.taking || undefended(s) + sel.length <= s.hands[s.defender].length);
        prompt = first ? tr('Attack: play one card (or several of the same rank).', 'Útočte: zahrajte jednu kartu (nebo víc karet stejné hodnoty).')
          : s.taking ? tr(`${ctx.name(s.defender)} is taking — throw in more cards of the ranks on the table, or finish.`, `${ctx.name(s.defender)} bere — přihoďte další karty hodnot, které jsou na stole, nebo skončete.`)
          : tr('Throw in cards of a rank already on the table — or let it go.', 'Přihoďte karty hodnoty, která už je na stole — nebo nechte být.');
        buttons = `<button class="btn" data-a="add" ${okAdd ? '' : 'disabled'}>${first ? tr('Attack', 'Útočit') : tr('Throw in', 'Přihodit')}</button>${first ? '' : `<button class="btn ghost" data-a="pass">${s.taking ? tr('Done — let them take', 'Hotovo — ať bere') : tr('Done (bito)', 'Hotovo (bito)')}</button>`}`;
      } else {
        const canTransfer = s.opts.variant === 'perevodnoy' && !s.table.some(t => t.d != null) && sel.length && sel.every(c => V(c) === V(s.table[0].a)) && s.table.every(t => V(t.a) === V(s.table[0].a));
        prompt = tr('Defend: select a card and tap the attacking card it beats — higher in the same suit, or a trump. Or take everything.', 'Braňte se: vyberte kartu a klepněte na útočnou kartu, kterou přebíjí — vyšší ve stejné barvě, nebo trumf. Nebo všechno seberte.');
        buttons = `<button class="btn hot" data-a="take">${tr('Take', 'Beru')}</button>${s.opts.variant === 'perevodnoy' ? `<button class="btn ghost" data-a="transfer" ${canTransfer ? '' : 'disabled'}>${tr('Pass it on', 'Přehodit')}</button>` : ''}`;
      }
    }
    let mine = '';
    if (curtain) mine = `<div class="curtain"><p>${tr('Pass the device to', 'Předejte zařízení — na řadě je')} <b>${esc(ctx.name(s.turn))}</b></p><button class="btn" data-a="reveal">${tr("I'm", 'Jsem')} ${esc(ctx.name(s.turn))} — ${tr('show my cards', 'ukázat moje karty')}</button></div>`;
    else if (me != null && s.result) mine = `<p class="mylabel">${ctx.chip(me, '', false)} <small>${tr('durak', 'durak')}: ${s.tally[me]}×</small></p><div class="myhand" style="--n:${hand.length}">${hand.map(c => FR.card(c)).join('')}</div>`;
    else if (me != null && !s.result) mine = `<p class="mylabel">${ctx.chip(me, role(me), myTurn)} <small>${tr('durak', 'durak')}: ${s.tally[me]}×</small></p>
      <div class="myhand" style="--n:${hand.length}">${hand.map(c => FR.card(c, [sel.includes(c) ? 'up' : '', S(c) === s.trump ? 'trumpc' : ''].join(' '), `data-c="${c}" role="button" tabindex="0"`)).join('')}</div>
      <div class="handbar"><p class="muted small">${prompt}</p><div class="row">${buttons}</div></div>`;
    el.innerHTML = `<div class="felt dkfelt dfelt">
      <div class="seats">${[...Array(s.n).keys()].filter(p => p !== me).map(seat).join('')}</div>
      <div class="dmid">
        <div class="dstock"><div class="stk">${s.deck.length ? `<div class="trumpcard">${FR.card(s.trumpCard)}</div>${s.deck.length > 1 ? FR.card(null) : ''}` : `<div class="card empty"></div>`}</div>
          <small>${tr('stock', 'balíček')}: ${s.deck.length} · ${tr('trumps', 'trumfy')}: ${FR.SUITS[s.trump]}︎</small></div>
        <div class="dtable">${table}</div>
        <div class="dinfo"><small>${tr('discarded', 'odhozeno')}: ${s.discarded}</small>${s.taking && !s.result ? `<p class="alert">${tr(`${esc(ctx.name(s.defender))} takes!`, `${esc(ctx.name(s.defender))} bere!`)}</p>` : ''}</div>
      </div>
      <div class="mine">${mine}</div>
    </div>`;
    const commit = n => { if (n) { if (ctx.local && n.turn !== me) ui.revealed = null; ctx.commit(n); return true; } return false; };
    el.querySelector('.felt').onclick = e => {
      if (e.target.closest('[data-a=reveal]')) { ui.revealed = s.turn; ctx.rerender(); return; }
      if (!myTurn) { const cd = e.target.closest('[data-c]'); if (cd && me != null) { const c = +cd.dataset.c; ui.sel = sel.includes(c) ? sel.filter(x => x !== c) : sel.concat(c); ctx.rerender(); } return; }
      const a = e.target.closest('[data-a]');
      if (a) {
        const k = a.dataset.a;
        if (k === 'add' || k === 'transfer') commit(act(s, me, k, sel));
        else commit(act(s, me, k));
        return;
      }
      const t = e.target.closest('[data-i]');
      if (t && sel.length === 1) { commit(act(s, me, 'beat', { i: +t.dataset.i, c: sel[0] })); return; }
      const cd = e.target.closest('[data-c]');
      if (cd) { const c = +cd.dataset.c; ui.sel = s.phase === 'defend' ? (sel.includes(c) ? [] : [c]) : (sel.includes(c) ? sel.filter(x => x !== c) : sel.concat(c)); ctx.rerender(); }
    };
    el.querySelectorAll('[data-c],[data-i]').forEach(c => c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); } });
  }
  function status(s, ctx) {
    return { turnSeat: s.turn, text: s.phase === 'defend' ? `${tr('Defending:', 'Brání se')} ${ctx.name(s.defender)}` : `${tr('Attacking', 'Útočí')}: ${ctx.name(s.turn)} → ${ctx.name(s.defender)}` };
  }

  /* ---------- bot ---------- */
  function bot(s, p) {
    if (s.result || s.turn !== p) return null;
    const h = s.hands[p], T = s.trump, late = s.deck.length === 0;
    const cost = c => V(c) + (S(c) === T ? 20 : 0);
    if (s.phase === 'attack') {
      if (!s.table.length) {
        // open with the cheapest card; add its twins if they're cheap
        const sorted = h.slice().sort((a, b) => cost(a) - cost(b));
        const c = late && Math.random() < .35 ? sorted[Math.floor(Math.random() * sorted.length)] : sorted[0]; // vary the endgame so bots don't circle forever
        let cs = h.filter(x => V(x) === V(c) && (S(x) !== T || late));
        if (!cs.includes(c)) cs = [c];
        cs = cs.slice(0, Math.min(capacity(s), s.hands[s.defender].length));
        return act(s, p, 'add', cs);
      }
      const rk = tableRanks(s);
      const room = Math.min(capacity(s), s.taking ? 99 : s.hands[s.defender].length - undefended(s));
      const throwable = h.filter(c => rk.has(V(c)) && (S(c) !== T || late) && (V(c) <= 11 || late || s.taking)).sort((a, b) => cost(a) - cost(b)).slice(0, Math.max(0, room));
      if (throwable.length) { const n = act(s, p, 'add', throwable); if (n) return n; }
      return act(s, p, 'pass');
    }
    // defend
    if (s.opts.variant === 'perevodnoy' && !s.table.some(t => t.d != null)) {
      const r = V(s.table[0].a);
      const same = h.filter(c => V(c) === r && S(c) !== T);
      if (same.length && s.table.every(t => V(t.a) === r)) { const n = act(s, p, 'transfer', [same[0]]); if (n) return n; }
    }
    const open = s.table.map((t, i) => ({ t, i })).filter(x => x.t.d == null);
    const used = new Set(), plan = [];
    for (const { t, i } of open.sort((x, y) => cost(y.t.a) - cost(x.t.a))) {
      const c = h.filter(x => !used.has(x) && beats(s, x, t.a)).sort((a, b) => cost(a) - cost(b))[0];
      if (c == null) return act(s, p, 'take');
      used.add(c); plan.push({ i, c });
    }
    // early in the game, don't burn big trumps to stop a couple of small cards
    const spend = plan.reduce((a, x) => a + (S(x.c) === T ? V(x.c) - 4 : 0), 0);
    if (!late && spend > 14 && s.table.length <= 2 && h.length <= 6) return act(s, p, 'take');
    return act(s, p, 'beat', plan[0]);
  }

  return {
    id: 'durak', players: [2, 6], ownScores: true, draws: false,
    get title() { return 'Durak'; },
    get tag() { return tr('Cards · 2–6 players', 'Karty · 2–6 hráčů'); },
    get blurb() { return tr('The Russian classic: attack, defend with higher cards or trumps, and don\'t be the last one holding cards.', 'Ruská klasika: útočte, braňte se vyššími kartami nebo trumfy a nezůstaňte poslední s kartami v ruce.'); },
    get options() { return [{ key: 'variant', label: tr('Variant', 'Varianta'), choices: [['podkidnoy', tr('Throw-in (podkidnoy)', 'S přihazováním (podkidnoj)')], ['perevodnoy', tr('Passing (perevodnoy)', 'S přehazováním (perevodnoj)')]], def: 'podkidnoy' }]; },
    head: (s, ctx) => s.result && s.result.loser != null ? tr(`${ctx.name(s.result.loser)} is the durak`, `${ctx.name(s.result.loser)} je durak`) : null,
    init, render, status, bot,
    toAct: s => s.result ? [] : [s.turn],
    get botNote() { return tr('Attacks with its cheapest cards (pairs when it has them), throws in low non-trumps of ranks already on the table, defends with the cheapest card that beats each attack, and would rather take a small attack early than waste big trumps. In the passing variant it passes the attack on whenever it holds a matching non-trump.', 'Útočí nejlevnějšími kartami (i ve dvojicích), přihazuje nízké netrumfové karty hodnot, které už jsou na stole, brání se nejlevnější kartou, která útok přebije, a na začátku hry raději malý útok sebere, než aby plýtval velkými trumfy. Ve variantě s přehazováním útok přehodí, kdykoli má odpovídající netrumfovou kartu.'); },
    get rules() { return tr(`<p>36 cards (6 to ace); everyone gets six. The bottom card of the stock is turned up and its suit is <b>trumps</b>. The player with the lowest trump attacks first.</p>
      <p>The attacker plays a card (or several of the same rank) to the next player, who must <b>beat</b> each one — with a higher card of the same suit, or with any trump if the attacking card isn't a trump. The attacker and then the other players may <b>throw in</b> more cards of ranks already on the table, up to six cards (and never more than the defender can answer). If the defender beats everything, the cards are discarded and the defender attacks next. If not, the defender <b>takes</b> all the cards (others may still throw in) and the player after them attacks.</p>
      <p>After each bout everyone refills to six from the stock — attackers first, the defender last. Once the stock is empty, players who run out of cards are safe. The last player left holding cards is the <b>durak</b> (the fool). In the <b>passing</b> variant the defender may, before beating anything, add a card of the same rank and pass the whole attack on to the next player.</p>`,
      `<p>Hraje se s 36 kartami (od šestky po eso), každý dostane šest. Spodní karta balíčku se otočí a její barva jsou <b>trumfy</b>. Začíná útočit hráč s nejnižším trumfem.</p>
      <p>Útočník vynese kartu (nebo víc karet stejné hodnoty) na dalšího hráče, který musí každou <b>přebít</b> — vyšší kartou stejné barvy, nebo libovolným trumfem, pokud útočná karta trumf není. Útočník a pak ostatní hráči mohou <b>přihazovat</b> další karty hodnot, které už na stole jsou, až do šesti karet (a nikdy víc, než obránce zvládne odrazit). Když obránce přebije vše, karty se odhodí a obránce útočí jako další. Když ne, obránce všechny karty <b>sebere</b> (ostatní ještě mohou přihodit) a útočí hráč po něm.</p>
      <p>Po každém kole si všichni doberou do šesti karet — nejdřív útočníci, obránce poslední. Jakmile dojde balíček, hráči, kterým dojdou karty, jsou v bezpečí. Kdo zůstane poslední s kartami v ruce, je <b>durak</b> (hlupák). Ve variantě <b>s přehazováním</b> může obránce, než cokoli přebije, přidat kartu stejné hodnoty a přehodit celý útok na dalšího hráče.</p>`); },
    _test: { init, act, beats, bot }
  };
})();

/* ===================== ČERNÝ PETR (Black Peter) ===================== */
GAMES.cernypetr = (() => {
  // 16 animal pairs (ids 0..31, animal = id >> 1) and the Black Peter card (32)
  const PETR = 32;
  const ANIMALS = [['🐶', 'Dog', 'Pes'], ['🐴', 'Horse', 'Kůň'], ['🐭', 'Mouse', 'Myš'], ['🐰', 'Hare', 'Zajíc'], ['🦊', 'Fox', 'Liška'], ['🐻', 'Bear', 'Medvěd'], ['🐼', 'Panda', 'Panda'], ['🐯', 'Tiger', 'Tygr'],
    ['🦁', 'Lion', 'Lev'], ['🐮', 'Cow', 'Kráva'], ['🐷', 'Pig', 'Prase'], ['🐸', 'Frog', 'Žába'], ['🐵', 'Monkey', 'Opice'], ['🐔', 'Hen', 'Slepice'], ['🦉', 'Owl', 'Sova'], ['🐘', 'Elephant', 'Slon']];
  const an = c => c >> 1;
  const label = c => c === PETR ? tr('Black Peter', 'Černý Petr') : tr(ANIMALS[an(c)][1], ANIMALS[an(c)][2]);
  const card = (c, extra = '', attrs = '') => c == null ? `<div class="card back ${extra}" ${attrs}></div>`
    : c === PETR ? `<div class="card cp petr ${extra}" ${attrs} aria-label="${esc(label(c))}"><span class="em">🐈‍⬛</span><small>${esc(label(c))}</small></div>`
    : `<div class="card cp ${extra}" ${attrs} aria-label="${esc(label(c))}"><span class="em">${ANIMALS[an(c)][0]}</span><small>${esc(label(c))}</small></div>`;
  const active = s => [...Array(s.n).keys()].filter(p => !s.out.includes(p));
  const nextActive = (s, p) => { for (let k = 1; k <= s.n; k++) { const q = (p + k) % s.n; if (!s.out.includes(q)) return q; } return p; };
  const shuffle = a => FR.shuffle(a);
  function stripPairs(h) {
    const keep = [], got = [];
    for (const c of h) { const j = c === PETR ? -1 : keep.findIndex(x => x !== PETR && an(x) === an(c)); if (j >= 0) { got.push(an(c)); keep.splice(j, 1); } else keep.push(c); }
    return { keep, got };
  }
  function checkEnd(s) {
    for (let p = 0; p < s.n; p++) if (!s.hands[p].length && !s.out.includes(p)) s.out.push(p);
    const left = active(s);
    if (left.length <= 1) {
      const L = left.length ? left[0] : s.hands.findIndex(h => h.includes(PETR));
      s.loser = L; s.tally[L]++;
      s.result = { winners: [...Array(s.n).keys()].filter(p => p !== L), loser: L, text: bi('left holding the Black Peter', 'poslední s Černým Petrem v ruce') };
      return true;
    }
    return false;
  }
  function init(opts, n, prev) {
    const deck = shuffle([...Array(33).keys()]);
    const hands = [...Array(n)].map(() => []);
    deck.forEach((c, i) => hands[i % n].push(c));
    const s = { n, hands: [], pairs: Array(n).fill(0), out: [], last: null, result: null, opts: {},
      tally: prev && prev.tally && prev.tally.length === n ? prev.tally.slice() : Array(n).fill(0), round: prev ? (prev.round || 1) + 1 : 1, log: [] };
    hands.forEach((h, p) => { const r = stripPairs(h); s.hands[p] = shuffle(r.keep); s.pairs[p] += r.got.length; });
    let first = prev && prev.loser != null && prev.loser < n ? prev.loser : 0;
    if (checkEnd(s)) return s;
    if (s.out.includes(first)) first = nextActive(s, first);
    s.turn = first; s.from = nextActive(s, first);
    return s;
  }
  function act(s0, p, k) {
    if (s0.result || s0.turn !== p) return null;
    const s = clone(s0), src = s.from, h = s.hands[src];
    if (!(k >= 0 && k < h.length)) return null;
    const c = h.splice(k, 1)[0], mine = s.hands[p];
    const j = c === PETR ? -1 : mine.findIndex(x => x !== PETR && an(x) === an(c));
    if (j >= 0) { mine.splice(j, 1); s.pairs[p]++; } else mine.push(c);
    s.hands[p] = shuffle(mine); s.hands[src] = shuffle(h);
    s.last = { p, src, c, pair: j >= 0 };
    if (checkEnd(s)) return s;
    s.turn = nextActive(s, p); s.from = nextActive(s, s.turn);
    return s;
  }

  function render(el, s, ctx) {
    const ui = ctx.ui;
    if (ui.round !== s.round) { ui.round = s.round; ui.revealed = null; }
    let me = ctx.local ? ui.revealed : ctx.seat;
    const curtain = ctx.local && !s.result && ui.revealed !== s.turn;
    if (ctx.local && s.result) me = null;
    const myTurn = !s.result && me != null && s.turn === me && ctx.canAct(me) && !curtain;
    const role = p => s.out.includes(p) ? tr('safe', 'v bezpečí') : '';
    const seat = p => {
      const pick = myTurn && p === s.from;
      return `<div class="pseat ${p === s.turn && !s.result ? 'now' : ''} ${pick ? 'cppick' : ''}">${ctx.chip(p, role(p), p === s.turn && !s.result)}
      <div class="${pick ? 'cpfan' : 'opphand'}">${s.hands[p].map((c, k) => s.result ? card(c, 'xs') : card(null, pick ? '' : 'xs', pick ? `data-k="${k}" role="button" tabindex="0" aria-label="${tr('Card', 'Karta')} ${k + 1}"` : '')).join('')}</div>
      <small>${tr('cards', 'karet')}: ${s.hands[p].length} · ${tr('pairs', 'párů')}: ${s.pairs[p]} · ${tr('lost', 'prohry')}: ${s.tally[p]}</small></div>`;
    };
    const L = s.last;
    let news = '';
    if (L) {
      const what = me != null && (L.p === me || L.pair || s.result) ? `${L.c === PETR ? '🐈‍⬛' : ANIMALS[an(L.c)][0]} ${esc(label(L.c))}` : '';
      news = L.p === me ? (L.pair ? tr(`You drew ${what} — a pair, discarded.`, `Tažená karta: ${what} — pár jde pryč.`) : tr(`You drew ${what}.`, `Tažená karta: ${what}.`))
        : L.src === me ? tr(`${esc(ctx.name(L.p))} drew a card from you${L.pair ? ` and discarded a pair: ${what}` : ''}.`, `${esc(ctx.name(L.p))} táhne kartu od vás${L.pair ? ` a odhazuje pár: ${what}` : ''}.`)
        : tr(`${esc(ctx.name(L.p))} drew from ${esc(ctx.name(L.src))}${L.pair ? ` — pair: ${what}` : ''}.`, `${esc(ctx.name(L.p))} táhne od hráče ${esc(ctx.name(L.src))}${L.pair ? ` — pár: ${what}` : ''}.`);
    }
    const hand = me != null ? s.hands[me].slice().sort((a, b) => a - b) : [];
    let mine = '';
    if (curtain) mine = `<div class="curtain"><p>${tr('Pass the device to', 'Předejte zařízení — na řadě je')} <b>${esc(ctx.name(s.turn))}</b></p><button class="btn" data-a="reveal">${tr("I'm", 'Jsem')} ${esc(ctx.name(s.turn))} — ${tr('show my cards', 'ukázat moje karty')}</button></div>`;
    else if (me != null) mine = `<p class="mylabel">${ctx.chip(me, role(me), myTurn)} <small>${tr('pairs', 'párů')}: ${s.pairs[me]} · ${tr('lost', 'prohry')}: ${s.tally[me]}</small></p>
      <div class="myhand" style="--n:${Math.max(hand.length, 1)}">${hand.map(c => card(c, L && L.p === me && !L.pair && L.c === c ? 'new' : '')).join('') || `<p class="muted">${tr('No cards — you are safe!', 'Žádné karty — jste v bezpečí!')}</p>`}</div>
      ${s.result ? '' : `<p class="muted small">${myTurn ? tr(`Draw a card from ${esc(ctx.name(s.from))} — tap one of their cards.`, `Táhněte kartu od hráče ${esc(ctx.name(s.from))} — klepněte na kteroukoli z karet.`) : `${tr('Waiting for', 'Na tahu je')} ${esc(ctx.name(s.turn))}<span class="dots"></span>`}</p>`}`;
    el.innerHTML = `<div class="felt dkfelt cpfelt">
      <div class="seats">${[...Array(s.n).keys()].filter(p => p !== me).map(seat).join('')}</div>
      <p class="cpnews">${news || tr('Pairs from the deal are already discarded. Avoid ending up with the Black Peter!', 'Páry z rozdání jsou už odhozené. Hlavně nezůstaňte s Černým Petrem!')}</p>
      <div class="mine">${mine}</div></div>`;
    el.querySelector('.felt').onclick = e => {
      if (e.target.closest('[data-a=reveal]')) { ui.revealed = s.turn; ctx.rerender(); return; }
      const k = e.target.closest('[data-k]');
      if (k && myTurn) { const n = act(s, me, +k.dataset.k); if (n) { if (ctx.local) ui.revealed = null; ctx.commit(n); } }
    };
    el.querySelectorAll('[data-k]').forEach(c => c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); } });
  }
  return {
    id: 'cernypetr', players: [2, 6], ownScores: true, draws: false,
    get title() { return tr('Black Peter', 'Černý Petr'); },
    get tag() { return tr('Cards · 2–6 players', 'Karty · 2–6 hráčů'); },
    get blurb() { return tr('Draw cards from your neighbour, discard animal pairs, and don\'t get stuck with the Black Peter.', 'Tahejte karty od souseda, odhazujte zvířecí páry a nezůstaňte s Černým Petrem.'); },
    options: [],
    head: (s, ctx) => s.result ? tr(`${ctx.name(s.result.loser)} is the Black Peter`, `${ctx.name(s.result.loser)} má Černého Petra`) : null,
    init, render,
    status: (s, ctx) => ({ turnSeat: s.turn, text: tr(`${ctx.name(s.turn)} draws from ${ctx.name(s.from)}`, `${ctx.name(s.turn)} táhne od hráče ${ctx.name(s.from)}`) }),
    bot: (s, p) => act(s, p, Math.floor(Math.random() * s.hands[s.from].length)),
    toAct: s => s.result ? [] : [s.turn],
    get botNote() { return tr('There is no skill in drawing blind, so the computer simply picks a random card — just like you, it can only hope.', 'Tahání naslepo je čistá náhoda, takže počítač prostě vybere náhodnou kartu — stejně jako vy může jen doufat.'); },
    get rules() { return tr(`<p>33 cards: sixteen pairs of animals and one <b>Black Peter</b>. All cards are dealt and everyone discards their pairs straight away (done automatically).</p>
      <p>On your turn, draw one card blind from the next player's hand. If it makes a pair, it is discarded. Cards are shuffled after every draw, so nobody knows where the Black Peter sits. Players who run out of cards are safe. The last player left — always holding the Black Peter — loses.</p>`,
      `<p>Hraje se s 33 kartami: šestnáct párů zvířátek a jeden <b>Černý Petr</b>. Rozdají se všechny karty a každý hned odhodí své páry (to se děje automaticky).</p>
      <p>Na tahu si naslepo vytáhnete jednu kartu od dalšího hráče. Pokud s ní máte pár, odhodí se. Karty se po každém tahu zamíchají, takže nikdo neví, kde Černý Petr je. Komu dojdou karty, je v bezpečí. Poslední hráč, kterému vždy zbude Černý Petr, prohrává.</p>`); },
    _test: { init, act }
  };
})();

/* ===================== PEXESO (memory) ===================== */
GAMES.pexeso = (() => {
  const PICS = ['🍎', '🍌', '🍒', '🍇', '🍉', '🍓', '🍍', '🥕', '🌽', '🍄', '🌻', '🌵', '🌈', '⭐', '🌙', '☀️', '⚽', '🎈', '🎸', '🚲', '🚀', '⛵', '🚂', '🏠', '🐢', '🐙', '🦋', '🐞', '🐧', '🦒', '🐳', '🦔'];
  const SIZES = { 12: [6, 4], 18: [6, 6], 24: [8, 6], 32: [8, 8] };
  function init(opts, n, prev) {
    const size = +(opts.size || 18), pics = FR.shuffle([...Array(32).keys()]).slice(0, size);
    const board = FR.shuffle(pics.concat(pics));
    return { opts: { size: String(size) }, n, board, taken: board.map(() => -1), open: [], miss: null, seen: [], pairs: Array(n).fill(0),
      turn: prev && prev.result ? (prev.first + 1) % n : 0, first: prev && prev.result ? (prev.first + 1) % n : 0, result: null, last: null,
      wins: prev && prev.wins && prev.wins.length === n ? prev.wins.slice() : Array(n).fill(0), round: prev ? (prev.round || 1) + 1 : 1 };
  }
  function act(s0, p, i) {
    if (s0.result || s0.turn !== p) return null;
    const s = clone(s0);
    if (!(i >= 0 && i < s.board.length) || s.taken[i] >= 0 || s.open.includes(i)) return null;
    s.miss = null; s.open.push(i); s.seen.push(i); if (s.seen.length > 60) s.seen.shift();
    if (s.open.length === 2) {
      const [a, b] = s.open;
      if (s.board[a] === s.board[b]) {
        s.taken[a] = s.taken[b] = p; s.pairs[p]++; s.last = { p, pic: s.board[a] };
        s.open = [];
        if (s.taken.every(t => t >= 0)) {
          const best = Math.max(...s.pairs), w = [...Array(s.n).keys()].filter(q => s.pairs[q] === best);
          w.forEach(q => s.wins[q]++);
          s.result = { winners: w, text: bi(`${best} ${best === 1 ? 'pair' : 'pairs'}`, `${best} ${best === 1 ? 'pár' : best < 5 ? 'páry' : 'párů'}`) };
        }
      } else { s.miss = [a, b]; s.open = []; s.turn = (p + 1) % s.n; s.last = null; }
    }
    return s;
  }
  // the computer remembers most — but not all — of the recently turned cards
  function bot(s, p) {
    if (s.result || s.turn !== p) return null;
    const free = i => s.taken[i] < 0 && !s.open.includes(i);
    const mem = new Map(); // pic -> [positions]
    const recent = s.seen.slice(-14);
    recent.forEach((i, k) => {
      if (!free(i) && !s.open.includes(i)) return;
      // a deterministic "forget" per card and position in memory keeps the bot consistent between its two flips
      const h = (i * 7919 + s.round * 104729 + p * 31) % 100;
      if (h < 25 && k < recent.length - 4) return;
      const pic = s.board[i]; const a = mem.get(pic) || []; if (!a.includes(i)) a.push(i); mem.set(pic, a);
    });
    const unknown = s.board.map((_, i) => i).filter(i => free(i) && !recent.includes(i));
    const anyFree = s.board.map((_, i) => i).filter(free);
    const rand = a => a[Math.floor(Math.random() * a.length)];
    if (s.open.length === 1) {
      const o = s.open[0], pic = s.board[o];
      const twin = (mem.get(pic) || []).find(i => i !== o && free(i));
      if (twin != null) return act(s, p, twin);
      return act(s, p, rand(unknown.length ? unknown : anyFree));
    }
    for (const [, pos] of mem) { const f = pos.filter(free); if (f.length >= 2) return act(s, p, f[0]); }
    return act(s, p, rand(unknown.length ? unknown : anyFree));
  }
  function render(el, s, ctx) {
    const [cols] = SIZES[s.opts.size] || [6];
    const me = ctx.local ? s.turn : ctx.seat;
    const myTurn = !s.result && me != null && s.turn === me && ctx.canAct(me);
    const cells = s.board.map((pic, i) => {
      const t = s.taken[i], up = t >= 0 || s.open.includes(i) || (s.miss && s.miss.includes(i)) || s.result;
      const cls = t >= 0 ? `got c${t}` : s.open.includes(i) ? 'open' : s.miss && s.miss.includes(i) ? 'miss' : '';
      return `<button class="px ${up ? 'up' : ''} ${cls}" data-i="${i}" ${myTurn && t < 0 && !s.open.includes(i) ? '' : 'disabled'} aria-label="${up ? PICS[pic] : tr('Hidden card', 'Zakrytá karta')} ${i + 1}">${up ? `<span>${PICS[pic]}</span>` : ''}</button>`;
    }).join('');
    const info = s.miss ? tr('No match — the cards turn back on the next flip.', 'Nejsou stejné — karty se otočí zpět při dalším otočení.')
      : s.last && s.last.p === s.turn && !s.result ? tr(`${esc(ctx.name(s.turn))} found a pair ${PICS[s.last.pic]} and goes again!`, `${esc(ctx.name(s.turn))}: pár ${PICS[s.last.pic]} — hraje znovu!`)
      : tr('Turn over two cards. A pair is yours and you go again.', 'Otočte dvě karty. Pár je váš a hrajete znovu.');
    el.innerHTML = `<div class="pxwrap">
      <div class="pxscore">${[...Array(s.n).keys()].map(p => `<span class="${p === s.turn && !s.result ? 'now' : ''}">${ctx.chip(p, `${s.pairs[p]}`, p === s.turn && !s.result)}</span>`).join('')}</div>
      <div class="pxgrid" style="--cols:${cols}">${cells}</div>
      <p class="muted small">${info} ${s.wins.some(x => x) ? `· ${tr('games won', 'vyhrané hry')}: ${[...Array(s.n).keys()].map(p => `${esc(ctx.name(p))} ${s.wins[p]}`).join(', ')}` : ''}</p></div>`;
    el.querySelector('.pxgrid').onclick = e => { const b = e.target.closest('[data-i]'); if (!b || !myTurn) return; const n = act(s, me, +b.dataset.i); if (n) ctx.commit(n); };
  }
  return {
    id: 'pexeso', players: [2, 6], ownScores: true, draws: false,
    get title() { return tr('Pexeso (Memory)', 'Pexeso'); },
    get tag() { return tr('Memory · 2–6 players', 'Paměť · 2–6 hráčů'); },
    get blurb() { return tr('Turn over two cards at a time and remember where everything is. Most pairs wins.', 'Otáčejte vždy dvě karty a pamatujte si, kde co leží. Vyhrává ten, kdo najde nejvíc párů.'); },
    get options() { return [{ key: 'size', label: tr('Pairs', 'Počet párů'), choices: [['12', '12'], ['18', '18'], ['24', '24'], ['32', '32']], def: '18' }]; },
    init, render, bot,
    botDelay: s => s.miss ? 1500 : 800,
    status: (s, ctx) => ({ turnSeat: s.turn, text: `${tr('Pairs', 'Páry')}: ${[...Array(s.n).keys()].map(p => `${ctx.name(p)}: ${s.pairs[p]}`).join(" · ")}` }),
    toAct: s => s.result ? [] : [s.turn],
    get botNote() { return tr('Remembers most of the last dozen or so cards turned over (but forgets some), takes any pair it knows about, and otherwise turns cards nobody has seen yet.', 'Pamatuje si většinu z posledních zhruba dvanácti otočených karet (ale něco zapomene), bere každý pár, o kterém ví, a jinak otáčí karty, které ještě nikdo neviděl.'); },
    get rules() { return tr(`<p>All cards lie face down in a grid. On your turn, turn over two cards. If they match, you keep the pair and go again. If not, everyone gets a look, the cards turn back over and the next player goes.</p><p>When every pair is found, the player with the most pairs wins.</p>`,
      `<p>Všechny karty leží rubem nahoru v mřížce. Na tahu otočíte dvě karty. Pokud jsou stejné, pár si necháte a hrajete znovu. Pokud ne, všichni si je prohlédnou, karty se otočí zpět a hraje další hráč.</p><p>Když jsou nalezeny všechny páry, vyhrává hráč s nejvíce páry.</p>`); },
    _test: { init, act, bot }
  };
})();

/* ===================== BLACKJACK (European) ===================== */
GAMES.blackjack = (() => {
  const best = () => { try { return +localStorage.getItem('gn_bj_best') || 0; } catch (e) { return 0; } };
  const saveBest = v => { try { localStorage.setItem('gn_bj_best', String(v)); } catch (e) {} };
  const DECKS = 6, START = 10, GOAL = 20;
  const val = c => { const r = FR.rank(c); return r === 1 ? 11 : r > 10 ? 10 : r; };
  function total(cards) {
    let t = 0, aces = 0;
    for (const c of cards) { t += val(c); if (FR.rank(c) === 1) aces++; }
    while (t > 21 && aces) { t -= 10; aces--; }
    return { t, soft: aces > 0 };
  }
  const isBJ = h => h.cards.length === 2 && !h.split && total(h.cards).t === 21;
  const fmtU = x => (Math.round(x * 2) / 2).toLocaleString('cs-CZ', { maximumFractionDigits: 1 }) + ' Kč';
  function draw(s) {
    if (!s.shoe.length) { s.shoe = FR.shuffle(FR.deck(DECKS, false)); s.shuffled = true; }
    return s.shoe.pop();
  }
  function init(opts, n, prev) {
    const solo = opts.mode === 'solo' || n === 1;
    const s = { opts: { mode: solo ? 'solo' : 'duel' }, n, solo, shoe: FR.shuffle(FR.deck(DECKS, false)), shuffled: false,
      bank: Array(n).fill(START), peak: START, hands: 0, dealer: [], boxes: [...Array(n)].map(() => ({ hands: [], ins: null, net: null })),
      phase: 'bet', order: [], oi: 0, turn: -1, round: 0, result: null, stake: Array(n).fill(null), last: Array(n).fill(0), fresh: true,
      wins: prev && prev.wins && prev.wins.length === n ? prev.wins.slice() : Array(n).fill(0), match: prev ? (prev.match || 1) + 1 : 1 };
    return startBetting(s);
  }
  // betting round: players place their stake one after another (same order as the coming hand), then the cards are dealt
  function startBetting(s) {
    const first = (s.round + 2) % s.n;
    s.order = [...Array(s.n).keys()].map(k => (first + k) % s.n); s.oi = 0;
    s.stake = Array(s.n).fill(null); s.phase = 'bet'; s.turn = s.order[0];
    return s;
  }
  // start a new hand: everyone stakes the bet, two cards each, dealer one face-up card (no hole card)
  function deal(s) {
    s.round++; s.hands++; s.shuffled = false; s.fresh = false;
    if (s.shoe.length < 78) { s.shoe = FR.shuffle(FR.deck(DECKS, false)); s.shuffled = true; } // cut card at roughly three quarters
    s.dealer = [];
    s.boxes = s.boxes.map((b, p) => { const bet = s.stake[p]; s.bank[p] -= bet; return { hands: [{ cards: [], bet, done: false }], ins: null, net: null, h: 0 }; });
    for (let k = 0; k < 2; k++) { s.boxes.forEach(b => b.hands[0].cards.push(draw(s))); if (!k) s.dealer.push(draw(s)); }
    const ace = FR.rank(s.dealer[0]) === 1;
    s.boxes.forEach((b, p) => { b.ins = ace && s.bank[p] >= b.hands[0].bet / 2 ? 'ask' : null; if (isBJ(b.hands[0])) { b.hands[0].done = true; } });
    const first = (s.round + 1) % s.n;
    s.order = [...Array(s.n).keys()].map(k => (first + k) % s.n); s.oi = 0; s.phase = 'play';
    return advance(s);
  }
  // move to the next box/hand that still needs a decision; when none is left, the dealer plays
  function advance(s) {
    while (s.oi < s.order.length) {
      const p = s.order[s.oi], b = s.boxes[p];
      if (b.ins === 'ask') { s.turn = p; return s; }
      while (b.h < b.hands.length && b.hands[b.h].done) b.h++;
      if (b.h < b.hands.length) { s.turn = p; return s; }
      s.oi++;
    }
    return dealerPlays(s);
  }
  function dealerPlays(s) {
    s.turn = -1;
    const live = s.boxes.some(b => b.hands.some(h => total(h.cards).t <= 21 && !isBJ(h)));
    s.dealer.push(draw(s));
    if (live) while (total(s.dealer).t < 17) s.dealer.push(draw(s)); // stands on all 17s
    const d = total(s.dealer).t, dBJ = s.dealer.length === 2 && d === 21;
    s.boxes.forEach((b, p) => {
      let back = 0, staked = 0;
      for (const h of b.hands) {
        const t = total(h.cards).t; staked += h.bet;
        if (t > 21) h.out = 'bust';
        else if (isBJ(h)) { if (dBJ) { h.out = 'push'; back += h.bet; } else { h.out = 'bj'; back += h.bet * 2.5; } }
        else if (dBJ) h.out = 'lose'; // European no-hole-card rule: dealer blackjack takes doubles and splits too
        else if (d > 21 || t > d) { h.out = 'win'; back += h.bet * 2; }
        else if (t === d) { h.out = 'push'; back += h.bet; }
        else h.out = 'lose';
      }
      if (typeof b.ins === 'number') { staked += b.ins; if (dBJ) back += b.ins * 3; }
      s.bank[p] += back; b.net = back - staked;
    });
    s.stake = Array(s.n).fill(null);
    if (s.solo) {
      s.peak = Math.max(s.peak, s.bank[0]);
      if (s.bank[0] < 100) { s.phase = 'done'; s.result = { winners: [], solo: true, text: bi(`after ${s.hands} hands`, `po ${s.hands} hrách`) }; return s; }
      return startBetting(s);
    }
    const up = [...Array(s.n).keys()].filter(p => s.bank[p] >= GOAL), broke = [...Array(s.n).keys()].filter(p => s.bank[p] < 1);
    let w = null, text;
    if (up.length) { const best = Math.max(...up.map(p => s.bank[p])); w = up.filter(p => s.bank[p] === best); text = bi(`reached ${GOAL} chips`, `dosahuje ${GOAL} žetonů`); }
    else if (broke.length) { w = [...Array(s.n).keys()].filter(p => !broke.includes(p)); text = w.length ? bi('the opponent ran out of chips', 'soupeři došly žetony') : bi('both ran out of chips together', 'oběma došly žetony naráz'); }
    if (w) { s.phase = 'done'; if (w.length === 1) s.wins[w[0]]++; s.result = { winners: w.length === 1 ? w : [], text }; return s; }
    return startBetting(s);
  }
  function canDouble(s, p, h) { const t = total(h.cards).t; return h.cards.length === 2 && !h.split && t < 21 && s.bank[p] >= h.bet; }
  function canSplit(s, p, b, h) { return b.hands.length === 1 && h.cards.length === 2 && val(h.cards[0]) === val(h.cards[1]) && s.bank[p] >= h.bet; }
  function act(s0, p, a, arg) {
    if (s0.result) return null;
    const s = clone(s0);
    if (a === 'bet') {
      if (s.phase !== 'bet' || s.turn !== p) return null;
      const bet = Math.floor(+arg);
      if (!(bet >= 100 && bet <= s.bank[p])) return null;
      s.stake[p] = bet; s.last[p] = bet; s.oi++;
      if (s.oi < s.order.length) { s.turn = s.order[s.oi]; return s; }
      return deal(s);
    }
    if (s.phase !== 'play' || s.turn !== p) return null;
    const b = s.boxes[p];
    if (b.ins === 'ask') {
      if (a === 'ins') { const x = b.hands[0].bet / 2; s.bank[p] -= x; b.ins = x; return advance(s); }
      if (a === 'noins') { b.ins = null; return advance(s); }
      return null;
    }
    const h = b.hands[b.h];
    if (a === 'hit') { h.cards.push(draw(s)); if (total(h.cards).t >= 21) h.done = true; }
    else if (a === 'stand') h.done = true;
    else if (a === 'double') { if (!canDouble(s, p, h)) return null; s.bank[p] -= h.bet; h.bet *= 2; h.doubled = true; h.cards.push(draw(s)); h.done = true; }
    else if (a === 'split') {
      if (!canSplit(s, p, b, h)) return null;
      s.bank[p] -= h.bet;
      const aces = FR.rank(h.cards[0]) === 1;
      b.hands = [{ cards: [h.cards[0], draw(s)], bet: h.bet, split: true, done: aces }, { cards: [h.cards[1], draw(s)], bet: h.bet, split: true, done: aces }];
      b.hands.forEach(x => { if (total(x.cards).t === 21) x.done = true; });
      b.h = 0;
    } else return null;
    return advance(s);
  }

  /* ---------- bot: basic strategy for European no-hole-card, dealer stands on soft 17 ---------- */
  function bot(s, p) {
    if (s.result || s.turn !== p) return null;
    if (s.phase === 'bet') return act(s, p, 'bet', 1);
    if (s.phase !== 'play') return null;
    const b = s.boxes[p];
    if (b.ins === 'ask') return act(s, p, 'noins');
    const h = b.hands[b.h], up = val(s.dealer[0]), { t, soft } = total(h.cards);
    if (canSplit(s, p, b, h)) {
      const r = val(h.cards[0]);
      const split = r === 11 ? up <= 10 : r === 8 ? up <= 9 : r === 9 ? (up <= 9 && up !== 7) : r === 7 ? up <= 7 : r === 6 ? up <= 6 : (r === 2 || r === 3) ? (up >= 4 && up <= 7) : false;
      if (split) return act(s, p, 'split');
    }
    if (canDouble(s, p, h) && (soft ? ((t <= 14 && up >= 5 && up <= 6) || (t <= 16 && up >= 4 && up <= 6) || (t <= 18 && up >= 3 && up <= 6)) : ((t === 11 && up <= 9) || (t === 10 && up <= 9) || (t === 9 && up >= 3 && up <= 6)))) return act(s, p, 'double');
    let stand;
    if (soft) stand = t >= 19 || (t === 18 && up <= 8);
    else stand = t >= 17 || (t >= 13 && up <= 6) || (t === 12 && up >= 4 && up <= 6);
    return act(s, p, stand ? 'stand' : 'hit');
  }

  /* ---------- rendering ---------- */
  // casino chips: denomination → colour; a stake is drawn as a stack, biggest chips at the bottom
  const DEN = [[100000, 'k'], [20000, 'p'], [5000, 'b'], [1000, 'g'], [500, 'r'], [100, 'w'], [50, 'h']];
  const chipLabel = v => v >= 1000 ? v / 1000 + 'k' : String(v);
  const chip = (v, extra = '') => `<span class="chp c-${DEN.find(d => d[0] === v)[1]} ${extra}"><span>${chipLabel(v)}</span></span>`;
  function stack(x, cls = '') {
    const out = []; let r = Math.round(x * 2) / 2;
    for (const [v] of DEN) while (r >= v - 1e-9 && out.length < 40) { out.push(v); r -= v; }
    const shown = out.slice(0, 10);
    return `<span class="chstack ${cls}" style="--k:${shown.length}">${shown.map((v, i) => `<span class="chs" style="--i:${i}">${chip(v)}</span>`).join('')}<b class="chamt">${fmtU(x)}</b></span>`;
  }
  const OUT = { bust: ['Bust', 'Přes'], bj: ['Blackjack!', 'Blackjack!'], push: ['Push', 'Remíza'], win: ['Win', 'Výhra'], lose: ['Lose', 'Prohra'] };
  const totLabel = (cards, final) => { const { t, soft } = total(cards); return cards.length === 2 && t === 21 ? 'BJ' : soft && t < 21 && !final ? `${t - 10}/${t}` : `${t}`; };
  // after the players are done, the dealer's cards are turned one at a time (purely visual)
  const REVEAL_MS = 800;
  const revealing = (s, ui) => ui && ui.bjRev === s.hands && ui.bjRevN < s.dealer.length;
  function render(el, s, ctx) {
    const ui = ctx.ui;
    const ended0 = s.phase !== 'play' && s.hands > 0;
    if (ui.bjRev == null) { ui.bjRev = ended0 ? s.hands : -1; ui.bjRevN = s.dealer.length; }
    if (ended0 && ui.bjRev !== s.hands) {
      ui.bjRev = s.hands; ui.bjRevN = 1;
      const tick = () => { if (ui.bjRev !== s.hands) return; ui.bjRevN++; ctx.rerender(); if (ui.bjRevN < s.dealer.length) ui.bjRevT = setTimeout(tick, REVEAL_MS); };
      clearTimeout(ui.bjRevT); if (s.dealer.length > 1) ui.bjRevT = setTimeout(tick, REVEAL_MS);
    }
    const rev = revealing(s, ui);
    const myTurn = (s.phase === 'play' || s.phase === 'bet') && s.turn >= 0 && (ctx.local ? ctx.canAct(s.turn) : s.turn === ctx.seat && ctx.canAct(ctx.seat));
    const betting = s.phase === 'bet' && !s.result;
    // pending stake of whoever is choosing a bet on this device
    if (betting && myTurn) {
      const key = s.round + ':' + s.turn, max = Math.floor(s.bank[s.turn]);
      if (ui.stakeFor !== key) { ui.stakeFor = key; ui.stake = Math.min(s.last[s.turn] || 0, max); }
      ui.stake = Math.max(0, Math.min(ui.stake, max));
    }
    const dCards = rev ? s.dealer.slice(0, ui.bjRevN) : s.dealer;
    const dealerTot = total(dCards).t;
    const ended = s.phase !== 'play' && !rev;
    const dealer = `<div class="bjdealer"><span class="bjlbl">${tr('Dealer', 'Krupiér')}</span>
      <div class="bjcards">${dCards.map((c, i) => FR.card(c, 'sm' + (rev && i === dCards.length - 1 && i > 0 ? ' bjnew' : ''))).join('')}${s.phase === 'play' || rev ? FR.card(null, 'sm') : ''}</div>
      <span class="bjtot">${dCards.length ? (ended ? (dealerTot > 21 ? tr('Bust', 'Přes') + ` (${dealerTot})` : totLabel(dCards, true)) : totLabel(dCards)) : ''}</span></div>`;
    const box = p => {
      const b = s.boxes[p], active = !rev && (s.phase === 'play' || betting) && s.turn === p;
      const bankP = rev && b.net != null ? s.bank[p] - b.net : s.bank[p];
      const bar = s.solo ? '' : `<div class="bjbar"><i style="width:${Math.max(0, Math.min(100, bankP / GOAL * 100))}%"></i></div>`;
      let spot = '';
      if (betting && !rev) {
        const placed = s.stake[p], pending = myTurn && s.turn === p ? ui.stake : null;
        const amt = placed != null ? placed : pending;
        spot = `<div class="bjspot ${placed != null ? 'set' : pending != null ? 'pend' : ''}">${amt ? stack(amt) : `<small>${s.turn === p ? tr('place your bet', 'vsaďte') : tr('bet', 'sázka')}</small>`}</div>`;
      }
      return `<div class="bjbox ${active ? 'now' : ''}">
        ${spot}
        <div class="bjhands ${betting && !rev ? 'old' : ''}">${b.hands.map((h, i) => `<div class="bjhand ${s.phase === 'play' && active && i === b.h && b.ins !== 'ask' ? 'cur' : ''} ${h.out ? 'o-' + h.out : ''}">
          <div class="bjcards">${h.cards.map(c => FR.card(c, 'sm')).join('')}</div>
          <div class="bjmeta">${stack(h.bet, 'sm')}<b>${h.split && total(h.cards).t === 21 && h.cards.length === 2 ? '21' : totLabel(h.cards, h.done || ended)}</b>${h.out && !rev ? `<em>${tr(...OUT[h.out])}</em>` : ''}</div></div>`).join('')}</div>
        ${typeof b.ins === 'number' ? `<small class="muted">${tr('insured', 'pojištěno')} ${fmtU(b.ins)}</small>` : ''}
        <div class="bjwho">${ctx.chip(p, '', active)}</div>
        <div class="bjbank">${tr('Chips', 'Žetony')}: <b>${fmtU(bankP)}</b>${s.solo ? '' : ` / ${GOAL}`}${b.net != null && ended ? ` <span class="${b.net > 0 ? 'up' : b.net < 0 ? 'dn' : ''}">${b.net > 0 ? '+' : b.net === 0 ? '±' : ''}${fmtU(b.net)}</span>` : ''}</div>${bar}
      </div>`;
    };
    let controls = '';
    if (rev) controls = `<p class="muted">${tr('The dealer draws', 'Krupiér táhne')}<span class="dots"></span></p>`;
    else if (!s.result && s.turn >= 0) {
      const who = ctx.local && s.n > 1 ? `<p class="muted small">${tr('Playing:', 'Hraje:')} <b>${esc(ctx.name(s.turn))}</b></p>` : '';
      if (betting) {
        if (myTurn) {
          const max = Math.floor(s.bank[s.turn]), lastBettor = s.oi === s.order.length - 1;
          controls = `<div class="bjrack">${DEN.filter(d => d[0] >= 1 && d[0] <= max).reverse().map(([v]) => `<button class="chpbtn" data-add="${v}" ${ui.stake + v > max ? 'disabled' : ''} title="+${v}">${chip(v)}</button>`).join('')}</div>
            <div class="row bjbtns"><button class="btn ghost" data-a="clr" ${ui.stake ? '' : 'disabled'}>${tr('Clear', 'Smazat')}</button>
            <button class="btn ghost" data-a="allin" ${ui.stake === max ? 'disabled' : ''}>${tr('All in', 'Vše')}</button>
            <button class="btn sun" data-a="bet" ${ui.stake >= 100 ? '' : 'disabled'}>${lastBettor ? tr('Deal', 'Rozdat') : tr('Place bet', 'Vsadit')} (${fmtU(ui.stake)})</button></div>${who}`;
        } else controls = `<p class="muted">${esc(ctx.name(s.turn))} ${tr('is placing a bet', 'sází')}<span class="dots"></span></p>`;
      } else if (s.phase === 'play') {
        const b = s.boxes[s.turn], h = b.hands[b.h];
        if (myTurn) {
          if (b.ins === 'ask') controls = `<p>${tr(`The dealer shows an ace. Insurance costs ${fmtU(h.bet / 2)} and pays 2:1 if the dealer gets blackjack.`, `Krupiér má eso. Pojištění stojí ${fmtU(h.bet / 2)} a vyplácí 2:1, pokud krupiér dostane blackjack.`)}</p>
            <div class="row"><button class="btn" data-a="ins">${tr('Insure', 'Pojistit')}</button><button class="btn ghost" data-a="noins">${tr('No insurance', 'Bez pojištění')}</button></div>${who}`;
          else controls = `<div class="row bjbtns"><button class="btn" data-a="hit">${tr('Hit', 'Další karta')}</button><button class="btn ghost" data-a="stand">${tr('Stand', 'Stojím')}</button>
            <button class="btn ghost" data-a="double" ${canDouble(s, s.turn, h) ? '' : 'disabled'}>${tr('Double', 'Zdvojit')}</button><button class="btn ghost" data-a="split" ${canSplit(s, s.turn, b, h) ? '' : 'disabled'}>${tr('Split', 'Rozdělit')}</button></div>${who}`;
        } else controls = `<p class="muted">${tr('Waiting for', 'Na tahu je')} ${esc(ctx.name(s.turn))}<span class="dots"></span></p>`;
      }
    }
    const info = s.solo ? `${tr('Hands', 'Odehráno')}: ${s.hands}`
      : `${tr(`First to ${GOAL} chips wins; whoever runs out first loses.`, `Kdo první dosáhne ${GOAL} žetonů, vyhrává; komu první dojdou, prohrává.`)}${s.wins.some(x => x) ? ` · ${tr('matches', 'zápasy')}: ${[...Array(s.n).keys()].map(p => `${esc(ctx.name(p))} ${s.wins[p]}`).join(' : ')}` : ''}`;
    el.innerHTML = `<div class="felt bjfelt">
      ${dealer}
      <p class="bjrule">${tr('Blackjack pays 3 to 2 · Dealer stands on all 17s · Insurance pays 2 to 1', 'Blackjack platí 3 : 2 · Krupiér stojí na 17 · Pojištění platí 2 : 1')}${s.shuffled ? ` · <b>${tr('new shoe', 'nová bota')}</b>` : ''}</p>
      <div class="bjboxes">${[...Array(s.n).keys()].map(box).join('')}</div>
      <div class="bjctl">${controls}</div>
      <p class="muted small bjinfo">${info}</p></div>`;
    el.querySelector('.felt').onclick = e => {
      if (!myTurn || rev) return;
      const ad = e.target.closest('[data-add]'); if (ad) { if (!ad.disabled) { ui.stake = Math.min(Math.floor(s.bank[s.turn]), ui.stake + +ad.dataset.add); ctx.rerender(); } return; }
      const a = e.target.closest('[data-a]'); if (!a || a.disabled) return;
      const k = a.dataset.a;
      if (k === 'clr') { ui.stake = 0; ctx.rerender(); return; }
      if (k === 'allin') { ui.stake = Math.floor(s.bank[s.turn]); ctx.rerender(); return; }
      const n = k === 'bet' ? act(s, s.turn, 'bet', ui.stake) : act(s, s.turn, k); if (n) ctx.commit(n);
    };
  }
  return {
    id: 'blackjack', players: [1, 1], ownScores: true, draws: false, solo: true, soloOnly: true,
    get title() { return 'Blackjack'; },
    get tag() { return tr('Casino · against the house', 'Kasino · proti kasinu'); },
    get blurb() { return tr('European blackjack against the dealer: 3 to 2 for blackjack, double on any two cards, split and insurance. Play for your coins.', 'Evropský blackjack proti krupiérovi: blackjack platí 3 : 2, zdvojit na jakékoli dvě karty, dělení i pojištění. Hrajete o své mince.'); },
    options: [],
    head: (s, ctx) => s.result && s.result.solo ? tr('Out of chips', 'Došly žetony') : null,
    init, render, bot,
    status: (s, ctx) => { const ui = ctx.ui, hide = ui && ui.bjRev != null && s.phase !== 'play' && s.hands > 0 && (ui.bjRev !== s.hands ? s.dealer.length > 1 : ui.bjRevN < s.dealer.length);
      const bk = p => hide && s.boxes[p].net != null ? s.bank[p] - s.boxes[p].net : s.bank[p];
      return { turnSeat: hide ? -1 : s.phase === 'play' || s.phase === 'bet' ? s.turn : -1,
      text: s.solo ? `${tr('Chips', 'Žetony')}: ${fmtU(bk(0))}` : [...Array(s.n).keys()].map(p => `${ctx.name(p)} ${fmtU(bk(p))}`).join(' · ') + ` / ${GOAL}` }; },
    botDelay: s => s.phase === 'bet' && s.oi === 0 && s.hands > 0 ? REVEAL_MS * Math.max(0, s.dealer.length - 1) + 800 : 650,
    toAct: s => s.result || s.turn < 0 || (s.phase !== 'play' && s.phase !== 'bet') ? [] : [s.turn],
    get botNote() { return tr('Always bets one chip and plays textbook basic strategy for a European table: never takes insurance, splits aces and eights (but not against a ten or ace where the dealer has no hole card), doubles 10 and 11 against 2–9 and soft hands like A‑4 to A‑7 against a weak dealer card, stands on 12–16 against a weak dealer card and hits against a strong one.', 'Vždy sází jeden žeton a hraje učebnicovou základní strategii pro evropský stůl: nikdy se nepojišťuje, dělí esa a osmičky (ne však proti desítce či esu, protože krupiér nemá skrytou kartu), zdvojuje 10 a 11 proti 2–9 a měkké ruce A‑4 až A‑7 proti slabé kartě krupiéra, na 12–16 stojí proti slabé kartě krupiéra a proti silné bere.'); },
    get rules() { return tr(`<p><b>Casino:</b> you play against the house for your coins. The coins you bring to the table become your chips, and every win or loss changes your coins straight away. Leave whenever you like; if you run out of chips the table closes.</p>
      <p>European rules with six decks: the dealer gets one face-up card and takes the second only after the players are done, then draws to 17 and stands on all 17s. Get closer to 21 than the dealer without going over; picture cards count 10, aces 1 or 11. Blackjack (ace + ten-card in your first two cards) pays 3:2. You may <b>double</b> on any first two cards (one more card only), and <b>split</b> a pair once (split aces get one card each; 21 after a split isn't blackjack). If the dealer shows an ace you may take <b>insurance</b> for half your bet, paying 2:1. If the dealer makes blackjack, all doubled and split bets are lost too.</p>`,
      `<p><b>Kasino:</b> hrajete proti kasinu o své mince. Mince, které přinesete ke stolu, se stanou žetony a každá výhra či prohra hned změní vaše mince. Odejít můžete kdykoli; když vám dojdou žetony, stůl se zavře.</p>
      <p>Evropská pravidla se šesti balíčky: krupiér dostane jednu kartu lícem nahoru a druhou si bere, až hráči dohrají; pak táhne do 17 a na každé 17 stojí. Cílem je mít blíž k 21 než krupiér a nepřetáhnout; obrázky mají hodnotu 10, eso 1 nebo 11. Blackjack (eso a desítková karta z prvních dvou karet) platí 3 : 2. Na jakékoli první dvě karty můžete <b>zdvojit</b> (dostanete už jen jednu kartu) a pár můžete jednou <b>rozdělit</b> (rozdělená esa dostanou po jedné kartě; 21 po rozdělení není blackjack). Když má krupiér eso, můžete se <b>pojistit</b> za polovinu sázky, pojištění vyplácí 2 : 1. Pokud krupiér udělá blackjack, propadají i zdvojené a rozdělené sázky.</p>`); },
    _test: { init, act, bot, total }
  };
})();

/* ===================== ULTIMATE TEXAS HOLD'EM (players vs the dealer) ===================== */
GAMES.uth = (() => {
  const best = () => { try { return +localStorage.getItem('gn_uth_best') || 0; } catch (e) { return 0; } };
  const saveBest = v => { try { localStorage.setItem('gn_uth_best', String(v)); } catch (e) {} };
  const START = 20, GOAL = 100;
  const R = c => { const r = FR.rank(c); return r === 1 ? 14 : r; };
  const fmtU = x => (Math.round(x * 2) / 2).toLocaleString('cs-CZ', { maximumFractionDigits: 1 }) + ' Kč';

  /* ---------- hand evaluation: [category, tie-breakers…], category 0 = high card … 8 = straight flush ---------- */
  function ev5(cs) {
    const rs = cs.map(R).sort((a, b) => b - a), ss = cs.map(FR.suit);
    const flush = ss.every(x => x === ss[0]);
    const u = [...new Set(rs)];
    let sh = 0;
    if (u.length === 5) { if (rs[0] - rs[4] === 4) sh = rs[0]; else if (rs[0] === 14 && rs[1] === 5) sh = 5; }
    if (sh && flush) return [8, sh];
    const cnt = {}; rs.forEach(r => cnt[r] = (cnt[r] || 0) + 1);
    const g = Object.entries(cnt).map(([r, n]) => [n, +r]).sort((a, b) => b[0] - a[0] || b[1] - a[1]);
    if (g[0][0] === 4) return [7, g[0][1], g[1][1]];
    if (g[0][0] === 3 && g[1][0] === 2) return [6, g[0][1], g[1][1]];
    if (flush) return [5, ...rs];
    if (sh) return [4, sh];
    if (g[0][0] === 3) return [3, g[0][1], g[1][1], g[2][1]];
    if (g[0][0] === 2 && g[1][0] === 2) return [2, g[0][1], g[1][1], g[2][1]];
    if (g[0][0] === 2) return [1, g[0][1], g[1][1], g[2][1], g[3][1]];
    return [0, ...rs];
  }
  const cmp = (a, b) => { for (let i = 0; i < Math.max(a.length, b.length); i++) { const x = a[i] ?? -1, y = b[i] ?? -1; if (x !== y) return x > y ? 1 : -1; } return 0; };
  function best7(cs) {
    let b = null;
    for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) {
      const five = cs.filter((_, k) => k !== i && k !== j); if (five.length !== 5) continue;
      const v = ev5(five); if (!b || cmp(v, b) > 0) b = v;
    }
    if (cs.length === 5) b = ev5(cs);
    return b;
  }
  const RN = ['', '', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  function handName(v) {
    if (!v) return '';
    const r = RN[v[1]];
    switch (v[0]) {
      case 8: return v[1] === 14 ? tr('Royal flush', 'Královská postupka') : tr(`Straight flush to ${r}`, `Čistá postupka do ${r}`);
      case 7: return tr(`Four ${r}s`, `Poker (${r})`);
      case 6: return tr(`Full house, ${r}s over ${RN[v[2]]}s`, `Full house (${r} + ${RN[v[2]]})`);
      case 5: return tr(`Flush, ${r} high`, `Barva (${r} nejvyšší)`);
      case 4: return tr(`Straight to ${r}`, `Postupka do ${r}`);
      case 3: return tr(`Three ${r}s`, `Trojice (${r})`);
      case 2: return tr(`Two pair, ${r}s and ${RN[v[2]]}s`, `Dva páry (${r} a ${RN[v[2]]})`);
      case 1: return tr(`Pair of ${r}s`, `Pár (${r})`);
      default: return tr(`${r} high`, `Nejvyšší ${r}`);
    }
  }
  // Blind pays only when the player wins with a straight or better; Trips pays on the player's hand alone
  const blindPay = v => v[0] === 8 ? (v[1] === 14 ? 500 : 50) : v[0] === 7 ? 10 : v[0] === 6 ? 3 : v[0] === 5 ? 1.5 : v[0] === 4 ? 1 : 0;
  const tripsPay = v => v[0] === 8 ? (v[1] === 14 ? 50 : 40) : v[0] === 7 ? 30 : v[0] === 6 ? 8 : v[0] === 5 ? 7 : v[0] === 4 ? 4 : v[0] === 3 ? 3 : 0;

  /* ---------- state ---------- */
  const minStake = 200; // ante 100 + blind 100 Kč
  function init(opts, n, prev) {
    const solo = opts.mode === 'solo' || n === 1;
    const s = { opts: { mode: solo ? 'solo' : 'duel' }, n, solo, bank: Array(n).fill(START), peak: START, hands: 0,
      phase: 'bet', order: [], oi: 0, turn: -1, deck: [], board: [], shown: 0, revFrom: 0, dealer: [], dv: null, qual: null,
      boxes: Array(n).fill(0).map(() => ({ ante: 0, trips: 0, play: 0, cards: [], folded: false, net: null, out: null, v: null })),
      stake: Array(n).fill(null), last: Array(n).fill(null), result: null,
      wins: prev && prev.wins && prev.wins.length === n ? prev.wins.slice() : Array(n).fill(0), match: prev ? (prev.match || 1) + 1 : 1 };
    return startBetting(s);
  }
  function startBetting(s) {
    const first = (s.hands + (s.match || 1)) % s.n;
    s.order = [...Array(s.n).keys()].map(k => (first + k) % s.n); s.oi = 0; s.turn = s.order[0];
    s.stake = Array(s.n).fill(null); s.phase = 'bet';
    return s;
  }
  function deal(s) {
    s.hands++; s.deck = FR.shuffle(FR.deck(1, false));
    s.boxes = s.boxes.map((_, p) => { const st = s.stake[p]; s.bank[p] -= st.ante * 2 + st.trips; return { ante: st.ante, trips: st.trips, play: 0, cards: [], folded: false, net: null, out: null, v: null }; });
    for (let k = 0; k < 2; k++) s.boxes.forEach(b => b.cards.push(s.deck.pop()));
    s.dealer = [s.deck.pop(), s.deck.pop()]; s.board = [0, 1, 2, 3, 4].map(() => s.deck.pop());
    s.shown = 0; s.revFrom = 0; s.dv = null; s.qual = null;
    return street(s, 'pre');
  }
  // players still to decide on this street act one after another, in seat order starting from the first bettor
  function street(s, ph) {
    s.phase = ph; s.shown = ph === 'pre' ? 0 : ph === 'flop' ? 3 : 5;
    const first = s.order[0];
    s.order = [...Array(s.n).keys()].map(k => (first + k) % s.n).filter(p => !s.boxes[p].play && !s.boxes[p].folded);
    s.oi = 0;
    if (!s.order.length) { s.order = [first]; return showdown(s); }
    s.turn = s.order[0]; s.revFrom = s.shown;
    return s;
  }
  function next(s) {
    s.oi++;
    if (s.oi < s.order.length) { s.turn = s.order[s.oi]; return s; }
    const firstSeat = s.order[0];
    s.order = [firstSeat];
    if (s.phase === 'pre') return street(s, 'flop');
    if (s.phase === 'flop') return street(s, 'river');
    return showdown(s);
  }
  function showdown(s) {
    s.shown = 5; s.turn = -1;
    s.dv = best7(s.dealer.concat(s.board)); s.qual = s.dv[0] >= 1;
    s.boxes.forEach((b, p) => {
      const v = best7(b.cards.concat(s.board)); b.v = v;
      let back = 0;
      const tp = tripsPay(v); if (b.trips && tp) back += b.trips * (tp + 1);
      if (b.folded) b.out = 'fold';
      else {
        const c = cmp(v, s.dv);
        if (c > 0) { b.out = 'win'; back += b.play * 2 + (s.qual ? b.ante * 2 : b.ante) + b.ante * (1 + blindPay(v)); }
        else if (c === 0) { b.out = 'push'; back += b.play + b.ante + b.ante; }
        else { b.out = 'lose'; back += s.qual ? 0 : b.ante; }
      }
      const cost = b.ante * 2 + b.trips + b.play;
      s.bank[p] += back; b.net = back - cost;
    });
    s.phase = 'show';
    const all = [...Array(s.n).keys()];
    if (s.solo) {
      s.peak = Math.max(s.peak, s.bank[0]);
      if (s.bank[0] < minStake) { s.phase = 'done'; s.result = { winners: [], solo: true, text: bi(`after ${s.hands} hands`, `po ${s.hands} hrách`) }; return s; }
      return startBetting(s);
    }
    const up = all.filter(p => s.bank[p] >= GOAL), broke = all.filter(p => s.bank[p] < minStake);
    let w = null, text;
    if (up.length) { const top = Math.max(...up.map(p => s.bank[p])); w = up.filter(p => s.bank[p] === top); text = bi(`reached ${GOAL} chips`, `dosahuje ${GOAL} žetonů`); }
    else if (broke.length) { w = all.filter(p => !broke.includes(p)); text = w.length ? bi('the opponent ran out of chips', 'soupeři došly žetony') : bi('both ran out of chips together', 'oběma došly žetony naráz'); }
    if (w) { s.phase = 'done'; if (w.length === 1) s.wins[w[0]]++; s.result = { winners: w.length === 1 ? w : [], text }; return s; }
    return startBetting(s);
  }
  const canPlay = (s, p, mult) => s.bank[p] >= s.boxes[p].ante * mult;
  function act(s0, p, a, arg) {
    if (s0.result || s0.turn !== p) return null;
    const s = clone(s0), b = s.boxes[p];
    if (a === 'bet') {
      if (s.phase !== 'bet') return null;
      const ante = Math.floor(+arg.ante), trips = Math.floor(+arg.trips || 0);
      if (!(ante >= 100) || !(trips >= 0) || ante * 2 + trips > s.bank[p]) return null;
      s.stake[p] = { ante, trips }; s.last[p] = { ante, trips }; s.oi++;
      if (s.oi < s.order.length) { s.turn = s.order[s.oi]; return s; }
      s.order = [s.order[0]];
      return deal(s);
    }
    const mult = { r4: 4, r3: 3, r2: 2, r1: 1 }[a];
    if (mult) {
      if ((mult >= 3 && s.phase !== 'pre') || (mult === 2 && s.phase !== 'flop') || (mult === 1 && s.phase !== 'river')) return null;
      if (!canPlay(s, p, mult)) return null;
      b.play = b.ante * mult; s.bank[p] -= b.play; s.revFrom = s.shown;
      return next(s);
    }
    if (a === 'check') { if (s.phase !== 'pre' && s.phase !== 'flop') return null; return next(s); }
    if (a === 'fold') { if (s.phase !== 'river') return null; b.folded = true; return next(s); }
    return null;
  }
  /* ---------- computer player: a simplified version of the standard strategy ---------- */
  function bot(s, p) {
    if (s.result || s.turn !== p) return null;
    if (s.phase === 'bet') return act(s, p, 'bet', { ante: 1, trips: 0 });
    const b = s.boxes[p], h = b.cards.map(R).sort((x, y) => y - x), suited = FR.suit(b.cards[0]) === FR.suit(b.cards[1]);
    const raise = m => canPlay(s, p, m) ? act(s, p, 'r' + m) : null;
    if (s.phase === 'pre') {
      const [hi, lo] = h, ok = hi === lo ? hi >= 3 : hi === 14 || (hi === 13 && (suited || lo >= 5)) || (hi === 12 && (suited ? lo >= 6 : lo >= 8)) || (hi === 11 && (suited ? lo >= 8 : lo >= 10));
      return (ok && (raise(4) || raise(3))) || act(s, p, 'check');
    }
    const vis = s.board.slice(0, s.shown), v = best7(b.cards.concat(vis));
    const usesHole = (v[0] >= 1 && v[0] <= 3 && h.includes(v[1])) || (v[0] === 2 && h.includes(v[2])) || v[0] >= 4;
    if (s.phase === 'flop') {
      const suits = {}; b.cards.concat(vis).forEach(c => suits[FR.suit(c)] = (suits[FR.suit(c)] || 0) + 1);
      const fd = Object.entries(suits).some(([su, n]) => n >= 4 && b.cards.some(c => FR.suit(c) === +su));
      return ((usesHole && !(v[0] === 1 && v[1] === 2)) || v[0] >= 2 || fd) && raise(2) || act(s, p, 'check');
    }
    return (usesHole || v[0] >= 4 || h[0] === 14) && raise(1) || act(s, p, 'fold');
  }

  /* ---------- rendering ---------- */
  const DEN = [[100000, 'k'], [20000, 'p'], [5000, 'b'], [1000, 'g'], [500, 'r'], [100, 'w'], [50, 'h']];
  const chipLabel = v => v >= 1000 ? v / 1000 + 'k' : String(v);
  const chip = v => `<span class="chp c-${DEN.find(d => d[0] === v)[1]}"><span>${chipLabel(v)}</span></span>`;
  function stack(x, cls = '') {
    const out = []; let r = Math.round(x * 2) / 2;
    for (const [v] of DEN) while (r >= v - 1e-9 && out.length < 40) { out.push(v); r -= v; }
    const shown = out.slice(0, 8);
    return `<span class="chstack ${cls}" style="--k:${shown.length}">${shown.map((v, i) => `<span class="chs" style="--i:${i}">${chip(v)}</span>`).join('')}<b class="chamt">${fmtU(x)}</b></span>`;
  }
  const STEP_MS = 650;
  const revSteps = s => (5 - (s.revFrom || 0)) + 1;
  const isRev = (s, ui) => s.hands > 0 && (s.phase === 'bet' || s.phase === 'done') && ui && ui.ur != null && (ui.ur !== s.hands || ui.urStep < revSteps(s));
  function render(el, s, ctx) {
    const ui = ctx.ui;
    const settled = (s.phase === 'bet' || s.phase === 'done') && s.hands > 0;
    if (ui.ur == null) { ui.ur = settled ? s.hands : -1; ui.urStep = 99; }
    if (settled && ui.ur !== s.hands) {
      ui.ur = s.hands; ui.urStep = 0;
      const tick = () => { if (ui.ur !== s.hands) return; ui.urStep++; ctx.rerender(); if (ui.urStep < revSteps(s)) ui.urT = setTimeout(tick, ui.urStep === revSteps(s) - 1 ? STEP_MS * 1.6 : STEP_MS); };
      clearTimeout(ui.urT); ui.urT = setTimeout(tick, STEP_MS);
    }
    const rev = settled && ui.ur === s.hands && ui.urStep < revSteps(s);
    const inHand = s.phase === 'pre' || s.phase === 'flop' || s.phase === 'river';
    const betting = s.phase === 'bet' && !s.result && !rev;
    const boardN = rev ? Math.min(5, (s.revFrom || 0) + ui.urStep) : inHand ? s.shown : s.hands ? 5 : 0;
    const dealerOpen = s.hands > 0 && !inHand && !(rev && ui.urStep < revSteps(s) - 1);
    const showRes = s.hands > 0 && !inHand && !rev;
    const myTurn = !rev && !s.result && s.turn >= 0 && (s.phase === 'bet' || inHand) && (ctx.local ? ctx.canAct(s.turn) : s.turn === ctx.seat && ctx.canAct(ctx.seat));
    if (betting && myTurn) {
      const key = s.hands + ':' + s.turn;
      if (ui.uFor !== key) { ui.uFor = key; const l = s.last[s.turn] || { ante: 0, trips: 0 }; ui.ua = l.ante; ui.ut = l.trips; ui.utg = 'ante'; }
      const bk = s.bank[s.turn]; if (ui.ua * 2 + ui.ut > bk) { ui.ut = 0; ui.ua = Math.max(0, Math.min(ui.ua, Math.floor(bk / 2))); }
    }
    const seeCards = p => ctx.local || p === ctx.seat || !inHand;
    const cardsRow = (cs, open, cls = '') => `<div class="bjcards ${cls}">${cs.map(c => FR.card(open ? c : null, 'sm')).join('')}</div>`;
    const boardHTML = `<div class="uthboard">${[0, 1, 2, 3, 4].map(i => i < boardN ? FR.card(s.board[i], 'sm' + (rev && i === boardN - 1 && i >= (s.revFrom || 0) ? ' bjnew' : '')) : `<div class="uthslot"></div>`).join('')}</div>`;
    const dealerHTML = `<div class="bjdealer"><span class="bjlbl">${tr('Dealer', 'Krupiér')}</span>${s.hands ? cardsRow(s.dealer, dealerOpen, dealerOpen && rev ? 'flipin' : '') : '<div class="bjcards"></div>'}
      <span class="bjtot">${showRes && s.dv ? `${handName(s.dv)}${s.qual ? '' : ` · <em>${tr('does not qualify', 'nekvalifikuje se')}</em>`}` : s.hands ? tr('qualifies with a pair or better', 'kvalifikuje se s párem a lepším') : ''}</span></div>`;
    const OUT = { win: ['Win', 'Výhra'], lose: ['Lose', 'Prohra'], push: ['Push', 'Remíza'], fold: ['Folded', 'Složeno'] };
    const box = p => {
      const b = s.boxes[p], active = !rev && s.turn === p && !s.result && (betting || inHand);
      const bankP = rev && b.net != null ? s.bank[p] - b.net : s.bank[p];
      const st = betting && s.stake[p] ? s.stake[p] : betting && myTurn && s.turn === p ? { ante: ui.ua, trips: ui.ut } : null;
      const A = st ? st.ante : (s.hands ? b.ante : 0), T = st ? st.trips : (s.hands ? b.trips : 0), P = st ? 0 : (s.hands ? b.play : 0);
      const spot = (lbl, amt, cls = '') => `<div class="uthspot ${cls}"><small>${lbl}</small>${amt ? stack(amt, 'sm') : ''}</div>`;
      const mine = s.hands && b.cards.length && seeCards(p), cur = mine && (inHand || showRes) ? best7(b.cards.concat(s.board.slice(0, inHand ? s.shown : boardN))) : null;
      return `<div class="bjbox uthbox ${active ? 'now' : ''}">
        ${s.hands && b.cards.length ? cardsRow(b.cards, seeCards(p), betting ? 'old' : '') : '<div class="bjcards"></div>'}
        ${cur ? `<small class="uthname">${handName(cur)}</small>` : ''}
        <div class="uthspots ${betting && !st ? 'old' : ''}">${spot('Trips', T, betting && ui.utg === 'trips' && s.turn === p && myTurn ? 'tgt' : '')}${spot('Ante', A, betting && ui.utg === 'ante' && s.turn === p && myTurn ? 'tgt' : '')}${spot('Blind', A)}${spot(tr('Play', 'Hra'), P)}</div>
        ${showRes && b.out ? `<div class="uthout o-${b.out}">${tr(...OUT[b.out])}${b.net != null ? ` <span class="${b.net > 0 ? 'up' : b.net < 0 ? 'dn' : ''}">${b.net > 0 ? '+' : b.net === 0 ? '±' : ''}${fmtU(b.net)}</span>` : ''}</div>` : ''}
        <div class="bjwho">${ctx.chip(p, '', active)}</div>
        <div class="bjbank">${tr('Chips', 'Žetony')}: <b>${fmtU(bankP)}</b>${s.solo ? '' : ` / ${GOAL}`}</div>
        ${s.solo ? '' : `<div class="bjbar"><i style="width:${Math.max(0, Math.min(100, bankP / GOAL * 100))}%"></i></div>`}</div>`;
    };
    let controls = '';
    const who = ctx.local && s.n > 1 && s.turn >= 0 ? `<p class="muted small">${tr('Playing:', 'Hraje:')} <b>${esc(ctx.name(s.turn))}</b></p>` : '';
    if (rev) controls = `<p class="muted">${ui.urStep < revSteps(s) - 1 && boardN < 5 ? tr('Dealing the board', 'Rozdávají se společné karty') : tr('The dealer shows his cards', 'Krupiér ukazuje karty')}<span class="dots"></span></p>`;
    else if (!s.result && s.turn >= 0) {
      if (!myTurn) controls = `<p class="muted">${tr('Waiting for', 'Na tahu je')} ${esc(ctx.name(s.turn))}<span class="dots"></span></p>`;
      else if (betting) {
        const bk = s.bank[s.turn], room = ui.utg === 'ante' ? Math.floor((bk - ui.ut) / 2) : Math.floor(bk - 2 * ui.ua);
        const lastBettor = s.oi === s.order.length - 1;
        controls = `<div class="row uthtg"><button class="btn sm ${ui.utg === 'ante' ? 'sun' : 'ghost'}" data-tg="ante">${tr('Ante (+ equal Blind)', 'Ante (+ stejný Blind)')}: ${fmtU(ui.ua)}</button><button class="btn sm ${ui.utg === 'trips' ? 'sun' : 'ghost'}" data-tg="trips">${tr('Trips (optional)', 'Trips (nepovinné)')}: ${ui.ut}</button></div>
          <div class="bjrack">${DEN.filter(d => d[0] >= 1 && d[0] <= Math.max(1, room)).reverse().map(([v]) => `<button class="chpbtn" data-add="${v}" ${(ui.utg === 'ante' ? ui.ua : ui.ut) + v > room ? 'disabled' : ''}>${chip(v)}</button>`).join('')}</div>
          <div class="row bjbtns"><button class="btn ghost" data-a="clr">${tr('Reset', 'Vynulovat')}</button>
          <button class="btn sun" data-a="bet" ${ui.ua >= 100 && ui.ua * 2 + ui.ut <= bk ? '' : 'disabled'}>${lastBettor ? tr('Deal', 'Rozdat') : tr('Place bet', 'Vsadit')} (${fmtU(ui.ua * 2 + ui.ut)})</button></div>
          <p class="muted small">${tr(`Keep chips for the Play bet: up to 4× the ante (${ui.ua * 4}).`, `Nechte si žetony na sázku Hra: až 4× ante (${ui.ua * 4}).`)}</p>${who}`;
      } else {
        const p = s.turn, a = s.boxes[p].ante, btn = (m, lbl) => `<button class="btn ${m >= 3 || s.phase !== 'pre' ? 'sun' : ''}" data-a="r${m}" ${canPlay(s, p, m) ? '' : 'disabled'}>${lbl} (${a * m})</button>`;
        if (s.phase === 'pre') controls = `<div class="row bjbtns"><button class="btn ghost" data-a="check">${tr('Check', 'Čekat')}</button>${btn(3, tr('Bet 3×', 'Vsadit 3×'))}${btn(4, tr('Bet 4×', 'Vsadit 4×'))}</div>`;
        else if (s.phase === 'flop') controls = `<div class="row bjbtns"><button class="btn ghost" data-a="check">${tr('Check', 'Čekat')}</button>${btn(2, tr('Bet 2×', 'Vsadit 2×'))}</div>`;
        else controls = `<div class="row bjbtns"><button class="btn ghost" data-a="fold">${tr('Fold', 'Složit')}</button>${btn(1, tr('Bet 1×', 'Vsadit 1×'))}</div>`;
        const topM = s.phase === 'pre' ? 4 : s.phase === 'flop' ? 2 : 1, short = a * topM - s.bank[p];
        if (ctx.topUp && short > 0) controls += `<div class="row bjbtns"><button class="btn ghost" data-a="topup">💍 ${tr(`Short ${fmtU(short)} for ${topM}× — sell belongings`, `Na ${topM}× chybí ${fmtU(short)} — prodat věci`)}</button></div>`;
        controls += who;
      }
    }
    const info = s.solo ? `${tr('Hands', 'Odehráno')}: ${s.hands}`
      : `${tr(`First to ${GOAL} chips wins; whoever runs out first loses.`, `Kdo první dosáhne ${GOAL} žetonů, vyhrává; komu první dojdou, prohrává.`)}${s.wins.some(x => x) ? ` · ${tr('matches', 'zápasy')}: ${[...Array(s.n).keys()].map(p => `${esc(ctx.name(p))} ${s.wins[p]}`).join(' : ')}` : ''}`;
    const pays = `<details class="uthpay"><summary>${tr('Pay tables', 'Výplatní tabulky')}</summary><table><tr><th></th><th>Blind</th><th>Trips</th></tr>
      ${[[tr('Royal flush', 'Královská postupka'), '500:1', '50:1'], [tr('Straight flush', 'Čistá postupka'), '50:1', '40:1'], [tr('Four of a kind', 'Poker'), '10:1', '30:1'], ['Full house', '3:1', '8:1'], [tr('Flush', 'Barva'), '3:2', '7:1'], [tr('Straight', 'Postupka'), '1:1', '4:1'], [tr('Three of a kind', 'Trojice'), tr('push', 'vrací se'), '3:1'], [tr('Anything else', 'Ostatní'), tr('push', 'vrací se'), '—']].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table></details>`;
    el.innerHTML = `<div class="felt bjfelt uthfelt">
      ${dealerHTML}
      ${boardHTML}
      <p class="bjrule">${tr('Dealer qualifies with a pair or better · Play and Ante pay 1 to 1 · Blind pays on a straight or better', 'Krupiér se kvalifikuje párem · Hra a Ante platí 1 : 1 · Blind platí od postupky')}</p>
      <div class="bjboxes">${[...Array(s.n).keys()].map(box).join('')}</div>
      <div class="bjctl">${controls}</div>
      ${pays}
      <p class="muted small bjinfo">${info}</p></div>`;
    el.querySelector('.felt').onclick = e => {
      if (!myTurn) return;
      const tg = e.target.closest('[data-tg]'); if (tg) { ui.utg = tg.dataset.tg; ctx.rerender(); return; }
      const ad = e.target.closest('[data-add]'); if (ad) { if (ad.disabled) return; if (ui.utg === 'ante') ui.ua += +ad.dataset.add; else ui.ut += +ad.dataset.add; ctx.rerender(); return; }
      const a = e.target.closest('[data-a]'); if (!a || a.disabled) return;
      const k = a.dataset.a;
      if (k === 'clr') { if (ui.utg === 'ante') ui.ua = 0; else ui.ut = 0; ctx.rerender(); return; }
      if (k === 'topup') { const p = s.turn, topM = s.phase === 'pre' ? 4 : s.phase === 'flop' ? 2 : 1, short = s.boxes[p].ante * topM - s.bank[p]; if (ctx.topUp && short > 0) ctx.topUp(short); return; }
      const n = k === 'bet' ? act(s, s.turn, 'bet', { ante: ui.ua, trips: ui.ut }) : act(s, s.turn, k); if (n) ctx.commit(n);
    };
  }
  return {
    id: 'uth', players: [1, 1], ownScores: true, draws: false, solo: true, soloOnly: true,
    get title() { return tr("Ultimate Texas Hold'em", "Ultimate Texas Hold'em"); },
    get tag() { return tr('Casino poker · against the house', 'Kasinový poker · proti kasinu'); },
    get blurb() { return tr("Casino hold'em against the dealer: ante and blind, raise 4× before the flop or wait, Trips side bet. Play for your coins.", "Kasinový hold'em proti krupiérovi: ante a blind, 4× před flopem nebo čekat, vedlejší sázka Trips. Hrajete o své mince."); },
    options: [],
    head: s => s.result && s.result.solo ? tr('Out of chips', 'Došly žetony') : null,
    init, render, bot,
    botDelay: s => s.phase === 'bet' && s.oi === 0 && s.hands > 0 ? STEP_MS * revSteps(s) + 1400 : 800,
    status: (s, ctx) => { const ui = ctx.ui, hide = isRev(s, ui), bk = p => hide && s.boxes[p].net != null ? s.bank[p] - s.boxes[p].net : s.bank[p];
      return { turnSeat: hide ? -1 : s.turn,
        text: s.solo ? `${tr('Chips', 'Žetony')}: ${fmtU(bk(0))}` : [...Array(s.n).keys()].map(p => `${ctx.name(p)} ${fmtU(bk(p))}`).join(' · ') + ` / ${GOAL}` }; },
    toAct: s => s.result || s.turn < 0 ? [] : [s.turn],
    get botNote() { return tr('Antes one chip and plays a simplified version of the standard strategy: bets 4× before the flop with strong hands (any ace, pairs of 3s and up, good kings, queens and jacks), 2× on the flop with a pair using a hole card or a flush draw, and on the river bets 1× with a pair using a hole card or an ace, otherwise folds.', 'Vsazuje ante jeden žeton a hraje zjednodušenou základní strategii: před flopem sází 4× se silnými kartami (každé eso, páry od trojek, dobří králové, dámy a kluci), na flopu 2× s párem z vlastní karty nebo s nedobranou barvou a na riveru 1× s párem z vlastní karty nebo s esem, jinak skládá.'); },
    get rules() { return tr(`<p><b>Casino:</b> you play against the house for your coins. The coins you bring to the table become your chips, and every win or loss changes your coins straight away. Leave whenever you like; if you run out of chips the table closes.</p>
      <p><b>Betting:</b> place an <b>Ante</b> (at least 1); an equal <b>Blind</b> goes in automatically. <b>Trips</b> is an optional side bet on your own hand. You get two cards, the dealer gets two face down, and five community cards are dealt in the middle.</p>
      <p><b>Play bet</b> — you make it once: before the flop you may bet <b>3× or 4×</b> the ante, or check. After the flop (3 cards) you may bet <b>2×</b>, or check. After the turn and river you must bet <b>1×</b> or <b>fold</b> (losing ante and blind). The best five of your seven cards play against the dealer's.</p>
      <p><b>Payouts:</b> the dealer needs a pair or better to qualify — if he doesn't, the Ante is returned. If you beat the dealer, Play and Ante pay 1:1 and the Blind pays only with a straight or better (straight 1:1, flush 3:2, full house 3:1, four of a kind 10:1, straight flush 50:1, royal 500:1), otherwise it's returned. If the dealer wins you lose Play, Blind and (if he qualified) Ante. Ties return everything. Trips pays on your hand regardless of the dealer: three of a kind 3:1, straight 4:1, flush 7:1, full house 8:1, four of a kind 30:1, straight flush 40:1, royal 50:1.</p>`,
      `<p><b>Kasino:</b> hrajete proti kasinu o své mince. Mince, které přinesete ke stolu, se stanou žetony a každá výhra či prohra hned změní vaše mince. Odejít můžete kdykoli; když vám dojdou žetony, stůl se zavře.</p>
      <p><b>Sázky:</b> vsaďte <b>Ante</b> (nejméně 1); stejně velký <b>Blind</b> se přidá sám. <b>Trips</b> je nepovinná vedlejší sázka na vaši vlastní kombinaci. Dostanete dvě karty, krupiér dvě rubem nahoru a doprostřed přijde pět společných karet.</p>
      <p><b>Sázka Hra</b> — uděláte ji jen jednou: před flopem můžete vsadit <b>3× nebo 4×</b> ante, nebo čekat. Po flopu (3 karty) můžete vsadit <b>2×</b>, nebo čekat. Po turnu a riveru musíte vsadit <b>1×</b>, nebo <b>složit</b> (přijdete o ante a blind). Nejlepších pět z vašich sedmi karet hraje proti krupiérovým.</p>
      <p><b>Výplaty:</b> krupiér se kvalifikuje párem nebo lepší kombinací — pokud ne, Ante se vrací. Když krupiéra porazíte, Hra a Ante platí 1 : 1 a Blind platí jen s postupkou a lepší (postupka 1 : 1, barva 3 : 2, full house 3 : 1, poker 10 : 1, čistá postupka 50 : 1, královská 500 : 1), jinak se vrací. Když vyhraje krupiér, přijdete o Hru, Blind a (pokud se kvalifikoval) Ante. Při remíze se vše vrací. Trips platí podle vaší kombinace bez ohledu na krupiéra: trojice 3 : 1, postupka 4 : 1, barva 7 : 1, full house 8 : 1, poker 30 : 1, čistá postupka 40 : 1, královská 50 : 1.</p>`); },
    _test: { init, act, bot, ev5, best7, cmp, showdown }
  };
})();

/* ===================== ROULETTE (European, single zero) ===================== */
GAMES.roulette = (() => {
  const best = () => { try { return +localStorage.getItem('gn_rl_best') || 0; } catch (e) { return 0; } };
  const saveBest = v => { try { localStorage.setItem('gn_rl_best', String(v)); } catch (e) {} };
  const START = 10, GOAL = 20;
  const WHEEL = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
  const REDS = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
  const colorOf = n => n === 0 ? 'green' : REDS.has(n) ? 'red' : 'black';
  const OUTSIDE = ['red', 'black', 'odd', 'even', 'low', 'high', 'd1', 'd2', 'd3', 'c1', 'c2', 'c3'];
  // 'm4-7' = split, 'm0-2-3' = trio, 'm25-26-28-29' = corner (used by the French call bets)
  const mNums = k => k.slice(1).split('-').map(Number);
  const validM = k => { if (!/^m\d{1,2}(-\d{1,2}){1,3}$/.test(k)) return false; const a = mNums(k); return a.every((x, i) => x >= 0 && x <= 36 && (i === 0 || x > a[i - 1])); };
  const validKey = k => OUTSIDE.includes(k) || /^n([0-9]|[12][0-9]|3[0-6])$/.test(k) || validM(k);
  const pays = k => k[0] === 'n' ? 35 : k[0] === 'm' ? 36 / mNums(k).length - 1 : k[0] === 'd' || k[0] === 'c' ? 2 : 1;
  // French call bets, as units: Voisins du zéro (big series), Tiers du cylindre (small series), Orphelins
  const CALLS = {
    voisins: [['m0-2-3', 2], ['m4-7', 1], ['m12-15', 1], ['m18-21', 1], ['m19-22', 1], ['m25-26-28-29', 2], ['m32-35', 1]],
    tiers: [['m5-8', 1], ['m10-11', 1], ['m13-16', 1], ['m23-24', 1], ['m27-30', 1], ['m33-36', 1]],
    orph: [['n1', 1], ['m6-9', 1], ['m14-17', 1], ['m17-20', 1], ['m31-34', 1]]
  };
  const neighbours = n => { const i = WHEEL.indexOf(n); return [-2, -1, 0, 1, 2].map(d => ['n' + WHEEL[(i + d + 37) % 37], 1]); };
  function wins(k, n) {
    if (k[0] === 'n') return +k.slice(1) === n;
    if (k[0] === 'm') return mNums(k).includes(n);
    if (n === 0) return false; // the zero takes every outside bet
    switch (k) {
      case 'red': return REDS.has(n); case 'black': return !REDS.has(n);
      case 'odd': return n % 2 === 1; case 'even': return n % 2 === 0;
      case 'low': return n <= 18; case 'high': return n >= 19;
      case 'd1': return n <= 12; case 'd2': return n >= 13 && n <= 24; case 'd3': return n >= 25;
      case 'c1': return n % 3 === 1; case 'c2': return n % 3 === 2; case 'c3': return n % 3 === 0;
    }
    return false;
  }
  const sum = b => b ? Object.values(b).reduce((a, x) => a + x, 0) : 0;
  const rand37 = () => { try { const a = new Uint32Array(1); for (;;) { crypto.getRandomValues(a); if (a[0] < 4294967295 - 4294967295 % 37) return a[0] % 37; } } catch (e) { return Math.floor(Math.random() * 37); } };

  function init(opts, n, prev) {
    const solo = opts.mode === 'solo' || n === 1;
    const s = { opts: { mode: solo ? 'solo' : 'duel' }, n, solo, bank: Array(n).fill(START), peak: START, spins: 0,
      phase: 'bet', order: [], oi: 0, turn: -1, bets: Array(n).fill(null), last: Array(n).fill(null), spinBets: null, nets: Array(n).fill(null),
      hist: [], result: null,
      wins: prev && prev.wins && prev.wins.length === n ? prev.wins.slice() : Array(n).fill(0), match: prev ? (prev.match || 1) + 1 : 1 };
    return startBetting(s);
  }
  function startBetting(s) {
    const first = (s.spins + (s.match || 1)) % s.n;
    s.order = [...Array(s.n).keys()].map(k => (first + k) % s.n); s.oi = 0; s.turn = s.order[0];
    s.bets = Array(s.n).fill(null); s.phase = 'bet';
    return s;
  }
  function spin(s, forced) {
    const n = forced != null ? forced : rand37();
    s.spins++; s.hist.unshift(n); s.hist = s.hist.slice(0, 14);
    s.spinBets = s.bets.map(b => b ? Object.assign({}, b) : {});
    s.bets.forEach((b, p) => {
      let back = 0;
      for (const k in b) if (wins(k, n)) back += b[k] * (pays(k) + 1);
      s.bank[p] += back - sum(b); s.nets[p] = back - sum(b);
    });
    s.bets = Array(s.n).fill(null);
    if (s.solo) {
      s.peak = Math.max(s.peak, s.bank[0]);
      if (s.bank[0] < 100) { s.phase = 'done'; s.turn = -1; s.result = { winners: [], solo: true, text: bi(`after ${s.spins} spins`, `po ${s.spins} točeních`) }; return s; }
      return startBetting(s);
    }
    const all = [...Array(s.n).keys()], up = all.filter(p => s.bank[p] >= GOAL), broke = all.filter(p => s.bank[p] < 1);
    let w = null, text;
    if (up.length) { const top = Math.max(...up.map(p => s.bank[p])); w = up.filter(p => s.bank[p] === top); text = bi(`reached ${GOAL} chips`, `dosahuje ${GOAL} žetonů`); }
    else if (broke.length) { w = all.filter(p => !broke.includes(p)); text = w.length ? bi('the opponent ran out of chips', 'soupeři došly žetony') : bi('both ran out of chips together', 'oběma došly žetony naráz'); }
    if (w) { s.phase = 'done'; s.turn = -1; if (w.length === 1) s.wins[w[0]]++; s.result = { winners: w.length === 1 ? w : [], text }; return s; }
    return startBetting(s);
  }
  function act(s0, p, a, arg, forced) {
    if (s0.result || s0.phase !== 'bet' || s0.turn !== p || a !== 'bet') return null;
    const b = {};
    for (const k in arg || {}) { const v = Math.floor(+arg[k]); if (!validKey(k) || !(v >= 1)) return null; b[k] = v; }
    const t = sum(b);
    if (t < 1 || t > s0.bank[p]) return null;
    const s = clone(s0);
    s.bets[p] = b; s.last[p] = b; s.oi++;
    if (s.oi < s.order.length) { s.turn = s.order[s.oi]; return s; }
    return spin(s, forced);
  }
  function bot(s, p) {
    if (s.result || s.phase !== 'bet' || s.turn !== p) return null;
    const k = ['red', 'black', 'odd', 'even', 'low', 'high'][Math.floor(Math.random() * 6)];
    return act(s, p, 'bet', { [k]: 1 });
  }

  /* ---------- rendering ---------- */
  const DEN = [[100000, 'k'], [20000, 'p'], [5000, 'b'], [1000, 'g'], [500, 'r'], [100, 'w']];
  const chipCls = a => (DEN.find(d => d[0] <= a) || DEN[DEN.length - 1])[1];
  const lbl = v => v >= 1000 ? (v / 1000) + 'k' : String(v);
  const chip = (a, extra = '', style = '') => `<span class="chp c-${chipCls(a)} ${extra}" style="${style}"><span>${lbl(a)}</span></span>`;
  const STEP = 360 / 37, SPIN_MS = 6500;
  function wheelSVG(ang, hideBall) {
    const R = 100, r1 = 78, r2 = 52;
    const pt = (rad, deg) => { const a = (deg - 90) * Math.PI / 180; return `${(110 + rad * Math.cos(a)).toFixed(2)} ${(110 + rad * Math.sin(a)).toFixed(2)}`; };
    const seg = WHEEL.map((n, i) => {
      const a0 = i * STEP - STEP / 2, a1 = a0 + STEP, col = n === 0 ? '#17924f' : REDS.has(n) ? '#c8202a' : '#17171c';
      return `<path d="M${pt(R, a0)} A${R} ${R} 0 0 1 ${pt(R, a1)} L${pt(r2, a1)} A${r2} ${r2} 0 0 0 ${pt(r2, a0)}Z" fill="${col}" stroke="#d9b45a" stroke-width=".6"/>
        <text transform="translate(${pt(89, i * STEP)}) rotate(${i * STEP})" text-anchor="middle" dominant-baseline="central" font-size="9" font-weight="800" fill="#fff" font-family="Archivo,sans-serif">${n}</text>`;
    }).join('');
    return `<svg viewBox="0 0 220 220" class="rlwheel" aria-hidden="true">
      <circle cx="110" cy="110" r="108" fill="#5a3418"/><circle cx="110" cy="110" r="103" fill="#7a4a22"/>
      <g class="rlrot" style="transform:rotate(${ang}deg)">${seg}<circle cx="110" cy="110" r="${r1}" fill="none" stroke="#d9b45a" stroke-width="1"/>
        <circle cx="110" cy="110" r="${r2}" fill="#8a5a2b" stroke="#d9b45a" stroke-width="2"/><circle cx="110" cy="110" r="30" fill="#b07a3a"/>
        <path d="M110 84 L114 106 L136 110 L114 114 L110 136 L106 114 L84 110 L106 106Z" fill="#e8c56a"/><circle cx="110" cy="110" r="7" fill="#f3dc9a"/></g>
      ${hideBall ? '' : `<g class="rlball"><circle class="rlballc" cx="110" cy="${110 - 70}" r="5.5" fill="#fff" stroke="#999" stroke-width=".8"/></g>`}
      <path d="M104 0 L116 0 L110 12Z" fill="#f2c94c" stroke="#7a5a10"/></svg>`;
  }
  function render(el, s, ctx) {
    const ui = ctx.ui;
    // wheel animation for a fresh spin
    const lastN = s.hist[0], idx = lastN == null ? 0 : WHEEL.indexOf(lastN), rest = -idx * STEP;
    if (ui.seen == null) { ui.seen = s.spins; ui.ang = rest; }
    if (ui.seen !== s.spins && !ui.spinning) {
      const from = ui.ang || 0; let T = from - 360 * 5; T = T - (((T - rest) % 360) + 360) % 360;
      ui.spinFrom = from; ui.spinT0 = performance.now(); ui.ang = T; ui.spinning = true; ui.spinFor = s.spins;
      clearTimeout(ui.spinT); ui.spinT = setTimeout(() => { ui.spinning = false; ui.seen = ui.spinFor; ctx.rerender(); }, SPIN_MS + 300);
    }
    const spinning = !!ui.spinning;
    const showN = spinning ? s.hist[1] : s.hist[0];
    const myTurn = s.phase === 'bet' && !s.result && s.turn >= 0 && (ctx.local ? ctx.canAct(s.turn) : s.turn === ctx.seat && ctx.canAct(ctx.seat));
    if (myTurn) {
      const key = s.spins + ':' + s.turn;
      if (ui.pendFor !== key) { ui.pendFor = key; ui.pend = {}; ui.undo = []; }
      if (ui.den == null) ui.den = 100;
    }
    const bank = p => spinning && s.nets[p] != null ? s.bank[p] - s.nets[p] : s.bank[p];
    const pendSum = myTurn ? sum(ui.pend) : 0, maxB = myTurn ? Math.floor(s.bank[s.turn]) : 0;
    if (myTurn && ui.den > maxB) ui.den = DEN.map(d => d[0]).find(v => v <= maxB) || 100;
    // which bets to draw on the felt
    const layers = [];
    const live = s.bets.some(b => b) || (myTurn && pendSum);
    if (live) { s.bets.forEach((b, p) => { if (b) layers.push([p, b, '']); }); if (myTurn && pendSum) layers.push([s.turn, ui.pend, 'pend']); }
    else if (s.spinBets && !spinning) s.spinBets.forEach((b, p) => { if (b && sum(b)) layers.push([p, b, 'old']); });
    const onCell = k => { const L = layers.filter(l => l[1][k]); return L.length ? `<span class="rlchips">${L.map(([p, b, c], i) => chip(b[k], `${c} sc`, `--sc:${['#c99a3c', '#e8432a'][p % 2]};--o:${i}`)).join('')}</span>` : ''; };
    const hitNow = !spinning && showN != null && !live;
    const ctr = n => n === 0 ? [0.55 / 14.2, 2 + 71] : [(1.1 + Math.ceil(n / 3) - 1 + .5) / 14.2, 2 + (2 - (n - 1) % 3) * 48 + 23];
    const mKeys = [...new Set(layers.flatMap(l => Object.keys(l[1]).filter(k => k[0] === 'm')))];
    const overlay = mKeys.map(k => { const pts = mNums(k).map(ctr), x = pts.reduce((a, p) => a + p[0], 0) / pts.length, y = pts.reduce((a, p) => a + p[1], 0) / pts.length;
      const L = layers.filter(l => l[1][k]);
      return `<span class="rlm ${hitNow && wins(k, showN) ? 'hit' : ''}" style="left:${(x * 100).toFixed(2)}%;top:${y}px">${L.map(([p, b, c], i) => chip(b[k], `${c} sc`, `--sc:${['#c99a3c', '#e8432a'][p % 2]};--o:${i}`)).join('')}</span>`; }).join('');
    const cell = (k, label, cls, area) => `<button class="rlc ${cls} ${hitNow && wins(k, showN) ? 'hit' : ''}" data-k="${k}" style="grid-area:${area}" ${myTurn ? '' : 'tabindex="-1"'}><span class="rll">${label}</span>${onCell(k)}</button>`;
    let cells = cell('n0', '0', 'green zero', '1/1/4/2');
    for (let c = 0; c < 12; c++) for (let r = 0; r < 3; r++) { const n = 3 * (c + 1) - r; cells += cell('n' + n, n, colorOf(n), `${r + 1}/${c + 2}/${r + 2}/${c + 3}`); }
    ['c3', 'c2', 'c1'].forEach((k, r) => { cells += cell(k, '2:1', 'out col', `${r + 1}/14/${r + 2}/15`); });
    [['d1', tr('1st 12', '1. tucet')], ['d2', tr('2nd 12', '2. tucet')], ['d3', tr('3rd 12', '3. tucet')]].forEach(([k, l], i) => { cells += cell(k, l, 'out', `4/${2 + i * 4}/5/${6 + i * 4}`); });
    [['low', '1–18'], ['even', tr('Even', 'Sudá')], ['red', '<i class="dia r"></i>'], ['black', '<i class="dia b"></i>'], ['odd', tr('Odd', 'Lichá')], ['high', '19–36']].forEach(([k, l], i) => { cells += cell(k, l, 'out', `5/${2 + i * 2}/6/${4 + i * 2}`); });
    const boxes = [...Array(s.n).keys()].map(p => {
      const now = s.phase === 'bet' && s.turn === p && !s.result, net = s.nets[p];
      const st = s.phase !== 'bet' || s.result ? '' : s.bets[p] ? `${tr('bet', 'vsazeno')} ${sum(s.bets[p])}` : now ? tr('betting…', 'sází…') : '';
      return `<div class="rlbox ${now ? 'now' : ''}">${ctx.chip(p, '', now)}<div class="bjbank">${tr('Chips', 'Žetony')}: <b>${Math.round(bank(p)).toLocaleString('cs-CZ')} Kč</b>${s.solo ? '' : ` / ${GOAL}`}${net != null && !spinning && s.spins ? ` <span class="${net > 0 ? 'up' : net < 0 ? 'dn' : ''}">${net > 0 ? '+' : net === 0 ? '±' : ''}${net}</span>` : ''}</div>
        ${s.solo ? '' : `<div class="bjbar"><i style="width:${Math.max(0, Math.min(100, bank(p) / GOAL * 100))}%"></i></div>`}<small class="rlst">${st}</small></div>`;
    }).join('');
    let controls = '';
    if (!s.result && s.turn >= 0) {
      const who = ctx.local && s.n > 1 ? `<p class="muted small">${tr('Betting:', 'Sází:')} <b>${esc(ctx.name(s.turn))}</b></p>` : '';
      if (spinning) controls = `<p class="muted">${tr('The ball is rolling', 'Kulička běží')}<span class="dots"></span></p>`;
      else if (myTurn) {
        const last = s.last[s.turn], canRe = last && sum(last) <= maxB, lastBettor = s.oi === s.order.length - 1;
        controls = `<p class="small muted" style="margin:0">${tr('Pick a chip, then click the table to place it', 'Vyberte žeton a klikněte na pole stolu')}</p>
          <div class="bjrack">${DEN.filter(d => d[0] <= maxB).reverse().map(([v]) => `<button class="chpbtn ${ui.den === v ? 'on' : ''}" data-den="${v}" title="${v}">${chip(v)}</button>`).join('')}</div>
          <div class="rlcalls">${[['voisins', tr('Big series', 'Velká série'), 'Voisins du zéro', 9], ['tiers', tr('Small series', 'Malá série'), 'Tiers du cylindre', 6], ['orph', 'Orphelins', tr('the rest', 'zbytek'), 5]].map(([k, t, sub, u]) =>
            `<button class="btn ghost sm" data-call="${k}" ${pendSum + u * ui.den > maxB ? 'disabled' : ''}><b>${t}</b><small>${sub} · ${u * ui.den}</small></button>`).join('')}
            <button class="btn ghost sm ${ui.nbMode ? 'on' : ''}" data-call="nb" ${pendSum + 5 * ui.den > maxB ? 'disabled' : ''}><b>${tr('Neighbours', 'Sousedé')}</b><small>${ui.nbMode ? tr('now click a number', 'klikněte na číslo') : `${tr('number ± 2', 'číslo ± 2')} · ${5 * ui.den}`}</small></button></div>
          <div class="row bjbtns"><button class="btn ghost" data-a="undo" ${ui.undo.length ? '' : 'disabled'}>${tr('Undo', 'Zpět')}</button><button class="btn ghost" data-a="clr" ${pendSum ? '' : 'disabled'}>${tr('Clear', 'Smazat')}</button>
          <button class="btn ghost" data-a="rebet" ${canRe ? '' : 'disabled'}>${tr('Rebet', 'Opakovat sázku')}</button>
          <button class="btn sun" data-a="go" ${pendSum >= 1 ? '' : 'disabled'}>${lastBettor ? tr('Spin', 'Roztočit') : tr('Place bets', 'Vsadit')} (${pendSum.toLocaleString('cs-CZ')} / ${maxB.toLocaleString('cs-CZ')} Kč)</button></div>${who}`;
      } else controls = `<p class="muted">${esc(ctx.name(s.turn))} ${tr('is placing bets', 'sází')}<span class="dots"></span></p>`;
    }
    const histHTML = (spinning ? s.hist.slice(1) : s.hist).slice(0, 12).map((n, i) => `<span class="rlh ${colorOf(n)} ${i === 0 ? 'first' : ''}">${n}</span>`).join('');
    const info = s.solo ? `${tr('Spins', 'Točení')}: ${s.spins} · ${tr('chips', 'žetony')}: <b>${Math.round(bank(0)).toLocaleString('cs-CZ')} Kč</b>`
      : `${tr(`First to ${GOAL} chips wins; whoever runs out first loses.`, `Kdo první dosáhne ${GOAL} žetonů, vyhrává; komu první dojdou, prohrává.`)}${s.wins.some(x => x) ? ` · ${tr('matches', 'zápasy')}: ${[...Array(s.n).keys()].map(p => `${esc(ctx.name(p))} ${s.wins[p]}`).join(' : ')}` : ''}`;
    // keep a spinning wheel running if the page redraws mid-spin (e.g. when the coin balance updates)
    el.innerHTML = `<div class="felt rlfelt">
      <div class="rltop"><div class="rlwheelwrap">${wheelSVG(ui.ang, false)}</div>
        <div class="rlres">${showN != null ? `<div class="rlbig ${colorOf(showN)}">${showN}</div><small>${showN === 0 ? tr('Zero', 'Nula') : `${tr(...(REDS.has(showN) ? ['Red', 'Červená'] : ['Black', 'Černá']))} · ${tr(...(showN % 2 ? ['Odd', 'Lichá'] : ['Even', 'Sudá']))} · ${showN <= 18 ? '1–18' : '19–36'}`}</small>` : `<div class="rlbig none">?</div><small>${tr('Place your bets', 'Vsaďte si')}</small>`}
          <div class="rlhist">${histHTML}</div></div>
        <div class="rlboxes">${boxes}</div></div>
      <p class="bjrule">${tr('Single zero · Number 35 to 1 · Dozen and column 2 to 1 · Red/black, odd/even, 1–18/19–36 1 to 1 · Zero loses all outside bets', 'Jedna nula · Číslo 35 : 1 · Tucet a sloupec 2 : 1 · Barva, sudá/lichá, 1–18/19–36 1 : 1 · Nula bere všechny vnější sázky')}</p>
      <div class="rltablewrap"><div class="rltable ${myTurn && !spinning ? 'can' : ''} ${ui.nbMode && myTurn ? 'nbm' : ''}">${cells}<div class="rlov">${overlay}</div></div></div>
      <div class="bjctl">${controls}</div>
      <p class="muted small bjinfo">${info}</p></div>`;
    // the wheel and the ball (running the other way) both slow down gradually and the ball drops off the rim into the pocket;
    // the animation is resumed at the right moment if the page redraws mid-spin (e.g. when the coin balance updates)
    if (spinning) {
      const t = Math.min(SPIN_MS, performance.now() - ui.spinT0), opt = e => ({ duration: SPIN_MS, easing: e, fill: 'forwards' });
      const g = el.querySelector('.rlrot'), ball = el.querySelector('.rlball'), bc = el.querySelector('.rlballc');
      try {
        const run = (node, frames, o) => { if (node && node.animate) { const a = node.animate(frames, o); a.currentTime = t; } };
        run(g, [{ transform: `rotate(${ui.spinFrom}deg)` }, { transform: `rotate(${ui.ang}deg)` }], opt('cubic-bezier(.1,.55,.1,1)'));
        run(ball, [{ transform: 'rotate(-2520deg)' }, { transform: 'rotate(0deg)' }], opt('cubic-bezier(.15,.5,.05,1)'));
        run(bc, [{ transform: 'translateY(-27px)', offset: 0 }, { transform: 'translateY(-27px)', offset: .62 }, { transform: 'translateY(-12px)', offset: .74 }, { transform: 'translateY(-17px)', offset: .79 },
          { transform: 'translateY(-3px)', offset: .86 }, { transform: 'translateY(-6px)', offset: .9 }, { transform: 'translateY(0)', offset: .95 }, { transform: 'translateY(0)', offset: 1 }], opt('linear'));
      } catch (e) {}
    }
    el.querySelector('.felt').onclick = e => {
      if (!myTurn || spinning) return;
      const dn = e.target.closest('[data-den]'); if (dn) { ui.den = +dn.dataset.den; ctx.rerender(); return; }
      const c = e.target.closest('[data-k]');
      const add = list => { const t = list.reduce((a, x) => a + x[1], 0); if (pendSum + t > maxB) return; for (const [kk, v] of list) ui.pend[kk] = (ui.pend[kk] || 0) + v; ui.undo.push(list); ctx.rerender(); };
      const cb = e.target.closest('[data-call]');
      if (cb) { if (cb.disabled) return; const k = cb.dataset.call; if (k === 'nb') { ui.nbMode = !ui.nbMode; ctx.rerender(); } else add(CALLS[k].map(([kk, u]) => [kk, u * ui.den])); return; }
      if (c) {
        if (ui.nbMode && c.dataset.k[0] === 'n') { ui.nbMode = false; add(neighbours(+c.dataset.k.slice(1)).map(([kk, u]) => [kk, u * ui.den])); return; }
        add([[c.dataset.k, ui.den]]); return;
      }
      const a = e.target.closest('[data-a]'); if (!a || a.disabled) return;
      const k = a.dataset.a;
      if (k === 'undo') { for (const [kk, v] of ui.undo.pop()) { ui.pend[kk] -= v; if (ui.pend[kk] <= 0) delete ui.pend[kk]; } ctx.rerender(); return; }
      if (k === 'clr') { ui.pend = {}; ui.undo = []; ui.nbMode = false; ctx.rerender(); return; }
      if (k === 'rebet') { ui.pend = Object.assign({}, s.last[s.turn]); ui.undo = [Object.entries(ui.pend)]; ctx.rerender(); return; }
      if (k === 'go') { const n = act(s, s.turn, 'bet', ui.pend); if (n) ctx.commit(n); }
    };
  }
  return {
    id: 'roulette', players: [1, 1], ownScores: true, draws: false, solo: true, soloOnly: true,
    get title() { return tr('Roulette', 'Ruleta'); },
    get tag() { return tr('Casino · against the house', 'Kasino · proti kasinu'); },
    get blurb() { return tr('European single-zero roulette: numbers, colours, dozens and the French call bets. Play for your coins.', 'Evropská ruleta s jednou nulou: čísla, barvy, tucty i francouzské sázky podle kola. Hrajete o své mince.'); },
    options: [],
    head: s => s.result && s.result.solo ? tr('Out of chips', 'Došly žetony') : null,
    init, render, bot,
    botDelay: s => s.phase === 'bet' && s.oi === 0 && s.spins > 0 ? 7200 : 900,
    status: (s, ctx) => { const hide = ctx.ui && ctx.ui.seen != null && ctx.ui.seen !== s.spins, bk = p => hide && s.nets[p] != null ? s.bank[p] - s.nets[p] : s.bank[p];
      return { turnSeat: s.phase === 'bet' && !s.result ? s.turn : -1,
      text: s.solo ? `${tr('Chips', 'Žetony')}: ${Math.round(bk(0)).toLocaleString('cs-CZ')} Kč` : [...Array(s.n).keys()].map(p => `${ctx.name(p)} ${bk(p)}`).join(' · ') + ` / ${GOAL}` }; },
    toAct: s => s.result || s.phase !== 'bet' || s.turn < 0 ? [] : [s.turn],
    get botNote() { return tr('Bets one chip on a random even-money bet (red, black, odd, even, 1–18 or 19–36) every spin.', 'Každé kolo vsadí jeden žeton na náhodnou sázku 1 : 1 (červená, černá, sudá, lichá, 1–18 nebo 19–36).'); },
    get rules() { return tr(`<p><b>Casino:</b> you play against the house for your coins. The coins you bring to the table become your chips, and every win or loss changes your coins straight away. Leave whenever you like; if you run out of chips the table closes.</p>
      <p>Each round the players bet one after another: pick a chip value and click any field on the table, as many times and on as many fields as you like (up to the chips you have). When the last player confirms, the wheel spins.</p>
      <p>European wheel with a single zero. A single number pays <b>35 to 1</b>; a dozen (1–12, 13–24, 25–36) or a column (2:1) pays <b>2 to 1</b>; red/black, odd/even and 1–18/19–36 pay <b>1 to 1</b>. If the ball lands on <b>0</b>, only bets on zero win.</p>
      <p><b>Call bets</b> (by sections of the wheel, each chip value times the units shown): <b>Big series</b> (Voisins du zéro, 17 numbers around zero, 9 units: 0/2/3 trio ×2, splits 4/7, 12/15, 18/21, 19/22, 32/35, corner 25/26/28/29 ×2), <b>Small series</b> (Tiers du cylindre, the 12 numbers opposite zero, 6 splits: 5/8, 10/11, 13/16, 23/24, 27/30, 33/36), <b>Orphelins</b> (the remaining 8 numbers, 5 units: 1, splits 6/9, 14/17, 17/20, 31/34) and <b>Neighbours</b> (a number with two neighbours on each side of the wheel, 5 units). Splits pay 17 to 1, the trio 11 to 1 and the corner 8 to 1.</p>`,
      `<p><b>Kasino:</b> hrajete proti kasinu o své mince. Mince, které přinesete ke stolu, se stanou žetony a každá výhra či prohra hned změní vaše mince. Odejít můžete kdykoli; když vám dojdou žetony, stůl se zavře.</p>
      <p>V každém kole sázejí hráči jeden po druhém: vyberte hodnotu žetonu a klikněte na libovolné pole stolu, kolikrát a na kolik polí chcete (až do výše svých žetonů). Jakmile potvrdí poslední hráč, kolo se roztočí.</p>
      <p>Evropské kolo s jednou nulou. Jedno číslo platí <b>35 : 1</b>, tucet (1–12, 13–24, 25–36) nebo sloupec (2:1) platí <b>2 : 1</b>, červená/černá, sudá/lichá a 1–18/19–36 platí <b>1 : 1</b>. Když kulička padne na <b>0</b>, vyhrávají jen sázky na nulu.</p>
      <p><b>Sázky podle kola</b> (hodnota žetonu krát uvedený počet jednotek): <b>Velká série</b> (Voisins du zéro, 17 čísel kolem nuly, 9 jednotek: trojice 0/2/3 ×2, dvojice 4/7, 12/15, 18/21, 19/22, 32/35, čtveřice 25/26/28/29 ×2), <b>Malá série</b> (Tiers du cylindre, 12 čísel naproti nule, 6 dvojic: 5/8, 10/11, 13/16, 23/24, 27/30, 33/36), <b>Orphelins</b> (zbylých 8 čísel, 5 jednotek: 1, dvojice 6/9, 14/17, 17/20, 31/34) a <b>Sousedé</b> (číslo a po dvou sousedech na každé straně kola, 5 jednotek). Dvojice platí 17 : 1, trojice 11 : 1 a čtveřice 8 : 1.</p>`); },
    _test: { init, act, bot, wins, spin }
  };
})();

/* ===================== ČLOVĚČE, NEZLOB SE (Ludo) ===================== */
GAMES.ludo = (() => {
  const COL = ['#c99a3c', '#e8432a', '#6d8f2a', '#0e9f6e'];
  // 40-square track on an 11×11 cross, [col, row]
  const TRACK = [[0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [4, 3], [4, 2], [4, 1], [4, 0], [5, 0], [6, 0], [6, 1], [6, 2], [6, 3], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [10, 5],
    [10, 6], [9, 6], [8, 6], [7, 6], [6, 6], [6, 7], [6, 8], [6, 9], [6, 10], [5, 10], [4, 10], [4, 9], [4, 8], [4, 7], [4, 6], [3, 6], [2, 6], [1, 6], [0, 6], [0, 5]];
  const HOME = [[[1, 5], [2, 5], [3, 5], [4, 5]], [[5, 1], [5, 2], [5, 3], [5, 4]], [[9, 5], [8, 5], [7, 5], [6, 5]], [[5, 9], [5, 8], [5, 7], [5, 6]]];
  const YARD = [[[0, 0], [1, 0], [0, 1], [1, 1]], [[9, 0], [10, 0], [9, 1], [10, 1]], [[9, 9], [10, 9], [9, 10], [10, 10]], [[0, 9], [1, 9], [0, 10], [1, 10]]];
  const corner = (s, p) => s.n === 2 ? [0, 2][p] : p; // two players sit opposite each other
  const abs = (s, p, rel) => (corner(s, p) * 10 + rel) % 40;
  const die = () => { try { const u = new Uint32Array(1); crypto.getRandomValues(u); return u[0] % 6 + 1; } catch (e) { return Math.floor(Math.random() * 6) + 1; } };

  function init(opts, n, prev) {
    const first = prev && prev.result ? (prev.first + 1) % n : 0;
    return { opts: { again: opts.again || 'yes', tries: opts.tries || 'yes' }, n, pos: [...Array(n)].map(() => [-1, -1, -1, -1]),
      turn: first, first, phase: 'roll', roll: null, tries: 0, last: null, result: null, log: null,
      wins: prev && prev.wins && prev.wins.length === n ? prev.wins.slice() : Array(n).fill(0) };
  }
  // what's on an absolute track square: [player, piece] or null
  function occupant(s, a) { for (let p = 0; p < s.n; p++) for (let k = 0; k < 4; k++) { const r = s.pos[p][k]; if (r >= 0 && r < 40 && abs(s, p, r) === a) return [p, k]; } return null; }
  function target(s, p, k, d) {
    const r = s.pos[p][k];
    if (r === -1) { if (d !== 6) return null; const o = occupant(s, abs(s, p, 0)); if (o && o[0] === p) return null; return { to: 0, hit: o }; }
    const t = r + d;
    if (t > 43) return null;
    if (t >= 40) { if (s.pos[p].some((x, j) => j !== k && x === t)) return null; return { to: t, hit: null }; }
    const o = occupant(s, abs(s, p, t));
    if (o && o[0] === p) return null;
    return { to: t, hit: o };
  }
  const moves = (s, p, d) => [0, 1, 2, 3].filter(k => target(s, p, k, d));
  // no piece out on the track: Czech rules give three throws to get a six
  const stuck = (s, p) => !s.pos[p].some(r => r >= 0 && r < 40) && s.pos[p].every((r, k) => r === -1 || [1, 2, 3, 4, 5].every(d => !target(s, p, k, d)));
  function nextTurn(s) { s.turn = (s.turn + 1) % s.n; s.phase = 'roll'; s.tries = 0; }
  function act(s0, p, a, arg) {
    if (s0.result || s0.turn !== p) return null;
    const s = clone(s0);
    if (a === 'roll') {
      if (s.phase !== 'roll') return null;
      const d = arg >= 1 && arg <= 6 ? arg : die();
      s.roll = d; s.last = null;
      if (moves(s, p, d).length) { s.phase = 'move'; return s; }
      // nothing to move
      s.log = { p, d, k: 'none' };
      if (d === 6 && s.opts.again === 'yes') return s; // still rolls again
      if (s.opts.tries === 'yes' && stuck(s, p) && s.tries < 2) { s.tries++; return s; }
      nextTurn(s); return s;
    }
    if (a === 'move') {
      if (s.phase !== 'move') return null;
      const k = arg, t = target(s, p, k, s.roll);
      if (!t) return null;
      const from = s.pos[p][k];
      if (t.hit) s.pos[t.hit[0]][t.hit[1]] = -1;
      s.pos[p][k] = t.to;
      s.last = { p, k, from, to: t.to, hit: t.hit };
      s.log = { p, d: s.roll, k: t.hit ? 'hit' : from === -1 ? 'enter' : t.to >= 40 ? 'home' : 'move', who: t.hit ? t.hit[0] : null };
      if (s.pos[p].every(r => r >= 40)) { s.wins[p]++; s.result = { winners: [p], text: bi('all four pieces home', 'všechny čtyři figurky v domečku') }; return s; }
      if (s.roll === 6 && s.opts.again === 'yes') { s.phase = 'roll'; s.tries = 0; return s; }
      nextTurn(s); return s;
    }
    return null;
  }

  /* ---------- bot ---------- */
  function bot(s, p) {
    if (s.result || s.turn !== p) return null;
    if (s.phase === 'roll') return act(s, p, 'roll');
    const d = s.roll;
    // danger: how many opponent pieces sit 1–6 squares behind an absolute square
    const danger = a => { let n = 0; for (let q = 0; q < s.n; q++) if (q !== p) for (const r of s.pos[q]) if (r >= 0 && r < 40) { const gap = (a - abs(s, q, r) + 40) % 40; if (gap >= 1 && gap <= 6) n++; } return n; };
    let best = null, bv = -1e9;
    for (const k of moves(s, p, d)) {
      const r = s.pos[p][k], t = target(s, p, k, d);
      let v = Math.random() * 0.5;
      if (t.hit) v += 60 + s.pos[t.hit[0]][t.hit[1]];
      if (r === -1) v += 45;
      if (t.to >= 40) v += 40 + (t.to - 40) * 2;
      if (t.to < 40) { v -= danger(abs(s, p, t.to)) * 14; v += t.to * 0.4; }
      if (r >= 0 && r < 40) v += danger(abs(s, p, r)) * 12; // escaping a threat
      if (r === 0 && s.pos[p].includes(-1)) v += 8; // clear the start square
      if (v > bv) { bv = v; best = k; }
    }
    return act(s, p, 'move', best);
  }

  /* ---------- rendering ---------- */
  const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  const dieHTML = (d, extra = '') => `<div class="ldie ${extra}">${[...Array(9).keys()].map(i => `<i class="${d && PIPS[d].includes(i) ? 'on' : ''}"></i>`).join('')}</div>`;
  function render(el, s, ctx) {
    const me = ctx.local ? s.turn : ctx.seat;
    const myTurn = !s.result && me != null && s.turn === me && ctx.canAct(me);
    const movable = myTurn && s.phase === 'move' ? moves(s, me, s.roll) : [];
    const cells = {};
    const put = (c, r, html) => { cells[`${c},${r}`] = (cells[`${c},${r}`] || '') + html; };
    const piece = (p, k) => `<span class="lpc ${movable.includes(k) && p === me ? 'can' : ''} ${s.last && s.last.p === p && s.last.k === k ? 'just' : ''}" style="--c:${COL[p]}" ${movable.includes(k) && p === me ? `data-k="${k}" role="button" tabindex="0" aria-label="${tr('Piece', 'Figurka')} ${k + 1}"` : ''}></span>`;
    for (let p = 0; p < s.n; p++) s.pos[p].forEach((r, k) => {
      const c = corner(s, p);
      if (r === -1) put(...YARD[c][k], piece(p, k));
      else if (r >= 40) put(...HOME[c][r - 40], piece(p, k));
      else put(...TRACK[abs(s, p, r)], piece(p, k));
    });
    // where the chosen move would land
    const ghost = new Set();
    if (movable.length) movable.forEach(k => { const t = target(s, me, k, s.roll); const c = corner(s, me); ghost.add((t.to >= 40 ? HOME[c][t.to - 40] : TRACK[abs(s, me, t.to)]).join(',')); });
    const kind = {};
    TRACK.forEach(([c, r], i) => kind[`${c},${r}`] = i % 10 === 0 ? `start s${i / 10}` : 'tr');
    HOME.forEach((h, c) => h.forEach(([x, y]) => kind[`${x},${y}`] = `home h${c}`));
    YARD.forEach((h, c) => h.forEach(([x, y]) => kind[`${x},${y}`] = `yard y${c}`));
    const used = new Set([...Array(s.n).keys()].map(p => corner(s, p)));
    const colOf = c => { const p = [...Array(s.n).keys()].find(q => corner(s, q) === c); return p == null ? '#c9cbd6' : COL[p]; };
    let grid = '';
    for (let r = 0; r < 11; r++) for (let c = 0; c < 11; c++) {
      const key = `${c},${r}`, k = kind[key];
      if (!k) { grid += '<div></div>'; continue; }
      const m = k.match(/[syh](\d)$/), cc = m ? +m[1] : null;
      const tint = cc != null && k !== 'tr' ? `style="--c:${colOf(cc)}"` : '';
      grid += `<div class="lsq ${k} ${cc != null && !used.has(cc) ? 'unused' : ''} ${ghost.has(key) ? 'ghost' : ''}" ${tint}>${cells[key] || ''}</div>`;
    }
    const L = s.log;
    const news = L ? (L.k === 'none' ? tr(`${esc(ctx.name(L.p))} rolled ${L.d} — no move.`, `${esc(ctx.name(L.p))}: ${L.d} — nemůže táhnout.`)
      : L.k === 'hit' ? tr(`${esc(ctx.name(L.p))} rolled ${L.d} and sent ${esc(ctx.name(L.who))} home!`, `${esc(ctx.name(L.p))}: ${L.d} — vyhazuje hráče ${esc(ctx.name(L.who))}!`)
      : L.k === 'enter' ? tr(`${esc(ctx.name(L.p))} brought a piece out.`, `${esc(ctx.name(L.p))}: nasazuje figurku.`)
      : L.k === 'home' ? tr(`${esc(ctx.name(L.p))} reached the home row.`, `${esc(ctx.name(L.p))}: figurka v domečku.`)
      : tr(`${esc(ctx.name(L.p))} moved ${L.d}.`, `${esc(ctx.name(L.p))}: tah o ${L.d}.`)) : '';
    let ctl = '';
    if (!s.result) {
      if (myTurn && s.phase === 'roll') ctl = `<button class="btn sun big" data-a="roll">${tr('Roll the die', 'Hodit kostkou')}</button>${s.tries ? `<small>${tr(`Try ${s.tries + 1} of 3 to roll a six`, `${s.tries + 1}. pokus ze 3 o šestku`)}</small>` : s.roll === 6 && L && L.p === me ? `<small>${tr('A six — roll again!', 'Šestka — házíte znovu!')}</small>` : ''}`;
      else if (myTurn) ctl = `<small>${tr('Choose a piece to move', 'Vyberte figurku, kterou táhnete')}</small>`;
      else ctl = `<small>${tr('Waiting for', 'Na tahu je')} ${esc(ctx.name(s.turn))}<span class="dots"></span></small>`;
    }
    el.innerHTML = `<div class="lwrap">
      <div class="lboard">${grid}<div class="lcenter">${dieHTML(s.roll, s.phase === 'move' ? 'hot' : '')}<div class="ltc" style="--c:${COL[s.turn]}"></div></div></div>
      <div class="lside">
        <div class="lplayers">${[...Array(s.n).keys()].map(p => `<div class="lpl ${p === s.turn && !s.result ? 'now' : ''}">${ctx.chip(p, `${s.pos[p].filter(r => r >= 40).length}/4`, p === s.turn && !s.result)}${s.wins.some(x => x) ? `<small>${tr('wins', 'výhry')}: ${s.wins[p]}</small>` : ''}</div>`).join('')}</div>
        <div class="lctl">${ctl}</div>
        <p class="muted small">${news}</p>
      </div></div>`;
    el.querySelector('.lwrap').onclick = e => {
      if (!myTurn) return;
      if (e.target.closest('[data-a=roll]')) { const n = act(s, me, 'roll'); if (n) ctx.commit(n); return; }
      const pc = e.target.closest('[data-k]');
      if (pc) { const n = act(s, me, 'move', +pc.dataset.k); if (n) ctx.commit(n); }
    };
    el.querySelectorAll('[data-k]').forEach(c => c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); } });
  }
  return {
    id: 'ludo', players: [2, 4], ownScores: true, draws: false,
    get title() { return tr('Ludo', 'Člověče, nezlob se'); },
    get tag() { return tr('Board · 2–4 players', 'Desková · 2–4 hráči'); },
    get blurb() { return tr('Roll a six to come out, race your four pieces round the board and knock opponents back home.', 'Šestkou nasaďte, oběhněte s figurkami celou desku a vyhazujte soupeře zpátky na start.'); },
    get options() { return [{ key: 'again', label: tr('After a six', 'Po šestce'), choices: [['yes', tr('Roll again', 'Hází se znovu')], ['no', tr('Turn ends', 'Tah končí')]], def: 'yes' },
      { key: 'tries', label: tr('No piece on the board', 'Žádná figurka ve hře'), choices: [['yes', tr('Three tries for a six', 'Tři pokusy o šestku')], ['no', tr('One try', 'Jeden pokus')]], def: 'yes' }]; },
    init, render, bot,
    status: (s, ctx) => ({ turnSeat: s.turn, text: s.phase === 'move' ? tr(`${ctx.name(s.turn)} rolled ${s.roll}`, `${ctx.name(s.turn)}: padla ${s.roll}`) : tr(`${ctx.name(s.turn)} to roll`, `Hází ${ctx.name(s.turn)}`) }),
    toAct: s => s.result ? [] : [s.turn],
    botDelay: s => s.phase === 'move' ? 700 : 600,
    get botNote() { return tr('Knocks opponents out whenever it can, brings new pieces out on a six, gets pieces into the home row, and avoids stopping just in front of an opponent — preferring to move a piece that is in danger.', 'Vyhazuje soupeře, kdykoli může, na šestku nasazuje nové figurky, dostává figurky do domečku a nezastavuje těsně před soupeřem — raději táhne figurkou, která je v ohrožení.'); },
    get rules() { return tr(`<p>Each player has four pieces in their corner. Roll a <b>six</b> to bring a piece out onto your start square; after a six you roll again. If you have no piece out on the track you get three tries to roll a six.</p>
      <p>Move one piece by the number rolled, clockwise round the 40 squares. You can't land on your own piece. Landing on an opponent sends that piece back to its corner. After a full lap, pieces enter your coloured <b>home row</b> by exact count. The first player with all four pieces home wins. If no move is possible, the turn passes.</p>`,
      `<p>Každý hráč má čtyři figurky ve svém rohu. Hodem <b>šestky</b> nasadíte figurku na své startovní pole; po šestce házíte znovu. Pokud nemáte na hrací dráze žádnou figurku, máte tři pokusy hodit šestku.</p>
      <p>Jednou figurkou táhnete o tolik polí, kolik padlo, po směru hodinových ručiček kolem 40 polí. Nesmíte vstoupit na pole s vlastní figurkou. Kdo vstoupí na soupeřovu figurku, vyhodí ji zpět do jejího rohu. Po celém okruhu vstupují figurky do barevného <b>domečku</b> — jen přesným hodem. Vyhrává hráč, který má jako první všechny čtyři figurky v domečku. Když nelze táhnout, hraje další.</p>`); },
    _test: { init, act, bot, moves }
  };
})();

/* ===================== SUDOKU (battle + solo) ===================== */
GAMES.sudoku = (() => {
  const GIVENS = { easy: 50, medium: 32, hard: 36, expert: 24 }; // hard: 15 % fewer squares to fill than before (45 instead of 53), still needs the harder technique
  const BOT_SECS = { easy: 9, medium: 13, hard: 18, expert: 24 }; // the computer's average seconds per cell
  const ROW = i => Math.floor(i / 9), COLI = i => i % 9, BOX = i => Math.floor(ROW(i) / 3) * 3 + Math.floor(COLI(i) / 3);
  const PEERS = [...Array(81).keys()].map(i => [...Array(81).keys()].filter(j => j !== i && (ROW(j) === ROW(i) || COLI(j) === COLI(i) || BOX(j) === BOX(i))));
  const rnd = n => { try { const u = new Uint32Array(1); crypto.getRandomValues(u); return u[0] % n; } catch (e) { return Math.floor(Math.random() * n); } };
  const shuf = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // bitmask backtracking solver with "fewest candidates first"; counts solutions up to limit
  function solve(g, limit, random) {
    g = g.slice(); let count = 0, first = null;
    const rows = Array(9).fill(0), cols = Array(9).fill(0), boxes = Array(9).fill(0);
    for (let i = 0; i < 81; i++) if (g[i]) { const b = 1 << g[i]; if ((rows[ROW(i)] | cols[COLI(i)] | boxes[BOX(i)]) & b) return { count: 0 }; rows[ROW(i)] |= b; cols[COLI(i)] |= b; boxes[BOX(i)] |= b; }
    (function rec() {
      if (count >= limit) return;
      let best = -1, bm = 0, bn = 10;
      for (let i = 0; i < 81; i++) if (!g[i]) {
        const m = ~(rows[ROW(i)] | cols[COLI(i)] | boxes[BOX(i)]) & 0x3FE;
        let n = 0; for (let x = m; x; x &= x - 1) n++;
        if (n < bn) { bn = n; best = i; bm = m; if (n <= 1) break; }
      }
      if (best < 0) { count++; if (!first) first = g.slice(); return; }
      let ds = []; for (let d = 1; d <= 9; d++) if (bm & (1 << d)) ds.push(d);
      if (random) shuf(ds);
      for (const d of ds) {
        const b = 1 << d; g[best] = d; rows[ROW(best)] |= b; cols[COLI(best)] |= b; boxes[BOX(best)] |= b;
        rec();
        rows[ROW(best)] &= ~b; cols[COLI(best)] &= ~b; boxes[BOX(best)] &= ~b; g[best] = 0;
        if (count >= limit) return;
      }
    })();
    return { count, first };
  }
  // how far plain logic gets: 'naked' = only cells with a single candidate, 'hidden' = also a digit with one place in a unit
  const UNITS = [...Array(9).keys()].flatMap(k => [[...Array(81).keys()].filter(i => ROW(i) === k), [...Array(81).keys()].filter(i => COLI(i) === k), [...Array(81).keys()].filter(i => BOX(i) === k)]);
  function logicSolves(puz, hidden) {
    const g = puz.slice();
    const cands = i => { const used = new Set(PEERS[i].map(j => g[j])); return [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(d => !used.has(d)); };
    for (let progress = true; progress;) {
      progress = false;
      for (let i = 0; i < 81; i++) if (!g[i]) { const c = cands(i); if (c.length === 1) { g[i] = c[0]; progress = true; } }
      if (!progress && hidden) for (const u of UNITS) for (let d = 1; d <= 9; d++) {
        if (u.some(i => g[i] === d)) continue;
        const spots = u.filter(i => !g[i] && cands(i).includes(d));
        if (spots.length === 1) { g[spots[0]] = d; progress = true; }
      }
    }
    return !g.includes(0);
  }
  const fits = (diff, puz) => diff === 'easy' ? logicSolves(puz, false) : diff === 'medium' ? logicSolves(puz, true)
    : diff === 'hard' ? logicSolves(puz, true) && !logicSolves(puz, false) : !logicSolves(puz, true);
  function generate(diff) {
    let out = null;
    for (let attempt = 0; attempt < 40; attempt++) {
      const sol = solve(Array(81).fill(0), 1, true).first;
      const puz = sol.slice(); let givens = 81;
      for (const i of shuf([...Array(81).keys()])) {
        if (givens <= GIVENS[diff]) break;
        const keep = puz[i]; puz[i] = 0;
        if (solve(puz, 2).count !== 1) puz[i] = keep; else givens--;
      }
      out = { puzzle: puz.join(''), solution: sol.join('') };
      if (fits(diff, puz)) break;
    }
    return out;
  }
  function init(opts, n, prev) {
    const diff = GIVENS[opts.diff] ? opts.diff : 'medium';
    const solo = opts.mode === 'solo' || n === 1;
    const { puzzle, solution } = generate(diff);
    const grids = {}; for (let p = 0; p < n; p++) grids[p] = puzzle;
    return { opts: { diff, check: opts.check || 'off', mode: solo ? 'solo' : 'duel' }, n, solo, puzzle, solution, grids, started: Date.now(), done: {}, result: null,
      wins: prev && prev.wins && prev.wins.length === n ? prev.wins.slice() : Array(n).fill(0) };
  }
  const filled = (s, p) => [...s.grids[p]].filter(c => c !== '0').length;
  const mmss = ms => { const t = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  const DIFFN = { easy: ['Easy', 'Lehká'], medium: ['Medium', 'Střední'], hard: ['Hard', 'Těžká'], expert: ['Expert', 'Expert'] };
  const bestKey = d => 'gn_sudoku_best_' + d;
  const getBest = d => { try { return +localStorage.getItem(bestKey(d)) || 0; } catch (e) { return 0; } };
  function finish(s, p) {
    const t = Date.now() - s.started;
    if (s.solo) return { done: { [p]: t }, result: { winners: [], solo: true, time: t, text: bi(`${DIFFN[s.opts.diff][0]} puzzle solved in ${mmss(t)}`, `${DIFFN[s.opts.diff][1].toLowerCase()} sudoku vyřešeno za ${mmss(t)}`) } };
    const wins = s.wins.slice(); wins[p]++;
    return { done: { [p]: t }, wins, result: { winners: [p], time: t, text: bi(`solved it first in ${mmss(t)}`, `řeší jako první za ${mmss(t)}`) } };
  }

  /* ---------- bot: fills one correct cell at a time on a timer ---------- */
  function bot(s, p) {
    if (s.result) return null;
    const g = [...s.grids[p]];
    const empty = g.map((c, i) => c === '0' ? i : -1).filter(i => i >= 0);
    if (!empty.length) return null;
    // fill where it's most obvious: the cell with the fewest candidates
    const cand = i => { const used = new Set(PEERS[i].map(j => g[j])); let n = 0; for (let d = 1; d <= 9; d++) if (!used.has(String(d))) n++; return n; };
    let best = empty[0], bn = 10; for (const i of empty) { const n = cand(i) + Math.random() * .5; if (n < bn) { bn = n; best = i; } }
    g[best] = s.solution[best];
    const ns = clone(s); ns.grids[p] = g.join('');
    if (ns.grids[p] === s.solution) Object.assign(ns, finish(ns, p));
    return ns;
  }
  function botDelay(s) {
    const per = BOT_SECS[s.opts.diff] * 1000, done = filled(s, 1) - [...s.puzzle].filter(c => c !== '0').length;
    return Math.max(300, s.started + per * (done + 1) * (0.8 + Math.random() * 0.4) - Date.now());
  }

  /* ---------- rendering ---------- */
  function render(el, s, ctx) {
    const ui = ctx.ui;
    if (ui.pz !== s.puzzle) { ui.pz = s.puzzle; ui.sel = null; ui.notes = {}; ui.pen = false; ui.who = 0; }
    const me = s.solo ? 0 : ctx.local ? ui.who : ctx.seat;
    const live = !s.result && me != null && ctx.canAct(me) && !(s.done && s.done[me] != null);
    const g = me != null ? s.grids[me] : s.puzzle;
    const sel = ui.sel, selV = sel != null ? g[sel] : '0';
    const conflict = i => g[i] !== '0' && PEERS[i].some(j => g[j] === g[i]);
    const wrong = i => s.opts.check === 'on' && g[i] !== '0' && s.puzzle[i] === '0' && g[i] !== s.solution[i];
    const cells = [...g].map((v, i) => {
      const given = s.puzzle[i] !== '0', notes = ui.notes[i] || [];
      const cls = [given ? 'given' : 'mine', sel === i ? 'sel' : '', sel != null && sel !== i && (ROW(i) === ROW(sel) || COLI(i) === COLI(sel) || BOX(i) === BOX(sel)) ? 'peer' : '',
        v !== '0' && v === selV ? 'same' : '', conflict(i) || wrong(i) ? 'bad' : '', COLI(i) % 3 === 2 && COLI(i) < 8 ? 'br' : '', ROW(i) % 3 === 2 && ROW(i) < 8 ? 'bb' : ''].join(' ');
      return `<button class="sdc ${cls}" data-i="${i}" aria-label="${tr('Row', 'Řádek')} ${ROW(i) + 1}, ${tr('column', 'sloupec')} ${COLI(i) + 1}: ${v === '0' ? tr('empty', 'prázdné') : v}">${v !== '0' ? v : notes.length ? `<span class="sdn">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<i>${notes.includes(d) ? d : ''}</i>`).join('')}</span>` : ''}</button>`;
    }).join('');
    const counts = {}; for (const c of g) counts[c] = (counts[c] || 0) + 1;
    const pad = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<button class="sdk ${counts[d] >= 9 ? 'full' : ''}" data-d="${d}">${d}</button>`).join('');
    const total = 81, given = [...s.puzzle].filter(c => c !== '0').length;
    const racers = s.solo ? '' : `<div class="sdrace">${[...Array(s.n).keys()].map(p => { const f = filled(s, p); return `<div class="sdr">${ctx.chip(p, s.done && s.done[p] != null ? mmss(s.done[p]) : `${f}/${total}`, false)}<div class="bjbar"><i style="width:${(f - given) / (total - given) * 100}%"></i></div></div>`; }).join('')}</div>`;
    const full = !g.includes('0');
    const msg = s.result ? '' : full && g !== s.solution ? `<p class="alert">${tr('All filled — but something is wrong somewhere.', 'Vše vyplněno — ale někde je chyba.')}</p>` : '';
    const best = s.solo ? getBest(s.opts.diff) : 0;
    el.innerHTML = `<div class="sdwrap">
      <div class="sdhead"><span class="sdtag">${tr(...DIFFN[s.opts.diff])}</span><span class="sdclock" aria-live="off">${mmss((s.result && s.result.time) || (Date.now() - s.started))}</span>${s.solo && best ? `<small class="muted">${tr('best', 'rekord')}: ${mmss(best)}</small>` : ''}
        ${ctx.local && !s.solo && s.n > 1 ? `<div class="seg sdwho">${[...Array(s.n).keys()].map(p => `<button class="${ui.who === p ? 'on' : ''}" data-who="${p}">${esc(ctx.name(p))}</button>`).join('')}</div>` : ''}</div>
      ${racers}
      <div class="sdgrid" tabindex="0" aria-label="Sudoku">${cells}</div>
      ${msg}
      ${live ? `<div class="sdpad">${pad}<button class="sdk tool ${ui.pen ? 'on' : ''}" data-t="pen" aria-pressed="${ui.pen}">✎ ${tr('Notes', 'Poznámky')}</button><button class="sdk tool" data-t="del">⌫ ${tr('Erase', 'Smazat')}</button></div>
        <p class="muted small">${tr('Tap a square, then a number. Keyboard works too: digits, arrows, Backspace, N for notes.', 'Klepněte na políčko a pak na číslo. Funguje i klávesnice: číslice, šipky, Backspace, N pro poznámky.')}</p>` : ''}
    </div>`;
    // keep the clock running without re-rendering the grid
    clearInterval(el._sdt);
    if (!s.result) el._sdt = setInterval(() => { const c = el.querySelector('.sdclock'); if (!c || !document.body.contains(c)) { clearInterval(el._sdt); return; } c.textContent = mmss(Date.now() - s.started); }, 1000);
    const write = (i, v) => {
      if (!live || i == null || s.puzzle[i] !== '0') return;
      const a = [...g]; a[i] = v; const ng = a.join('');
      if (v !== '0') { const n = ui.notes[i]; delete ui.notes[i]; PEERS[i].forEach(j => { if (ui.notes[j]) ui.notes[j] = ui.notes[j].filter(d => String(d) !== v); }); void n; }
      const part = { grids: { [me]: ng } };
      if (ng === s.solution && !s.result) Object.assign(part, finish(Object.assign({}, s, { grids: Object.assign({}, s.grids, { [me]: ng }) }), me));
      if (part.result && s.solo) { const prevBest = getBest(s.opts.diff); if (!prevBest || part.result.time < prevBest) try { localStorage.setItem(bestKey(s.opts.diff), String(part.result.time)); } catch (e) {} }
      ctx.merge(part);
    };
    const input = d => {
      if (ui.sel == null) return;
      if (ui.pen && g[ui.sel] === '0' && s.puzzle[ui.sel] === '0') { const n = ui.notes[ui.sel] || []; ui.notes[ui.sel] = n.includes(d) ? n.filter(x => x !== d) : n.concat(d); ctx.rerender(); return; }
      write(ui.sel, g[ui.sel] === String(d) ? '0' : String(d));
    };
    el.querySelector('.sdwrap').onclick = e => {
      const w = e.target.closest('[data-who]'); if (w) { ui.who = +w.dataset.who; ctx.rerender(); return; }
      const c = e.target.closest('[data-i]'); if (c) { ui.sel = +c.dataset.i; ctx.rerender(); el.querySelector('.sdgrid').focus({ preventScroll: true }); return; }
      const d = e.target.closest('[data-d]'); if (d) { input(+d.dataset.d); return; }
      const t = e.target.closest('[data-t]');
      if (t && t.dataset.t === 'pen') { ui.pen = !ui.pen; ctx.rerender(); }
      if (t && t.dataset.t === 'del' && ui.sel != null) { if (g[ui.sel] !== '0') write(ui.sel, '0'); else { delete ui.notes[ui.sel]; ctx.rerender(); } }
    };
    el.querySelector('.sdgrid').onkeydown = e => {
      const k = e.key;
      if (/^[1-9]$/.test(k)) { e.preventDefault(); input(+k); return; }
      if (k === 'Backspace' || k === 'Delete' || k === '0') { e.preventDefault(); if (ui.sel != null) { if (g[ui.sel] !== '0') write(ui.sel, '0'); else { delete ui.notes[ui.sel]; ctx.rerender(); } } return; }
      if (k === 'n' || k === 'N') { ui.pen = !ui.pen; ctx.rerender(); return; }
      const mv = { ArrowUp: -9, ArrowDown: 9, ArrowLeft: -1, ArrowRight: 1 }[k];
      if (mv) { e.preventDefault(); const cur = ui.sel == null ? 40 : ui.sel; let n = cur + mv; if (mv === -1 && COLI(cur) === 0) n = cur + 8; if (mv === 1 && COLI(cur) === 8) n = cur - 8; ui.sel = (n + 81) % 81; ctx.rerender(); }
    };
    if (ui.sel != null && document.activeElement === document.body) el.querySelector('.sdgrid').focus({ preventScroll: true });
  }
  return {
    id: 'sudoku', players: [2, 2], ownScores: true, draws: false, solo: true,
    get title() { return 'Sudoku'; },
    get tag() { return tr('Puzzle · 1–2 players', 'Hlavolam · 1–2 hráči'); },
    get blurb() { return tr('Both players get the same puzzle at the same moment — first to solve it wins. Or just play some sudoku on your own.', 'Oba hráči dostanou stejné zadání ve stejnou chvíli — kdo ho vyřeší první, vyhrává. Nebo si prostě zahrajte sudoku sami.'); },
    get options() { return [{ key: 'diff', label: tr('Difficulty', 'Obtížnost'), choices: Object.keys(GIVENS).map(k => [k, tr(...DIFFN[k])]), def: 'medium' },
      { key: 'check', label: tr('Mark wrong numbers', 'Označovat chybná čísla'), choices: [['off', tr('No (only clashes)', 'Ne (jen kolize)')], ['on', tr('Yes', 'Ano')]], def: 'off' }]; },
    head: (s, ctx) => s.result && s.result.solo ? tr('Solved!', 'Vyřešeno!') : null,
    init, render, bot, botDelay,
    status: (s, ctx) => ({ turnSeat: -1, text: s.solo ? `Sudoku · ${tr(...DIFFN[s.opts.diff])}` : `${tr('Race', 'Závod')}: ` + [...Array(s.n).keys()].map(p => `${ctx.name(p)} ${filled(s, p)}/81`).join(' · ') }),
    toAct: s => s.result ? [] : [...Array(s.n).keys()],
    get botNote() { return tr('The computer never makes mistakes, but it is not superhuman: it fills in one square at a time, always the most obvious one, at roughly the pace of a decent player — about 9 seconds a square on Easy, 13 on Medium, 18 on Hard and 24 on Expert.', 'Počítač nedělá chyby, ale není nadčlověk: vyplňuje po jednom políčku, vždy to nejzřejmější, zhruba tempem slušného hráče — asi 9 sekund na políčko u lehké, 13 u střední, 18 u těžké a 24 u expertní obtížnosti.'); },
    get rules() { return tr(`<p>Fill the grid so that every row, every column and every 3×3 box contains the digits 1 to 9 exactly once. Every puzzle has exactly one solution.</p>
      <p><b>Battle:</b> both players get the same puzzle at the same moment and play at the same time on their own copy — you can see how far the other one has got, but not their numbers. The first to complete the grid correctly wins. <b>Solo</b> (from the game menu) is just you and the clock; your best time for each difficulty is saved.</p>
      <p>Clashing numbers turn red. With <i>Mark wrong numbers</i> on, any number that doesn't match the solution turns red too. Use <b>Notes</b> for pencil marks.</p>`,
      `<p>Doplňte mřížku tak, aby každý řádek, každý sloupec a každý čtverec 3×3 obsahoval číslice 1 až 9 právě jednou. Každé zadání má právě jedno řešení.</p>
      <p><b>Souboj:</b> oba hráči dostanou stejné zadání ve stejnou chvíli a hrají současně, každý na své kopii — vidíte, jak daleko je soupeř, ale ne jeho čísla. Vyhrává ten, kdo jako první správně vyplní celou mřížku. <b>Sólo</b> (z nabídky hry) jste jen vy a hodiny; nejlepší čas pro každou obtížnost se ukládá.</p>
      <p>Kolidující čísla zčervenají. Se zapnutým <i>Označovat chybná čísla</i> zčervená i každé číslo, které neodpovídá řešení. Pro tužkové poznámky použijte <b>Poznámky</b>.</p>`); },
    _test: { init, bot, generate, solve, logicSolves }
  };
})();

/* ===================== SIKAKU / SHIKAKU (battle + solo) ===================== */
GAMES.sikaku = (() => {
  const SIZES = { easy: 7, medium: 10, hard: 12, expert: 15 };
  const MAXA = { easy: 8, medium: 12, hard: 14, expert: 16 };
  const BOT_SECS = { easy: 10, medium: 10, hard: 11, expert: 12 }; // computer's seconds per rectangle
  const DIFFN = { easy: ['Easy', 'Lehká'], medium: ['Medium', 'Střední'], hard: ['Hard', 'Těžká'], expert: ['Expert', 'Expert'] };
  const rnd = n => { try { const u = new Uint32Array(1); crypto.getRandomValues(u); return u[0] % n; } catch (e) { return Math.floor(Math.random() * n); } };
  const enc = r => r.join(','), dec = s => s.split(',').map(Number);
  const rectsOf = str => str ? str.split(';').map(dec) : [];
  // every rectangle of the right area that contains clue k and no other clue
  function candidates(N, clues, k) {
    const [cr, cc, v] = clues[k], out = [];
    for (let h = 1; h <= v; h++) {
      if (v % h) continue; const w = v / h;
      if (h > N || w > N) continue;
      for (let r = Math.max(0, cr - h + 1); r <= Math.min(cr, N - h); r++) for (let c = Math.max(0, cc - w + 1); c <= Math.min(cc, N - w); c++) {
        if (clues.every((q, j) => j === k || !(q[0] >= r && q[0] < r + h && q[1] >= c && q[1] < c + w))) out.push([r, c, h, w]);
      }
    }
    return out;
  }
  // count solutions (up to limit) by covering the first empty cell
  function solveCount(N, clues, limit) {
    const cand = clues.map((_, k) => candidates(N, clues, k));
    const grid = new Int16Array(N * N).fill(-1), used = Array(clues.length).fill(false);
    // cell -> list of [clue, rect]
    const byCell = [...Array(N * N)].map(() => []);
    cand.forEach((list, k) => list.forEach(rc => { for (let r = rc[0]; r < rc[0] + rc[2]; r++) for (let c = rc[1]; c < rc[1] + rc[3]; c++) byCell[r * N + c].push([k, rc]); }));
    let count = 0;
    const fits = rc => { for (let r = rc[0]; r < rc[0] + rc[2]; r++) for (let c = rc[1]; c < rc[1] + rc[3]; c++) if (grid[r * N + c] >= 0) return false; return true; };
    const paint = (rc, v) => { for (let r = rc[0]; r < rc[0] + rc[2]; r++) for (let c = rc[1]; c < rc[1] + rc[3]; c++) grid[r * N + c] = v; };
    (function rec(from) {
      if (count >= limit) return;
      let i = from; while (i < N * N && grid[i] >= 0) i++;
      if (i >= N * N) { count++; return; }
      for (const [k, rc] of byCell[i]) {
        if (used[k] || !fits(rc)) continue;
        used[k] = true; paint(rc, k);
        rec(i + 1);
        paint(rc, -1); used[k] = false;
        if (count >= limit) return;
      }
    })(0);
    return count;
  }
  function partition(N, maxA) {
    const g = new Int16Array(N * N).fill(-1), rects = [];
    for (let i = 0; i < N * N; i++) {
      if (g[i] >= 0) continue;
      const r0 = Math.floor(i / N), c0 = i % N;
      // the widest run of free cells to the right
      let maxW = 0; while (c0 + maxW < N && g[r0 * N + c0 + maxW] < 0) maxW++;
      const opts = [];
      for (let h = 1; r0 + h <= N; h++) for (let w = 1; w <= maxW; w++) {
        const a = h * w; if (a > maxA) continue;
        let ok = true; for (let r = r0; r < r0 + h && ok; r++) for (let c = c0; c < c0 + w; c++) if (g[r * N + c] >= 0) { ok = false; break; }
        if (ok) opts.push([h, w]);
      }
      // prefer middle-sized rectangles; single cells only rarely
      const weighted = opts.flatMap(([h, w]) => { const a = h * w; const wt = a === 1 ? 1 : a <= 3 ? 4 : a <= 8 ? 7 : 4; return Array(wt).fill([h, w]); });
      const [h, w] = weighted[rnd(weighted.length)];
      for (let r = r0; r < r0 + h; r++) for (let c = c0; c < c0 + w; c++) g[r * N + c] = rects.length;
      rects.push([r0, c0, h, w]);
    }
    return rects;
  }
  function generate(diff) {
    const N = SIZES[diff], maxA = MAXA[diff];
    let best = null;
    for (let attempt = 0; attempt < 400; attempt++) {
      const rects = partition(N, maxA);
      for (let t = 0; t < 6; t++) {
        const clues = rects.map(([r, c, h, w]) => [r + rnd(h), c + rnd(w), h * w]);
        if (solveCount(N, clues, 2) === 1) return { N, clues, sol: rects.map(enc).join(';') };
        best = { N, clues, sol: rects.map(enc).join(';') };
      }
    }
    return best;
  }
  function init(opts, n, prev) {
    const diff = SIZES[opts.diff] ? opts.diff : 'medium';
    const solo = opts.mode === 'solo' || n === 1;
    const pz = generate(diff);
    const grids = {}; for (let p = 0; p < n; p++) grids[p] = '';
    return { opts: { diff, mode: solo ? 'solo' : 'duel' }, n, solo, N: pz.N, clues: pz.clues, sol: pz.sol, grids, started: Date.now(), done: {}, result: null,
      wins: prev && prev.wins && prev.wins.length === n ? prev.wins.slice() : Array(n).fill(0) };
  }
  const inside = ([r, c, h, w], y, x) => y >= r && y < r + h && x >= c && x < c + w;
  const cluesIn = (s, rc) => s.clues.filter(q => inside(rc, q[0], q[1]));
  const valid = (s, rc) => { const q = cluesIn(s, rc); return q.length === 1 && q[0][2] === rc[2] * rc[3]; };
  const solved = (s, str) => { const rs = rectsOf(str); return rs.length === s.clues.length && rs.every(rc => valid(s, rc)) && rs.reduce((a, rc) => a + rc[2] * rc[3], 0) === s.N * s.N; };
  const progress = (s, p) => rectsOf(s.grids[p]).filter(rc => valid(s, rc)).reduce((a, rc) => a + rc[2] * rc[3], 0) / (s.N * s.N);
  const mmss = ms => { const t = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  const bestKey = d => 'gn_sikaku_best_' + d;
  const getBest = d => { try { return +localStorage.getItem(bestKey(d)) || 0; } catch (e) { return 0; } };
  function finish(s, p) {
    const t = Date.now() - s.started;
    if (s.solo) return { done: { [p]: t }, result: { winners: [], solo: true, time: t, text: bi(`${DIFFN[s.opts.diff][0]} puzzle solved in ${mmss(t)}`, `${DIFFN[s.opts.diff][1].toLowerCase()} sikaku vyřešeno za ${mmss(t)}`) } };
    const wins = s.wins.slice(); wins[p]++;
    return { done: { [p]: t }, wins, result: { winners: [p], time: t, text: bi(`solved it first in ${mmss(t)}`, `řeší jako první za ${mmss(t)}`) } };
  }

  /* ---------- bot: draws one correct rectangle at a time, the most forced first ---------- */
  function bot(s, p) {
    if (s.result) return null;
    const mine = rectsOf(s.grids[p]).filter(rc => valid(s, rc)), have = new Set(mine.map(enc));
    const todo = rectsOf(s.sol).filter(rc => !have.has(enc(rc)));
    if (!todo.length) return null;
    const score = rc => { const q = cluesIn(s, rc)[0]; return candidates(s.N, s.clues, s.clues.indexOf(q)).length + Math.random(); };
    const pick = todo.sort((a, b) => score(a) - score(b))[0];
    const keep = rectsOf(s.grids[p]).filter(rc => !overlaps(rc, pick));
    const ns = clone(s); ns.grids[p] = keep.concat([pick]).map(enc).join(';');
    if (solved(ns, ns.grids[p])) Object.assign(ns, finish(ns, p));
    return ns;
  }
  const overlaps = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
  function botDelay(s) {
    const per = BOT_SECS[s.opts.diff] * 1000, done = rectsOf(s.grids[1]).filter(rc => valid(s, rc)).length;
    return Math.max(300, s.started + per * (done + 1) * (0.8 + Math.random() * 0.4) - Date.now());
  }

  /* ---------- rendering ---------- */
  const HUES = [205, 140, 30, 280, 350, 175, 55, 240, 100, 320, 15, 260];
  function render(el, s, ctx) {
    const ui = ctx.ui, N = s.N;
    if (ui.pz !== s.sol) { ui.pz = s.sol; ui.who = 0; ui.drag = null; }
    const me = s.solo ? 0 : ctx.local ? ui.who : ctx.seat;
    const live = !s.result && me != null && ctx.canAct(me) && !(s.done && s.done[me] != null);
    const rects = me != null ? rectsOf(s.grids[me]) : [];
    const pct = v => `${v / N * 100}%`;
    const rectDiv = (rc, i, cls = '') => `<div class="skr ${cls} ${valid(s, rc) ? 'ok' : 'bad'}" style="top:${pct(rc[0])};left:${pct(rc[1])};height:${pct(rc[2])};width:${pct(rc[3])};--h:${HUES[i % HUES.length]}"><span>${rc[2]}×${rc[3]}</span></div>`;
    const clueAt = {}; s.clues.forEach(q => clueAt[q[0] * N + q[1]] = q[2]);
    const cells = [...Array(N * N).keys()].map(i => `<div class="skc">${clueAt[i] != null ? `<b>${clueAt[i]}</b>` : ''}</div>`).join('');
    const racers = s.solo ? '' : `<div class="sdrace">${[...Array(s.n).keys()].map(p => `<div class="sdr">${ctx.chip(p, s.done && s.done[p] != null ? mmss(s.done[p]) : `${Math.round(progress(s, p) * 100)} %`, false)}<div class="bjbar"><i style="width:${progress(s, p) * 100}%"></i></div></div>`).join('')}</div>`;
    const covered = rects.reduce((a, rc) => a + rc[2] * rc[3], 0) === N * N;
    const best = s.solo ? getBest(s.opts.diff) : 0;
    el.innerHTML = `<div class="sdwrap skwrap">
      <div class="sdhead"><span class="sdtag">${tr(...DIFFN[s.opts.diff])} · ${N}×${N}</span><span class="sdclock">${mmss((s.result && s.result.time) || (Date.now() - s.started))}</span>${s.solo && best ? `<small class="muted">${tr('best', 'rekord')}: ${mmss(best)}</small>` : ''}
        ${ctx.local && !s.solo && s.n > 1 ? `<div class="seg sdwho">${[...Array(s.n).keys()].map(p => `<button class="${ui.who === p ? 'on' : ''}" data-who="${p}">${esc(ctx.name(p))}</button>`).join('')}</div>` : ''}</div>
      ${racers}
      <div class="skgrid" style="--n:${N}">${cells}<div class="sklayer">${rects.map((rc, i) => rectDiv(rc, i)).join('')}<div class="skr preview" hidden></div></div></div>
      ${!s.result && covered && !solved(s, s.grids[me] || '') ? `<p class="alert">${tr('Everything is covered — but some rectangles are wrong.', 'Vše je pokryté — ale některé obdélníky jsou špatně.')}</p>` : ''}
      ${live ? `<div class="row"><button class="btn sm ghost" data-a="undo" ${rects.length ? '' : 'disabled'}>↶ ${tr('Undo', 'Zpět')}</button><button class="btn sm ghost" data-a="clear" ${rects.length ? '' : 'disabled'}>${tr('Clear all', 'Smazat vše')}</button></div>
        <p class="muted small">${tr('Drag across the grid to draw a rectangle. Each one must hold exactly one number, equal to its area. Tap a rectangle to remove it.', 'Tažením přes mřížku nakreslete obdélník. Každý musí obsahovat právě jedno číslo, které se rovná jeho ploše. Klepnutím obdélník smažete.')}</p>` : ''}
    </div>`;
    clearInterval(el._skt);
    if (!s.result) el._skt = setInterval(() => { const c = el.querySelector('.sdclock'); if (!c || !document.body.contains(c)) { clearInterval(el._skt); return; } c.textContent = mmss(Date.now() - s.started); }, 1000);
    const save = list => {
      const str = list.map(enc).join(';');
      const part = { grids: { [me]: str } };
      if (solved(s, str) && !s.result) {
        Object.assign(part, finish(s, me));
        if (s.solo) { const pb = getBest(s.opts.diff); if (!pb || part.result.time < pb) try { localStorage.setItem(bestKey(s.opts.diff), String(part.result.time)); } catch (e) {} }
      }
      ctx.merge(part);
    };
    el.querySelector('.skwrap').onclick = e => {
      const w = e.target.closest('[data-who]'); if (w) { ui.who = +w.dataset.who; ctx.rerender(); return; }
      const a = e.target.closest('[data-a]'); if (!a || !live) return;
      if (a.dataset.a === 'undo') save(rects.slice(0, -1));
      if (a.dataset.a === 'clear') save([]);
    };
    if (!live) return;
    const grid = el.querySelector('.skgrid'), prev = el.querySelector('.skr.preview');
    const cellAt = e => { const b = grid.getBoundingClientRect(); const x = Math.floor((e.clientX - b.left) / b.width * N), y = Math.floor((e.clientY - b.top) / b.height * N); return [Math.max(0, Math.min(N - 1, y)), Math.max(0, Math.min(N - 1, x))]; };
    const box = (a, b) => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.abs(a[0] - b[0]) + 1, Math.abs(a[1] - b[1]) + 1];
    const show = rc => { prev.hidden = false; prev.style.cssText = `top:${pct(rc[0])};left:${pct(rc[1])};height:${pct(rc[2])};width:${pct(rc[3])}`; prev.className = `skr preview ${valid(s, rc) ? 'ok' : 'bad'}`; prev.innerHTML = `<span>${rc[2] * rc[3]}</span>`; };
    grid.onpointerdown = e => { if (e.button > 0) return; e.preventDefault(); grid.setPointerCapture(e.pointerId); ui.drag = { a: cellAt(e), b: cellAt(e) }; show(box(ui.drag.a, ui.drag.b)); };
    grid.onpointermove = e => { if (!ui.drag) return; const b = cellAt(e); if (b[0] !== ui.drag.b[0] || b[1] !== ui.drag.b[1]) { ui.drag.b = b; show(box(ui.drag.a, b)); } };
    const end = e => {
      if (!ui.drag) return; const d = ui.drag; ui.drag = null; prev.hidden = true;
      const rc = box(d.a, d.b);
      const hit = rects.findIndex(r => inside(r, d.a[0], d.a[1]));
      if (rc[2] === 1 && rc[3] === 1 && hit >= 0) { save(rects.filter((_, i) => i !== hit)); return; }
      save(rects.filter(r => !overlaps(r, rc)).concat([rc]));
    };
    grid.onpointerup = end; grid.onpointercancel = () => { ui.drag = null; prev.hidden = true; };
  }
  return {
    id: 'sikaku', players: [2, 2], ownScores: true, draws: false, solo: true,
    get title() { return tr('Shikaku', 'Sikaku'); },
    get tag() { return tr('Puzzle · 1–2 players', 'Hlavolam · 1–2 hráči'); },
    get blurb() { return tr('Split the grid into rectangles, each holding one number equal to its area. Race a friend on the same puzzle, or play solo.', 'Rozdělte mřížku na obdélníky, z nichž každý obsahuje jedno číslo rovné své ploše. Závoďte s přítelem na stejném zadání, nebo hrajte sami.'); },
    get options() { return [{ key: 'diff', label: tr('Difficulty', 'Obtížnost'), choices: Object.keys(SIZES).map(k => [k, `${tr(...DIFFN[k])} ${SIZES[k]}×${SIZES[k]}`]), def: 'medium' }]; },
    head: (s, ctx) => s.result && s.result.solo ? tr('Solved!', 'Vyřešeno!') : null,
    init, render, bot, botDelay,
    status: (s, ctx) => ({ turnSeat: -1, text: s.solo ? `${tr('Shikaku', 'Sikaku')} · ${tr(...DIFFN[s.opts.diff])}` : `${tr('Race', 'Závod')}: ` + [...Array(s.n).keys()].map(p => `${ctx.name(p)} ${Math.round(progress(s, p) * 100)} %`).join(' · ') }),
    toAct: s => s.result ? [] : [...Array(s.n).keys()],
    get botNote() { return tr('The computer never draws a wrong rectangle, but it works at a human pace: it always draws the most forced rectangle next, about one every 10–12 seconds.', 'Počítač nikdy nenakreslí špatný obdélník, ale pracuje lidským tempem: vždy nakreslí ten nejjednoznačnější a zhruba jeden za 10–12 sekund.'); },
    get rules() { return tr(`<p>Divide the whole grid into rectangles (squares count too). Every rectangle must contain exactly one number, and that number is its area — a 6 can be 1×6, 2×3, 3×2 or 6×1. Every puzzle has exactly one solution.</p>
      <p><b>Battle:</b> both players get the same puzzle at the same moment; you can see how much of the grid the other player has correctly covered, but not their rectangles. The first to finish wins. <b>Solo</b> (from the game menu) is just you and the clock, with your best time saved for each difficulty.</p>
      <p>Drag to draw a rectangle (drawing over others replaces them), tap one to remove it. Correct-looking rectangles are coloured; ones with no number, two numbers or the wrong size are shown in red.</p>`,
      `<p>Rozdělte celou mřížku na obdélníky (čtverce se počítají také). Každý obdélník musí obsahovat právě jedno číslo a to číslo je jeho plocha — šestka může být 1×6, 2×3, 3×2 nebo 6×1. Každé zadání má právě jedno řešení.</p>
      <p><b>Souboj:</b> oba hráči dostanou stejné zadání ve stejnou chvíli; vidíte, jakou část mřížky má soupeř správně pokrytou, ale ne jeho obdélníky. Vyhrává, kdo skončí první. <b>Sólo</b> (z nabídky hry) jste jen vy a hodiny; nejlepší čas pro každou obtížnost se ukládá.</p>
      <p>Tažením nakreslíte obdélník (přes jiné je nahradí), klepnutím ho smažete. Obdélníky, které sedí, jsou barevné; ty bez čísla, se dvěma čísly nebo se špatnou velikostí jsou červené.</p>`); },
    _test: { init, generate, solveCount, solved, bot }
  };
})();

/* ===================== DICE HELPERS ===================== */
const DICE = (() => {
  const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  const html = (v, extra = '', attrs = '') => `<span class="dd ${extra}" ${attrs}>${[...Array(9).keys()].map(i => `<i class="${v && PIPS[v].includes(i) ? 'on' : ''}"></i>`).join('')}</span>`;
  const roll = () => { try { const u = new Uint32Array(1); crypto.getRandomValues(u); return u[0] % 6 + 1; } catch (e) { return Math.floor(Math.random() * 6) + 1; } };
  return { html, roll };
})();

/* ===================== YAHTZEE (Kostkový poker) ===================== */
GAMES.yahtzee = (() => {
  const CATS = ['ones', 'twos', 'threes', 'fours', 'fives', 'sixes', 'three', 'four', 'full', 'small', 'large', 'yahtzee', 'chance'];
  const NAMES = { ones: ['Ones', 'Jedničky'], twos: ['Twos', 'Dvojky'], threes: ['Threes', 'Trojky'], fours: ['Fours', 'Čtyřky'], fives: ['Fives', 'Pětky'], sixes: ['Sixes', 'Šestky'],
    three: ['Three of a kind', 'Tři stejné'], four: ['Four of a kind', 'Čtyři stejné'], full: ['Full house', 'Full house'], small: ['Small straight', 'Malá postupka'],
    large: ['Large straight', 'Velká postupka'], yahtzee: ['Yahtzee', 'Poker (5 stejných)'], chance: ['Chance', 'Šance'] };
  const HINT = { ones: ['sum of 1s', 'součet jedniček'], twos: ['sum of 2s', 'součet dvojek'], threes: ['sum of 3s', 'součet trojek'], fours: ['sum of 4s', 'součet čtyřek'], fives: ['sum of 5s', 'součet pětek'], sixes: ['sum of 6s', 'součet šestek'],
    three: ['sum of all dice', 'součet všech kostek'], four: ['sum of all dice', 'součet všech kostek'], full: ['25', '25'], small: ['4 in a row · 30', '4 za sebou · 30'], large: ['5 in a row · 40', '5 za sebou · 40'], yahtzee: ['50', '50'], chance: ['sum of all dice', 'součet všech kostek'] };
  const UPPER = CATS.slice(0, 6);
  const counts = d => { const c = Array(7).fill(0); d.forEach(v => c[v]++); return c; };
  const sum = d => d.reduce((a, b) => a + b, 0);
  const isYahtzee = d => d.length === 5 && d.every(v => v && v === d[0]);
  // raw score of dice in a category; `joker` gives full points for the straights/full house
  function raw(cat, d, joker) {
    const c = counts(d), mx = Math.max(...c);
    const has = run => run.every(v => c[v]);
    switch (cat) {
      case 'three': return mx >= 3 ? sum(d) : 0;
      case 'four': return mx >= 4 ? sum(d) : 0;
      case 'full': return joker || (c.includes(3) && c.includes(2)) ? 25 : 0;
      case 'small': return joker || has([1, 2, 3, 4]) || has([2, 3, 4, 5]) || has([3, 4, 5, 6]) ? 30 : 0;
      case 'large': return joker || has([1, 2, 3, 4, 5]) || has([2, 3, 4, 5, 6]) ? 40 : 0;
      case 'yahtzee': return mx === 5 ? 50 : 0;
      case 'chance': return sum(d);
      default: { const f = UPPER.indexOf(cat) + 1; return c[f] * f; }
    }
  }
  // which boxes may be used now, and what they would score (Joker rule for extra Yahtzees)
  function options(s, p) {
    const sc = s.scores[p], d = s.dice, open = CATS.filter(k => sc[k] == null), out = {};
    const extra = isYahtzee(d) && sc.yahtzee != null;
    if (extra) {
      const up = UPPER[d[0] - 1];
      if (sc[up] == null) { out[up] = raw(up, d); return out; }
      const lower = open.filter(k => !UPPER.includes(k));
      if (lower.length) { lower.forEach(k => out[k] = raw(k, d, true)); return out; }
      open.forEach(k => out[k] = 0); return out;
    }
    open.forEach(k => out[k] = raw(k, d)); return out;
  }
  const upperSum = sc => UPPER.reduce((a, k) => a + (sc[k] || 0), 0);
  const total = (s, p) => { const sc = s.scores[p]; const u = upperSum(sc); return u + (u >= 63 ? 35 : 0) + CATS.slice(6).reduce((a, k) => a + (sc[k] || 0), 0) + s.ybonus[p] * 100; };

  function init(opts, n, prev) {
    const solo = opts.mode === 'solo' || n === 1;
    const first = prev && prev.result && !solo ? (prev.first + 1) % n : 0;
    return { opts: { mode: solo ? 'solo' : 'multi' }, n, solo, scores: [...Array(n)].map(() => ({})), ybonus: Array(n).fill(0),
      dice: [0, 0, 0, 0, 0], held: [false, false, false, false, false], rolls: 0, turn: first, first, last: null, result: null,
      wins: prev && prev.wins && prev.wins.length === n ? prev.wins.slice() : Array(n).fill(0) };
  }
  function act(s0, p, a, arg) {
    if (s0.result || s0.turn !== p) return null;
    const s = clone(s0);
    if (a === 'hold') { if (!s.rolls || s.rolls >= 3) return null; s.held[arg] = !s.held[arg]; return s; }
    if (a === 'roll') {
      if (s.rolls >= 3) return null;
      if (Array.isArray(arg)) s.held = arg.slice();
      if (!s.rolls) s.held = [false, false, false, false, false];
      s.dice = s.dice.map((v, i) => s.held[i] ? v : DICE.roll()); s.rolls++; s.last = null;
      return s;
    }
    if (a === 'score') {
      if (!s.rolls) return null;
      const o = options(s, p);
      if (!(arg in o)) return null;
      if (isYahtzee(s.dice) && s.scores[p].yahtzee === 50) s.ybonus[p]++;
      s.scores[p][arg] = o[arg];
      s.last = { p, cat: arg, pts: o[arg], dice: s.dice.slice() };
      s.dice = [0, 0, 0, 0, 0]; s.held = [false, false, false, false, false]; s.rolls = 0;
      const done = q => CATS.every(k => s.scores[q][k] != null);
      if ([...Array(s.n).keys()].every(done)) {
        const t = [...Array(s.n).keys()].map(q => total(s, q));
        if (s.solo) s.result = { winners: [], solo: true, total: t[0], text: bi(`${t[0]} points`, `${t[0]} bodů`) };
        else { const best = Math.max(...t), w = t.map((v, q) => v === best ? q : -1).filter(q => q >= 0); if (w.length === 1) s.wins[w[0]]++; s.result = { winners: w, text: bi(`${best} points`, `${best} bodů`) }; }
        return s;
      }
      s.turn = (s.turn + 1) % s.n;
      return s;
    }
    return null;
  }

  /* ---------- bot ---------- */
  // value of putting dice in a box, measured against a typical score for that box
  const PAR = { ones: 2.1, twos: 5.3, threes: 8.6, fours: 12.2, fives: 15.7, sixes: 19.2, three: 15, four: 6, full: 18, small: 25, large: 22, yahtzee: 12, chance: 22 };
  function worth(s, p, cat, pts, d) {
    let v = pts - PAR[cat];
    if (UPPER.includes(cat)) { const f = UPPER.indexOf(cat) + 1, u = upperSum(s.scores[p]); if (u < 63) v += (pts - 3 * f) * 0.9 + (u + pts >= 63 ? 25 : 0); }
    if (cat === 'yahtzee' && pts === 0) v -= 10;
    if (cat === 'chance') v -= 4;
    return v;
  }
  function bestBox(s, p, d) {
    const tmp = Object.assign({}, s, { dice: d });
    const o = options(tmp, p); let best = null, bv = -1e9;
    for (const k in o) { const v = worth(s, p, k, o[k], d); if (v > bv) { bv = v; best = k; } }
    return { cat: best, v: bv };
  }
  function bot(s, p) {
    if (s.result || s.turn !== p) return null;
    if (!s.rolls) return act(s, p, 'roll');
    const now = bestBox(s, p, s.dice);
    if (s.rolls >= 3) return act(s, p, 'score', now.cat);
    // try every way of holding dice and estimate the best box after one more roll
    let bestMask = null, bestV = now.v + 1.5; // standing pat needs a reason to reroll
    for (let m = 0; m < 32; m++) {
      if (m === 31) continue;
      let acc = 0; const N = 40;
      for (let k = 0; k < N; k++) { const d = s.dice.map((v, i) => (m >> i) & 1 ? v : DICE.roll()); acc += bestBox(s, p, d).v; }
      const ev = acc / N + (s.rolls === 1 ? 2 : 0); // a second reroll still to come
      if (ev > bestV) { bestV = ev; bestMask = m; }
    }
    if (bestMask == null) return act(s, p, 'score', now.cat);
    return act(s, p, 'roll', [0, 1, 2, 3, 4].map(i => !!((bestMask >> i) & 1)));
  }

  /* ---------- rendering ---------- */
  const bestKey = 'gn_yahtzee_best';
  const getBest = () => { try { return +localStorage.getItem(bestKey) || 0; } catch (e) { return 0; } };
  function render(el, s, ctx) {
    const ui = ctx.ui;
    const me = ctx.local ? s.turn : ctx.seat;
    const myTurn = !s.result && me != null && s.turn === me && ctx.canAct(me);
    if (s.solo && s.result && s.result.total > getBest()) try { localStorage.setItem(bestKey, String(s.result.total)); } catch (e) {}
    const o = myTurn && s.rolls ? options(s, me) : {};
    const cols = [...Array(s.n).keys()];
    const cell = (q, k) => {
      const v = s.scores[q][k];
      if (v != null) return `<td class="${s.last && s.last.p === q && s.last.cat === k ? 'just' : ''}">${v}</td>`;
      if (q === s.turn && myTurn && k in o) return `<td><button class="ypick ${o[k] ? '' : 'zero'}" data-cat="${k}">${o[k]}</button></td>`;
      if (q === s.turn && s.rolls && !s.result && !myTurn) { const oo = options(s, q); return `<td class="muted ghost">${k in oo ? oo[k] : ''}</td>`; }
      return '<td></td>';
    };
    const row = (k, cls = '') => `<tr class="${cls}"><th>${tr(...NAMES[k])}<small>${tr(...HINT[k])}</small></th>${cols.map(q => cell(q, k)).join('')}</tr>`;
    const table = `<table class="ytab"><thead><tr><th></th>${cols.map(q => `<th class="${q === s.turn && !s.result ? 'now' : ''}">${ctx.chip(q, '', q === s.turn && !s.result)}</th>`).join('')}</tr></thead><tbody>
      ${UPPER.map(k => row(k)).join('')}
      <tr class="ysub"><th>${tr('Upper bonus', 'Bonus')}<small>${tr('35 at 63 or more', '35 za 63 a víc')}</small></th>${cols.map(q => { const u = upperSum(s.scores[q]); return `<td>${u >= 63 ? 35 : `<small class="muted">${u}/63</small>`}</td>`; }).join('')}</tr>
      ${CATS.slice(6).map(k => row(k)).join('')}
      ${s.ybonus.some(x => x) ? `<tr class="ysub"><th>${tr('Yahtzee bonus', 'Bonus za poker')}</th>${cols.map(q => `<td>${s.ybonus[q] ? s.ybonus[q] * 100 : ''}</td>`).join('')}</tr>` : ''}
      <tr class="ytot"><th>${tr('Total', 'Celkem')}</th>${cols.map(q => `<td>${total(s, q)}</td>`).join('')}</tr></tbody></table>`;
    const dice = s.dice.map((v, i) => DICE.html(v || null, `${s.held[i] ? 'held' : ''} ${!v ? 'blank' : ''} ${myTurn && s.rolls && s.rolls < 3 ? 'click' : ''}`, myTurn && s.rolls && s.rolls < 3 ? `data-h="${i}" role="button" tabindex="0" aria-pressed="${s.held[i]}" aria-label="${tr('Die', 'Kostka')} ${v}"` : '')).join('');
    let ctl = '';
    if (!s.result) {
      if (myTurn) ctl = `<button class="btn sun big" data-a="roll" ${s.rolls >= 3 ? 'disabled' : ''}>${!s.rolls ? tr('Roll', 'Hodit') : tr('Roll again', 'Hodit znovu')} <small>(${3 - s.rolls})</small></button>
        <small class="muted">${!s.rolls ? tr('Roll up to three times per turn.', 'Za tah můžete hodit až třikrát.') : s.rolls < 3 ? tr('Tap dice to hold them, then roll again — or pick a box in the table.', 'Klepnutím kostky podržíte a hodíte znovu — nebo vyberte políčko v tabulce.') : tr('Pick a box in the table.', 'Vyberte políčko v tabulce.')}</small>`;
      else ctl = `<small class="muted">${tr('Waiting for', 'Na tahu je')} ${esc(ctx.name(s.turn))}<span class="dots"></span></small>`;
    }
    const L = s.last;
    const news = L ? tr(`${esc(ctx.name(L.p))} scored ${L.pts} for ${NAMES[L.cat][0]}.`, `${esc(ctx.name(L.p))}: ${NAMES[L.cat][1]} za ${L.pts}.`) : '';
    const extra = myTurn && isYahtzee(s.dice) && s.scores[me].yahtzee != null ? `<p class="alert">${s.scores[me].yahtzee === 50 ? tr('Another Yahtzee: +100 bonus!', 'Další poker: bonus +100!') : ''} ${tr('Joker rule applies.', 'Platí pravidlo žolíka.')}</p>` : '';
    el.innerHTML = `<div class="ywrap">
      <div class="ytray"><div class="ydice">${dice}</div><div class="yctl">${ctl}</div>${extra}<p class="muted small">${news}</p>
        ${s.solo ? `<p class="small">${tr('Best score', 'Rekord')}: <b>${Math.max(getBest(), s.result ? s.result.total : 0)}</b></p>` : s.wins.some(x => x) ? `<p class="small muted">${tr('Games won', 'Vyhrané hry')}: ${cols.map(q => `${esc(ctx.name(q))} ${s.wins[q]}`).join(' · ')}</p>` : ''}</div>
      <div class="ytabwrap">${table}</div></div>`;
    el.querySelector('.ywrap').onclick = e => {
      if (!myTurn) return;
      const h = e.target.closest('[data-h]'); if (h) { const n = act(s, me, 'hold', +h.dataset.h); if (n) ctx.commit(n); return; }
      if (e.target.closest('[data-a=roll]')) { const n = act(s, me, 'roll'); if (n) ctx.commit(n); return; }
      const c = e.target.closest('[data-cat]'); if (c) { const n = act(s, me, 'score', c.dataset.cat); if (n) ctx.commit(n); }
    };
    el.querySelectorAll('[data-h]').forEach(c => c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); } });
  }
  return {
    id: 'yahtzee', players: [2, 6], ownScores: true, draws: false, solo: true,
    get title() { return tr('Yahtzee', 'Kostkový poker'); },
    get tag() { return tr('Dice · 1–6 players', 'Kostky · 1–6 hráčů'); },
    get blurb() { return tr('Five dice, three rolls, thirteen boxes to fill — chase straights, full houses and the big Yahtzee. Solo for a high score too.', 'Pět kostek, tři hody a třináct políček — honba za postupkami, full housem a pokerem. Sólo i na rekord.'); },
    options: [],
    head: (s, ctx) => s.result && s.result.solo ? tr('Game over', 'Konec hry') : null,
    init, render, bot,
    botDelay: s => s.rolls ? 1100 : 700,
    status: (s, ctx) => ({ turnSeat: s.turn, text: s.solo ? `${tr('Total', 'Celkem')}: ${total(s, 0)}` : `${tr('Turn', 'Tah')}: ${ctx.name(s.turn)} · ${tr('roll', 'hod')} ${s.rolls}/3` }),
    toAct: s => s.result ? [] : [s.turn],
    get botNote() { return tr('Before each reroll it tries every way of holding the dice, simulates the outcomes and keeps whatever gives the best expected box. It chases the upper bonus, avoids wasting Chance early and only scratches Yahtzee as a last resort.', 'Před každým dalším hodem vyzkouší všechny možnosti, které kostky podržet, nasimuluje výsledky a podrží ty, které slibují nejlepší políčko. Míří na bonus v horní části, nešetří šanci zbytečně brzy a poker škrtá až v nouzi.'); },
    get rules() { return tr(`<p>On your turn roll five dice up to three times; between rolls hold any dice you want to keep. Then write the result in one empty box — every box is used exactly once, so sometimes you must take a zero. After 13 rounds the highest total wins.</p>
      <p><b>Upper section:</b> the sum of the dice showing that number; 63 or more in total earns a 35-point bonus. <b>Lower section:</b> three or four of a kind (sum of all dice), full house 25, small straight (4 in a row) 30, large straight (5 in a row) 40, Yahtzee (five of a kind) 50, chance (sum of all dice). Each extra Yahtzee after a 50 earns 100 bonus points and works as a joker: it must go in its upper box if that is free, otherwise it scores full points in any lower box.</p>`,
      `<p>Na tahu hodíte pěti kostkami až třikrát; mezi hody si podržíte kostky, které chcete nechat. Pak zapíšete výsledek do jednoho volného políčka — každé se použije právě jednou, takže někdy musíte zapsat nulu. Po 13 kolech vyhrává nejvyšší součet.</p>
      <p><b>Horní část:</b> součet kostek s daným číslem; za 63 a víc dohromady je bonus 35 bodů. <b>Dolní část:</b> tři nebo čtyři stejné (součet všech kostek), full house 25, malá postupka (4 za sebou) 30, velká postupka (5 za sebou) 40, poker (pět stejných) 50, šance (součet všech kostek). Každý další poker po zapsaných 50 přinese bonus 100 bodů a funguje jako žolík: musí jít do svého horního políčka, pokud je volné, jinak se v kterémkoli dolním políčku počítá plnou hodnotou.</p>`); },
    _test: { init, act, bot, raw, options, total }
  };
})();

/* ===================== LIAR'S DICE (Lhář / Perudo) ===================== */
GAMES.liars = (() => {
  const alive = s => [...Array(s.n).keys()].filter(p => s.dice[p].length);
  const nextAlive = (s, p) => { for (let k = 1; k <= s.n; k++) { const q = (p + k) % s.n; if (s.dice[q].length) return q; } return p; };
  const totalDice = s => s.dice.reduce((a, d) => a + d.length, 0);
  const wild = s => s.opts.wild === 'yes';
  const matches = (s, v, f) => v === f || (wild(s) && f !== 1 && v === 1);
  // Perudo bidding order: raise the quantity, or the face at the same quantity; aces count double
  function legal(s, q, f) {
    if (!(q >= 1 && f >= 1 && f <= 6 && q <= totalDice(s))) return false;
    const b = s.bid;
    if (!b) return !(wild(s) && f === 1 && totalDice(s) > 1 && s.opts.firstAces !== 'yes');
    if (!wild(s)) return q > b.q || (q === b.q && f > b.f);
    if (b.f === 1 && f === 1) return q > b.q;
    if (b.f === 1) return q >= b.q * 2 + 1;
    if (f === 1) return q >= Math.ceil(b.q / 2);
    return q > b.q || (q === b.q && f > b.f);
  }
  function roll(s) { s.dice = s.dice.map(d => d.map(() => DICE.roll()).sort((a, b) => a - b)); s.rnd++; }
  function init(opts, n, prev) {
    const s = { opts: { wild: opts.wild || 'yes', start: opts.start || '5' }, n, dice: [...Array(n)].map(() => Array(+(opts.start || 5)).fill(1)), bid: null, turn: prev && prev.result ? (prev.first + 1) % n : 0,
      first: prev && prev.result ? (prev.first + 1) % n : 0, reveal: null, result: null, rnd: 0, log: [],
      wins: prev && prev.wins && prev.wins.length === n ? prev.wins.slice() : Array(n).fill(0) };
    roll(s); return s;
  }
  function act(s0, p, a, arg) {
    if (s0.result || s0.turn !== p) return null;
    const s = clone(s0);
    if (a === 'bid') {
      const { q, f } = arg || {};
      if (!legal(s, q, f)) return null;
      s.bid = { q, f, p }; s.turn = nextAlive(s, p); return s;
    }
    if (a === 'call') {
      if (!s.bid) return null;
      const b = s.bid, count = s.dice.reduce((a, d) => a + d.filter(v => matches(s, v, b.f)).length, 0);
      const truthful = count >= b.q, loser = truthful ? p : b.p;
      s.reveal = { dice: s.dice.map(d => d.slice()), bid: b, caller: p, count, loser, wild: wild(s) };
      s.dice[loser].pop();
      s.bid = null;
      const left = alive(s);
      if (left.length === 1) { s.wins[left[0]]++; s.result = { winners: left, text: bi('last one with dice', 'poslední s kostkami') }; return s; }
      roll(s);
      s.turn = s.dice[loser].length ? loser : nextAlive(s, loser);
      return s;
    }
    return null;
  }

  /* ---------- bot ---------- */
  function binomAtLeast(n, p, k) {
    if (k <= 0) return 1; if (k > n) return 0;
    let tot = 0, c = 1;
    for (let i = 0; i <= n; i++) { if (i >= k) tot += c * Math.pow(p, i) * Math.pow(1 - p, n - i); c = c * (n - i) / (i + 1); }
    return tot;
  }
  function bot(s, p) {
    if (s.result || s.turn !== p) return null;
    const mine = s.dice[p], unknown = totalDice(s) - mine.length;
    const prob = (q, f) => binomAtLeast(unknown, wild(s) && f !== 1 ? 1 / 3 : 1 / 6, q - mine.filter(v => matches(s, v, f)).length);
    if (s.bid) {
      const pb = prob(s.bid.q, s.bid.f);
      // the previous bidder probably holds some of what they bid, so be a little generous
      if (pb < 0.33 + Math.random() * 0.12) return act(s, p, 'call');
    }
    let best = null, bv = -1;
    const N = totalDice(s);
    for (let f = 1; f <= 6; f++) for (let q = 1; q <= N; q++) if (legal(s, q, f)) {
      const pr = prob(q, f), v = pr - q * 0.002 + Math.random() * 0.05 + (mine.some(x => x === f) ? 0.02 : 0);
      if (v > bv) { bv = v; best = { q, f }; }
      break; // lowest legal quantity for this face is always the safest
    }
    if (!best || (s.bid && bv < 0.3)) return s.bid ? act(s, p, 'call') : act(s, p, 'bid', { q: 1, f: mine[0] || 2 });
    return act(s, p, 'bid', best);
  }

  /* ---------- rendering ---------- */
  function render(el, s, ctx) {
    const ui = ctx.ui;
    if (ui.rnd !== s.rnd) { ui.rnd = s.rnd; ui.revealed = null; ui.q = null; ui.f = null; }
    let me = ctx.local ? ui.revealed : ctx.seat;
    const curtain = ctx.local && !s.result && ui.revealed !== s.turn;
    const myTurn = !s.result && me != null && s.turn === me && ctx.canAct(me) && !curtain;
    // default proposal: the smallest legal raise on my best face
    if (myTurn && (ui.q == null || !legal(s, ui.q, ui.f))) {
      let f = ui.f || (s.bid ? s.bid.f : (s.dice[me].filter(v => v !== 1)[0] || 2)), q = s.bid ? s.bid.q : 1;
      let guard = 0; while (!legal(s, q, f) && guard++ < 60) { q++; if (q > totalDice(s)) { q = 1; f = f % 6 + 1; } }
      ui.q = q; ui.f = f;
    }
    const B = s.bid;
    const seat = p => `<div class="pseat ${p === s.turn && !s.result ? 'now' : ''} ${!s.dice[p].length ? 'gone' : ''}">${ctx.chip(p, !s.dice[p].length ? tr('out', 'venku') : B && B.p === p ? tr('last bid', 'poslední sázka') : '', p === s.turn && !s.result)}
      <div class="lcups">${s.dice[p].map(v => p === me && !curtain || s.result ? DICE.html(v, 'sm') : '<span class="dd sm hid">?</span>').join('')}</div></div>`;
    const R = s.reveal;
    const reveal = R ? `<div class="lreveal"><p><b>${esc(ctx.name(R.caller))}</b> ${tr('called', 'volá')} „${tr('Liar!', 'Lžeš!')}“ ${tr('on', 'na')} <b>${R.bid.q} × ${DICE.html(R.bid.f, 'xs')}</b> — ${tr('there were', 'bylo jich')} <b>${R.count}</b>. ${tr(`${esc(ctx.name(R.loser))} loses a die.`, `${esc(ctx.name(R.loser))} přichází o kostku.`)}</p>
      <div class="lrv">${R.dice.map((d, p) => d.length ? `<span><small>${esc(ctx.name(p))}</small>${d.map(v => DICE.html(v, `xs ${v === R.bid.f || (R.wild && v === 1 && R.bid.f !== 1) ? 'hit' : 'dim'}`)).join('')}</span>` : '').join('')}</div></div>` : '';
    let ctl = '';
    if (curtain) ctl = `<div class="curtain"><p>${tr('Pass the device to', 'Předejte zařízení — na řadě je')} <b>${esc(ctx.name(s.turn))}</b></p><button class="btn" data-a="reveal">${tr("I'm", 'Jsem')} ${esc(ctx.name(s.turn))} — ${tr('show my dice', 'ukázat moje kostky')}</button></div>`;
    else if (myTurn) ctl = `<div class="lbid">
        <div class="lq"><button class="btn sm ghost" data-q="-1" aria-label="${tr('Fewer', 'Méně')}">−</button><b>${ui.q}</b><button class="btn sm ghost" data-q="1" aria-label="${tr('More', 'Více')}">+</button><span>×</span></div>
        <div class="lf">${[1, 2, 3, 4, 5, 6].map(f => DICE.html(f, `click ${ui.f === f ? 'held' : ''}`, `data-f="${f}" role="button" tabindex="0" aria-label="${f}"`)).join('')}</div>
        <div class="row"><button class="btn sun" data-a="bid" ${legal(s, ui.q, ui.f) ? '' : 'disabled'}>${tr('Bid', 'Sázím')} ${ui.q} × ${ui.f}</button>${B ? `<button class="btn hot" data-a="call">${tr('Liar!', 'Lžeš!')}</button>` : ''}</div>
        <small class="muted">${wild(s) ? tr('Ones are wild. Bidding on ones needs only half the quantity (rounded up); leaving ones needs double plus one.', 'Jedničky jsou žolíci. Sázka na jedničky stačí poloviční (zaokrouhleno nahoru); zpět z jedniček je potřeba dvojnásobek plus jedna.') : tr('Raise the quantity, or keep it and raise the face.', 'Zvyšte počet, nebo ho nechte a zvyšte číslo.')}</small></div>`;
    else if (!s.result) ctl = `<small class="muted">${tr('Waiting for', 'Na tahu je')} ${esc(ctx.name(s.turn))}<span class="dots"></span></small>`;
    el.innerHTML = `<div class="felt ldfelt">
      <div class="seats">${[...Array(s.n).keys()].map(seat).join('')}</div>
      <div class="lcur">${B ? `<small>${tr('Current bid', 'Aktuální sázka')} · ${esc(ctx.name(B.p))}</small><div class="lbidbig">${B.q} × ${DICE.html(B.f)}</div><small>${tr('dice in play', 'kostek ve hře')}: ${totalDice(s)}</small>`
        : `<small>${s.result ? '' : tr(`New round — ${ctx.name(s.turn)} opens the bidding`, `Nové kolo — sázky otevírá ${ctx.name(s.turn)}`)}</small><small>${tr('dice in play', 'kostek ve hře')}: ${totalDice(s)}</small>`}</div>
      ${reveal}
      <div class="mine">${ctl}</div></div>`;
    el.querySelector('.felt').onclick = e => {
      if (e.target.closest('[data-a=reveal]')) { ui.revealed = s.turn; ctx.rerender(); return; }
      if (!myTurn) return;
      const qb = e.target.closest('[data-q]'); if (qb) { ui.q = Math.max(1, Math.min(totalDice(s), ui.q + +qb.dataset.q)); ctx.rerender(); return; }
      const fb = e.target.closest('[data-f]'); if (fb) { ui.f = +fb.dataset.f; if (!legal(s, ui.q, ui.f)) { let q = 1; while (q <= totalDice(s) && !legal(s, q, ui.f)) q++; if (q <= totalDice(s)) ui.q = q; } ctx.rerender(); return; }
      const a = e.target.closest('[data-a]'); if (!a) return;
      const n = a.dataset.a === 'bid' ? act(s, me, 'bid', { q: ui.q, f: ui.f }) : act(s, me, 'call');
      if (n) { if (ctx.local) ui.revealed = null; ctx.commit(n); }
    };
    el.querySelectorAll('[data-f]').forEach(c => c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); } });
  }
  return {
    id: 'liars', players: [2, 6], ownScores: true, draws: false,
    get title() { return tr("Liar's Dice", 'Lhář (Perudo)'); },
    get tag() { return tr('Dice · 2–6 players', 'Kostky · 2–6 hráčů'); },
    get blurb() { return tr('Everyone rolls in secret, then bids on how many of a face are on the whole table. Raise the bid or call "Liar!" — the loser gives up a die.', 'Všichni hodí tajně a pak sázejí, kolik kostek s určitým číslem je na celém stole. Přihoďte, nebo zvolejte „Lžeš!“ — kdo prohraje, přijde o kostku.'); },
    get options() { return [{ key: 'wild', label: tr('Ones', 'Jedničky'), choices: [['yes', tr('Wild (Perudo)', 'Žolíci (Perudo)')], ['no', tr('Normal', 'Obyčejné')]], def: 'yes' },
      { key: 'start', label: tr('Dice each', 'Kostek na hráče'), choices: [['3', '3'], ['5', '5']], def: '5' }]; },
    init, render, bot,
    status: (s, ctx) => ({ turnSeat: s.turn, text: s.bid ? tr(`Bid: ${s.bid.q} × ${s.bid.f} — ${ctx.name(s.turn)} to answer`, `Sázka: ${s.bid.q} × ${s.bid.f} — odpovídá ${ctx.name(s.turn)}`) : tr(`${ctx.name(s.turn)} opens`, `Začíná ${ctx.name(s.turn)}`) }),
    toAct: s => s.result ? [] : [s.turn],
    botDelay: () => 1100,
    get botNote() { return tr('Works out the odds: it counts its own matching dice, assumes each hidden die matches with a probability of 1 in 3 (1 in 6 for ones or without wilds), calls "Liar!" when a bid looks less than about 35–45% likely, and otherwise makes the safest raise — with a little randomness so it can bluff.', 'Počítá pravděpodobnost: sečte vlastní odpovídající kostky, u každé skryté kostky počítá se šancí 1 ku 3 (1 ku 6 u jedniček nebo bez žolíků), „Lžeš!“ volá, když sázka vychází pravděpodobná méně než zhruba na 35–45 %, jinak volí nejbezpečnější navýšení — s trochou náhody, aby uměl blafovat.'); },
    get rules() { return tr(`<p>Everyone starts with five dice (or three, for a quicker game) and rolls them secretly. Players take turns bidding on the number of dice showing a face <b>on the whole table</b>, e.g. "seven fives". Each bid must raise the last: more dice, or the same number of a higher face. Instead of raising you can call <b>"Liar!"</b>: all dice are revealed. If there are at least as many as bid, the caller loses a die; otherwise the bidder does. Everyone rolls again and the loser opens the next round. The last player with dice wins.</p>
      <p><b>Perudo option:</b> ones are wild and count as any face. A bid on ones needs only half the quantity (rounded up); going back from ones needs double plus one. The first bid of a round can't be on ones.</p>`,
      `<p>Každý začíná s pěti kostkami (nebo pro rychlejší hru se třemi) a hází jimi tajně. Hráči se střídají v sázkách na počet kostek s určitým číslem <b>na celém stole</b>, např. „sedm pětek“. Každá sázka musí tu předchozí přebít: víc kostek, nebo stejný počet s vyšším číslem. Místo přihození můžete zvolat <b>„Lžeš!“</b>: všechny kostky se odkryjí. Pokud je jich aspoň tolik, kolik zaznělo, přijde o kostku ten, kdo volal; jinak ten, kdo sázel. Všichni hodí znovu a poražený začíná další kolo. Vyhrává poslední hráč s kostkami.</p>
      <p><b>Varianta Perudo:</b> jedničky jsou žolíci a počítají se za jakékoli číslo. Sázka na jedničky stačí poloviční (zaokrouhleno nahoru); zpět z jedniček je potřeba dvojnásobek plus jedna. První sázka kola nesmí být na jedničky.</p>`); },
    _test: { init, act, bot, legal }
  };
})();

/* ===================== HIGH CARD ===================== */
GAMES.highcard = (() => {
  const V = c => FR.rank(c) === 1 ? 14 : FR.rank(c);
  const SUITRANK = [4, 3, 2, 1]; // bridge order for tie-breaks: ♠ > ♥ > ♦ > ♣ (FR suits: 0♠ 1♥ 2♦ 3♣)
  const strength = (s, c) => V(c) * 10 + (s.opts.ties === 'suits' ? SUITRANK[FR.suit(c)] : 0);
  function init(opts, n, prev) {
    const deck = FR.shuffle(FR.deck(1, false)), per = Math.floor(52 / n);
    const piles = [...Array(n)].map((_, p) => deck.slice(p * per, p * per + per));
    const draws = {}; for (let p = 0; p < n; p++) draws[p] = 0;
    return { opts: { best: opts.best || '1', ties: opts.ties || 'redraw' }, n, piles, draws, result: null,
      wins: prev && prev.wins && prev.wins.length === n ? prev.wins.slice() : Array(n).fill(0), match: prev ? (prev.match || 1) + 1 : 1 };
  }
  const cardOf = (s, p, i) => s.piles[p][i % s.piles[p].length];
  // everything follows from how many cards each player has turned, so simultaneous flips never clash
  function replay(s) {
    const n = s.n, need = (+s.opts.best + 1) / 2, ptr = Array(n).fill(0), score = Array(n).fill(0), rounds = [];
    const all = [...Array(n).keys()];
    let A = all, steps = [];
    for (let guard = 0; guard < 200; guard++) {
      const owe = A.filter(p => (s.draws[p] || 0) <= ptr[p]);
      if (owe.length) return { score, rounds, A, owe, steps, ptr, partial: A.filter(p => !owe.includes(p)).map(p => ({ p, c: cardOf(s, p, ptr[p]) })), done: false };
      const cards = A.map(p => ({ p, c: cardOf(s, p, ptr[p]) }));
      const best = Math.max(...cards.map(x => strength(s, x.c))), top = cards.filter(x => strength(s, x.c) === best).map(x => x.p);
      steps.push({ cards, top });
      A.forEach(p => ptr[p]++);
      if (top.length > 1) { A = top; continue; }
      score[top[0]]++; rounds.push({ steps, winner: top[0] }); steps = [];
      if (score[top[0]] >= need) return { score, rounds, A: [], owe: [], steps, ptr, partial: [], done: true, winner: top[0] };
      A = all;
    }
    return { score, rounds, A: [], owe: [], steps, ptr, partial: [], done: true, winner: null };
  }
  function resultFor(s, r) {
    const wins = s.wins.slice(); if (r.winner != null) wins[r.winner]++;
    const last = r.rounds[r.rounds.length - 1], st = last.steps[last.steps.length - 1], c = st.cards.find(x => x.p === r.winner).c;
    return { wins, result: { winners: r.winner != null ? [r.winner] : [], text: +s.opts.best === 1 ? bi(`with ${FR.name(c)}`, `s kartou ${FR.name(c)}`) : bi(`${r.score[r.winner]}–${Math.max(...r.score.filter((_, q) => q !== r.winner))} in rounds`, `${r.score[r.winner]}:${Math.max(...r.score.filter((_, q) => q !== r.winner))} na kola`) } };
  }
  function flip(s, p) {
    const r = replay(s);
    if (s.result || !r.owe.includes(p)) return null;
    const draws = { [p]: (s.draws[p] || 0) + 1 };
    const after = replay(Object.assign({}, s, { draws: Object.assign({}, s.draws, draws) }));
    const part = { draws };
    if (after.done) Object.assign(part, resultFor(s, after));
    return part;
  }
  function bot(s, p) { const part = flip(s, p); return part ? deepMergeLite(clone(s), part) : null; }
  const deepMergeLite = (a, b) => { for (const k in b) a[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object' ? deepMergeLite(a[k], b[k]) : b[k]; return a; };

  function render(el, s, ctx) {
    const ui = ctx.ui, r = replay(s), need = (+s.opts.best + 1) / 2;
    if (r.done && !s.result) { const part = resultFor(s, r); setTimeout(() => ctx.merge(part), 0); }
    const canFlip = p => !s.result && r.owe.includes(p) && ctx.canAct(p);
    // what to show in the middle: the contest in progress, or the last finished one
    const showing = r.partial.length || !r.steps.length && !r.rounds.length ? null : (r.steps.length ? r.steps[r.steps.length - 1] : r.rounds[r.rounds.length - 1].steps.slice(-1)[0]);
    const lastRound = r.rounds[r.rounds.length - 1];
    const cur = {}; r.partial.forEach(x => cur[x.p] = x.c);
    const fresh = ui.seen !== JSON.stringify(s.draws); ui.seen = JSON.stringify(s.draws);
    const col = p => {
      let face = '';
      if (cur[p] != null) face = FR.card(cur[p], fresh ? 'flipin' : '');
      else if (r.A.includes(p) && !s.result) face = `<div class="card empty"></div>`;
      else if (showing && showing.cards.some(x => x.p === p)) { const c = showing.cards.find(x => x.p === p).c; face = FR.card(c, `${showing.top.includes(p) ? 'win' : 'lose'} ${fresh ? 'flipin' : ''}`); }
      else face = `<div class="card empty"></div>`;
      const pips = need > 1 ? `<div class="hcpips">${[...Array(need)].map((_, k) => `<i class="${k < r.score[p] ? 'on' : ''}"></i>`).join('')}</div>` : '';
      return `<div class="hccol ${s.result && s.result.winners.includes(p) ? 'champ' : ''} ${r.A.includes(p) || s.result ? '' : 'idle'}">
        ${ctx.chip(p, '', canFlip(p))}${pips}
        <div class="hcstack">${FR.card(null, 'hcback')}<small>${Math.max(0, s.piles[p].length - (s.draws[p] || 0))}</small></div>
        <div class="hcface">${face}</div>
        ${canFlip(p) ? `<button class="btn sun big" data-flip="${p}">${tr('Flip', 'Otočit')}</button>` : `<div class="hcwait">${!s.result && r.owe.includes(p) ? `<small class="muted">${tr('waiting', 'čeká se')}<span class="dots"></span></small>` : ''}</div>`}
      </div>`;
    };
    let msg = '';
    if (s.result) msg = '';
    else if (r.steps.length && r.steps[r.steps.length - 1].top.length > 1) msg = tr(`Tie between ${r.steps[r.steps.length - 1].top.map(ctx.name).join(' and ')} — flip again!`, `Remíza mezi ${r.steps[r.steps.length - 1].top.map(ctx.name).join(' a ')} — otočte znovu!`);
    else if (!r.partial.length && lastRound) msg = tr(`${ctx.name(lastRound.winner)} takes round ${r.rounds.length}.`, `${r.rounds.length}. kolo bere ${ctx.name(lastRound.winner)}.`);
    else if (!r.rounds.length && !r.steps.length && !r.partial.length) msg = tr('Everyone flips their top card. Highest card wins.', 'Každý otočí svou horní kartu. Vyhrává nejvyšší karta.');
    const hist = r.rounds.length && need > 1 ? `<ol class="hchist">${r.rounds.map(rd => `<li>${rd.steps.map(st => st.cards.map(x => `${esc(ctx.name(x.p))} ${FR.name(x.c)}`).join(' · ')).join(' → ')} — <b>${esc(ctx.name(rd.winner))}</b></li>`).join('')}</ol>` : '';
    el.innerHTML = `<div class="felt hcfelt">
      <p class="hctitle">${+s.opts.best === 1 ? tr('One flip decides', 'Rozhodne jedno otočení') : tr(`Best of ${s.opts.best} — first to ${need}`, `Na ${need} vítězná kola z ${s.opts.best}`)}${s.opts.ties === 'suits' ? ` · ${tr('suits break ties ♠ > ♥ > ♦ > ♣', 'shodu rozhodují barvy ♠ > ♥ > ♦ > ♣')}` : ''}</p>
      <div class="hcrow">${[...Array(s.n).keys()].map(col).join('')}</div>
      <p class="hcmsg">${esc(msg)}</p>
      ${hist}
      ${s.wins.some(x => x) ? `<p class="muted small hcinfo">${tr('Matches won', 'Vyhrané zápasy')}: ${[...Array(s.n).keys()].map(p => `${esc(ctx.name(p))} ${s.wins[p]}`).join(' · ')}</p>` : ''}
    </div>`;
    el.querySelector('.felt').onclick = e => {
      const b = e.target.closest('[data-flip]'); if (!b) return;
      const part = flip(s, +b.dataset.flip); if (part) ctx.merge(part);
    };
  }
  return {
    id: 'highcard', players: [2, 6], ownScores: true, draws: false,
    get title() { return tr('High Card', 'Vyšší karta'); },
    get tag() { return tr('Cards · 2–6 players · settle it', 'Karty · 2–6 hráčů · rozhodněte spor'); },
    get blurb() { return tr('Need to decide who pays or who goes first? Each player gets half the deck, flips the top card — highest wins. Best of 1, 3 or 5.', 'Kdo platí, kdo jde první? Každý dostane půlku balíčku a otočí horní kartu — vyšší vyhrává. Na jedno, nebo na 3 či 5 kol.'); },
    get options() { return [{ key: 'best', label: tr('Match', 'Zápas'), choices: [['1', tr('One flip', 'Jedno otočení')], ['3', tr('Best of 3', 'Na 2 ze 3')], ['5', tr('Best of 5', 'Na 3 z 5')]], def: '1' },
      { key: 'ties', label: tr('Same rank', 'Stejná hodnota'), choices: [['redraw', tr('Flip again', 'Otáčí se znovu')], ['suits', tr('Suit decides', 'Rozhoduje barva')]], def: 'redraw' }]; },
    init, render, bot,
    status: (s, ctx) => { const r = replay(s); return { turnSeat: -1, text: +s.opts.best === 1 ? tr('High card wins', 'Vyšší karta vyhrává') : `${tr('Rounds', 'Kola')}: ` + [...Array(s.n).keys()].map(p => `${ctx.name(p)} ${r.score[p]}`).join(' · ') }; },
    toAct: s => s.result ? [] : replay(s).owe,
    botDelay: () => 800,
    get botNote() { return tr('There is nothing to decide — the computer just flips its card when it is its turn to.', 'Není co rozhodovat — počítač prostě otočí kartu, když je na řadě.'); },
    get rules() { return tr(`<p>The deck is shuffled and split evenly between the players (half each with two). Everyone flips their top card; the highest card wins — aces high, twos low. With <i>Flip again</i>, players who tie for the highest card flip another card until one is ahead; with <i>Suit decides</i>, ties go to the higher suit (♠ beats ♥ beats ♦ beats ♣).</p>
      <p>Play a single flip, or a match: best of 3 (first to 2 rounds) or best of 5 (first to 3). Online, everyone flips on their own phone; on one device, each player taps their own Flip button.</p>`,
      `<p>Balíček se zamíchá a rozdělí rovným dílem mezi hráče (ve dvou každý půlku). Každý otočí svou horní kartu a vyhrává nejvyšší — eso je nejvyšší, dvojka nejnižší. S volbou <i>Otáčí se znovu</i> hráči se shodnou nejvyšší kartou otáčejí další, dokud jeden nevede; s volbou <i>Rozhoduje barva</i> vyhrává vyšší barva (♠ nad ♥ nad ♦ nad ♣).</p>
      <p>Hrajte jedno otočení, nebo zápas: na 2 vítězná kola ze 3, nebo na 3 z 5. Online každý otáčí na svém telefonu; na jednom zařízení má každý hráč své tlačítko Otočit.</p>`); },
    _test: { init, replay, flip, bot }
  };
})();

/* ===================== BACKGAMMON ===================== */
GAMES.backgammon = (() => {
  // pts[i] > 0: player 0's checkers (moves 23 → 0, home 0–5); < 0: player 1's (moves 0 → 23, home 18–23)
  const START = () => { const p = Array(24).fill(0); p[23] = 2; p[12] = 5; p[7] = 3; p[5] = 5; p[0] = -2; p[11] = -5; p[16] = -3; p[18] = -5; return p; };
  const sgn = p => p === 0 ? 1 : -1;
  const mine = (b, p, i) => b.pts[i] * sgn(p);
  const pip = (b, p) => { let t = b.bar[p] * 25; for (let i = 0; i < 24; i++) { const c = mine(b, p, i); if (c > 0) t += c * (p === 0 ? i + 1 : 24 - i); } return t; };
  const allHome = (b, p) => !b.bar[p] && b.pts.every((v, i) => !(v * sgn(p) > 0) || (p === 0 ? i <= 5 : i >= 18));
  const keyOf = b => b.pts.join(',') + '|' + b.bar.join(',') + '|' + b.off.join(',');
  const cloneB = b => ({ pts: b.pts.slice(), bar: b.bar.slice(), off: b.off.slice() });
  // one checker, one die: returns the destination ('off' or index) or null
  function target(b, p, from, d) {
    if (b.bar[p] && from !== 'bar') return null;
    if (from === 'bar') { if (!b.bar[p]) return null; const t = p === 0 ? 24 - d : d - 1; return mine(b, p, t) >= -1 ? t : null; }
    if (mine(b, p, from) <= 0) return null;
    const t = from + (p === 0 ? -d : d);
    if (t >= 0 && t <= 23) return mine(b, p, t) >= -1 ? t : null;
    if (!allHome(b, p)) return null;
    const exact = p === 0 ? from + 1 === d : 24 - from === d;
    if (exact) return 'off';
    // a higher die may bear off the furthest checker only
    const further = p === 0 ? b.pts.slice(from + 1, 6).some(v => v > 0) : b.pts.slice(18, from).some(v => v < 0);
    return further ? null : 'off';
  }
  function apply(b, p, from, d) {
    const n = cloneB(b), t = target(b, p, from, d);
    if (from === 'bar') n.bar[p]--; else n.pts[from] -= sgn(p);
    if (t === 'off') n.off[p]++;
    else { if (mine(n, p, t) === -1) { n.pts[t] = 0; n.bar[1 - p]++; } n.pts[t] += sgn(p); }
    return { b: n, t, hit: t !== 'off' && mine(b, p, t) === -1 };
  }
  function steps(b, p, dice) {
    const out = [], seen = new Set();
    for (const d of new Set(dice)) {
      const srcs = b.bar[p] ? ['bar'] : [...Array(24).keys()].filter(i => mine(b, p, i) > 0);
      for (const f of srcs) { const t = target(b, p, f, d); if (t != null && !seen.has(f + ':' + d)) { seen.add(f + ':' + d); out.push({ from: f, to: t, d }); } }
    }
    return out;
  }
  const without = (dice, d) => { const a = dice.slice(); a.splice(a.indexOf(d), 1); return a; };
  function maxDepth(b, p, dice, memo = new Map()) {
    if (!dice.length) return 0;
    const k = keyOf(b) + '#' + dice.join('');
    if (memo.has(k)) return memo.get(k);
    let best = 0;
    for (const st of steps(b, p, dice)) { best = Math.max(best, 1 + maxDepth(apply(b, p, st.from, st.d).b, p, without(dice, st.d), memo)); if (best === dice.length) break; }
    memo.set(k, best); return best;
  }
  // first steps that are part of a legal full move (use as many dice as possible; the larger one if only one fits)
  function legalSteps(b, p, dice) {
    const memo = new Map(), M = maxDepth(b, p, dice, memo);
    if (!M) return [];
    let c = steps(b, p, dice).filter(st => 1 + maxDepth(apply(b, p, st.from, st.d).b, p, without(dice, st.d), memo) === M);
    if (M === 1 && dice.length === 2 && dice[0] !== dice[1]) { const hi = Math.max(...dice); if (c.some(st => st.d === hi)) c = c.filter(st => st.d === hi); }
    return c;
  }
  const rollDie = () => DICE.roll();
  function newGame(s) {
    s.board = { pts: START(), bar: [0, 0], off: [0, 0] };
    s.cube = 1; s.cubeOwner = -1; s.gameWin = null; s.last = null;
    let a, b; do { a = rollDie(); b = rollDie(); } while (a === b);
    s.turn = a > b ? 0 : 1; s.rolled = [a, b]; s.dice = [a, b]; s.opening = [a, b];
    s.phase = 'move'; s.startB = cloneB(s.board); s.moves = [];
    return s;
  }
  function init(opts, n, prev) {
    const s = { opts: { match: opts.match || '1', cube: opts.cube || 'yes' }, n: 2, score: [0, 0], game: 1, result: null,
      wins: prev && prev.wins ? prev.wins.slice() : [0, 0] };
    return newGame(s);
  }
  function gameOver(s, w, mult, kind) {
    const pts = s.cube * mult;
    s.score[w] += pts;
    s.gameWin = { p: w, pts, kind };
    s.phase = 'over';
    if (s.score[w] >= +s.opts.match) { s.wins[w]++; s.result = { winners: [w], text: +s.opts.match === 1 ? bi(kind === 3 ? 'backgammon!' : kind === 2 ? 'gammon!' : 'all checkers off', kind === 3 ? 'backgammon!' : kind === 2 ? 'gammon!' : 'všechny kameny venku') : bi(`${s.score[0]}–${s.score[1]} in the match`, `${s.score[0]}:${s.score[1]} v zápase`) }; }
  }
  function act(s0, p, a, arg) {
    if (s0.result) return null;
    const s = clone(s0);
    if (a === 'next') { if (s.phase !== 'over') return null; s.game++; return newGame(s); }
    if (s.turn !== p) return null;
    if (a === 'roll') {
      if (s.phase !== 'roll') return null;
      const d1 = rollDie(), d2 = rollDie();
      s.rolled = [d1, d2]; s.dice = d1 === d2 ? [d1, d1, d1, d1] : [d1, d2];
      s.phase = 'move'; s.startB = cloneB(s.board); s.moves = []; s.last = null; return s;
    }
    if (a === 'double') {
      if (s.phase !== 'roll' || s.opts.cube !== 'yes' || !(s.cubeOwner === -1 || s.cubeOwner === p) || s.cube >= 64) return null;
      s.phase = 'double'; s.turn = 1 - p; s.doubler = p; return s;
    }
    if (a === 'take') { if (s.phase !== 'double') return null; s.cube *= 2; s.cubeOwner = p; s.turn = s.doubler; s.phase = 'roll'; s.last = { k: 'take', p }; return s; }
    if (a === 'drop') { if (s.phase !== 'double') return null; s.turn = s.doubler; gameOver(s, s.doubler, 1, 0); s.gameWin.dropped = true; return s; }
    if (a === 'step') {
      if (s.phase !== 'move') return null;
      const st = legalSteps(s.board, p, s.dice).find(x => x.from === arg.from && x.d === arg.d);
      if (!st) return null;
      const r = apply(s.board, p, st.from, st.d);
      s.board = r.b; s.dice = without(s.dice, st.d); s.moves.push({ from: st.from, to: r.t, d: st.d, hit: r.hit });
      return s;
    }
    if (a === 'undo') { if (s.phase !== 'move') return null; s.board = cloneB(s.startB); s.dice = s.rolled[0] === s.rolled[1] ? [s.rolled[0], s.rolled[0], s.rolled[0], s.rolled[0]] : s.rolled.slice(); s.moves = []; return s; }
    if (a === 'confirm') {
      if (s.phase !== 'move' || legalSteps(s.board, p, s.dice).length) return null;
      s.last = { k: 'moved', p, moves: s.moves, rolled: s.rolled }; s.opening = null;
      if (s.board.off[p] === 15) {
        const o = 1 - p, b = s.board;
        let mult = 1;
        if (!b.off[o]) { mult = 2; const inHome = b.pts.some((v, i) => v * sgn(o) > 0 && (p === 0 ? i <= 5 : i >= 18)); if (b.bar[o] || inHome) mult = 3; }
        gameOver(s, p, mult, mult); return s;
      }
      s.turn = 1 - p; s.phase = 'roll'; s.dice = []; s.moves = [];
      return s;
    }
    return null;
  }

  /* ---------- bot ---------- */
  function evalPos(b, p) {
    const o = 1 - p, dir = p === 0 ? -1 : 1;
    let v = (pip(b, o) - pip(b, p)) + b.bar[o] * 8 - b.bar[p] * 8 + b.off[p] * 2;
    // contact: does any of my checkers still need to pass an opposing one?
    const myBack = p === 0 ? Math.max(-1, ...b.pts.map((x, i) => x > 0 ? i : -1)) : Math.min(24, ...b.pts.map((x, i) => x < 0 ? i : 24));
    const oppBack = o === 0 ? Math.max(-1, ...b.pts.map((x, i) => x > 0 ? i : -1)) : Math.min(24, ...b.pts.map((x, i) => x < 0 ? i : 24));
    const contact = b.bar[0] || b.bar[1] || (p === 0 ? myBack > oppBack : myBack < oppBack);
    if (!contact) return v + b.off[p] * 4;
    for (let i = 0; i < 24; i++) {
      const c = mine(b, p, i);
      if (c >= 2) { v += 3; const home = p === 0 ? i <= 5 : i >= 18; if (home) v += 3; if (mine(b, p, i + (p === 0 ? 1 : -1)) >= 2) v += 2; const anchor = p === 0 ? i >= 18 : i <= 5; if (anchor) v += 2; }
      if (c === 1) {
        // count direct shots from opposing checkers behind this blot (and the bar)
        let shots = 0;
        for (let k = 1; k <= 12; k++) { const j = i - dir * k; if (j < 0 || j > 23) continue; if (mine(b, o, j) > 0) shots += k <= 6 ? 3 : 1; }
        if (b.bar[o]) shots += 3;
        if (shots) { const progress = p === 0 ? 24 - i : i + 1; v -= (4 + shots * 0.8) * (0.5 + progress / 24); }
      }
    }
    return v;
  }
  function bestSequence(b, p, dice) {
    const M = maxDepth(b, p, dice); let best = null, bv = -1e9;
    const seen = new Set();
    (function rec(bb, ds, seq) {
      if (seq.length === M) { const k = keyOf(bb); if (seen.has(k)) return; seen.add(k); const v = evalPos(bb, p) + Math.random() * 0.3; if (v > bv) { bv = v; best = seq.slice(); } return; }
      for (const st of legalSteps(bb, p, ds)) { seq.push(st); rec(apply(bb, p, st.from, st.d).b, without(ds, st.d), seq); seq.pop(); }
    })(b, dice, []);
    return best || [];
  }
  function bot(s, p) {
    if (s.result) return null;
    if (s.phase === 'over') return null;
    if (s.turn !== p) return null;
    if (s.phase === 'double') {
      const me = pip(s.board, p), them = pip(s.board, 1 - p);
      return act(s, p, me - them > Math.max(12, them * 0.2) ? 'drop' : 'take');
    }
    if (s.phase === 'roll') {
      const me = pip(s.board, p), them = pip(s.board, 1 - p);
      if (s.opts.cube === 'yes' && (s.cubeOwner === -1 || s.cubeOwner === p) && s.score[p] + s.cube < +s.opts.match && them - me >= Math.max(10, me * 0.09)) { const n = act(s, p, 'double'); if (n) return n; }
      return act(s, p, 'roll');
    }
    let cur = s;
    for (const st of bestSequence(s.board, p, s.dice)) cur = act(cur, p, 'step', { from: st.from, d: st.d }) || cur;
    return act(cur, p, 'confirm');
  }

  /* ---------- rendering ---------- */
  const COLS = ['#c99a3c', '#e8432a'];
  function render(el, s, ctx) {
    const ui = ctx.ui;
    const me = ctx.local ? (s.phase === 'over' ? 0 : s.turn) : ctx.seat;
    const view = ctx.local ? 0 : (me === 1 ? 1 : 0); // keep one orientation on a shared device
    const myTurn = !s.result && me != null && s.turn === me && ctx.canAct(me) && s.phase !== 'over';
    const legal = myTurn && s.phase === 'move' ? legalSteps(s.board, me, s.dice) : [];
    if (ui.mv !== JSON.stringify(s.moves) + s.phase + s.turn) { ui.mv = JSON.stringify(s.moves) + s.phase + s.turn; ui.src = null; }
    if (legal.length && s.board.bar[me]) ui.src = 'bar';
    const srcSet = new Set(legal.map(x => String(x.from)));
    const dests = ui.src != null ? legal.filter(x => String(x.from) === String(ui.src)) : [];
    const destSet = new Map(); dests.forEach(x => { const k = String(x.to); if (!destSet.has(k) || x.d < destSet.get(k).d) destSet.set(k, x); });
    const lastTo = new Set((s.moves.length ? s.moves : s.last && s.last.moves || []).map(m => String(m.to)));
    const lastFrom = new Set((s.moves.length ? s.moves : s.last && s.last.moves || []).map(m => String(m.from)));
    const idx = d => view === 1 ? 23 - d : d;
    const checker = (p, extra = '') => `<span class="bgc ${extra}" style="--c:${COLS[p]}"></span>`;
    const point = (d, top) => {
      const i = idx(d), v = s.board.pts[i], p = v > 0 ? 0 : 1, n = Math.abs(v);
      const shown = Math.min(n, 5);
      const cls = [top ? 'top' : 'bot', d % 2 ? 'odd' : 'even', srcSet.has(String(i)) && myTurn ? 'src' : '', String(ui.src) === String(i) ? 'sel' : '', destSet.has(String(i)) ? 'dest' : '', lastTo.has(String(i)) ? 'lastto' : '', lastFrom.has(String(i)) ? 'lastfrom' : ''].join(' ');
      return `<div class="bgpt ${cls}" data-pt="${i}"><i class="tri"></i><div class="stk">${[...Array(shown)].map((_, k) => checker(p, k === shown - 1 && n > 5 ? 'num' : '')).join('')}${n > 5 ? `<b class="cnt">${n}</b>` : ''}</div><small class="pn">${view === 1 ? 24 - i : i + 1}</small></div>`;
    };
    // top row: 12..17 | bar | 18..23 ; bottom row: 11..6 | bar | 5..0 (seen from the viewer's side)
    const topL = [12, 13, 14, 15, 16, 17], topR = [18, 19, 20, 21, 22, 23], botL = [11, 10, 9, 8, 7, 6], botR = [5, 4, 3, 2, 1, 0];
    const opp = 1 - view;
    const bar = `<div class="bgbar" data-pt="bar">${[...Array(s.board.bar[opp])].map(() => checker(opp)).join('')}<div class="bgmid">${diceHTML()}</div>${[...Array(s.board.bar[view])].map(() => checker(view, myTurn && ui.src === 'bar' ? 'selc' : '')).join('')}</div>`;
    function diceHTML() {
      if (s.phase === 'move' || (s.phase !== 'roll' && s.rolled && s.last && s.last.k === 'moved')) {
        const left = s.dice.slice();
        return `<div class="bgdice">${(s.phase === 'move' ? (s.rolled[0] === s.rolled[1] ? [s.rolled[0], s.rolled[0], s.rolled[0], s.rolled[0]] : s.rolled) : s.last.rolled).map(d => { const i = left.indexOf(d); const used = s.phase !== 'move' || i < 0; if (!used) left.splice(i, 1); return DICE.html(d, `sm ${used ? 'used' : ''}`); }).join('')}</div>`;
      }
      return '';
    }
    const tray = p => `<div class="bgtray ${destSet.has('off') && p === me ? 'dest' : ''}" ${p === me ? 'data-pt="off"' : ''}><small>${tr('off', 'venku')}</small><div class="offstk">${[...Array(s.board.off[p])].map(() => `<i style="--c:${COLS[p]}"></i>`).join('')}</div><b>${s.board.off[p]}</b></div>`;
    const cube = s.opts.cube === 'yes' ? `<div class="bgcube ${s.cubeOwner === -1 ? 'mid' : s.cubeOwner === view ? 'mine' : 'theirs'}">${s.cube === 1 ? 64 : s.cube}</div>` : '';
    const board = `<div class="bgboard">
      <div class="bgside">${s.cubeOwner === opp ? cube : ''}${s.cubeOwner === -1 ? cube : ''}${s.cubeOwner === view ? cube : ''}</div>
      <div class="bghalf">${topL.map(d => point(d, true)).join('')}</div>${bar}<div class="bghalf">${topR.map(d => point(d, true)).join('')}</div>
      <div class="bgtrays">${tray(opp)}${tray(view)}</div>
      <div class="bghalf">${botL.map(d => point(d, false)).join('')}</div><div class="bghalf">${botR.map(d => point(d, false)).join('')}</div>
    </div>`;
    let ctl = '', msg = '';
    if (s.phase === 'over' && !s.result) {
      const g = s.gameWin;
      msg = tr(`${ctx.name(g.p)} wins the game${g.dropped ? ' (double declined)' : g.kind === 3 ? ' with a backgammon' : g.kind === 2 ? ' with a gammon' : ''} — ${g.pts} ${g.pts === 1 ? 'point' : 'points'}.`, `Hru vyhrává ${ctx.name(g.p)}${g.dropped ? ' (zdvojení odmítnuto)' : g.kind === 3 ? ' backgammonem' : g.kind === 2 ? ' gammonem' : ''} — ${pts(g.pts)}.`);
      ctl = `<button class="btn sun" data-a="next">${tr('Next game', 'Další hra')}</button>`;
    } else if (!s.result && myTurn) {
      if (s.phase === 'roll') ctl = `<button class="btn sun big" data-a="roll">${tr('Roll', 'Hodit')}</button>${s.opts.cube === 'yes' && (s.cubeOwner === -1 || s.cubeOwner === me) && s.cube < 64 ? `<button class="btn ghost" data-a="double">${tr('Double to', 'Zdvojit na')} ${s.cube * 2}</button>` : ''}`;
      else if (s.phase === 'double') { ctl = `<button class="btn sun" data-a="take">${tr('Take', 'Přijmout')} (${s.cube * 2})</button><button class="btn hot" data-a="drop">${tr('Give up', 'Vzdát hru')} (−${s.cube})</button>`; msg = tr(`${ctx.name(s.doubler)} doubles the stakes to ${s.cube * 2}.`, `${ctx.name(s.doubler)} zdvojuje sázku na ${s.cube * 2}.`); }
      else {
        ctl = `<button class="btn ghost" data-a="undo" ${s.moves.length ? '' : 'disabled'}>↶ ${tr('Undo', 'Zpět')}</button><button class="btn sun" data-a="confirm" ${legal.length ? 'disabled' : ''}>${tr('Done', 'Hotovo')}</button>`;
        msg = s.opening && !s.moves.length ? tr(`Opening roll ${s.opening[0]}–${s.opening[1]}: you start.`, `Úvodní hod ${s.opening[0]}–${s.opening[1]}: začínáte vy.`)
          : !legal.length && !s.moves.length ? tr('No legal move — tap Done.', 'Nelze táhnout — klepněte na Hotovo.')
          : legal.length ? tr('Tap a checker, then where it should go.', 'Klepněte na kámen a pak na cíl.') : tr('All dice used — tap Done (or Undo).', 'Kostky jsou využité — klepněte na Hotovo (nebo Zpět).');
      }
    } else if (!s.result) msg = s.phase === 'double' ? tr(`Waiting for ${ctx.name(s.turn)} to take or give up…`, `Čeká se, zda ${ctx.name(s.turn)} zdvojení přijme…`) : `${tr('Waiting for', 'Na tahu je')} ${esc(ctx.name(s.turn))}…`;
    el.innerHTML = `<div class="bgwrap">
      <div class="bgtop">${[0, 1].map(p => `<div class="bgpl ${p === s.turn && !s.result ? 'now' : ''}">${ctx.chip(p, '', p === s.turn && !s.result)}<span class="bgdot" style="--c:${COLS[p]}"></span><small>${tr('pips', 'pipů')}: ${pip(s.board, p)}</small>${+s.opts.match > 1 ? `<b>${s.score[p]}/${s.opts.match}</b>` : ''}</div>`).join('')}</div>
      ${board}
      <div class="bgctl"><p>${esc(msg)}</p><div class="row">${ctl}</div></div></div>`;
    el.querySelector('.bgwrap').onclick = e => {
      const a = e.target.closest('[data-a]');
      if (a) { const n = act(s, a.dataset.a === 'next' ? s.turn : me, a.dataset.a); if (n) ctx.commit(n); return; }
      if (!myTurn || s.phase !== 'move') return;
      const t = e.target.closest('[data-pt]'); if (!t) return;
      const k = t.dataset.pt;
      if (ui.src != null && destSet.has(k)) { const st = destSet.get(k); const n = act(s, me, 'step', { from: st.from, d: st.d }); if (n) ctx.commit(n); return; }
      if (srcSet.has(k)) { ui.src = k === 'bar' ? 'bar' : +k; ctx.rerender(); return; }
      ui.src = null; ctx.rerender();
    };
  }
  return {
    id: 'backgammon', players: [2, 2], ownScores: true, draws: false,
    get title() { return 'Backgammon'; },
    get tag() { return tr('Board · 2 players', 'Desková · 2 hráči'); },
    get blurb() { return tr('The ancient race game: run your fifteen checkers home, hit blots, build primes — with the doubling cube and matches to 3, 5 or 7.', 'Prastará závodní hra: dostaňte patnáct kamenů domů, vyhazujte osamělé kameny, stavějte bloky — se zdvojovací kostkou a zápasy na 3, 5 nebo 7.'); },
    get options() { return [{ key: 'match', label: tr('Match', 'Zápas'), choices: [['1', tr('Single game', 'Jedna hra')], ['3', tr('To 3 points', 'Do 3 bodů')], ['5', tr('To 5 points', 'Do 5 bodů')], ['7', tr('To 7 points', 'Do 7 bodů')]], def: '1' },
      { key: 'cube', label: tr('Doubling cube', 'Zdvojovací kostka'), choices: [['yes', tr('On', 'Ano')], ['no', tr('Off', 'Ne')]], def: 'yes' }]; },
    init, render, bot,
    botDelay: s => s.phase === 'move' ? 1100 : 800,
    status: (s, ctx) => ({ turnSeat: s.phase === 'over' ? -1 : s.turn, text: s.phase === 'over' ? tr('Game over', 'Konec hry') : s.phase === 'double' ? tr('Double offered', 'Nabídnuto zdvojení') : `${tr('Pips', 'Pipy')}: ${ctx.name(0)} ${pip(s.board, 0)} · ${ctx.name(1)} ${pip(s.board, 1)}` }),
    toAct: s => s.result || s.phase === 'over' ? [] : [s.turn],
    get botNote() { return tr('Looks at every legal way to play its roll and picks the position it likes best: ahead in the race, opponent on the bar, points made (especially at home and in a row), and as few blots within reach of enemy checkers as possible. It doubles when it is clearly ahead in the race and gives up when it is far behind.', 'Projde všechny možné způsoby, jak zahrát hod, a vybere pozici, která se mu nejvíc líbí: náskok v závodě, soupeř na baru, obsazené body (hlavně doma a v řadě) a co nejméně osamělých kamenů na dosah soupeře. Zdvojuje, když v závodě jasně vede, a vzdává, když výrazně ztrácí.'); },
    get rules() { return tr(`<p>Each player has 15 checkers and moves them in opposite directions round the 24 points towards their home board (bottom right on your screen). Roll two dice and move one checker by each number, or one checker by both; doubles are played four times. You may land on empty points, your own points, or a point with a single opposing checker (a <b>blot</b>) — that hits it onto the <b>bar</b>, and it must re-enter in your home board before its owner can move anything else. Points with two or more opposing checkers are blocked.</p>
      <p>You must use both dice if you can (or the larger one if only one fits). Once all your checkers are home you <b>bear off</b>. First to bear off all 15 wins 1 point; 2 for a <b>gammon</b> (the loser hasn't borne off any) and 3 for a <b>backgammon</b> (the loser still has a checker on the bar or in the winner's home). With the <b>doubling cube</b>, before rolling you may offer to double the stakes; the opponent either takes (and owns the cube) or gives up the game at the current value.</p>`,
      `<p>Každý hráč má 15 kamenů a pohybuje jimi opačným směrem po 24 polích do svého domova (na vaší obrazovce vpravo dole). Hodíte dvěma kostkami a o každé číslo posunete jeden kámen, nebo jeden kámen o obě; při dublu se hraje čtyřikrát. Smíte vstoupit na prázdné pole, na vlastní kameny nebo na pole s jediným soupeřovým kamenem (<b>blot</b>) — ten vyhodíte na <b>bar</b> a jeho majitel ho musí znovu nasadit ve vašem domově, než smí táhnout čímkoli jiným. Pole se dvěma a více soupeřovými kameny jsou zablokovaná.</p>
      <p>Pokud to jde, musíte využít obě kostky (nebo tu vyšší, když se vejde jen jedna). Až máte všechny kameny doma, <b>vyvádíte</b> je ven. Kdo vyvede všech 15 jako první, získá 1 bod; 2 za <b>gammon</b> (poražený nevyvedl žádný kámen) a 3 za <b>backgammon</b> (poražený má ještě kámen na baru nebo v domově vítěze). Se <b>zdvojovací kostkou</b> můžete před hodem nabídnout zdvojení sázky; soupeř buď přijme (a kostka je jeho), nebo hru vzdá za současnou hodnotu.</p>`); },
    _test: { init, act, bot, legalSteps, pip, START }
  };
})();

/* ===================== PLÁTÝNKO (Gotes, Boží požehnání) ===================== */
GAMES.platynko = (() => {
  // payout groups: how many cards the bank turns in each step and what a hit returns (stake included)
  const VARIANTS = { classic: { groups: [2, 2, 2, 1], mult: [2, 3, 4, 11] }, modern: { groups: [3, 2, 2, 1], mult: [2, 3, 4, 10] } };
  const BUYIN = 100, CHIPS = [1, 5, 10, 25];
  const vr = s => VARIANTS[s.opts.variant] || VARIANTS.classic;
  const seats = s => [...Array(s.n).keys()];
  const stack = (s, p) => (s.buy[p] || 0) + (s.net[p] || 0);
  // bets travel as one string per seat ("round|card:amount,…") so concurrent writes never mix
  const parseBets = (s, p) => { const str = s.bets[p] || ''; const [r, body] = str.split('|'); if (+r !== s.round || !body) return {}; const o = {}; body.split(',').forEach(x => { const [c, a] = x.split(':').map(Number); if (a > 0) o[c] = a; }); return o; };
  const encBets = (s, o) => `${s.round}|${Object.entries(o).filter(([, a]) => a > 0).map(([c, a]) => `${c}:${a}`).join(',')}`;
  const total = o => Object.values(o).reduce((a, b) => a + b, 0);
  const isReady = (s, p) => s.ready[p] === s.round;
  function init(opts, n, prev) {
    const s = { opts: { variant: opts.variant || 'classic', bank: opts.bank || 'me' }, n, round: 1, phase: 'bet', bets: {}, ready: {}, drawn: [], step: 0, locked: null, result: null, last: null,
      banker: opts.bank === 'bot' ? 1 : 0, buy: {}, net: {}, hist: [] };
    if (prev && prev.buy) { s.buy = prev.buy; s.net = prev.net; s.banker = prev.banker; }
    seats(s).forEach(p => { if (s.buy[p] == null) s.buy[p] = p === s.banker ? 0 : BUYIN; if (s.net[p] == null) s.net[p] = 0; });
    return s;
  }
  // bank: close the betting, shuffle and fix the cards for this round
  function deal(s) {
    const locked = {};
    seats(s).filter(p => p !== s.banker).forEach(p => { const b = parseBets(s, p), room = stack(s, p); let used = 0; const o = {}; for (const [c, a] of Object.entries(b)) { const take = Math.min(a, room - used); if (take > 0) { o[c] = take; used += take; } } if (used) locked[p] = o; });
    const order = DK.shuffle([...Array(32).keys()]).slice(0, vr(s).groups.reduce((a, b) => a + b, 0));
    return { phase: 'draw', drawn: order, step: 0, locked };
  }
  function settle(s) {
    const g = vr(s), groupOf = {}; let k = 0;
    g.groups.forEach((cnt, gi) => { for (let j = 0; j < cnt; j++) groupOf[s.drawn[k++]] = gi; });
    const net = Object.assign({}, s.net), res = {};
    let bank = 0;
    for (const p in s.locked) {
      let d = 0;
      for (const [c, a] of Object.entries(s.locked[p])) d += groupOf[c] != null ? a * (g.mult[groupOf[c]] - 1) : -a;
      res[p] = d; net[p] = (net[p] || 0) + d; bank -= d;
    }
    net[s.banker] = (net[s.banker] || 0) + bank; res[s.banker] = bank;
    const hist = (s.hist || []).concat([{ r: s.round, res, drawn: s.drawn }]).slice(-12);
    return { phase: 'done', net, last: { res, banker: s.banker }, hist };
  }
  const nextRound = s => ({ phase: 'bet', round: s.round + 1, drawn: [], step: 0, locked: null });

  /* ---------- bot ---------- */
  function bot(s, p) {
    const apply = part => { const ns = clone(s); for (const k in part) ns[k] = part[k] && typeof part[k] === 'object' && !Array.isArray(part[k]) && ns[k] && typeof ns[k] === 'object' && k !== 'locked' ? Object.assign({}, ns[k], part[k]) : part[k]; return ns; };
    if (p === s.banker) {
      if (s.phase === 'bet' && seats(s).every(q => q === s.banker || isReady(s, q))) return apply(deal(s));
      if (s.phase === 'draw') { const steps = vr(s).groups.length; if (s.step < steps - 1) return apply({ step: s.step + 1 }); return apply(Object.assign({ step: steps }, settle(Object.assign({}, s, { step: steps })))); }
      return null;
    }
    if (s.phase !== 'bet' || isReady(s, p)) return null;
    // a punter's habits: a few small bets on favourite cards, more boldly when ahead
    const st = stack(s, p);
    let buy = s.buy[p];
    if (st < 1) buy += BUYIN;
    const room = st < 1 ? BUYIN : st, o = {}, n = 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) { const c = Math.floor(Math.random() * 32), a = Math.max(1, Math.min(room - total(o), [1, 2, 5, 5, 10][Math.floor(Math.random() * 5)])); if (a > 0 && total(o) + a <= room) o[c] = (o[c] || 0) + a; }
    return apply({ bets: { [p]: encBets(s, o) }, ready: { [p]: s.round }, buy: { [p]: buy } });
  }

  /* ---------- rendering ---------- */
  function render(el, s, ctx) {
    const ui = ctx.ui, g = vr(s);
    if (ui.chip == null) ui.chip = s.casino ? 100 : 5;
    // who am I on this screen? on a shared device the tabs pick the player
    const me = ctx.local ? (ui.who != null && ui.who < s.n ? ui.who : (ctx.seat != null ? ctx.seat : 0)) : ctx.seat;
    const amBank = me === s.banker;
    const live = me != null;
    const myBets = me != null ? parseBets(s, me) : {};
    const drawnShown = s.phase === 'bet' ? [] : s.drawn.slice(0, g.groups.slice(0, s.step).reduce((a, b) => a + b, 0));
    const groupOf = {}; { let k = 0; g.groups.forEach((cnt, gi) => { for (let j = 0; j < cnt; j++) { if (k < drawnShown.length) groupOf[drawnShown[k]] = gi; k++; } }); }
    const allBets = {}; seats(s).filter(p => p !== s.banker).forEach(p => { const b = s.phase === 'bet' ? parseBets(s, p) : (s.locked && s.locked[p]) || {}; for (const [c, a] of Object.entries(b)) (allBets[c] = allBets[c] || []).push([p, a]); });
    const canBet = live && !amBank && s.phase === 'bet' && !isReady(s, me) && ctx.canAct(me);
    const cloth = [0, 1, 2, 3].map(su => `<div class="plrow">${[...Array(8).keys()].map(r => { const c = su * 8 + r, b = allBets[c] || [], gi = groupOf[c];
      return `<div class="plcard ${gi != null ? 'hit' : ''} ${canBet ? 'can' : ''}" data-c="${c}" ${canBet ? 'role="button" tabindex="0"' : ''} aria-label="${esc(DK.name(c))}">${DK.cardHTML(c, 'sm')}
        ${gi != null ? `<span class="plx">${g.mult[gi]}×</span>` : ''}
        ${b.length ? `<span class="plchips">${b.map(([p, a]) => `<i style="--c:${['#c99a3c', '#e8432a', '#6d8f2a', '#0e9f6e', '#9b3fd1', '#0b8fb3'][p % 6]}">${a}</i>`).join('')}</span>` : ''}</div>`; }).join('')}</div>`).join('');
    // the bank's row of turned cards, grouped by payout
    let k = 0;
    const draws = g.groups.map((cnt, gi) => { const cards = []; for (let j = 0; j < cnt; j++) { const c = s.drawn[k++]; cards.push(gi < s.step && c != null ? DK.cardHTML(c, 'sm') : `<div class="card dk back sm"></div>`); }
      return `<div class="plgrp ${gi < s.step ? 'open' : ''}"><small>${gi + 1}. · ${g.mult[gi]}×</small><div>${cards.join('')}</div></div>`; }).join('');
    const people = seats(s).map(p => `<div class="plp ${p === s.banker ? 'bank' : ''}">${ctx.chip(p, p === s.banker ? tr('bank', 'bankéř') : isReady(s, p) && s.phase === 'bet' ? tr('ready', 'hotovo') : '', false)}
      <small>${p === s.banker ? '' : `${tr('chips', 'žetony')}: <b>${stack(s, p)}</b> · `}${tr('result', 'výsledek')}: <b class="${s.net[p] > 0 ? 'up' : s.net[p] < 0 ? 'dn' : ''}">${s.net[p] > 0 ? '+' : ''}${s.net[p] || 0}</b>${s.last && s.phase === 'done' && s.last.res[p] != null ? ` <span class="${s.last.res[p] > 0 ? 'up' : s.last.res[p] < 0 ? 'dn' : ''}">(${s.last.res[p] > 0 ? '+' : ''}${s.last.res[p]})</span>` : ''}</small></div>`).join('');
    let ctl = '';
    const others = seats(s).filter(p => p !== s.banker);
    if (live && ctx.canAct(me)) {
      if (amBank) {
        if (s.phase === 'bet') ctl = `<button class="btn sun big" data-a="deal">${tr('No more bets — shuffle and turn', 'Sázky uzavřeny — míchat a otáčet')}</button><small class="muted">${tr('Ready', 'Hotovo')}: ${others.filter(p => isReady(s, p)).length}/${others.length}</small>`;
        else if (s.phase === 'draw') ctl = `<button class="btn sun big" data-a="flip">${tr('Turn', 'Otočit')} ${g.groups[s.step]} ${g.groups[s.step] === 1 ? tr('card', 'kartu') : tr('cards', 'karty')} (${g.mult[s.step]}×)</button>`;
      } else if (s.phase === 'bet') {
        if (isReady(s, me)) ctl = `<small class="muted">${tr('Your bets are in. Waiting for the bank…', 'Vaše sázky platí. Čeká se na bankéře…')}</small><button class="btn sm ghost" data-a="unready">${tr('Change bets', 'Změnit sázky')}</button>`;
        else ctl = `<div class="row plchipsel"><span>${tr('Chip', 'Žeton')}:</span>${(s.casino ? [100, 500, 1000, 5000] : CHIPS).map(v => `<button class="bjchip pick ${ui.chip === v ? 'on' : ''}" data-chip="${v}">${s.casino && v >= 1000 ? v / 1000 + 'k' : v}</button>`).join('')}</div>
          <small>${tr('Tap a card to bet on it, tap again to add more. On the table', 'Klepnutím na kartu vsadíte, dalším klepnutím přidáte. Vsazeno')}: <b>${total(myBets)}</b> / ${stack(s, me)}</small>
          <div class="row"><button class="btn ghost sm" data-a="clear" ${total(myBets) ? '' : 'disabled'}>${tr('Clear', 'Smazat')}</button><button class="btn ghost sm" data-a="repeat" ${s.prevBets && s.prevBets[me] ? '' : 'disabled'}>${tr('Repeat last', 'Opakovat')}</button>${s.casino ? '' : `<button class="btn ghost sm" data-a="buyin">+${BUYIN} ${tr('buy-in', 'dokoupit')}</button>`}<button class="btn sun" data-a="ready" ${s.casino && !total(myBets) ? 'disabled' : ''}>${tr('Bets placed', 'Vsazeno')}</button></div>`;
      }
      if (s.phase === 'done') ctl = `<button class="btn sun" data-a="next">${tr('Next round', 'Další kolo')}</button>`;
      if (s.casino && s.phase !== 'draw' && stack(s, me) < 1) ctl = `<p><b>${tr('You are out of chips.', 'Došly vám žetony.')}</b> ${tr('Leave the table and sit down again with more coins.', 'Odejděte od stolu a přisedněte znovu s dalšími mincemi.')}</p>`;
      if (!s.casino && (s.phase === 'done' || (s.phase === 'bet' && !others.some(p => total(parseBets(s, p))))) && !amBank) ctl += `<button class="btn ghost sm" data-a="takebank">${tr('Take over the bank', 'Převzít bank')}</button>`;
    } else if (s.phase === 'bet') ctl = `<small class="muted">${tr('Bets are open', 'Sází se')}<span class="dots"></span></small>`;
    const tabs = ctx.local ? `<div class="seg sdwho">${seats(s).map(p => `<button class="${me === p ? 'on' : ''}" data-who="${p}">${esc(ctx.name(p))}${p === s.banker ? ' 🏦' : ''}</button>`).join('')}</div>` : '';
    el.innerHTML = `<div class="plwrap">
      <div class="plhead">${tabs}<small class="muted">${tr('Round', 'Kolo')} ${s.round} · ${s.opts.variant === 'modern' ? tr('8 cards: 3 at 2×, 2 at 3×, 2 at 4×, last at 10×', '8 karet: 3 za 2×, 2 za 3×, 2 za 4×, poslední za 10×') : tr('7 cards: pairs at 2×, 3×, 4×, the last card at 11×', '7 karet: dvojice za 2×, 3×, 4×, poslední karta za 11×')}</small></div>
      <div class="plpeople">${people}</div>
      <div class="pldraw">${draws}</div>
      <div class="plcloth">${cloth}</div>
      <div class="plctl">${ctl}</div>
      <p class="muted small">${s.casino ? tr('The casino holds the bank. Your chips are your coins: every win or loss changes them straight away.', 'Bank drží kasino. Vaše žetony jsou vaše mince: každá výhra či prohra je hned změní.') : tr('Chips are just for keeping score between friends — no real money is involved.', 'Žetony slouží jen k počítání mezi přáteli — nejde o skutečné peníze.')}</p></div>`;
    const W = el.querySelector('.plwrap');
    W.onclick = e => {
      const w = e.target.closest('[data-who]'); if (w) { ui.who = +w.dataset.who; ctx.rerender(); return; }
      const ch = e.target.closest('[data-chip]'); if (ch) { ui.chip = +ch.dataset.chip; ctx.rerender(); return; }
      const a = e.target.closest('[data-a]');
      if (a) {
        const k = a.dataset.a;
        if (k === 'deal') ctx.merge(Object.assign(deal(s), { prevBets: Object.fromEntries(others.map(p => [p, s.bets[p] ? s.bets[p].split('|')[1] || '' : ''])) }));
        if (k === 'flip') { const steps = g.groups.length; if (s.step < steps - 1) ctx.merge({ step: s.step + 1 }); else ctx.merge(Object.assign({ step: steps }, settle(Object.assign({}, s, { step: steps })))); }
        if (k === 'next') ctx.merge(nextRound(s));
        if (k === 'ready') ctx.merge({ ready: { [me]: s.round } });
        if (k === 'unready') ctx.merge({ ready: { [me]: 0 } });
        if (k === 'clear') ctx.merge({ bets: { [me]: encBets(s, {}) } });
        if (k === 'buyin') ctx.merge({ buy: { [me]: (s.buy[me] || 0) + BUYIN } });
        if (k === 'takebank') ctx.merge({ banker: me, buy: { [me]: s.buy[me] || 0 } });
        if (k === 'repeat') { const o = {}; (s.prevBets[me] || '').split(',').forEach(x => { const [c, v] = x.split(':').map(Number); if (v > 0) o[c] = v; }); if (total(o) <= stack(s, me)) ctx.merge({ bets: { [me]: encBets(s, o) } }); }
        return;
      }
      const c = e.target.closest('[data-c]');
      if (c && canBet) { const o = Object.assign({}, myBets), id = +c.dataset.c; if (total(o) + ui.chip > stack(s, me)) return; o[id] = (o[id] || 0) + ui.chip; ctx.merge({ bets: { [me]: encBets(s, o) } }); }
    };
    W.oncontextmenu = e => { const c = e.target.closest('[data-c]'); if (!c || !canBet) return; e.preventDefault(); const o = Object.assign({}, myBets), id = +c.dataset.c; if (!o[id]) return; o[id] = Math.max(0, o[id] - ui.chip); ctx.merge({ bets: { [me]: encBets(s, o) } }); };
  }
  return {
    id: 'platynko', players: [1, 1], ownScores: true, draws: false, czech: true, soloOnly: true, solo: true,
    // casino table: the player (seat 0) against a computer bank (seat 1); the player's chips are their coins
    casinoInit: (opts, buyin) => { const s = init({ variant: opts.variant, bank: 'bot' }, 2); s.buy = { 0: buyin, 1: 0 }; s.net = { 0: 0, 1: 0 }; s.casino = true; return s; },
    casinoNames: me => [me, tr('Casino', 'Kasino')],
    coinChips: s => stack(s, 0),
    get title() { return tr('Plátýnko (Gotes)', 'Plátýnko'); },
    get tag() { return tr('Casino · Mariáš cards', 'Kasino · mariášky'); },
    get blurb() { return tr('The old Czech pub game: bet on the cloth of 32 cards and the casino bank turns seven — the earlier pairs pay little, the last card pays big. Play for your coins.', 'Stará hospodská klasika: vsaďte na plátno s 32 kartami a bank kasina otočí sedm — první dvojice platí málo, poslední karta hodně. Hrajete o své mince.'); },
    get options() { return [{ key: 'variant', label: tr('Draw', 'Tažení'), choices: [['classic', tr('Classic — 7 cards', 'Klasické — 7 karet')], ['modern', tr('Modern — 8 cards', 'Moderní — 8 karet')]], def: 'classic' },
      { key: 'bank', label: tr('Bank vs computer', 'Bank proti počítači'), choices: [['me', tr('I hold the bank', 'Bank držím já')], ['bot', tr('Computer is the bank', 'Bank drží počítač')]], def: 'me' }]; },
    init, render, bot,
    botDelay: s => s.phase === 'draw' ? 1300 : 900,
    status: (s, ctx) => ({ turnSeat: -1, text: s.phase === 'bet' ? tr(`Round ${s.round} — place your bets`, `${s.round}. kolo — sázejte`) : s.phase === 'draw' ? tr('The bank is turning cards', 'Bankéř otáčí karty') : tr('Round over', 'Kolo skončilo') }),
    toAct: s => {
      if (s.phase === 'bet') { const w = seats(s).filter(p => p !== s.banker && !isReady(s, p)); return w.length ? w : [s.banker]; }
      if (s.phase === 'draw') return [s.banker];
      return [];
    },
    get botNote() { return tr('Computer punters put a few small bets on random cards each round and buy back in when they run out. A computer bank simply waits until everyone has pressed "Bets placed" and then turns the cards.', 'Počítačoví sázkaři dají každé kolo pár malých sázek na náhodné karty, a když jim dojdou žetony, dokoupí si. Počítačový bankéř počká, až všichni stisknou „Vsazeno“, a pak otáčí karty.'); },
    get rules() { return tr(`<p>Also known as Gotes or Boží požehnání (God's blessing), a betting game from Czech pubs and racecourses. A full Mariáš deck lies face up on a cloth (the <i>plátýnko</i>); the players bet chips on any cards they like. Then the bank shuffles a second deck and turns cards in steps; a bet on a card that comes up is paid according to the step it appears in, all other bets go to the bank.</p>
      <p><b>Classic:</b> three pairs and a last card — the first pair pays 2× the stake (stake back plus the same again), the second 3×, the third 4× and the seventh card 11×. <b>Modern</b> (as in today's online versions): 3 cards at 2×, 2 at 3×, 2 at 4× and the eighth card at 10×. Either way the bank has the edge in the long run.</p>
      <p>The casino holds the bank. The coins you bring to the table become your chips, and every win or loss changes your coins straight away. Leave whenever you like.</p>`,
      `<p>Hra známá též jako Gotes nebo Boží požehnání, sázková klasika z českých hospod a dostihů. Na plátně leží lícem nahoru celý mariášový balíček (odtud <i>plátýnko</i>) a hráči sází žetony na libovolné karty. Bankéř pak zamíchá druhý balíček a postupně otáčí karty; sázka na kartu, která padne, se vyplácí podle toho, v kolikátém otočení se objevila, ostatní sázky bere bank.</p>
      <p><b>Klasické:</b> tři dvojice a poslední karta — první dvojice platí 2× vklad (vklad zpět a jednou tolik), druhá 3×, třetí 4× a sedmá karta 11×. <b>Moderní</b> (jako v dnešních online verzích): 3 karty za 2×, 2 za 3×, 2 za 4× a osmá karta za 10×. V obou případech má bank z dlouhodobého hlediska výhodu.</p>
      <p>Bank drží kasino. Mince, které přinesete ke stolu, se stanou vašimi žetony a každá výhra či prohra hned změní vaše mince. Odejít můžete kdykoli.</p>`); },
    _test: { init, deal, settle, bot, stack, parseBets, encBets }
  };
})();

/* ===================== shared bits for the casino tables (Baccarat, Sic Bo) ===================== */
const CB = (() => {
  const DEN = [[100000, 'k'], [20000, 'p'], [5000, 'b'], [1000, 'g'], [500, 'r'], [100, 'w']];
  const lbl = v => v >= 1000 ? (v / 1000) + 'k' : String(v);
  const fmt = x => (Math.round(x * 2) / 2).toLocaleString(LANG === 'cs' ? 'cs-CZ' : 'en-GB', { maximumFractionDigits: 1 });
  const chipCls = a => (DEN.find(d => d[0] <= a) || DEN[DEN.length - 1])[1];
  const chip = (a, extra = '') => `<span class="chp c-${chipCls(a)} ${extra}"><span>${lbl(a)}</span></span>`;
  const sum = b => b ? Object.values(b).reduce((a, x) => a + x, 0) : 0;
  // a placed bet on a field: one chip showing the amount
  const onField = (b, k, cls = '') => b && b[k] ? `<span class="cbchip">${chip(b[k], cls)}</span>` : '';
  function begin(s, ui, myTurn) {
    if (!myTurn) return;
    const key = s.round;
    if (ui.cbFor !== key) { ui.cbFor = key; ui.pend = {}; ui.undo = []; }
    if (ui.den == null) ui.den = 100;
    const maxB = Math.floor(s.bank[0]);
    if (ui.den > maxB) ui.den = DEN.map(d => d[0]).find(v => v <= maxB) || 100;
  }
  function controls(s, ui, goLabel) {
    const maxB = Math.floor(s.bank[0]), pendSum = sum(ui.pend), canRe = s.last && sum(s.last) <= maxB;
    return `<p class="small muted" style="margin:0">${tr('Pick a chip, then click the table to place it', 'Vyberte žeton a klikněte na pole stolu')}</p>
      <div class="bjrack">${DEN.filter(d => d[0] <= maxB).reverse().map(([v]) => `<button class="chpbtn ${ui.den === v ? 'on' : ''}" data-den="${v}" title="${v}">${chip(v)}</button>`).join('')}</div>
      <div class="row bjbtns"><button class="btn ghost" data-a="undo" ${ui.undo.length ? '' : 'disabled'}>${tr('Undo', 'Zpět')}</button><button class="btn ghost" data-a="clr" ${pendSum ? '' : 'disabled'}>${tr('Clear', 'Smazat')}</button>
      <button class="btn ghost" data-a="rebet" ${canRe ? '' : 'disabled'}>${tr('Rebet', 'Opakovat sázku')}</button>
      <button class="btn sun" data-a="go" ${pendSum >= 1 ? '' : 'disabled'}>${goLabel} (${pendSum.toLocaleString('cs-CZ')} / ${maxB.toLocaleString('cs-CZ')} Kč)</button></div>`;
  }
  // returns true when the click was a betting control; calls go(bets) for the confirm button
  function click(e, s, ui, ctx, go) {
    const maxB = Math.floor(s.bank[0]), pendSum = sum(ui.pend);
    const dn = e.target.closest('[data-den]'); if (dn) { ui.den = +dn.dataset.den; ctx.rerender(); return; }
    const c = e.target.closest('[data-k]');
    if (c) { if (pendSum + ui.den > maxB) return; ui.pend[c.dataset.k] = (ui.pend[c.dataset.k] || 0) + ui.den; ui.undo.push([c.dataset.k, ui.den]); ctx.rerender(); return; }
    const a = e.target.closest('[data-a]'); if (!a || a.disabled) return;
    const k = a.dataset.a;
    if (k === 'undo') { const [kk, v] = ui.undo.pop(); ui.pend[kk] -= v; if (ui.pend[kk] <= 0) delete ui.pend[kk]; ctx.rerender(); }
    if (k === 'clr') { ui.pend = {}; ui.undo = []; ctx.rerender(); }
    if (k === 'rebet') { ui.pend = Object.assign({}, s.last); ui.undo = Object.entries(ui.pend); ctx.rerender(); }
    if (k === 'go') go(Object.assign({}, ui.pend));
  }
  const validBets = (bets, ok, bank) => { const b = {}; for (const k in bets || {}) { const v = Math.floor(+bets[k]); if (!ok(k) || !(v >= 1)) return null; b[k] = v; } const t = sum(b); return t >= 1 && t <= bank ? b : null; };
  const outText = s => tr('Out of chips', 'Došly žetony');
  return { DEN, chip, sum, onField, begin, controls, click, validBets, fmt, outText };
})();

/* ===================== BACCARAT (Punto Banco) ===================== */
GAMES.baccarat = (() => {
  const DECKS = 8;
  const val = c => { const r = FR.rank(c); return r >= 10 ? 0 : r; };
  const tot = cs => cs.reduce((a, c) => a + val(c), 0) % 10;
  const KEYS = ['P', 'B', 'T', 'PP', 'BP'];
  // what each bet returns (stake included) for an outcome
  function payout(k, a, s) {
    const pair = cs => FR.rank(cs[0]) === FR.rank(cs[1]);
    switch (k) {
      case 'P': return s.win === 'P' ? a * 2 : s.win === 'T' ? a : 0;
      case 'B': return s.win === 'B' ? a + (tot(s.b) === 6 ? a / 2 : a) : s.win === 'T' ? a : 0;
      case 'T': return s.win === 'T' ? a * 9 : 0;
      case 'PP': return pair(s.p) ? a * 12 : 0;
      case 'BP': return pair(s.b) ? a * 12 : 0;
    }
    return 0;
  }
  function init(opts, n) {
    return { opts: { mode: 'solo' }, n: 1, solo: true, bank: [20], round: 0, phase: 'bet', turn: 0, shoe: FR.shuffle(FR.deck(DECKS, false)), shuffled: false,
      p: [], b: [], win: null, last: null, placed: null, net: null, hist: [], result: null };
  }
  function draw(s) { if (s.shoe.length < 6) { s.shoe = FR.shuffle(FR.deck(DECKS, false)); s.shuffled = true; } return s.shoe.pop(); }
  // standard Punto Banco drawing rules
  function play(s) {
    s.p = [draw(s)]; s.b = [draw(s)]; s.p.push(draw(s)); s.b.push(draw(s));
    let pt = tot(s.p), bt = tot(s.b);
    if (pt < 8 && bt < 8) {
      let p3 = null;
      if (pt <= 5) { p3 = draw(s); s.p.push(p3); }
      const v3 = p3 == null ? null : val(p3);
      const bankDraws = v3 == null ? bt <= 5 : bt <= 2 || (bt === 3 && v3 !== 8) || (bt === 4 && v3 >= 2 && v3 <= 7) || (bt === 5 && v3 >= 4 && v3 <= 7) || (bt === 6 && (v3 === 6 || v3 === 7));
      if (bankDraws) s.b.push(draw(s));
    }
    pt = tot(s.p); bt = tot(s.b);
    s.win = pt > bt ? 'P' : bt > pt ? 'B' : 'T';
  }
  function act(s0, p, a, bets) {
    if (s0.result || s0.phase !== 'bet' || a !== 'bet') return null;
    const b = CB.validBets(bets, k => KEYS.includes(k), s0.bank[0]); if (!b) return null;
    const s = clone(s0);
    s.shuffled = false; if (s.shoe.length < 60) { s.shoe = FR.shuffle(FR.deck(DECKS, false)); s.shuffled = true; }
    s.round++; s.last = b; s.placed = b;
    play(s);
    let back = 0; for (const k in b) back += payout(k, b[k], s);
    s.net = back - CB.sum(b); s.bank[0] += s.net;
    s.hist = [s.win].concat(s.hist).slice(0, 30);
    if (s.bank[0] < 1) { s.phase = 'done'; s.turn = -1; s.result = { winners: [], solo: true, text: bi(`after ${s.round} hands`, `po ${s.round} hrách`) }; }
    return s;
  }
  const STEP = 650;
  const order = s => { const o = [['p', 0], ['b', 0], ['p', 1], ['b', 1]]; if (s.p[2] != null) o.push(['p', 2]); if (s.b[2] != null) o.push(['b', 2]); return o; };
  function render(el, s, ctx) {
    const ui = ctx.ui;
    if (ui.rv == null) { ui.rv = s.round; ui.rvN = 99; }
    if (ui.rv !== s.round && s.round > 0) {
      ui.rv = s.round; ui.rvN = 0; clearTimeout(ui.rvT);
      const tick = () => { if (ui.rv !== s.round) return; ui.rvN++; ctx.rerender(); if (ui.rvN < order(s).length) ui.rvT = setTimeout(tick, STEP); };
      ui.rvT = setTimeout(tick, 200);
    }
    const n = order(s).length, rev = s.round > 0 && ui.rvN < n;
    const seen = rev ? order(s).slice(0, ui.rvN) : order(s);
    const showP = s.p.filter((_, i) => seen.some(([h, j]) => h === 'p' && j === i)), showB = s.b.filter((_, i) => seen.some(([h, j]) => h === 'b' && j === i));
    const myTurn = !rev && !s.result && s.phase === 'bet' && ctx.canAct(0);
    CB.begin(s, ui, myTurn);
    const pend = myTurn && CB.sum(ui.pend) ? ui.pend : null;
    const shown = pend || (!rev && s.placed) || null, faded = !pend;
    const settled = s.round > 0 && !rev;
    const fld = (k, label, sub, cls) => `<button class="bacf ${cls} ${settled && !pend && s.placed && s.placed[k] ? (payout(k, s.placed[k], s) > 0 ? 'won' : 'lost') : ''} ${settled && !pend && ((k === s.win) || (k === 'PP' && FR.rank(s.p[0]) === FR.rank(s.p[1])) || (k === 'BP' && FR.rank(s.b[0]) === FR.rank(s.b[1]))) ? 'hit' : ''}" data-k="${k}"><b>${label}</b><small>${sub}</small>${CB.onField(shown, k, faded ? 'old' : 'pend')}</button>`;
    const hand = (lbl, cs, all, cls) => `<div class="bachand ${cls} ${settled && s.win === cls[0].toUpperCase() ? 'win' : ''}"><span class="bjlbl">${lbl}</span><div class="bjcards">${cs.map((c, i) => FR.card(c, 'sm' + (rev && i === cs.length - 1 ? ' bjnew' : ''))).join('')}</div><span class="bactot">${cs.length ? tot(cs) : ''}</span></div>`;
    const OUT = { P: ['Player wins', 'Vyhrává hráč'], B: ['Banker wins', 'Vyhrává bankéř'], T: ['Tie', 'Remíza'] };
    const bankShown = rev && s.net != null ? s.bank[0] - s.net : s.bank[0];
    el.innerHTML = `<div class="felt bjfelt bacfelt">
      <div class="bachands">${hand(tr('Player', 'Hráč'), showP, s.p, 'player')}<div class="bacmid">${settled ? `<b class="bacres">${tr(...OUT[s.win])}</b>${s.net != null ? `<span class="${s.net > 0 ? 'up' : s.net < 0 ? 'dn' : ''}">${s.net > 0 ? '+' : s.net === 0 ? '±' : ''}${CB.fmt(s.net)}</span>` : ''}` : rev ? `<span class="muted">${tr('Dealing', 'Rozdává se')}<span class="dots"></span></span>` : ''}</div>${hand(tr('Banker', 'Bankéř'), showB, s.b, 'banker')}</div>
      <div class="bacroad">${s.hist.slice(rev ? 1 : 0, 24).map(w => `<i class="r-${w}">${w === 'P' ? tr('P', 'H') : w === 'B' ? 'B' : tr('T', 'R')}</i>`).join('')}</div>
      <div class="baclayout ${myTurn ? 'can' : ''}">
        <div class="bacrow">${fld('PP', tr('Player pair', 'Pár hráče'), '11 : 1', 'side')}${fld('T', tr('Tie', 'Remíza'), '8 : 1', 'tie')}${fld('BP', tr('Banker pair', 'Pár bankéře'), '11 : 1', 'side')}</div>
        <div class="bacrow">${fld('P', tr('Player', 'Hráč'), '1 : 1', 'big pl')}${fld('B', tr('Banker', 'Bankéř'), tr('1 : 1 · win with 6 pays 1 : 2', '1 : 1 · výhra s 6 platí 1 : 2'), 'big bk')}</div></div>
      <div class="bjctl">${myTurn ? CB.controls(s, ui, tr('Deal', 'Rozdat')) : rev ? '' : ''}</div>
      <p class="muted small bjinfo">${tr('Chips', 'Žetony')}: <b>${CB.fmt(bankShown)}</b> · ${tr('Hands', 'Odehráno')}: ${s.round}${s.shuffled ? ` · <b>${tr('new shoe', 'nová bota')}</b>` : ''}</p></div>`;
    el.querySelector('.felt').onclick = e => { if (!myTurn) return; CB.click(e, s, ui, ctx, bets => { const ns = act(s, 0, 'bet', bets); if (ns) ctx.commit(ns); }); };
  }
  return {
    id: 'baccarat', players: [1, 1], ownScores: true, draws: false, solo: true, soloOnly: true,
    get title() { return tr('Baccarat', 'Baccarat'); },
    get tag() { return tr('Casino · against the house', 'Kasino · proti kasinu'); },
    get blurb() { return tr('Punto Banco: bet on the Player, the Banker or a tie, and watch the cards decide. Play for your coins.', 'Punto Banco: vsaďte na hráče, bankéře nebo remízu a nechte rozhodnout karty. Hrajete o své mince.'); },
    options: [],
    head: s => s.result ? CB.outText(s) : null,
    init, render,
    status: (s, ctx) => { const ui = ctx.ui, hide = ui && ui.rv != null && s.round > 0 && (ui.rv !== s.round || ui.rvN < order(s).length);
      return { turnSeat: -1, text: `${tr('Chips', 'Žetony')}: ${CB.fmt(hide && s.net != null ? s.bank[0] - s.net : s.bank[0])}` }; },
    toAct: s => [],
    get rules() { return tr(`<p><b>Casino:</b> you play against the house for your coins. The coins you bring to the table become your chips, and every win or loss changes your coins straight away.</p>
      <p>Two hands are dealt, <b>Player</b> and <b>Banker</b>. Cards count at face value, aces 1, tens and pictures 0, and only the last digit of the total counts (7 + 8 = 5). The hand closer to 9 wins. You don't make any decisions after betting — the third cards follow fixed rules: with 8 or 9 on two cards (a natural) nobody draws; otherwise the Player draws on 0–5 and stands on 6–7, and the Banker draws depending on its total and the Player's third card.</p>
      <p><b>Payouts:</b> Player 1:1, Banker 1:1 — no commission, but a Banker win with a total of 6 pays only half (1:2), Tie 8:1 (Player and Banker bets are returned on a tie), Player pair or Banker pair (the first two cards of that hand are a pair) 11:1. Eight decks are used.</p>`,
      `<p><b>Kasino:</b> hrajete proti kasinu o své mince. Mince, které přinesete ke stolu, se stanou žetony a každá výhra či prohra hned změní vaše mince.</p>
      <p>Rozdají se dvě ruce, <b>hráč</b> a <b>bankéř</b>. Karty mají hodnotu podle čísla, eso 1, desítky a obrázky 0, a počítá se jen poslední číslice součtu (7 + 8 = 5). Vyhrává ruka bližší devítce. Po vsazení už nic nerozhodujete — třetí karty se berou podle pevných pravidel: s 8 nebo 9 na dvou kartách (natural) nikdo nebere; jinak hráč bere na 0–5 a stojí na 6–7 a bankéř bere podle svého součtu a hráčovy třetí karty.</p>
      <p><b>Výplaty:</b> hráč 1 : 1, bankéř 1 : 1 — bez provize, ale výhra bankéře se součtem 6 platí jen polovinu (1 : 2), remíza 8 : 1 (sázky na hráče a bankéře se při remíze vracejí), pár hráče nebo bankéře (první dvě karty té ruky tvoří pár) 11 : 1. Hraje se s osmi balíčky.</p>`); },
    _test: { init, act, tot, play, payout }
  };
})();

/* ===================== SIC BO (three dice) ===================== */
GAMES.sicbo = (() => {
  const SUMPAY = { 4: 60, 17: 60, 5: 18, 16: 18, 6: 14, 15: 14, 7: 12, 14: 12, 8: 8, 13: 8, 9: 6, 12: 6, 10: 6, 11: 6 };
  const COMBOS = []; for (let a = 1; a <= 6; a++) for (let b = a + 1; b <= 6; b++) COMBOS.push(`c${a}${b}`);
  const valid = k => ['small', 'big', 'odd', 'even', 'any3'].includes(k) || /^[dtn][1-6]$/.test(k) || (/^s(\d+)$/.test(k) && SUMPAY[+k.slice(1)]) || COMBOS.includes(k);
  // what a bet returns (stake included) for the three dice
  function payout(k, a, d) {
    const t = d[0] + d[1] + d[2], triple = d[0] === d[1] && d[1] === d[2], cnt = v => d.filter(x => x === v).length;
    if (k === 'small') return !triple && t >= 4 && t <= 10 ? a * 2 : 0;
    if (k === 'big') return !triple && t >= 11 && t <= 17 ? a * 2 : 0;
    if (k === 'odd') return !triple && t % 2 ? a * 2 : 0;
    if (k === 'even') return !triple && t % 2 === 0 ? a * 2 : 0;
    if (k === 'any3') return triple ? a * 31 : 0;
    const v = +k.slice(1);
    if (k[0] === 't') return triple && d[0] === v ? a * 181 : 0;
    if (k[0] === 'd') return cnt(v) >= 2 ? a * 11 : 0;
    if (k[0] === 'n') return cnt(v) ? a * (1 + cnt(v)) : 0;
    if (k[0] === 's') return t === v ? a * (SUMPAY[v] + 1) : 0;
    if (k[0] === 'c') { const x = +k[1], y = +k[2]; return cnt(x) && cnt(y) ? a * 6 : 0; }
    return 0;
  }
  function init() {
    return { opts: { mode: 'solo' }, n: 1, solo: true, bank: [20], round: 0, phase: 'bet', turn: 0, dice: null, last: null, placed: null, net: null, hist: [], result: null };
  }
  function act(s0, p, a, bets, forced) {
    if (s0.result || s0.phase !== 'bet' || a !== 'bet') return null;
    const b = CB.validBets(bets, valid, s0.bank[0]); if (!b) return null;
    const s = clone(s0);
    s.round++; s.last = b; s.placed = b;
    s.dice = forced || [DICE.roll(), DICE.roll(), DICE.roll()];
    let back = 0; for (const k in b) back += payout(k, b[k], s.dice);
    s.net = back - CB.sum(b); s.bank[0] += s.net;
    s.hist = [s.dice.slice()].concat(s.hist).slice(0, 12);
    if (s.bank[0] < 1) { s.phase = 'done'; s.turn = -1; s.result = { winners: [], solo: true, text: bi(`after ${s.round} rolls`, `po ${s.round} hodech`) }; }
    return s;
  }
  const SHAKE = 1300;
  function render(el, s, ctx) {
    const ui = ctx.ui;
    if (ui.rv == null) ui.rv = s.round;
    if (ui.rv !== s.round && !ui.shaking) { ui.shaking = true; clearTimeout(ui.rvT); ui.rvT = setTimeout(() => { ui.shaking = false; ui.rv = s.round; ctx.rerender(); }, SHAKE); }
    const rev = !!ui.shaking;
    const myTurn = !rev && !s.result && s.phase === 'bet' && ctx.canAct(0);
    CB.begin(s, ui, myTurn);
    const pend = myTurn && CB.sum(ui.pend) ? ui.pend : null, shown = pend || (!rev && s.placed) || null, faded = !pend;
    const settled = s.round > 0 && !rev && !pend;
    const d = s.dice, t = d ? d[0] + d[1] + d[2] : 0;
    const f = (k, inner, cls = '', pay = '') => `<button class="sbf ${cls} ${settled && d && payout(k, 1, d) > 0 ? 'hit' : ''}" data-k="${k}">${inner}${pay ? `<small>${pay}</small>` : ''}${CB.onField(shown, k, faded ? 'old' : 'pend')}</button>`;
    const die = (v, cls = 'xs') => DICE.html(v, cls);
    const layout = `<div class="sbtable ${myTurn ? 'can' : ''}">
      <div class="sbrow r1">${f('small', `<b>${tr('Small', 'Malá')}</b><span>4–10</span>`, 'wide', '1 : 1')}${f('odd', `<b>${tr('Odd', 'Lichá')}</b>`, '', '1 : 1')}
        ${f('any3', `<b>${tr('Any triple', 'Jakákoli trojice')}</b><span>${die(1)}${die(1)}${die(1)}</span>`, 'wide', '30 : 1')}${f('even', `<b>${tr('Even', 'Sudá')}</b>`, '', '1 : 1')}${f('big', `<b>${tr('Big', 'Velká')}</b><span>11–17</span>`, 'wide', '1 : 1')}</div>
      <div class="sbrow r2">${[1, 2, 3, 4, 5, 6].map(v => f('d' + v, `<span>${die(v)}${die(v)}</span>`, 'dbl', '10 : 1')).join('')}${[1, 2, 3, 4, 5, 6].map(v => f('t' + v, `<span>${die(v)}${die(v)}${die(v)}</span>`, 'tri', '180 : 1')).join('')}</div>
      <div class="sbrow r3">${Object.keys(SUMPAY).map(Number).sort((a, b) => a - b).map(v => f('s' + v, `<b>${v}</b>`, 'sum', `${SUMPAY[v]} : 1`)).join('')}</div>
      <div class="sbrow r4">${COMBOS.map(k => f(k, `<span>${die(+k[1])}${die(+k[2])}</span>`, 'cmb', '5 : 1')).join('')}</div>
      <div class="sbrow r5">${[1, 2, 3, 4, 5, 6].map(v => f('n' + v, `<span>${die(v, 'sm')}</span>`, 'one', tr('1 / 2 / 3 : 1', '1 / 2 / 3 : 1'))).join('')}</div></div>`;
    const bankShown = rev && s.net != null ? s.bank[0] - s.net : s.bank[0];
    const triple = d && d[0] === d[1] && d[1] === d[2];
    el.innerHTML = `<div class="felt bjfelt sbfelt">
      <div class="sbtop"><div class="sbshaker ${rev ? 'shake' : ''}">${d && !rev ? d.map(v => DICE.html(v)).join('') : rev ? [0, 1, 2].map(() => DICE.html(DICE.roll())).join('') : [1, 2, 3].map(() => DICE.html(0, 'blank')).join('')}</div>
        <div class="sbres">${d && !rev ? `<b class="sbtot">${t}</b><span>${triple ? tr('Triple!', 'Trojice!') : t <= 10 ? tr('Small', 'Malá') : tr('Big', 'Velká')} · ${t % 2 ? tr('odd', 'lichá') : tr('even', 'sudá')}</span>${s.net != null ? `<span class="${s.net > 0 ? 'up' : s.net < 0 ? 'dn' : ''}">${s.net > 0 ? '+' : s.net === 0 ? '±' : ''}${CB.fmt(s.net)}</span>` : ''}` : rev ? `<span class="muted">${tr('Shaking the dice', 'Třesou se kostky')}<span class="dots"></span></span>` : `<span class="muted">${tr('Place your bets', 'Vsaďte si')}</span>`}</div>
        <div class="sbhist">${s.hist.slice(rev ? 1 : 0, 8).map(h => `<span>${h.map(v => die(v)).join('')}<i>${h[0] + h[1] + h[2]}</i></span>`).join('')}</div></div>
      ${layout}
      <div class="bjctl">${myTurn ? CB.controls(s, ui, tr('Roll', 'Hodit')) : ''}</div>
      <p class="muted small bjinfo">${tr('Chips', 'Žetony')}: <b>${CB.fmt(bankShown)}</b> · ${tr('Rolls', 'Hodů')}: ${s.round}</p></div>`;
    el.querySelector('.felt').onclick = e => { if (!myTurn) return; CB.click(e, s, ui, ctx, bets => { const ns = act(s, 0, 'bet', bets); if (ns) ctx.commit(ns); }); };
  }
  return {
    id: 'sicbo', players: [1, 1], ownScores: true, draws: false, solo: true, soloOnly: true,
    get title() { return tr('Sic Bo', 'Sic Bo'); },
    get tag() { return tr('Casino dice · against the house', 'Kasinové kostky · proti kasinu'); },
    get blurb() { return tr('The casino dice game: three dice in a shaker — bet on big or small, totals, doubles, triples and combinations. Play for your coins.', 'Kasinová hra s kostkami: tři kostky v pohárku — sázky na velkou či malou, součty, dvojice, trojice a kombinace. Hrajete o své mince.'); },
    options: [],
    head: s => s.result ? CB.outText(s) : null,
    init, render,
    status: (s, ctx) => { const ui = ctx.ui, hide = ui && ui.rv != null && (ui.rv !== s.round || ui.shaking); return { turnSeat: -1, text: `${tr('Chips', 'Žetony')}: ${CB.fmt(hide && s.net != null ? s.bank[0] - s.net : s.bank[0])}` }; },
    toAct: s => [],
    get rules() { return tr(`<p><b>Casino:</b> you play against the house for your coins. The coins you bring to the table become your chips, and every win or loss changes your coins straight away.</p>
      <p>Place chips on any fields, then the dealer shakes three dice. <b>Small</b> (total 4–10) and <b>Big</b> (11–17), <b>Odd</b> and <b>Even</b> pay 1:1 but lose on any triple. A <b>total</b> pays from 6:1 (9–12) up to 60:1 (4 or 17). A specific <b>double</b> pays 10:1, a specific <b>triple</b> 180:1 and <b>any triple</b> 30:1. A <b>combination</b> of two different numbers pays 5:1. A <b>single number</b> pays 1:1 if it shows on one die, 2:1 on two and 3:1 on three.</p>`,
      `<p><b>Kasino:</b> hrajete proti kasinu o své mince. Mince, které přinesete ke stolu, se stanou žetony a každá výhra či prohra hned změní vaše mince.</p>
      <p>Rozmístěte žetony na libovolná pole a krupiér zatřese třemi kostkami. <b>Malá</b> (součet 4–10) a <b>velká</b> (11–17), <b>lichá</b> a <b>sudá</b> platí 1 : 1, ale při jakékoli trojici prohrávají. <b>Součet</b> platí od 6 : 1 (9–12) až po 60 : 1 (4 nebo 17). Určitá <b>dvojice</b> platí 10 : 1, určitá <b>trojice</b> 180 : 1 a <b>jakákoli trojice</b> 30 : 1. <b>Kombinace</b> dvou různých čísel platí 5 : 1. <b>Jedno číslo</b> platí 1 : 1, padne-li na jedné kostce, 2 : 1 na dvou a 3 : 1 na třech.</p>`); },
    _test: { init, act, payout, valid }
  };
})();

/* ===================== ROLL THE DICE ===================== */
GAMES.dice = (() => {
  const parse = (s, p) => (s.rolls[p] || '').split(';').filter(Boolean).map(x => x.split(',').map(Number));
  const sum = a => a.reduce((x, y) => x + y, 0);
  function init(opts, n, prev) {
    const solo = opts.mode === 'solo' || n === 1;
    const rolls = {}; for (let p = 0; p < n; p++) rolls[p] = '';
    return { opts: { count: opts.count || '1', best: opts.best || '1', win: opts.win || 'high', mode: solo ? 'solo' : 'duel' }, n, solo, rolls, result: null,
      wins: prev && prev.wins && prev.wins.length === n ? prev.wins.slice() : Array(n).fill(0) };
  }
  // the whole contest follows from each player's list of rolls, so simultaneous rolls never clash
  function replay(s) {
    const n = s.n, need = (+s.opts.best + 1) / 2, R = [...Array(n).keys()].map(p => parse(s, p)), ptr = Array(n).fill(0), score = Array(n).fill(0), rounds = [];
    const all = [...Array(n).keys()]; let A = all, steps = [];
    const val = r => s.opts.win === 'low' ? -sum(r) : sum(r);
    for (let g = 0; g < 300; g++) {
      const owe = A.filter(p => R[p].length <= ptr[p]);
      if (owe.length) return { score, rounds, A, owe, steps, partial: A.filter(p => !owe.includes(p)).map(p => ({ p, r: R[p][ptr[p]] })), done: false };
      const got = A.map(p => ({ p, r: R[p][ptr[p]] })), best = Math.max(...got.map(x => val(x.r))), top = got.filter(x => val(x.r) === best).map(x => x.p);
      steps.push({ got, top }); A.forEach(p => ptr[p]++);
      if (top.length > 1) { A = top; continue; }
      score[top[0]]++; rounds.push({ steps, winner: top[0] }); steps = [];
      if (score[top[0]] >= need) return { score, rounds, A: [], owe: [], steps, partial: [], done: true, winner: top[0] };
      A = all;
    }
    return { score, rounds, A: [], owe: [], steps, partial: [], done: true, winner: null };
  }
  function resultFor(s, r) {
    const wins = s.wins.slice(); if (r.winner != null) wins[r.winner]++;
    const last = r.rounds[r.rounds.length - 1], st = last.steps[last.steps.length - 1], mine = st.got.find(x => x.p === r.winner).r;
    const shown = mine.length > 1 ? `${mine.join(' + ')} = ${sum(mine)}` : `${mine[0]}`;
    const other = Math.max(...r.score.filter((_, q) => q !== r.winner));
    return { wins, result: { winners: r.winner != null ? [r.winner] : [], text: +s.opts.best === 1 ? bi(`with ${shown}`, `s hodem ${shown}`) : bi(`${r.score[r.winner]}–${other} in rounds`, `${r.score[r.winner]}:${other} na kola`) } };
  }
  const throwDice = s => [...Array(+s.opts.count)].map(() => DICE.roll());
  function roll(s, p) {
    if (s.result) return null;
    if (s.solo) return { rolls: { [p]: ((s.rolls[p] || '') + ';' + throwDice(s).join(',')).split(';').filter(Boolean).slice(-20).join(';') } };
    const r = replay(s);
    if (!r.owe.includes(p)) return null;
    const rolls = { [p]: (s.rolls[p] ? s.rolls[p] + ';' : '') + throwDice(s).join(',') };
    const after = replay(Object.assign({}, s, { rolls: Object.assign({}, s.rolls, rolls) }));
    const part = { rolls };
    if (after.done) Object.assign(part, resultFor(s, after));
    return part;
  }
  function bot(s, p) { const part = roll(s, p); if (!part) return null; const ns = clone(s); ns.rolls = Object.assign({}, ns.rolls, part.rolls); if (part.result) { ns.result = part.result; ns.wins = part.wins; } return ns; }
  function render(el, s, ctx) {
    const ui = ctx.ui, key = JSON.stringify(s.rolls), fresh = ui.seen !== key; ui.seen = key;
    if (s.solo) {
      const R = parse(s, 0), last = R[R.length - 1];
      el.innerHTML = `<div class="felt dcfelt"><div class="dcbig">${last ? last.map(v => DICE.html(v, `big ${fresh ? 'tumble' : ''}`)).join('') : [...Array(+s.opts.count)].map(() => DICE.html(null, 'big blank')).join('')}</div>
        ${last && last.length > 1 ? `<p class="dcsum">${tr('Total', 'Součet')}: <b>${sum(last)}</b></p>` : ''}
        <button class="btn sun big" data-roll="0">${tr('Roll', 'Hodit')}</button>
        ${R.length > 1 ? `<p class="muted small dchist">${tr('Earlier', 'Předchozí')}: ${R.slice(0, -1).reverse().slice(0, 12).map(r => r.length > 1 ? sum(r) : r[0]).join(' · ')}</p>` : ''}</div>`;
      el.querySelector('[data-roll]').onclick = () => { const part = roll(s, 0); if (part) ctx.merge(part); };
      return;
    }
    const r = replay(s), need = (+s.opts.best + 1) / 2;
    if (r.done && !s.result) setTimeout(() => ctx.merge(resultFor(s, r)), 0);
    const canRoll = p => !s.result && r.owe.includes(p) && ctx.canAct(p);
    const showing = r.partial.length ? null : r.steps.length ? r.steps[r.steps.length - 1] : r.rounds.length ? r.rounds[r.rounds.length - 1].steps.slice(-1)[0] : null;
    const cur = {}; r.partial.forEach(x => cur[x.p] = x.r);
    // players knocked out of a tie-break keep showing the roll they made earlier in the round
    const roundSteps = r.steps.length ? r.steps : r.rounds.length ? r.rounds[r.rounds.length - 1].steps : [];
    const stepFor = p => { for (let i = roundSteps.length - 1; i >= 0; i--) if (roundSteps[i].got.some(x => x.p === p)) return roundSteps[i]; return null; };
    const col = p => {
      let face;
      if (cur[p]) face = cur[p].map(v => DICE.html(v, fresh ? 'tumble' : '')).join('');
      else if (!r.partial.length && stepFor(p)) { const st = stepFor(p), x = st.got.find(y => y.p === p); face = x.r.map(v => DICE.html(v, `${st === showing && showing.top.includes(p) ? 'win' : 'lose'} ${fresh && st === showing ? 'tumble' : ''}`)).join(''); }
      else face = [...Array(+s.opts.count)].map(() => DICE.html(null, 'blank')).join('');
      const tot = cur[p] || (!r.partial.length && stepFor(p) ? stepFor(p).got.find(x => x.p === p).r : null);
      return `<div class="hccol ${s.result && s.result.winners.includes(p) ? 'champ' : ''} ${r.A.includes(p) || s.result ? '' : 'idle'}">${ctx.chip(p, '', canRoll(p))}
        ${need > 1 ? `<div class="hcpips">${[...Array(need)].map((_, k) => `<i class="${k < r.score[p] ? 'on' : ''}"></i>`).join('')}</div>` : ''}
        <div class="dcset">${face}</div>${tot && tot.length > 1 ? `<b class="dctot">${sum(tot)}</b>` : '<b class="dctot"></b>'}
        ${canRoll(p) ? `<button class="btn sun big" data-roll="${p}">${tr('Roll', 'Hodit')}</button>` : `<div class="hcwait">${!s.result && r.owe.includes(p) ? `<small class="muted">${tr('waiting', 'čeká se')}<span class="dots"></span></small>` : ''}</div>`}</div>`;
    };
    let msg = '';
    if (!s.result && r.steps.length && r.steps[r.steps.length - 1].top.length > 1) msg = tr(`Tie between ${r.steps[r.steps.length - 1].top.map(ctx.name).join(' and ')} — roll again!`, `Remíza mezi ${r.steps[r.steps.length - 1].top.map(ctx.name).join(' a ')} — házejte znovu!`);
    else if (!s.result && !r.partial.length && r.rounds.length) msg = tr(`${ctx.name(r.rounds[r.rounds.length - 1].winner)} takes round ${r.rounds.length}.`, `${r.rounds.length}. kolo bere ${ctx.name(r.rounds[r.rounds.length - 1].winner)}.`);
    else if (!s.result && !r.rounds.length && !r.steps.length && !r.partial.length) msg = s.opts.win === 'low' ? tr('Everyone rolls — lowest wins.', 'Všichni hodí — vyhrává nejnižší hod.') : tr('Everyone rolls — highest wins.', 'Všichni hodí — vyhrává nejvyšší hod.');
    el.innerHTML = `<div class="felt hcfelt dcfelt2">
      <p class="hctitle">${+s.opts.count} ${+s.opts.count === 1 ? tr('die', 'kostka') : tr('dice', 'kostky')} · ${s.opts.win === 'low' ? tr('lowest wins', 'vyhrává nejnižší') : tr('highest wins', 'vyhrává nejvyšší')}${+s.opts.best > 1 ? ` · ${tr(`best of ${s.opts.best}`, `na ${need} z ${s.opts.best}`)}` : ''}</p>
      <div class="hcrow">${[...Array(s.n).keys()].map(col).join('')}</div><p class="hcmsg">${esc(msg)}</p>
      ${s.wins.some(x => x) ? `<p class="muted small hcinfo">${tr('Won', 'Vyhráno')}: ${[...Array(s.n).keys()].map(p => `${esc(ctx.name(p))} ${s.wins[p]}`).join(' · ')}</p>` : ''}</div>`;
    el.querySelector('.felt').onclick = e => { const b = e.target.closest('[data-roll]'); if (!b) return; const part = roll(s, +b.dataset.roll); if (part) ctx.merge(part); };
  }
  return {
    id: 'dice', players: [2, 6], ownScores: true, draws: false, solo: true,
    get title() { return tr('Roll the Dice', 'Hod kostkou'); },
    get tag() { return tr('Dice · 1–6 players · settle it', 'Kostky · 1–6 hráčů · rozhodněte spor'); },
    get blurb() { return tr('Everyone rolls — highest (or lowest) wins, ties roll again. One, two or three dice, best of 1, 3 or 5. Or just roll some dice solo.', 'Všichni hodí — vyhrává nejvyšší (nebo nejnižší) hod, při shodě se hází znovu. Jedna, dvě nebo tři kostky, na 1, 3 nebo 5 kol. Nebo si jen házejte sami.'); },
    get options() { return [{ key: 'count', label: tr('Dice', 'Kostek'), choices: [['1', '1'], ['2', '2'], ['3', '3']], def: '1' },
      { key: 'win', label: tr('Winner', 'Vyhrává'), choices: [['high', tr('Highest', 'Nejvyšší')], ['low', tr('Lowest', 'Nejnižší')]], def: 'high' },
      { key: 'best', label: tr('Match', 'Zápas'), choices: [['1', tr('One roll', 'Jeden hod')], ['3', tr('Best of 3', 'Na 2 ze 3')], ['5', tr('Best of 5', 'Na 3 z 5')]], def: '1' }]; },
    head: (s, ctx) => null,
    init, render, bot,
    status: (s, ctx) => ({ turnSeat: -1, text: s.solo ? tr('Roll the dice', 'Hod kostkou') : tr('Roll — the dice decide', 'Házejte — rozhodnou kostky') }),
    toAct: s => s.result || s.solo ? [] : replay(s).owe,
    botDelay: () => 800,
    get botNote() { return tr('Nothing to decide — the computer simply rolls when it is its turn.', 'Není co rozhodovat — počítač prostě hodí, když je na řadě.'); },
    get rules() { return tr('<p>Each player rolls the chosen number of dice; the highest total wins (or the lowest, if you pick that). Players who tie for the win roll again until one is ahead. Play a single roll or a best-of-3 or best-of-5 match. In solo mode you just roll — handy for any board game that needs dice.</p>',
      '<p>Každý hráč hodí zvoleným počtem kostek; vyhrává nejvyšší součet (nebo nejnižší, pokud to zvolíte). Hráči se shodným vítězným hodem házejí znovu, dokud jeden nevede. Hrajte jeden hod, nebo zápas na 2 ze 3 či na 3 z 5. V sólo režimu prostě házíte — hodí se ke kterékoli deskové hře, která potřebuje kostky.</p>'); },
    _test: { init, replay, roll, bot }
  };
})();

/* ===================== FLIP A COIN ===================== */
GAMES.coin = (() => {
  const face = (h, extra = '') => `<div class="coin ${h ? 'heads' : 'tails'} ${extra}"><div class="cf front">${h ? COIN_H : COIN_T}</div><div class="cf back">${h ? COIN_T : COIN_H}</div></div>`;
  const COIN_H = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#f2c14e" stroke="#b8860b" stroke-width="4"/><circle cx="50" cy="50" r="38" fill="none" stroke="#b8860b" stroke-width="1.5" stroke-dasharray="2 3"/><path d="M40 72c-3-10 0-16 3-20-6-1-9-6-8-12 1-7 7-12 15-12 9 0 15 7 14 15-1 5-4 8-7 9 4 5 6 12 3 20z" fill="#b8860b"/><path d="M50 28l4-8 4 8 6-6 1 9H39l1-9 6 6z" fill="#b8860b"/></svg>`;
  const COIN_T = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#e8b23a" stroke="#a87808" stroke-width="4"/><circle cx="50" cy="50" r="38" fill="none" stroke="#a87808" stroke-width="1.5" stroke-dasharray="2 3"/><path d="M50 30c3 0 5 3 5 6 6-4 16-6 22-2-6 2-10 6-12 10 4 0 8 2 9 5-5-1-9 0-12 2l-4 12 4 6h-8l-4-5-4 5h-8l4-6-4-12c-3-2-7-3-12-2 1-3 5-5 9-5-2-4-6-8-12-10 6-4 16-2 22 2 0-3 2-6 5-6z" fill="#a87808"/></svg>`;
  function init(opts, n) { return { n: 1, flips: '', result: null, opts: {} }; }
  const list = s => s.flips.split('').filter(Boolean);
  function render(el, s, ctx) {
    const ui = ctx.ui, F = list(s), last = F[F.length - 1], fresh = ui.seen !== s.flips; ui.seen = s.flips;
    const h = F.filter(x => x === 'H').length, t = F.length - h;
    const name = x => x === 'H' ? tr('Heads', 'Panna') : tr('Tails', 'Orel');
    el.innerHTML = `<div class="felt coinfelt">
      <div class="coinstage">${last ? face(last === 'H', fresh ? (last === 'H' ? 'spinH' : 'spinT') : '') : face(true, 'idle')}</div>
      <p class="coinres">${last ? `<b>${name(last)}</b>` : tr('Call it, then flip', 'Řekněte si, co padne, a hoďte')}</p>
      <button class="btn sun big" data-flip>${tr('Flip the coin', 'Hodit mincí')}</button>
      ${F.length ? `<p class="small">${tr('Heads', 'Panna')} ${h} · ${tr('Tails', 'Orel')} ${t}</p><p class="coinhist">${F.slice(-24).map(x => `<i class="${x === 'H' ? 'h' : 't'}" title="${name(x)}">${x === 'H' ? tr('H', 'P') : tr('T', 'O')}</i>`).join('')}</p>` : ''}
    </div>`;
    el.querySelector('[data-flip]').onclick = () => {
      let r; try { const u = new Uint32Array(1); crypto.getRandomValues(u); r = u[0] & 1; } catch (e) { r = Math.random() < .5 ? 1 : 0; }
      ctx.merge({ flips: (s.flips + (r ? 'H' : 'T')).slice(-60) });
    };
  }
  return {
    id: 'coin', players: [1, 1], soloOnly: true, ownScores: true, draws: false,
    get title() { return tr('Flip a Coin', 'Hod mincí'); },
    get tag() { return tr('Just you · settle it', 'Jen vy · rozhodněte spor'); },
    get blurb() { return tr('Heads or tails? A fair, honest coin flip whenever you need one — with a running tally.', 'Panna, nebo orel? Poctivý hod mincí, kdykoli ho potřebujete — i s průběžným počítáním.'); },
    options: [],
    init, render,
    status: (s, ctx) => ({ turnSeat: -1, text: tr('Heads or tails?', 'Panna, nebo orel?') }),
    toAct: () => [],
    get rules() { return tr('<p>Tap the button to flip. Each flip is a true 50:50 using your device\'s secure random generator. The tally and the last flips are kept until you leave.</p>', '<p>Klepnutím hodíte mincí. Každý hod je opravdu 50:50 díky bezpečnému generátoru náhody ve vašem zařízení. Počítadlo a poslední hody zůstanou, dokud hru neopustíte.</p>'); }
  };
})();

/* ===================== PUZZLE RACE FRAMEWORK ===================== */
// Every puzzle here works the same way: both players get the same puzzle at the same moment and
// race on their own copy (a string per seat, merged so concurrent writes never clash); solo mode
// is just you and the clock, with best times kept per difficulty.
const PZ = (() => {
  const DIFFN = { easy: ['Easy', 'Lehká'], medium: ['Medium', 'Střední'], hard: ['Hard', 'Těžká'], expert: ['Expert', 'Expert'] };
  const rnd = n => { try { const u = new Uint32Array(1); crypto.getRandomValues(u); return u[0] % n; } catch (e) { return Math.floor(Math.random() * n); } };
  const shuf = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const mmss = ms => { const t = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  function latin(N) {
    const base = [...Array(N).keys()].map(r => [...Array(N).keys()].map(c => (r + c) % N + 1));
    const rows = shuf([...Array(N).keys()]), cols = shuf([...Array(N).keys()]), sym = [0].concat(shuf([...Array(N).keys()].map(x => x + 1)));
    return rows.map(r => cols.map(c => sym[base[r][c]]));
  }
  function make(def) {
    const bestKey = d => `gn_${def.id}_best_${d}`;
    const getBest = d => { try { return +localStorage.getItem(bestKey(d)) || 0; } catch (e) { return 0; } };
    const diffs = Object.keys(def.diffs);
    function init(opts, n, prev) {
      const diff = def.diffs[opts.diff] ? opts.diff : diffs[1] || diffs[0];
      const solo = opts.mode === 'solo' || n === 1;
      const g = def.gen(diff, def.diffs[diff]);
      const grids = {}; for (let p = 0; p < n; p++) grids[p] = def.empty(g.pz);
      return { opts: { diff, mode: solo ? 'solo' : 'duel' }, n, solo, pz: g.pz, sol: g.sol, grids, started: Date.now(), done: {}, result: null, bn: 0,
        wins: prev && prev.wins && prev.wins.length === n ? prev.wins.slice() : Array(n).fill(0) };
    }
    const label = s => `${tr(...DIFFN[s.opts.diff])} · ${def.diffs[s.opts.diff].label}`;
    function finish(s, p) {
      const t = Date.now() - s.started;
      if (s.solo) return { done: { [p]: t }, result: { winners: [], solo: true, time: t, text: bi(`${DIFFN[s.opts.diff][0]} ${def.title[0]} solved in ${mmss(t)}`, `${DIFFN[s.opts.diff][1].toLowerCase()} – vyřešeno za ${mmss(t)}`) } };
      const wins = s.wins.slice(); wins[p]++;
      return { done: { [p]: t }, wins, result: { winners: [p], time: t, text: bi(`solved it first in ${mmss(t)}`, `řeší jako první za ${mmss(t)}`) } };
    }
    function lose(s, p) {
      if (s.solo) return { done: { [p]: -1 }, result: { winners: [], solo: true, failed: true, text: def.loseText ? bi(...def.loseText) : bi('game over', 'konec hry') } };
      const others = [...Array(s.n).keys()].filter(q => q !== p), wins = s.wins.slice(); if (others.length === 1) wins[others[0]]++;
      return { done: { [p]: -1 }, wins, result: { winners: others, text: def.loseText ? bi(`${def.loseText[0]} — the other player wins`, `${def.loseText[1]} — vyhrává soupeř`) : bi('the other player wins', 'vyhrává soupeř') } };
    }
    function outcome(s, p, str) {
      if (s.result) return {};
      const tmp = Object.assign({}, s, { grids: Object.assign({}, s.grids, { [p]: str }) });
      if (def.lost && def.lost(s.pz, s.sol, str)) return lose(tmp, p);
      if (def.solved(s.pz, s.sol, str)) return finish(tmp, p);
      return {};
    }
    function bot(s, p) {
      if (s.result) return null;
      const str = def.botStep(s.pz, s.sol, s.grids[p]);
      if (str == null || str === s.grids[p]) return null;
      const ns = clone(s); ns.grids[p] = str; ns.bn = (s.bn || 0) + 1;
      Object.assign(ns, outcome(s, p, str));
      return ns;
    }
    function botDelay(s) {
      const per = (typeof def.botSecs === 'function' ? def.botSecs(s.pz, s.sol, s.opts.diff) : def.botSecs[s.opts.diff]) * 1000;
      return Math.max(250, s.started + per * ((s.bn || 0) + 1) * (0.85 + Math.random() * 0.3) - Date.now());
    }
    function render(el, s, ctx) {
      const ui = ctx.ui;
      const key = JSON.stringify(s.pz).length + ':' + s.started;
      if (ui.pzk !== key) { for (const k in ui) if (k.startsWith('pz_')) delete ui[k]; ui.pzk = key; ui.who = 0; }
      const me = s.solo ? 0 : ctx.local ? ui.who : ctx.seat;
      const live = !s.result && me != null && ctx.canAct(me) && !(s.done && s.done[me] != null);
      const str = me != null ? s.grids[me] : def.empty(s.pz);
      const best = s.solo ? getBest(s.opts.diff) : 0;
      const racers = s.solo ? '' : `<div class="sdrace">${[...Array(s.n).keys()].map(p => { const f = Math.max(0, Math.min(1, def.progress(s.pz, s.sol, s.grids[p]))); const d = s.done && s.done[p];
        return `<div class="sdr">${ctx.chip(p, d === -1 ? '💥' : d != null ? mmss(d) : `${Math.round(f * 100)} %`, false)}<div class="bjbar"><i style="width:${f * 100}%"></i></div></div>`; }).join('')}</div>`;
      el.innerHTML = `<div class="sdwrap pzwrap pz-${def.id}">
        <div class="sdhead"><span class="sdtag">${label(s)}</span><span class="sdclock">${mmss((s.result && s.result.time) || (Date.now() - s.started))}</span>${best ? `<small class="muted">${tr('best', 'rekord')}: ${mmss(best)}</small>` : ''}
          ${ctx.local && !s.solo && s.n > 1 ? `<div class="seg sdwho">${[...Array(s.n).keys()].map(p => `<button class="${ui.who === p ? 'on' : ''}" data-who="${p}">${esc(ctx.name(p))}</button>`).join('')}</div>` : ''}</div>
        ${racers}<div class="pzboard"></div>
        ${live && def.help ? `<p class="muted small pzhelp">${tr(...def.help)}</p>` : ''}</div>`;
      clearInterval(el._pzt);
      if (!s.result) el._pzt = setInterval(() => { const c = el.querySelector('.sdclock'); if (!c || !document.body.contains(c)) { clearInterval(el._pzt); return; } c.textContent = mmss(Date.now() - s.started); }, 1000);
      el.querySelector('.sdwrap').addEventListener('click', e => { const w = e.target.closest('[data-who]'); if (w) { ui.who = +w.dataset.who; ctx.rerender(); } });
      const write = ns => {
        if (!live || ns === str) return;
        const part = Object.assign({ grids: { [me]: ns } }, outcome(s, me, ns));
        if (part.result && s.solo && !part.result.failed) { const pb = getBest(s.opts.diff); if (!pb || part.result.time < pb) try { localStorage.setItem(bestKey(s.opts.diff), String(part.result.time)); } catch (e) {} }
        ctx.merge(part);
      };
      def.render(el.querySelector('.pzboard'), { pz: s.pz, sol: s.sol, str, live, ui, write, rerender: ctx.rerender, over: !!s.result, reveal: !!s.result });
    }
    return GAMES[def.id] = {
      id: def.id, players: [2, 2], ownScores: true, draws: false, solo: true,
      get title() { return tr(...def.title); },
      get tag() { return tr('Puzzle · 1–2 players', 'Hlavolam · 1–2 hráči'); },
      get blurb() { return tr(...def.blurb); },
      get options() { return [{ key: 'diff', label: tr('Difficulty', 'Obtížnost'), choices: diffs.map(k => [k, `${tr(...DIFFN[k])} ${def.diffs[k].label}`]), def: diffs[1] || diffs[0] }]; },
      head: (s, ctx) => s.result && s.result.solo ? (s.result.failed ? tr('Boom!', 'Bum!') : tr('Solved!', 'Vyřešeno!')) : null,
      init, render, bot, botDelay,
      status: (s, ctx) => ({ turnSeat: -1, text: s.solo ? `${tr(...def.title)} · ${tr(...DIFFN[s.opts.diff])}` : `${tr('Race', 'Závod')}: ` + [...Array(s.n).keys()].map(p => `${ctx.name(p)} ${Math.round(Math.max(0, Math.min(1, def.progress(s.pz, s.sol, s.grids[p]))) * 100)} %`).join(' · ') }),
      toAct: s => s.result ? [] : [...Array(s.n).keys()],
      get botNote() { return tr(...(def.botNote || ['The computer never makes a mistake, but it works at roughly a human pace, one step at a time.', 'Počítač nedělá chyby, ale pracuje zhruba lidským tempem, krok za krokem.'])); },
      get rules() { return tr(`${def.rules[0]}<p><b>Battle:</b> both players get the same puzzle at the same moment and race on their own copy — you see how far the other one has got, but not their answers. <b>Solo</b> (from the game menu) is just you and the clock; your best time for each difficulty is saved.</p>`,
        `${def.rules[1]}<p><b>Souboj:</b> oba hráči dostanou stejné zadání ve stejnou chvíli a závodí každý na své kopii — vidíte, jak daleko je soupeř, ale ne jeho řešení. <b>Sólo</b> (z nabídky hry) jste jen vy a hodiny; nejlepší čas pro každou obtížnost se ukládá.</p>`); },
      _test: { init, bot, def }
    };
  }
  // shared "select a square, then a number" input for number-placing puzzles
  function numberInput(el, o) {
    // o: { N (max digit), cells: indices that are editable, get(i), set(i, d), ui, rerender, cols }
    const ui = o.ui;
    el.querySelectorAll('[data-i]').forEach(c => c.onclick = () => { ui.pz_sel = +c.dataset.i; o.rerender(); });
    el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { if (ui.pz_sel != null && o.cells.includes(ui.pz_sel)) o.set(ui.pz_sel, o.get(ui.pz_sel) === +b.dataset.d ? 0 : +b.dataset.d); });
    const del = el.querySelector('[data-del]'); if (del) del.onclick = () => { if (ui.pz_sel != null && o.cells.includes(ui.pz_sel)) o.set(ui.pz_sel, 0); };
    const grid = el.querySelector('.pzgrid');
    if (grid) {
      grid.tabIndex = 0;
      grid.onkeydown = e => {
        const k = e.key;
        if (/^[1-9]$/.test(k) && +k <= o.N) { e.preventDefault(); if (ui.pz_sel != null && o.cells.includes(ui.pz_sel)) o.set(ui.pz_sel, +k); return; }
        if (k === 'Backspace' || k === 'Delete' || k === '0') { e.preventDefault(); if (ui.pz_sel != null && o.cells.includes(ui.pz_sel)) o.set(ui.pz_sel, 0); return; }
        const mv = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[k];
        if (mv) { e.preventDefault(); const W = o.cols, H = o.rows || o.cols; let i = ui.pz_sel == null ? o.cells[0] : ui.pz_sel, r = Math.floor(i / W), c = i % W;
          for (let t = 0; t < W * H; t++) { r = (r + mv[0] + H) % H; c = (c + mv[1] + W) % W; if (o.cells.includes(r * W + c)) break; } ui.pz_sel = r * W + c; o.rerender(); }
      };
      if (ui.pz_sel != null && document.activeElement === document.body) grid.focus({ preventScroll: true });
    }
  }
  const padHTML = N => `<div class="sdpad" style="grid-template-columns:repeat(${Math.min(N, 9) + 1},1fr)">${[...Array(N).keys()].map(d => `<button class="sdk" data-d="${d + 1}">${d + 1}</button>`).join('')}<button class="sdk tool" data-del style="grid-column:auto">⌫</button></div>`;
  return { make, rnd, shuf, latin, mmss, numberInput, padHTML };
})();

/* ===================== NONOGRAM (Malované křížovky) ===================== */
PZ.make((() => {
  const clues = line => { const out = []; let run = 0; for (const v of line) { if (v) run++; else if (run) { out.push(run); run = 0; } } if (run) out.push(run); return out; };
  // one line: which cells are forced filled/empty given the clues and what is already known (-1 unknown)
  function solveLine(cl, known) {
    const L = known.length, memo = new Map(), canOne = Array(L).fill(false), canZero = Array(L).fill(false);
    const ok = (i, j) => {
      const k = i * 64 + j; if (memo.has(k)) return memo.get(k);
      let res = false;
      if (j === cl.length) { res = true; for (let x = i; x < L; x++) if (known[x] === 1) { res = false; break; } }
      else for (let st = i; st + cl[j] <= L; st++) {
        if (st > i && known[st - 1] === 1) break;
        let fit = true; for (let x = st; x < st + cl[j]; x++) if (known[x] === 0) { fit = false; break; }
        if (!fit) continue; if (st + cl[j] < L && known[st + cl[j]] === 1) continue;
        if (ok(Math.min(L, st + cl[j] + 1), j + 1)) { res = true; break; }
      }
      memo.set(k, res); return res;
    };
    const seen = new Set();
    const mark = (i, j) => {
      const k = i * 64 + j; if (seen.has(k)) return; seen.add(k);
      if (j === cl.length) { for (let x = i; x < L; x++) canZero[x] = true; return; }
      for (let st = i; st + cl[j] <= L; st++) {
        if (st > i && known[st - 1] === 1) break;
        let fit = true; for (let x = st; x < st + cl[j]; x++) if (known[x] === 0) { fit = false; break; }
        if (!fit) continue; if (st + cl[j] < L && known[st + cl[j]] === 1) continue;
        const nxt = Math.min(L, st + cl[j] + 1);
        if (!ok(nxt, j + 1)) continue;
        for (let x = i; x < st; x++) canZero[x] = true;
        for (let x = st; x < st + cl[j]; x++) canOne[x] = true;
        if (st + cl[j] < L) canZero[st + cl[j]] = true;
        mark(nxt, j + 1);
      }
    };
    if (!ok(0, 0)) return null;
    mark(0, 0);
    return known.map((v, x) => v !== -1 ? v : canOne[x] && !canZero[x] ? 1 : canZero[x] && !canOne[x] ? 0 : -1);
  }
  function logicSolves(N, rows, cols) {
    const g = Array(N * N).fill(-1);
    for (let changed = true; changed;) {
      changed = false;
      for (let r = 0; r < N; r++) { const line = g.slice(r * N, r * N + N), nl = solveLine(rows[r], line); if (!nl) return false; nl.forEach((v, c) => { if (g[r * N + c] !== v) { g[r * N + c] = v; changed = true; } }); }
      for (let c = 0; c < N; c++) { const line = [...Array(N).keys()].map(r => g[r * N + c]), nl = solveLine(cols[c], line); if (!nl) return false; nl.forEach((v, r) => { if (g[r * N + c] !== v) { g[r * N + c] = v; changed = true; } }); }
    }
    return !g.includes(-1);
  }
  function gen(diff, { n: N }) {
    for (let t = 0; t < 400; t++) {
      // blobby random picture: noise, then one smoothing pass
      let g = [...Array(N * N)].map(() => PZ.rnd(100) < 55 ? 1 : 0);
      g = g.map((v, i) => { const r = Math.floor(i / N), c = i % N; let s = v * 2; [[0, 1], [1, 0], [0, -1], [-1, 0]].forEach(([a, b]) => { const y = r + a, x = c + b; if (y >= 0 && y < N && x >= 0 && x < N) s += g[y * N + x]; }); return s >= 3 ? 1 : (s === 2 && PZ.rnd(2) ? 1 : 0); });
      const rows = [...Array(N).keys()].map(r => clues(g.slice(r * N, r * N + N))), cols = [...Array(N).keys()].map(c => clues([...Array(N).keys()].map(r => g[r * N + c])));
      if (g.filter(Boolean).length < N * N * 0.35) continue;
      if (logicSolves(N, rows, cols)) return { pz: { N, rows, cols }, sol: g.join('') };
    }
    throw new Error('nonogram generation failed');
  }
  const lineOf = (str, N, k, isRow) => [...Array(N).keys()].map(x => str[isRow ? k * N + x : x * N + k] === '1' ? 1 : 0);
  const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
  return {
    id: 'nonogram', title: ['Nonogram', 'Malovaná křížovka'],
    blurb: ['Fill in squares to match the number clues on every row and column — a hidden picture appears. Race a friend or play solo.', 'Vybarvěte políčka podle čísel u řádků a sloupců — objeví se skrytý obrázek. Závoďte s přítelem, nebo luštěte sami.'],
    rules: ['<p>The numbers by each row and column give the lengths of the runs of filled squares in that line, in order, with at least one empty square between runs. Fill the grid so every clue is satisfied; every puzzle can be solved by pure logic. Mark squares you know are empty with a cross if it helps.</p>',
      '<p>Čísla u každého řádku a sloupce udávají délky souvislých úseků vybarvených políček v tomto řádku, popořadě, a mezi úseky je vždy aspoň jedno prázdné políčko. Vybarvěte mřížku tak, aby seděla všechna čísla; každé zadání jde vyřešit čistou logikou. Políčka, o kterých víte, že jsou prázdná, si můžete označit křížkem.</p>'],
    help: ['Tap or drag to fill squares; switch to ✕ to mark empty ones (right-click works too).', 'Klepnutím nebo tažením vybarvujete; přepnutím na ✕ označíte prázdná políčka (funguje i pravé tlačítko).'],
    diffs: { easy: { n: 5, label: '5×5' }, medium: { n: 10, label: '10×10' }, hard: { n: 12, label: '12×12' }, expert: { n: 15, label: '15×15' } },
    botSecs: { easy: 5, medium: 4, hard: 4, expert: 4 },
    gen, empty: pz => '0'.repeat(pz.N * pz.N),
    solved: (pz, sol, str) => { const N = pz.N; for (let k = 0; k < N; k++) { if (!same(clues(lineOf(str, N, k, true)), pz.rows[k])) return false; if (!same(clues(lineOf(str, N, k, false)), pz.cols[k])) return false; } return true; },
    progress: (pz, sol, str) => { let ok = 0, bad = 0, tot = 0; for (let i = 0; i < sol.length; i++) { if (sol[i] === '1') { tot++; if (str[i] === '1') ok++; } else if (str[i] === '1') bad++; } return (ok - bad) / tot; },
    botStep: (pz, sol, str) => { const todo = [...sol].map((v, i) => v === '1' && str[i] !== '1' ? i : -1).filter(i => i >= 0); if (!todo.length) return null; const i = todo[PZ.rnd(todo.length)]; return str.slice(0, i) + '1' + str.slice(i + 1); },
    render(el, o) {
      const { pz, ui } = o, N = pz.N, str = o.str;
      if (ui.pz_mode == null) ui.pz_mode = '1';
      const rowOk = k => same(clues(lineOf(str, N, k, true)), pz.rows[k]), colOk = k => same(clues(lineOf(str, N, k, false)), pz.cols[k]);
      const maxR = Math.max(...pz.rows.map(r => Math.max(1, r.length))), maxC = Math.max(...pz.cols.map(c => Math.max(1, c.length)));
      el.innerHTML = `<div class="ngwrap" style="--n:${N};--cr:${maxR};--cc:${maxC}">
        <div class="ngcorner"></div>
        <div class="ngcols">${pz.cols.map((c, k) => `<div class="${colOk(k) ? 'ok' : ''}">${(c.length ? c : [0]).map(v => `<span>${v}</span>`).join('')}</div>`).join('')}</div>
        <div class="ngrows">${pz.rows.map((r, k) => `<div class="${rowOk(k) ? 'ok' : ''}">${(r.length ? r : [0]).map(v => `<span>${v}</span>`).join('')}</div>`).join('')}</div>
        <div class="nggrid pzgrid">${[...str].map((v, i) => `<div class="ngc ${v === '1' ? 'f' : v === '2' ? 'x' : ''} ${(i % N) % 5 === 4 && i % N < N - 1 ? 'br' : ''} ${Math.floor(i / N) % 5 === 4 && Math.floor(i / N) < N - 1 ? 'bb' : ''}" data-c="${i}"></div>`).join('')}</div></div>
        ${o.live ? `<div class="row ngmode"><div class="seg"><button class="${ui.pz_mode === '1' ? 'on' : ''}" data-m="1">■ ${tr('Fill', 'Vybarvit')}</button><button class="${ui.pz_mode === '2' ? 'on' : ''}" data-m="2">✕ ${tr('Empty', 'Prázdné')}</button></div><button class="btn sm ghost" data-clear>${tr('Clear all', 'Smazat vše')}</button></div>` : ''}`;
      if (!o.live) return;
      el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { ui.pz_mode = b.dataset.m; o.rerender(); });
      el.querySelector('[data-clear]').onclick = () => o.write('0'.repeat(N * N));
      const grid = el.querySelector('.nggrid');
      let drag = null;
      const cellAt = e => { const t = document.elementFromPoint(e.clientX, e.clientY); return t && t.dataset && t.dataset.c != null && grid.contains(t) ? +t.dataset.c : null; };
      grid.oncontextmenu = e => e.preventDefault();
      grid.onpointerdown = e => {
        const i = cellAt(e); if (i == null) return; e.preventDefault(); grid.setPointerCapture(e.pointerId);
        const mode = e.button === 2 ? '2' : ui.pz_mode, a = [...str];
        drag = { val: a[i] === mode ? '0' : mode, a, line: null, start: i };
        a[i] = drag.val; grid.children[i].className = 'ngc ' + (drag.val === '1' ? 'f' : drag.val === '2' ? 'x' : '');
      };
      grid.onpointermove = e => {
        if (!drag) return; const i = cellAt(e); if (i == null) return;
        // keep a drag in one row or column
        if (drag.line == null && i !== drag.start) drag.line = Math.floor(i / N) === Math.floor(drag.start / N) ? 'r' : i % N === drag.start % N ? 'c' : null;
        if (drag.line === 'r' && Math.floor(i / N) !== Math.floor(drag.start / N)) return;
        if (drag.line === 'c' && i % N !== drag.start % N) return;
        if (drag.a[i] !== drag.val) { drag.a[i] = drag.val; grid.children[i].className = 'ngc ' + (drag.val === '1' ? 'f' : drag.val === '2' ? 'x' : ''); }
      };
      grid.onpointerup = () => { if (!drag) return; const ns = drag.a.join(''); drag = null; o.write(ns); };
    }
  };
})());

/* ===================== BINAIRO (Takuzu) ===================== */
PZ.make((() => {
  function check(g, N, i) {
    // partial checks around cell i: no three in a row, counts within N/2
    const r = Math.floor(i / N), c = i % N, v = g[i];
    for (const [dr, dc] of [[0, 1], [1, 0]]) for (let k = -2; k <= 0; k++) {
      const a = [0, 1, 2].map(t => { const y = r + dr * (k + t), x = c + dc * (k + t); return y >= 0 && y < N && x >= 0 && x < N ? g[y * N + x] : -9; });
      if (a[0] === v && a[1] === v && a[2] === v) return false;
    }
    let rc = 0, cc = 0; for (let x = 0; x < N; x++) { if (g[r * N + x] === v) rc++; if (g[x * N + c] === v) cc++; }
    return rc <= N / 2 && cc <= N / 2;
  }
  const lineKey = (g, N, k, row) => [...Array(N).keys()].map(x => g[row ? k * N + x : x * N + k]).join('');
  function uniqueLines(g, N) {
    const rs = new Set(), cs = new Set();
    for (let k = 0; k < N; k++) { const r = lineKey(g, N, k, true), c = lineKey(g, N, k, false); if (!r.includes('-1') && rs.has(r)) return false; if (!c.includes('-1') && cs.has(c)) return false; rs.add(r); cs.add(c); }
    return true;
  }
  function fill(N) {
    // all balanced rows without three alike, then stack them so columns obey the same rules
    const rows = [];
    for (let m = 0; m < 1 << N; m++) { const r = [...Array(N).keys()].map(k => (m >> k) & 1); if (r.filter(Boolean).length !== N / 2) continue; let ok = true; for (let k = 2; k < N; k++) if (r[k] === r[k - 1] && r[k] === r[k - 2]) { ok = false; break; } if (ok) rows.push(r); }
    for (let attempt = 0; attempt < 50; attempt++) {
      const pick = [], used = new Set(); let tries = 0;
      const colOk = () => { const R = pick.length; for (let c = 0; c < N; c++) { let ones = 0; for (let r = 0; r < R; r++) ones += pick[r][c]; if (ones > N / 2 || R - ones > N / 2) return false; if (R >= 3 && pick[R - 1][c] === pick[R - 2][c] && pick[R - 1][c] === pick[R - 3][c]) return false; } return true; };
      const rec = () => {
        if (pick.length === N) { const cols = new Set([...Array(N).keys()].map(c => pick.map(r => r[c]).join(''))); return cols.size === N; }
        if (tries++ > 4000) return false;
        for (const k of PZ.shuf([...Array(rows.length).keys()]).slice(0, 40)) { if (used.has(k)) continue; pick.push(rows[k]); used.add(k); if (colOk() && rec()) return true; pick.pop(); used.delete(k); }
        return false;
      };
      if (rec()) return pick.flat();
    }
    throw new Error('binairo fill failed');
  }
  // propagate forced cells, then branch; counts solutions up to `limit`
  function count(g0, N, limit, budget = { n: 20000 }) {
    let found = 0;
    const rec = g => {
      if (found >= limit || budget.n-- < 0) return;
      for (let changed = true; changed;) {
        changed = false;
        for (let i = 0; i < N * N; i++) if (g[i] === -1) {
          const ok = [0, 1].filter(v => { g[i] = v; const r = check(g, N, i); g[i] = -1; return r; });
          if (!ok.length) return;
          if (ok.length === 1) { g[i] = ok[0]; changed = true; }
        }
      }
      const i = g.indexOf(-1);
      if (i < 0) { if (uniqueLines(g, N)) found++; return; }
      for (const v of [0, 1]) { const h = g.slice(); h[i] = v; rec(h); if (found >= limit) return; }
    };
    rec(g0.slice());
    return budget.n < 0 ? 2 : found;
  }
  function gen(diff, { n: N, keep }) {
    const sol = fill(N), g = sol.slice(), t0 = Date.now(); let givens = N * N;
    for (const i of PZ.shuf([...Array(N * N).keys()])) {
      if (givens <= Math.round(N * N * keep) || Date.now() - t0 > 700) break;
      const v = g[i]; g[i] = -1;
      if (count(g, N, 2, { n: 3000 }) !== 1) g[i] = v; else givens--;
    }
    return { pz: { N, given: g.map(v => v < 0 ? '.' : v).join('') }, sol: sol.join('') };
  }
  return {
    id: 'binairo', title: ['Binairo', 'Binairo'],
    blurb: ['Fill the grid with noughts and ones: no three alike in a row, equal numbers in every line, no two lines the same.', 'Doplňte mřížku nulami a jedničkami: nikdy tři stejné vedle sebe, v každé řadě stejný počet a žádné dvě řady stejné.'],
    rules: ['<p>Put a 0 or a 1 in every square. No more than two of the same digit may sit next to each other in a row or column; every row and column holds as many 0s as 1s; and no two rows (or two columns) may be identical. Every puzzle has exactly one solution.</p>',
      '<p>Do každého políčka patří 0, nebo 1. V řádku ani sloupci nesmí být vedle sebe víc než dvě stejné číslice; každý řádek i sloupec obsahuje stejně nul jako jedniček; a žádné dva řádky (ani dva sloupce) nesmí být stejné. Každé zadání má právě jedno řešení.</p>'],
    help: ['Tap a square to cycle 0 → 1 → empty (right-click goes backwards).', 'Klepnutím měníte 0 → 1 → prázdné (pravé tlačítko obráceně).'],
    diffs: { easy: { n: 6, keep: .45, label: '6×6' }, medium: { n: 8, keep: .38, label: '8×8' }, hard: { n: 10, keep: .3, label: '10×10' }, expert: { n: 12, keep: .2, label: '12×12' } },
    botSecs: { easy: 5, medium: 5, hard: 5, expert: 5 },
    gen, empty: pz => pz.given,
    solved: (pz, sol, str) => str === sol,
    progress: (pz, sol, str) => { let ok = 0, tot = 0; for (let i = 0; i < sol.length; i++) if (pz.given[i] === '.') { tot++; if (str[i] === sol[i]) ok++; } return ok / tot; },
    botStep: (pz, sol, str) => { const todo = [...str].map((v, i) => v !== sol[i] ? i : -1).filter(i => i >= 0); if (!todo.length) return null; const i = todo[PZ.rnd(todo.length)]; return str.slice(0, i) + sol[i] + str.slice(i + 1); },
    render(el, o) {
      const { pz } = o, N = pz.N, str = o.str, g = [...str].map(v => v === '.' ? -1 : +v);
      const bad = new Set();
      for (let i = 0; i < N * N; i++) if (g[i] >= 0 && !check(g, N, i)) bad.add(i);
      for (let k = 0; k < N; k++) for (let j = k + 1; j < N; j++) {
        const a = lineKey(g, N, k, true), b = lineKey(g, N, j, true); if (!a.includes('-1') && a === b) for (let x = 0; x < N; x++) { bad.add(k * N + x); bad.add(j * N + x); }
        const c = lineKey(g, N, k, false), d = lineKey(g, N, j, false); if (!c.includes('-1') && c === d) for (let x = 0; x < N; x++) { bad.add(x * N + k); bad.add(x * N + j); }
      }
      el.innerHTML = `<div class="bngrid pzgrid" style="--n:${N}">${[...str].map((v, i) => `<button class="bnc ${pz.given[i] !== '.' ? 'given' : ''} ${v === '0' ? 'z' : v === '1' ? 'o' : ''} ${bad.has(i) ? 'bad' : ''}" data-c="${i}" ${pz.given[i] !== '.' || !o.live ? 'disabled' : ''}>${v === '.' ? '' : v}</button>`).join('')}</div>`;
      if (!o.live) return;
      const cyc = (i, back) => { const v = str[i], nx = back ? { '.': '1', '1': '0', '0': '.' }[v] : { '.': '0', '0': '1', '1': '.' }[v]; o.write(str.slice(0, i) + nx + str.slice(i + 1)); };
      el.querySelectorAll('[data-c]').forEach(b => { b.onclick = () => cyc(+b.dataset.c); b.oncontextmenu = e => { e.preventDefault(); cyc(+b.dataset.c, true); }; });
    }
  };
})());

/* ===================== FUTOSHIKI ===================== */
PZ.make((() => {
  // h[r*(N-1)+c]: relation between (r,c) and (r,c+1); v[r*N+c]: between (r,c) and (r+1,c); '<', '>' or ''
  function count(N, giv, h, v, limit, budget = { n: 200000 }) {
    const g = giv.slice(); let found = 0;
    const okAt = (i, d) => {
      const r = Math.floor(i / N), c = i % N;
      for (let x = 0; x < N; x++) { if (x !== c && g[r * N + x] === d) return false; if (x !== r && g[x * N + c] === d) return false; }
      const rel = (a, b, op) => !a || !b || (op === '<' ? a < b : op === '>' ? a > b : true);
      if (c > 0 && !rel(g[i - 1], d, h[r * (N - 1) + c - 1])) return false;
      if (c < N - 1 && !rel(d, g[i + 1], h[r * (N - 1) + c])) return false;
      if (r > 0 && !rel(g[i - N], d, v[(r - 1) * N + c])) return false;
      if (r < N - 1 && !rel(d, g[i + N], v[r * N + c])) return false;
      return true;
    };
    const rec = () => {
      if (found >= limit || budget.n-- < 0) return;
      let best = -1, bc = null;
      for (let i = 0; i < N * N; i++) if (!g[i]) { const c = []; for (let d = 1; d <= N; d++) if (okAt(i, d)) c.push(d); if (!c.length) return; if (!bc || c.length < bc.length) { best = i; bc = c; if (c.length === 1) break; } }
      if (best < 0) { found++; return; }
      for (const d of bc) { g[best] = d; rec(); g[best] = 0; if (found >= limit) return; }
    };
    rec(); return budget.n < 0 ? 2 : found;
  }
  function gen(diff, { n: N, signs }) {
    for (let t = 0; t < 60; t++) {
      const L = PZ.latin(N), sol = L.flat();
      const h = [], v = [];
      for (let r = 0; r < N; r++) for (let c = 0; c < N - 1; c++) h.push(sol[r * N + c] < sol[r * N + c + 1] ? '<' : '>');
      for (let r = 0; r < N - 1; r++) for (let c = 0; c < N; c++) v.push(sol[r * N + c] < sol[(r + 1) * N + c] ? '<' : '>');
      // keep a share of the signs, then add givens until the solution is unique
      const hs = h.map(x => PZ.rnd(100) < signs ? x : ''), vs = v.map(x => PZ.rnd(100) < signs ? x : '');
      const giv = Array(N * N).fill(0);
      let order = PZ.shuf([...Array(N * N).keys()]), k = 0, cnt;
      while ((cnt = count(N, giv, hs, vs, 2, { n: 20000 })) !== 1 && k < order.length) { giv[order[k]] = sol[order[k]]; k++; }
      if (cnt !== 1) continue;
      // then try to remove givens and signs while staying unique
      const t0 = Date.now();
      for (const i of PZ.shuf([...Array(N * N).keys()])) if (giv[i] && Date.now() - t0 < 600) { const x = giv[i]; giv[i] = 0; if (count(N, giv, hs, vs, 2, { n: 20000 }) !== 1) giv[i] = x; }
      return { pz: { N, given: giv.join(''), h: hs, v: vs }, sol: sol.join('') };
    }
    throw new Error('futoshiki failed');
  }
  const valid = (pz, str) => { const N = pz.N, g = [...str].map(Number); if (g.includes(0)) return false;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { const i = r * N + c; for (let x = c + 1; x < N; x++) if (g[r * N + x] === g[i]) return false; for (let x = r + 1; x < N; x++) if (g[x * N + c] === g[i]) return false;
      if (c < N - 1) { const op = pz.h[r * (N - 1) + c]; if (op === '<' && !(g[i] < g[i + 1]) || op === '>' && !(g[i] > g[i + 1])) return false; }
      if (r < N - 1) { const op = pz.v[r * N + c]; if (op === '<' && !(g[i] < g[i + N]) || op === '>' && !(g[i] > g[i + N])) return false; } }
    return true; };
  return {
    id: 'futoshiki', title: ['Futoshiki', 'Futoshiki'],
    blurb: ['A small Latin square with "greater than" signs between some squares. Quick, tricky and very satisfying.', 'Malý latinský čtverec se znaménky „větší než“ mezi některými políčky. Rychlé, záludné a moc příjemné.'],
    rules: ['<p>Fill the grid so every row and every column contains each number from 1 to N exactly once, and every inequality sign between two squares holds (the sign points at the smaller number). Every puzzle has exactly one solution.</p>',
      '<p>Doplňte mřížku tak, aby každý řádek i sloupec obsahoval každé číslo od 1 do N právě jednou a platila všechna znaménka nerovnosti mezi políčky (hrot ukazuje na menší číslo). Každé zadání má právě jedno řešení.</p>'],
    help: ['Tap a square, then a number (or type it).', 'Klepněte na políčko a pak na číslo (nebo ho napište).'],
    diffs: { easy: { n: 4, signs: 45, label: '4×4' }, medium: { n: 5, signs: 40, label: '5×5' }, hard: { n: 6, signs: 35, label: '6×6' }, expert: { n: 7, signs: 30, label: '7×7' } },
    botSecs: { easy: 6, medium: 7, hard: 8, expert: 9 },
    gen, empty: pz => pz.given,
    solved: (pz, sol, str) => valid(pz, str),
    progress: (pz, sol, str) => { let ok = 0, tot = 0; for (let i = 0; i < sol.length; i++) if (pz.given[i] === '0') { tot++; if (str[i] === sol[i]) ok++; } return ok / tot; },
    botStep: (pz, sol, str) => { const todo = [...str].map((v, i) => v !== sol[i] ? i : -1).filter(i => i >= 0); if (!todo.length) return null; const i = todo[PZ.rnd(todo.length)]; return str.slice(0, i) + sol[i] + str.slice(i + 1); },
    render(el, o) {
      const { pz, ui } = o, N = pz.N, g = [...o.str].map(Number), sel = ui.pz_sel;
      const dup = i => g[i] && [...Array(N).keys()].some(x => { const r = Math.floor(i / N), c = i % N; return (x !== c && g[r * N + x] === g[i]) || (x !== r && g[x * N + c] === g[i]); });
      const relBad = (a, b, op) => g[a] && g[b] && op && !(op === '<' ? g[a] < g[b] : g[a] > g[b]);
      let html = '';
      for (let r = 0; r < 2 * N - 1; r++) for (let c = 0; c < 2 * N - 1; c++) {
        if (r % 2 === 0 && c % 2 === 0) { const i = (r / 2) * N + c / 2; html += `<button class="fsc ${pz.given[i] !== '0' ? 'given' : 'mine'} ${sel === i ? 'sel' : ''} ${dup(i) ? 'bad' : ''}" data-i="${i}">${g[i] || ''}</button>`; }
        else if (r % 2 === 0) { const rr = r / 2, cc = (c - 1) / 2, op = pz.h[rr * (N - 1) + cc]; html += `<span class="fss ${relBad(rr * N + cc, rr * N + cc + 1, op) ? 'bad' : ''}">${op === '<' ? '‹' : op === '>' ? '›' : ''}</span>`; }
        else if (c % 2 === 0) { const rr = (r - 1) / 2, cc = c / 2, op = pz.v[rr * N + cc]; html += `<span class="fss ${relBad(rr * N + cc, (rr + 1) * N + cc, op) ? 'bad' : ''}">${op === '<' ? '˄' : op === '>' ? '˅' : ''}</span>`; }
        else html += '<span></span>';
      }
      el.innerHTML = `<div class="fsgrid pzgrid" style="--n:${N}">${html}</div>${o.live ? PZ.padHTML(N) : ''}`;
      if (!o.live) return;
      const cells = [...pz.given].map((v, i) => v === '0' ? i : -1).filter(i => i >= 0);
      PZ.numberInput(el, { N, cells, cols: N, ui, rerender: o.rerender, get: i => g[i], set: (i, d) => o.write(o.str.slice(0, i) + d + o.str.slice(i + 1)) });
    }
  };
})());

/* ===================== KENKEN (Calcudoku) ===================== */
PZ.make((() => {
  const evalCage = (op, vals) => op === '+' ? vals.reduce((a, b) => a + b, 0) : op === '×' ? vals.reduce((a, b) => a * b, 1) : op === '−' ? Math.abs(vals[0] - vals[1]) : op === '÷' ? Math.max(...vals) / Math.min(...vals) : vals[0];
  function cagesFor(N, sol) {
    const owner = Array(N * N).fill(-1), cages = [];
    for (const start of PZ.shuf([...Array(N * N).keys()])) {
      if (owner[start] >= 0) continue;
      const size = [1, 2, 2, 2, 3, 3, 3, 4][PZ.rnd(8)], cells = [start]; owner[start] = cages.length;
      while (cells.length < size) {
        const nb = []; cells.forEach(i => { const r = Math.floor(i / N), c = i % N; [[0, 1], [1, 0], [0, -1], [-1, 0]].forEach(([a, b]) => { const y = r + a, x = c + b; if (y >= 0 && y < N && x >= 0 && x < N && owner[y * N + x] < 0) nb.push(y * N + x); }); });
        if (!nb.length) break; const k = nb[PZ.rnd(nb.length)]; owner[k] = cages.length; cells.push(k);
      }
      const vals = cells.map(i => sol[i]);
      let op;
      if (cells.length === 1) op = '';
      else if (cells.length === 2) { const a = Math.max(...vals), b = Math.min(...vals); const ops = ['−', '+', '×']; if (a % b === 0) ops.push('÷', '÷'); op = ops[PZ.rnd(ops.length)]; }
      else op = PZ.rnd(2) ? '+' : '×';
      cages.push({ cells, op, t: evalCage(op, vals) });
    }
    return cages;
  }
  function count(N, cages, limit, budget = { n: 150000 }) {
    const g = Array(N * N).fill(0), cageOf = Array(N * N);
    cages.forEach((cg, k) => cg.cells.forEach(i => cageOf[i] = k));
    let found = 0;
    const cageOk = k => { const cg = cages[k], vals = cg.cells.map(i => g[i]), filled = vals.filter(Boolean);
      if (filled.length < vals.length) { if (cg.op === '+') return filled.reduce((a, b) => a + b, 0) < cg.t; if (cg.op === '×') return cg.t % filled.reduce((a, b) => a * b, 1) === 0; return true; }
      return evalCage(cg.op, vals) === cg.t; };
    const okAt = (i, d) => { const r = Math.floor(i / N), c = i % N; for (let x = 0; x < N; x++) { if (g[r * N + x] === d || g[x * N + c] === d) return false; } g[i] = d; const ok = cageOk(cageOf[i]); g[i] = 0; return ok; };
    const rec = () => {
      if (found >= limit || budget.n-- < 0) return;
      let best = -1, bc = null;
      for (let i = 0; i < N * N; i++) if (!g[i]) { const c = []; for (let d = 1; d <= N; d++) if (okAt(i, d)) c.push(d); if (!c.length) return; if (!bc || c.length < bc.length) { best = i; bc = c; if (c.length === 1) break; } }
      if (best < 0) { found++; return; }
      for (const d of bc) { g[best] = d; rec(); g[best] = 0; if (found >= limit) return; }
    };
    rec(); return budget.n < 0 ? 2 : found;
  }
  function gen(diff, { n: N }) {
    let last = null;
    for (let t = 0; t < 120; t++) {
      const sol = PZ.latin(N).flat(), cages = cagesFor(N, sol);
      last = { pz: { N, cages }, sol: sol.join('') };
      if (count(N, cages, 2) === 1) return last;
    }
    return last; // checked by the rules, not the stored answer, so any valid filling still wins
  }
  const valid = (pz, str) => { const N = pz.N, g = [...str].map(Number); if (g.includes(0)) return false;
    for (let k = 0; k < N; k++) { if (new Set(g.slice(k * N, k * N + N)).size < N) return false; if (new Set([...Array(N).keys()].map(r => g[r * N + k])).size < N) return false; }
    return pz.cages.every(cg => evalCage(cg.op, cg.cells.map(i => g[i])) === cg.t); };
  return {
    id: 'kenken', title: ['KenKen', 'KenKen'],
    blurb: ['A Latin square split into cages; each cage shows a target and an operation. Arithmetic meets logic.', 'Latinský čtverec rozdělený do klecí; u každé je výsledek a početní operace. Počty a logika v jednom.'],
    rules: ['<p>Fill the grid so every row and column contains each number from 1 to N exactly once. The numbers in each outlined cage must combine to the target using the operation shown (for − and ÷, take the larger number first). A cage with no operation simply holds that number.</p>',
      '<p>Doplňte mřížku tak, aby každý řádek i sloupec obsahoval každé číslo od 1 do N právě jednou. Čísla v každé ohraničené kleci musí dát pomocí uvedené operace zadaný výsledek (u − a ÷ se začíná větším číslem). Klec bez operace prostě obsahuje dané číslo.</p>'],
    help: ['Tap a square, then a number (or type it).', 'Klepněte na políčko a pak na číslo (nebo ho napište).'],
    diffs: { easy: { n: 4, label: '4×4' }, medium: { n: 5, label: '5×5' }, hard: { n: 6, label: '6×6' }, expert: { n: 7, label: '7×7' } },
    botSecs: { easy: 7, medium: 8, hard: 9, expert: 10 },
    gen, empty: pz => '0'.repeat(pz.N * pz.N),
    solved: (pz, sol, str) => valid(pz, str),
    progress: (pz, sol, str) => [...str].filter((v, i) => v === sol[i]).length / sol.length,
    botStep: (pz, sol, str) => { const todo = [...str].map((v, i) => v !== sol[i] ? i : -1).filter(i => i >= 0); if (!todo.length) return null; const i = todo[PZ.rnd(todo.length)]; return str.slice(0, i) + sol[i] + str.slice(i + 1); },
    render(el, o) {
      const { pz, ui } = o, N = pz.N, g = [...o.str].map(Number), sel = ui.pz_sel, cageOf = Array(N * N);
      pz.cages.forEach((cg, k) => cg.cells.forEach(i => cageOf[i] = k));
      const dup = i => g[i] && [...Array(N).keys()].some(x => { const r = Math.floor(i / N), c = i % N; return (x !== c && g[r * N + x] === g[i]) || (x !== r && g[x * N + c] === g[i]); });
      const cageBad = k => { const cg = pz.cages[k], v = cg.cells.map(i => g[i]); return !v.includes(0) && evalCage(cg.op, v) !== cg.t; };
      el.innerHTML = `<div class="kkgrid pzgrid" style="--n:${N}">${g.map((v, i) => { const r = Math.floor(i / N), c = i % N, k = cageOf[i], cg = pz.cages[k];
        const b = [r === 0 || cageOf[i - N] !== k, c === N - 1 || cageOf[i + 1] !== k, r === N - 1 || cageOf[i + N] !== k, c === 0 || cageOf[i - 1] !== k];
        const lab = cg.cells.reduce((a, b) => Math.min(a, b)) === i ? `<small class="kkl">${cg.t}${cg.op}</small>` : '';
        return `<button class="kkc ${sel === i ? 'sel' : ''} ${dup(i) || cageBad(k) ? 'bad' : ''}" style="border-width:${b.map(x => x ? '3px' : '1px').join(' ')}" data-i="${i}">${lab}${v || ''}</button>`; }).join('')}</div>${o.live ? PZ.padHTML(N) : ''}`;
      if (!o.live) return;
      PZ.numberInput(el, { N, cells: [...Array(N * N).keys()], cols: N, ui, rerender: o.rerender, get: i => g[i], set: (i, d) => o.write(o.str.slice(0, i) + d + o.str.slice(i + 1)) });
    }
  };
})());

/* ===================== KAKURO ===================== */
PZ.make((() => {
  // layout: black cells hold clues; white runs (2–9 long) need distinct digits summing to the clue
  function layout(N) {
    for (let t = 0; t < 400; t++) {
      const black = Array(N * N).fill(false);
      for (let i = 0; i < N; i++) { black[i] = true; black[i * N] = true; }
      for (let i = 0; i < N * N; i++) { const r = Math.floor(i / N), c = i % N; if (r && c && PZ.rnd(100) < 22) { black[i] = true; black[(N - r) * N + (N - c)] = true; } }
      // no runs of length 1
      for (let pass = 0; pass < 4; pass++) for (let i = 0; i < N * N; i++) {
        if (black[i]) continue; const r = Math.floor(i / N), c = i % N;
        const h = (c > 0 && !black[i - 1]) || (c < N - 1 && !black[i + 1]), v = (r > 0 && !black[i - N]) || (r < N - 1 && !black[i + N]);
        if (!h || !v) black[i] = true;
      }
      // runs no longer than 9, white cells connected, enough white
      let longest = 0;
      for (let r = 0; r < N; r++) { let run = 0; for (let c = 0; c < N; c++) { run = black[r * N + c] ? 0 : run + 1; longest = Math.max(longest, run); } }
      for (let c = 0; c < N; c++) { let run = 0; for (let r = 0; r < N; r++) { run = black[r * N + c] ? 0 : run + 1; longest = Math.max(longest, run); } }
      const whites = [...Array(N * N).keys()].filter(i => !black[i]);
      if (longest > 9 || whites.length < (N - 1) * (N - 1) * 0.55) continue;
      const seen = new Set([whites[0]]), st = [whites[0]];
      while (st.length) { const i = st.pop(), r = Math.floor(i / N), c = i % N; [[0, 1], [1, 0], [0, -1], [-1, 0]].forEach(([a, b]) => { const y = r + a, x = c + b, j = y * N + x; if (y >= 0 && y < N && x >= 0 && x < N && !black[j] && !seen.has(j)) { seen.add(j); st.push(j); } }); }
      if (seen.size === whites.length) return black;
    }
    return null;
  }
  function runs(N, black) {
    const list = [], runOf = [...Array(N * N)].map(() => []);
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      const i = r * N + c; if (!black[i]) continue;
      if (c + 1 < N && !black[i + 1]) { const cells = []; for (let x = c + 1; x < N && !black[r * N + x]; x++) cells.push(r * N + x); cells.forEach(j => runOf[j].push(list.length)); list.push({ clue: i, dir: 'r', cells }); }
      if (r + 1 < N && !black[i + N]) { const cells = []; for (let y = r + 1; y < N && !black[y * N + c]; y++) cells.push(y * N + c); cells.forEach(j => runOf[j].push(list.length)); list.push({ clue: i, dir: 'd', cells }); }
    }
    return { list, runOf };
  }
  function count(N, black, R, sums, limit, budget = { n: 60000 }, fillMode) {
    const g = Array(N * N).fill(0), whites = [...Array(N * N).keys()].filter(i => !black[i]);
    let found = 0, first = null;
    const okAt = (i, d) => R.runOf[i].every(k => { const run = R.list[k]; let sum = d, empty = 0; for (const j of run.cells) { if (j === i) continue; if (g[j] === d) return false; if (g[j]) sum += g[j]; else empty++; }
      if (!sums) return true; const t = sums[k]; if (!empty) return sum === t;
      // remaining cells need at least 1+2+… and at most 9+8+…
      let lo = 0, hi = 0; for (let e = 0; e < empty; e++) { lo += e + 1; hi += 9 - e; } return sum + lo <= t && sum + hi >= t; });
    const rec = () => {
      if (found >= limit || budget.n-- < 0) return;
      let best = -1, bc = null;
      for (const i of whites) if (!g[i]) { const c = []; for (let d = 1; d <= 9; d++) if (okAt(i, d)) c.push(d); if (!c.length) return; if (!bc || c.length < bc.length) { best = i; bc = c; if (c.length === 1) break; } }
      if (best < 0) { found++; if (!first) first = g.slice(); return; }
      if (fillMode) PZ.shuf(bc);
      for (const d of bc) { g[best] = d; rec(); g[best] = 0; if (found >= limit) return; }
    };
    rec(); return { n: budget.n < 0 ? 2 : found, first };
  }
  function gen(diff, { n: N }) {
    let last = null; const t0 = Date.now();
    for (let t = 0; t < 80 && (!last || Date.now() - t0 < 1200); t++) {
      const black = layout(N); if (!black) continue;
      const R = runs(N, black);
      const f = count(N, black, R, null, 1, { n: 40000 }, true); if (!f.first) continue;
      const sol = f.first, sums = R.list.map(run => run.cells.reduce((a, j) => a + sol[j], 0));
      last = { pz: { N, black: black.map(b => b ? 1 : 0).join(''), runs: R.list.map((run, k) => ({ clue: run.clue, dir: run.dir, cells: run.cells, t: sums[k] })) }, sol: sol.join('') };
      if (count(N, black, R, sums, 2, { n: 15000 }).n === 1) return last;
    }
    return last;
  }
  const valid = (pz, str) => pz.runs.every(run => { const v = run.cells.map(j => +str[j]); return !v.includes(0) && new Set(v).size === v.length && v.reduce((a, b) => a + b, 0) === run.t; });
  return {
    id: 'kakuro', title: ['Kakuro', 'Kakuro'],
    blurb: ['A crossword with numbers: fill each run with different digits that add up to its clue.', 'Křížovka z čísel: každý úsek vyplňte různými číslicemi, které dají součet z nápovědy.'],
    rules: ['<p>Fill every white square with a digit from 1 to 9. Each across or down run must add up to the clue at its start (the number above the diagonal is for the run to the right, the one below for the run downward), and no digit may repeat within a run.</p>',
      '<p>Do každého bílého políčka napište číslici od 1 do 9. Každý vodorovný i svislý úsek musí dát součet uvedený na jeho začátku (číslo nad úhlopříčkou platí pro úsek doprava, číslo pod ní pro úsek dolů) a v jednom úseku se žádná číslice nesmí opakovat.</p>'],
    help: ['Tap a square, then a digit (or type it).', 'Klepněte na políčko a pak na číslici (nebo ji napište).'],
    diffs: { easy: { n: 6, label: '5×5' }, medium: { n: 8, label: '7×7' }, hard: { n: 10, label: '9×9' }, expert: { n: 12, label: '11×11' } },
    botSecs: { easy: 7, medium: 7, hard: 7, expert: 7 },
    gen, empty: pz => '0'.repeat(pz.N * pz.N),
    solved: (pz, sol, str) => valid(pz, str),
    progress: (pz, sol, str) => { let ok = 0, tot = 0; for (let i = 0; i < sol.length; i++) if (pz.black[i] === '0') { tot++; if (str[i] === sol[i]) ok++; } return ok / tot; },
    botStep: (pz, sol, str) => { const todo = [...str].map((v, i) => pz.black[i] === '0' && v !== sol[i] ? i : -1).filter(i => i >= 0); if (!todo.length) return null; const i = todo[PZ.rnd(todo.length)]; return str.slice(0, i) + sol[i] + str.slice(i + 1); },
    render(el, o) {
      const { pz, ui } = o, N = pz.N, g = [...o.str].map(Number), sel = ui.pz_sel;
      const clue = {}; pz.runs.forEach(run => { (clue[run.clue] = clue[run.clue] || {})[run.dir] = run; });
      const badRun = run => { const v = run.cells.map(j => g[j]), f = v.filter(Boolean); return new Set(f).size < f.length || (!v.includes(0) && f.reduce((a, b) => a + b, 0) !== run.t) || f.reduce((a, b) => a + b, 0) > run.t; };
      const bad = new Set(); pz.runs.forEach(run => { if (badRun(run)) run.cells.forEach(j => bad.add(j)); });
      el.innerHTML = `<div class="kagrid pzgrid" style="--n:${N}">${g.map((v, i) => pz.black[i] === '1'
        ? `<div class="kab">${clue[i] ? `${clue[i].r ? `<span class="kar">${clue[i].r.t}</span>` : ''}${clue[i].d ? `<span class="kad">${clue[i].d.t}</span>` : ''}` : ''}</div>`
        : `<button class="kaw ${sel === i ? 'sel' : ''} ${bad.has(i) ? 'bad' : ''}" data-i="${i}">${v || ''}</button>`).join('')}</div>${o.live ? PZ.padHTML(9) : ''}`;
      if (!o.live) return;
      PZ.numberInput(el, { N: 9, cells: [...pz.black].map((b, i) => b === '0' ? i : -1).filter(i => i >= 0), cols: N, ui, rerender: o.rerender, get: i => g[i], set: (i, d) => o.write(o.str.slice(0, i) + d + o.str.slice(i + 1)) });
    }
  };
})());

/* ===================== STAR BATTLE ===================== */
PZ.make((() => {
  function count(N, reg, limit, budget = { n: 200000 }) {
    const col = Array(N).fill(false), rg = Array(N).fill(false), pos = []; let found = 0, first = null;
    const rec = r => {
      if (found >= limit || budget.n-- < 0) return;
      if (r === N) { found++; if (!first) first = pos.slice(); return; }
      for (let c = 0; c < N; c++) {
        const k = reg[r * N + c];
        if (col[c] || rg[k] || (r > 0 && Math.abs(pos[r - 1] - c) <= 1)) continue;
        col[c] = rg[k] = true; pos.push(c); rec(r + 1); pos.pop(); col[c] = rg[k] = false;
        if (found >= limit) return;
      }
    };
    rec(0); return { n: budget.n < 0 ? 2 : found, first };
  }
  function gen(diff, { n: N }) {
    let last = null; const t0 = Date.now();
    for (let t = 0; t < 2000 && (!last || Date.now() - t0 < 1500); t++) {
      // stars: one per row and column, never touching
      let perm = null;
      for (let k = 0; k < 200 && !perm; k++) { const p = PZ.shuf([...Array(N).keys()]); if (p.every((c, r) => !r || Math.abs(c - p[r - 1]) > 1)) perm = p; }
      if (!perm) continue;
      // grow one region around each star
      const reg = Array(N * N).fill(-1), front = [];
      perm.forEach((c, r) => { reg[r * N + c] = r; front.push(r * N + c); });
      let left = N * N - N;
      while (left) {
        const i = front[PZ.rnd(front.length)], r = Math.floor(i / N), c = i % N;
        const nb = [[0, 1], [1, 0], [0, -1], [-1, 0]].map(([a, b]) => [r + a, c + b]).filter(([y, x]) => y >= 0 && y < N && x >= 0 && x < N && reg[y * N + x] < 0);
        if (!nb.length) { front.splice(front.indexOf(i), 1); continue; }
        const [y, x] = nb[PZ.rnd(nb.length)]; reg[y * N + x] = reg[i]; front.push(y * N + x); left--;
      }
      const sol = Array(N * N).fill('.'); perm.forEach((c, r) => sol[r * N + c] = '*');
      last = { pz: { N, reg }, sol: sol.join('') };
      if (count(N, reg, 2).n === 1) return last;
    }
    return last;
  }
  const valid = (pz, str) => { const N = pz.N, stars = [...str].map((v, i) => v === '*' ? i : -1).filter(i => i >= 0); if (stars.length !== N) return false;
    const rows = new Set(stars.map(i => Math.floor(i / N))), cols = new Set(stars.map(i => i % N)), regs = new Set(stars.map(i => pz.reg[i]));
    if (rows.size !== N || cols.size !== N || regs.size !== N) return false;
    return stars.every(a => stars.every(b => a === b || Math.max(Math.abs(Math.floor(a / N) - Math.floor(b / N)), Math.abs(a % N - b % N)) > 1)); };
  const HUE = [12, 48, 95, 150, 190, 215, 255, 290, 330, 70, 120, 170];
  return {
    id: 'starbattle', title: ['Star Battle', 'Hvězdná bitva'],
    blurb: ['Place one star in every row, column and region — and no two stars may touch, not even diagonally.', 'Umístěte jednu hvězdu do každého řádku, sloupce i oblasti — a žádné dvě hvězdy se nesmí dotýkat, ani úhlopříčně.'],
    rules: ['<p>Place stars so that every row, every column and every coloured region contains exactly one star. Stars may not touch each other, not even at a corner. Every puzzle has exactly one solution. Dots are just your own notes for squares that can\'t hold a star.</p>',
      '<p>Rozmístěte hvězdy tak, aby každý řádek, každý sloupec i každá barevná oblast obsahovaly právě jednu hvězdu. Hvězdy se nesmí dotýkat, ani rohem. Každé zadání má právě jedno řešení. Tečky jsou jen vaše poznámky pro políčka, kde hvězda být nemůže.</p>'],
    help: ['Tap: star → dot → empty (right-click places a dot).', 'Klepnutí: hvězda → tečka → prázdné (pravé tlačítko dá tečku).'],
    diffs: { easy: { n: 5, label: '5×5' }, medium: { n: 6, label: '6×6' }, hard: { n: 8, label: '8×8' }, expert: { n: 10, label: '10×10' } },
    botSecs: { easy: 12, medium: 14, hard: 16, expert: 18 },
    gen, empty: pz => '.'.repeat(pz.N * pz.N),
    solved: (pz, sol, str) => valid(pz, str),
    progress: (pz, sol, str) => { let ok = 0, bad = 0; for (let i = 0; i < sol.length; i++) if (str[i] === '*') { if (sol[i] === '*') ok++; else bad++; } return (ok - bad) / pz.N; },
    botStep: (pz, sol, str) => { const todo = [...sol].map((v, i) => v === '*' && str[i] !== '*' ? i : -1).filter(i => i >= 0); if (!todo.length) return null; const i = todo[PZ.rnd(todo.length)]; return str.slice(0, i) + '*' + str.slice(i + 1); },
    render(el, o) {
      const { pz } = o, N = pz.N, str = o.str, stars = [...str].map((v, i) => v === '*' ? i : -1).filter(i => i >= 0);
      const bad = new Set();
      stars.forEach(a => stars.forEach(b => { if (a !== b && (Math.floor(a / N) === Math.floor(b / N) || a % N === b % N || pz.reg[a] === pz.reg[b] || Math.max(Math.abs(Math.floor(a / N) - Math.floor(b / N)), Math.abs(a % N - b % N)) <= 1)) { bad.add(a); bad.add(b); } }));
      el.innerHTML = `<div class="sbgrid pzgrid" style="--n:${N}">${[...str].map((v, i) => { const r = Math.floor(i / N), c = i % N, k = pz.reg[i];
        const b = [r === 0 || pz.reg[i - N] !== k, c === N - 1 || pz.reg[i + 1] !== k, r === N - 1 || pz.reg[i + N] !== k, c === 0 || pz.reg[i - 1] !== k];
        return `<button class="sbc ${bad.has(i) ? 'bad' : ''}" style="--h:${HUE[k % HUE.length]};border-width:${b.map(x => x ? '3px' : '1px').join(' ')}" data-c="${i}" ${o.live ? '' : 'disabled'}>${v === '*' ? '★' : v === 'x' ? '·' : ''}</button>`; }).join('')}</div>`;
      if (!o.live) return;
      const set = (i, v) => o.write(str.slice(0, i) + v + str.slice(i + 1));
      el.querySelectorAll('[data-c]').forEach(b => { const i = +b.dataset.c; b.onclick = () => set(i, { '.': '*', '*': 'x', x: '.' }[str[i]]); b.oncontextmenu = e => { e.preventDefault(); set(i, str[i] === 'x' ? '.' : 'x'); }; });
    }
  };
})());

/* ===================== HITORI ===================== */
PZ.make((() => {
  const nbs = (N, i) => { const r = Math.floor(i / N), c = i % N; return [[0, 1], [1, 0], [0, -1], [-1, 0]].map(([a, b]) => [r + a, c + b]).filter(([y, x]) => y >= 0 && y < N && x >= 0 && x < N).map(([y, x]) => y * N + x); };
  const connected = (N, shaded) => { const start = shaded.indexOf(false); if (start < 0) return false; const seen = new Set([start]), st = [start]; while (st.length) { const i = st.pop(); for (const j of nbs(N, i)) if (!shaded[j] && !seen.has(j)) { seen.add(j); st.push(j); } } return seen.size === shaded.filter(x => !x).length; };
  function count(N, nums, limit, budget = { n: 150000 }) {
    // only squares whose number repeats in their row or column can be shaded
    const cand = [...Array(N * N).keys()].filter(i => { const r = Math.floor(i / N), c = i % N; for (let x = 0; x < N; x++) { if (x !== c && nums[r * N + x] === nums[i]) return true; if (x !== r && nums[x * N + c] === nums[i]) return true; } return false; });
    const sh = Array(N * N).fill(false); let found = 0, first = null;
    const dupFree = () => { for (let k = 0; k < N; k++) { const a = new Set(), b = new Set(); for (let x = 0; x < N; x++) { const i = k * N + x, j = x * N + k; if (!sh[i]) { if (a.has(nums[i])) return false; a.add(nums[i]); } if (!sh[j]) { if (b.has(nums[j])) return false; b.add(nums[j]); } } } return true; };
    const rec = k => {
      if (found >= limit || budget.n-- < 0) return;
      if (k === cand.length) { if (dupFree() && connected(N, sh)) { found++; if (!first) first = sh.slice(); } return; }
      const i = cand[k];
      for (const v of [false, true]) {
        if (v && nbs(N, i).some(j => sh[j])) continue;
        sh[i] = v;
        // prune: an unshaded square may not repeat an earlier unshaded square that is already decided
        let ok = true;
        if (!v) { const r = Math.floor(i / N), c = i % N; for (let x = 0; x < N && ok; x++) { const a = r * N + x, b = x * N + c; if (a !== i && !sh[a] && nums[a] === nums[i] && (cand.indexOf(a) < k || !cand.includes(a))) ok = false; if (b !== i && !sh[b] && nums[b] === nums[i] && (cand.indexOf(b) < k || !cand.includes(b))) ok = false; } }
        if (ok) rec(k + 1);
        sh[i] = false; if (found >= limit) return;
      }
    };
    rec(0); return { n: budget.n < 0 ? 2 : found, first };
  }
  function gen(diff, { n: N, dens }) {
    let last = null; const t0 = Date.now();
    for (let t = 0; t < 600 && (!last || Date.now() - t0 < 1500); t++) {
      const L = PZ.latin(N).flat(), sh = Array(N * N).fill(false);
      for (const i of PZ.shuf([...Array(N * N).keys()])) { if (PZ.rnd(100) >= dens) continue; if (nbs(N, i).some(j => sh[j])) continue; sh[i] = true; if (!connected(N, sh)) sh[i] = false; }
      const nums = L.slice();
      // a shaded square copies a number that stays visible in its row or column
      for (let i = 0; i < N * N; i++) if (sh[i]) { const r = Math.floor(i / N), c = i % N, pool = []; for (let x = 0; x < N; x++) { if (!sh[r * N + x]) pool.push(L[r * N + x]); if (!sh[x * N + c]) pool.push(L[x * N + c]); } nums[i] = pool[PZ.rnd(pool.length)]; }
      const res = count(N, nums, 2);
      last = { pz: { N, nums }, sol: sh.map(x => x ? '#' : '.').join('') };
      if (res.n === 1) return last;
    }
    return last;
  }
  const valid = (pz, str) => { const N = pz.N, sh = [...str].map(v => v === '#');
    for (let i = 0; i < N * N; i++) if (sh[i] && nbs(N, i).some(j => sh[j])) return false;
    for (let k = 0; k < N; k++) { const a = new Set(), b = new Set(); for (let x = 0; x < N; x++) { const i = k * N + x, j = x * N + k; if (!sh[i]) { if (a.has(pz.nums[i])) return false; a.add(pz.nums[i]); } if (!sh[j]) { if (b.has(pz.nums[j])) return false; b.add(pz.nums[j]); } } }
    return connected(N, sh); };
  return {
    id: 'hitori', title: ['Hitori', 'Hitori'],
    blurb: ['Shade squares so no number repeats in any row or column — but shaded squares may not touch and the rest must stay connected.', 'Začerněte políčka tak, aby se v žádném řádku ani sloupci neopakovalo číslo — začerněná se ale nesmí dotýkat a zbytek musí zůstat propojený.'],
    rules: ['<p>Shade some squares so that no number appears more than once in any row or column among the unshaded squares. Shaded squares may not touch side by side, and all unshaded squares must form one connected area. Every puzzle has exactly one solution. Circles are notes for squares you know stay white.</p>',
      '<p>Začerněte některá políčka tak, aby se mezi nezačerněnými v žádném řádku ani sloupci číslo neopakovalo. Začerněná políčka se nesmí dotýkat stranou a všechna bílá políčka musí tvořit jednu souvislou oblast. Každé zadání má právě jedno řešení. Kroužky jsou poznámky pro políčka, která zůstanou bílá.</p>'],
    help: ['Tap: shade → circle → clear (right-click circles).', 'Klepnutí: začernit → kroužek → smazat (pravé tlačítko dá kroužek).'],
    diffs: { easy: { n: 5, dens: 30, label: '5×5' }, medium: { n: 6, dens: 32, label: '6×6' }, hard: { n: 7, dens: 34, label: '7×7' }, expert: { n: 8, dens: 36, label: '8×8' } },
    botSecs: { easy: 9, medium: 9, hard: 9, expert: 9 },
    gen, empty: pz => '.'.repeat(pz.N * pz.N),
    solved: (pz, sol, str) => valid(pz, str),
    progress: (pz, sol, str) => { let ok = 0, bad = 0, tot = 0; for (let i = 0; i < sol.length; i++) { if (sol[i] === '#') { tot++; if (str[i] === '#') ok++; } else if (str[i] === '#') bad++; } return (ok - bad) / Math.max(1, tot); },
    botStep: (pz, sol, str) => { const todo = [...sol].map((v, i) => v === '#' && str[i] !== '#' ? i : -1).filter(i => i >= 0); if (!todo.length) return null; const i = todo[PZ.rnd(todo.length)]; return str.slice(0, i) + '#' + str.slice(i + 1); },
    render(el, o) {
      const { pz } = o, N = pz.N, str = o.str, sh = [...str].map(v => v === '#');
      const bad = new Set();
      for (let i = 0; i < N * N; i++) if (sh[i] && nbs(N, i).some(j => sh[j])) bad.add(i);
      for (let i = 0; i < N * N; i++) if (!sh[i]) { const r = Math.floor(i / N), c = i % N; for (let x = 0; x < N; x++) { const a = r * N + x, b = x * N + c; if ((a !== i && !sh[a] && pz.nums[a] === pz.nums[i] && str[i] === 'o' && str[a] === 'o') || (b !== i && !sh[b] && pz.nums[b] === pz.nums[i] && str[i] === 'o' && str[b] === 'o')) bad.add(i); } }
      el.innerHTML = `<div class="higrid pzgrid" style="--n:${N}">${[...str].map((v, i) => `<button class="hic ${v === '#' ? 'sh' : v === 'o' ? 'ci' : ''} ${bad.has(i) ? 'bad' : ''}" data-c="${i}" ${o.live ? '' : 'disabled'}>${pz.nums[i]}</button>`).join('')}</div>`;
      if (!o.live) return;
      const set = (i, v) => o.write(str.slice(0, i) + v + str.slice(i + 1));
      el.querySelectorAll('[data-c]').forEach(b => { const i = +b.dataset.c; b.onclick = () => set(i, { '.': '#', '#': 'o', o: '.' }[str[i]]); b.oncontextmenu = e => { e.preventDefault(); set(i, str[i] === 'o' ? '.' : 'o'); }; });
    }
  };
})());

/* ===================== SLITHERLINK ===================== */
PZ.make((() => {
  // edges: horizontal h(r,c) for r in 0..N, c in 0..N-1 → index r*N+c; vertical v(r,c) for r in 0..N-1, c in 0..N → H + r*(N+1)+c
  const H = N => (N + 1) * N;
  const cellEdges = (N, r, c) => [r * N + c, (r + 1) * N + c, H(N) + r * (N + 1) + c, H(N) + r * (N + 1) + c + 1];
  function region(N, fill) {
    for (let t = 0; t < 500; t++) {
      const inR = Array(N * N).fill(false), start = PZ.rnd(N * N); inR[start] = true; let size = 1;
      const target = Math.round(N * N * fill);
      for (let guard = 0; size < target && guard < 5000; guard++) {
        const cand = []; for (let i = 0; i < N * N; i++) if (!inR[i]) { const r = Math.floor(i / N), c = i % N; if ([[0, 1], [1, 0], [0, -1], [-1, 0]].some(([a, b]) => { const y = r + a, x = c + b; return y >= 0 && y < N && x >= 0 && x < N && inR[y * N + x]; })) cand.push(i); }
        const i = cand[PZ.rnd(cand.length)]; inR[i] = true;
        if (!ok(N, inR)) inR[i] = false; else size++;
      }
      if (size >= target * 0.85) return inR;
    }
    return null;
  }
  // a region gives a single loop if it has no holes and no two cells touch only at a corner
  function ok(N, inR) {
    const at = (r, c) => r >= 0 && r < N && c >= 0 && c < N && inR[r * N + c];
    for (let r = -1; r < N; r++) for (let c = -1; c < N; c++) { const a = at(r, c), b = at(r, c + 1), d = at(r + 1, c), e = at(r + 1, c + 1); if ((a && e && !b && !d) || (b && d && !a && !e)) return false; }
    // outside must all connect to the border
    const seen = new Set(), st = []; for (let r = -1; r <= N; r++) for (let c = -1; c <= N; c++) if (r < 0 || c < 0 || r === N || c === N) { seen.add(r + ',' + c); st.push([r, c]); }
    while (st.length) { const [r, c] = st.pop(); [[0, 1], [1, 0], [0, -1], [-1, 0]].forEach(([a, b]) => { const y = r + a, x = c + b, k = y + ',' + x; if (y >= -1 && y <= N && x >= -1 && x <= N && !seen.has(k) && !at(y, x)) { seen.add(k); st.push([y, x]); } }); }
    for (let i = 0; i < N * N; i++) if (!inR[i] && !seen.has(Math.floor(i / N) + ',' + i % N)) return false;
    return true;
  }
  function gen(diff, { n: N, keep }) {
    let inR = null; while (!inR) inR = region(N, .48);
    const total = H(N) + N * (N + 1);
    const edges = Array(total).fill(0);
    const at = (r, c) => r >= 0 && r < N && c >= 0 && c < N && inR[r * N + c];
    for (let r = 0; r <= N; r++) for (let c = 0; c < N; c++) if (at(r - 1, c) !== at(r, c)) edges[r * N + c] = 1;
    for (let r = 0; r < N; r++) for (let c = 0; c <= N; c++) if (at(r, c - 1) !== at(r, c)) edges[H(N) + r * (N + 1) + c] = 1;
    const clues = [...Array(N * N).keys()].map(i => cellEdges(N, Math.floor(i / N), i % N).reduce((a, e) => a + edges[e], 0));
    const shown = clues.map(v => PZ.rnd(100) < keep ? v : -1);
    return { pz: { N, clues: shown }, sol: edges.join('') };
  }
  function valid(pz, str) {
    const N = pz.N, e = [...str].map(v => v === '1');
    for (let i = 0; i < N * N; i++) if (pz.clues[i] >= 0 && cellEdges(N, Math.floor(i / N), i % N).filter(k => e[k]).length !== pz.clues[i]) return false;
    // every vertex has 0 or 2 lines, and all lines form one loop
    const deg = new Map(), adj = new Map();
    const add = (a, b) => { [a, b].forEach(x => deg.set(x, (deg.get(x) || 0) + 1)); (adj.get(a) || adj.set(a, []).get(a)).push(b); (adj.get(b) || adj.set(b, []).get(b)).push(a); };
    let n = 0;
    for (let r = 0; r <= N; r++) for (let c = 0; c < N; c++) if (e[r * N + c]) { add(r * (N + 1) + c, r * (N + 1) + c + 1); n++; }
    for (let r = 0; r < N; r++) for (let c = 0; c <= N; c++) if (e[H(N) + r * (N + 1) + c]) { add(r * (N + 1) + c, (r + 1) * (N + 1) + c); n++; }
    if (!n) return false;
    for (const d of deg.values()) if (d !== 2) return false;
    const start = deg.keys().next().value, seen = new Set([start]), st = [start];
    while (st.length) { const x = st.pop(); for (const y of adj.get(x)) if (!seen.has(y)) { seen.add(y); st.push(y); } }
    return seen.size === deg.size;
  }
  return {
    id: 'slitherlink', title: ['Slitherlink', 'Slitherlink'],
    blurb: ['Draw a single closed loop along the dots; each number tells how many of its four sides the loop uses.', 'Nakreslete po tečkách jednu uzavřenou smyčku; každé číslo říká, kolik jeho čtyř stran smyčka využívá.'],
    rules: ['<p>Connect neighbouring dots with lines to make one single closed loop that never crosses or touches itself. Each number tells you how many of the four sides of its square are part of the loop; squares without a number can have any number of sides used. Mark edges you know are empty with an ✕.</p>',
      '<p>Spojujte sousední tečky čarami tak, aby vznikla jediná uzavřená smyčka, která se nekříží ani nedotýká sama sebe. Každé číslo udává, kolik ze čtyř stran jeho políčka je součástí smyčky; políčka bez čísla mohou mít čar kolik chtějí. Hrany, o kterých víte, že jsou prázdné, si označte ✕.</p>'],
    help: ['Tap between two dots to draw a line; tap again for ✕, again to clear (right-click marks ✕).', 'Klepnutím mezi dvě tečky nakreslíte čáru; dalším klepnutím ✕, dalším smažete (pravé tlačítko dá ✕).'],
    diffs: { easy: { n: 5, keep: 80, label: '5×5' }, medium: { n: 6, keep: 70, label: '6×6' }, hard: { n: 7, keep: 62, label: '7×7' }, expert: { n: 8, keep: 55, label: '8×8' } },
    botSecs: { easy: 3, medium: 3, hard: 3, expert: 3 },
    gen, empty: pz => '.'.repeat(H(pz.N) + pz.N * (pz.N + 1)),
    solved: (pz, sol, str) => valid(pz, str),
    progress: (pz, sol, str) => { let ok = 0, bad = 0, tot = 0; for (let i = 0; i < sol.length; i++) { if (sol[i] === '1') { tot++; if (str[i] === '1') ok++; } else if (str[i] === '1') bad++; } return (ok - bad) / tot; },
    botStep: (pz, sol, str) => { const todo = [...sol].map((v, i) => v === '1' && str[i] !== '1' ? i : -1).filter(i => i >= 0); const wrong = [...str].map((v, i) => v === '1' && sol[i] !== '1' ? i : -1).filter(i => i >= 0); const pool = todo.length ? todo : wrong; if (!pool.length) return null; const i = pool[0 + PZ.rnd(pool.length)]; return str.slice(0, i) + (todo.length ? '1' : '.') + str.slice(i + 1); },
    render(el, o) {
      const { pz } = o, N = pz.N, str = o.str, S = 40, P = 14, W = N * S + 2 * P;
      const e = [...str];
      const used = i => cellEdges(N, Math.floor(i / N), i % N).filter(k => e[k] === '1').length;
      let svg = `<svg viewBox="0 0 ${W} ${W}" class="slsvg">`;
      for (let i = 0; i < N * N; i++) if (pz.clues[i] >= 0) { const r = Math.floor(i / N), c = i % N, u = used(i); svg += `<text x="${P + c * S + S / 2}" y="${P + r * S + S / 2 + 7}" text-anchor="middle" class="slnum ${u > pz.clues[i] ? 'bad' : u === pz.clues[i] ? 'done' : ''}">${pz.clues[i]}</text>`; }
      const edge = (k, x1, y1, x2, y2) => { const v = e[k]; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="sle ${v === '1' ? 'on' : ''}"/>${v === 'x' ? `<text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 + 4}" text-anchor="middle" class="slx">×</text>` : ''}<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="slhit" data-e="${k}"/>`; };
      for (let r = 0; r <= N; r++) for (let c = 0; c < N; c++) svg += edge(r * N + c, P + c * S, P + r * S, P + (c + 1) * S, P + r * S);
      for (let r = 0; r < N; r++) for (let c = 0; c <= N; c++) svg += edge(H(N) + r * (N + 1) + c, P + c * S, P + r * S, P + c * S, P + (r + 1) * S);
      for (let r = 0; r <= N; r++) for (let c = 0; c <= N; c++) svg += `<circle cx="${P + c * S}" cy="${P + r * S}" r="3.5" class="sldot"/>`;
      el.innerHTML = `<div class="slwrap">${svg}</svg></div>`;
      if (!o.live) return;
      const set = (k, v) => o.write(str.slice(0, k) + v + str.slice(k + 1));
      el.querySelectorAll('[data-e]').forEach(l => { const k = +l.dataset.e; l.onclick = () => set(k, { '.': '1', '1': 'x', x: '.' }[str[k]]); l.oncontextmenu = ev => { ev.preventDefault(); set(k, str[k] === 'x' ? '.' : 'x'); }; });
    }
  };
})());

/* ===================== FLOW (Spoj barvy) ===================== */
PZ.make((() => {
  const COLS = ['#e8432a', '#c99a3c', '#0e9f6e', '#6d8f2a', '#9b3fd1', '#0b8fb3', '#e86fb0', '#7a4b12', '#7fbf3f', '#22161b'];
  const adj = (N, a, b) => (Math.abs(a - b) === 1 && Math.floor(a / N) === Math.floor(b / N)) || Math.abs(a - b) === N;
  // random Hamiltonian path via "backbite" moves, then cut into k pieces
  function hamilton(N) {
    let path = [];
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) path.push(r * N + (r % 2 ? N - 1 - c : c));
    const nb = i => { const r = Math.floor(i / N), c = i % N; return [[0, 1], [1, 0], [0, -1], [-1, 0]].map(([a, b]) => [r + a, c + b]).filter(([y, x]) => y >= 0 && y < N && x >= 0 && x < N).map(([y, x]) => y * N + x); };
    for (let t = 0; t < N * N * 40; t++) {
      if (PZ.rnd(2)) path.reverse();
      const end = path[path.length - 1], opts = nb(end).filter(x => x !== path[path.length - 2]);
      const x = opts[PZ.rnd(opts.length)], k = path.indexOf(x);
      path = path.slice(0, k + 1).concat(path.slice(k + 1).reverse());
    }
    return path;
  }
  function gen(diff, { n: N, k }) {
    for (let t = 0; t < 300; t++) {
      const h = hamilton(N), L = N * N;
      // cut points with every piece at least 3 long
      const cuts = new Set(); let guard = 0;
      while (cuts.size < k - 1 && guard++ < 2000) { const c = 3 + PZ.rnd(L - 5); if ([...cuts].every(x => Math.abs(x - c) >= 3)) cuts.add(c); }
      if (cuts.size < k - 1) continue;
      const cs = [0, ...[...cuts].sort((a, b) => a - b), L], paths = [];
      for (let j = 0; j < k; j++) paths.push(h.slice(cs[j], cs[j + 1]));
      if (paths.some(p => p.length < 3)) continue;
      // avoid pieces whose two ends sit side by side (too obvious)
      if (paths.some(p => adj(N, p[0], p[p.length - 1]))) continue;
      return { pz: { N, ends: paths.map(p => [p[0], p[p.length - 1]]) }, sol: paths.map(p => p.join('.')).join('|') };
    }
    throw new Error('flow failed');
  }
  const parse = (pz, str) => { const a = str ? str.split('|') : []; return pz.ends.map((_, j) => a[j] ? a[j].split('.').filter(x => x !== '').map(Number) : []); };
  const enc = paths => paths.map(p => p.join('.')).join('|');
  const complete = (pz, p, j) => p.length >= 2 && ((p[0] === pz.ends[j][0] && p[p.length - 1] === pz.ends[j][1]) || (p[0] === pz.ends[j][1] && p[p.length - 1] === pz.ends[j][0]));
  const valid = (pz, str) => { const P = parse(pz, str); if (!P.every((p, j) => complete(pz, p, j))) return false; const s = new Set(P.flat()); return s.size === pz.N * pz.N && P.flat().length === s.size; };
  return {
    id: 'flow', title: ['Flow', 'Spoj barvy'],
    blurb: ['Connect each pair of coloured dots with a pipe; pipes may not cross and must fill the whole board.', 'Spojte každou dvojici barevných teček trubkou; trubky se nesmí křížit a musí vyplnit celou plochu.'],
    rules: ['<p>Drag from a dot to draw a pipe to the other dot of the same colour. Pipes move up, down, left or right, never cross or overlap, and when you are done every square of the board must be covered. Drawing over another pipe cuts it.</p>',
      '<p>Tažením z tečky nakreslete trubku k druhé tečce stejné barvy. Trubky vedou nahoru, dolů, doleva nebo doprava, nikdy se nekříží ani nepřekrývají a na konci musí být pokryto každé políčko. Kreslením přes jinou trubku ji přerušíte.</p>'],
    help: ['Drag from a dot (or from the end of a pipe) through neighbouring squares.', 'Táhněte z tečky (nebo z konce trubky) přes sousední políčka.'],
    diffs: { easy: { n: 5, k: 4, label: '5×5' }, medium: { n: 6, k: 5, label: '6×6' }, hard: { n: 7, k: 6, label: '7×7' }, expert: { n: 8, k: 7, label: '8×8' } },
    botSecs: { easy: 9, medium: 10, hard: 11, expert: 12 },
    gen, empty: pz => pz.ends.map(() => '').join('|'),
    solved: (pz, sol, str) => valid(pz, str),
    progress: (pz, sol, str) => { const P = parse(pz, str); return P.filter((p, j) => complete(pz, p, j)).reduce((a, p) => a + p.length, 0) / (pz.N * pz.N); },
    botStep: (pz, sol, str) => {
      const P = parse(pz, str), S = sol.split('|').map(x => x.split('.').map(Number));
      const j = S.findIndex((p, k) => !complete(pz, P[k], k) || P[k].join('.') !== p.join('.') && P[k].slice().reverse().join('.') !== p.join('.'));
      if (j < 0) return null;
      // lay this pipe; cut anything in its way
      const cells = new Set(S[j]);
      const out = P.map((p, k) => k === j ? S[j] : (() => { const cut = p.findIndex(x => cells.has(x)); return cut < 0 ? p : p.slice(0, cut); })());
      return enc(out);
    },
    render(el, o) {
      const { pz } = o, N = pz.N, endAt = {};
      pz.ends.forEach((e, j) => { endAt[e[0]] = j; endAt[e[1]] = j; });
      const S = 100, cx = i => (i % N) * S + S / 2, cy = i => Math.floor(i / N) * S + S / 2;
      const inner = P => {
        const owner = Array(N * N).fill(-1); P.forEach((p, j) => p.forEach(i => owner[i] = j));
        let svg = '';
        for (let i = 0; i < N * N; i++) if (owner[i] >= 0) svg += `<rect x="${(i % N) * S}" y="${Math.floor(i / N) * S}" width="${S}" height="${S}" fill="${COLS[owner[i]]}" opacity=".18"/>`;
        for (let k = 1; k < N; k++) svg += `<path d="M${k * S} 0V${N * S}M0 ${k * S}H${N * S}" stroke="currentColor" stroke-opacity=".15" stroke-width="2"/>`;
        P.forEach((p, j) => { if (p.length > 1) svg += `<polyline points="${p.map(i => `${cx(i)},${cy(i)}`).join(' ')}" fill="none" stroke="${COLS[j]}" stroke-width="${S * .34}" stroke-linecap="round" stroke-linejoin="round"/>`; });
        pz.ends.forEach((e, j) => e.forEach(i => { svg += `<circle cx="${cx(i)}" cy="${cy(i)}" r="${S * .36}" fill="${COLS[j]}"/>${complete(pz, P[j], j) ? `<circle cx="${cx(i)}" cy="${cy(i)}" r="${S * .14}" fill="#fff" opacity=".8"/>` : ''}`; }));
        return svg;
      };
      const stats = P => { const cov = new Set(P.flat()).size; return `${tr('Pipes done', 'Hotové trubky')}: ${P.filter((p, j) => complete(pz, p, j)).length}/${pz.ends.length} · ${tr('board filled', 'zaplněno')}: ${Math.round(cov / (N * N) * 100)} %`; };
      const P0 = parse(pz, o.str);
      el.innerHTML = `<div class="flwrap"><svg viewBox="0 0 ${N * S} ${N * S}" class="flsvg">${inner(P0)}</svg></div><p class="muted small flstat">${stats(P0)}</p>`;
      if (!o.live) return;
      const box = el.querySelector('.flsvg');
      const cellAt = e => { const b = box.getBoundingClientRect(); const x = Math.floor((e.clientX - b.left) / b.width * N), y = Math.floor((e.clientY - b.top) / b.height * N); return x >= 0 && x < N && y >= 0 && y < N ? y * N + x : null; };
      let drag = null;
      const paint = () => { box.innerHTML = inner(drag.P); el.querySelector('.flstat').textContent = stats(drag.P); };
      box.onpointerdown = e => {
        const i = cellAt(e); if (i == null) return; e.preventDefault(); box.setPointerCapture(e.pointerId);
        const Pc = parse(pz, o.str);
        let j = endAt[i];
        if (j != null) Pc[j] = [i];
        else { j = Pc.findIndex(p => p.includes(i)); if (j < 0) return; Pc[j] = Pc[j].slice(0, Pc[j].indexOf(i) + 1); }
        drag = { j, P: Pc, cur: i }; paint();
      };
      box.onpointermove = e => {
        if (!drag) return; const i = cellAt(e); if (i == null || i === drag.cur || !adj(N, i, drag.cur)) return;
        const p = drag.P[drag.j];
        if (p.length > 1 && p[p.length - 2] === i) { p.pop(); drag.cur = i; return paint(); }
        if (p.includes(i)) { drag.P[drag.j] = p.slice(0, p.indexOf(i) + 1); drag.cur = i; return paint(); }
        if (complete(pz, p, drag.j)) return; // a finished pipe stops at its dot
        if (endAt[i] != null && endAt[i] !== drag.j) return; // someone else's dot
        drag.P = drag.P.map((q, k) => { if (k === drag.j) return q; const c = q.indexOf(i); return c < 0 ? q : q.slice(0, c); });
        drag.P[drag.j].push(i); drag.cur = i; paint();
      };
      box.onpointerup = box.onpointercancel = () => { if (!drag) return; const ns = enc(drag.P); drag = null; if (ns !== o.str) o.write(ns); else o.rerender(); };
    }
  };
})());

/* ===================== MINESWEEPER (Hledání min) ===================== */
PZ.make((() => {
  const nbs = (W, H, i) => { const r = Math.floor(i / W), c = i % W, out = []; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { if (!a && !b) continue; const y = r + a, x = c + b; if (y >= 0 && y < H && x >= 0 && x < W) out.push(y * W + x); } return out; };
  function flood(pz, str, i) {
    const { W, H, num } = pz, a = [...str], st = [i];
    while (st.length) { const k = st.pop(); if (a[k] === '1' || a[k] === '2') continue; a[k] = '1'; if (num[k] === 0) nbs(W, H, k).forEach(j => { if (a[j] === '0') st.push(j); }); }
    return a.join('');
  }
  // can a player get from the opening to the end by deduction alone?
  function noGuess(pz, mines, start) {
    const { W, H, num } = pz, N = W * H, open = Array(N).fill(false), flag = Array(N).fill(false);
    const reveal = i => { const st = [i]; while (st.length) { const k = st.pop(); if (open[k]) continue; open[k] = true; if (!num[k]) nbs(W, H, k).forEach(j => { if (!open[j]) st.push(j); }); } };
    reveal(start);
    for (let changed = true; changed;) {
      changed = false;
      for (let i = 0; i < N; i++) if (open[i] && num[i]) {
        const hid = nbs(W, H, i).filter(j => !open[j] && !flag[j]), fl = nbs(W, H, i).filter(j => flag[j]).length;
        if (!hid.length) continue;
        if (fl === num[i]) { hid.forEach(reveal); changed = true; }
        else if (fl + hid.length === num[i]) { hid.forEach(j => flag[j] = true); changed = true; }
      }
      if (!changed) {
        // subset rule between neighbouring clues
        for (let i = 0; i < N && !changed; i++) if (open[i] && num[i]) {
          const A = nbs(W, H, i).filter(j => !open[j] && !flag[j]); if (!A.length) continue; const ra = num[i] - nbs(W, H, i).filter(j => flag[j]).length;
          for (const k of nbs(W, H, i)) if (open[k] && num[k]) {
            const B = nbs(W, H, k).filter(j => !open[j] && !flag[j]); if (!B.length) continue; const rb = num[k] - nbs(W, H, k).filter(j => flag[j]).length;
            if (A.every(x => B.includes(x))) { const rest = B.filter(x => !A.includes(x)); if (!rest.length) continue; if (rb === ra) { rest.forEach(reveal); changed = true; break; } if (rb - ra === rest.length) { rest.forEach(j => flag[j] = true); changed = true; break; } }
          }
        }
      }
    }
    return open.filter(Boolean).length === N - mines.size;
  }
  function gen(diff, { w: W, h: H, m: M }) {
    let fallback = null; const t0 = Date.now();
    for (let t = 0; t < 400; t++) {
      const mines = new Set(PZ.shuf([...Array(W * H).keys()]).slice(0, M));
      const num = [...Array(W * H).keys()].map(i => mines.has(i) ? -1 : nbs(W, H, i).filter(j => mines.has(j)).length);
      const zeros = num.map((v, i) => v === 0 ? i : -1).filter(i => i >= 0); if (!zeros.length) continue;
      const start = zeros[PZ.rnd(zeros.length)], pz = { W, H, num, start };
      const r = { pz, sol: num.map(v => v < 0 ? '*' : '1').join('') };
      if (!fallback) fallback = r;
      if (noGuess(pz, mines, start)) return r;
      if (Date.now() - t0 > 1500) break;
    }
    return fallback;
  }
  return {
    id: 'mines', title: ['Minesweeper', 'Hledání min'],
    blurb: ['The same minefield for both of you — clear it first, but one wrong click and you are out.', 'Stejné minové pole pro oba — kdo ho vyčistí první, vyhrává, ale jeden špatný klik a jste venku.'],
    rules: ['<p>Uncover every square that has no mine. A number shows how many of the eight neighbouring squares hide mines. Flag squares you are sure about. The game starts with a safe area already open, and every field can be cleared by logic without guessing. Hit a mine and you lose — in a battle the other player wins.</p>',
      '<p>Odkryjte všechna políčka bez miny. Číslo udává, kolik z osmi sousedních políček skrývá minu. Políčka, kde mina jistě je, si označte vlajkou. Hra začíná s už odkrytou bezpečnou oblastí a každé pole jde vyřešit logikou bez hádání. Šlápnete-li na minu, prohráváte — v souboji vyhrává soupeř.</p>'],
    help: ['Tap to uncover; switch to 🚩 (or right-click) to flag. Tap a number whose flags are all placed to open its neighbours.', 'Klepnutím odkryjete; přepnutím na 🚩 (nebo pravým tlačítkem) označíte minu. Klepnutí na číslo se všemi vlajkami odkryje sousedy.'],
    diffs: { easy: { w: 9, h: 9, m: 10, label: '9×9 · 10' }, medium: { w: 12, h: 12, m: 24, label: '12×12 · 24' }, hard: { w: 16, h: 16, m: 40, label: '16×16 · 40' }, expert: { w: 16, h: 16, m: 52, label: '16×16 · 52' } },
    botSecs: { easy: 3, medium: 3, hard: 3, expert: 3 },
    loseText: ['stepped on a mine', 'šlápnutí na minu'],
    gen, empty: pz => flood(pz, '0'.repeat(pz.W * pz.H), pz.start),
    lost: (pz, sol, str) => str.includes('X'),
    solved: (pz, sol, str) => [...sol].every((v, i) => v === '*' || str[i] === '1'),
    progress: (pz, sol, str) => [...str].filter((v, i) => v === '1').length / [...sol].filter(v => v !== '*').length,
    botStep: (pz, sol, str) => {
      const { W, H } = pz;
      const front = [...str].map((v, i) => v === '0' && sol[i] !== '*' && nbs(W, H, i).some(j => str[j] === '1') ? i : -1).filter(i => i >= 0);
      if (!front.length) return null;
      return flood(pz, str, front[PZ.rnd(front.length)]);
    },
    render(el, o) {
      const { pz, ui } = o, { W, H, num } = pz, str = o.str, lost = str.includes('X');
      if (ui.pz_flag == null) ui.pz_flag = false;
      const flags = [...str].filter(v => v === '2').length, mines = num.filter(v => v < 0).length;
      el.innerHTML = `<div class="msinfo">💣 ${mines - flags} ${o.live ? `<div class="seg"><button class="${!ui.pz_flag ? 'on' : ''}" data-f="0">⛏ ${tr('Dig', 'Kopat')}</button><button class="${ui.pz_flag ? 'on' : ''}" data-f="1">🚩 ${tr('Flag', 'Vlajka')}</button></div>` : ''}</div>
        <div class="msgrid pzgrid" style="--w:${W}">${[...str].map((v, i) => { const show = v === '1' || ((o.over || lost) && num[i] < 0);
          return `<button class="msc ${show ? 'open' : ''} ${v === 'X' ? 'boom' : ''} n${num[i]}" data-c="${i}">${v === '2' && !show ? '🚩' : v === 'X' || (show && num[i] < 0) ? '💣' : show && num[i] > 0 ? num[i] : ''}</button>`; }).join('')}</div>`;
      if (!o.live) return;
      el.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { ui.pz_flag = b.dataset.f === '1'; o.rerender(); });
      const act = (i, flag) => {
        const v = str[i];
        if (flag) { if (v === '0' || v === '2') o.write(str.slice(0, i) + (v === '2' ? '0' : '2') + str.slice(i + 1)); return; }
        if (v === '2') return;
        if (v === '1') { // chord
          if (!num[i]) return; const nb = nbs(W, H, i); if (nb.filter(j => str[j] === '2').length !== num[i]) return;
          let s = str; for (const j of nb) if (s[j] === '0') { if (num[j] < 0) { o.write(s.slice(0, j) + 'X' + s.slice(j + 1)); return; } s = flood(pz, s, j); }
          o.write(s); return;
        }
        if (num[i] < 0) { o.write(str.slice(0, i) + 'X' + str.slice(i + 1)); return; }
        o.write(flood(pz, str, i));
      };
      el.querySelectorAll('[data-c]').forEach(b => { const i = +b.dataset.c; b.onclick = () => act(i, ui.pz_flag); b.oncontextmenu = e => { e.preventDefault(); act(i, true); }; });
    }
  };
})());

/* ===================== 15-PUZZLE (Patnáctka) ===================== */
PZ.make((() => {
  const nb = (N, b) => { const r = Math.floor(b / N), c = b % N, out = []; if (r) out.push(b - N); if (r < N - 1) out.push(b + N); if (c) out.push(b - 1); if (c < N - 1) out.push(b + 1); return out; };
  function gen(diff, { n: N, mv }) {
    const t = [...Array(N * N).keys()].map(i => (i + 1) % (N * N)); let b = N * N - 1, prev = -1; const path = [b];
    for (let k = 0; k < mv; k++) { const opts = nb(N, b).filter(x => x !== prev); const x = opts[PZ.rnd(opts.length)]; [t[b], t[x]] = [t[x], t[b]]; prev = b; b = x; path.push(b); }
    // the computer simply walks the blank back the way it came
    return { pz: { N, start: t.join(',') }, sol: path.reverse().slice(1).join(',') };
  }
  const solvedStr = N => [...Array(N * N).keys()].map(i => (i + 1) % (N * N)).join(',');
  return {
    id: 'fifteen', title: ['Sliding puzzle', 'Posunovačka'],
    blurb: ['The classic sliding puzzle — the same scramble for both of you. First to put the tiles back in order wins.', 'Klasická posunovačka — stejně zamíchaná pro oba. Kdo první srovná kostičky popořadě, vyhrává.'],
    rules: ['<p>Slide the tiles into the empty space until they read 1, 2, 3… in order with the gap in the bottom-right corner. Tap any tile in the same row or column as the gap to slide it (and any tiles between) over; arrow keys work too.</p>',
      '<p>Posouvejte kostičky do volného místa, dokud nebudou seřazené 1, 2, 3… s mezerou vpravo dole. Klepnutím na kostičku ve stejném řádku nebo sloupci jako mezera ji (i kostičky mezi) posunete; fungují i šipky.</p>'],
    help: ['Tap a tile in line with the gap, or use the arrow keys.', 'Klepněte na kostičku v řadě s mezerou, nebo použijte šipky.'],
    diffs: { easy: { n: 3, mv: 24, label: '3×3' }, medium: { n: 3, mv: 80, label: '3×3' }, hard: { n: 4, mv: 160, label: '4×4' }, expert: { n: 4, mv: 160, label: '4×4' } },
    botSecs: (pz, sol, diff) => ({ easy: 30, medium: 60, hard: 220, expert: 220 }[diff]) / sol.split(',').length,
    gen, empty: pz => pz.start,
    solved: (pz, sol, str) => str === solvedStr(pz.N),
    progress: (pz, sol, str) => { const a = str.split(',').map(Number); return a.filter((v, i) => v && v === i + 1).length / (pz.N * pz.N - 1); },
    botStep: (pz, sol, str) => {
      const N = pz.N, moves = sol.split(',').map(Number), t = pz.start.split(',').map(Number);
      // find the latest point on the recorded path that matches the board, then take the next step
      let at = -1;
      for (let k = 0; k <= moves.length; k++) { if (t.join(',') === str) at = k; if (k < moves.length) { const b = t.indexOf(0), x = moves[k]; [t[b], t[x]] = [t[x], t[b]]; } }
      if (at < 0 || at === moves.length) return null;
      const u = pz.start.split(',').map(Number);
      for (let k = 0; k <= at; k++) { const b = u.indexOf(0), x = moves[k]; [u[b], u[x]] = [u[x], u[b]]; }
      return u.join(',');
    },
    render(el, o) {
      const { pz } = o, N = pz.N, a = o.str.split(',').map(Number), b = a.indexOf(0);
      el.innerHTML = `<div class="fpgrid pzgrid" style="--n:${N}">${a.map((v, i) => v ? `<button class="fpt ${v === i + 1 ? 'ok' : ''}" data-c="${i}">${v}</button>` : '<div class="fpgap"></div>').join('')}</div>`;
      if (!o.live) return;
      const slide = i => { const br = Math.floor(b / N), bc = b % N, r = Math.floor(i / N), c = i % N; if (r !== br && c !== bc) return; const s = r === br ? (c > bc ? 1 : -1) : (r > br ? N : -N); let x = b; const t = a.slice(); while (x !== i) { t[x] = t[x + s]; x += s; } t[i] = 0; o.write(t.join(',')); };
      el.querySelectorAll('[data-c]').forEach(t => t.onclick = () => slide(+t.dataset.c));
      const grid = el.querySelector('.fpgrid'); grid.tabIndex = 0;
      grid.onkeydown = e => { const m = { ArrowUp: b + N, ArrowDown: b - N, ArrowLeft: b + 1, ArrowRight: b - 1 }[e.key]; if (m == null) return; e.preventDefault(); if (m < 0 || m >= N * N) return; if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && Math.floor(m / N) !== Math.floor(b / N)) return; slide(m); };
      if (document.activeElement === document.body) grid.focus({ preventScroll: true });
    }
  };
})());

/* ===================== WORD SEARCH (Osmisměrka) ===================== */
PZ.make((() => {
  const WORDS = {
    cs: ['JABLKO', 'HRUŠKA', 'ŠVESTKA', 'MALINA', 'JAHODA', 'MRKEV', 'CIBULE', 'ČESNEK', 'BRAMBOR', 'OKURKA', 'PAPRIKA', 'RAJČE', 'SALÁT', 'POLÉVKA', 'KNEDLÍK', 'GULÁŠ', 'CHLEBA', 'ROHLÍK', 'MÁSLO', 'SÝRY', 'MLÉKO', 'KÁVA', 'ČAJ', 'PIVO', 'VÍNO',
      'KOČKA', 'PES', 'KŮŇ', 'KRÁVA', 'OVCE', 'KOZA', 'LIŠKA', 'VLK', 'MEDVĚD', 'ZAJÍC', 'JEŽEK', 'VEVERKA', 'SOVA', 'OREL', 'ČÁP', 'KAPR', 'ŠTIKA', 'ŽÁBA', 'MYŠ', 'KRTEK',
      'STROM', 'LES', 'LOUKA', 'ŘEKA', 'POTOK', 'RYBNÍK', 'HORA', 'KOPEC', 'SKÁLA', 'JESKYNĚ', 'POLE', 'ZAHRADA', 'KVĚTINA', 'RŮŽE', 'TULIPÁN', 'SLUNCE', 'MĚSÍC', 'HVĚZDA', 'MRAK', 'DÉŠŤ', 'SNÍH', 'VÍTR', 'BOUŘKA', 'DUHA',
      'DŮM', 'OKNO', 'DVEŘE', 'STŮL', 'ŽIDLE', 'POSTEL', 'LAMPA', 'KNIHA', 'TUŽKA', 'PAPÍR', 'HODINY', 'KLÍČ', 'TELEFON', 'POČÍTAČ', 'AUTO', 'VLAK', 'LETADLO', 'LOĎ', 'KOLO', 'TRAMVAJ', 'MOST', 'SILNICE', 'MĚSTO', 'VESNICE', 'HRAD', 'ZÁMEK', 'KOSTEL',
      'HUDBA', 'KYTARA', 'HOUSLE', 'BUBEN', 'PÍSEŇ', 'TANEC', 'DIVADLO', 'KINO', 'OBRAZ', 'FOTKA', 'HRA', 'KARTY', 'ŠACHY', 'KOSTKA', 'MÍČ', 'FOTBAL', 'HOKEJ', 'TENIS', 'PLAVÁNÍ', 'LYŽE'],
    en: ['APPLE', 'PEAR', 'PLUM', 'CHERRY', 'GRAPE', 'LEMON', 'CARROT', 'ONION', 'GARLIC', 'POTATO', 'TOMATO', 'PEPPER', 'SALAD', 'SOUP', 'BREAD', 'BUTTER', 'CHEESE', 'MILK', 'COFFEE', 'TEA', 'HONEY', 'SUGAR', 'PIZZA', 'PASTA',
      'CAT', 'DOG', 'HORSE', 'COW', 'SHEEP', 'GOAT', 'FOX', 'WOLF', 'BEAR', 'RABBIT', 'HEDGEHOG', 'SQUIRREL', 'OWL', 'EAGLE', 'STORK', 'TROUT', 'FROG', 'MOUSE', 'MOLE', 'TIGER', 'LION', 'ZEBRA',
      'TREE', 'FOREST', 'MEADOW', 'RIVER', 'STREAM', 'POND', 'MOUNTAIN', 'HILL', 'ROCK', 'CAVE', 'FIELD', 'GARDEN', 'FLOWER', 'ROSE', 'TULIP', 'SUN', 'MOON', 'STAR', 'CLOUD', 'RAIN', 'SNOW', 'WIND', 'STORM', 'RAINBOW',
      'HOUSE', 'WINDOW', 'DOOR', 'TABLE', 'CHAIR', 'BED', 'LAMP', 'BOOK', 'PENCIL', 'PAPER', 'CLOCK', 'KEY', 'PHONE', 'COMPUTER', 'CAR', 'TRAIN', 'PLANE', 'SHIP', 'BIKE', 'TRAM', 'BRIDGE', 'ROAD', 'CITY', 'VILLAGE', 'CASTLE', 'CHURCH',
      'MUSIC', 'GUITAR', 'VIOLIN', 'DRUM', 'SONG', 'DANCE', 'THEATRE', 'CINEMA', 'PICTURE', 'PHOTO', 'GAME', 'CARDS', 'CHESS', 'DICE', 'BALL', 'FOOTBALL', 'HOCKEY', 'TENNIS', 'SWIMMING', 'SKIS']
  };
  const FILL = { cs: 'AAABCČDEEEÉĚFGHIIÍJKKLLMMNNOOOPPRŘSSŠTTŤUUÚŮVYÝZŽ', en: 'AAABCDEEEEFGHIIIJKLLMMNNOOOPQRRSSTTTUUVWXYZ' };
  const DIRS = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]];
  function gen(diff, { n: N, words: K, dirs }) {
    const lang = LANG === 'cs' ? 'cs' : 'en';
    for (let t = 0; t < 200; t++) {
      const g = Array(N * N).fill(''), placed = [];
      const pool = PZ.shuf(WORDS[lang].map(w => w.toUpperCase()).filter(w => w.length <= N && w.length >= 3));
      for (const w of pool) {
        if (placed.length >= K) break;
        if (placed.some(p => p.w === w)) continue;
        let ok = false;
        for (let a = 0; a < 80 && !ok; a++) {
          const [dr, dc] = DIRS[PZ.rnd(dirs)], r0 = PZ.rnd(N), c0 = PZ.rnd(N), cells = [];
          for (let k = 0; k < w.length; k++) { const r = r0 + dr * k, c = c0 + dc * k; if (r < 0 || r >= N || c < 0 || c >= N) break; const i = r * N + c; if (g[i] && g[i] !== w[k]) break; cells.push(i); }
          if (cells.length !== w.length) continue;
          cells.forEach((i, k) => g[i] = w[k]); placed.push({ w, cells }); ok = true;
        }
      }
      if (placed.length < K) continue;
      for (let i = 0; i < N * N; i++) if (!g[i]) g[i] = FILL[lang][PZ.rnd(FILL[lang].length)];
      return { pz: { N, grid: g, words: placed }, sol: placed.map((_, k) => k).join(',') };
    }
    throw new Error('word search failed');
  }
  const found = str => str ? str.split(',').filter(x => x !== '').map(Number) : [];
  const COLS = ['#e8432a', '#c99a3c', '#0e9f6e', '#6d8f2a', '#9b3fd1', '#0b8fb3', '#e86fb0'];
  return {
    id: 'wordsearch', title: ['Word Search', 'Osmisměrka'],
    blurb: ['Find all the hidden words in the letter grid — forwards, backwards, up, down and diagonally. Czech or English words.', 'Najděte v mřížce písmen všechna ukrytá slova — popředu, pozpátku, nahoru, dolů i úhlopříčně. Česká nebo anglická slova.'],
    rules: ['<p>All the words in the list are hidden in the grid in straight lines — across, down or diagonally, and on harder levels backwards too. Words may cross and share letters. Drag from the first letter to the last to mark a word. The words are in the language the room was created in.</p>',
      '<p>Všechna slova ze seznamu jsou v mřížce ukrytá v přímých řadách — vodorovně, svisle nebo úhlopříčně, na těžších úrovních i pozpátku. Slova se mohou křížit a sdílet písmena. Slovo označíte tažením od prvního písmene k poslednímu. Slova jsou v jazyce, ve kterém byla místnost založena.</p>'],
    help: ['Drag from the first letter of a word to its last letter.', 'Táhněte od prvního písmene slova k poslednímu.'],
    diffs: { easy: { n: 8, words: 6, dirs: 3, label: '8×8' }, medium: { n: 10, words: 9, dirs: 4, label: '10×10' }, hard: { n: 12, words: 12, dirs: 8, label: '12×12' }, expert: { n: 14, words: 16, dirs: 8, label: '14×14' } },
    botSecs: { easy: 12, medium: 13, hard: 15, expert: 16 },
    gen, empty: () => '',
    solved: (pz, sol, str) => found(str).length === pz.words.length,
    progress: (pz, sol, str) => found(str).length / pz.words.length,
    botStep: (pz, sol, str) => { const f = found(str), todo = pz.words.map((_, k) => k).filter(k => !f.includes(k)); if (!todo.length) return null; return f.concat(todo[PZ.rnd(todo.length)]).join(','); },
    render(el, o) {
      const { pz } = o, N = pz.N, f = found(o.str);
      const S = 40, cx = i => (i % N) * S + S / 2, cy = i => Math.floor(i / N) * S + S / 2;
      const bars = f.map(k => { const c = pz.words[k].cells; return `<line x1="${cx(c[0])}" y1="${cy(c[0])}" x2="${cx(c[c.length - 1])}" y2="${cy(c[c.length - 1])}" stroke="${COLS[k % COLS.length]}" stroke-width="30" stroke-linecap="round" opacity=".3"/>`; }).join('');
      el.innerHTML = `<div class="wswrap"><svg viewBox="0 0 ${N * S} ${N * S}" class="wssvg">${bars}<line class="wsdrag" stroke="#ffbf2e" stroke-width="30" stroke-linecap="round" opacity=".5" x1="0" y1="0" x2="0" y2="0" visibility="hidden"/>
        ${pz.grid.map((ch, i) => `<text x="${cx(i)}" y="${cy(i) + 7}" text-anchor="middle" class="wsl">${ch}</text>`).join('')}</svg>
        <ul class="wslist">${pz.words.map((w, k) => `<li class="${f.includes(k) ? 'got' : ''}" style="--c:${COLS[k % COLS.length]}">${w.w}</li>`).join('')}</ul></div>`;
      if (!o.live) return;
      const svg = el.querySelector('.wssvg'), line = el.querySelector('.wsdrag');
      const cellAt = e => { const b = svg.getBoundingClientRect(); const x = Math.floor((e.clientX - b.left) / b.width * N), y = Math.floor((e.clientY - b.top) / b.height * N); return x >= 0 && x < N && y >= 0 && y < N ? y * N + x : null; };
      let a = null, bEnd = null;
      svg.onpointerdown = e => { const i = cellAt(e); if (i == null) return; e.preventDefault(); svg.setPointerCapture(e.pointerId); a = i; bEnd = i; line.setAttribute('visibility', 'visible'); line.setAttribute('x1', cx(i)); line.setAttribute('y1', cy(i)); line.setAttribute('x2', cx(i)); line.setAttribute('y2', cy(i)); };
      svg.onpointermove = e => { if (a == null) return; const i = cellAt(e); if (i == null) return; bEnd = i; line.setAttribute('x2', cx(i)); line.setAttribute('y2', cy(i)); };
      svg.onpointerup = () => {
        if (a == null) return; line.setAttribute('visibility', 'hidden');
        const s = a, t = bEnd; a = null;
        const k = pz.words.findIndex((w, k2) => !f.includes(k2) && ((w.cells[0] === s && w.cells[w.cells.length - 1] === t) || (w.cells[0] === t && w.cells[w.cells.length - 1] === s)));
        if (k >= 0) o.write(f.concat(k).join(','));
      };
    }
  };
})());

/* ===================== QUILT (patch-mosaic race, in the spirit of Patchworkz) ===================== */
// A quilt outline has to be covered exactly with the fabric patches from the basket. Both players get
// the same outline and patches; first to fill it wins. Any arrangement that covers the outline counts.
PZ.make((() => {
  const FAB = [['#d94f3d', '#f08a6e'], ['#2f6fdb', '#7ea6f0'], ['#e8a91c', '#f7d36b'], ['#2c9a5c', '#7fcf9c'], ['#8a46c9', '#c39be6'],
    ['#1aa3b5', '#86d9e3'], ['#e2618f', '#f5a9c3'], ['#6b4a2b', '#b08a62'], ['#38404f', '#7c8597'], ['#c7642b', '#eeaa7c'], ['#5a8f1f', '#a9d071'], ['#b5303f', '#e0808a']];
  const PATS = ['stripes', 'dots', 'check', 'plain', 'zig', 'cross'];
  const fabric = (f, p) => {
    const [a, b] = FAB[f % FAB.length];
    switch (PATS[p % PATS.length]) {
      case 'stripes': return `repeating-linear-gradient(45deg,${a} 0 6px,${b} 6px 10px)`;
      case 'dots': return `radial-gradient(circle,${b} 2.2px,transparent 2.8px) 0 0/10px 10px,${a}`;
      case 'check': return `conic-gradient(${b} 25%,${a} 0 50%,${b} 0 75%,${a} 0) 0 0/14px 14px`;
      case 'zig': return `linear-gradient(135deg,${b} 25%,transparent 25%) -6px 0/12px 12px,linear-gradient(225deg,${b} 25%,transparent 25%) -6px 0/12px 12px,${a}`;
      case 'cross': return `linear-gradient(${b} 2px,transparent 2px) 0 0/9px 9px,linear-gradient(90deg,${b} 2px,transparent 2px) 0 0/9px 9px,${a}`;
      default: return `radial-gradient(circle at 30% 30%,${b},${a} 70%)`;
    }
  };
  const norm = cells => { const r0 = Math.min(...cells.map(x => x[0])), c0 = Math.min(...cells.map(x => x[1])); return cells.map(([r, c]) => [r - r0, c - c0]); };
  const rot1 = cells => norm(cells.map(([r, c]) => [c, -r]));
  const orient = (cells, k) => { let x = cells; for (let i = 0; i < ((k % 4) + 4) % 4; i++) x = rot1(x); return x; };

  /* ---------- generator ---------- */
  function region(W, H, T) {
    const hw = Math.ceil(W / 2), inL = new Set();
    const key = (r, c) => r * W + c;
    const cnt = () => [...inL].reduce((a, k) => a + ((k % W) === W - 1 - (k % W) ? 1 : 2), 0);
    inL.add(key(Math.floor(H / 2) + PZ.rnd(2) - 1, hw - 1));
    let guard = 0;
    while (cnt() < T && guard++ < 5000) {
      const fr = [];
      for (const k of inL) { const r = Math.floor(k / W), c = k % W; for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const R = r + dr, C = c + dc; if (R < 0 || R >= H || C < 0 || C >= hw || inL.has(key(R, C))) continue;
        const n = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => inL.has(key(R + a, C + b)) || (C + b === hw && W % 2 === 0 && inL.has(key(R + a, hw - 1)) && a === 0)).length; fr.push([key(R, C), n * n + 0.3]); } }
      if (!fr.length) break;
      let tot = fr.reduce((a, x) => a + x[1], 0), x = Math.random() * tot;
      for (const [k, w] of fr) { x -= w; if (x <= 0) { inL.add(k); break; } }
    }
    const all = new Set();
    for (const k of inL) { const r = Math.floor(k / W), c = k % W; all.add(key(r, c)); all.add(key(r, W - 1 - c)); }
    return all;
  }
  function partition(W, cells, mn, mx) {
    const nbs = k => { const r = Math.floor(k / W), c = k % W, o = []; if (cells.has(k - W)) o.push(k - W); if (cells.has(k + W)) o.push(k + W); if (c > 0 && cells.has(k - 1)) o.push(k - 1); if (c < W - 1 && cells.has(k + 1)) o.push(k + 1); return o; };
    for (let tr = 0; tr < 400; tr++) {
      const own = new Map(), pieces = [];
      const free = k => !own.has(k);
      const freeN = k => nbs(k).filter(free).length;
      let left = [...cells];
      while (left.length) {
        let bestK = null, bestN = 9;
        for (const k of PZ.shuf(left.slice())) { const n = freeN(k); if (n < bestN) { bestN = n; bestK = k; } }
        const target = mn + PZ.rnd(mx - mn + 1), pc = [bestK]; own.set(bestK, pieces.length);
        while (pc.length < target) {
          const cand = [...new Set(pc.flatMap(nbs))].filter(free);
          if (!cand.length) break;
          cand.sort((a, b) => freeN(a) - freeN(b) + (Math.random() - .5) * 1.5);
          own.set(cand[0], pieces.length); pc.push(cand[0]);
        }
        pieces.push(pc); left = left.filter(free);
      }
      // merge any patch that came out too small into a neighbour
      let ok = true;
      for (let i = 0; i < pieces.length; i++) {
        if (!pieces[i] || pieces[i].length >= mn) continue;
        const adj = [...new Set(pieces[i].flatMap(nbs).map(k => own.get(k)))].filter(j => j !== i && pieces[j] && pieces[j].length + pieces[i].length <= mx + 1);
        if (!adj.length) { ok = false; break; }
        const j = adj[PZ.rnd(adj.length)]; for (const k of pieces[i]) { own.set(k, j); pieces[j].push(k); } pieces[i] = null;
      }
      if (!ok) continue;
      const out = pieces.filter(Boolean);
      if (out.some(p => p.length < 2)) continue;
      return out;
    }
    return null;
  }
  function gen(diff, d) {
    for (let t = 0; t < 50; t++) {
      const cells = region(d.W, d.H, d.T);
      if (cells.size < d.T - 2) continue;
      const parts = partition(d.W, cells, d.mn, d.mx);
      if (!parts) continue;
      const fabs = PZ.shuf([...Array(FAB.length).keys()]), pats = PZ.shuf([...Array(PATS.length).keys()]);
      const pieces = PZ.shuf(parts).map((p, i) => {
        const sol = p.map(k => [Math.floor(k / d.W), k % d.W]), r0 = Math.min(...sol.map(x => x[0])), c0 = Math.min(...sol.map(x => x[1]));
        return { cells: norm(sol), f: fabs[i % fabs.length], p: pats[(i + Math.floor(i / fabs.length)) % pats.length], r0: d.rot ? PZ.rnd(4) : 0, at: [r0, c0] };
      });
      return { pz: { W: d.W, H: d.H, rot: !!d.rot, cells: [...cells].sort((a, b) => a - b), pieces: pieces.map(({ cells, f, p, r0 }) => ({ cells, f, p, r0 })) },
        sol: pieces.map(x => `${x.at[0]}.${x.at[1]}.0`).join('|') };
    }
    throw new Error('quilt generator failed');
  }

  /* ---------- progress string: per patch "row.col.rotation" or empty ---------- */
  const parse = (pz, str) => { const a = (str || '').split('|'); return pz.pieces.map((_, i) => { const x = a[i]; if (!x) return null; const [r, c, k] = x.split('.').map(Number); return { r, c, k }; }); };
  const ser = pl => pl.map(x => x ? `${x.r}.${x.c}.${x.k}` : '').join('|');
  const placedCells = (pz, i, pl) => orient(pz.pieces[i].cells, pl.k).map(([r, c]) => [r + pl.r, c + pl.c]);
  function occupancy(pz, pls, skip) {
    const occ = new Map();
    pls.forEach((pl, i) => { if (!pl || i === skip) return; for (const [r, c] of placedCells(pz, i, pl)) occ.set(r * pz.W + c, i); });
    return occ;
  }
  const regCache = new WeakMap();
  const regSet = pz => { let s = regCache.get(pz); if (!s) { s = new Set(pz.cells); regCache.set(pz, s); } return s; };
  function fits(pz, pls, i, pl) {
    const reg = regSet(pz), occ = occupancy(pz, pls, i);
    return placedCells(pz, i, pl).every(([r, c]) => r >= 0 && c >= 0 && r < pz.H && c < pz.W && reg.has(r * pz.W + c) && !occ.has(r * pz.W + c));
  }
  const covered = (pz, str) => { const pls = parse(pz, str); return pls.reduce((a, pl, i) => a + (pl ? pz.pieces[i].cells.length : 0), 0); };
  const solved = (pz, sol, str) => { const pls = parse(pz, str); return pls.every(Boolean) && pls.every((pl, i) => fits(pz, pls, i, pl)); };

  /* ---------- rendering ---------- */
  function render(el, o) {
    const { pz, ui } = o, W = pz.W, H = pz.H, reg = regSet(pz);
    const pls = parse(pz, o.str);
    const lift = ui.pz_lift != null && o.live ? ui.pz_lift : null; // a patch picked up from the quilt
    const shown = pls.map((pl, i) => i === lift ? null : pl);
    const occ = occupancy(pz, shown, -1);
    const rotOf = i => ui.pz_rot && ui.pz_rot[i] != null ? ui.pz_rot[i] : (pls[i] ? pls[i].k : pz.pieces[i].r0);
    const edge = (k, i) => { const r = Math.floor(k / W), c = k % W, same = (R, C) => R >= 0 && C >= 0 && R < H && C < W && occ.get(R * W + C) === i;
      return `${same(r - 1, c) ? '' : ' et'}${same(r + 1, c) ? '' : ' eb'}${same(r, c - 1) ? '' : ' el'}${same(r, c + 1) ? '' : ' er'}`; };
    let cellsHTML = '';
    for (let k = 0; k < W * H; k++) {
      if (!reg.has(k)) { cellsHTML += `<div class="qc off" data-q="${k}"></div>`; continue; }
      const i = occ.get(k);
      cellsHTML += i == null ? `<div class="qc" data-q="${k}"></div>` : `<div class="qc on${edge(k, i)}" data-q="${k}" data-pc="${i}" style="background:${fabric(pz.pieces[i].f, pz.pieces[i].p)}"></div>`;
    }
    const mini = (i, sel) => { const cs = orient(pz.pieces[i].cells, rotOf(i)), h = Math.max(...cs.map(x => x[0])) + 1, w = Math.max(...cs.map(x => x[1])) + 1;
      return `<button class="qpiece ${sel ? 'sel' : ''}" data-pi="${i}" style="grid-template-columns:repeat(${w},var(--ts));grid-template-rows:repeat(${h},var(--ts))" aria-label="${tr('Patch', 'Záplata')} ${i + 1}">${pz.pieces[i].cells.map((_, j) => { const [r, c] = cs[j];
        return `<i data-pj="${j}" style="grid-area:${r + 1}/${c + 1};background:${fabric(pz.pieces[i].f, pz.pieces[i].p)}"></i>`; }).join('')}</button>`; };
    const tray = pz.pieces.map((_, i) => i).filter(i => !pls[i] || i === lift);
    el.innerHTML = `<div class="qwrap"><div class="qboard" style="--w:${W};--h:${H}">${cellsHTML}</div>
      <div class="qside">${o.live ? `<div class="qtools">${pz.rot ? `<button class="btn sm ghost" data-qrot ${ui.pz_sel == null ? 'disabled' : ''}>⟳ ${tr('Rotate', 'Otočit')} <small>(R)</small></button>` : ''}<button class="btn sm ghost" data-qclr ${pls.some(Boolean) ? '' : 'disabled'}>${tr('Take all back', 'Vrátit vše')}</button></div>` : ''}
        <div class="qtray">${tray.length ? tray.map(i => mini(i, ui.pz_sel === i)).join('') : `<p class="muted small">${o.over ? '' : tr('All patches are on the quilt.', 'Všechny záplaty jsou na dece.')}</p>`}</div></div></div>
      <div class="qghost" hidden></div>`;
    if (!o.live) return;
    const board = el.querySelector('.qboard'), ghost = el.querySelector('.qghost');
    const cellAt = (x, y) => { const t = document.elementFromPoint(x, y); const q = t && t.closest && t.closest('[data-q]'); return q && board.contains(q) ? +q.dataset.q : null; };
    const anchor = (i, k) => { const cs = orient(pz.pieces[i].cells, rotOf(i)), g = cs[ui.pz_grab || 0] || cs[0]; return { r: Math.floor(k / W) - g[0], c: k % W - g[1], k: rotOf(i) }; };
    const clearPrev = () => board.querySelectorAll('.pv,.bad').forEach(c => c.classList.remove('pv', 'bad'));
    const preview = k => {
      clearPrev(); if (ui.pz_sel == null || k == null) return;
      const i = ui.pz_sel, pl = anchor(i, k), ok = fits(pz, shown, i, pl);
      for (const [r, c] of placedCells(pz, i, pl)) { if (r < 0 || c < 0 || r >= H || c >= W) continue; const d = board.querySelector(`[data-q="${r * W + c}"]`); if (d) d.classList.add(ok ? 'pv' : 'bad'); }
    };
    const drawGhost = (x, y) => {
      if (ui.pz_sel == null || !ui.pz_drag) { ghost.hidden = true; return; }
      const i = ui.pz_sel, cs = orient(pz.pieces[i].cells, rotOf(i)), g = cs[ui.pz_grab || 0] || cs[0];
      const size = board.querySelector('.qc').getBoundingClientRect().width;
      ghost.hidden = false; ghost.style.setProperty('--gs', size + 'px');
      ghost.innerHTML = cs.map(([r, c]) => `<i style="left:${c * size}px;top:${r * size}px;background:${fabric(pz.pieces[i].f, pz.pieces[i].p)}"></i>`).join('');
      ghost.style.left = (x - (g[1] + .5) * size) + 'px'; ghost.style.top = (y - (g[0] + .5) * size) + 'px';
    };
    const place = k => {
      const i = ui.pz_sel; if (i == null || k == null) return false;
      const pl = anchor(i, k); if (!fits(pz, shown, i, pl)) return false;
      const np = pls.slice(); np[i] = pl;
      ui.pz_sel = null; ui.pz_lift = null; ui.pz_drag = null; if (ui.pz_rot) delete ui.pz_rot[i];
      o.write(ser(np)); return true;
    };
    const putBack = () => { // a lifted patch dropped outside the quilt goes back to the basket
      if (ui.pz_lift != null) { const i = ui.pz_lift, np = pls.slice(); np[i] = null; ui.pz_lift = null; ui.pz_sel = null; ui.pz_drag = null; o.write(ser(np)); o.rerender(); return true; }
      return false;
    };
    const rotate = () => {
      if (ui.pz_sel == null || !pz.rot) return;
      ui.pz_rot = ui.pz_rot || {}; ui.pz_rot[ui.pz_sel] = (rotOf(ui.pz_sel) + 1) % 4;
      if (ui.pz_drag) { drawGhost(ui.pz_drag.x, ui.pz_drag.y); preview(cellAt(ui.pz_drag.x, ui.pz_drag.y)); }
      else o.rerender();
    };
    el.querySelectorAll('.qpiece').forEach(b => b.onpointerdown = e => {
      e.preventDefault();
      const i = +b.dataset.pi, j = e.target.closest('[data-pj]'), wasSel = ui.pz_sel === i;
      ui.pz_sel = i; ui.pz_grab = j ? +j.dataset.pj : 0; ui.pz_drag = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, moved: false, wasSel };
      if (ui.pz_lift != null && ui.pz_lift !== i) { const np = pls.slice(); np[ui.pz_lift] = null; ui.pz_lift = null; o.write(ser(np)); return; }
      el.querySelectorAll('.qpiece').forEach(x => x.classList.toggle('sel', +x.dataset.pi === i));
      const t = el.querySelector('[data-qrot]'); if (t) t.disabled = false;
    });
    board.onpointerdown = e => {
      const q = e.target.closest('[data-q]'); if (!q) return;
      const k = +q.dataset.q;
      if (ui.pz_sel != null && !ui.pz_drag) { e.preventDefault(); if (!place(k)) { preview(k); } return; }
      const i = occ.get(k); if (i == null) return;
      e.preventDefault();
      // pick a patch up from the quilt: remember which of its squares is under the finger
      const cs = placedCells(pz, i, pls[i]), j = cs.findIndex(([r, c]) => r * W + c === k);
      ui.pz_sel = i; ui.pz_lift = i; ui.pz_grab = Math.max(0, j); ui.pz_rot = ui.pz_rot || {}; ui.pz_rot[i] = pls[i].k;
      ui.pz_drag = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, moved: false };
      o.rerender();
    };
    const mv = e => {
      if (!document.body.contains(board)) return cleanup();
      if (ui.pz_drag) { ui.pz_drag.x = e.clientX; ui.pz_drag.y = e.clientY; if (Math.hypot(e.clientX - ui.pz_drag.x0, e.clientY - ui.pz_drag.y0) > 6) ui.pz_drag.moved = true; if (ui.pz_drag.moved) drawGhost(e.clientX, e.clientY); }
      if (ui.pz_sel != null && (!ui.pz_drag || ui.pz_drag.moved)) preview(cellAt(e.clientX, e.clientY));
    };
    const up = e => {
      if (!document.body.contains(board)) return cleanup();
      const d = ui.pz_drag; if (!d) return;
      ui.pz_drag = null; ghost.hidden = true;
      if (!d.moved) { // a tap: keep the patch selected, then tap the quilt to drop it (a second tap on it lets go)
        if (d.wasSel && ui.pz_lift == null) { ui.pz_sel = null; o.rerender(); }
        else if (ui.pz_lift != null) o.rerender();
        return;
      }
      const k = cellAt(e.clientX, e.clientY);
      if (k != null && place(k)) return;
      if (putBack()) return;
      clearPrev(); o.rerender();
    };
    const key = e => {
      if (!document.body.contains(board)) return cleanup();
      if ((e.key === 'r' || e.key === 'R') && !e.ctrlKey && !e.metaKey && document.activeElement?.tagName !== 'INPUT') { e.preventDefault(); rotate(); }
      if (e.key === 'Escape' && ui.pz_sel != null) { if (!putBack()) { ui.pz_sel = null; ui.pz_drag = null; o.rerender(); } }
    };
    const ctxm = e => { if (pz.rot && ui.pz_sel != null && (el.contains(e.target))) { e.preventDefault(); rotate(); } };
    function cleanup() { document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); document.removeEventListener('keydown', key); document.removeEventListener('contextmenu', ctxm); }
    if (el._qclean) el._qclean();
    document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up); document.addEventListener('keydown', key); document.addEventListener('contextmenu', ctxm);
    el._qclean = cleanup;
    const rb = el.querySelector('[data-qrot]'); if (rb) rb.onclick = rotate;
    const cb = el.querySelector('[data-qclr]'); if (cb) cb.onclick = () => { ui.pz_sel = null; ui.pz_lift = null; o.write(ser(pls.map(() => null))); };
    if (ui.pz_drag && ui.pz_drag.moved) drawGhost(ui.pz_drag.x, ui.pz_drag.y);
  }
  return {
    id: 'quilt', title: ['Quilt', 'Prošívanka'],
    blurb: ['Fill the quilt outline with fabric patches — the same outline and patches for both of you. First to cover it wins.', 'Zaplňte obrys deky látkovými záplatami — stejný obrys i záplaty pro oba. Kdo ji první celou pokryje, vyhrává.'],
    rules: ['<p>The outline of a quilt has to be covered exactly with all the fabric patches from the basket — no gaps, no overlaps, nothing sticking out. Drag a patch onto the quilt (or tap it and then tap a square), and drag a placed patch to move it or back to the basket. On <b>Hard</b> and <b>Expert</b> the patches come turned around: rotate the one you hold with the button, the <b>R</b> key or a right-click. Any arrangement that covers the whole outline counts.</p>',
      '<p>Obrys deky je potřeba přesně pokrýt všemi látkovými záplatami z košíku — bez mezer, bez překryvů a nic nesmí přečnívat. Přetáhněte záplatu na deku (nebo na ni klepněte a pak klepněte na políčko); položenou záplatu můžete přetáhnout jinam nebo zpět do košíku. Na <b>Těžké</b> a <b>Expert</b> jsou záplaty pootočené: tu, kterou držíte, otočíte tlačítkem, klávesou <b>R</b> nebo pravým tlačítkem myši. Platí jakékoli rozložení, které pokryje celý obrys.</p>'],
    help: ['Drag patches onto the quilt; drag them off again to move them.', 'Přetahujte záplaty na deku; přetažením je zase přesunete.'],
    diffs: { easy: { W: 6, H: 6, T: 22, mn: 3, mx: 5, label: '6×6' }, medium: { W: 8, H: 8, T: 38, mn: 3, mx: 6, label: '8×8' },
      hard: { W: 9, H: 9, T: 48, mn: 3, mx: 6, rot: true, label: '9×9 ⟳' }, expert: { W: 10, H: 10, T: 64, mn: 4, mx: 7, rot: true, label: '10×10 ⟳' } },
    botSecs: { easy: 60, medium: 120, hard: 200, expert: 300 },
    botStep: () => null,
    gen, empty: pz => pz.pieces.map(() => '').join('|'),
    solved, progress: (pz, sol, str) => covered(pz, str) / pz.cells.length,
    render
  };
})());

/* ===================== SIMULTANEOUS-CHOICE DECIDERS ===================== */
// Both players pick at the same time; each pick is appended to that player's own string,
// so the whole match follows from the two strings and concurrent picks never clash.
const SIMUL = def => {
  const picks = (s, p) => (s.picks[p] || '').split(',').filter(x => x !== '');
  function init(opts, n, prev) {
    const o = Object.assign({ best: opts.best || '1' }, ...def.options.map(x => ({ [x.key]: opts[x.key] || x.def })));
    return { opts: o, n: 2, picks: { 0: '', 1: '' }, result: null, wins: prev && prev.wins ? prev.wins.slice() : [0, 0], first: prev ? 1 - (prev.first || 0) : 0 };
  }
  function replay(s) {
    const A = picks(s, 0), B = picks(s, 1), need = (+s.opts.best + 1) / 2, score = [0, 0], rounds = [];
    const k = Math.min(A.length, B.length);
    for (let i = 0; i < k; i++) {
      const w = def.judge(s, A[i], B[i]);
      rounds.push({ a: A[i], b: B[i], w });
      if (w != null) { score[w]++; if (score[w] >= need) return { score, rounds, done: true, winner: w, owe: [] }; }
    }
    const owe = [0, 1].filter(p => picks(s, p).length <= k);
    return { score, rounds, done: false, owe, k };
  }
  function resultFor(s, r) {
    const wins = s.wins.slice(); wins[r.winner]++;
    const other = r.score[1 - r.winner];
    return { wins, result: { winners: [r.winner], text: +s.opts.best === 1 ? bi(def.oneText(s, r.rounds[r.rounds.length - 1], r.winner)[0], def.oneText(s, r.rounds[r.rounds.length - 1], r.winner)[1]) : bi(`${r.score[r.winner]}–${other}`, `${r.score[r.winner]}:${other}`) } };
  }
  function pick(s, p, v) {
    if (s.result) return null;
    const r = replay(s); if (!r.owe.includes(p)) return null;
    const picksP = { [p]: (s.picks[p] ? s.picks[p] + ',' : '') + v };
    const after = replay(Object.assign({}, s, { picks: Object.assign({}, s.picks, picksP) }));
    const part = { picks: picksP }; if (after.done) Object.assign(part, resultFor(s, after));
    return part;
  }
  function bot(s, p) { const part = pick(s, p, def.botPick(s, p, picks(s, 1 - p))); if (!part) return null; const ns = clone(s); ns.picks = Object.assign({}, ns.picks, part.picks); if (part.result) { ns.result = part.result; ns.wins = part.wins; } return ns; }
  function render(el, s, ctx) {
    const ui = ctx.ui, r = replay(s), need = (+s.opts.best + 1) / 2;
    if (r.done && !s.result) setTimeout(() => ctx.merge(resultFor(s, r)), 0);
    const last = r.rounds[r.rounds.length - 1], fresh = ui.seenR !== r.rounds.length; ui.seenR = r.rounds.length;
    const pending = p => picks(s, p).length > (r.k ?? r.rounds.length);
    // on a shared device, picks are hidden until both are in: each player takes a turn behind a curtain
    const who = ctx.local ? (ui.who != null && r.owe.includes(ui.who) ? ui.who : null) : ctx.seat;
    const col = p => {
      const me = !ctx.local && p === ctx.seat;
      let face = '';
      if (pending(p) && !s.result) face = `<div class="rpsbig hidden">✓</div><small>${me ? tr('Your pick: ', 'Vaše volba: ') + def.label(picks(s, p)[picks(s, p).length - 1]) : tr('picked', 'vybráno')}</small>`;
      else if (last) face = `<div class="rpsbig ${fresh ? 'pop' : ''} ${last.w === p ? 'win' : last.w == null ? '' : 'lose'}">${def.icon(p ? last.b : last.a, s, p)}</div><small>${def.label(p ? last.b : last.a, s)}</small>`;
      else face = `<div class="rpsbig hidden">?</div><small>${tr('thinking…', 'přemýšlí…')}</small>`;
      return `<div class="hccol ${s.result && s.result.winners.includes(p) ? 'champ' : ''}">${ctx.chip(p, def.role ? def.role(s, p) : '', !s.result && r.owe.includes(p))}
        ${need > 1 ? `<div class="hcpips">${[...Array(need)].map((_, k) => `<i class="${k < r.score[p] ? 'on' : ''}"></i>`).join('')}</div>` : ''}${face}</div>`;
    };
    let ctl = '';
    if (!s.result) {
      if (ctx.local) {
        if (who == null) ctl = `<div class="row">${r.owe.map(p => `<button class="btn" data-who="${p}">${tr("I'm", 'Jsem')} ${esc(ctx.name(p))} — ${tr('choose', 'vybrat')}</button>`).join('')}</div><small class="muted">${tr('Pass the device: each player chooses in secret.', 'Předávejte si zařízení: každý vybírá tajně.')}</small>`;
        else ctl = `<p><b>${esc(ctx.name(who))}</b>${def.role ? ` (${def.role(s, who)})` : ''}: ${tr('choose', 'vyberte')}</p><div class="rpschoices">${def.choices(s).map(v => `<button class="rpsbtn" data-v="${v}">${def.icon(v, s, who)}<small>${def.label(v, s)}</small></button>`).join('')}</div>`;
      } else if (ctx.seat != null && r.owe.includes(ctx.seat)) ctl = `<div class="rpschoices">${def.choices(s).map(v => `<button class="rpsbtn" data-v="${v}">${def.icon(v, s, ctx.seat)}<small>${def.label(v, s)}</small></button>`).join('')}</div>`;
      else ctl = `<small class="muted">${tr('Waiting for the other player…', 'Čeká se na soupeře…')}</small>`;
    }
    const msg = last && !s.result ? (last.w == null ? tr('Draw — go again!', 'Remíza — znovu!') : tr(`${ctx.name(last.w)} takes the round.`, `Kolo bere ${ctx.name(last.w)}.`)) : '';
    el.innerHTML = `<div class="felt hcfelt rpsfelt"><p class="hctitle">${def.head(s)}${+s.opts.best > 1 ? ` · ${tr(`best of ${s.opts.best}`, `na ${need} z ${s.opts.best}`)}` : ''}</p>
      <div class="hcrow">${[0, 1].map(col).join('<div class="rpsvs">vs</div>')}</div>
      ${last && def.explain ? `<p class="small">${def.explain(s, last)}</p>` : ''}<p class="hcmsg">${esc(msg)}</p><div class="rpsctl">${ctl}</div>
      ${s.wins.some(x => x) ? `<p class="muted small hcinfo">${tr('Won', 'Vyhráno')}: ${esc(ctx.name(0))} ${s.wins[0]} · ${esc(ctx.name(1))} ${s.wins[1]}</p>` : ''}</div>`;
    el.querySelector('.felt').onclick = e => {
      const w = e.target.closest('[data-who]'); if (w) { ui.who = +w.dataset.who; ctx.rerender(); return; }
      const b = e.target.closest('[data-v]'); if (!b) return;
      const p = ctx.local ? who : ctx.seat; if (p == null) return;
      const part = pick(s, p, b.dataset.v); if (part) { ui.who = null; ctx.merge(part); }
    };
  }
  return GAMES[def.id] = {
    id: def.id, players: [2, 2], ownScores: true, draws: false,
    get title() { return tr(...def.title); }, get tag() { return tr('2 players · settle it', '2 hráči · rozhodněte spor'); }, get blurb() { return tr(...def.blurb); },
    get options() { return def.options.map(o => ({ key: o.key, label: tr(...o.label), choices: o.choices.map(([v, l]) => [v, tr(...l)]), def: o.def })).concat([{ key: 'best', label: tr('Match', 'Zápas'), choices: [['1', tr('One round', 'Jedno kolo')], ['3', tr('Best of 3', 'Na 2 ze 3')], ['5', tr('Best of 5', 'Na 3 z 5')]], def: '1' }]); },
    init, render, bot,
    status: (s, ctx) => ({ turnSeat: -1, text: tr(...def.title) }),
    toAct: s => s.result ? [] : replay(s).owe,
    botDelay: () => 900,
    get botNote() { return tr(...def.botNote); }, get rules() { return tr(...def.rules); },
    _test: { init, replay, pick, bot }
  };
};

SIMUL({
  id: 'rps', title: ['Rock Paper Scissors', 'Kámen, nůžky, papír'],
  blurb: ['The classic hand game — both choose in secret, then reveal. Rock blunts scissors, scissors cut paper, paper wraps rock.', 'Klasika — oba vyberou tajně a pak se ukáže. Kámen ztupí nůžky, nůžky stříhají papír, papír zabalí kámen.'],
  options: [],
  choices: () => ['r', 'p', 's'],
  icon: v => ({ r: '✊', p: '✋', s: '✌️' })[v],
  label: v => ({ r: tr('Rock', 'Kámen'), p: tr('Paper', 'Papír'), s: tr('Scissors', 'Nůžky') })[v],
  judge: (s, a, b) => a === b ? null : ({ r: 's', s: 'p', p: 'r' })[a] === b ? 0 : 1,
  head: () => tr('Rock · Paper · Scissors', 'Kámen · nůžky · papír'),
  oneText: (s, rd, w) => { const v = w ? rd.b : rd.a, l = { r: ['rock', 'kámen'], p: ['paper', 'papír'], s: ['scissors', 'nůžky'] }[v]; return [`with ${l[0]}`, `volbou ${l[1]}`]; },
  // a little human-like bias: people repeat less after losing and like rock to start
  botPick: (s, p, opp) => { const last = opp[opp.length - 1]; if (last && PZ.rnd(100) < 35) return ({ r: 'p', p: 's', s: 'r' })[last]; return ['r', 'p', 's'][PZ.rnd(3)]; },
  botNote: ['Mostly random — but now and then it tries to beat whatever you played last time.', 'Většinou náhodně — ale občas zkusí porazit to, co jste zahráli naposledy.'],
  rules: ['<p>Both players secretly choose rock, paper or scissors, and the choices are revealed together. Rock beats scissors, scissors beat paper, paper beats rock. The same choice is a draw and the round is played again. Play a single round or a best-of-3 or best-of-5 match.</p>',
    '<p>Oba hráči tajně zvolí kámen, nůžky, nebo papír a volby se ukážou současně. Kámen poráží nůžky, nůžky papír a papír kámen. Stejná volba je remíza a kolo se hraje znovu. Hrajte jedno kolo, nebo zápas na 2 ze 3 či na 3 z 5.</p>']
});

SIMUL({
  id: 'oddeven', title: ['Odds and Evens', 'Lichá, nebo sudá'],
  blurb: ['One player is Odd, the other Even. Both show 0–5 fingers at once — the parity of the total decides.', 'Jeden hráč je lichý, druhý sudý. Oba naráz ukážou 0–5 prstů — rozhodne, zda je součet lichý, nebo sudý.'],
  options: [{ key: 'odd', label: ['Odd player', 'Lichý hráč'], choices: [['0', ['First player', 'První hráč']], ['1', ['Second player', 'Druhý hráč']]], def: '0' }],
  choices: () => ['0', '1', '2', '3', '4', '5'],
  icon: v => ['✊', '☝️', '✌️', '🤟', '🖖', '✋'][+v],
  label: v => `${v}`,
  role: (s, p) => String(p) === s.opts.odd ? tr('odd', 'lichý') : tr('even', 'sudý'),
  judge: (s, a, b) => ((+a + +b) % 2 === 1) === (s.opts.odd === '0') ? 0 : 1,
  head: s => tr('Show your fingers', 'Ukažte prsty'),
  explain: (s, rd) => `${rd.a} + ${rd.b} = <b>${+rd.a + +rd.b}</b> — ${(+rd.a + +rd.b) % 2 ? tr('odd', 'lichá') : tr('even', 'sudá')}`,
  oneText: (s, rd, w) => { const t = +rd.a + +rd.b; return [`${rd.a} + ${rd.b} = ${t}, ${t % 2 ? 'odd' : 'even'}`, `${rd.a} + ${rd.b} = ${t}, ${t % 2 ? 'lichá' : 'sudá'}`]; },
  botPick: () => String(PZ.rnd(6)),
  botNote: ['Shows a random number of fingers — this game really is pure chance.', 'Ukáže náhodný počet prstů — tahle hra je opravdu čistá náhoda.'],
  rules: ['<p>Before the game one player is <b>Odd</b> and the other <b>Even</b> (set in the options). Both secretly pick how many fingers to show, from 0 to 5, and reveal together. If the total is odd, Odd wins the round; if it is even, Even wins. Play one round or a best-of-3 or best-of-5 match.</p>',
    '<p>Před hrou je jeden hráč <b>lichý</b> a druhý <b>sudý</b> (nastavíte v možnostech). Oba tajně zvolí, kolik prstů ukážou, od 0 do 5, a ukážou je naráz. Je-li součet lichý, kolo vyhrává lichý; je-li sudý, vyhrává sudý. Hrajte jedno kolo, nebo zápas na 2 ze 3 či na 3 z 5.</p>']
});

/* ===================== MAHJONG SOLITAIRE ===================== */
PZ.make((() => {
  // positions in half-tile units: a tile at (x, y, z) covers x..x+2, y..y+2 on layer z
  function layoutOf(name) {
    const P = [];
    const rect = (x0, y0, w, h, z) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) P.push([x0 + x * 2, y0 + y * 2, z]); };
    if (name === 'pyramid') { rect(0, 0, 8, 6, 0); rect(2, 2, 6, 4, 1); rect(4, 4, 4, 2, 2); rect(6, 4, 2, 2, 3); }
    else if (name === 'fortress') { rect(0, 0, 10, 6, 0); rect(2, 2, 8, 4, 1); rect(4, 2, 6, 4, 2); rect(8, 4, 2, 2, 3); rect(0, 12, 2, 1, 0); rect(16, 12, 2, 1, 0); }
    else { // the classic turtle, 144 tiles
      [[12, 0], [8, 1], [10, 2], [12, 3], [12, 4], [10, 5], [8, 6], [12, 7]].forEach(([w, r]) => rect(2 + (12 - w), r * 2, w, 1, 0));
      P.push([0, 7, 0], [26, 7, 0], [28, 7, 0]);
      rect(8, 2, 6, 6, 1); rect(10, 4, 4, 4, 2); rect(12, 6, 2, 2, 3); P.push([13, 7, 4]);
    }
    return P;
  }
  const LAYOUT = { easy: 'pyramid', medium: 'fortress', hard: 'turtle' };
  const blocked = (P, gone, i) => {
    const [x, y, z] = P[i]; let left = false, right = false;
    for (let j = 0; j < P.length; j++) {
      if (j === i || gone[j]) continue; const [a, b, c] = P[j];
      if (Math.abs(b - y) >= 2) continue;
      if (c === z + 1 && Math.abs(a - x) < 2) return true;
      if (c === z && a === x - 2) left = true;
      if (c === z && a === x + 2) right = true;
    }
    // stacked half-offset tiles above count as covering too
    for (let j = 0; j < P.length; j++) { if (gone[j] || j === i) continue; const [a, b, c] = P[j]; if (c > z && Math.abs(a - x) < 2 && Math.abs(b - y) < 2) return true; }
    return left && right;
  };
  // faces: 0–26 suits (dots, bamboo, characters 1–9), 27–30 winds, 31–33 dragons, 34 flowers, 35 seasons
  const GROUP = f => f;
  const FACES = () => { const f = []; for (let k = 0; k < 34; k++) f.push(k, k, k, k); f.push(...[0, 1, 2, 3].map(i => 100 + i), ...[0, 1, 2, 3].map(i => 200 + i)); return f; };
  const kind = f => f >= 200 ? 35 : f >= 100 ? 34 : f;
  const match = (a, b) => kind(a) === kind(b);
  // build a deal that is solvable by construction: remove random free pairs and give each pair a face
  function deal(P, present, faces) {
    for (let t = 0; t < 300; t++) {
      const gone = P.map((_, i) => !present[i]), order = [], pairs = [];
      const bag = PZ.shuf(faces.slice());
      // group the bag into matching pairs
      const byKind = {}; bag.forEach(f => (byKind[kind(f)] = byKind[kind(f)] || []).push(f));
      Object.values(byKind).forEach(list => { for (let k = 0; k + 1 < list.length; k += 2) pairs.push([list[k], list[k + 1]]); });
      PZ.shuf(pairs);
      const face = Array(P.length).fill(-1); let ok = true;
      for (const pr of pairs) {
        const free = P.map((_, i) => i).filter(i => !gone[i] && !blocked(P, gone, i));
        if (free.length < 2) { ok = false; break; }
        const a = free[PZ.rnd(free.length)]; let b; do { b = free[PZ.rnd(free.length)]; } while (b === a);
        face[a] = pr[0]; face[b] = pr[1]; gone[a] = gone[b] = true; order.push([a, b]);
      }
      if (ok) return { face, order };
    }
    return null;
  }
  function gen(diff) {
    const P = layoutOf(LAYOUT[diff]), all = FACES();
    // smaller layouts use a random subset of complete sets of four
    let faces = all;
    if (P.length < all.length) { const kinds = PZ.shuf([...Array(34).keys()]).slice(0, P.length / 4); faces = kinds.flatMap(k => [k, k, k, k]); }
    const d = deal(P, P.map(() => true), faces);
    return { pz: { P, face: d.face }, sol: d.order.map(p => p.join('.')).join(',') };
  }
  // player state: removed tiles as 0/1, then optional reshuffled faces
  const parse = (pz, str) => { const [g, f] = str.split('|'); return { gone: [...g].map(v => v === '1'), face: f ? f.split('.').map(Number) : pz.face }; };
  const enc = (gone, face, pz) => gone.map(v => v ? '1' : '0').join('') + (face !== pz.face ? '|' + face.join('.') : '');
  const freeList = (P, gone) => P.map((_, i) => i).filter(i => !gone[i] && !blocked(P, gone, i));
  const movesLeft = (pz, st) => { const fr = freeList(pz.P, st.gone); let n = 0; for (let a = 0; a < fr.length; a++) for (let b = a + 1; b < fr.length; b++) if (match(st.face[fr[a]], st.face[fr[b]])) n++; return n; };
  // tile faces drawn as text: suit numbers with their character, winds, dragons, flowers and seasons
  const NUM = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];
  function faceHTML(f) {
    if (f >= 200) return `<b class="mjs s-se">${['春', '夏', '秋', '冬'][f - 200]}</b><small class="mjn">${f - 199}</small>`;
    if (f >= 100) return `<b class="mjs s-fl">${['梅', '蘭', '菊', '竹'][f - 100]}</b><small class="mjn">${f - 99}</small>`;
    if (f >= 31) return `<b class="mjs s-dr${f - 31}">${['中', '發', '白'][f - 31]}</b>`;
    if (f >= 27) return `<b class="mjs s-wi">${['東', '南', '西', '北'][f - 27]}</b>`;
    const suit = Math.floor(f / 9), n = f % 9 + 1;
    return `<span class="mjnum">${n}</span><b class="mjs s-${['do', 'ba', 'ch'][suit]}">${suit === 2 ? NUM[n - 1] : suit === 0 ? '●' : '▮'}</b><small class="mjk">${['筒', '條', '萬'][suit]}</small>`;
  }
  return {
    id: 'mahjong', title: ['Mahjong Solitaire', 'Mahjong'],
    blurb: ['Clear the pile by matching pairs of free tiles — the same layout for both of you, first to clear it wins. Every deal can be solved.', 'Odeberte celou hromadu po dvojicích stejných volných kamenů — stejné rozložení pro oba, kdo ji vyčistí první, vyhrává. Každé rozdání jde vyřešit.'],
    rules: ['<p>Remove the tiles in matching pairs. A tile can be taken only if it is <b>free</b>: nothing lies on top of it and it has no neighbour on its left or on its right. Identical tiles match; any flower matches any flower and any season matches any season. Every deal is solvable, but an unlucky order can leave you stuck — then use Shuffle (the remaining tiles are rearranged into a solvable position) or Undo.</p>',
      '<p>Odebírejte kameny po dvojicích stejných. Kámen jde vzít jen tehdy, když je <b>volný</b>: nic na něm neleží a nemá souseda zleva, nebo zprava. Stejné kameny k sobě pasují; libovolná květina pasuje ke květině a libovolné roční období k ročnímu období. Každé rozdání jde vyřešit, ale nešťastné pořadí vás může zaseknout — pak pomůže Zamíchat (zbylé kameny se přerovnají do řešitelné pozice) nebo Zpět.</p>'],
    help: ['Tap two free matching tiles. Free tiles light up when you hover.', 'Klepněte na dva stejné volné kameny. Volné kameny se při najetí zvýrazní.'],
    diffs: { easy: { get label() { return tr('Pyramid · 84', 'Pyramida · 84'); } }, medium: { get label() { return tr('Fortress · 124', 'Pevnost · 124'); } }, hard: { get label() { return tr('Turtle · 144', 'Želva · 144'); } } },
    botSecs: { easy: 7, medium: 7, hard: 7 },
    botNote: ['The computer clears one pair every few seconds along a route it knows works — it never needs to shuffle.', 'Počítač odebere jednu dvojici každých pár sekund po cestě, o které ví, že vede k cíli — nikdy nemusí míchat.'],
    gen, empty: pz => '0'.repeat(pz.P.length),
    solved: (pz, sol, str) => !str.split('|')[0].includes('0'),
    progress: (pz, sol, str) => [...str.split('|')[0]].filter(v => v === '1').length / pz.P.length,
    botStep: (pz, sol, str) => { const st = parse(pz, str); for (const pr of sol.split(',')) { const [a, b] = pr.split('.').map(Number); if (!st.gone[a] && !st.gone[b]) { st.gone[a] = st.gone[b] = true; return enc(st.gone, st.face, pz); } } return null; },
    render(el, o) {
      const { pz, ui } = o, P = pz.P, st = parse(pz, o.str);
      const maxX = Math.max(...P.map(p => p[0])) + 2, maxY = Math.max(...P.map(p => p[1])) + 2, maxZ = Math.max(...P.map(p => p[2]));
      const free = new Set(freeList(P, st.gone)), left = st.gone.filter(x => !x).length, moves = movesLeft(pz, st);
      if (ui.pz_sel != null && (st.gone[ui.pz_sel] || !free.has(ui.pz_sel))) ui.pz_sel = null;
      // tile size from the available width; each layer shifts up and left a little
      const avail = Math.min(el.clientWidth || 640, 760), tw = Math.floor((avail - maxZ * 6 - 8) / (maxX / 2)), th = Math.round(tw * 1.3), dz = Math.max(3, Math.round(tw * .12));
      const order = P.map((p, i) => i).filter(i => !st.gone[i]).sort((a, b) => P[a][2] - P[b][2] || P[a][1] - P[b][1] || P[b][0] - P[a][0]);
      el.innerHTML = `<div class="mjinfo"><span>${tr('Tiles left', 'Zbývá kamenů')}: <b>${left}</b></span><span>${tr('Moves available', 'Možné tahy')}: <b class="${moves ? '' : 'none'}">${moves}</b></span>
        ${o.live ? `<button class="btn sm ghost" data-a="undo" ${ui.pz_hist && ui.pz_hist.length ? '' : 'disabled'}>↶ ${tr('Undo', 'Zpět')}</button><button class="btn sm ${moves ? 'ghost' : 'sun'}" data-a="shuffle">⇄ ${tr('Shuffle', 'Zamíchat')}</button>` : ''}</div>
        <div class="mjboard" style="width:${(maxX / 2) * tw + maxZ * dz + 8}px;height:${(maxY / 2) * th + maxZ * dz + 8}px">${order.map(i => { const [x, y, z] = P[i];
          return `<div class="mjt ${free.has(i) ? 'free' : ''} ${ui.pz_sel === i ? 'sel' : ''} ${ui.pz_hint && ui.pz_hint.includes(i) ? 'hint' : ''}" data-t="${i}" style="left:${x / 2 * tw + (maxZ - z) * dz}px;top:${y / 2 * th + (maxZ - z) * dz}px;width:${tw}px;height:${th}px;--fs:${tw}px;z-index:${z * 100 + y}">${faceHTML(st.face[i])}</div>`; }).join('')}</div>
        ${o.live && !moves && left ? `<p class="alert">${tr('No moves left — shuffle the remaining tiles.', 'Žádný tah — zamíchejte zbývající kameny.')}</p>` : ''}`;
      if (!o.live) return;
      el.querySelectorAll('[data-t]').forEach(t => t.onclick = () => {
        const i = +t.dataset.t; if (!free.has(i)) return;
        ui.pz_hint = null;
        if (ui.pz_sel == null || ui.pz_sel === i) { ui.pz_sel = ui.pz_sel === i ? null : i; o.rerender(); return; }
        if (match(st.face[ui.pz_sel], st.face[i])) { const g = st.gone.slice(); g[ui.pz_sel] = g[i] = true; (ui.pz_hist = ui.pz_hist || []).push(o.str); ui.pz_sel = null; o.write(enc(g, st.face, pz)); }
        else { ui.pz_sel = i; o.rerender(); }
      });
      el.querySelector('[data-a=undo]').onclick = () => { const prev = ui.pz_hist && ui.pz_hist.pop(); if (prev != null) { ui.pz_sel = null; o.write(prev); } };
      el.querySelector('[data-a=shuffle]').onclick = () => {
        const remaining = P.map((_, i) => i).filter(i => !st.gone[i]), faces = remaining.map(i => st.face[i]);
        const d = deal(P, P.map((_, i) => !st.gone[i]), faces); if (!d) return;
        const nf = st.face.slice(); remaining.forEach(i => nf[i] = d.face[i]);
        (ui.pz_hist = ui.pz_hist || []).push(o.str); ui.pz_sel = null; o.write(enc(st.gone, nf, pz));
      };
    }
  };
})());

/* ===================== KILLER SUDOKU ===================== */
PZ.make((() => {
  const R = i => Math.floor(i / 9), C = i => i % 9, B = i => Math.floor(R(i) / 3) * 3 + Math.floor(C(i) / 3);
  const PEERS = [...Array(81).keys()].map(i => [...Array(81).keys()].filter(j => j !== i && (R(j) === R(i) || C(j) === C(i) || B(j) === B(i))));
  function fullGrid() {
    const g = Array(81).fill(0);
    const rec = i => { if (i === 81) return true; for (const d of PZ.shuf([1, 2, 3, 4, 5, 6, 7, 8, 9])) { if (PEERS[i].some(j => g[j] === d)) continue; g[i] = d; if (rec(i + 1)) return true; } g[i] = 0; return false; };
    rec(0); return g;
  }
  function cagesFor(sol, maxSize) {
    const owner = Array(81).fill(-1), cages = [];
    for (const start of PZ.shuf([...Array(81).keys()])) {
      if (owner[start] >= 0) continue;
      const want = 2 + PZ.rnd(maxSize - 1), cells = [start], used = new Set([sol[start]]); owner[start] = cages.length;
      while (cells.length < want) {
        const nb = []; cells.forEach(i => [[0, 1], [1, 0], [0, -1], [-1, 0]].forEach(([a, b]) => { const y = R(i) + a, x = C(i) + b, j = y * 9 + x; if (y >= 0 && y < 9 && x >= 0 && x < 9 && owner[j] < 0 && !used.has(sol[j])) nb.push(j); }));
        if (!nb.length) break; const j = nb[PZ.rnd(nb.length)]; owner[j] = cages.length; cells.push(j); used.add(sol[j]);
      }
      cages.push({ cells, t: cells.reduce((a, i) => a + sol[i], 0) });
    }
    return cages;
  }
  function count(cages, giv, limit, budget = { n: 60000 }) {
    const g = giv.slice(), cageOf = Array(81); cages.forEach((cg, k) => cg.cells.forEach(i => cageOf[i] = k));
    let found = 0;
    const okAt = (i, d) => {
      for (const j of PEERS[i]) if (g[j] === d) return false;
      const cg = cages[cageOf[i]]; let sum = d, empty = 0;
      for (const j of cg.cells) { if (j === i) continue; if (g[j] === d) return false; if (g[j]) sum += g[j]; else empty++; }
      if (!empty) return sum === cg.t;
      let lo = 0, hi = 0; for (let e = 0; e < empty; e++) { lo += e + 1; hi += 9 - e; }
      return sum + lo <= cg.t && sum + hi >= cg.t;
    };
    const rec = () => {
      if (found >= limit || budget.n-- < 0) return;
      let best = -1, bc = null;
      for (let i = 0; i < 81; i++) if (!g[i]) { const c = []; for (let d = 1; d <= 9; d++) if (okAt(i, d)) c.push(d); if (!c.length) return; if (!bc || c.length < bc.length) { best = i; bc = c; if (c.length === 1) break; } }
      if (best < 0) { found++; return; }
      for (const d of bc) { g[best] = d; rec(); g[best] = 0; if (found >= limit) return; }
    };
    rec(); return budget.n < 0 ? 2 : found;
  }
  function gen(diff, { size, givens }) {
    const t0 = Date.now(); let last = null;
    while (!last || Date.now() - t0 < 1500) {
      const sol = fullGrid(), cages = cagesFor(sol, size), giv = Array(81).fill(0);
      PZ.shuf([...Array(81).keys()]).slice(0, givens).forEach(i => giv[i] = sol[i]);
      last = { pz: { cages, given: giv.join('') }, sol: sol.join('') };
      // add a few givens if needed so the answer is unique
      let n = count(cages, giv, 2);
      for (const i of PZ.shuf([...Array(81).keys()])) { if (n === 1 || Date.now() - t0 > 1500) break; if (!giv[i]) { giv[i] = sol[i]; n = count(cages, giv, 2); } }
      last.pz.given = giv.join('');
      if (n === 1) return last;
    }
    return last;
  }
  const valid = (pz, str) => { const g = [...str].map(Number); if (g.includes(0)) return false; for (let i = 0; i < 81; i++) if (PEERS[i].some(j => g[j] === g[i])) return false;
    return pz.cages.every(cg => { const v = cg.cells.map(i => g[i]); return new Set(v).size === v.length && v.reduce((a, b) => a + b, 0) === cg.t; }); };
  return {
    id: 'killer', title: ['Killer Sudoku', 'Killer sudoku'],
    blurb: ['Sudoku with almost no numbers — instead, dashed cages show what their squares add up to.', 'Sudoku skoro bez čísel — místo nich čárkované klece ukazují, kolik dávají jejich políčka dohromady.'],
    rules: ['<p>As in sudoku, every row, column and 3×3 box must contain the digits 1 to 9 once each. In addition the grid is divided into dashed <b>cages</b>: the digits in a cage must add up to the small number in its corner, and no digit may repeat within a cage. Easier levels give a few digits to start with.</p>',
      '<p>Stejně jako v sudoku musí každý řádek, sloupec i čtverec 3×3 obsahovat číslice 1 až 9, každou jednou. Mřížka je navíc rozdělená do čárkovaných <b>klecí</b>: číslice v kleci musí dát součet uvedený malým číslem v jejím rohu a v jedné kleci se žádná číslice nesmí opakovat. Lehčí úrovně dávají pár číslic na začátek.</p>'],
    help: ['Tap a square, then a number (or type it).', 'Klepněte na políčko a pak na číslo (nebo ho napište).'],
    diffs: { easy: { size: 3, givens: 22, get label() { return tr('small cages', 'malé klece'); } }, medium: { size: 4, givens: 10, get label() { return tr('cages up to 4', 'klece do 4'); } }, hard: { size: 5, givens: 2, get label() { return tr('cages up to 5', 'klece do 5'); } }, expert: { size: 6, givens: 0, get label() { return tr('no givens', 'bez čísel'); } } },
    botSecs: { easy: 9, medium: 12, hard: 15, expert: 18 },
    gen, empty: pz => pz.given,
    solved: (pz, sol, str) => valid(pz, str),
    progress: (pz, sol, str) => { let ok = 0, tot = 0; for (let i = 0; i < 81; i++) if (pz.given[i] === '0') { tot++; if (str[i] === sol[i]) ok++; } return ok / tot; },
    botStep: (pz, sol, str) => { const todo = [...str].map((v, i) => v !== sol[i] ? i : -1).filter(i => i >= 0); if (!todo.length) return null; const i = todo[PZ.rnd(todo.length)]; return str.slice(0, i) + sol[i] + str.slice(i + 1); },
    render(el, o) {
      const { pz, ui } = o, g = [...o.str].map(Number), sel = ui.pz_sel, cageOf = Array(81);
      pz.cages.forEach((cg, k) => cg.cells.forEach(i => cageOf[i] = k));
      const dup = i => g[i] && PEERS[i].some(j => g[j] === g[i]);
      const cageBad = k => { const v = pz.cages[k].cells.map(i => g[i]), f = v.filter(Boolean), s = f.reduce((a, b) => a + b, 0); return new Set(f).size < f.length || s > pz.cages[k].t || (!v.includes(0) && s !== pz.cages[k].t); };
      el.innerHTML = `<div class="ksgrid pzgrid">${g.map((v, i) => { const k = cageOf[i], cg = pz.cages[k];
        const e = [R(i) === 0 || cageOf[i - 9] !== k, C(i) === 8 || cageOf[i + 1] !== k, R(i) === 8 || cageOf[i + 9] !== k, C(i) === 0 || cageOf[i - 1] !== k];
        const lab = Math.min(...cg.cells) === i ? `<small class="ksl ${cageBad(k) ? 'bad' : ''}">${cg.t}</small>` : '';
        return `<button class="ksc ${pz.given[i] !== '0' ? 'given' : 'mine'} ${sel === i ? 'sel' : ''} ${sel != null && sel !== i && v && v === g[sel] ? 'same' : ''} ${dup(i) ? 'bad' : ''} ${C(i) % 3 === 2 && C(i) < 8 ? 'br' : ''} ${R(i) % 3 === 2 && R(i) < 8 ? 'bb' : ''}" data-i="${i}">
          <i class="kscage" style="border-top-style:${e[0] ? 'dashed' : 'none'};border-right-style:${e[1] ? 'dashed' : 'none'};border-bottom-style:${e[2] ? 'dashed' : 'none'};border-left-style:${e[3] ? 'dashed' : 'none'}"></i>${lab}${v || ''}</button>`; }).join('')}</div>${o.live ? PZ.padHTML(9) : ''}`;
      if (!o.live) return;
      PZ.numberInput(el, { N: 9, cells: [...pz.given].map((v, i) => v === '0' ? i : -1).filter(i => i >= 0), cols: 9, ui, rerender: o.rerender, get: i => g[i], set: (i, d) => o.write(o.str.slice(0, i) + d + o.str.slice(i + 1)) });
    }
  };
})());

/* ===================== SHOGI ===================== */
GAMES.shogi = (() => {
  // board: 81 strings, '' or owner digit + type ('0P', '1+R'); player 0 = sente (bottom, moves up)
  const KANJI = { K: ['玉', '王'], R: '飛', B: '角', G: '金', S: '銀', N: '桂', L: '香', P: '歩', '+R': '龍', '+B': '馬', '+S': '全', '+N': '圭', '+L': '杏', '+P': 'と' };
  const LETTER = { K: 'K', R: 'R', B: 'B', G: 'G', S: 'S', N: 'N', L: 'L', P: 'P', '+R': '+R', '+B': '+B', '+S': '+S', '+N': '+N', '+L': '+L', '+P': '+P' };
  const NAMES = { K: ['King', 'Král'], R: ['Rook', 'Věž'], B: ['Bishop', 'Střelec'], G: ['Gold', 'Zlatý generál'], S: ['Silver', 'Stříbrný generál'], N: ['Knight', 'Jezdec'], L: ['Lance', 'Kopiník'], P: ['Pawn', 'Pěšec'],
    '+R': ['Dragon', 'Drak'], '+B': ['Horse', 'Kůň'], '+S': ['Promoted silver', 'Povýšené stříbro'], '+N': ['Promoted knight', 'Povýšený jezdec'], '+L': ['Promoted lance', 'Povýšený kopiník'], '+P': ['Tokin', 'Tokin'] };
  const VAL = { K: 0, R: 10, B: 8, G: 6, S: 5, N: 4, L: 3, P: 1, '+R': 12, '+B': 10, '+S': 6, '+N': 6, '+L': 6, '+P': 7 };
  const HAND = ['R', 'B', 'G', 'S', 'N', 'L', 'P'];
  const GOLD = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, 0]];
  const STEPS = { K: [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]], G: GOLD, S: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 1]], N: [[-2, -1], [-2, 1]], P: [[-1, 0]],
    '+S': GOLD, '+N': GOLD, '+L': GOLD, '+P': GOLD, '+R': [[-1, -1], [-1, 1], [1, -1], [1, 1]], '+B': [[-1, 0], [1, 0], [0, -1], [0, 1]] };
  const SLIDES = { R: [[-1, 0], [1, 0], [0, -1], [0, 1]], B: [[-1, -1], [-1, 1], [1, -1], [1, 1]], L: [[-1, 0]], '+R': [[-1, 0], [1, 0], [0, -1], [0, 1]], '+B': [[-1, -1], [-1, 1], [1, -1], [1, 1]] };
  const own = (sq, p) => sq && +sq[0] === p, typ = sq => sq.slice(1);
  const inZone = (p, r) => p === 0 ? r <= 2 : r >= 6;
  const lastRanks = (p, r, n) => p === 0 ? r < n : r > 8 - n;
  function init(opts, n, prev) {
    const B = Array(81).fill('');
    const back = ['L', 'N', 'S', 'G', 'K', 'G', 'S', 'N', 'L'];
    back.forEach((t, c) => { B[c] = '1' + t; B[72 + c] = '0' + t; });
    B[10] = '1R'; B[16] = '1B'; B[64] = '0B'; B[70] = '0R';
    for (let c = 0; c < 9; c++) { B[18 + c] = '1P'; B[54 + c] = '0P'; }
    const sente = prev ? 1 - (prev.sente ?? 0) : 0;
    return { board: B, hands: [{}, {}], turn: 0, sente, last: null, plies: 0, result: null, log: [] };
  }
  const seatOf = (s, p) => p === 0 ? s.sente : 1 - s.sente;
  const sideOf = (s, seat) => seat === s.sente ? 0 : 1;
  // squares a piece on i attacks/moves to (ignoring checks)
  function targets(B, i) {
    const sq = B[i], p = +sq[0], t = typ(sq), r = Math.floor(i / 9), c = i % 9, f = p === 0 ? 1 : -1, out = [];
    (STEPS[t] || []).forEach(([dr, dc]) => { const y = r + dr * f, x = c + dc * f; if (y >= 0 && y < 9 && x >= 0 && x < 9 && !own(B[y * 9 + x], p)) out.push(y * 9 + x); });
    (SLIDES[t] || []).forEach(([dr, dc]) => { let y = r + dr * f, x = c + dc * f; while (y >= 0 && y < 9 && x >= 0 && x < 9) { const j = y * 9 + x; if (own(B[j], p)) break; out.push(j); if (B[j]) break; y += dr * f; x += dc * f; } });
    return out;
  }
  const kingSq = (B, p) => B.indexOf(p + 'K');
  const attacked = (B, sq, by) => { for (let i = 0; i < 81; i++) if (own(B[i], by) && targets(B, i).includes(sq)) return true; return false; };
  const inCheck = (B, p) => attacked(B, kingSq(B, p), 1 - p);
  function pseudo(s, p, noDrops) {
    const B = s.board, out = [];
    for (let i = 0; i < 81; i++) if (own(B[i], p)) {
      const t = typ(B[i]), fr = Math.floor(i / 9);
      for (const j of targets(B, i)) {
        const tr = Math.floor(j / 9), can = 'RBSNLP'.includes(t) && t.length === 1 && (inZone(p, fr) || inZone(p, tr));
        const must = ((t === 'P' || t === 'L') && lastRanks(p, tr, 1)) || (t === 'N' && lastRanks(p, tr, 2));
        if (!must) out.push({ from: i, to: j, pr: false });
        if (can) out.push({ from: i, to: j, pr: true });
      }
    }
    if (noDrops) return out;
    const H = s.hands[p];
    for (const t of HAND) if (H[t]) for (let j = 0; j < 81; j++) {
      if (B[j]) continue; const r = Math.floor(j / 9), c = j % 9;
      if ((t === 'P' || t === 'L') && lastRanks(p, r, 1)) continue;
      if (t === 'N' && lastRanks(p, r, 2)) continue;
      if (t === 'P') { let two = false; for (let y = 0; y < 9; y++) if (B[y * 9 + c] === p + 'P') two = true; if (two) continue; }
      out.push({ from: -1, to: j, t });
    }
    return out;
  }
  function apply(s, m) {
    const n = { board: s.board.slice(), hands: [Object.assign({}, s.hands[0]), Object.assign({}, s.hands[1])], turn: s.turn };
    const p = s.turn, B = n.board;
    if (m.from < 0) { B[m.to] = p + m.t; n.hands[p][m.t]--; }
    else {
      if (B[m.to]) { const cap = typ(B[m.to]).replace('+', ''); n.hands[p][cap] = (n.hands[p][cap] || 0) + 1; }
      B[m.to] = p + (m.pr ? '+' : '') + typ(B[m.from]); B[m.from] = '';
    }
    n.turn = 1 - p; return n;
  }
  function legal(s) {
    const p = s.turn;
    return pseudo(s, p).filter(m => {
      const n = apply(s, m); if (inCheck(n.board, p)) return false;
      // a pawn drop may not give immediate checkmate
      if (m.from < 0 && m.t === 'P' && inCheck(n.board, 1 - p) && !pseudo(n, 1 - p).some(r => !inCheck(apply(n, r).board, 1 - p))) return false;
      return true;
    });
  }
  const sqName = i => `${9 - i % 9}${'abcdefghi'[Math.floor(i / 9)]}`;
  const note = (s, m) => m.from < 0 ? `${LETTER[m.t]}*${sqName(m.to)}` : `${LETTER[typ(s.board[m.from])]}${sqName(m.from)}${s.board[m.to] ? 'x' : '-'}${sqName(m.to)}${m.pr ? '+' : ''}`;
  function play(s0, m) {
    const s = clone(s0), mv = legal(s).find(x => x.from === m.from && x.to === m.to && !!x.pr === !!m.pr && (x.from >= 0 || x.t === m.t));
    if (!mv) return null;
    const n = apply(s, mv);
    s.log = (s.log || []).concat(note(s, mv)).slice(-200);
    s.board = n.board; s.hands = n.hands; s.turn = n.turn; s.last = [mv.from, mv.to]; s.plies++;
    if (!legal(s).length) s.result = { winners: [seatOf(s, 1 - s.turn)], text: bi('checkmate (tsumi)', 'mat (cumi)') };
    else if (s.plies >= 400) s.result = { winners: [], text: bi('move limit reached', 'dosažen limit tahů') };
    return s;
  }

  /* ---------- bot: two-ply search on material, with a bonus for checks ---------- */
  function evalSide(n, p) {
    let v = 0;
    for (let i = 0; i < 81; i++) if (n.board[i]) { const q = +n.board[i][0], t = typ(n.board[i]); v += (q === p ? 1 : -1) * VAL[t];
      if (t === 'P' || t === 'S' || t === 'G') { const r = Math.floor(i / 9); v += (q === p ? 1 : -1) * (q === 0 ? (6 - r) : (r - 2)) * .05; } }
    for (const t of HAND) v += ((n.hands[p][t] || 0) - (n.hands[1 - p][t] || 0)) * VAL[t] * 1.1;
    return v;
  }
  function bot(s, seat) {
    if (s.result || seatOf(s, s.turn) !== seat) return null;
    const p = s.turn, moves = legal(s);
    let best = null, bv = -1e9;
    for (const m of moves) {
      const n = apply(s, m);
      let worst = 1e9;
      // opponent replies: board moves only (drops rarely win material at once)
      for (const r of pseudo(n, 1 - p, true)) {
        if (n.board[r.to] === p + 'K') { worst = -1000; break; }
        const v = evalSide(apply(n, r), p); if (v < worst) worst = v;
      }
      if (worst === 1e9) worst = 500; // no reply at all: checkmate
      const v = worst + (inCheck(n.board, 1 - p) ? .3 : 0) + Math.random() * .2;
      if (v > bv) { bv = v; best = m; }
    }
    return best ? play(s, best) : null;
  }

  /* ---------- rendering ---------- */
  function render(el, s, ctx) {
    const ui = ctx.ui;
    if (ui.rev !== ctx.rev) { ui.rev = ctx.rev; ui.sel = null; ui.promo = null; }
    const mine = ctx.local ? null : ctx.seat != null ? sideOf(s, ctx.seat) : null;
    const flip = mine === 1;
    const canMove = !s.result && ctx.canAct(seatOf(s, s.turn));
    const moves = canMove ? legal(s) : [];
    const sel = ui.sel; // board index or 'h:T' for a piece in hand
    const tg = sel == null ? [] : moves.filter(m => typeof sel === 'string' ? m.from < 0 && m.t === sel.slice(2) : m.from === sel);
    const chk = inCheck(s.board, s.turn) ? kingSq(s.board, s.turn) : -1;
    const piece = (sq, extra = '') => { const p = +sq[0], t = typ(sq); const k = t === 'K' ? KANJI.K[p === 0 ? 0 : 1] : KANJI[t];
      return `<span class="sgp ${(p === 1) !== flip ? 'up' : ''} ${t[0] === '+' ? 'pro' : ''} ${extra}"><b>${k}</b><i>${LETTER[t].replace('+', '')}</i></span>`; };
    let cells = '';
    for (let k = 0; k < 81; k++) {
      const i = flip ? 80 - k : k, sq = s.board[i], t = tg.find(m => m.to === i);
      cells += `<button class="sgsq ${s.last && s.last.includes(i) ? 'lastmv' : ''} ${sel === i ? 'sel' : ''} ${i === chk ? 'check' : ''} ${t ? (sq ? 'cap' : 'dot') : ''}" data-i="${i}" aria-label="${sqName(i)}${sq ? ' ' + tr(...NAMES[typ(sq)]) : ''}">${sq ? piece(sq) : ''}</button>`;
    }
    const hand = p => `<div class="sghand ${(p === 1) !== flip ? 'top' : ''}">${ctx.chip(seatOf(s, p), p === 0 ? tr('sente ☗', 'sente ☗') : tr('gote ☖', 'gote ☖'), !s.result && s.turn === p)}
      <div class="sgh">${HAND.filter(t => s.hands[p][t]).map(t => `<button class="sghp ${sel === 'h:' + t && s.turn === p ? 'sel' : ''}" data-h="${t}" data-hp="${p}" ${canMove && s.turn === p ? '' : 'disabled'}>${piece(p + t)}${s.hands[p][t] > 1 ? `<small>×${s.hands[p][t]}</small>` : ''}</button>`).join('') || `<small class="muted">${tr('no pieces in hand', 'v ruce nic')}</small>`}</div></div>`;
    const topP = flip ? 0 : 1, botP = flip ? 1 : 0;
    el.innerHTML = `<div class="sgwrap">${hand(topP)}
      <div class="sgboard">${cells}</div>${hand(botP)}
      ${ui.promo ? `<div class="sgpromo"><p>${tr('Promote this piece?', 'Povýšit kámen?')}</p><div class="row"><button class="btn sun" data-pr="1">${tr('Promote', 'Povýšit')}</button><button class="btn ghost" data-pr="0">${tr('Keep', 'Ponechat')}</button></div></div>` : ''}
      <p class="muted small">${s.log && s.log.length ? s.log.slice(-8).join(' · ') : tr('Sente (☗, bottom) moves first.', 'Začíná sente (☗, dole).')}</p></div>`;
    const go = m => { const n = play(s, m); if (n) ctx.commit(n); };
    el.querySelector('.sgwrap').onclick = e => {
      const pr = e.target.closest('[data-pr]');
      if (pr && ui.promo) { const m = ui.promo; ui.promo = null; go(Object.assign({}, m, { pr: pr.dataset.pr === '1' })); return; }
      if (!canMove) return;
      const h = e.target.closest('[data-h]');
      if (h) { ui.sel = sel === 'h:' + h.dataset.h ? null : 'h:' + h.dataset.h; ctx.rerender(); return; }
      const b = e.target.closest('[data-i]'); if (!b) return;
      const i = +b.dataset.i, opts = tg.filter(m => m.to === i);
      if (opts.length) {
        if (opts[0].from < 0) { go(opts[0]); return; }
        if (opts.length === 2) { ui.promo = { from: opts[0].from, to: i }; ctx.rerender(); return; }
        go(opts[0]); return;
      }
      ui.sel = own(s.board[i], s.turn) && sel !== i ? i : null; ctx.rerender();
    };
  }
  return {
    id: 'shogi', players: [2, 2], ownScores: false, draws: true,
    get title() { return tr('Shogi', 'Šógi'); },
    get tag() { return tr('Strategy · 2 players', 'Strategie · 2 hráči'); },
    get blurb() { return tr('Japanese chess on a 9×9 board: promote in the enemy camp and drop captured pieces back into play as your own.', 'Japonské šachy na desce 9×9: povyšujte v nepřátelském táboře a sebrané kameny vracejte do hry jako své.'); },
    options: [],
    init, render, bot,
    status: (s, ctx) => ({ turnSeat: s.result ? -1 : seatOf(s, s.turn), text: `${s.turn === 0 ? tr('Sente ☗ to move', 'Táhne sente ☗') : tr('Gote ☖ to move', 'Táhne gote ☖')}${inCheck(s.board, s.turn) ? ' · ' + tr('check!', 'šach!') : ''}` }),
    seatLabel: (s, seat) => sideOf(s, seat) === 0 ? 'sente ☗' : 'gote ☖',
    toAct: s => s.result ? [] : [seatOf(s, s.turn)],
    botDelay: () => 700,
    get botNote() { return tr('A simple engine: it looks at every move and the opponent\'s best reply on the board, counting material (pieces in hand are worth a little more) and liking checks. It drops pieces and promotes, but it doesn\'t plan deep attacks — a fair opponent for learning.', 'Jednoduchý engine: projde všechny tahy a nejlepší soupeřovu odpověď na desce, počítá materiál (kameny v ruce mají o něco vyšší cenu) a má rád šachy. Umí shazovat i povyšovat, ale neplánuje hluboké útoky — vhodný soupeř na učení.'); },
    get rules() { return tr(`<p>Each side has a king, rook, bishop, two gold and two silver generals, two knights, two lances and nine pawns. Pieces point towards the opponent. The king moves one square any way; <b>gold</b> one square except diagonally back; <b>silver</b> one square diagonally or straight forward; <b>knight</b> jumps two forward and one sideways (only forwards); <b>lance</b> any distance straight forward; <b>pawn</b> one square forward and captures the same way; rook and bishop as in chess.</p>
      <p>The last three ranks are the promotion zone. A piece that moves into, within or out of it may <b>promote</b>: rook and bishop add the king's moves, silver, knight, lance and pawn move like gold. Pawns and lances must promote on the last rank, knights on the last two. Captured pieces change sides: on your turn you may <b>drop</b> one from your hand onto any empty square instead of moving (not a second unpromoted pawn in a file, not a pawn that gives immediate checkmate, and not where it could never move). Checkmate wins; a player with no legal move loses.</p>`,
      `<p>Každá strana má krále, věž, střelce, dva zlaté a dva stříbrné generály, dva jezdce, dva kopiníky a devět pěšců. Kameny míří na soupeře. Král táhne o jedno pole kamkoli; <b>zlatý</b> o jedno pole kromě úhlopříčně dozadu; <b>stříbrný</b> o jedno pole úhlopříčně nebo rovně vpřed; <b>jezdec</b> skáče o dvě vpřed a jedno do strany (jen vpřed); <b>kopiník</b> libovolně daleko rovně vpřed; <b>pěšec</b> o jedno pole vpřed a stejně i bere; věž a střelec jako v šachu.</p>
      <p>Poslední tři řady jsou zóna povýšení. Kámen, který do ní vstoupí, v ní táhne nebo z ní odchází, se smí <b>povýšit</b>: věž a střelec získají navíc tahy krále, stříbrný, jezdec, kopiník i pěšec táhnou jako zlatý. Pěšec a kopiník se musí povýšit na poslední řadě, jezdec na posledních dvou. Sebrané kameny mění stranu: místo tahu smíte jeden z ruky <b>shodit</b> na libovolné volné pole (ne druhého nepovýšeného pěšce do sloupce, ne pěšce, který dá okamžitý mat, a ne tam, odkud by se už nemohl pohnout). Mat vyhrává; hráč bez možného tahu prohrává.</p>`); },
    _test: { init, legal, play, bot, apply }
  };
})();

/* ===================== CHATURANGA ===================== */
GAMES.chaturanga = (() => {
  // board: 64 strings, '' or colour + type ('wR'); R ratha, N ashva, E gaja (elephant), M mantri, K raja, P padati
  const VAL = { K: 0, R: 5, N: 3, E: 1.6, M: 1.8, P: 1 };
  const GLYPH = { K: '♚', M: '♛', R: '♜', N: '♞', E: '♝', P: '♟' };
  const NAMES = { K: ['Raja (king)', 'Rádža (král)'], M: ['Mantri (counsellor)', 'Mantrí (rádce)'], R: ['Ratha (chariot)', 'Ratha (vůz)'], N: ['Ashva (horse)', 'Ašva (kůň)'], E: ['Gaja (elephant)', 'Gadža (slon)'], P: ['Padati (foot soldier)', 'Padáti (pěšák)'] };
  const LETTER = { K: 'K', M: 'M', R: 'R', N: 'N', E: 'E', P: '' };
  const opp = c => c === 'w' ? 'b' : 'w';
  function init(opts, n, prev) {
    const B = Array(64).fill(''), back = ['R', 'N', 'E', 'M', 'K', 'E', 'N', 'R'];
    back.forEach((t, f) => { B[f] = 'b' + t; B[56 + f] = 'w' + t; });
    for (let f = 0; f < 8; f++) { B[8 + f] = 'bP'; B[48 + f] = 'wP'; }
    const white = prev ? 1 - (prev.white ?? 0) : 0;
    return { board: B, turn: 'w', white, last: null, plies: 0, result: null, log: [] };
  }
  const seatOf = (s, c) => c === 'w' ? s.white : 1 - s.white;
  function targets(B, i, attacksOnly) {
    const p = B[i], c = p[0], t = p[1], r = i >> 3, f = i & 7, out = [];
    const add = (y, x, mode) => { if (y < 0 || y > 7 || x < 0 || x > 7) return false; const j = y * 8 + x, q = B[j]; if (q && q[0] === c) return false; if (mode === 'move' && q) return false; if (mode === 'cap' && !q && !attacksOnly) return false; out.push(j); return !q; };
    if (t === 'K') for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (a || b) add(r + a, f + b);
    if (t === 'M') [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([a, b]) => add(r + a, f + b));
    if (t === 'E') [[-2, -2], [-2, 2], [2, -2], [2, 2]].forEach(([a, b]) => add(r + a, f + b));
    if (t === 'N') [[-2, -1], [-2, 1], [2, -1], [2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2]].forEach(([a, b]) => add(r + a, f + b));
    if (t === 'R') [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([a, b]) => { for (let k = 1; k < 8; k++) if (!add(r + a * k, f + b * k)) break; });
    if (t === 'P') { const d = c === 'w' ? -1 : 1; if (!attacksOnly) add(r + d, f, 'move'); add(r + d, f - 1, 'cap'); add(r + d, f + 1, 'cap'); }
    return out;
  }
  const kingSq = (B, c) => B.indexOf(c + 'K');
  const attacked = (B, sq, by) => { for (let i = 0; i < 64; i++) if (B[i] && B[i][0] === by && targets(B, i, true).includes(sq)) return true; return false; };
  const inCheck = (B, c) => attacked(B, kingSq(B, c), opp(c));
  function apply(B, m) { const n = B.slice(); n[m.to] = n[m.from]; n[m.from] = ''; const r = m.to >> 3; if (n[m.to][1] === 'P' && (r === 0 || r === 7)) n[m.to] = n[m.to][0] + 'M'; return n; }
  function legal(s) { const c = s.turn, out = []; for (let i = 0; i < 64; i++) if (s.board[i] && s.board[i][0] === c) for (const j of targets(s.board, i)) { const n = apply(s.board, { from: i, to: j }); if (!inCheck(n, c)) out.push({ from: i, to: j }); } return out; }
  const sqName = i => 'abcdefgh'[i & 7] + (8 - (i >> 3));
  const bare = (B, c) => B.every(p => !p || p[0] !== c || p[1] === 'K');
  function play(s0, m) {
    const s = clone(s0), mv = legal(s).find(x => x.from === m.from && x.to === m.to); if (!mv) return null;
    const p = s.board[mv.from], cap = s.board[mv.to];
    s.log = (s.log || []).concat(`${LETTER[p[1]]}${cap && p[1] === 'P' ? 'abcdefgh'[mv.from & 7] : ''}${cap ? 'x' : ''}${sqName(mv.to)}`).slice(-200);
    s.board = apply(s.board, mv); s.last = [mv.from, mv.to]; s.turn = opp(s.turn); s.plies++;
    const mover = opp(s.turn);
    if (!legal(s).length) s.result = inCheck(s.board, s.turn) ? { winners: [seatOf(s, mover)], text: bi('checkmate', 'mat') } : { winners: [], text: bi('stalemate', 'pat') };
    else if (bare(s.board, s.turn) && !bare(s.board, mover)) s.result = { winners: [seatOf(s, mover)], text: bi('bare king — only the raja is left', 'holý král — zbyl jen rádža') };
    else if (s.plies >= 300) s.result = { winners: [], text: bi('move limit reached', 'dosažen limit tahů') };
    return s;
  }

  /* ---------- bot: three-ply alpha-beta on material and a little mobility ---------- */
  function evalB(B, c) { let v = 0; for (let i = 0; i < 64; i++) if (B[i]) { const k = B[i][0] === c ? 1 : -1, t = B[i][1]; v += k * VAL[t]; if (t === 'P') { const r = i >> 3; v += k * .06 * (B[i][0] === 'w' ? 6 - r : r - 1); } if ((t === 'N' || t === 'M') && (i >> 3) > 1 && (i >> 3) < 6 && (i & 7) > 1 && (i & 7) < 6) v += k * .15; } return v; }
  // fast search: pseudo-legal moves, a captured king ends the line
  function search(B, turn, depth, a, b, c) {
    if (!depth) return evalB(B, c);
    const max = turn === c, moves = [];
    for (let i = 0; i < 64; i++) if (B[i] && B[i][0] === turn) for (const j of targets(B, i)) { if (B[j] && B[j][1] === 'K') return max ? 1000 : -1000; moves.push([i, j, B[j] ? VAL[B[j][1]] : 0]); }
    moves.sort((x, y) => y[2] - x[2]);
    for (const [i, j] of moves) {
      const v = search(apply(B, { from: i, to: j }), opp(turn), depth - 1, a, b, c);
      if (max) { if (v > a) a = v; } else if (v < b) b = v;
      if (a >= b) break;
    }
    return max ? a : b;
  }
  function bot(s, seat) {
    if (s.result || seatOf(s, s.turn) !== seat) return null;
    const c = s.turn; let best = null, bv = -1e9;
    for (const m of legal(s)) { const nb = apply(s.board, m); const n2 = { board: nb, turn: opp(c) }; const v = (!legal(n2).length ? (inCheck(nb, opp(c)) ? 999 : -5) : search(nb, opp(c), 3, -1e9, 1e9, c)) + Math.random() * .15; if (v > bv) { bv = v; best = m; } }
    return best ? play(s, best) : null;
  }

  function render(el, s, ctx) {
    const ui = ctx.ui;
    if (ui.rev !== ctx.rev) { ui.rev = ctx.rev; ui.sel = null; }
    const mine = ctx.local ? null : ctx.seat === s.white ? 'w' : ctx.seat === 1 - s.white ? 'b' : null;
    const flip = mine === 'b', canMove = !s.result && ctx.canAct(seatOf(s, s.turn));
    const moves = canMove ? legal(s) : [], tg = ui.sel != null ? moves.filter(m => m.from === ui.sel) : [];
    const chk = inCheck(s.board, s.turn) ? kingSq(s.board, s.turn) : -1;
    let cells = '';
    for (let k = 0; k < 64; k++) {
      const i = flip ? 63 - k : k, r = i >> 3, f = i & 7, p = s.board[i], t = tg.find(m => m.to === i);
      const lblF = (flip ? r === 0 : r === 7) ? `<span class="cf">${'abcdefgh'[f]}</span>` : '', lblR = (flip ? f === 7 : f === 0) ? `<span class="cr">${8 - r}</span>` : '';
      cells += `<button class="sq ${(r + f) % 2 ? 'dk' : 'lt'} ${s.last && s.last.includes(i) ? 'lastmv' : ''} ${ui.sel === i ? 'sel' : ''} ${i === chk ? 'check' : ''} ${t ? (p ? 'cap' : 'dot') : ''}" data-i="${i}" aria-label="${sqName(i)}${p ? ' ' + tr(...NAMES[p[1]]) : ''}">${lblR}${lblF}${p ? `<span class="pc ${p[0]} ctp ${p[1] === 'E' ? 'eleph' : ''} ${p[1] === 'M' ? 'mantri' : ''}">${GLYPH[p[1]]}︎</span>` : ''}</button>`;
    }
    const topC = flip ? 'w' : 'b', botC = flip ? 'b' : 'w', colName = c => c === 'w' ? tr('White', 'Bílý') : tr('Black', 'Černý');
    el.innerHTML = `<div class="chess-wrap"><div class="board-col"><div class="pline">${ctx.chip(seatOf(s, topC), colName(topC), !s.result && s.turn === topC)}</div>
      <div class="chessboard board ctboard" style="--lt:#efd9a7;--dk:#b5793e">${cells}</div>
      <div class="pline">${ctx.chip(seatOf(s, botC), colName(botC), !s.result && s.turn === botC)}</div>
      <p class="muted small">${s.log.length ? s.log.slice(-10).map((x, k, a) => `${x}`).join(' · ') : tr('White moves first. ♝ is the elephant (jumps two diagonally), ♛ the counsellor (one step diagonally).', 'Začíná bílý. ♝ je slon (skáče o dvě pole úhlopříčně), ♛ rádce (o jedno pole úhlopříčně).')}</p></div></div>`;
    el.querySelector('.board').onclick = e => {
      if (!canMove) return; const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i;
      if (tg.some(m => m.to === i)) { const n = play(s, { from: ui.sel, to: i }); if (n) ctx.commit(n); return; }
      ui.sel = s.board[i] && s.board[i][0] === s.turn && ui.sel !== i ? i : null; ctx.rerender();
    };
  }
  return {
    id: 'chaturanga', players: [2, 2], ownScores: false, draws: true,
    get title() { return tr('Chaturanga', 'Čaturanga'); },
    get tag() { return tr('Strategy · 2 players', 'Strategie · 2 hráči'); },
    get blurb() { return tr('The ancient Indian ancestor of chess: elephants leap, the counsellor creeps one step diagonally, and baring the enemy king wins too.', 'Staroindický předek šachu: sloni skáčou, rádce se plíží o pole úhlopříčně a vyhrává i obnažení soupeřova krále.'); },
    options: [],
    init, render, bot,
    status: (s, ctx) => ({ turnSeat: s.result ? -1 : seatOf(s, s.turn), text: `${s.turn === 'w' ? tr('White to move', 'Táhne bílý') : tr('Black to move', 'Táhne černý')}${inCheck(s.board, s.turn) ? ' · ' + tr('check!', 'šach!') : ''}` }),
    seatLabel: (s, seat) => seat === s.white ? tr('White', 'Bílý') : tr('Black', 'Černý'),
    toAct: s => s.result ? [] : [seatOf(s, s.turn)],
    botDelay: () => 600,
    get botNote() { return tr('Looks three half-moves ahead, counting material and liking central horses and counsellors. It plays sensibly but makes plenty of mistakes.', 'Dívá se tři půltahy dopředu, počítá materiál a má rád koně a rádce ve středu. Hraje rozumně, ale chyb udělá dost.'); },
    get rules() { return tr(`<p>Chaturanga is the oldest known form of chess (India, around the 6th century). The pieces move like this: <b>raja</b> (king) one square any way; <b>ratha</b> (chariot) like a rook; <b>ashva</b> (horse) like a knight; <b>gaja</b> (elephant, ♝) jumps exactly two squares diagonally, leaping over anything in between; <b>mantri</b> (counsellor, ♛) one square diagonally; <b>padati</b> (foot soldier) one square forward, capturing one square diagonally forward — no double step — and it becomes a mantri on the last rank. There is no castling.</p>
      <p>Checkmate wins. You also win by <b>baring</b> the enemy king — capturing everything except the raja. Stalemate is played here as a draw (historical sources disagree), and so is a game that reaches 300 half-moves.</p>`,
      `<p>Čaturanga je nejstarší známá podoba šachu (Indie, zhruba 6. století). Kameny táhnou takto: <b>rádža</b> (král) o jedno pole kamkoli; <b>ratha</b> (vůz) jako věž; <b>ašva</b> (kůň) jako jezdec; <b>gadža</b> (slon, ♝) skáče přesně o dvě pole úhlopříčně a přeskakuje vše mezi; <b>mantrí</b> (rádce, ♛) o jedno pole úhlopříčně; <b>padáti</b> (pěšák) o jedno pole vpřed a bere o pole úhlopříčně vpřed — bez dvojkroku — a na poslední řadě se mění v mantrího. Rošáda neexistuje.</p>
      <p>Mat vyhrává. Vyhrát lze i <b>obnažením</b> soupeřova krále — sebráním všeho kromě rádži. Pat se zde hraje jako remíza (historické prameny se rozcházejí), stejně jako hra, která dosáhne 300 půltahů.</p>`); },
    _test: { init, legal, play, bot }
  };
})();

/* ===================== OVČÍ PŘETAHOVANÁ (Sheep Shove) ===================== */
// A push-and-match duel: shove a piece into the board from the top or a side; lines of three or
// more vanish for points; every 50-point lead pulls a sheep across the rope.
GAMES.ovce = (() => {
  const W = 6, H = 6, SHEEP = 8, STEP = 50;
  // kinds: 0 clover, 1 apple, 2 bell, 3 heart, 4 star; 9 = rainbow wildcard
  const KINDS = [{ g: '☘', c: '#1f9d55', v: 10, w: 30, z: 1 }, { g: '⬤', c: '#e8432a', v: 15, w: 26, z: .62 }, { g: '◆', c: '#c99a3c', v: 20, w: 20, z: .95 }, { g: '♥', c: '#d6377f', v: 25, w: 14, z: 1.3 }, { g: '★', c: '#6d8f2a', v: 40, w: 7, z: 1.05 }];
  const WILD = 9;
  const rnd = n => { try { const u = new Uint32Array(1); crypto.getRandomValues(u); return u[0] % n; } catch (e) { return Math.floor(Math.random() * n); } };
  const randPiece = () => { if (rnd(100) < 4) return WILD; let r = rnd(KINDS.reduce((a, k) => a + k.w, 0)); for (let k = 0; k < KINDS.length; k++) { if (r < KINDS[k].w) return k; r -= KINDS[k].w; } return 0; };
  const idx = (r, c) => r * W + c;
  // find every run of 3+ (wildcards join any run); returns cells to clear and the points they earn
  function findRuns(B) {
    const hit = new Set(); let pts = 0;
    const scan = cells => {
      let i = 0;
      while (i < cells.length) {
        if (B[cells[i]] < 0) { i++; continue; }
        // the run's kind is the first non-wild piece
        let kind = -1, j = i;
        while (j < cells.length && B[cells[j]] >= 0) { const v = B[cells[j]]; if (v !== WILD) { if (kind < 0) kind = v; else if (v !== kind) break; } j++; }
        const len = j - i;
        if (len >= 3) { const base = kind < 0 ? 30 : KINDS[kind].v; pts += base * len * (len >= 5 ? 2 : len === 4 ? 1.5 : 1); for (let k = i; k < j; k++) hit.add(cells[k]); }
        // restart just after the first piece so overlapping runs after a wildcard still count
        i = len >= 3 ? j : i + 1;
      }
    };
    for (let r = 0; r < H; r++) scan([...Array(W).keys()].map(c => idx(r, c)));
    for (let c = 0; c < W; c++) scan([...Array(H).keys()].map(r => idx(r, c)));
    return { hit, pts: Math.round(pts) };
  }
  const gravity = B => { for (let c = 0; c < W; c++) { const col = []; for (let r = H - 1; r >= 0; r--) if (B[idx(r, c)] >= 0) col.push(B[idx(r, c)]); for (let r = H - 1, k = 0; r >= 0; r--, k++) B[idx(r, c)] = k < col.length ? col[k] : -1; } };
  // push piece p: 't' + column (from the top), 'l' / 'r' + row (from a side)
  function push(B0, mv, p) {
    const B = B0.slice(), d = mv[0], k = +mv.slice(1);
    if (d === 't') {
      const cells = [...Array(H).keys()].map(r => idx(r, k));
      const free = cells.filter(i => B[i] < 0);
      if (free.length) B[free[free.length - 1]] = p;
      else { for (let r = H - 1; r > 0; r--) B[idx(r, k)] = B[idx(r - 1, k)]; B[idx(0, k)] = p; }
    } else {
      const cols = d === 'l' ? [...Array(W).keys()] : [...Array(W).keys()].reverse(), cells = cols.map(c => idx(k, c));
      let e = cells.findIndex(i => B[i] < 0); if (e < 0) e = cells.length - 1; // no gap: the far piece is pushed off
      for (let j = e; j > 0; j--) B[cells[j]] = B[cells[j - 1]];
      B[cells[0]] = p;
      gravity(B);
    }
    return B;
  }
  function resolve(B0) {
    let B = B0.slice(), total = 0, chain = 0; const flashes = [];
    for (;;) {
      const { hit, pts } = findRuns(B); if (!hit.size) break;
      chain++; total += pts * chain; flashes.push([...hit]);
      hit.forEach(i => B[i] = -1); gravity(B);
    }
    return { B, pts: total, chain, flashes };
  }
  function freshBoard() {
    for (;;) { const B = Array(W * H).fill(-1); for (let r = 2; r < H; r++) for (let c = 0; c < W; c++) { let k; do { k = randPiece(); } while (k === WILD); B[idx(r, c)] = k; } if (!findRuns(B).hit.size) return B; }
  }
  function init(opts, n, prev) {
    return { opts: { turns: opts.turns || '20' }, n: 2, B: freshBoard(), next: [randPiece(), randPiece(), randPiece()], score: [0, 0], turn: prev ? 1 - (prev.first || 0) : 0, first: prev ? 1 - (prev.first || 0) : 0,
      moves: 0, last: null, result: null, wins: prev && prev.wins ? prev.wins.slice() : [0, 0] };
  }
  const sheepOf = s => { const lead = Math.trunc((s.score[0] - s.score[1]) / STEP); const a = Math.max(0, Math.min(SHEEP, SHEEP / 2 + lead)); return [a, SHEEP - a]; };
  const MOVES = [...[...Array(W).keys()].map(c => 't' + c), ...[...Array(H).keys()].map(r => 'l' + r), ...[...Array(H).keys()].map(r => 'r' + r)];
  function act(s0, p, mv) {
    if (s0.result || s0.turn !== p || !MOVES.includes(mv)) return null;
    const s = clone(s0), piece = s.next[0];
    const pushed = push(s.B, mv, piece), res = resolve(pushed);
    s.B = res.B; s.score[p] += res.pts; s.next = s.next.slice(1).concat(randPiece()); s.moves++;
    s.last = { p, mv, pts: res.pts, chain: res.chain, piece };
    const sh = sheepOf(s);
    if (sh[0] === SHEEP || sh[1] === SHEEP) { const w = sh[0] === SHEEP ? 0 : 1; s.wins[w]++; s.result = { winners: [w], text: bi('pulled every sheep over the line', 'má na své straně všechny ovečky') }; return s; }
    if (s.moves >= 2 * +s.opts.turns) {
      const w = s.score[0] === s.score[1] ? null : s.score[0] > s.score[1] ? 0 : 1;
      if (w != null) s.wins[w]++;
      s.result = { winners: w == null ? [] : [w], text: bi(`${Math.max(...s.score)} to ${Math.min(...s.score)} after all turns`, `${Math.max(...s.score)} : ${Math.min(...s.score)} po všech tazích`) };
      return s;
    }
    s.turn = 1 - p; return s;
  }
  /* ---------- bot: tries every shove and keeps the best, looking one step at what the next piece could do for the opponent ---------- */
  function bot(s, p) {
    if (s.result || s.turn !== p) return null;
    let best = null, bv = -1e9;
    for (const mv of MOVES) {
      const r = resolve(push(s.B, mv, s.next[0]));
      let opp = 0; for (const m2 of MOVES) opp = Math.max(opp, resolve(push(r.B, m2, s.next[1])).pts);
      const v = r.pts - opp * .6 + Math.random() * 4;
      if (v > bv) { bv = v; best = mv; }
    }
    return act(s, p, best);
  }
  const pieceHTML = (k, extra = '') => k < 0 ? '' : k === WILD ? `<span class="ovp wild ${extra}">✦</span>` : `<span class="ovp ${extra}" style="--c:${KINDS[k].c};--z:${KINDS[k].z}">${KINDS[k].g}</span>`;
  function render(el, s, ctx) {
    const ui = ctx.ui, myTurn = !s.result && ctx.canAct(s.turn);
    const sh = sheepOf(s), L = s.last;
    const fresh = ui.seenMv !== s.moves; ui.seenMv = s.moves;
    const preview = myTurn && ui.hover ? push(s.B, ui.hover, s.next[0]) : null;
    const cell = i => `<div class="ovc">${pieceHTML(preview ? preview[i] : s.B[i], preview && preview[i] !== s.B[i] ? 'ghost' : '')}</div>`;
    const arrow = (mv, ch) => `<button class="ova" data-mv="${mv}" ${myTurn ? '' : 'disabled'} aria-label="${mv}">${ch}</button>`;
    let grid = `<div></div>${[...Array(W).keys()].map(c => arrow('t' + c, '▼')).join('')}<div></div>`;
    for (let r = 0; r < H; r++) grid += arrow('l' + r, '▶') + [...Array(W).keys()].map(c => cell(idx(r, c))).join('') + arrow('r' + r, '◀');
    const rope = `<div class="ovrope" style="--a:${sh[0] / SHEEP * 100}%">${[...Array(SHEEP).keys()].map(k => `<span class="ovsh ${k < sh[0] ? 'a' : 'b'}">🐑</span>`).join('')}</div>`;
    const lead = s.score[0] - s.score[1];
    el.innerHTML = `<div class="ovwrap">
      <div class="ovtop">${[0, 1].map(p => `<div class="ovpl ${p === s.turn && !s.result ? 'now' : ''}">${ctx.chip(p, '', p === s.turn && !s.result)}<b>${s.score[p]}</b><small>🐑 ${sh[p]}</small></div>`).join('<span class="ovvs">vs</span>')}</div>
      ${rope}<p class="muted small ovinfo">${tr(`Every ${STEP} points of lead pulls a sheep across. Pull all ${SHEEP} — or lead after ${s.opts.turns} turns each — to win.`, `Každých ${STEP} bodů náskoku přetáhne jednu ovečku. Vyhrává, kdo přetáhne všech ${SHEEP} — nebo kdo vede po ${s.opts.turns} tazích každého.`)} · ${tr('turn', 'tah')} ${Math.floor(s.moves / 2) + 1}/${s.opts.turns}${lead ? ` · ${tr('next sheep in', 'další ovečka za')} ${STEP - Math.abs(lead) % STEP}` : ''}</p>
      <div class="ovmain"><div class="ovgrid ${fresh && L && L.pts ? 'flash' : ''}">${grid}</div>
        <div class="ovside"><small>${tr('Next', 'Na řadě')}</small>${pieceHTML(s.next[0], 'big')}<small>${tr('then', 'potom')}</small><div class="ovq">${pieceHTML(s.next[1])}${pieceHTML(s.next[2])}</div>
          <div class="ovlegend">${KINDS.map(k => `<span><i style="color:${k.c};font-size:${13 * k.z}px">${k.g}</i>${k.v}</span>`).join('')}<span><i class="wild">✦</i>${tr('any', 'žolík')}</span></div></div></div>
      <p class="ovmsg">${L ? (L.pts ? tr(`${esc(ctx.name(L.p))} scored ${L.pts}${L.chain > 1 ? ` with a ${L.chain}× chain!` : '!'}`, `${esc(ctx.name(L.p))}: ${L.pts} bodů${L.chain > 1 ? `, řetězec ${L.chain}×!` : '!'}`) : tr(`${esc(ctx.name(L.p))} shoved without scoring.`, `${esc(ctx.name(L.p))}: zatlačeno bez bodů.`)) : ''}
        ${!s.result ? (myTurn ? ` ${tr('Your turn — pick an arrow to shove the piece in.', 'Jste na tahu — vyberte šipku a zatlačte kámen.')}` : ` ${tr('Waiting for', 'Na tahu je')} ${esc(ctx.name(s.turn))}…`) : ''}</p></div>`;
    const g = el.querySelector('.ovgrid');
    g.onclick = e => { const a = e.target.closest('[data-mv]'); if (!a || !myTurn) return; ui.hover = null; const n = act(s, s.turn, a.dataset.mv); if (n) ctx.commit(n); };
    g.onmouseover = e => { const a = e.target.closest('[data-mv]'); const v = a && myTurn ? a.dataset.mv : null; if (v !== ui.hover) { ui.hover = v; ctx.rerender(); } };
    g.onmouseleave = () => { if (ui.hover) { ui.hover = null; ctx.rerender(); } };
  }
  return {
    id: 'ovce', players: [2, 2], ownScores: true, draws: false,
    get title() { return tr('Sheep Shove', 'Ovčí přetahovaná'); },
    get tag() { return tr('Match & push · 2 players', 'Zatlač a spoj · 2 hráči'); },
    get blurb() { return tr('Shove pieces into the board from the top or the sides, line up three or more for points and chain combos — every 50-point lead pulls a sheep to your side of the rope.', 'Zatlačujte kameny do desky shora nebo z boků, spojujte tři a víc stejných pro body a řetězce — každých 50 bodů náskoku přetáhne ovečku na vaši stranu.'); },
    get options() { return [{ key: 'turns', label: tr('Length', 'Délka'), choices: [['12', tr('Short — 12 turns each', 'Krátká — 12 tahů')], ['20', tr('Normal — 20 turns each', 'Normální — 20 tahů')], ['40', tr('Long — 40 turns each', 'Dlouhá — 40 tahů')]], def: '20' }]; },
    init, render, bot,
    status: (s, ctx) => ({ turnSeat: s.result ? -1 : s.turn, text: `${ctx.name(0)} ${s.score[0]} : ${s.score[1]} ${ctx.name(1)}` }),
    toAct: s => s.result ? [] : [s.turn],
    botDelay: () => 900,
    get botNote() { return tr('Tries all 18 shoves, keeps the one that scores most, and avoids handing you an easy combo with the next piece.', 'Vyzkouší všech 18 zatlačení, vybere to, které dá nejvíc bodů, a snaží se vám nenechat snadnou kombinaci s dalším kamenem.'); },
    get rules() { return tr(`<p>The players take turns. On your turn you get the piece shown as <b>Next</b> and shove it into the 6×6 board with one of the arrows: from the top it drops down the column (if the column is full, everything slides down and the bottom piece falls out); from a side it pushes along the row (into the first gap, or the far piece is pushed out) and then everything falls down.</p>
      <p>Three or more identical pieces in a row or column vanish and score their value per piece — ☘ 10, ⬤ 15, ◆ 20, ♥ 25, ★ 40; four in a line count ×1.5 and five or more ×2. Pieces above fall down and new lines score again with a growing chain multiplier (×2, ×3…). The rare rainbow ✦ joins any line. All points go to the player who shoved.</p>
      <p>Eight sheep stand on a rope between you. Every ${STEP} points of lead pulls one sheep to the leader's side. Pull all eight to win at once; otherwise the higher score after the agreed number of turns wins.</p>`,
      `<p>Hráči se střídají. Na tahu dostanete kámen označený <b>Na řadě</b> a jednou ze šipek ho zatlačíte do desky 6×6: shora spadne do sloupce (je-li sloupec plný, vše se posune dolů a spodní kámen vypadne); z boku posune řadu (do první mezery, jinak vytlačí kámen na druhém konci) a pak vše spadne dolů.</p>
      <p>Tři a víc stejných kamenů v řádku nebo sloupci zmizí a každý přinese svou hodnotu — ☘ 10, ⬤ 15, ◆ 20, ♥ 25, ★ 40; čtyři v řadě se počítají ×1,5, pět a víc ×2. Kameny nad nimi spadnou a nové řady se počítají znovu s rostoucím násobitelem řetězce (×2, ×3…). Vzácný duhový ✦ se přidá k jakékoli řadě. Všechny body získá ten, kdo zatlačil.</p>
      <p>Mezi vámi stojí na laně osm oveček. Každých ${STEP} bodů náskoku přetáhne jednu ovečku na stranu vedoucího. Kdo přetáhne všech osm, vyhrává hned; jinak po dohodnutém počtu tahů vyhrává vyšší skóre.</p>`); },
    _test: { init, act, bot, push, resolve, findRuns }
  };
})();

/* ===================== COMPUTER OPPONENTS ===================== */
// Each game gets: bot(state, seat, nameFn) -> next state (or null), toAct(state) -> seats that must act now, botNote (strategy summary).
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const setBot = (id, o) => Object.defineProperties(GAMES[id], Object.getOwnPropertyDescriptors(o));

/* ---------- Chess: 2-ply alpha-beta + capture search, material and piece placement ---------- */
{
  const C = GAMES.chess._test;
  const V = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 0 };
  const centre = i => 3.5 - Math.max(Math.abs((i >> 3) - 3.5), Math.abs((i & 7) - 3.5));
  function evalW(b) {
    let sc = 0;
    for (let i = 0; i < 64; i++) {
      const p = b[i]; if (!p) continue;
      let v = V[p[1]];
      if (p[1] === 'N' || p[1] === 'B') v += centre(i) * 9;
      if (p[1] === 'P') { const adv = p[0] === 'w' ? 6 - (i >> 3) : (i >> 3) - 1; v += adv * 7 + (centre(i) >= 2.5 ? 12 : 0); }
      if (p[1] === 'K') { const home = p[0] === 'w' ? 7 : 0; v += (i >> 3) === home ? 15 : -20; }
      sc += p[0] === 'w' ? v : -v;
    }
    return sc;
  }
  const side = s => (s.turn === 'w' ? 1 : -1) * evalW(s.board);
  const capVal = (s, m) => (s.board[m.to] ? V[s.board[m.to][1]] * 10 - V[s.board[m.from][1]] : 0) + (m.promo === 'Q' ? 800 : 0);
  function qs(s, a, b, d) {
    const stand = side(s);
    if (d === 0) return stand;
    if (stand >= b) return stand;
    if (stand > a) a = stand;
    const caps = C.legal(s).filter(m => s.board[m.to] || m.ep || m.promo === 'Q').sort((x, y) => capVal(s, y) - capVal(s, x));
    for (const m of caps) { const v = -qs(C.quick(s, m), -b, -a, d - 1); if (v >= b) return v; if (v > a) a = v; }
    return a;
  }
  function search(s, d, a, b) {
    const ms = C.legal(s);
    if (!ms.length) return C.inCheck(s.board, s.turn) ? -100000 - d : 0;
    if (d === 0) return qs(s, a, b, 3);
    ms.sort((x, y) => capVal(s, y) - capVal(s, x));
    for (const m of ms) { const v = -search(C.quick(s, m), d - 1, -b, -a); if (v >= b) return v; if (v > a) a = v; }
    return a;
  }
  setBot('chess', {
    bot(s) {
      if (s.result) return null;
      const ms = C.legal(s).filter(m => !m.promo || m.promo === 'Q');
      let best = null, bv = -Infinity;
      for (const m of ms) {
        const v = -search(C.quick(s, m), 1, -Infinity, Infinity) + Math.random() * 12;
        if (v > bv) { bv = v; best = m; }
      }
      return best ? C.doMove(s, best) : null;
    },
    get botNote() { return tr('Looks two moves ahead and checks every capture sequence. It counts material, develops knights and bishops to the centre, pushes central pawns and keeps its king safe.', 'Dívá se dva tahy dopředu a propočítá všechny sekvence braní. Počítá materiál, vyvíjí jezdce a střelce do centra, tlačí centrální pěšce a hlídá krále.'); }
  });
}

/* ---------- Go: tactical heuristics ---------- */
{
  const G = GAMES.go._test;
  const nbs = (n, i) => { const r = Math.floor(i / n), c = i % n, o = []; if (r) o.push(i - n); if (r < n - 1) o.push(i + n); if (c) o.push(i - 1); if (c < n - 1) o.push(i + 1); return o; };
  function group(b, n, i) {
    const col = b[i], st = [i], seen = new Set([i]), libs = new Set();
    for (let k = 0; k < st.length; k++) for (const j of nbs(n, st[k])) { if (b[j] === '.') libs.add(j); else if (b[j] === col && !seen.has(j)) { seen.add(j); st.push(j); } }
    return { st, libs };
  }
  setBot('go', {
    toAct(s) { if (s.result) return []; if (s.phase === 'score') return [0, 1].filter(p => !s.accept[p]); return [s.turn === 'b' ? s.black : 1 - s.black]; },
    bot(s, seat) {
      if (s.phase === 'score') {
        const n2 = clone(s); n2.accept[seat] = true;
        if (n2.accept[0] && n2.accept[1]) { const f = G.score(n2), diff = Math.abs(f.black - f.white), by = bi(`by ${diff} points`, `o ${String(diff).replace('.', ',')} bodu`); n2.result = { winners: [f.black > f.white ? s.black : 1 - s.black], text: by }; }
        return n2;
      }
      const n = s.n, b = s.board, me = s.turn, op = me === 'b' ? 'w' : 'b';
      if (s.last === -2 && s.moveNo > n * n * 0.55) return G.pass(s);
      const stars = new Set(n === 9 ? [20, 24, 40, 56, 60] : n === 13 ? [42, 48, 84, 120, 126] : []);
      const early = s.moveNo < n * n / 5;
      let best = null, bv = -Infinity;
      for (let i = 0; i < n * n; i++) {
        if (b[i] !== '.') continue;
        const r = G.play(s, i); if (r.err) continue;
        const nb = r.state.board, near = nbs(n, i);
        let v = Math.random() * 8;
        const caps = r.state.caps[me] - s.caps[me];
        v += caps * 120;
        // rescue own groups in atari
        for (const j of near) if (b[j] === me) { const g = group(b, n, j); if (g.libs.size === 1) v += 90 * g.st.length; }
        const mine = group(nb, n, i);
        if (mine.libs.size === 1 && !caps) v -= 250 + 40 * mine.st.length;
        else if (mine.libs.size === 2 && !caps) v -= 15;
        // attack: put opponent groups in atari / reduce liberties
        for (const j of near) if (nb[j] === op) { const g = group(nb, n, j); if (g.libs.size === 1) v += 35 * g.st.length; else if (g.libs.size === 2) v += 6 * g.st.length; }
        // don't fill own eyes
        if (near.every(j => b[j] === me)) v -= 400;
        // shape and position
        const adj = near.filter(j => b[j] !== '.').length;
        v += adj ? 12 : 0;
        const r0 = Math.floor(i / n), c0 = i % n, line = Math.min(r0, c0, n - 1 - r0, n - 1 - c0);
        if (early) { if (stars.has(i)) v += 45; if (line === 0) v -= 40; if (line === 1) v -= 12; if (line === 2 || line === 3) v += 10; }
        else if (line === 0 && !caps) v -= 10;
        // territory feel: points mostly surrounded by my stones
        let myN = 0, opN = 0;
        for (let k = 0; k < n * n; k++) if (nb[k] !== '.') { const d = Math.abs(Math.floor(k / n) - r0) + Math.abs(k % n - c0); if (d <= 2) { if (nb[k] === me) myN++; else opN++; } }
        v += Math.min(opN, 4) * 4 - Math.max(0, myN - 4) * 6;
        if (v > bv) { bv = v; best = r.state; }
      }
      if (!best || bv < -100) return G.pass(s);
      return best;
    },
    get botNote() { return tr('Captures stones in atari, rescues its own groups, never fills its own eyes or plays into self-atari, opens on the star points and 3rd–4th lines, and passes when nothing useful is left. It accepts the score you mark.', 'Bere kameny v atari, zachraňuje své skupiny, nikdy nezaplní vlastní oko ani nehraje do sebe-atari, zahajuje na hvězdných bodech a na 3.–4. linii a pasuje, když už nemá užitečný tah. Přijme skóre, které označíte.'); }
  });
}

/* ---------- Draughts: 4-ply search ---------- */
{
  const D = GAMES.draughts._test;
  const val = (s, col) => {
    let sc = 0;
    s.board.forEach((p, i) => {
      if (!p) return;
      const c = p.toLowerCase(), king = p !== c, r = i >> 3, f = i & 7;
      let v = king ? (s.variant === 'russian' ? 350 : 260) : 100;
      if (!king) v += (c === 'd' ? 7 - r : r) * 6 + ((c === 'd' && r === 7) || (c === 'l' && r === 0) ? 12 : 0);
      if (f >= 2 && f <= 5 && r >= 2 && r <= 5) v += 6;
      sc += c === col ? v : -v;
    });
    return sc;
  };
  function nega(s, d, a, b) {
    if (s.result) return s.result.winners.length ? -100000 - d : 0; // side to move has lost
    if (d === 0) return val(s, s.turn);
    const ms = D.legal(s);
    for (const m of ms) { const v = -nega(D.apply(s, m), d - 1, -b, -a); if (v >= b) return v; if (v > a) a = v; }
    return a;
  }
  setBot('draughts', {
    bot(s) {
      if (s.result) return null;
      let best = null, bv = -Infinity;
      for (const m of D.legal(s)) { const n = D.apply(s, m); const v = -nega(n, 3, -Infinity, Infinity) + Math.random() * 8; if (v > bv) { bv = v; best = n; } }
      return best;
    },
    get botNote() { return tr('Searches four moves ahead. It values kings much more than men, keeps its back row guarded, advances men towards promotion and prefers the centre.', 'Propočítává čtyři tahy dopředu. Dámu cení mnohem víc než kámen, hlídá zadní řadu, posouvá kameny k proměně a dává přednost středu desky.'); }
  });
}

/* ---------- Five in a row: threat evaluation ---------- */
{
  const K = GAMES.gomoku._test;
  const DIRS = [[1, 0], [0, 1], [1, 1], [1, -1]];
  function lineVal(occ, x, y, mark) {
    let total = 0;
    for (const [dx, dy] of DIRS) {
      let cnt = 1, open = 0;
      for (const sg of [1, -1]) {
        let k = 1;
        while (occ.get((x + dx * k * sg) + ',' + (y + dy * k * sg)) === mark) { cnt++; k++; }
        if (!occ.has((x + dx * k * sg) + ',' + (y + dy * k * sg))) {
          open++;
          // a gap followed by own stone (split three/four) is nearly as good
          if (occ.get((x + dx * (k + 1) * sg) + ',' + (y + dy * (k + 1) * sg)) === mark) cnt += 0.6;
        }
      }
      if (cnt >= 5) total += 1e7;
      else if (cnt >= 4) total += open === 2 ? 2e5 : open === 1 ? 2e4 : 0;
      else if (cnt >= 3) total += open === 2 ? 6e3 : open === 1 ? 600 : 0;
      else if (cnt >= 2) total += open === 2 ? 220 : open === 1 ? 40 : 0;
      else total += open * 4;
    }
    return total;
  }
  setBot('gomoku', {
    bot(s) {
      if (s.result) return null;
      if (!s.moves.length) return K.place(s, 0, 0);
      const occ = new Map(s.moves.map(m => [m[0] + ',' + m[1], m[2]]));
      const me = s.turn, op = me === 'X' ? 'O' : 'X', cand = new Set();
      for (const [x, y] of s.moves) for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) { const k = (x + dx) + ',' + (y + dy); if (!occ.has(k)) cand.add(k); }
      let best = null, bv = -1;
      for (const k of cand) {
        const [x, y] = k.split(',').map(Number);
        const v = lineVal(occ, x, y, me) * 1.1 + lineVal(occ, x, y, op) + Math.random() * 5;
        if (v > bv) { bv = v; best = [x, y]; }
      }
      return K.place(s, best[0], best[1]);
    },
    get botNote() { return tr('Wins when it can, blocks your fours and open threes, and builds its own open lines. It weighs attack slightly above defence.', 'Vyhraje, kdykoli může, blokuje vaše čtyřky a otevřené trojky a staví vlastní otevřené řady. Útok cení o něco víc než obranu.'); }
  });
}

/* ---------- Connect Four: 6-ply alpha-beta ---------- */
{
  const C4 = GAMES.connect4._test, W = 7, H = 6;
  const LINES = [];
  for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
    const cells = [0, 1, 2, 3].map(k => [r + dr * k, c + dc * k]);
    if (cells.every(([rr, cc]) => rr >= 0 && rr < H && cc >= 0 && cc < W)) LINES.push(cells.map(([rr, cc]) => rr * W + cc));
  }
  const ORDER = [3, 2, 4, 1, 5, 0, 6];
  function score(b, me) {
    const op = me === 'R' ? 'Y' : 'R'; let sc = 0;
    for (const L of LINES) {
      let m = 0, o = 0; for (const i of L) { if (b[i] === me) m++; else if (b[i] === op) o++; }
      if (m && o) continue;
      if (m === 4) return 1e6; if (o === 4) return -1e6;
      if (m === 3) sc += 6; else if (m === 2) sc += 2;
      if (o === 3) sc -= 8; else if (o === 2) sc -= 2;
    }
    for (let r = 0; r < H; r++) { if (b[r * W + 3] === me) sc += 3; else if (b[r * W + 3] === op) sc -= 3; }
    return sc;
  }
  const dropB = (b, c, m) => { for (let r = H - 1; r >= 0; r--) if (b[r * W + c] === '.') { const a = b.slice(); a[r * W + c] = m; return a; } return null; };
  function nega(b, d, a, be, me) {
    const s0 = score(b, me);
    if (Math.abs(s0) >= 1e6) return s0 > 0 ? s0 + d : s0 - d;
    if (d === 0 || !b.includes('.')) return s0;
    const op = me === 'R' ? 'Y' : 'R';
    for (const c of ORDER) { const nb = dropB(b, c, me); if (!nb) continue; const v = -nega(nb, d - 1, -be, -a, op); if (v >= be) return v; if (v > a) a = v; }
    return a;
  }
  setBot('connect4', {
    bot(s) {
      if (s.result) return null;
      const b = s.board.split(''), me = s.turn, op = me === 'R' ? 'Y' : 'R';
      let best = null, bv = -Infinity;
      for (const c of ORDER) { const nb = dropB(b, c, me); if (!nb) continue; const v = -nega(nb, 5, -Infinity, Infinity, op) + Math.random(); if (v > bv) { bv = v; best = c; } }
      return C4.drop(s, best);
    },
    get botNote() { return tr('Looks six discs ahead. It takes the centre column, builds open threes and blocks your threats before they become double threats.', 'Dívá se šest žetonů dopředu. Obsazuje prostřední sloupec, staví otevřené trojice a blokuje vaše hrozby dřív, než z nich bude dvojitá hrozba.'); }
  });
}

/* ---------- Battleships: placement + probability-density targeting ---------- */
{
  const B = GAMES.battleship._test, N = 10;
  const FLEET = [['Carrier', 5], ['Battleship', 4], ['Cruiser', 3], ['Submarine', 3], ['Destroyer', 2]];
  setBot('battleship', {
    toAct(s) { if (s.result) return []; if (!(s.ready['0'] && s.ready['1'])) return [0, 1].filter(p => !s.ready[String(p)]); return [s.turn]; },
    bot(s, me) {
      if (!s.ready[String(me)]) { const n = clone(s); n.fleets[String(me)] = B.randomFleet(); n.ready[String(me)] = true; return n; }
      if (s.result || s.turn !== me) return null;
      const foe = String(1 - me), shots = s.shots[me];
      const shot = new Map(shots.map(x => [x.i, x]));
      const sunkNames = new Set(shots.filter(x => x.sunk).map(x => x.sunk));
      // cells of sunk ships are shown to the shooter on the board, so the bot may use them
      const sunkCells = new Set(s.fleets[foe].filter(sh => sunkNames.has(sh.n)).flatMap(sh => sh.cells));
      const openHits = shots.filter(x => x.hit && !sunkCells.has(x.i)).map(x => x.i);
      const blocked = i => (shot.has(i) && !shot.get(i).hit) || sunkCells.has(i);
      const heat = Array(N * N).fill(0);
      for (const [name, len] of FLEET) {
        if (sunkNames.has(name)) continue;
        for (let st = 0; st < N * N; st++) for (const h of [true, false]) {
          const r = Math.floor(st / N), c = st % N, cells = [];
          for (let k = 0; k < len; k++) { const rr = h ? r : r + k, cc = h ? c + k : c; if (rr >= N || cc >= N) break; cells.push(rr * N + cc); }
          if (cells.length < len || cells.some(blocked)) continue;
          const covered = cells.filter(i => openHits.includes(i)).length;
          const w = openHits.length ? (covered ? 1 + 30 * covered * covered : 0.02) : 1;
          for (const i of cells) if (!shot.has(i)) heat[i] += w;
        }
      }
      let best = -1, bv = -1;
      for (let i = 0; i < N * N; i++) {
        if (shot.has(i)) continue;
        const parity = !openHits.length && (Math.floor(i / N) + i % N) % 2 ? 0.85 : 1;
        const v = heat[i] * parity + Math.random() * 0.01;
        if (v > bv) { bv = v; best = i; }
      }
      return B.fire(s, me, best);
    },
    get botNote() { return tr('Hides its fleet at random with gaps between ships. When hunting it fires where the remaining ships could fit in the most ways (checkerboard first); after a hit it follows the line until the ship sinks.', 'Flotilu rozmístí náhodně s mezerami mezi loděmi. Při hledání střílí tam, kam se zbývající lodě vejdou nejvíce způsoby (nejdřív šachovnicově); po zásahu pokračuje po přímce, dokud loď nepotopí.'); }
  });
}

/* ---------- Prší ---------- */
{
  const P = GAMES.prsi._test, { suit, rank } = DK;
  setBot('prsi', {
    bot(s, p) {
      if (s.result || s.turn !== p) return null;
      const h = s.hands[p], playable = h.filter(c => P.canPlay(s, c));
      if (s.ace) return P.act(s, p, playable.length ? 'play' : 'stand', playable[0]);
      if (s.seven) return playable.length ? P.act(s, p, 'play', playable.find(c => rank(c) === 0) ?? playable[0]) : P.act(s, p, 'draw');
      if (!playable.length) return P.act(s, p, 'draw');
      let nxt = p; for (let k = 1; k <= s.n; k++) { const q = (p + k) % s.n; if (!s.out.includes(q)) { nxt = q; break; } }
      const danger = s.hands[nxt].length <= 2;
      const normal = playable.filter(c => rank(c) !== 5);
      const scoreCard = c => {
        const rest = h.filter(x => x !== c);
        let v = rest.filter(x => suit(x) === suit(c) || rank(x) === rank(c) || rank(x) === 5).length * 3;
        if (rank(c) === 0) v += danger ? 30 : -4;   // sevens: attack when the next player is close to going out
        if (rank(c) === 7) v += danger || s.n === 2 ? 20 : -2; // aces: skip the next player
        return v + Math.random();
      };
      if (normal.length) return P.act(s, p, 'play', normal.sort((a, b) => scoreCard(b) - scoreCard(a))[0]);
      const ober = playable[0], rest = h.filter(x => x !== ober);
      const cnt = [0, 1, 2, 3].map(x => rest.filter(c => suit(c) === x).length);
      return P.act(s, p, 'play', ober, cnt.indexOf(Math.max(...cnt)));
    },
    get botNote() { return tr('Answers sevens and aces when it can, keeps the Ober as a last resort and then switches to its longest suit, plays cards that leave it the most follow-ups, and fires sevens and aces at a player who is about to go out.', 'Odpovídá na sedmy a esa, když může, svrška si šetří na nejhorší chvíli a pak mění na svou nejdelší barvu, hraje karty, po kterých mu zůstane nejvíc navazujících tahů, a sedmy s esy pálí na hráče, který brzy dohraje.'); }
  });
}

/* ---------- Mariáš ---------- */
{
  const M = GAMES.marias._test, { suit, rank } = DK;
  const pts = c => (rank(c) === 7 || rank(c) === 3 ? 10 : 0);
  const STR = [0, 1, 2, 6, 3, 4, 5, 7];
  const str = (c, type) => type === 'hra' ? STR[rank(c)] : rank(c);
  setBot('marias', {
    toAct(s) { if (s.result || s.phase === 'end') return []; const n = M.needSeat(s); return n == null ? [] : [n]; },
    bot(s, p) {
      const h = s.hands[p];
      if (s.phase === 'trump') {
        const vis = h.filter(c => !s.hidden.includes(c));
        let bestS = 0, bv = -1;
        for (let x = 0; x < 4; x++) { const cs = vis.filter(c => suit(c) === x); const v = cs.length * 10 + cs.reduce((a, c) => a + STR[rank(c)], 0); if (v > bv) { bv = v; bestS = x; } }
        const card = vis.filter(c => suit(c) === bestS).sort((a, b) => STR[rank(a)] - STR[rank(b)])[0];
        return M.act(s, p, 'trump', card);
      }
      if (s.phase === 'declare') {
        if (s.contract) { // only if a bot ever takes the talon: play durch/betl is not attempted; hand back the lowest cards
          const t = h.slice().sort((a, b) => rank(a) - rank(b)).slice(0, 2);
          return M.act(s, p, 'declare', { type: s.contract.type === 'hra' ? 'betl' : 'durch', talon: t });
        }
        const T = s.trump, trumps = h.filter(c => suit(c) === T);
        // discard low singletons from side suits to make voids (never aces, tens or trumps)
        const side = h.filter(c => suit(c) !== T && rank(c) !== 7 && rank(c) !== 3 && c !== s.trumpCard);
        const bySuit = x => side.filter(c => suit(c) === x).length;
        const talon = side.sort((a, b) => bySuit(suit(a)) - bySuit(suit(b)) || STR[rank(a)] - STR[rank(b)]).slice(0, 2);
        const rest = h.filter(c => !talon.includes(c));
        const sharp = rest.filter(c => pts(c)).length;
        const sedma = rest.includes(T * 8) && trumps.length >= 5;
        const kilo = rest.includes(T * 8 + 6) && rest.includes(T * 8 + 5) && trumps.length >= 5 && sharp >= 4;
        return M.act(s, p, 'declare', { type: 'hra', sedma, kilo, talon }) || M.act(s, p, 'declare', { type: 'hra', talon });
      }
      if (s.phase === 'bid') return M.act(s, p, 'good');
      if (s.phase === 'flek') {
        const T = s.trump, tr_ = T == null ? [] : h.filter(c => suit(c) === T);
        const strong = s.contract.type === 'hra' && tr_.length >= (p === s.actor ? 6 : 4) && tr_.some(c => rank(c) === 7);
        return M.act(s, p, strong && s.flek < 2 ? 'flek' : 'good');
      }
      if (s.phase !== 'play') return null;
      const type = s.contract.type, T = s.trump, trick = s.trick;
      let L = M.legal(h, trick, type, T);
      const team = q => q === s.actor ? 'A' : 'D';
      const cheapest = arr => arr.slice().sort((a, b) => pts(a) * 20 + str(a, type) + (suit(a) === T ? 8 : 0) - (pts(b) * 20 + str(b, type) + (suit(b) === T ? 8 : 0)))[0];
      if (type === 'hra' && s.contract.sedma && p === s.actor && h.length > 1) { const keep = L.filter(c => c !== T * 8); if (keep.length) L = keep; }
      if (type !== 'hra') {
        const actorPlay = p === s.actor;
        if (type === 'betl') {
          if (actorPlay) return M.act(s, p, 'play', L.slice().sort((a, b) => rank(a) - rank(b))[0]);
          const w = trick.length ? M.winnerOf(trick, type, T) : null;
          if (w && w.p === s.actor) { const under = L.filter(c => M.winnerOf(trick.concat({ p, c }), type, T).p === s.actor); if (under.length) return M.act(s, p, 'play', under.sort((a, b) => rank(b) - rank(a))[0]); }
          return M.act(s, p, 'play', L.slice().sort((a, b) => rank(a) - rank(b))[0]);
        }
        return M.act(s, p, 'play', L.slice().sort((a, b) => actorPlay ? rank(b) - rank(a) : rank(b) - rank(a))[0]);
      }
      let c;
      if (!trick.length) {
        const marriage = L.find(x => rank(x) === 5 && h.includes(suit(x) * 8 + 6));
        const sideAce = L.find(x => rank(x) === 7 && suit(x) !== T);
        const trumps = L.filter(x => suit(x) === T);
        if (marriage) c = marriage;
        else if (sideAce) c = sideAce;
        else if (p === s.actor && trumps.length >= 3) c = trumps.sort((a, b) => STR[rank(b)] - STR[rank(a)])[0];
        else {
          const nonSharp = L.filter(x => !pts(x) && suit(x) !== T);
          c = cheapest(nonSharp.length ? nonSharp : L);
        }
      } else {
        const cur = M.winnerOf(trick, type, T), last = trick.length === 2;
        const winners = L.filter(x => M.winnerOf(trick.concat({ p, c: x }), type, T).p === p);
        const partner = team(cur.p) === team(p);
        const safe = partner && (last || pts(cur.c) || rank(cur.c) === 7 || suit(cur.c) === T);
        if (safe) { const smear = L.filter(x => pts(x) && suit(x) !== T); c = smear.length ? smear[0] : cheapest(L); }
        else if (winners.length && (last || trick.some(t => pts(t.c)) || winners.some(x => rank(x) === 7))) c = winners.sort((a, b) => (rank(b) === 7) - (rank(a) === 7) || str(a, type) - str(b, type))[0];
        else if (winners.length && !partner) c = winners.sort((a, b) => str(a, type) - str(b, type))[0];
        else c = cheapest(L);
      }
      return M.act(s, p, 'play', c);
    },
    get botNote() { return tr('Chooses its longest, strongest suit as trumps, discards low singletons to create voids, and plays a plain game (adding seven or hundred only with a big trump hand). In play it cashes side aces, scores its marriages, wins tricks cheaply, smears aces and tens onto its partner’s winning cards and saves the trump seven for the last trick.', 'Za trumf volí svou nejdelší a nejsilnější barvu, do talonu odhazuje malé osamocené karty, aby měl chybějící barvy, a hraje obyčejnou hru (sedmu nebo kilo hlásí jen s velkými trumfy). Ve hře vybírá esa vedlejších barev, hlásí hlášky, štychy bere co nejlevněji, partnerovi maže esa a desítky a trumfovou sedmu si šetří na poslední štych.'); }
  });
}

/* ---------- Gin Rummy ---------- */
{
  const R = GAMES.gin._test;
  setBot('gin', {
    toAct(s) { if (s.result || s.phase === 'show') return []; return [s.turn]; },
    bot(s, p) {
      const h = s.hands[p], top = s.discard[s.discard.length - 1], now = R.solve(h).dead;
      const bestAfter = cards => Math.min(...cards.map(c => R.solve(cards.filter(x => x !== c)).dead));
      if (s.phase === 'first') return R.act(s, p, top != null && bestAfter(h.concat(top).filter((x, i, a) => true)) <= now - 4 ? 'take' : 'pass');
      if (s.phase === 'draw') {
        if (!s.stockOnly && top != null) {
          const withTop = h.concat(top), d = Math.min(...h.map(c => R.solve(withTop.filter(x => x !== c)).dead));
          if (d <= now - 4 || d === 0) return R.act(s, p, 'pile');
        }
        return R.act(s, p, 'stock');
      }
      if (s.phase === 'discard') {
        if (h.length === 11 && R.solve(h).dead === 0) return R.act(s, p, 'biggin');
        let best = null, bd = Infinity, bval = -1;
        for (const c of h) {
          if (c === s.fromDiscard) continue;
          const d = R.solve(h.filter(x => x !== c)).dead, v = c >= 52 ? -5 : Math.min(10, c % 13 + 1);
          if (d < bd || (d === bd && v > bval)) { bd = d; best = c; bval = v; }
        }
        const left = s.deck.length, limit = left > 22 ? 10 : left > 12 ? 7 : 4;
        return R.act(s, p, bd <= limit ? 'knock' : 'discard', best);
      }
      return null;
    },
    get botNote() { return tr('Takes the discard only when it makes a meld or cuts its deadwood a lot, otherwise draws blind. It discards to keep deadwood as low as possible (dropping high cards first) and knocks early with up to 10, but needs fewer points to knock as the stock runs down, to avoid undercuts.', 'Z odhazovací hromádky bere jen kartu, která dotvoří kombinaci nebo hodně sníží mrtvé karty, jinak líže naslepo. Odhazuje tak, aby měl co nejméně mrtvých karet (nejdřív vysoké karty), a brzy klepe s 10 a méně body; ke konci balíčku klepe až s nižším součtem, aby se vyhnul přebití.'); }
  });
}

/* ---------- Farkle ---------- */
{
  const F = GAMES.farkle._test;
  const TH = { 1: 300, 2: 300, 3: 400, 4: 700, 5: 2000 };
  setBot('farkle', {
    bot(s, p, name) {
      if (s.result || s.turn !== p) return null;
      if (s.phase === 'roll') return F.act(s, 'roll', [], name);
      if (s.phase === 'bust') return F.act(s, 'next', [], name);
      const dice = s.dice, n = dice.length;
      let full = null, fs = 0;
      for (let m = 1; m < (1 << n); m++) {
        const sel = [...Array(n).keys()].filter(i => (m >> i) & 1), sc = F.score(sel.map(i => dice[i]));
        if (sc > fs || (sc === fs && full && sel.length < full.length)) { fs = sc; full = sel; }
      }
      // lean option: scoring combos (no stray singles) — or just the single best die — to re-roll more dice
      const cnt = {}; dice.forEach((v, i) => (cnt[v] = cnt[v] || []).push(i));
      let lean = Object.values(cnt).filter(a => a.length >= 3).flat();
      if (!lean.length) lean = [(cnt[1] || cnt[5])[0]];
      if (!(F.score(lean.map(i => dice[i])) > 0)) lean = full;
      const total = s.turnPts + fs, left = n - full.length;
      const hi = Math.max(...s.scores.filter((_, i) => i !== p));
      const needEntry = s.scores[p] === 0 && total < s.opts.entry;
      let bank = !needEntry && left > 0 && total >= TH[left];
      if (s.final && s.scores[p] + total <= hi) bank = false;           // final round: must beat the leader
      if (!needEntry && s.scores[p] + total >= s.opts.target && !(s.final && s.scores[p] + total <= hi)) bank = true;
      if (!needEntry && hi >= s.opts.target * 0.85 && !s.final && left >= 3) bank = bank && total >= TH[left] * 1.5; // push harder when behind late
      if (bank) return F.act(s, 'bank', full, name);
      if (left === 0) return F.act(s, 'roll', full, name); // hot dice
      const useLean = total < 1000 && lean.length < full.length && n - lean.length >= 3;
      return F.act(s, 'roll', useLean ? lean : full, name);
    },
    get botNote() { return tr('Keeps triples and better, but often sets aside just one 1 or 5 to re-roll more dice. It banks by dice left: with 1–2 dice at 300+, 3 dice at 400+, 4 dice at 700+, 5 dice at 2,000+, always rolls hot dice, and pushes harder when someone is close to winning.', 'Bere trojice a lepší, ale často odloží jen jednu jedničku nebo pětku, aby mohl házet víc kostkami. Zapisuje podle počtu zbývajících kostek: s 1–2 kostkami od 300, se 3 od 400, se 4 od 700, s 5 od 2 000, horké kostky vždy hází znovu a když je někdo blízko výhry, riskuje víc.'); }
  });
}

/* ---------- Open-Face Chinese Poker: rollouts + fantasy solver ---------- */
{
  const O = GAMES.ofc._test, ROWS = ['top', 'mid', 'bot'], CAP = { top: 3, mid: 5, bot: 5 };
  const evCache = new Map();
  const ev = cs => { if (!cs.some(c => c >= 52)) return O.evalRow(cs); const k = cs.slice().sort((a, b) => a - b).join(','); let v = evCache.get(k); if (!v) { v = O.evalRow(cs); if (evCache.size > 20000) evCache.clear(); evCache.set(k, v); } return v; };
  function finalScore(rows, inFant) {
    const hasJ = ROWS.some(r => rows[r].some(c => c >= 52));
    let v, foul, roy;
    if (hasJ) { const j = O.judge(rows); v = j.v; foul = j.foul; roy = j.total; }
    else { v = { top: ev(rows.top), mid: ev(rows.mid), bot: ev(rows.bot) }; foul = O.cmp(v.top, v.mid) > 0 || O.cmp(v.mid, v.bot) > 0; roy = foul ? 0 : O.royalty('top', v.top) + O.royalty('mid', v.mid) + O.royalty('bot', v.bot); }
    if (foul) return -9;
    let sc = roy + (v.bot[0] + v.mid[0] * 1.2 + v.top[0] * 1.5) * 0.35 + (v.top[1] || 0) * 0.04;
    if (O.fantasyNext({ foul: false, v }, inFant)) sc += 9;
    return sc;
  }
  function rollout(rows, unseen, inFant, R) {
    let tot = 0;
    const need = ROWS.reduce((a, r) => a + CAP[r] - rows[r].length, 0);
    for (let k = 0; k < R; k++) {
      const pool = unseen.slice();
      for (let i = 0; i < need; i++) { const j = i + rnd(pool.length - i); [pool[i], pool[j]] = [pool[j], pool[i]]; }
      let idx = 0;
      const full = { top: rows.top.concat(pool.slice(idx, idx += CAP.top - rows.top.length)), mid: rows.mid.concat(pool.slice(idx, idx += CAP.mid - rows.mid.length)), bot: rows.bot.concat(pool.slice(idx, idx += CAP.bot - rows.bot.length)) };
      tot += finalScore(full, inFant);
    }
    return tot / R;
  }
  function assignments(cards, rows) {
    const out = [];
    const rec = (i, add) => {
      if (i === cards.length) { out.push({ top: add.top.slice(), mid: add.mid.slice(), bot: add.bot.slice() }); return; }
      for (const r of ROWS) if (rows[r].length + add[r].length < CAP[r]) { add[r].push(cards[i]); rec(i + 1, add); add[r].pop(); }
    };
    rec(0, { top: [], mid: [], bot: [] });
    return out;
  }
  const combos = (arr, k) => { const out = []; const rec = (st, cur) => { if (cur.length === k) { out.push(cur.slice()); return; } for (let i = st; i <= arr.length - (k - cur.length); i++) { cur.push(arr[i]); rec(i + 1, cur); cur.pop(); } }; rec(0, []); return out; };
  function fantasySet(cards) {
    const bots = combos(cards, 5).map(c => ({ c, v: ev(c) })).sort((a, b) => O.cmp(b.v, a.v)).slice(0, 30);
    let best = null, bv = -Infinity;
    for (const B of bots) {
      const rest = cards.filter(x => !B.c.includes(x));
      const mids = combos(rest, 5).map(c => ({ c, v: ev(c) })).filter(m => O.cmp(m.v, B.v) <= 0).sort((a, b) => O.cmp(b.v, a.v)).slice(0, 8);
      for (const Mi of mids) {
        const rest2 = rest.filter(x => !Mi.c.includes(x));
        for (const t of combos(rest2, 3)) {
          const tv = ev(t); if (O.cmp(tv, Mi.v) > 0) continue;
          const rows = { top: t, mid: Mi.c, bot: B.c };
          const sc = finalScore(rows, true);
          if (sc > bv) { bv = sc; best = rows; }
        }
      }
    }
    if (!best) { const s = cards.slice().sort((a, b) => (b >= 52 ? 99 : b % 13) - (a >= 52 ? 99 : a % 13)); best = { bot: s.slice(0, 5), mid: s.slice(5, 10), top: s.slice(10, 13) }; }
    return best;
  }
  setBot('ofc', {
    toAct(s) { if (s.result || s.phase !== 'play') return []; return [s.turn]; },
    bot(s, p) {
      if (s.phase !== 'play' || s.turn !== p) return null;
      const dealt = s.dealt[p], rows = s.rows[p], inFant = !!s.fant[p];
      if (s.round === 1 && inFant) return O.act(s, p, 'place', fantasySet(dealt));
      const seen = new Set(dealt.concat(...s.rows.flatMap(r => ROWS.map(x => r[x]))));
      const unseen = [...Array(s.opts.jokers === '2' ? 54 : 52).keys()].filter(c => !seen.has(c));
      const jok = unseen.some(c => c >= 52) || dealt.some(c => c >= 52) || ROWS.some(r => rows[r].some(c => c >= 52));
      let cands = [];
      if (s.round === 1) cands = assignments(dealt, rows);
      else for (const d of dealt) cands = cands.concat(assignments(dealt.filter(c => c !== d), rows));
      const R = Math.max(8, Math.floor((jok ? 500 : 6000) / cands.length));
      let best = null, bv = -Infinity;
      for (const a of cands) {
        const nr = { top: rows.top.concat(a.top), mid: rows.mid.concat(a.mid), bot: rows.bot.concat(a.bot) };
        const v = rollout(nr, unseen, false, R);
        if (v > bv) { bv = v; best = a; }
      }
      return O.act(s, p, 'place', best);
    },
    get botNote() { return tr('Tries every way to place its cards and plays each one out many times with random cards, choosing the placement that scores best on average. That keeps its rows in order (few fouls) while chasing royalties and QQ+ on top for Fantasy. In Fantasy it searches for the setting with the most royalties that keeps it in Fantasy.', 'Zkusí všechna možná umístění karet a každé mnohokrát dohraje s náhodnými kartami; vybere to, které v průměru vychází nejlépe. Díky tomu drží řady ve správném pořadí (málo faulů) a přitom honí bonusy a dámy či lepší pár nahoře kvůli fantasy. Ve fantasy hledá rozložení s nejvyššími bonusy, které ho ve fantasy udrží.'); }
  });
}

/* ===================== MENU ART ===================== */
// Cards in the menu pictures are drawn exactly like the in-game cards.
const AC = (() => {
  const SYM = { s: '♠', h: '♥', d: '♦', c: '♣' }, RED = '#d42a1c', INK = '#16161c';
  const F4 = { s: INK, h: RED, d: '#b7862b', c: '#148a3c' };
  const defs = `<defs><pattern id="acstripe" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="12" fill="#c99a3c"/><rect x="6" width="6" height="12" fill="#5e1428"/></pattern>
    <clipPath id="acclip" clipPathUnits="objectBoundingBox"><rect width="1" height="1" rx=".08" ry=".05"/></clipPath>
    <filter id="acsh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-opacity=".3"/></filter></defs>`;
  const sym = 'font-family="Noto Sans Symbols 2,Segoe UI Symbol,DejaVu Sans,sans-serif"';
  // French card: rank + suit stacked in the corner, big pip in the middle (same as FR.card)
  function fr(x, y, rot, code, w = 64, four = true) {
    const h = w * 1.4, t = `transform="translate(${x} ${y}) rotate(${rot})"`;
    if (code === 'back') return `<g ${t} filter="url(#acsh)"><rect width="${w}" height="${h}" rx="${w * .09}" fill="url(#acstripe)"/><rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="${w * .08}" fill="none" stroke="#fff" stroke-width="3"/></g>`;
    if (code === 'joker') return `<g ${t} filter="url(#acsh)"><defs><linearGradient id="acjk" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#fff6d8"/><stop offset="1" stop-color="#ffd56b"/></linearGradient></defs><rect width="${w}" height="${h}" rx="${w * .09}" fill="url(#acjk)"/>
      <text x="${w * .19}" y="${w * .27}" font-size="${w * .2}" font-weight="800" text-anchor="middle" fill="#7a2bc2" font-family="Archivo,sans-serif">${LANG === 'cs' ? 'Ž' : 'JK'}</text><svg x="${w * .14}" y="${h * .2}" width="${w * .72}" height="${h * .72}">${JESTER.replace('<svg ', '<svg width="100%" height="100%" ')}</svg></g>`;
    const r = code.slice(0, -1), su = code.slice(-1), col = four ? F4[su] : (su === 'h' || su === 'd' ? RED : INK);
    return `<g ${t} filter="url(#acsh)"><rect width="${w}" height="${h}" rx="${w * .09}" fill="#fffdf8"/>
      <text x="${w * .19}" y="${w * .26}" font-size="${w * .22}" font-weight="800" text-anchor="middle" fill="${col}" font-family="Archivo,sans-serif">${r}</text>
      <text x="${w * .19}" y="${w * .5}" font-size="${w * .2}" text-anchor="middle" fill="${col}" ${sym}>${SYM[su]}︎</text>
      <text x="${w / 2}" y="${h * .72}" font-size="${w * .48}" text-anchor="middle" fill="${col}" ${sym}>${SYM[su]}︎</text></g>`;
  }
  // Czech card: the real photographed card (same as DK.cardHTML)
  function cz(x, y, rot, c, w = 70) {
    const h = w * 380 / 240;
    return `<g transform="translate(${x} ${y}) rotate(${rot})" filter="url(#acsh)"><rect width="${w}" height="${h}" rx="${w * .08}" fill="#fff"/><image href="cards/cz-${c}.webp" width="${w}" height="${h}" clip-path="url(#acclip)" preserveAspectRatio="none"/></g>`;
  }
  const svg = (bg, body) => `<svg viewBox="0 0 320 180" class="gart" aria-hidden="true">${defs}<rect width="320" height="180" fill="${bg}"/>${body}</svg>`;
  return { fr, cz, svg };
})();
const ART = {
  chess: `<svg viewBox="0 0 320 180" class="gart" aria-hidden="true"><rect width="320" height="180" fill="#c99a3c"/>
    <g transform="translate(150 70) skewX(-18)">${[...Array(16).keys()].map(i => `<rect x="${(i % 4) * 34}" y="${Math.floor(i / 4) * 30}" width="34" height="30" fill="${(i + Math.floor(i / 4)) % 2 ? '#5e1428' : '#4a62e8'}"/>`).join('')}</g>
    <circle cx="250" cy="34" r="22" fill="#ffbf2e"/>
    <text x="96" y="160" font-size="150" text-anchor="middle" fill="#fff" font-family="Noto Sans Symbols 2,DejaVu Sans,sans-serif" style="paint-order:stroke" stroke="#22161b" stroke-width="5">♞︎</text>
    <text x="210" y="150" font-size="80" text-anchor="middle" fill="#22161b" font-family="Noto Sans Symbols 2,DejaVu Sans,sans-serif">♟︎</text></svg>`,
  go: `<svg viewBox="0 0 320 180" class="gart" aria-hidden="true"><rect width="320" height="180" fill="#ffbf2e"/>
    <g stroke="#7a4b00" stroke-width="2" opacity=".55">${[...Array(9).keys()].map(i => `<line x1="${20 + i * 36}" y1="0" x2="${20 + i * 36}" y2="180"/><line x1="0" y1="${18 + i * 36}" x2="320" y2="${18 + i * 36}"/>`).join('')}</g>
    ${[[3, 2, 'b'], [4, 2, 'w'], [4, 3, 'b'], [5, 3, 'w'], [3, 3, 'w'], [5, 2, 'b'], [4, 1, 'b'], [6, 3, 'b'], [2, 2, 'w'], [3, 4, 'b']].map(([x, y, c]) =>
      `<circle cx="${20 + x * 36 + 3}" cy="${18 + y * 36 + 4}" r="16" fill="rgba(0,0,0,.25)"/><circle cx="${20 + x * 36}" cy="${18 + y * 36}" r="16" fill="${c === 'b' ? '#22161b' : '#fff'}" stroke="${c === 'b' ? '#000' : '#d8d2c2'}" stroke-width="2"/>`).join('')}</svg>`,
  draughts: `<svg viewBox="0 0 320 180" class="gart" aria-hidden="true"><rect width="320" height="180" fill="#e8432a"/>
    ${[...Array(40).keys()].map(i => { const x = i % 10, y = Math.floor(i / 10); return (x + y) % 2 ? `<rect x="${x * 32}" y="${y * 45}" width="32" height="45" fill="#c8331d"/>` : ''; }).join('')}
    ${[[95, 120, '#22161b'], [95, 106, '#22161b'], [95, 92, '#22161b'], [190, 118, '#fff'], [190, 104, '#fff'], [250, 70, '#22161b']].map(([x, y, c]) =>
      `<ellipse cx="${x}" cy="${y + 10}" rx="46" ry="16" fill="rgba(0,0,0,.25)"/><ellipse cx="${x}" cy="${y + 6}" rx="44" ry="15" fill="${c === '#fff' ? '#d8d2c2' : '#000'}"/><ellipse cx="${x}" cy="${y}" rx="44" ry="15" fill="${c}"/><ellipse cx="${x}" cy="${y}" rx="30" ry="9" fill="none" stroke="${c === '#fff' ? '#d8d2c2' : '#3a3d5a'}" stroke-width="2"/>`).join('')}
    <text x="95" y="80" font-size="36" text-anchor="middle" fill="#ffbf2e" font-family="Noto Sans Symbols 2,DejaVu Sans,sans-serif">♛︎</text></svg>`,
  gomoku: `<svg viewBox="0 0 320 180" class="gart" aria-hidden="true"><rect width="320" height="180" fill="#fff"/>
    <g stroke="#dfe2ee" stroke-width="2">${[...Array(12).keys()].map(i => `<line x1="${i * 30}" y1="0" x2="${i * 30}" y2="180"/>`).join('')}${[...Array(7).keys()].map(i => `<line x1="0" y1="${i * 30}" x2="320" y2="${i * 30}"/>`).join('')}</g>
    ${[[2, 1], [3, 2], [4, 3], [5, 4], [6, 5]].map(([x, y]) => `<path d="M${x * 30 + 7} ${y * 30 + 7}l16 16m0-16l-16 16" stroke="#c99a3c" stroke-width="5" stroke-linecap="round"/>`).join('')}
    ${[[3, 1], [5, 2], [4, 4], [6, 3], [2, 3], [7, 2]].map(([x, y]) => `<circle cx="${x * 30 + 15}" cy="${y * 30 + 15}" r="9" fill="none" stroke="#e8432a" stroke-width="5"/>`).join('')}
    <line x1="58" y1="38" x2="202" y2="172" stroke="#ffbf2e" stroke-width="10" stroke-linecap="round" opacity=".85"/>
    <path d="M250 90h56m-10-10l10 10-10 10M250 90" stroke="#22161b" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/></svg>`,
  farkle: `<svg viewBox="0 0 320 180" class="gart" aria-hidden="true"><rect width="320" height="180" fill="#22161b"/>
    <circle cx="270" cy="40" r="80" fill="#c99a3c"/>
    ${[[70, 50, -14, [0, 2, 4, 6, 8]], [170, 64, 12, [0, 2, 3, 5, 6, 8]]].map(([x, y, rot, p]) =>
      `<g transform="rotate(${rot} ${x + 40} ${y + 40})"><rect x="${x + 4}" y="${y + 10}" width="80" height="80" rx="16" fill="rgba(0,0,0,.4)"/><rect x="${x}" y="${y}" width="80" height="80" rx="16" fill="#fff"/>${p.map(k => `<circle cx="${x + 18 + (k % 3) * 22}" cy="${y + 18 + Math.floor(k / 3) * 22}" r="7" fill="${p.length === 5 ? '#e8432a' : '#22161b'}"/>`).join('')}</g>`).join('')}</svg>`
};
ART.connect4 = `<svg viewBox="0 0 320 180" class="gart" aria-hidden="true"><rect width="320" height="180" fill="#ffbf2e"/>
  <rect x="70" y="18" width="180" height="162" rx="14" fill="#c99a3c"/>
  ${(() => { const b = ['.......', '.......', '...Y...', '..YR...', '.YRRY..', 'RRYYRY.']; let o = ''; for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) { const v = b[r][c]; o += `<circle cx="${88 + c * 24}" cy="${38 + r * 24}" r="9.5" fill="${v === 'R' ? '#e8432a' : v === 'Y' ? '#ffbf2e' : '#22161b'}"/>`; } return o; })()}
  <circle cx="160" cy="-2" r="10" fill="#e8432a"/><path d="M160 6v6" stroke="#22161b" stroke-width="3"/></svg>`;
ART.battleship = `<svg viewBox="0 0 320 180" class="gart" aria-hidden="true"><rect width="320" height="180" fill="#0b2a6b"/>
  <g stroke="#c99a3c" stroke-width="1.5">${[...Array(17).keys()].map(i => `<line x1="${i * 20}" y1="0" x2="${i * 20}" y2="180"/>`).join('')}${[...Array(10).keys()].map(i => `<line x1="0" y1="${i * 20}" x2="320" y2="${i * 20}"/>`).join('')}</g>
  <path d="M50 112h150l-18 26H66z" fill="#c9cfdf"/><rect x="92" y="92" width="58" height="20" rx="3" fill="#aeb6cc"/><rect x="108" y="76" width="22" height="16" rx="2" fill="#c9cfdf"/>
  <path d="M60 140q20 8 40 0t40 0t40 0" stroke="#8ea0ff" stroke-width="3" fill="none"/>
  <circle cx="240" cy="60" r="16" fill="#e8432a"/><circle cx="240" cy="60" r="7" fill="#ffbf2e"/>
  ${[[210, 120], [270, 100], [250, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff" opacity=".85"/>`).join('')}
  <path d="M232 52l16 16m0-16l-16 16" stroke="#22161b" stroke-width="0"/></svg>`;
ART.hangman = `<svg viewBox="0 0 320 180" class="gart" aria-hidden="true"><rect width="320" height="180" fill="#ffbf2e"/>
  <g fill="none" stroke="#22161b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M30 160h70M50 160V24h56M50 50l26-26M106 24v18"/><circle cx="106" cy="54" r="12"/><path d="M106 66v34M106 76l-14 14M106 76l14 14M106 100l-12 24M106 100l12 24"/></g>
  ${'ŠIBEN'.split('').map((ch, i) => `<rect x="${150 + i * 32}" y="70" width="26" height="34" rx="4" fill="#fff"/><text x="${163 + i * 32}" y="96" font-size="22" font-weight="900" text-anchor="middle" fill="${i % 2 ? '#c99a3c' : '#e8432a'}" font-family="Archivo,sans-serif">${i === 2 ? '' : ch}</text><path d="M${152 + i * 32} 112h22" stroke="#22161b" stroke-width="3"/>`).join('')}
  <circle cx="280" cy="30" r="44" fill="#e8432a" opacity=".9"/></svg>`;

// card games: getters so the corner letters follow the language switch
const ARTG = {
  gin: () => AC.svg('#1f6d55', `<circle cx="40" cy="150" r="60" fill="#ffbf2e" opacity=".9"/>` +
    [['7s', -24], ['7h', -10], ['7d', 4], ['joker', 18]].map(([c, a], i) => `<g transform="rotate(${a} 160 250)">${AC.fr(126, 38, 0, c, 70)}</g>`).join('')),
  prsi: () => AC.svg('#e8432a', `<circle cx="270" cy="150" r="70" fill="#ffbf2e"/>` +
    [[0, -22], [16, -8], [8, 6], [31, 20]].map(([c, a]) => `<g transform="rotate(${a} 160 260)">${AC.cz(126, 30, 0, c, 70)}</g>`).join('')),
  marias: () => AC.svg('#1f6d55', `<ellipse cx="160" cy="118" rx="134" ry="52" fill="#185a46"/>` +
    [[5, -14, 92], [6, 0, 125], [15, 14, 160]].map(([c, a, x]) => `<g transform="rotate(${a} ${x + 33} 150)">${AC.cz(x, 26, 0, c, 66)}</g>`).join('') +
    `<text x="248" y="56" font-size="24" font-weight="900" fill="#ffbf2e" font-family="Archivo,sans-serif" transform="rotate(8 248 56)">Flek!</text>`),
  ofc: () => AC.svg('#22161b', `<circle cx="300" cy="24" r="56" fill="#e8432a"/>` +
    [[['Qs', 'Qh', '7d'], 10], [['9c', '9h', '9d', '4s', '4c'], 64], [['Ah', 'Kh', 'Qh', 'Jh', '10h'], 118]].map(([row, y]) =>
      row.map((c, i) => AC.fr(160 - row.length * 19 + i * 38, y, 0, c, 34, true)).join('')).join('') +
    `<text x="20" y="40" font-size="16" font-weight="900" fill="#ffbf2e" font-family="Archivo,sans-serif" transform="rotate(-8 20 40)">FANTASY</text>`),
  zoliky: () => AC.svg('#c99a3c', `<circle cx="290" cy="160" r="70" fill="#ffbf2e"/>` +
    ['5h', '6h', 'joker', '8h'].map((c, i) => AC.fr(30 + i * 42, 36 + i * 5, -8 + i * 5, c, 64)).join('') +
    `<text x="222" y="72" font-size="34" font-weight="900" fill="#fff" font-family="Archivo,sans-serif">42</text>`),
  kanasta: () => AC.svg('#e8432a', `<path d="M30 160q130-46 260 0" stroke="#ffbf2e" stroke-width="8" fill="none" stroke-linecap="round"/>` +
    ['Kh', 'Kd', 'Ks', '2c', 'Kc', 'Kh', 'joker'].map((c, i) => AC.fr(62 + i * 22, 26 + Math.abs(i - 3) * 4, -12 + i * 4, c, 62)).join('') +
    `<text x="262" y="40" font-size="20" font-weight="900" fill="#ffbf2e" font-family="Archivo,sans-serif">500</text>`),
  autobus: () => AC.svg('#22161b', `<rect x="22" y="40" width="276" height="100" rx="18" fill="#ffbf2e"/><rect x="22" y="110" width="276" height="10" fill="#e8432a"/>
    <circle cx="80" cy="142" r="17" fill="#22161b" stroke="#fff" stroke-width="4"/><circle cx="242" cy="142" r="17" fill="#22161b" stroke="#fff" stroke-width="4"/>` +
    ['As', '2h', '3d', '4c', '5s', '6h'].map((c, i) => AC.fr(36 + i * 43, 48, 0, c, 38)).join('')),
  durak: () => AC.svg('#2a1630', `<circle cx="40" cy="160" r="64" fill="#e8432a" opacity=".9"/>` +
    AC.fr(70, 30, -8, '9h', 70) + AC.fr(102, 50, 9, 'Kh', 70) +
    `<g transform="rotate(-90 205 92)">${AC.fr(175, 50, 0, "6s", 60)}</g>` + AC.fr(224, 38, 0, 'back', 66))
};
Object.entries(ARTG).forEach(([k, f]) => Object.defineProperty(ART, k, { get: f, enumerable: true }));
{
  const emo = 'font-family="Noto Color Emoji,Apple Color Emoji,Segoe UI Emoji,sans-serif"';
  const cp = (x, y, rot, em, name, petr) => `<g transform="translate(${x} ${y}) rotate(${rot})" filter="url(#acsh)"><rect width="66" height="92" rx="6" fill="${petr ? '#16161c' : '#fffdf8'}" ${petr ? 'stroke="#ffbf2e" stroke-width="3"' : ''}/>
    <text x="33" y="52" font-size="32" text-anchor="middle" ${emo}>${em}</text><text x="33" y="76" font-size="9" font-weight="700" text-anchor="middle" fill="${petr ? '#ffbf2e' : '#16161c'}" font-family="Archivo,sans-serif">${esc(name)}</text></g>`;
  Object.defineProperty(ART, 'cernypetr', { enumerable: true, get: () => AC.svg('#ffbf2e', `<circle cx="292" cy="20" r="62" fill="#e8432a"/>` +
    [['🐷', tr('Pig', 'Prase'), -24], ['🦊', tr('Fox', 'Liška'), -10], ['🐈‍⬛', tr('Black Peter', 'Černý Petr'), 4, true], ['🐸', tr('Frog', 'Žába'), 18]].map(([em, nm, a, pt]) => `<g transform="rotate(${a} 160 250)">${cp(127, 36, 0, em, nm, pt)}</g>`).join('')) });
  const pics = { 1: '🍓', 6: '🚀', 9: '🍓', 12: '🐢' };
  Object.defineProperty(ART, 'pexeso', { enumerable: true, get: () => AC.svg('#2a9d6f', [...Array(18).keys()].map(i => { const x = 34 + (i % 6) * 44, y = 22 + Math.floor(i / 6) * 46;
    return pics[i] ? `<rect x="${x}" y="${y}" width="38" height="38" rx="7" fill="#fffdf8" ${[1, 9].includes(i) ? 'stroke="#ffbf2e" stroke-width="3"' : ''}/><text x="${x + 19}" y="${y + 27}" font-size="22" text-anchor="middle" ${emo}>${pics[i]}</text>`
      : `<rect x="${x}" y="${y}" width="38" height="38" rx="7" fill="url(#acstripe)" stroke="#fff" stroke-width="3"/>`; }).join('')) });
}
Object.defineProperty(ART, 'blackjack', { enumerable: true, get: () => AC.svg('#0f5a3b', `<ellipse cx="160" cy="-30" rx="230" ry="150" fill="#1f8a5c"/>
  <path d="M30 120q130 60 260 0" stroke="#ffe39a" stroke-width="2" fill="none" opacity=".6"/>` +
  AC.fr(104, 34, -8, 'As', 60) + AC.fr(140, 38, 8, 'Kh', 60) +
  [[236, 116, '#e8432a'], [236, 108, '#c99a3c'], [236, 100, '#e8432a'], [270, 124, '#22161b'], [270, 116, '#ffbf2e']].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="9" fill="${c}" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 5"/>`).join('') +
  `<text x="40" y="160" font-size="22" font-weight="900" fill="#ffbf2e" font-family="Archivo,sans-serif">21</text>`) });
Object.defineProperty(ART, 'uth', { enumerable: true, get: () => AC.svg('#0f5a3b', `<ellipse cx="160" cy="-30" rx="230" ry="150" fill="#1f8a5c"/>
  <path d="M20 128q140 50 280 0" stroke="#ffe39a" stroke-width="2" fill="none" opacity=".6"/>` +
  AC.fr(70, 30, 0, 'Ah', 46) + AC.fr(118, 30, 0, 'Kh', 46) + AC.fr(166, 30, 0, 'Qh', 46) + AC.fr(214, 30, 0, 'Jh', 46) + AC.fr(262, 30, 0, '10h', 46) +
  [[60, 140, '#e8432a'], [60, 132, '#e8432a'], [100, 146, '#22161b'], [100, 138, '#1f8f4a']].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="18" ry="7" fill="${c}" stroke="#fff" stroke-width="2" stroke-dasharray="5 4"/>`).join('') +
  `<text x="150" y="160" font-size="20" font-weight="900" fill="#ffbf2e" font-family="Archivo,sans-serif">HOLD'EM</text>`) });
Object.defineProperty(ART, 'baccarat', { enumerable: true, get: () => AC.svg('#0f3b5a', `<ellipse cx="160" cy="-30" rx="230" ry="150" fill="#1b5e8a"/>
  <rect x="24" y="112" width="128" height="50" rx="25" fill="none" stroke="#ffe39a" stroke-width="2.5"/><rect x="168" y="112" width="128" height="50" rx="25" fill="none" stroke="#ffe39a" stroke-width="2.5"/>
  <text x="88" y="143" text-anchor="middle" font-size="15" font-weight="900" fill="#ffe39a" font-family="Archivo,sans-serif">PLAYER</text><text x="232" y="143" text-anchor="middle" font-size="15" font-weight="900" fill="#ffe39a" font-family="Archivo,sans-serif">BANKER</text>` +
  AC.fr(48, 24, -8, '9d', 50) + AC.fr(86, 26, 6, 'Ks', 50) + AC.fr(190, 26, -6, '4c', 50) + AC.fr(228, 24, 8, 'Qh', 50)) });
Object.defineProperty(ART, 'sicbo', { enumerable: true, get: () => { const d = (x, y, v, r) => { const P = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
    return `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-26" y="-26" width="52" height="52" rx="10" fill="#fff" stroke="#c9c2b0" stroke-width="2"/>${P[v].map(([a, b]) => `<circle cx="${a * 13}" cy="${b * 13}" r="5.5" fill="${v === 1 || v === 4 ? '#d62d1f' : '#22161b'}"/>`).join('')}</g>`; };
  return AC.svg('#5a1414', `<ellipse cx="160" cy="-30" rx="230" ry="150" fill="#8a2020"/><ellipse cx="160" cy="96" rx="110" ry="62" fill="#3a0c0c" opacity=".5"/>` + d(110, 88, 4, -12) + d(168, 70, 6, 8) + d(214, 100, 1, -4) +
    `<text x="160" y="168" text-anchor="middle" font-size="18" font-weight="900" fill="#ffbf2e" font-family="Archivo,sans-serif">BIG · SMALL</text>`); } });
Object.defineProperty(ART, 'roulette', { enumerable: true, get: () => {
  const W = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
  const RED = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]), cx = 110, cy = 92, R = 74, r2 = 40, st = 360 / 37;
  const pt = (rad, d) => { const a = (d - 90) * Math.PI / 180; return `${(cx + rad * Math.cos(a)).toFixed(1)} ${(cy + rad * Math.sin(a)).toFixed(1)}`; };
  const segs = W.map((n, i) => { const a0 = i * st - st / 2 + 8, a1 = a0 + st; return `<path d="M${pt(R, a0)} A${R} ${R} 0 0 1 ${pt(R, a1)} L${pt(r2, a1)} A${r2} ${r2} 0 0 0 ${pt(r2, a0)}Z" fill="${n === 0 ? '#17924f' : RED.has(n) ? '#c8202a' : '#17171c'}" stroke="#d9b45a" stroke-width=".5"/>`; }).join('');
  return AC.svg('#0f5a3b', `<ellipse cx="160" cy="-30" rx="230" ry="150" fill="#1f8a5c"/>
    <circle cx="${cx}" cy="${cy + 4}" r="${R + 10}" fill="#000" opacity=".25"/><circle cx="${cx}" cy="${cy}" r="${R + 9}" fill="#7a4a22"/>${segs}
    <circle cx="${cx}" cy="${cy}" r="${r2}" fill="#8a5a2b" stroke="#d9b45a" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="18" fill="#b07a3a"/>
    <path d="M${cx} ${cy - 22} L${cx + 4} ${cy - 4} L${cx + 22} ${cy} L${cx + 4} ${cy + 4} L${cx} ${cy + 22} L${cx - 4} ${cy + 4} L${cx - 22} ${cy} L${cx - 4} ${cy - 4}Z" fill="#e8c56a"/>
    <circle cx="${cx + 30}" cy="${cy - 56}" r="5" fill="#fff"/>` +
    [[236, 128, '#c8202a'], [236, 120, '#c8202a'], [236, 112, '#c8202a'], [272, 136, '#22161b'], [272, 128, '#1f8f4a']].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="20" ry="7" fill="${c}" stroke="#fff" stroke-width="2" stroke-dasharray="5 4"/>`).join('') +
    `<text x="226" y="62" font-size="30" font-weight="900" fill="#ffbf2e" font-family="Archivo,sans-serif">17</text>`);
} });
Object.defineProperty(ART, 'ludo', { enumerable: true, get: () => {
  const C = ['#c99a3c', '#e8432a', '#6d8f2a', '#0e9f6e'], sq = 14, ox = 83, oy = 13;
  const T = [[0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [4, 3], [4, 2], [4, 1], [4, 0], [5, 0], [6, 0], [6, 1], [6, 2], [6, 3], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [10, 5], [10, 6], [9, 6], [8, 6], [7, 6], [6, 6], [6, 7], [6, 8], [6, 9], [6, 10], [5, 10], [4, 10], [4, 9], [4, 8], [4, 7], [4, 6], [3, 6], [2, 6], [1, 6], [0, 6], [0, 5]];
  const dot = (c, r, f, rr = 6) => `<circle cx="${ox + c * sq + 7}" cy="${oy + r * sq + 7}" r="${rr}" fill="${f}" stroke="#c9ad6b" stroke-width="1.2"/>`;
  let o = `<rect x="${ox - 6}" y="${oy - 6}" width="${11 * sq + 12}" height="${11 * sq + 12}" rx="14" fill="#f6e7c1"/>`;
  o += T.map(([c, r], i) => dot(c, r, i % 10 === 0 ? C[i / 10] : '#fffdf6')).join('');
  [[[1, 5], [2, 5], [3, 5], [4, 5]], [[5, 1], [5, 2], [5, 3], [5, 4]], [[9, 5], [8, 5], [7, 5], [6, 5]], [[5, 9], [5, 8], [5, 7], [5, 6]]].forEach((h, k) => h.forEach(([c, r]) => o += dot(c, r, C[k])));
  [[0, 0], [9, 0], [9, 9], [0, 9]].forEach(([c, r], k) => [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([a, b]) => o += dot(c + a, r + b, C[k], 6)));
  const pc = (c, r, k) => `<circle cx="${ox + c * sq + 7}" cy="${oy + r * sq + 5}" r="6.5" fill="${C[k]}" stroke="#22161b" stroke-width="1.5"/>`;
  o += pc(3, 4, 0) + pc(6, 2, 1) + pc(8, 6, 2) + pc(4, 8, 3);
  return AC.svg('#e8432a', `<circle cx="30" cy="160" r="60" fill="#ffbf2e"/>` + o + `<g transform="translate(262 112) rotate(14)"><rect width="38" height="38" rx="8" fill="#fff"/>${[[9, 9], [29, 9], [9, 19], [29, 19], [9, 29], [29, 29]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#22161b"/>`).join('')}</g>`);
} });
Object.defineProperty(ART, 'sudoku', { enumerable: true, get: () => {
  const g = '530070000600195000098000060800060003400803001700020006060000280000419005000080079', x0 = 96, y0 = 10, c = 17.6;
  let o = `<rect x="${x0}" y="${y0}" width="${c * 9}" height="${c * 9}" rx="6" fill="#fffdf8"/>`;
  [...g].forEach((d, i) => { if (d !== '0') o += `<text x="${x0 + (i % 9) * c + c / 2}" y="${y0 + Math.floor(i / 9) * c + c * .74}" font-size="12" font-weight="800" text-anchor="middle" fill="${i % 7 === 3 ? '#c99a3c' : '#22161b'}" font-family="Archivo,sans-serif">${d}</text>`; });
  for (let k = 1; k < 9; k++) o += `<path d="M${x0 + k * c} ${y0}v${c * 9}M${x0} ${y0 + k * c}h${c * 9}" stroke="#22161b" stroke-width="${k % 3 ? .6 : 2}" opacity="${k % 3 ? .35 : 1}"/>`;
  o += `<rect x="${x0 + 2 * c}" y="${y0 + 4 * c}" width="${c}" height="${c}" fill="#ffbf2e" opacity=".55"/>`;
  return AC.svg('#c99a3c', `<circle cx="292" cy="150" r="64" fill="#ffbf2e"/><circle cx="20" cy="20" r="50" fill="#e8432a"/>` + o + `<rect x="${x0}" y="${y0}" width="${c * 9}" height="${c * 9}" rx="6" fill="none" stroke="#22161b" stroke-width="2.5"/>`);
} });
{
  const PIP = { 1: [[.5, .5]], 2: [[.25, .25], [.75, .75]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.25, .25], [.75, .25], [.25, .75], [.75, .75]], 5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.25, .22], [.75, .22], [.25, .5], [.75, .5], [.25, .78], [.75, .78]] };
  const die = (x, y, v, s, rot, fill = '#fffdf8', pip = '#22161b', ring) => `<g transform="translate(${x} ${y}) rotate(${rot} ${s / 2} ${s / 2})"><rect width="${s}" height="${s}" rx="${s * .2}" fill="${fill}" ${ring ? `stroke="${ring}" stroke-width="4"` : ''}/>${PIP[v].map(([a, b]) => `<circle cx="${a * s}" cy="${b * s}" r="${s * .09}" fill="${pip}"/>`).join('')}</g>`;
  Object.defineProperty(ART, 'yahtzee', { enumerable: true, get: () => AC.svg('#0e9f6e', `<circle cx="290" cy="20" r="60" fill="#ffbf2e"/><circle cx="30" cy="170" r="50" fill="#c99a3c"/>` +
    [[46, 66, -8, true], [98, 58, 6, true], [150, 64, -4, true], [202, 56, 10, true], [254, 70, -12, false]].map(([x, y, r, h], i) => die(x, y, h ? 6 : 2, 44, r, '#fffdf8', '#22161b', h ? '#ffbf2e' : null)).join('') +
    `<text x="160" y="160" font-size="22" font-weight="900" text-anchor="middle" fill="#fff" font-family="Archivo,sans-serif">5 × 6</text>`) });
  Object.defineProperty(ART, 'liars', { enumerable: true, get: () => AC.svg('#4a2014', `<circle cx="300" cy="160" r="66" fill="#e8432a"/>
    <path d="M40 120h70l-8 44H48z" fill="#22161b"/><ellipse cx="75" cy="120" rx="35" ry="8" fill="#2a2f55"/>` +
    die(140, 92, 1, 34, -10) + die(180, 100, 4, 34, 8) + die(220, 90, 4, 34, -4) + die(160, 132, 4, 30, 14) +
    `<g transform="translate(176 22)"><rect width="122" height="50" rx="14" fill="#ffbf2e"/><path d="M28 50l-6 16 18-16z" fill="#ffbf2e"/><text x="61" y="34" font-size="22" font-weight="900" text-anchor="middle" fill="#22161b" font-family="Archivo,sans-serif">${LANG === 'cs' ? 'Lžeš!' : 'Liar!'}</text></g>`) });
}
Object.defineProperty(ART, 'sikaku', { enumerable: true, get: () => {
  const N = 7, c = 22, x0 = 83, y0 = 13, H = [205, 140, 30, 280, 350, 175, 55, 240, 100, 320, 15, 260];
  const R = [[0, 0, 2, 3, 6, 0, 1], [0, 3, 1, 4, 4, 0, 3], [1, 3, 3, 2, 6, 2, 4], [1, 5, 2, 2, 4, 1, 6], [2, 0, 2, 2, 4, 3, 1], [2, 2, 3, 1, 3, 3, 2], [3, 5, 4, 2, 8, 5, 5], [4, 0, 3, 2, 6, 5, 0], [4, 3, 3, 2, 6, 6, 3], [5, 2, 2, 1, 2, 6, 2]];
  let o = `<rect x="${x0}" y="${y0}" width="${N * c}" height="${N * c}" rx="6" fill="#fffdf8"/>`;
  for (let k = 1; k < N; k++) o += `<path d="M${x0 + k * c} ${y0}v${N * c}M${x0} ${y0 + k * c}h${N * c}" stroke="#22161b" stroke-width=".6" opacity=".25"/>`;
  R.forEach(([r, cc, h, w, v, qr, qc], i) => {
    if (i < 8) o += `<rect x="${x0 + cc * c + 2}" y="${y0 + r * c + 2}" width="${w * c - 4}" height="${h * c - 4}" rx="4" fill="hsl(${H[i]} 75% 55% / .3)" stroke="hsl(${H[i]} 60% 40%)" stroke-width="2.5"/>`;
    o += `<text x="${x0 + qc * c + c / 2}" y="${y0 + qr * c + c * .72}" font-size="14" font-weight="900" text-anchor="middle" fill="#22161b" font-family="Archivo,sans-serif">${v}</text>`;
  });
  return AC.svg('#6d8f2a', `<circle cx="30" cy="160" r="60" fill="#e8432a"/><circle cx="300" cy="20" r="50" fill="#c99a3c"/>` + o + `<rect x="${x0}" y="${y0}" width="${N * c}" height="${N * c}" rx="6" fill="none" stroke="#22161b" stroke-width="2.5"/>`);
} });
Object.defineProperty(ART, 'highcard', { enumerable: true, get: () => AC.svg('#22161b', `<circle cx="160" cy="200" r="120" fill="#1f6d55"/>` +
  AC.fr(40, 30, 0, 'back', 52) + AC.fr(44, 26, 0, 'back', 52) + AC.fr(228, 30, 0, 'back', 52) + AC.fr(232, 26, 0, 'back', 52) +
  AC.fr(100, 46, -8, 'Ks', 60) + AC.fr(164, 46, 8, '9h', 60) +
  `<circle cx="132" cy="40" r="15" fill="#ffbf2e"/><text x="132" y="46" font-size="16" font-weight="900" text-anchor="middle" fill="#22161b" font-family="Archivo,sans-serif">✓</text>`) });
Object.defineProperty(ART, 'backgammon', { enumerable: true, get: () => {
  let o = `<rect x="40" y="14" width="240" height="152" rx="12" fill="#6b4a2b"/><rect x="48" y="20" width="104" height="140" fill="#e9d3a8"/><rect x="168" y="20" width="104" height="140" fill="#e9d3a8"/><rect x="152" y="20" width="16" height="140" fill="#4e3420"/>`;
  for (let k = 0; k < 12; k++) { const x = (k < 6 ? 48 : 168) + (k % 6) * 17.3; const col = k % 2 ? '#2d3a5e' : '#b5452c';
    o += `<path d="M${x} 20h17.3l-8.65 58z" fill="${col}"/><path d="M${x} 160h17.3l-8.65 -58z" fill="${k % 2 ? '#b5452c' : '#2d3a5e'}"/>`; }
  const ch = (x, y, c) => `<circle cx="${x}" cy="${y}" r="7.6" fill="${c}" stroke="rgba(0,0,0,.35)" stroke-width="1"/>`;
  [0, 1, 2, 3, 4].forEach(i => o += ch(56.6, 28 + i * 15, '#c99a3c') + ch(263.4, 152 - i * 15, '#e8432a'));
  [0, 1, 2].forEach(i => o += ch(133.6, 152 - i * 15, '#c99a3c') + ch(185.3, 28 + i * 15, '#e8432a'));
  [0, 1].forEach(i => o += ch(263.4, 28 + i * 15, '#c99a3c') + ch(56.6, 152 - i * 15, '#e8432a'));
  return AC.svg('#22161b', `<circle cx="290" cy="170" r="50" fill="#ffbf2e"/>` + o + `<g transform="translate(196 74) rotate(12)"><rect width="26" height="26" rx="5" fill="#fff"/><circle cx="7" cy="7" r="2.6" fill="#22161b"/><circle cx="19" cy="19" r="2.6" fill="#22161b"/><circle cx="13" cy="13" r="2.6" fill="#22161b"/></g><g transform="translate(226 84) rotate(-10)"><rect width="26" height="26" rx="5" fill="#fff"/>${[[7, 7], [19, 7], [7, 19], [19, 19], [13, 13]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#22161b"/>`).join('')}</g>`);
} });
Object.defineProperty(ART, 'platynko', { enumerable: true, get: () => {
  let o = `<rect x="18" y="18" width="200" height="146" rx="10" fill="#efe6d2" stroke="#c9b48a" stroke-width="4"/>`;
  const ids = [0, 3, 5, 7, 9, 14, 21, 30];
  ids.forEach((c, i) => o += AC.cz(26 + (i % 4) * 48, 26 + Math.floor(i / 4) * 68, 0, c, 42));
  const chip = (x, y, col, v) => `<circle cx="${x}" cy="${y}" r="10" fill="${col}" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 3"/><text x="${x}" y="${y + 4}" font-size="10" font-weight="900" text-anchor="middle" fill="#fff" font-family="Archivo,sans-serif">${v}</text>`;
  o += chip(62, 82, '#c99a3c', 5) + chip(158, 150, '#e8432a', 10) + chip(206, 82, '#0e9f6e', 1);
  return AC.svg('#7a2b1f', `<circle cx="300" cy="20" r="60" fill="#ffbf2e"/>` + o + AC.cz(240, 40, 10, 31, 56) + `<text x="268" y="160" font-size="20" font-weight="900" text-anchor="middle" fill="#ffbf2e" font-family="Archivo,sans-serif">11×</text>`);
} });
{
  const die = (x, y, v, s, rot) => { const P = { 1: [[.5, .5]], 2: [[.25, .25], [.75, .75]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.25, .25], [.75, .25], [.25, .75], [.75, .75]], 5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.25, .22], [.75, .22], [.25, .5], [.75, .5], [.25, .78], [.75, .78]] };
    return `<g transform="translate(${x} ${y}) rotate(${rot} ${s / 2} ${s / 2})"><rect width="${s}" height="${s}" rx="${s * .2}" fill="#fffdf8"/>${P[v].map(([a, b]) => `<circle cx="${a * s}" cy="${b * s}" r="${s * .09}" fill="#22161b"/>`).join('')}</g>`; };
  Object.defineProperty(ART, 'dice', { enumerable: true, get: () => AC.svg('#c99a3c', `<circle cx="40" cy="160" r="70" fill="#ffbf2e"/><circle cx="290" cy="20" r="50" fill="#e8432a"/>` + die(70, 50, 6, 70, -12) + die(180, 60, 3, 70, 14) +
    `<text x="158" y="165" font-size="22" font-weight="900" text-anchor="middle" fill="#fff" font-family="Archivo,sans-serif">6 &gt; 3</text>`) });
  Object.defineProperty(ART, 'coin', { enumerable: true, get: () => AC.svg('#22161b', `<circle cx="160" cy="210" r="140" fill="#c99a3c"/>
    <g transform="translate(110 28)"><circle cx="50" cy="50" r="50" fill="#b8860b"/><circle cx="50" cy="46" r="50" fill="#f2c14e"/><circle cx="50" cy="46" r="40" fill="none" stroke="#b8860b" stroke-width="2" stroke-dasharray="3 4"/>
    <path d="M40 68c-3-10 0-16 3-20-6-1-9-6-8-12 1-7 7-12 15-12 9 0 15 7 14 15-1 5-4 8-7 9 4 5 6 12 3 20z" fill="#b8860b"/><path d="M50 24l4-8 4 8 6-6 1 9H39l1-9 6 6z" fill="#b8860b"/></g>
    <path d="M60 60q-14 20 0 40M260 60q14 20 0 40" stroke="#ffbf2e" stroke-width="5" fill="none" stroke-linecap="round"/>`) });
}
{
  const F = 'font-family="Archivo,sans-serif" font-weight="900" text-anchor="middle"';
  const grid = (x0, y0, n, s, cell) => { let o = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) o += cell(x0 + c * s, y0 + r * s, r, c); return o; };
  const def = (id, fn) => Object.defineProperty(ART, id, { enumerable: true, get: fn });
  def('nonogram', () => { const pic = ['00111100', '01111110', '11011011', '11111111', '11111111', '10111101', '11000011', '01111110'], s = 17, x0 = 126, y0 = 26;
    let o = `<rect x="${x0 - 50}" y="${y0 - 2}" width="${8 * s + 52}" height="${8 * s + 4}" rx="8" fill="#fffdf8"/>`;
    o += grid(x0, y0, 8, s, (x, y, r, c) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${pic[r][c] === '1' ? '#22161b' : '#fffdf8'}" stroke="#c9cbd6" stroke-width=".8"/>`);
    pic.forEach((row, r) => { const runs = row.split('0').filter(Boolean).map(x => x.length); o += `<text x="${x0 - 6}" y="${y0 + r * s + 13}" font-size="10" text-anchor="end" font-weight="800" fill="#c99a3c" font-family="Archivo,sans-serif">${runs.join(' ')}</text>`; });
    return AC.svg('#6d8f2a', `<circle cx="300" cy="170" r="60" fill="#e8432a"/>` + o); });
  def('binairo', () => { const g = ['011010', '100101', '011001', '100110', '010011', '101100'], s = 24, x0 = 88, y0 = 18;
    return AC.svg('#22161b', grid(x0, y0, 6, s, (x, y, r, c) => (r + c) % 3 === 1 && r > 2 ? `<circle cx="${x + 12}" cy="${y + 12}" r="10" fill="none" stroke="#3b1322" stroke-width="2"/>` : `<circle cx="${x + 12}" cy="${y + 12}" r="10" fill="${g[r][c] === '1' ? '#c99a3c' : '#e8432a'}"/><text x="${x + 12}" y="${y + 16.5}" font-size="12" fill="#fff" ${F}>${g[r][c]}</text>`) + `<circle cx="300" cy="20" r="50" fill="#ffbf2e" opacity=".9"/>`); });
  def('futoshiki', () => { const v = [[2, 4, 1, 3], [4, 1, 3, 2], [1, 3, 2, 4], [3, 2, 4, 1]], s = 34, g = 10, x0 = 92, y0 = 12; let o = '';
    v.forEach((row, r) => row.forEach((d, c) => { const x = x0 + c * (s + g), y = y0 + r * (s + g); o += `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="6" fill="#fffdf8"/>${(r + c) % 2 ? `<text x="${x + s / 2}" y="${y + 24}" font-size="18" fill="${r === 2 ? '#c99a3c' : '#22161b'}" ${F}>${d}</text>` : ''}`;
      if (c < 3 && (r + c) % 2 === 0) o += `<text x="${x + s + 5}" y="${y + 23}" font-size="16" fill="#ffbf2e" ${F}>${d < row[c + 1] ? '‹' : '›'}</text>`; }));
    return AC.svg('#0e9f6e', `<circle cx="30" cy="160" r="60" fill="#c99a3c"/>` + o); });
  def('kenken', () => { const s = 36, x0 = 88, y0 = 18; let o = `<rect x="${x0}" y="${y0}" width="${4 * s}" height="${4 * s}" fill="#fffdf8"/>`;
    o += grid(x0, y0, 4, s, (x, y) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="none" stroke="#c9cbd6"/>`);
    o += `<path d="M${x0 + s} ${y0}v${2 * s}h${-s}M${x0 + 2 * s} ${y0}v${s}h${2 * s}M${x0 + 2 * s} ${y0 + s}v${3 * s}M${x0} ${y0 + 3 * s}h${2 * s}M${x0 + 3 * s} ${y0 + 2 * s}v${2 * s}M${x0 + 2 * s} ${y0 + 2 * s}h${s}" stroke="#22161b" stroke-width="3" fill="none"/><rect x="${x0}" y="${y0}" width="${4 * s}" height="${4 * s}" fill="none" stroke="#22161b" stroke-width="3.5"/>`;
    [['7+', 0, 0], ['2÷', 0, 2], ['12×', 1, 2], ['1−', 2, 0], ['3', 2, 2], ['6+', 3, 0], ['2−', 2, 3]].forEach(([t, r, c]) => o += `<text x="${x0 + c * s + 3}" y="${y0 + r * s + 11}" font-size="10" font-weight="800" fill="#22161b" font-family="Archivo,sans-serif">${t}</text>`);
    [[3, 0, 0], [4, 1, 0], [2, 0, 2], [4, 1, 2], [3, 2, 2]].forEach(([d, r, c]) => o += `<text x="${x0 + c * s + s / 2}" y="${y0 + r * s + 27}" font-size="17" fill="#c99a3c" ${F}>${d}</text>`);
    return AC.svg('#e8432a', `<circle cx="300" cy="160" r="60" fill="#ffbf2e"/>` + o); });
  def('kakuro', () => { const L = ['#####', '#..##', '#...#', '##...', '##..#'], s = 30, x0 = 85, y0 = 15; let o = '';
    const clue = { '0,1': [null, 4], '0,2': [null, 16], '1,0': [3, null], '0,3': [null, 7], '2,0': [12, null], '3,1': [8, 6], '4,1': [9, null], '1,3': [null, 3] };
    o += grid(x0, y0, 5, s, (x, y, r, c) => L[r][c] === '.' ? `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#fffdf8" stroke="#22161b"/>` : `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#3b1322" stroke="#22161b"/>${clue[r + ',' + c] ? `<path d="M${x} ${y}l${s} ${s}" stroke="#8a90b0"/>${clue[r + ',' + c][0] ? `<text x="${x + s - 4}" y="${y + 11}" font-size="9" fill="#fff" text-anchor="end" font-weight="800" font-family="Archivo,sans-serif">${clue[r + ',' + c][0]}</text>` : ''}${clue[r + ',' + c][1] ? `<text x="${x + 3}" y="${y + s - 4}" font-size="9" fill="#fff" font-weight="800" font-family="Archivo,sans-serif">${clue[r + ',' + c][1]}</text>` : ''}` : ''}`);
    o += [[1, 1, 1], [1, 2, 2], [2, 1, 3], [2, 2, 9]].map(([r, c, d]) => `<text x="${x0 + c * s + s / 2}" y="${y0 + r * s + 21}" font-size="16" fill="#c99a3c" ${F}>${d}</text>`).join('');
    return AC.svg('#9b3fd1', `<circle cx="290" cy="30" r="56" fill="#ffbf2e"/>` + o.replace(/(#{0})/g, '')); });
  def('starbattle', () => { const reg = ['00111', '02211', '32241', '33244', '33444'], stars = [[0, 1], [1, 3], [2, 0], [3, 2], [4, 4]], H = [12, 48, 150, 215, 290], s = 30, x0 = 85, y0 = 15;
    return AC.svg('#22161b', grid(x0, y0, 5, s, (x, y, r, c) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="hsl(${H[+reg[r][c]]} 70% 80%)" stroke="#22161b" stroke-width=".8"/>`) +
      stars.map(([r, c]) => `<text x="${x0 + c * s + 15}" y="${y0 + r * s + 23}" font-size="22" fill="#22161b" ${F}>★</text>`).join('') + `<circle cx="30" cy="30" r="40" fill="#ffbf2e" opacity=".85"/>`); });
  def('hitori', () => { const v = ['41325', '23514', '12453', '52142', '34211'], sh = ['00010', '10000', '00101', '01000', '00010'], s = 30, x0 = 85, y0 = 15;
    return AC.svg('#0b8fb3', grid(x0, y0, 5, s, (x, y, r, c) => `<rect x="${x + 2}" y="${y + 2}" width="${s - 4}" height="${s - 4}" rx="5" fill="${sh[r][c] === '1' ? '#22161b' : '#fffdf8'}"/><text x="${x + 15}" y="${y + 21}" font-size="15" fill="${sh[r][c] === '1' ? '#555a80' : '#22161b'}" ${F}>${v[r][c]}</text>`) + `<circle cx="300" cy="160" r="56" fill="#e8432a"/>`); });
  def('slitherlink', () => { const s = 28, x0 = 90, y0 = 20, n = 5; let o = `<rect x="${x0 - 10}" y="${y0 - 10}" width="${n * s + 20}" height="${n * s + 20}" rx="10" fill="#fffdf8"/>`;
    o += `<path d="M${x0 + s} ${y0}h${3 * s}v${s}h${s}v${3 * s}h${-2 * s}v${s}h${-2 * s}v${-2 * s}h${-s}v${-2 * s}h${s}z" fill="none" stroke="#c99a3c" stroke-width="4" stroke-linejoin="round"/>`;
    for (let r = 0; r <= n; r++) for (let c = 0; c <= n; c++) o += `<circle cx="${x0 + c * s}" cy="${y0 + r * s}" r="2.6" fill="#22161b"/>`;
    [[0, 1, 3], [1, 0, 2], [1, 3, 1], [2, 2, 0], [3, 4, 3], [4, 2, 2], [2, 0, 3]].forEach(([r, c, d]) => o += `<text x="${x0 + c * s + s / 2}" y="${y0 + r * s + 19}" font-size="14" fill="#22161b" ${F}>${d}</text>`);
    return AC.svg('#e8432a', `<circle cx="40" cy="150" r="60" fill="#ffbf2e"/>` + o); });
  def('flow', () => { const s = 30, x0 = 85, y0 = 15, C = ['#e8432a', '#c99a3c', '#0e9f6e', '#6d8f2a', '#9b3fd1'];
    const paths = [[[0, 0], [0, 1], [0, 2], [1, 2]], [[0, 3], [0, 4], [1, 4], [2, 4], [3, 4]], [[1, 0], [2, 0], [3, 0], [4, 0], [4, 1]], [[1, 1], [2, 1], [2, 2], [2, 3], [1, 3]], [[3, 1], [3, 2], [3, 3], [4, 3], [4, 4], [4, 2]]];
    let o = `<rect x="${x0}" y="${y0}" width="${5 * s}" height="${5 * s}" rx="10" fill="#22161b"/>`;
    paths.forEach((p, k) => { const q = k === 4 ? [[3, 1], [3, 2], [3, 3], [4, 3]] : p; o += `<polyline points="${q.map(([r, c]) => `${x0 + c * s + 15},${y0 + r * s + 15}`).join(' ')}" fill="none" stroke="${C[k]}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`;
      [p[0], p[p.length - 1]].forEach(([r, c]) => o += `<circle cx="${x0 + c * s + 15}" cy="${y0 + r * s + 15}" r="11" fill="${C[k]}"/>`); });
    return AC.svg('#2a2f55', `<circle cx="300" cy="20" r="56" fill="#ffbf2e"/>` + o); });
  def('mines', () => { const s = 22, x0 = 94, y0 = 13, n = 6, open = ['111100', '112100', '010210', '011100', '000000', '000000'], num = ['1x1000', '112100', '0x2x10', '011100', '000000', '000000'];
    let o = grid(x0, y0, n, s, (x, y, r, c) => { const isOpen = r >= 3 || (r < 3 && c >= 3) || (r === 0 && c === 0) || (r === 1 && c < 3); const d = { '0,2': 1, '1,0': 1, '1,1': 1, '1,2': 2, '2,3': 2, '2,4': 1, '3,1': 1, '3,2': 1, '3,3': 1, '0,0': 1 }[r + ',' + c];
      return `<rect x="${x + 1}" y="${y + 1}" width="${s - 2}" height="${s - 2}" rx="3" fill="${isOpen ? '#e8eaf3' : '#c9b8ad'}"/>${isOpen && d ? `<text x="${x + s / 2}" y="${y + 16}" font-size="12" fill="${['', '#c99a3c', '#0e9f6e'][d]}" ${F}>${d}</text>` : ''}`; });
    void open; void num;
    o += `<text x="${x0 + 1 * s + 11}" y="${y0 + 16}" font-size="12" ${F}>🚩</text><text x="${x0 + 2 * s + 11}" y="${y0 + 2 * s + 16}" font-size="12" ${F}>🚩</text>`;
    return AC.svg('#0e9f6e', `<circle cx="40" cy="150" r="56" fill="#22161b"/><circle cx="290" cy="20" r="46" fill="#e8432a"/><text x="282" y="40" font-size="34" ${F}>💣</text>` + o); });
  def('fifteen', () => { const s = 36, x0 = 88, y0 = 14, t = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 11, 13, 14, 0, 12];
    return AC.svg('#e8432a', `<rect x="${x0 - 6}" y="${y0 - 6}" width="${4 * s + 12}" height="${4 * s + 12}" rx="12" fill="#3b1322"/>` + t.map((v, i) => v ? `<rect x="${x0 + (i % 4) * s + 2}" y="${y0 + Math.floor(i / 4) * s + 2}" width="${s - 4}" height="${s - 4}" rx="6" fill="${v === i + 1 ? '#ffd56b' : '#fffdf8'}"/><text x="${x0 + (i % 4) * s + s / 2}" y="${y0 + Math.floor(i / 4) * s + 24}" font-size="15" fill="#22161b" ${F}>${v}</text>` : '').join('') + `<circle cx="30" cy="30" r="40" fill="#ffbf2e"/>`); });
  def('wordsearch', () => { const rows = LANG === 'cs' ? ['KOČKAPL', 'ESMRKEV', 'RHRADOX', 'TJAHODA', 'ELIŠKAZ', 'KVĚTÚBN'] : ['CATFOXP', 'ARIVERL', 'KEYRAIN', 'EMOONEA', 'SNOWLIN', 'BOOKTEE'], s = 24, x0 = 76, y0 = 20;
    let o = `<rect x="${x0 - 8}" y="${y0 - 8}" width="${7 * s + 16}" height="${6 * s + 16}" rx="10" fill="#fffdf8"/>`;
    o += `<line x1="${x0 + 12}" y1="${y0 + 12}" x2="${x0 + 4 * s + 12}" y2="${y0 + 12}" stroke="#e8432a" stroke-width="18" stroke-linecap="round" opacity=".35"/><line x1="${x0 + 12}" y1="${y0 + s + 12}" x2="${x0 + 12}" y2="${y0 + 5 * s + 12}" stroke="#c99a3c" stroke-width="18" stroke-linecap="round" opacity=".3"/>`;
    rows.forEach((row, r) => [...row].forEach((ch, c) => o += `<text x="${x0 + c * s + 12}" y="${y0 + r * s + 17}" font-size="15" fill="#22161b" ${F}>${ch}</text>`));
    return AC.svg('#c99a3c', `<circle cx="300" cy="160" r="60" fill="#ffbf2e"/>` + o); });
  def('rps', () => AC.svg('#6d8f2a', `<circle cx="30" cy="160" r="60" fill="#e8432a"/>` + [['✊', 70, -10], ['✋', 160, 0], ['✌️', 250, 10]].map(([e, x, r]) => `<g transform="rotate(${r} ${x} 90)"><circle cx="${x}" cy="90" r="40" fill="#fffdf8"/><text x="${x}" y="108" font-size="48" text-anchor="middle" font-family="Noto Color Emoji,Apple Color Emoji,Segoe UI Emoji,sans-serif">${e}</text></g>`).join('')));
  def('oddeven', () => AC.svg('#9b3fd1', `<circle cx="300" cy="20" r="56" fill="#ffbf2e"/>` + [['✌️', 90, 2], ['🤟', 230, 3]].map(([e, x, n]) => `<circle cx="${x}" cy="84" r="44" fill="#fffdf8"/><text x="${x}" y="104" font-size="52" text-anchor="middle" font-family="Noto Color Emoji,Apple Color Emoji,Segoe UI Emoji,sans-serif">${e}</text><text x="${x}" y="156" font-size="18" fill="#fff" ${F}>${n}</text>`).join('') +
    `<text x="160" y="96" font-size="26" fill="#fff" ${F}>+</text><text x="160" y="160" font-size="16" fill="#ffbf2e" ${F}>= 5 · ${LANG === 'cs' ? 'lichá' : 'odd'}</text>`));
}
Object.defineProperty(ART, 'mahjong', { enumerable: true, get: () => {
  const tile = (x, y, ch, col, sub) => `<g transform="translate(${x} ${y})"><rect x="-4" y="5" width="34" height="44" rx="5" fill="#2f7a58"/><rect x="-2" y="2" width="34" height="44" rx="5" fill="#d8c49a"/><rect width="34" height="44" rx="5" fill="#fffdf4" stroke="#b59f72"/><text x="17" y="30" font-size="21" font-weight="900" text-anchor="middle" fill="${col}" font-family="Noto Serif CJK SC,serif">${ch}</text>${sub ? `<text x="5" y="11" font-size="9" font-weight="900" fill="#22161b" font-family="Archivo,sans-serif">${sub}</text>` : ''}</g>`;
  let o = '';
  [[70, 70, '東', '#22161b'], [104, 70, '中', '#c8102e'], [138, 70, '發', '#1f8a3c'], [172, 70, '五', '#c8102e', 5], [206, 70, '●', '#c99a3c', 3], [87, 40, '春', '#e07b00'], [121, 40, '梅', '#d6377f'], [155, 40, '中', '#c8102e', ''], [189, 40, '北', '#22161b'], [138, 12, '中', '#c8102e']].forEach(a => o += tile(...a));
  return AC.svg('#1f6d55', `<circle cx="300" cy="170" r="60" fill="#ffbf2e"/><circle cx="20" cy="20" r="40" fill="#e8432a"/>` + o);
} });
Object.defineProperty(ART, 'killer', { enumerable: true, get: () => {
  const c = 18, x0 = 79, y0 = 9; let o = `<rect x="${x0}" y="${y0}" width="${c * 9}" height="${c * 9}" rx="6" fill="#fffdf8"/>`;
  for (let k = 1; k < 9; k++) o += `<path d="M${x0 + k * c} ${y0}v${c * 9}M${x0} ${y0 + k * c}h${c * 9}" stroke="#22161b" stroke-width="${k % 3 ? .5 : 2}" opacity="${k % 3 ? .3 : 1}"/>`;
  const cage = (r, cc, w, h, t) => `<rect x="${x0 + cc * c + 2.5}" y="${y0 + r * c + 2.5}" width="${w * c - 5}" height="${h * c - 5}" fill="none" stroke="#e8432a" stroke-width="1.2" stroke-dasharray="3 2"/><text x="${x0 + cc * c + 4}" y="${y0 + r * c + 9}" font-size="7" font-weight="800" fill="#22161b" font-family="Archivo,sans-serif">${t}</text>`;
  [[0, 0, 2, 1, 9], [0, 2, 1, 2, 11], [1, 0, 2, 2, 17], [0, 3, 3, 1, 15], [1, 3, 1, 2, 8], [1, 4, 2, 1, 13], [3, 0, 1, 3, 20], [3, 1, 2, 1, 7], [2, 4, 2, 2, 22], [4, 6, 3, 1, 14], [6, 2, 2, 2, 19], [5, 5, 1, 3, 12]].forEach(a => o += cage(...a));
  o += [[0, 0, 4], [0, 1, 5], [1, 3, 6], [2, 5, 9]].map(([r, cc, d]) => `<text x="${x0 + cc * c + 9}" y="${y0 + r * c + 14}" font-size="11" font-weight="900" text-anchor="middle" fill="#c99a3c" font-family="Archivo,sans-serif">${d}</text>`).join('');
  return AC.svg('#22161b', `<circle cx="30" cy="150" r="60" fill="#e8432a"/><circle cx="300" cy="30" r="50" fill="#ffbf2e"/>` + o + `<rect x="${x0}" y="${y0}" width="${c * 9}" height="${c * 9}" rx="6" fill="none" stroke="#22161b" stroke-width="2.5"/>`);
} });
Object.defineProperty(ART, 'shogi', { enumerable: true, get: () => {
  const pc = (x, y, k, rot, red) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 -22 L16 -14 L20 20 L-20 20 L-16 -14 Z" fill="#f6dfa6" stroke="#6b4a2b" stroke-width="1.5"/><text x="0" y="10" font-size="19" font-weight="900" text-anchor="middle" fill="${red ? '#c8102e' : '#22161b'}" font-family="Noto Serif CJK JP,serif">${k}</text></g>`;
  let o = `<rect x="60" y="10" width="200" height="160" fill="#e9c98a" stroke="#6b4a2b" stroke-width="3"/>`;
  for (let k = 1; k < 9; k++) o += `<path d="M${60 + k * 22.2} 10v160M60 ${10 + k * 17.8}h200" stroke="#8a6436" stroke-width=".8"/>`;
  o += pc(116, 140, '飛', 0) + pc(160, 140, '玉', 0) + pc(204, 140, '金', 0) + pc(138, 50, '角', 180) + pc(182, 50, '王', 180) + pc(226, 90, '龍', 0, true);
  return AC.svg('#c8102e', `<circle cx="290" cy="20" r="46" fill="#fffdf8" opacity=".95"/>` + o);
} });
Object.defineProperty(ART, 'chaturanga', { enumerable: true, get: () => {
  let o = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) o += `<rect x="${40 + c * 30}" y="${60 + r * 30}" width="30" height="30" fill="${(r + c) % 2 ? '#b5793e' : '#efd9a7'}"/>`;
  [['♚', 160, '#7a1f12'], ['♝', 100, '#7a1f12'], ['♞', 220, '#fffdf4']].forEach(([g, x, col], k) => o += `<text x="${x}" y="${k === 2 ? 140 : 104}" font-size="40" text-anchor="middle" fill="${col}" stroke="#5a2b0c" stroke-width="1" font-family="Noto Sans Symbols 2,DejaVu Sans,serif">${g}︎</text>`);
  o += `<path d="M10 40c40-30 80-30 120 0" stroke="#ffbf2e" stroke-width="4" fill="none"/><circle cx="290" cy="30" r="26" fill="#ffbf2e"/>`;
  return AC.svg('#3a1d4a', o);
} });
Object.defineProperty(ART, 'ovce', { enumerable: true, get: () => {
  const K = [['☘', '#1f9d55'], ['⬤', '#e8432a'], ['◆', '#c99a3c'], ['♥', '#d6377f'], ['★', '#6d8f2a']];
  const L = ['01234', '20413', '42213', '13300'];
  let o = `<rect x="96" y="58" width="128" height="104" rx="12" fill="#e7f2ea"/>`;
  L.forEach((row, r) => [...row].forEach((k, c) => o += `<rect x="${101 + c * 24.6}" y="${63 + r * 24.6}" width="21" height="21" rx="5" fill="#fffdf8"/><text x="${111.5 + c * 24.6}" y="${79 + r * 24.6}" font-size="15" text-anchor="middle" fill="${K[+k][1]}" font-weight="900">${K[+k][0]}</text>`));
  o += `<text x="160" y="52" font-size="18" text-anchor="middle" fill="#ffbf2e">▼</text>`;
  o += `<path d="M20 30H300" stroke="#8a6436" stroke-width="3" stroke-dasharray="6 4"/>` + [40, 75, 110, 210, 245, 280].map((x, i) => `<text x="${x}" y="40" font-size="24" text-anchor="middle" ${i > 2 ? `transform="scale(-1 1) translate(${-2 * x} 0)"` : ''}>🐑</text>`).join('');
  return AC.svg('#2f7a58', o);
} });
window.PS = { GAMES, tr, esc, clone, SPRITE: DK.SPRITE };
if (document.body) document.body.insertAdjacentHTML('afterbegin', DK.SPRITE); else addEventListener('DOMContentLoaded', () => document.body.insertAdjacentHTML('afterbegin', DK.SPRITE));
}
