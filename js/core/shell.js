/*
 * Shell: boot, welcome screen, desktop icons, taskbar, Start menu,
 * context menus, tray, power dialogs and deep links.
 */
window.XP = window.XP || {};

XP.shell = (function () {
  const D = XP.data;
  const esc = function (s) { return XP.wm.esc(s); };
  const $ = function (sel, root) { return (root || document).querySelector(sel); };
  const store = {
    get: function (k, d) { try { const v = localStorage.getItem('rxp.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('rxp.' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };
  XP.store = store;

  let state = 'off';
  let bootTimer = null;

  // ------------------------------------------------------------- launch targets

  // Desktop shortcuts. "app" opens a window; "href" opens a link in a new tab.
  const shortcuts = [
    { id: 'about', label: 'About Me', icon: 'user', app: 'about' },
    { id: 'projects', label: 'My Projects', icon: 'projects', app: 'projects' },
    { id: 'resume', label: 'My Resume', icon: 'resume', app: 'resume' },
    { id: 'contact', label: 'Contact Me', icon: 'mail', app: 'contact' },
    { id: 'skills', label: 'My Skills', icon: 'skills', app: 'skills' },
    { id: 'cmd', label: 'Command Prompt', icon: 'cmd', app: 'cmd' },
    { id: 'minesweeper', label: 'Minesweeper', icon: 'mine', app: 'minesweeper' },
    { id: 'readme', label: 'readme.txt', icon: 'notepad', app: 'notepad' },
    { id: 'github', label: 'GitHub', icon: 'github', href: D.links.github },
    { id: 'linkedin', label: 'LinkedIn', icon: 'linkedin', href: D.links.linkedin },
    { id: 'recycle', label: 'Recycle Bin', icon: 'bin', app: 'recycle', corner: true }
  ];

  function launch(target, params) {
    closeStart();
    if (target.href) { window.open(target.href, '_blank', 'noopener'); return; }
    XP.wm.open(target.app, params);
  }
  XP.launch = function (appOrHref, params) {
    if (/^(https?:|mailto:)/.test(appOrHref)) launch({ href: appOrHref });
    else launch({ app: appOrHref }, params);
  };

  // ------------------------------------------------------------- screens

  function show(id) {
    document.querySelectorAll('.screen').forEach(function (s) { s.classList.toggle('active', s.id === id); });
  }

  function boot(fast) {
    state = 'boot';
    XP.wm.closeAll();
    closeStart();
    closeOverlay();
    show('boot');
    const skip = function () { if (state === 'boot') showLogin(); };
    clearTimeout(bootTimer);
    bootTimer = setTimeout(skip, fast ? 300 : 3200);
    $('#boot').onclick = skip;
  }

  function showLogin() {
    state = 'login';
    clearTimeout(bootTimer);
    const login = $('#login');
    login.classList.remove('welcoming');
    $('.user-tile').classList.remove('busy');
    show('login');
    setTimeout(function () { const t = $('.user-tile'); if (t) t.focus({ preventScroll: true }); }, 50);
  }

  function logIn(opts) {
    if (state === 'desktop' || state === 'logging-in') return;
    state = 'logging-in';
    opts = opts || {};
    const tile = $('.user-tile');
    tile.classList.add('busy');
    XP.sound.startup();
    const delay = opts.instant ? 0 : 650;
    setTimeout(function () {
      if (!opts.instant) $('#login').classList.add('welcoming');
      setTimeout(function () {
        show('desktop');
        state = 'desktop';
        layoutIcons();
        if (opts.open) {
          XP.wm.open(opts.open.app, opts.open.params);
        } else if (!XP.wm.isCompact()) {
          XP.wm.open('about');
        }
        if (!opts.quiet) setTimeout(balloon, 700);
        if (opts.focusIcons) { const first = $('.desk-icon'); if (first) first.focus(); }
      }, opts.instant ? 0 : 900);
    }, delay);
  }

  function logOff() {
    closeOverlay();
    XP.wm.closeAll();
    closeStart();
    hideBalloon();
    showLogin();
  }

  function turnOff(restart) {
    closeOverlay();
    closeStart();
    hideBalloon();
    XP.sound.shutdown();
    XP.wm.closeAll();
    state = 'shutting-down';
    const sd = $('#shutdown');
    sd.innerHTML = '<div>' + (restart ? 'Restarting…' : 'Saving your settings…') + '</div>';
    show('shutdown');
    setTimeout(function () {
      if (restart) { boot(); return; }
      state = 'off';
      sd.innerHTML =
        '<div>It is now safe to turn off<br>your computer.</div>' +
        '<button type="button" class="xp-btn" id="power-on">' + XP.icon('power', 16) + 'Turn back on</button>' +
        '<div class="muted">Thanks for stopping by.</div>';
      $('#power-on').onclick = function () { boot(); };
      $('#power-on').focus();
    }, 1600);
  }

  // ------------------------------------------------------------- desktop icons

  const GRID_X = 90, GRID_Y = 88, PAD = 8;

  function renderIcons() {
    const holder = $('#icons');
    holder.innerHTML = shortcuts.map(function (s) {
      return '<button type="button" class="desk-icon" data-id="' + s.id + '" aria-label="' + esc(s.label) + (s.href ? ' (opens in a new tab)' : '') + '">' +
        XP.icon(s.icon, 40) + '<span>' + esc(s.label) + '</span></button>';
    }).join('');
    holder.querySelectorAll('.desk-icon').forEach(wireIcon);
  }

  function defaultPositions() {
    const h = $('#desktop-area').clientHeight || (window.innerHeight - 30);
    const w = $('#desktop-area').clientWidth || window.innerWidth;
    const perCol = Math.max(1, Math.floor((h - PAD) / GRID_Y));
    const pos = {};
    let i = 0;
    shortcuts.forEach(function (s) {
      if (s.corner) return;
      pos[s.id] = { x: PAD + Math.floor(i / perCol) * GRID_X, y: PAD + (i % perCol) * GRID_Y };
      i++;
    });
    shortcuts.filter(function (s) { return s.corner; }).forEach(function (s) {
      pos[s.id] = { x: Math.max(PAD, w - GRID_X - PAD), y: Math.max(PAD, h - GRID_Y - PAD) };
    });
    return pos;
  }

  function layoutIcons() {
    const defaults = defaultPositions();
    const saved = store.get('icons', {});
    const area = $('#desktop-area');
    const maxX = area.clientWidth - 84, maxY = area.clientHeight - 80;
    document.querySelectorAll('.desk-icon').forEach(function (el) {
      const p = saved[el.dataset.id] || defaults[el.dataset.id];
      el.style.left = Math.max(0, Math.min(p.x, maxX)) + 'px';
      el.style.top = Math.max(0, Math.min(p.y, maxY)) + 'px';
    });
  }

  function arrangeIcons() {
    store.set('icons', {});
    layoutIcons();
  }

  function selectIcon(el, add) {
    if (!add) document.querySelectorAll('.desk-icon.selected').forEach(function (i) { i.classList.remove('selected'); });
    if (el) el.classList.add('selected');
  }

  function openIcon(el) {
    const s = shortcuts.find(function (x) { return x.id === el.dataset.id; });
    if (s) launch(s);
  }

  function wireIcon(el) {
    let start = null, dragging = false, ox = 0, oy = 0;

    el.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      e.stopPropagation();
      closeStart();
      hideMenu();
      XP.wm.blurAll();
      selectIcon(el, e.ctrlKey || e.metaKey);
      start = { x: e.clientX, y: e.clientY, type: e.pointerType };
      ox = el.offsetLeft; oy = el.offsetTop;
      dragging = false;
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', function (e) {
      if (!start) return;
      const dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (!dragging && Math.abs(dx) + Math.abs(dy) > 6) { dragging = true; el.classList.add('dragging'); }
      if (dragging) { el.style.left = ox + dx + 'px'; el.style.top = oy + dy + 'px'; }
    });
    const end = function (e) {
      if (!start) return;
      const wasTap = !dragging && start.type !== 'mouse';
      if (dragging) {
        el.classList.remove('dragging');
        const area = $('#desktop-area');
        const x = Math.max(0, Math.min(Math.round((el.offsetLeft - PAD) / GRID_X) * GRID_X + PAD, area.clientWidth - 84));
        const y = Math.max(0, Math.min(Math.round((el.offsetTop - PAD) / GRID_Y) * GRID_Y + PAD, area.clientHeight - 80));
        el.style.left = x + 'px';
        el.style.top = y + 'px';
        const saved = store.get('icons', {});
        document.querySelectorAll('.desk-icon').forEach(function (i) { saved[i.dataset.id] = { x: i.offsetLeft, y: i.offsetTop }; });
        store.set('icons', saved);
      }
      start = null;
      if (wasTap && e.type === 'pointerup') openIcon(el);
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('dblclick', function () { openIcon(el); });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openIcon(el); }
    });
    el.addEventListener('focus', function () { selectIcon(el); });
    el.addEventListener('contextmenu', function (e) {
      e.preventDefault();
      e.stopPropagation();
      selectIcon(el);
      const s = shortcuts.find(function (x) { return x.id === el.dataset.id; });
      showMenu(e.clientX, e.clientY, [
        { label: s.href ? 'Open link' : 'Open', bold: true, action: function () { openIcon(el); } },
        { sep: true },
        { label: 'Arrange Icons', action: arrangeIcons }
      ]);
    });
  }

  function wireDesktop() {
    const area = $('#desktop-area');
    const box = $('#selection-box');

    area.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.window') || e.target.closest('.desk-icon')) return;
      closeStart();
      hideMenu();
      XP.wm.blurAll();
      selectIcon(null);
      if (e.button !== 0 || e.pointerType !== 'mouse') return;
      const r = area.getBoundingClientRect();
      const sx = e.clientX - r.left, sy = e.clientY - r.top;
      area.setPointerCapture(e.pointerId);
      const icons = Array.from(document.querySelectorAll('.desk-icon'));
      const move = function (ev) {
        const x = ev.clientX - r.left, y = ev.clientY - r.top;
        const L = Math.min(sx, x), T = Math.min(sy, y), W = Math.abs(x - sx), H = Math.abs(y - sy);
        Object.assign(box.style, { display: 'block', left: L + 'px', top: T + 'px', width: W + 'px', height: H + 'px' });
        icons.forEach(function (i) {
          const hit = i.offsetLeft < L + W && i.offsetLeft + i.offsetWidth > L && i.offsetTop < T + H && i.offsetTop + i.offsetHeight > T;
          i.classList.toggle('selected', hit);
        });
      };
      const up = function () {
        box.style.display = 'none';
        area.removeEventListener('pointermove', move);
        area.removeEventListener('pointerup', up);
        area.removeEventListener('pointercancel', up);
      };
      area.addEventListener('pointermove', move);
      area.addEventListener('pointerup', up);
      area.addEventListener('pointercancel', up);
    });

    area.addEventListener('contextmenu', function (e) {
      if (e.target.closest('.window')) return;
      e.preventDefault();
      showMenu(e.clientX, e.clientY, [
        { label: 'Arrange Icons', action: arrangeIcons },
        { label: 'Refresh', action: function () { const i = $('#icons'); i.style.visibility = 'hidden'; setTimeout(function () { i.style.visibility = ''; }, 120); } },
        { sep: true },
        { label: 'Open readme.txt', action: function () { XP.launch('notepad'); } },
        { label: 'CRT effect', checked: document.body.classList.contains('crt'), action: toggleCrt },
        { label: document.fullscreenElement ? 'Exit full screen' : 'Full screen (F11)', disabled: !document.documentElement.requestFullscreen, action: toggleFullscreen },
        { sep: true },
        { label: 'Properties', action: function () { XP.launch('skills'); } }
      ]);
    });

    window.addEventListener('resize', function () { if (state === 'desktop') layoutIcons(); });
  }

  // ------------------------------------------------------------- context menu

  let menuEl = null;
  function showMenu(x, y, items, opts) {
    hideMenu();
    menuEl = document.createElement('div');
    menuEl.className = 'xp-menu';
    menuEl.setAttribute('role', 'menu');
    items.forEach(function (it) {
      if (it.sep) { const s = document.createElement('div'); s.className = 'sep'; s.setAttribute('role', 'separator'); menuEl.appendChild(s); return; }
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', it.checked != null ? 'menuitemcheckbox' : 'menuitem');
      if (it.checked != null) b.setAttribute('aria-checked', it.checked ? 'true' : 'false');
      if (it.disabled) b.setAttribute('aria-disabled', 'true');
      if (it.bold) b.classList.add('bold');
      b.textContent = it.label;
      b.addEventListener('click', function () { if (it.disabled) return; hideMenu(); it.action(); });
      menuEl.appendChild(b);
    });
    document.body.appendChild(menuEl);
    const r = menuEl.getBoundingClientRect();
    menuEl.style.left = Math.min(x, window.innerWidth - r.width - 2) + 'px';
    menuEl.style.top = Math.min(y, window.innerHeight - r.height - 2) + 'px';
    const first = menuEl.querySelector('button:not([aria-disabled])');
    if (first && opts && opts.focus) first.focus();
    menuEl.addEventListener('keydown', function (e) {
      const btns = Array.from(menuEl.querySelectorAll('button'));
      const i = btns.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); (btns[i + 1] || btns[0]).focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); (btns[i - 1] || btns[btns.length - 1]).focus(); }
    });
    return menuEl;
  }
  function hideMenu() { if (menuEl) { menuEl.remove(); menuEl = null; } }
  XP.menu = { show: showMenu, hide: hideMenu };

  document.addEventListener('pointerdown', function (e) {
    if (menuEl && !menuEl.contains(e.target) && !e.target.closest('[data-menu-trigger]')) hideMenu();
  });

  // ------------------------------------------------------------- start menu

  function buildStart() {
    const p = D.profile;
    const item = function (o) {
      const tag = o.href ? 'a' : 'button';
      const attrs = o.href ? ' href="' + o.href + '" target="_blank" rel="noopener"' : ' type="button"';
      return '<' + tag + ' class="sm-item' + (o.strong ? ' strong' : '') + '"' + attrs + ' role="menuitem" data-app="' + (o.app || '') + '">' +
        XP.icon(o.icon, 30) + '<span>' + (o.sub ? '<b>' + esc(o.label) + '</b><small>' + esc(o.sub) + '</small>' : esc(o.label)) + '</span></' + tag + '>';
    };
    const m = $('#start-menu');
    m.innerHTML =
      '<div class="sm-head"><div class="avatar" style="background-image:url(\'' + p.avatar + '\')"></div><div>' + esc(p.name) + '<span class="sm-head-sub">' + esc(p.role) + ' · ' + esc(p.location) + '</span></div></div>' +
      '<div class="sm-body">' +
        '<div class="sm-left" role="menu" aria-label="Programs">' +
          item({ app: 'projects', icon: 'projects', label: 'My Projects', sub: 'Things I have built' }) +
          item({ app: 'resume', icon: 'resume', label: 'My Resume', sub: 'View or print' }) +
          '<div class="sm-sep"></div>' +
          item({ app: 'about', icon: 'user', label: 'About Me' }) +
          item({ app: 'contact', icon: 'mail', label: 'Contact Me' }) +
          item({ app: 'skills', icon: 'skills', label: 'My Skills' }) +
          item({ app: 'cmd', icon: 'cmd', label: 'Command Prompt' }) +
          item({ app: 'minesweeper', icon: 'mine', label: 'Minesweeper' }) +
          '<div class="spacer"></div>' +
          '<button type="button" class="sm-all" aria-expanded="false" aria-controls="all-programs">All Programs <i></i></button>' +
        '</div>' +
        '<div class="sm-right" role="menu" aria-label="Places">' +
          item({ app: 'projects', icon: 'folder', label: 'My Projects', strong: true }) +
          item({ app: 'about', icon: 'briefcase', label: 'My Experience', strong: true }) +
          item({ app: 'about', icon: 'cap', label: 'My Education', strong: true }) +
          '<div class="sm-sep"></div>' +
          item({ href: D.links.github, icon: 'github', label: 'GitHub' }) +
          item({ href: D.links.linkedin, icon: 'linkedin', label: 'LinkedIn' }) +
          item({ href: 'mailto:' + D.links.email, icon: 'mail', label: 'Email me' }) +
          '<div class="sm-sep"></div>' +
          item({ app: 'notepad', icon: 'help', label: 'Help and Support' }) +
          item({ app: 'run', icon: 'run', label: 'Run…' }) +
        '</div>' +
        '<div id="all-programs" role="menu" aria-label="All Programs">' +
          shortcuts.map(function (s) { return item({ app: s.app, href: s.href, icon: s.icon, label: s.label }); }).join('') +
          item({ href: D.links.source, icon: 'globe', label: 'Source of this site' }) +
        '</div>' +
      '</div>' +
      '<div class="sm-foot">' +
        '<button type="button" data-power="logoff">' + XP.icon('logoff', 24) + 'Log Off</button>' +
        '<button type="button" data-power="off">' + XP.icon('power', 24) + 'Turn Off Computer</button>' +
      '</div>';

    // Section shortcuts on the right column open About Me at a section.
    const right = m.querySelectorAll('.sm-right .sm-item[data-app="about"]');
    if (right[0]) right[0].dataset.section = 'experience';
    if (right[1]) right[1].dataset.section = 'education';

    m.addEventListener('click', function (e) {
      const it = e.target.closest('.sm-item');
      if (it) {
        if (it.tagName === 'A') { closeStart(); return; }
        const app = it.dataset.app;
        if (app) launch({ app: app }, it.dataset.section ? { section: it.dataset.section } : undefined);
        return;
      }
      const all = e.target.closest('.sm-all');
      if (all) {
        const ap = $('#all-programs');
        const open = !ap.classList.contains('open');
        ap.classList.toggle('open', open);
        all.setAttribute('aria-expanded', String(open));
        return;
      }
      const pw = e.target.closest('[data-power]');
      if (pw) { closeStart(); pw.dataset.power === 'logoff' ? powerDialog('logoff') : powerDialog('off'); }
    });
    m.querySelector('.sm-all').addEventListener('mouseenter', function () {
      if (window.matchMedia('(hover: hover)').matches) { $('#all-programs').classList.add('open'); this.setAttribute('aria-expanded', 'true'); }
    });
    m.querySelector('.sm-left').addEventListener('mouseover', function (e) {
      if (!e.target.closest('.sm-all')) { $('#all-programs').classList.remove('open'); m.querySelector('.sm-all').setAttribute('aria-expanded', 'false'); }
    });
    m.querySelector('.sm-right').addEventListener('mouseover', function () { $('#all-programs').classList.remove('open'); m.querySelector('.sm-all').setAttribute('aria-expanded', 'false'); });
  }

  function toggleStart() {
    const m = $('#start-menu');
    if (m.classList.contains('open')) closeStart();
    else {
      hideMenu();
      m.classList.add('open');
      $('#start-btn').setAttribute('aria-expanded', 'true');
      const first = m.querySelector('.sm-item');
      if (first) first.focus({ preventScroll: true });
    }
  }
  function closeStart() {
    const m = $('#start-menu');
    if (!m) return;
    m.classList.remove('open');
    const ap = $('#all-programs');
    if (ap) ap.classList.remove('open');
    $('#start-btn').setAttribute('aria-expanded', 'false');
  }

  // ------------------------------------------------------------- power dialogs

  function powerDialog(kind) {
    const ov = $('#overlay');
    const logoff = kind === 'logoff';
    ov.innerHTML =
      '<div class="power-dialog" role="dialog" aria-modal="true" aria-labelledby="pd-title">' +
        '<header><span id="pd-title">' + (logoff ? 'Log Off ' + esc(D.profile.firstName) + ' XP' : 'Turn off computer') + '</span>' + XP.icon('logo', 28) + '</header>' +
        '<div class="opts">' +
          (logoff
            ? '<button type="button" data-do="switch">' + XP.icon('user', 36) + 'Switch User</button>' +
              '<button type="button" data-do="logoff">' + XP.icon('logoff', 36) + 'Log Off</button>'
            : '<button type="button" disabled>' + XP.icon('logoff', 36) + 'Stand By</button>' +
              '<button type="button" data-do="off">' + XP.icon('power', 36) + 'Turn Off</button>' +
              '<button type="button" data-do="restart">' + XP.icon('restart', 36) + 'Restart</button>') +
        '</div>' +
        '<footer><button type="button" class="xp-btn" data-do="cancel">Cancel</button></footer>' +
      '</div>';
    ov.classList.add('open', 'dim');
    ov.onclick = function (e) {
      const b = e.target.closest('[data-do]');
      if (!b && e.target === ov) { closeOverlay(); return; }
      if (!b) return;
      const d = b.dataset.do;
      if (d === 'cancel') closeOverlay();
      if (d === 'switch' || d === 'logoff') logOff();
      if (d === 'off') turnOff(false);
      if (d === 'restart') turnOff(true);
    };
    const def = ov.querySelector('[data-do="off"], [data-do="logoff"]');
    if (def) def.focus();
  }
  function closeOverlay() { const ov = $('#overlay'); ov.classList.remove('open', 'dim'); ov.innerHTML = ''; }

  // ------------------------------------------------------------- tray, clock, balloon

  function tickClock() {
    const c = $('#clock');
    const d = new Date();
    c.textContent = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    c.parentElement.title = d.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }

  let balloonTimer = null;
  function balloon() {
    hideBalloon();
    const b = document.createElement('div');
    b.className = 'balloon';
    b.setAttribute('role', 'status');
    b.innerHTML =
      '<h3>' + XP.icon('info', 16) + 'Welcome to ' + esc(D.profile.firstName) + ' XP</h3>' +
      '<p>' + (XP.wm.isCompact() ? 'Tap' : 'Double-click') + ' an icon to open it. Start with My Projects, or open readme.txt for a quick tour.</p>' +
      '<a data-open="projects">Open My Projects</a>' +
      '<button type="button" class="close" aria-label="Close">×</button>';
    b.addEventListener('click', function (e) {
      if (e.target.closest('[data-open]')) XP.launch('projects');
      hideBalloon();
    });
    $('#desktop').appendChild(b);
    balloonTimer = setTimeout(hideBalloon, 12000);
  }
  function hideBalloon() { clearTimeout(balloonTimer); const b = $('.balloon'); if (b) b.remove(); }

  function toggleCrt() {
    const on = !document.body.classList.contains('crt');
    document.body.classList.toggle('crt', on);
    store.set('crt', on);
  }
  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () {});
  }

  function renderVolume() {
    const b = $('#volume');
    const muted = XP.sound.muted();
    b.innerHTML = XP.icon(muted ? 'mute' : 'volume', 16);
    b.setAttribute('aria-label', muted ? 'Sound is off. Turn sound on' : 'Sound is on. Turn sound off');
    b.title = muted ? 'Sound off' : 'Sound on';
  }

  // ------------------------------------------------------------- deep links

  function parseHash() {
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    if (!h) return null;
    const parts = h.split('/');
    const map = { about: 'about', experience: 'about', education: 'about', projects: 'projects', resume: 'resume', cv: 'resume', contact: 'contact', skills: 'skills', cmd: 'cmd', minesweeper: 'minesweeper', readme: 'notepad' };
    const app = map[parts[0]];
    if (!app) return null;
    const params = {};
    if (app === 'projects' && parts[1]) params.project = parts[1];
    if (parts[0] === 'experience' || parts[0] === 'education') params.section = parts[0];
    return { app: app, params: params };
  }

  // ------------------------------------------------------------- init

  function init() {
    XP.injectIcons();

    // Fill in branded bits
    document.querySelectorAll('[data-brand-logo]').forEach(function (el) { el.innerHTML = XP.icon('logo', 78); });
    $('.user-tile .avatar').style.backgroundImage = "url('" + D.profile.avatar + "')";
    $('#start-btn').insertAdjacentHTML('afterbegin', XP.icon('logo', 22));

    renderIcons();
    buildStart();
    wireDesktop();

    $('.user-tile').addEventListener('click', function () { logIn(); });
    $('#login-power').addEventListener('click', function () { powerDialog('off'); });
    $('#login-fullscreen').addEventListener('click', toggleFullscreen);
    $('#start-btn').addEventListener('click', toggleStart);
    $('#start-btn').addEventListener('pointerdown', function (e) { e.stopPropagation(); });
    $('#start-menu').addEventListener('pointerdown', function (e) { e.stopPropagation(); });
    document.addEventListener('pointerdown', function (e) {
      if (!e.target.closest('#start-menu') && !e.target.closest('#start-btn')) closeStart();
    });

    $('#volume').addEventListener('click', function () { XP.sound.setMuted(!XP.sound.muted()); renderVolume(); });
    renderVolume();
    tickClock();
    setInterval(tickClock, 10000);

    if (store.get('crt', false)) document.body.classList.add('crt');

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        hideMenu();
        if ($('#start-menu').classList.contains('open')) { closeStart(); $('#start-btn').focus(); }
        if ($('#overlay').classList.contains('open')) closeOverlay();
      }
      if ((e.key === 'Meta' || e.key === 'OS') && state === 'desktop') { e.preventDefault(); toggleStart(); }
    });

    // Skip link: go straight to the desktop
    $('#skip-desktop').addEventListener('click', function (e) {
      e.preventDefault();
      if (state === 'desktop') { const f = $('.desk-icon'); if (f) f.focus(); return; }
      logIn({ instant: true, quiet: true, focusIcons: true });
    });

    // Deep links also work when only the hash changes (no reload).
    window.addEventListener('hashchange', function () {
      const d = parseHash();
      if (!d) return;
      if (state === 'desktop') XP.wm.open(d.app, d.params);
      else if (state !== 'logging-in') { clearTimeout(bootTimer); logIn({ instant: true, quiet: true, open: d }); }
    });

    const deep = parseHash();
    if (deep) {
      boot(true);
      setTimeout(function () { logIn({ instant: true, quiet: true, open: deep }); }, 350);
    } else {
      boot();
    }
  }

  return {
    init: init,
    boot: boot,
    logOff: logOff,
    turnOff: turnOff,
    powerDialog: powerDialog,
    arrangeIcons: arrangeIcons,
    toggleCrt: toggleCrt,
    shortcuts: shortcuts
  };
})();
