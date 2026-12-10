/* WhiteBIT docs: region switcher. One site-wide script, ES5, no network, no HTML strings.
 * Global is the state of rest: no script, a killed script, a failed pass and a page without the header control all show Global.
 * Edit only the constants and the region map. */
(function () {
  var KILL_SWITCH = false;
  var DETECTION = true;
  var STORAGE = true;
  var STORAGE_KEY = 'wb-region';
  var DISMISSED = 'dismissed';
  var LINKS_MIN = 1150;
  var REGIONS = [
    { key: 'com', label: 'Global', refs: [], rest: 'https://whitebit.com', ws: 'wss://wss.whitebit.com/ws', zones: [] },
    { key: 'eu', label: 'EU', refs: ['whitebit.eu'], rest: 'https://whitebit.eu', ws: null, zones: ['Africa/Ceuta', 'Asia/Nicosia', 'Atlantic/Azores', 'Atlantic/Canary', 'Atlantic/Madeira', 'Eire', 'Europe/Amsterdam', 'Europe/Athens', 'Europe/Berlin', 'Europe/Bratislava', 'Europe/Brussels', 'Europe/Bucharest', 'Europe/Budapest', 'Europe/Busingen', 'Europe/Copenhagen', 'Europe/Dublin', 'Europe/Helsinki', 'Europe/Lisbon', 'Europe/Ljubljana', 'Europe/Luxembourg', 'Europe/Madrid', 'Europe/Malta', 'Europe/Nicosia', 'Europe/Paris', 'Europe/Prague', 'Europe/Riga', 'Europe/Rome', 'Europe/Sofia', 'Europe/Stockholm', 'Europe/Tallinn', 'Europe/Vienna', 'Europe/Vilnius', 'Europe/Warsaw', 'Europe/Zagreb', 'Poland', 'Portugal'] },
    { key: 'tr', label: 'TR', refs: ['whitebit.tr'], rest: 'https://whitebit.tr', ws: null, zones: ['Europe/Istanbul', 'Asia/Istanbul', 'Turkey'] },
    { key: 'ge', label: 'GE', refs: ['whitebit.ge'], rest: 'https://whitebit.ge', ws: null, zones: ['Asia/Tbilisi'] }
  ];
  if (window.__wbRegionSwitcher) return;
  window.__wbRegionSwitcher = true;

  var G = REGIONS[0], HOST_RE = new RegExp(REGIONS.map(function (r) { return esc(r.rest.split('//')[1]); }).join('|'));
  var CODE_SEL = '[data-component-item="code-block"], [data-component-part="code-block-root"]';
  var NAV_SEL = '[data-layout-item="navbar"], #navbar';
  var LINK_SEL = '[data-layout-item="navbar-links"], li.navbar-link';
  var SEARCH_SEL = '[data-layout-item="search-entry"]';
  var TAB_SEL = '.nav-tabs';
  var DD_SEL = 'select[aria-label="Select base URL"]';
  var WRAP_SEL = 'div.code-group, div.tabs.tab-container, div.code-block';
  var REST_RE = new RegExp('(?:' + REGIONS.map(function (r) { return esc(r.rest); }).join('|') + ')(?![\\w-]|\\.\\w)(?=/api/|(?!/))', 'g');
  var WS_RE = new RegExp(esc(G.ws) + '(?![\\w.-])', 'g');
  var orig = new WeakMap(), wrote = new WeakMap();
  var stats = { passes: 0, rewritten: 0, navigations: 0, injections: 0, dropdownSyncs: 0, signerSyncs: 0 };
  var cur = G, source = 'default', state = 'fallback', cand = null, shown = null, memDismiss = false;
  var warned = false, ddSet = false, sgSet = false, ctlMode = '', clickBusy = false, navT = [], resizeT = 0;

  window.__wbRegion = {
    get current() { return cur.key; },
    get source() { return source; },
    get state() { return state; },
    get suggested() { return shown; },
    stats: stats
  };
  if (KILL_SWITCH) return;

  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&'); }
  function find(k) {
    for (var i = 0; i < REGIONS.length; i++) if (REGIONS[i].key === k) return REGIONS[i];
    return null;
  }
  function sGet() {
    if (!STORAGE) return null;
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function sSet(v) {
    if (!STORAGE) return;
    try { localStorage.setItem(STORAGE_KEY, v); } catch (e) { /* storage blocked: the pick lasts until reload */ }
  }
  function rm(n) { if (n && n.parentNode) n.parentNode.removeChild(n); }
  function mk(tag, attrs, text) {
    var n = document.createElement(tag), k;
    for (k in attrs) n.setAttribute(k, attrs[k]);
    if (text) n.textContent = text;
    return n;
  }
  function vis(list) {
    var out = [], i;
    for (i = 0; i < list.length; i++) if (list[i].offsetParent !== null && list[i].getBoundingClientRect().width > 0) out.push(list[i]);
    return out;
  }

  /* Resolution: saved pick, link parameter, regional referrer, then Global with a suggestion. */
  function resolve() {
    var v = sGet(), r = find(v), q, z, i;
    if (r) { cur = r; source = 'saved'; return; }
    if (!DETECTION) return;
    try { q = new URLSearchParams(location.search).get('region'); r = find(q && q.toLowerCase()); } catch (e) { r = null; }
    if (r) { cur = r; source = 'link'; return; }
    try {
      q = new URL(document.referrer).hostname;
      for (i = 1; i < REGIONS.length; i++) if (REGIONS[i].refs.indexOf(q) !== -1) r = REGIONS[i];
    } catch (e) { r = null; }
    if (r) { cur = r; source = 'referrer'; return; }
    if (v === DISMISSED || memDismiss) return;
    try { z = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { z = null; }
    if (typeof z === 'string') for (i = 1; i < REGIONS.length; i++) if (REGIONS[i].zones.indexOf(z) !== -1) { cand = REGIONS[i].key; break; }
  }
  function reread() {
    var v = sGet(), r = find(v);
    if (r) { cur = r; source = 'saved'; cand = null; } else if (v === DISMISSED) cand = null;
  }
  function pick(k) {
    var r = find(k);
    if (!r) return;
    cur = r; source = 'click'; cand = null; sSet(r.key);
    run(true);
  }
  function dismiss() { memDismiss = true; cand = null; sSet(DISMISSED); run(false); }

  /* Code blocks: rewrite exact API hosts inside code blocks only, from the saved original text. */
  function swap(text, r) {
    var out = r.ws ? text.replace(WS_RE, r.ws) : text;
    return out.replace(REST_RE, r.rest);
  }
  function rewrite(blocks, t) {
    var first = null, i, w, n, v, o, x;
    for (i = 0; i < blocks.length; i++) {
      if (blocks[i].closest('[data-wb-static]')) continue;
      w = document.createTreeWalker(blocks[i], NodeFilter.SHOW_TEXT);
      while ((n = w.nextNode())) {
        v = n.nodeValue; o = orig.get(n);
        if (o === undefined || v !== wrote.get(n)) {
          if (!HOST_RE.test(v)) { orig.delete(n); wrote.delete(n); continue; }
          o = v; orig.set(n, o);
        }
        if (!first && o.indexOf(G.ws) !== -1) first = blocks[i];
        x = swap(o, t);
        if (v !== x) { n.nodeValue = x; stats.rewritten++; }
        wrote.set(n, x);
      }
    }
    return first;
  }
  function notice(t, block) {
    var want = null, all = document.querySelectorAll('.wb-ws-notice'), keep = null, e, i, txt;
    if (block && !t.ws) {
      for (e = block, want = block; e; e = e.parentElement) if (e.matches(WRAP_SEL)) want = e;
    }
    for (i = 0; i < all.length; i++) {
      if (want && !keep && all[i] === want.previousElementSibling) keep = all[i]; else rm(all[i]);
    }
    if (!want || !want.parentNode) return;
    if (!keep) {
      keep = mk('div', { 'class': 'wb-ws-notice', role: 'note' });
      want.parentNode.insertBefore(keep, want);
    }
    txt = 'The WebSocket URL for the ' + t.label + ' region is not published. The WebSocket examples on this page use the Global URL.';
    if (keep.textContent !== txt) keep.textContent = txt;
  }

  /* API surfaces: Mintlify's base-URL dropdown and the signer's host select are set only to an option already listed. */
  function setOpt(s, host, byText) {
    var i, o;
    for (i = 0; i < s.options.length; i++) {
      o = s.options[i];
      if ((byText ? (o.textContent || '').trim() : o.value) === host) break;
      o = null;
    }
    if (!o || s.value === o.value) return false;
    Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(s, o.value);
    s.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  }
  function signer() {
    var ss = document.querySelectorAll('select'), i, j;
    for (i = 0; i < ss.length; i++) {
      if (ss[i].closest('#wb-region-control') || ss[i].matches(DD_SEL)) continue;
      for (j = 0; j < ss[i].options.length; j++) if (ss[i].options[j].value === G.rest) return ss[i];
    }
    return null;
  }
  function blockedHere() {
    var els = document.querySelectorAll('[data-region-unavailable]'), i, j, t;
    for (i = 0; i < els.length; i++) {
      t = (els[i].getAttribute('data-region-unavailable') || '').split(/\s+/);
      for (j = 0; j < t.length; j++) if (find(t[j]) && t[j] === cur.key) return true;
    }
    return false;
  }

  /* Header control and the hint. */
  function mkSelect() {
    var s = mk('select', { 'aria-label': 'WhiteBIT region' }), i;
    if (STORAGE) s.setAttribute('title', 'This browser remembers the choice');
    for (i = 0; i < REGIONS.length; i++) s.appendChild(mk('option', { value: REGIONS[i].key, title: REGIONS[i].rest.split('//')[1] }, REGIONS[i].label));
    s.addEventListener('change', function () { pick(s.value); });
    return s;
  }
  function where() {
    var nav = document.querySelector(NAV_SEL), links, row;
    if (!nav) return null;
    links = vis(nav.querySelectorAll(LINK_SEL));
    if (links.length) {
      row = window.innerWidth < LINKS_MIN && nav.querySelector(TAB_SEL);
      row = row && row.parentNode;
      return row ? { mode: 'tab', at: row, before: null } : { mode: 'wide', at: links[0].parentNode, before: links[0] };
    }
    links = vis(nav.querySelectorAll(SEARCH_SEL));
    if (!links.length) return { mode: 'nav', at: nav, before: null };
    return { mode: 'compact', at: links[links.length - 1].parentNode, before: links[links.length - 1] };
  }
  function inject() {
    var p = where(), li, w;
    if (!p) return;
    li = p.mode === 'wide' && p.before.tagName === 'LI';
    w = mk(li ? 'li' : 'div', { id: 'wb-region-control', 'class': 'wb-region-control' + (li ? ' navbar-link' : '') + (p.mode === 'compact' ? ' wb-compact' : '') + (p.mode === 'tab' ? ' wb-in-tabs' : '') });
    w.appendChild(mk('span', { 'class': 'wb-region-label' }, 'Region'));
    w.appendChild(mkSelect());
    p.at.insertBefore(w, p.before);
    ctlMode = p.mode;
    stats.injections++;
  }
  function setTop(h) {
    var n = document.querySelector(NAV_SEL);
    if (n) h.style.setProperty('--wb-hint-top', (Math.round(n.getBoundingClientRect().bottom) + 4) + 'px');
  }
  function focusSel() {
    var s = document.querySelector('#wb-region-control select');
    if (s) s.focus();
  }
  function hint() {
    var c = document.getElementById('wb-region-control'), hs = document.querySelectorAll('#wb-region-hint'), h = null, r, i, sw, no, d;
    r = cand && state === 'active' && c ? find(cand) : null;
    for (i = 0; i < hs.length; i++) { if (r && !h && hs[i].parentNode === c) h = hs[i]; else rm(hs[i]); }
    if (r && !h) {
      d = r.rest.split('//')[1];
      h = mk('div', { id: 'wb-region-hint', role: 'group', 'aria-label': 'Region suggestion' });
      sw = mk('button', { type: 'button', 'class': 'wb-hint-switch', title: "The browser's time zone suggests " + d + '. Addresses and code samples in these docs will then use ' + r.rest + '.' }, 'Switch to ' + r.label + ' API docs');
      no = mk('button', { type: 'button', 'class': 'wb-hint-dismiss', 'aria-label': 'Dismiss this suggestion', title: 'Not now' }, '\u00d7');
      sw.addEventListener('click', function () { pick(r.key); focusSel(); });
      no.addEventListener('click', function () { dismiss(); focusSel(); });
      h.appendChild(mk('span', { 'class': 'wb-hint-text' }, 'Using ' + d + '?'));
      h.appendChild(sw);
      h.appendChild(no);
      c.insertBefore(h, c.querySelector('select').nextSibling);
      setTop(h);
    }
    shown = h ? cand : null;
  }
  function controls() {
    var sels, i, v = state === 'active' ? cur.key : G.key;
    if (!document.getElementById('wb-region-control')) inject();
    sels = document.querySelectorAll('#wb-region-control select');
    for (i = 0; i < sels.length; i++) if (sels[i].value !== v) sels[i].value = v;
    hint();
  }

  /* The apply pass and its failure routine. */
  function reset() {
    var pres = document.querySelectorAll('pre'), h = document.documentElement, i, w, n, o, s;
    for (i = 0; i < pres.length; i++) {
      if (pres[i].closest('[data-wb-static]')) continue;
      w = document.createTreeWalker(pres[i], NodeFilter.SHOW_TEXT);
      while ((n = w.nextNode())) {
        o = orig.get(n);
        if (o !== undefined && n.nodeValue === wrote.get(n)) { n.nodeValue = o; wrote.set(n, o); }
      }
    }
    h.removeAttribute('data-wb-host');
    h.removeAttribute('data-wb-note');
    notice(G, null);
    rm(document.getElementById('wb-region-hint'));
    s = ddSet && document.querySelector(DD_SEL);
    if (s) setOpt(s, G.rest, true);
    s = sgSet && signer();
    if (s) setOpt(s, G.rest, false);
    ddSet = sgSet = false;
  }
  function fail(why) {
    state = 'fallback';
    try { reset(); controls(); } catch (e) { /* the routine never throws */ }
    if (!warned) {
      warned = true;
      try { console.warn('WhiteBIT region switcher: ' + why); } catch (e) { /* no console */ }
    }
  }
  function pass(sync) {
    var html = document.documentElement, step = 'start', host, blocks, ws = null, dd, sg, reg;
    if (!html) return;
    stats.passes++;
    try {
      step = 'controls';
      if (!document.getElementById('wb-region-control')) inject();
      reg = document.getElementById('wb-region-control') ? cur : G;
      step = 'marks';
      host = blockedHere() ? G : reg;
      step = 'blocks';
      blocks = document.querySelectorAll(CODE_SEL);
      if (!blocks.length && document.querySelector('pre')) return fail('code-block markers missing');
      step = 'surfaces';
      dd = document.querySelector(DD_SEL);
      if (dd) {
        if (sync && setOpt(dd, host.rest, true)) { ddSet = true; stats.dropdownSyncs++; }
      } else ws = rewrite(blocks, host);
      sg = sync && signer();
      if (sg && setOpt(sg, host.rest, false)) { sgSet = true; stats.signerSyncs++; }
      step = 'html';
      html.setAttribute('data-wb-host', host.key);
      html.setAttribute('data-wb-note', reg.key);
      state = 'active';
      step = 'controls';
      controls();
      step = 'notice';
      notice(host, ws);
    } catch (e) { fail('pass failed at ' + step); }
  }
  function run(sync) { pass(sync); }

  /* Triggers: bounded retry passes, no observer on the body. */
  function at(ms, sync) { return setTimeout(function () { run(sync); }, ms); }
  function onNav() {
    for (var i = 0; i < navT.length; i++) clearTimeout(navT[i]);
    stats.navigations++;
    run(true);
    navT = [at(150, true), at(600, true), at(1100, true), at(2500, true), at(5000, true)];
  }
  function onResize() {
    var c = document.getElementById('wb-region-control'), p, h;
    try {
      if (c) { p = where(); if (!p || p.mode !== ctlMode) rm(c); }
      run(false);
      h = document.getElementById('wb-region-hint');
      if (h) setTop(h);
    } catch (e) { fail('resize failed'); }
  }
  window.addEventListener('mintlify:navigate', onNav);
  window.addEventListener('pageshow', function (e) { if (e.persisted) { reread(); onNav(); } });
  window.addEventListener('storage', function (e) { if (e.key === null || e.key === STORAGE_KEY) { reread(); run(true); } });
  window.addEventListener('resize', function () { clearTimeout(resizeT); resizeT = setTimeout(onResize, 200); });
  document.addEventListener('click', function () {
    if (clickBusy) return;
    clickBusy = true;
    at(60, false);
    setTimeout(function () { clickBusy = false; run(false); }, 320);
  }, true);

  try { resolve(); } catch (e) { cur = G; source = 'default'; cand = null; fail('resolution failed'); }
  run(true);
  if (document.readyState !== 'complete') window.addEventListener('load', function () { run(true); });
  at(300, true);
  at(1200, true);
  at(2500, true);
  at(5000, true);
})();
