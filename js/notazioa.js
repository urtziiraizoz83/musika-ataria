/* Pentagramak marraztu eta jo / Dibuja y toca los pentagramas.
 * "musica" eremuaren idazkera / Escritura del campo "musica":
 *   C4 F#4 Bb4   notak / notas (C=do … B=si, zenbakia = oktaba)
 *   C4+E4+G4     akordea / acorde
 *   3b  2#       armadura (hasieran / al principio)
 *   |            konpas-barra / barra de compás
 *   ( … )        ligadura
 */
(function () {
  'use strict';
  // Bravura (SIL OFL). Unitatea: 10 = pentagramako tarte bat / un espacio
  const G = {
    clef: 'M15 -16.6C15 -17.1 15 -17.1 15.3 -17.4C19.6 -21.4 22.9 -26.5 22.9 -32.6C22.9 -36.1 21.9 -39.5 20.3 -41.9C19.7 -42.8 18.6 -43.9 18.2 -43.9C17.6 -43.9 16.4 -42.9 15.6 -42C12.6 -38.7 11.7 -33.7 11.7 -29.6C11.7 -27.2 12 -24.6 12.2 -23C12.3 -22.5 12.4 -22.4 11.9 -22C6.1 -17.3 0 -11.6 0 -3.5C0 3.5 4.8 10.1 14.6 10.1C15.5 10.1 16.5 10 17.3 9.8C17.8 9.8 17.8 9.7 17.9 10.2C18.4 12.9 19 16.4 19 18.2C19 24.2 15 24.9 12.6 24.9C10.5 24.9 9.4 24.2 9.4 23.7C9.4 23.4 9.8 23.3 10.7 23C12 22.7 13.4 21.6 13.4 19.3C13.4 17.1 12 15.2 9.6 15.2C6.9 15.2 5.3 17.3 5.3 19.8C5.3 22.4 6.8 26.3 12.9 26.3C15.6 26.3 20.8 25.1 20.8 18.3C20.8 16 20 12.2 19.6 9.8C19.5 9.3 19.6 9.3 20.1 9.1C24.2 7.5 26.8 4.1 26.8 -0.4C26.8 -5.6 23.1 -10.1 17.2 -10.1C16.2 -10.1 16.2 -10.1 16 -10.8ZM18.8 -37.7C20.1 -37.7 21.2 -36.6 21.2 -34.4C21.2 -30 17.4 -26.4 14.2 -23.6C14 -23.4 13.8 -23.4 13.7 -24C13.6 -25 13.5 -26.4 13.5 -27.6C13.5 -33.9 16.4 -37.7 18.8 -37.7ZM14.4 -10.5C14.6 -9.7 14.6 -9.8 13.8 -9.5C10.3 -8.3 8 -5.2 8 -1.8C8 1.8 9.9 4.4 12.6 5.3C13 5.4 13.4 5.6 13.7 5.6C14 5.6 14.2 5.4 14.2 5.1C14.2 4.8 13.9 4.7 13.6 4.6C11.9 3.9 10.7 2.2 10.7 0.3C10.7 -2 12.3 -3.7 14.7 -4.4C15.4 -4.5 15.4 -4.5 15.5 -4L17.5 7.9C17.6 8.3 17.6 8.3 17 8.4C16.3 8.6 15.5 8.6 14.7 8.6C7.7 8.6 3.2 4.8 3.2 -0.8C3.2 -3.2 3.6 -6.3 6.9 -10.1C9.3 -12.8 11.2 -14.2 13 -15.8C13.4 -16.1 13.5 -16 13.6 -15.6ZM17.2 -4.1C17.1 -4.6 17.2 -4.7 17.6 -4.7C20.9 -4.4 23.6 -1.7 23.6 1.8C23.6 4.4 22 6.4 19.8 7.5C19.3 7.8 19.2 7.8 19.2 7.3Z',
    head: 'M3.9 5C7.4 5 11.8 1.7 11.8 -1.7C11.8 -3.7 10.2 -5 7.9 -5C3.5 -5 0 -1.8 0 1.7C0 3.8 1.7 5 3.9 5Z',
    flat: 'M0.5 6.8C0.6 7 0.7 7 0.8 7C1 7 1.1 6.9 1.1 6.9C2.3 6.2 3.2 5.2 4.2 4.5C7.8 2 9 -0.4 9 -2.3C9 -4.6 7.3 -6 5.4 -6.1C4.8 -6.1 3.8 -5.8 3.2 -5.4C3 -5.2 2.6 -4.9 2.4 -4.9C2.3 -4.9 2.2 -4.9 2.2 -4.9C1.9 -5 1.7 -5.3 1.7 -5.6C1.8 -6.5 2 -16.1 2 -16.9C2 -17.3 1.6 -17.6 1.2 -17.6C0.7 -17.6 0 -17.2 0 -16.4C0 -16.4 0.2 6.4 0.5 6.8ZM1.9 3.2C1.9 3.2 1.8 0.8 1.8 -0.8C1.8 -1.4 1.8 -1.9 1.8 -2C2.1 -2.8 3.7 -4 4.6 -4C5.8 -4 6.3 -2.7 6.3 -1.7C6.3 0.5 4.4 2.6 2.7 3.7C2.6 3.8 2.4 3.8 2.3 3.8C2 3.8 1.9 3.4 1.9 3.2Z',
    nat: 'M5.6 -7.2C5.6 -7.2 5.5 -7.2 5.5 -7.2C5.5 -7.2 2.9 -6.3 1.9 -6.3C1.6 -6.3 1.5 -6.3 1.5 -6.5V-13.2C1.5 -13.4 1.2 -13.6 1 -13.6H0.5C0.2 -13.6 0 -13.4 0 -13.2V7.4C0 7.7 0.1 7.8 0.4 7.8L0.4 7.8C0.5 7.8 0.6 7.8 0.6 7.7C1.2 7.5 3.4 6.5 4.6 6.5C5 6.5 5.2 6.6 5.2 7V12.9C5.2 13.2 5.4 13.4 5.7 13.4H6.2C6.5 13.4 6.7 13.2 6.7 12.9V-7.2C6.7 -7.4 6.6 -7.5 6.4 -7.5C6.4 -7.5 6.3 -7.5 6.2 -7.4ZM1.5 -1.6C1.5 -2.1 3.9 -3.2 4.9 -3.2C5.1 -3.2 5.2 -3.1 5.2 -3V1.2C5.2 1.9 3 2.8 2 2.8C1.7 2.8 1.5 2.7 1.5 2.6Z',
    sharp: 'M9.5 -4.7C9.8 -4.8 10 -5.2 10 -5.4V-8.2C10 -8.4 9.8 -8.6 9.7 -8.6C9.6 -8.6 9.6 -8.6 9.5 -8.5C9.5 -8.5 8.7 -8.2 8.5 -8.2C8.2 -8.2 7.9 -8.4 7.9 -8.7V-13.6C7.9 -13.8 7.7 -14 7.4 -14C7 -14 6.7 -13.8 6.7 -13.6V-8.4C6.7 -8 6.6 -7.4 6.2 -7.2C5.7 -6.9 4.4 -6.4 3.7 -6.2C3.3 -6.2 3.2 -6.7 3.2 -7V-11.8C3.2 -12 2.9 -12.2 2.6 -12.2C2.2 -12.2 2 -12 2 -11.8V-6.4C2 -5.8 1.8 -5.4 1.5 -5.3C1.3 -5.2 0.5 -4.9 0.5 -4.9C0.2 -4.8 0 -4.5 0 -4.2V-1.4C0 -1.2 0.1 -1 0.4 -1L0.4 -1.1C0.5 -1.1 1.1 -1.3 1.4 -1.5L1.4 -1.5C1.8 -1.5 2 -1.1 2 -0.8V3.2C2 3.6 1.8 4 1.6 4.1C1.3 4.2 0.5 4.5 0.5 4.5C0.2 4.6 0 4.9 0 5.2V8C0 8.2 0.1 8.4 0.4 8.4L0.4 8.3C0.5 8.3 1 8.1 1.4 8C1.4 7.9 1.5 7.9 1.5 7.9C1.8 7.9 2 8.4 2 8.6V13.5C2 13.7 2.2 13.9 2.5 13.9C2.9 13.9 3.2 13.7 3.2 13.5V7.9C3.2 7.4 3.4 7.1 3.6 7L6 6C6 6 6.1 6 6.1 6L6.2 6C6.5 6 6.7 6.5 6.7 6.7V11.7C6.7 12 7 12.2 7.2 12.2C7.7 12.2 7.9 12 7.9 11.7V6C7.9 5.7 8.1 5.2 8.4 5.1C8.6 5 9.5 4.7 9.5 4.7C9.8 4.6 10 4.2 10 4V1.2C10 1 9.8 0.8 9.7 0.8C9.6 0.8 9.6 0.8 9.5 0.9L8.4 1.3C8.2 1.3 7.9 1 7.9 0.6V-3.2C7.9 -3.4 8.1 -4.2 8.4 -4.3ZM6.7 1.8C6.5 2.6 4.6 3.4 3.7 3.4C3.4 3.4 3.2 3.3 3.2 3.2C3.1 3 3.1 2.2 3.1 1.2C3.1 -0 3.1 -1.4 3.2 -1.8C3.3 -2.4 5.1 -3.3 6.1 -3.3C6.4 -3.3 6.6 -3.2 6.7 -3C6.8 -2.8 6.9 -1.8 6.9 -0.8C6.9 0.3 6.8 1.4 6.7 1.8Z',
    rest: 'M11.3 4.4V0.7C11.3 0.1 10.8 -0.4 10.2 -0.4H1C0.4 -0.4 0 0.1 0 0.7V4.4C0 4.9 0.4 5.4 1 5.4H10.2C10.8 5.4 11.3 4.9 11.3 4.4Z'
  };
  const NS = 'http://www.w3.org/2000/svg';
  const MID = 72, TOP = MID - 20, HEIGHT = 122;
  const STEP = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };
  const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const KEY = { '#': ['F5', 'C5', 'G5', 'D5', 'A4', 'E5', 'B4'], b: ['B4', 'E5', 'A4', 'D5', 'G4', 'C5', 'F4'] };

  function pitch(s) {
    const m = /^([A-Ga-g])([#b]?)(\d)$/.exec(s);
    if (!m) return null;
    const l = m[1].toUpperCase(), o = +m[3];
    const pos = o * 7 + STEP[l];
    return { l, acc: m[2], pos, y: MID - (pos - (4 * 7 + 6)) * 5,
      midi: 12 * (o + 1) + SEMI[l] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) };
  }

  function parse(text) {
    const out = { key: null, items: [], bad: [] };
    const toks = String(text || '').replace(/([()|])/g, ' $1 ').trim().split(/\s+/).filter(Boolean);
    let open = -1, n = 0;
    out.slurs = [];
    toks.forEach(t => {
      let m;
      if (t === '(') { open = n; return; }
      if (t === ')') { if (open >= 0 && n - 1 > open) out.slurs.push([open, n - 1]); open = -1; return; }
      if (t === '|') { out.items.push({ bar: true }); return; }
      if ((m = /^([0-7])([#b])$/.exec(t))) { out.key = { n: +m[1], acc: m[2] }; return; }
      const ps = t.split('+').map(pitch);
      if (ps.some(p => !p)) { out.bad.push(t); return; }
      out.items.push({ notes: ps.sort((a, b) => a.pos - b.pos), i: n++ });
    });
    return out;
  }

  const el = (name, at, parent) => {
    const e = document.createElementNS(NS, name);
    for (const k in at) e.setAttribute(k, at[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const glyph = (g, x, y, parent) => el('path', { d: G[g], transform: `translate(${x} ${y})` }, parent);

  // Ilargi-formako arkua, ligadura grabatuen antzera / Arco con grosor variable, como una ligadura grabada
  function arc(x1, x2, y, h, parent, th) {
    const d = (x2 - x1) * 0.22, t = th || 3;
    return el('path', { class: 'arkua', d:
      `M${x1} ${y}C${x1 + d} ${y - h * 1.33} ${x2 - d} ${y - h * 1.33} ${x2} ${y}` +
      `C${x2 - d} ${y - (h - t) * 1.33} ${x1 + d} ${y - (h - t) * 1.33} ${x1} ${y}Z` }, parent);
  }

  /* opts: {clef, start, end: 'single'|'final'} */
  function draw(svg, music, w, opts) {
    svg.replaceChildren();
    svg.setAttribute('viewBox', `0 0 ${w} ${HEIGHT}`);
    svg.setAttribute('height', HEIGHT);
    const lines = el('g', { class: 'lerroak' }, svg);
    for (let i = 0; i < 5; i++) el('line', { x1: 0, x2: w, y1: TOP + i * 10 + .5, y2: TOP + i * 10 + .5 }, lines);
    const bar = (x, bw) => el('rect', { class: 'barra', x, y: TOP - .5, width: bw, height: 41 }, svg);
    if (opts.end === 'final') { bar(w - 5, 5); bar(w - 10, 1.4); } else bar(w - 1.4, 1.4);

    let x = 12;
    if (opts.clef) { glyph('clef', x, MID + 10, el('g', { class: 'nota' }, svg)); x += 38; }
    const sig = {};
    if (music.key) {
      const g = el('g', { class: 'nota' }, svg);
      KEY[music.key.acc].slice(0, music.key.n).forEach(p => {
        const q = pitch(p); sig[q.l] = music.key.acc;
        glyph(music.key.acc === '#' ? 'sharp' : 'flat', x, q.y, g); x += 10.5;
      });
      x += 8;
    }
    const groups = [];
    if (!music.items.some(i => i.notes)) {
      glyph('rest', (x + w) / 2 - 6, MID - 10, el('g', { class: 'nota' }, svg));
      return groups;
    }
    const from = x + 4, slot = (w - 14 - from) / music.items.length;
    let mem = {};
    music.items.forEach((it, k) => {
      const cx = from + slot * (k + .5);
      if (it.bar) { bar(cx, 1.4); mem = {}; return; }
      const g = el('g', { class: 'nota' }, svg);
      it.notes.forEach(p => {
        const now = p.pos in mem ? mem[p.pos] : (sig[p.l] || '');
        if (now !== p.acc) {
          const n = p.acc === '#' ? 'sharp' : p.acc === 'b' ? 'flat' : 'nat';
          glyph(n, cx - 18, p.y, g); mem[p.pos] = p.acc;
        }
        glyph('head', cx - 5.9, p.y, g);
        for (let y = MID + 30; y <= p.y; y += 10) el('line', { class: 'gehigarria', x1: cx - 10, x2: cx + 10, y1: y, y2: y }, g);
        for (let y = MID - 30; y >= p.y; y -= 10) el('line', { class: 'gehigarria', x1: cx - 10, x2: cx + 10, y1: y, y2: y }, g);
      });
      groups[it.i] = { g, x: cx, top: it.notes[it.notes.length - 1].y };
    });
    music.slurs.forEach(([a, b]) => {
      const y = Math.min(TOP + 5, ...groups.slice(a, b + 1).map(n => n.top)) - 9;
      arc(groups[a].x, groups[b].x, y, 12, svg, 2.4);
    });
    return groups;
  }

  /* ---------- Soinua / Sonido ---------- */
  let ctx = null, current = null;
  function stop() {
    if (!current) return;
    const c = current; current = null;
    c.timers.forEach(clearTimeout);
    c.gain.gain.setTargetAtTime(0, ctx.currentTime, .03);
    c.lit().forEach(n => n && n.g.classList.remove('jotzen'));
    c.onEnd();
  }
  // getGroups: funtzioa, tamaina aldatzean pentagrama berriz marrazten delako
  function play(music, getGroups, onEnd) {
    stop();
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = ctx || new AC();
    ctx.resume();
    const out = ctx.createGain(); out.gain.value = .5; out.connect(ctx.destination);
    const me = current = { gain: out, timers: [], onEnd, lit: getGroups };
    let t = .06;
    music.items.forEach(it => {
      if (it.bar) { t += .08; return; }
      const len = it.notes.length > 1 ? 1 : .4;
      it.notes.forEach(p => {
        const f = 440 * Math.pow(2, (p.midi - 69) / 12), at = ctx.currentTime + t;
        [[1, .5], [2, .16], [3, .06]].forEach(([h, v]) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.frequency.value = f * h;
          g.gain.setValueAtTime(0, at);
          g.gain.linearRampToValueAtTime(v / Math.sqrt(it.notes.length), at + .012);
          g.gain.exponentialRampToValueAtTime(.0008, at + (len + .5) / Math.sqrt(h));
          o.connect(g).connect(out); o.start(at); o.stop(at + len + .6);
        });
      });
      const light = on => () => { const n = getGroups()[it.i]; if (n) n.g.classList.toggle('jotzen', on); };
      me.timers.push(setTimeout(light(true), t * 1000), setTimeout(light(false), (t + len) * 1000));
      t += len;
    });
    me.timers.push(setTimeout(() => { if (current === me) { current = null; onEnd(); } }, (t + .3) * 1000));
    return true;
  }

  window.Notazioa = { parse, draw, arc, play, stop, el };
})();
