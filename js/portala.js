/* Ataria: webs.json irakurri eta partitura osatu / Lee webs.json y compone la partitura.
 * Web berriak gehitzeko ez da fitxategi hau ukitu behar / Para añadir webs no hay que tocar este archivo. */
(function () {
  'use strict';
  const N = window.Notazioa;
  const $ = s => document.querySelector(s);
  const LANGS = ['eu', 'es'];
  const LANG_KEY = 'musika-ataria-hizkuntza';
  const COLORS = { azul: '#1d4fb8', rojo: '#bf2626', verde: '#1a7443', morado: '#7437a6', naranja: '#a84e08', turquesa: '#0b6f76' };
  const CYCLE = Object.values(COLORS);
  const UI = {
    eu: { open: 'Ireki', play: 'Entzun', stop: 'Gelditu', soon: 'Laster', opens: n => `Ireki: ${n}`, plays: n => `Entzun pentagrama: ${n}`,
      errTitle: 'Ezin izan da webguneen zerrenda kargatu.', errRetry: 'Kargatu orria berriro. Arazoak jarraitzen badu, begiratu webs.json fitxategia:', errFile: 'Orria fitxategi gisa ireki da. Ordenagailuan probatzeko, zerbitzari lokal bat behar da (ikusi README.md).' },
    es: { open: 'Abrir', play: 'Escuchar', stop: 'Parar', soon: 'Próximamente', opens: n => `Abrir: ${n}`, plays: n => `Escuchar el pentagrama: ${n}`,
      errTitle: 'No se ha podido cargar la lista de webs.', errRetry: 'Recarga la página. Si sigue fallando, revisa el archivo webs.json:', errFile: 'La página se ha abierto como archivo. Para probarla en el ordenador hace falta un servidor local (ver README.md).' }
  };

  let data = null, error = '', lang = 'eu', cells = [];

  const saved = () => { try { return localStorage.getItem(LANG_KEY); } catch (e) { return null; } };
  const asked = new URLSearchParams(location.search).get('lang');
  lang = [asked, saved()].find(l => LANGS.includes(l)) || 'eu';

  // Testua hizkuntza batean; falta bada, bestean / Texto en el idioma elegido o, si falta, en el otro
  const tr = v => v == null ? '' : typeof v === 'object' ? String(v[lang] || LANGS.map(l => v[l]).find(Boolean) || '') : String(v);
  const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const letter = i => (i >= 26 ? letter(Math.floor(i / 26) - 1) : '') + String.fromCharCode(65 + i % 26);

  function safeUrl(v) {
    const s = tr(v).trim();
    if (!s) return '';
    try { return /^https?:$/.test(new URL(s, location.href).protocol) ? s : ''; } catch (e) { return ''; }
  }

  // Aplikazioa atariaren hizkuntza berean ireki / Abre la web en el mismo idioma que el portal
  function passLang(conf) {
    if (!conf || !conf.clave) return;
    try {
      let v = lang;
      if (conf.campo) {
        let o = {};
        try { o = JSON.parse(localStorage.getItem(conf.clave)) || {}; } catch (e) { /* hutsa */ }
        o[conf.campo] = lang; v = JSON.stringify(o);
      } else if (conf.formato === 'json') v = JSON.stringify(lang);
      localStorage.setItem(conf.clave, v);
    } catch (e) { /* localStorage ez dago erabilgarri */ }
  }

  function playButton(cell, name) {
    const b = make('button');
    b.type = 'button';
    const label = on => {
      const svg = N.el('svg', { viewBox: '0 0 14 14', 'aria-hidden': 'true' });
      N.el('path', { d: on ? 'M2 2h10v10H2z' : 'M2 1l11 6-11 6z' }, svg);
      b.replaceChildren(svg, document.createTextNode(on ? UI[lang].stop : UI[lang].play));
      b.setAttribute('aria-label', on ? UI[lang].stop : UI[lang].plays(name));
    };
    label(false);
    let on = false;
    b.addEventListener('click', () => {
      if (on) return N.stop();
      if (N.play(cell.music, () => cell.groups, () => { on = false; label(false); })) { on = true; label(true); }
    });
    return b;
  }

  function measure(page, sectionTitle) {
    const root = make('article', 'konpasa');
    const svg = N.el('svg', { class: 'pentagrama', 'aria-hidden': 'true' }, root);
    const cell = { root, svg, music: N.parse(page.musica), groups: [] };
    if (cell.music.bad.length) console.warn(`webs.json, "musica": ${cell.music.bad.join(' ')}`);
    const title = tr(page.titulo), name = title || sectionTitle;
    const box = make('div', 'testua');
    if (title) box.append(make('h3', '', title));
    if (page.descripcion) box.append(make('p', '', tr(page.descripcion)));
    const acts = make('div', 'ekintzak');
    const url = safeUrl(page.url);
    if (url) {
      const a = make('a', '', UI[lang].open);
      a.href = url;
      a.setAttribute('aria-label', UI[lang].opens(name));
      ['click', 'auxclick'].forEach(ev => a.addEventListener(ev, () => passLang(page.idioma)));
      acts.append(a);
    } else acts.append(make('span', 'laster', UI[lang].soon));
    if (cell.music.items.some(i => i.notes)) acts.append(playButton(cell, name));
    box.append(acts);
    root.append(box);
    return cell;
  }

  function render() {
    N.stop();
    const ui = UI[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    const host = $('#partitura');
    host.replaceChildren();
    cells = [];
    if (error) {
      const box = make('div', 'errorea');
      box.setAttribute('role', 'alert');
      box.append(make('p', '', ui.errTitle), make('p', '', location.protocol === 'file:' ? ui.errFile : ui.errRetry));
      if (location.protocol !== 'file:') { const p = make('p'); p.append(make('code', '', error)); box.append(p); }
      host.append(box);
      return;
    }
    if (!data) return;
    const portal = data.portal || {};
    if (portal.titulo) { $('#titulua').textContent = tr(portal.titulo); document.title = tr(portal.titulo); }
    $('#azalpena').textContent = tr(portal.descripcion);
    $('#egilea').textContent = tr(portal.autor);

    data.secciones.forEach((sec, i) => {
      const s = make('section', 'atala');
      if (sec.id) s.id = sec.id;
      s.style.setProperty('--kolorea', COLORS[sec.color] || (/^#[0-9a-f]{6}$/i.test(sec.color || '') ? sec.color : CYCLE[i % CYCLE.length]));
      const head = make('div', 'atala-burua');
      const mark = make('span', 'letra', letter(i));
      mark.setAttribute('aria-hidden', 'true');
      head.append(mark, make('h2', '', tr(sec.titulo)));
      s.append(head);
      if (sec.descripcion) s.append(make('p', 'atala-azalpena', tr(sec.descripcion)));
      const body = make('div');
      s.append(body);
      host.append(s);
      cells.push({ body, last: i === data.secciones.length - 1, list: (sec.paginas || []).map(p => measure(p, tr(sec.titulo))) });
    });
    layout();
  }

  // Zabaleraren arabera, 1–3 konpas lerroko / De 1 a 3 compases por línea según el ancho
  function layout() {
    const width = $('#partitura').clientWidth;
    if (!width) return;
    const max = width >= 900 ? 3 : width >= 580 ? 2 : 1;
    cells.forEach(sec => {
      const n = sec.list.length, rows = Math.ceil(n / max);
      const focus = document.activeElement;
      const lines = [];
      for (let r = 0, i = 0; r < rows; r++) {
        const count = Math.ceil((n - i) / (rows - r));      // lerro orekatuak / líneas equilibradas
        const row = make('div', 'lerroa');
        row.style.gridTemplateColumns = `repeat(${count}, minmax(0, 1fr))`;
        for (let c = 0; c < count; c++, i++) {
          const cell = sec.list[i], w = width / count;
          cell.groups = N.draw(cell.svg, cell.music, w, { clef: c === 0, end: sec.last && i === n - 1 ? 'final' : 'single' });
          N.arc(c === 0 ? 4 : 10, w - 10, 30, 24, cell.svg, 4);
          row.append(cell.root);
        }
        lines.push(row);
      }
      sec.body.replaceChildren(...lines);
      if (focus && sec.body.contains(focus)) focus.focus({ preventScroll: true });
    });
  }

  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.lang;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ezikusi */ }
    render();
  }));

  let lastW = 0;
  new ResizeObserver(() => { const w = $('#partitura').clientWidth; if (w !== lastW) { lastW = w; layout(); } }).observe($('#partitura'));

  render();
  fetch('webs.json', { cache: 'no-cache' })
    .then(r => { if (!r.ok) throw new Error(`webs.json: HTTP ${r.status}`); return r.text(); })
    .then(t => {
      const d = JSON.parse(t);
      if (!d || !Array.isArray(d.secciones)) throw new Error('webs.json: falta la lista "secciones"');
      data = d; render();
      if (location.hash) { const target = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (target) target.scrollIntoView(); }
    })
    .catch(e => { error = e.message; render(); });
})();
