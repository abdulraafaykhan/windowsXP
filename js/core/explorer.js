/*
 * Reusable "Windows Explorer" frame: menu bar, Back/Forward/Up toolbar,
 * address bar, blue task pane and a content area with history.
 */
window.XP = window.XP || {};

XP.explorer = (function () {
  const esc = function (s) { return XP.wm.esc(s); };

  function panelHtml(p, i) {
    let inner = '';
    if (p.items) {
      inner = '<ul>' + p.items.map(function (it, j) {
        const ic = XP.icon(it.icon || 'folder', 16);
        if (it.href) return '<li><a href="' + esc(it.href) + '" target="_blank" rel="noopener">' + ic + '<span>' + esc(it.label) + '</span></a></li>';
        return '<li><button type="button" data-panel="' + i + '" data-item="' + j + '"' + (it.disabled ? ' disabled' : '') + (it.active ? ' class="active" aria-current="page"' : '') + '>' + ic + '<span>' + esc(it.label) + '</span></button></li>';
      }).join('') + '</ul>';
    } else if (p.html) inner = p.html;
    return '<section class="ex-panel' + (p.special ? ' special' : '') + '">' +
      '<h3><button type="button" class="ex-panel-head" aria-expanded="true">' + esc(p.title) + '<i aria-hidden="true"></i></button></h3>' +
      '<div class="ex-panel-body">' + inner + '</div></section>';
  }

  function create(body, win, cfg) {
    const history = [];
    let idx = -1;
    let current = null;

    body.classList.add('explorer-window');
    body.innerHTML =
      '<div class="menubar" aria-hidden="true"><span>File</span><span>Edit</span><span>View</span><span>Favorites</span><span>Tools</span><span>Help</span><span class="brand">' + XP.icon('logo', 16) + '</span></div>' +
      '<div class="toolbar" role="toolbar" aria-label="Navigation">' +
        '<button type="button" class="tb-btn" data-nav="back" aria-label="Back">' + XP.icon('back', 26) + '<span>Back</span></button>' +
        '<button type="button" class="tb-btn" data-nav="forward" aria-label="Forward">' + XP.icon('forward', 26) + '</button>' +
        '<button type="button" class="tb-btn" data-nav="up" aria-label="Up one level">' + XP.icon('up', 26) + '</button>' +
        '<span class="tb-sep"></span>' +
        '<span class="tb-extra"></span>' +
      '</div>' +
      '<div class="addressbar"><span>Address</span><div class="field" aria-live="polite"></div><span class="go">' + XP.icon('forward', 16) + 'Go</span></div>' +
      '<div class="explorer">' +
        '<aside class="ex-side xp-scroll" aria-label="Tasks"></aside>' +
        '<div class="ex-main xp-scroll selectable" tabindex="-1"></div>' +
      '</div>' +
      '<div class="statusbar"><span class="st-left"></span><span class="st-right">' + XP.icon('computer', 14) + ' My Computer</span></div>';

    const side = body.querySelector('.ex-side');
    const main = body.querySelector('.ex-main');
    const field = body.querySelector('.addressbar .field');
    const extra = body.querySelector('.tb-extra');
    const btnBack = body.querySelector('[data-nav="back"]');
    const btnFwd = body.querySelector('[data-nav="forward"]');
    const btnUp = body.querySelector('[data-nav="up"]');
    let panels = [];
    let tools = [];

    function render(view, focusMain) {
      current = view;
      const out = cfg.render(view);
      panels = out.sidebar || [];
      tools = out.tools || [];
      side.innerHTML = panels.map(panelHtml).join('');
      main.innerHTML = out.html;
      main.scrollTop = 0;
      field.innerHTML = XP.icon(out.addressIcon || cfg.addressIcon || 'folder', 14) + '<span>' + esc(out.address) + '</span>';
      body.querySelector('.st-left').textContent = out.status || '';
      extra.innerHTML = tools.map(function (t, i) {
        if (t.href) return '<a class="tb-btn" href="' + esc(t.href) + '" target="_blank" rel="noopener">' + XP.icon(t.icon, 26) + '<span>' + esc(t.label) + '</span></a>';
        return '<button type="button" class="tb-btn" data-tool="' + i + '">' + XP.icon(t.icon, 26) + '<span>' + esc(t.label) + '</span></button>';
      }).join('');
      if (out.title) win.setTitle(out.title);
      btnBack.disabled = idx <= 0;
      btnFwd.disabled = idx >= history.length - 1;
      btnUp.disabled = !out.parent;
      current.parent = out.parent || null;
      if (cfg.afterRender) cfg.afterRender(main, view, nav);
      if (focusMain) main.focus({ preventScroll: true });
    }

    const nav = {
      go: function (view) {
        history.splice(idx + 1);
        history.push(view);
        idx = history.length - 1;
        render(view, true);
      },
      replace: function (view) { history[idx] = view; render(view); },
      back: function () { if (idx > 0) { idx--; render(history[idx], true); } },
      forward: function () { if (idx < history.length - 1) { idx++; render(history[idx], true); } },
      up: function () { if (current && current.parent) nav.go(current.parent); },
      refresh: function () { render(current); },
      get current() { return current; },
      main: main
    };

    body.querySelector('.toolbar').addEventListener('click', function (e) {
      const n = e.target.closest('[data-nav]');
      if (n && !n.disabled) nav[n.dataset.nav]();
      const t = e.target.closest('[data-tool]');
      if (t) tools[+t.dataset.tool].action();
    });

    side.addEventListener('click', function (e) {
      const head = e.target.closest('.ex-panel-head');
      if (head) {
        const open = head.getAttribute('aria-expanded') !== 'true';
        head.setAttribute('aria-expanded', String(open));
        head.closest('.ex-panel').classList.toggle('collapsed', !open);
        return;
      }
      const b = e.target.closest('button[data-panel]');
      if (b) {
        const it = panels[+b.dataset.panel].items[+b.dataset.item];
        if (it && it.action) it.action(nav);
      }
    });

    // Mouse back/forward buttons
    body.addEventListener('mouseup', function (e) {
      if (e.button === 3) nav.back();
      if (e.button === 4) nav.forward();
    });
    body.addEventListener('keydown', function (e) {
      if (e.altKey && e.key === 'ArrowLeft') { e.preventDefault(); nav.back(); }
      if (e.altKey && e.key === 'ArrowRight') { e.preventDefault(); nav.forward(); }
      if (e.key === 'Backspace' && !/INPUT|TEXTAREA/.test(e.target.tagName)) { e.preventDefault(); nav.back(); }
    });

    if (cfg.onMain) main.addEventListener('click', function (e) { cfg.onMain(e, nav); });
    if (cfg.onMainDbl) main.addEventListener('dblclick', function (e) { cfg.onMainDbl(e, nav); });
    if (cfg.onMainKey) main.addEventListener('keydown', function (e) { cfg.onMainKey(e, nav); });

    nav.go(cfg.initial);
    return nav;
  }

  return { create: create };
})();
