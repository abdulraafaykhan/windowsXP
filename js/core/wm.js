/*
 * Window manager: open, focus, drag, resize, minimize, maximize, close,
 * plus the taskbar buttons that mirror each window.
 */
window.XP = window.XP || {};

XP.apps = XP.apps || {};

XP.wm = (function () {
  const TASKBAR_H = 30;
  const wins = new Map();
  let z = 100;
  let seq = 0;
  let cascade = 0;

  const $layer = () => document.getElementById('windows');
  const $tasks = () => document.getElementById('tasks');
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function isCompact() {
    return window.innerWidth < 768 || window.innerHeight < 500;
  }

  function area() {
    return { w: window.innerWidth, h: window.innerHeight - TASKBAR_H };
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // ---------------------------------------------------------------- open

  function open(appId, params) {
    const app = XP.apps[appId];
    if (!app) return null;

    // Opening anything dismisses the welcome balloon.
    const tip = document.querySelector('.balloon');
    if (tip) tip.remove();

    if (!app.multi) {
      const existing = find(appId);
      if (existing) {
        if (app.reopen) app.reopen(existing, params);
        restore(existing.id);
        focus(existing.id);
        return existing;
      }
    }

    const def = Object.assign({ width: 640, height: 460, minWidth: 260, minHeight: 160, resizable: true }, app.window || {});
    const id = 'w' + (++seq);
    const el = document.createElement('section');
    el.className = 'window' + (def.resizable ? '' : ' fixed') + (def.className ? ' ' + def.className : '');
    el.id = id;
    el.dataset.app = appId;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-labelledby', id + '-title');
    el.innerHTML =
      '<div class="title-bar">' +
        XP.icon(app.icon, 16, 'title-icon') +
        '<h2 class="title-bar-text" id="' + id + '-title">' + esc(app.title) + '</h2>' +
        '<div class="title-bar-controls">' +
          '<button type="button" data-act="min" aria-label="Minimize"></button>' +
          '<button type="button" data-act="max" aria-label="Maximize"' + (def.resizable ? '' : ' disabled') + '></button>' +
          '<button type="button" data-act="close" aria-label="Close"></button>' +
        '</div>' +
      '</div>' +
      '<div class="window-body"></div>' +
      (def.resizable ? ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'].map(function (d) { return '<div class="rz rz-' + d + '" data-dir="' + d + '"></div>'; }).join('') : '');

    const a = area();
    const w = Math.min(def.width, a.w - 16);
    const h = Math.min(def.height, a.h - 16);
    const step = (cascade++ % 7) * 26;
    let left = def.left != null ? def.left : Math.max(8, Math.round((a.w - w) / 2) - 90 + step);
    let top = def.top != null ? def.top : Math.max(8, Math.round((a.h - h) / 2) - 60 + step);
    if (left + w > a.w) left = Math.max(0, a.w - w - 8);
    if (top + h > a.h) top = Math.max(0, a.h - h - 8);

    Object.assign(el.style, { left: left + 'px', top: top + 'px', width: w + 'px', height: def.autoHeight ? 'auto' : h + 'px' });

    const win = {
      id: id,
      appId: appId,
      el: el,
      body: el.querySelector('.window-body'),
      def: def,
      title: app.title,
      minimized: false,
      maximized: false,
      prev: null,
      cleanup: [],
      setTitle: function (t) {
        win.title = t;
        el.querySelector('.title-bar-text').textContent = t;
        if (win.task) { win.task.querySelector('span').textContent = t; win.task.title = t; }
      }
    };
    wins.set(id, win);
    $layer().appendChild(el);

    // Taskbar button
    const task = document.createElement('button');
    task.type = 'button';
    task.className = 'task-btn';
    task.title = app.title;
    task.innerHTML = XP.icon(app.icon, 16) + '<span>' + esc(app.title) + '</span>';
    task.addEventListener('click', function () {
      if (win.minimized) { restore(id); focus(id); }
      else if (el.classList.contains('inactive') || !isTop(id)) focus(id);
      else minimize(id);
    });
    $tasks().appendChild(task);
    win.task = task;

    wireChrome(win);
    app.mount(win.body, win, params || {});

    if (isCompact() && def.resizable !== false) maximize(id, true);
    else if (isCompact()) centerFixed(win);

    focus(id);
    if (!reducedMotion()) el.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 140, easing: 'ease-out' });
    return win;
  }

  function centerFixed(win) {
    const a = area();
    const r = win.el.getBoundingClientRect();
    win.el.style.left = Math.max(0, Math.round((a.w - r.width) / 2)) + 'px';
    win.el.style.top = Math.max(0, Math.round((a.h - r.height) / 3)) + 'px';
  }

  function find(appId) {
    for (const w of wins.values()) if (w.appId === appId) return w;
    return null;
  }

  function isTop(id) {
    let top = null;
    wins.forEach(function (w) { if (!w.minimized && (!top || +w.el.style.zIndex > +top.el.style.zIndex)) top = w; });
    return top && top.id === id;
  }

  // ---------------------------------------------------------------- focus

  function focus(id) {
    const win = wins.get(id);
    if (!win) return;
    win.el.style.zIndex = ++z;
    wins.forEach(function (w) {
      const on = w.id === id;
      w.el.classList.toggle('inactive', !on);
      w.task.classList.toggle('active', on && !w.minimized);
      w.task.setAttribute('aria-pressed', on && !w.minimized ? 'true' : 'false');
    });
    const app = XP.apps[win.appId];
    if (app && app.onFocus) app.onFocus(win);
  }

  function blurAll() {
    wins.forEach(function (w) {
      w.el.classList.add('inactive');
      w.task.classList.remove('active');
      w.task.setAttribute('aria-pressed', 'false');
    });
  }

  function focusTopmost() {
    let top = null;
    wins.forEach(function (w) { if (!w.minimized && (!top || +w.el.style.zIndex > +top.el.style.zIndex)) top = w; });
    if (top) focus(top.id); else blurAll();
  }

  // ---------------------------------------------------------------- min / max / close

  function animateTo(win, toTask, done) {
    if (reducedMotion()) { done(); return; }
    const r = win.el.getBoundingClientRect();
    const t = win.task.getBoundingClientRect();
    const dx = t.left + t.width / 2 - (r.left + r.width / 2);
    const dy = t.top + t.height / 2 - (r.top + r.height / 2);
    const frames = [{ transform: 'none', opacity: 1 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.15)', opacity: 0 }];
    const anim = win.el.animate(toTask ? frames : frames.reverse(), { duration: 180, easing: 'ease-in' });
    anim.onfinish = done;
  }

  function minimize(id) {
    const win = wins.get(id);
    if (!win || win.minimized) return;
    win.minimized = true;
    animateTo(win, true, function () { win.el.classList.add('hidden'); });
    win.task.classList.remove('active');
    focusTopmost();
  }

  function restore(id) {
    const win = wins.get(id);
    if (!win || !win.minimized) return;
    win.minimized = false;
    win.el.classList.remove('hidden');
    animateTo(win, false, function () {});
  }

  function maximize(id, force) {
    const win = wins.get(id);
    if (!win) return;
    if (win.maximized && !force) {
      if (isCompact()) return;
      win.maximized = false;
      win.el.classList.remove('maximized');
      Object.assign(win.el.style, win.prev);
      win.el.querySelector('[data-act="max"]').setAttribute('aria-label', 'Maximize');
    } else if (!win.maximized) {
      win.prev = { left: win.el.style.left, top: win.el.style.top, width: win.el.style.width, height: win.el.style.height };
      win.maximized = true;
      win.el.classList.add('maximized');
      Object.assign(win.el.style, { left: '0px', top: '0px', width: '100%', height: '100%' });
      win.el.querySelector('[data-act="max"]').setAttribute('aria-label', 'Restore');
    }
    const app = XP.apps[win.appId];
    if (app && app.onResize) app.onResize(win);
  }

  function close(id) {
    const win = wins.get(id);
    if (!win) return;
    const app = XP.apps[win.appId];
    if (app && app.unmount) app.unmount(win);
    win.cleanup.forEach(function (fn) { try { fn(); } catch (e) { /* ignore */ } });
    wins.delete(id);
    win.task.remove();
    const finish = function () { win.el.remove(); focusTopmost(); };
    if (reducedMotion()) finish();
    else win.el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.97)' }], { duration: 110 }).onfinish = finish;
  }

  function closeAll() {
    Array.from(wins.keys()).forEach(function (id) {
      const win = wins.get(id);
      const app = XP.apps[win.appId];
      if (app && app.unmount) app.unmount(win);
      win.cleanup.forEach(function (fn) { try { fn(); } catch (e) { /* ignore */ } });
      win.task.remove();
      win.el.remove();
      wins.delete(id);
    });
    cascade = 0;
  }

  // ---------------------------------------------------------------- drag / resize

  function wireChrome(win) {
    const el = win.el;
    const bar = el.querySelector('.title-bar');

    el.addEventListener('pointerdown', function () { if (!isTop(win.id) || el.classList.contains('inactive')) focus(win.id); }, true);

    el.querySelector('.title-bar-controls').addEventListener('click', function (e) {
      const b = e.target.closest('button');
      if (!b) return;
      e.stopPropagation();
      if (b.dataset.act === 'min') minimize(win.id);
      if (b.dataset.act === 'max') maximize(win.id);
      if (b.dataset.act === 'close') close(win.id);
    });

    bar.addEventListener('dblclick', function (e) {
      if (e.target.closest('.title-bar-controls')) return;
      if (win.def.resizable) maximize(win.id);
    });

    bar.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || e.target.closest('.title-bar-controls') || win.maximized) return;
      e.preventDefault();
      const sx = e.clientX, sy = e.clientY;
      const ox = el.offsetLeft, oy = el.offsetTop;
      bar.setPointerCapture(e.pointerId);
      const move = function (ev) {
        const a = area();
        let x = ox + ev.clientX - sx;
        let y = oy + ev.clientY - sy;
        x = Math.min(Math.max(x, 60 - el.offsetWidth), a.w - 60);
        y = Math.min(Math.max(y, 0), a.h - 30);
        el.style.left = x + 'px';
        el.style.top = y + 'px';
      };
      const up = function () {
        bar.removeEventListener('pointermove', move);
        bar.removeEventListener('pointerup', up);
        bar.removeEventListener('pointercancel', up);
      };
      bar.addEventListener('pointermove', move);
      bar.addEventListener('pointerup', up);
      bar.addEventListener('pointercancel', up);
    });

    el.querySelectorAll('.rz').forEach(function (h) {
      h.addEventListener('pointerdown', function (e) {
        if (e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        const dir = h.dataset.dir;
        const sx = e.clientX, sy = e.clientY;
        const r = { l: el.offsetLeft, t: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight };
        const minW = win.def.minWidth, minH = win.def.minHeight;
        h.setPointerCapture(e.pointerId);
        const move = function (ev) {
          const dx = ev.clientX - sx, dy = ev.clientY - sy;
          let l = r.l, t = r.t, w = r.w, hh = r.h;
          if (dir.indexOf('e') > -1) w = Math.max(minW, r.w + dx);
          if (dir.indexOf('s') > -1) hh = Math.max(minH, r.h + dy);
          if (dir.indexOf('w') > -1) { w = Math.max(minW, r.w - dx); l = r.l + r.w - w; }
          if (dir.indexOf('n') > -1) { hh = Math.max(minH, r.h - dy); t = Math.max(0, r.t + r.h - hh); if (t === 0) hh = r.t + r.h; }
          Object.assign(el.style, { left: l + 'px', top: t + 'px', width: w + 'px', height: hh + 'px' });
          const app = XP.apps[win.appId];
          if (app && app.onResize) app.onResize(win);
        };
        const up = function () {
          h.removeEventListener('pointermove', move);
          h.removeEventListener('pointerup', up);
          h.removeEventListener('pointercancel', up);
        };
        h.addEventListener('pointermove', move);
        h.addEventListener('pointerup', up);
        h.addEventListener('pointercancel', up);
      });
    });
  }

  // Keep windows reachable after a viewport change.
  window.addEventListener('resize', function () {
    const a = area();
    wins.forEach(function (w) {
      if (isCompact() && w.def.resizable && !w.maximized) maximize(w.id, true);
      if (w.maximized) return;
      const el = w.el;
      if (el.offsetLeft > a.w - 60) el.style.left = Math.max(0, a.w - el.offsetWidth) + 'px';
      if (el.offsetTop > a.h - 30) el.style.top = Math.max(0, a.h - el.offsetHeight) + 'px';
    });
  });

  return {
    open: open,
    close: close,
    closeAll: closeAll,
    focus: focus,
    blurAll: blurAll,
    minimize: minimize,
    restore: restore,
    maximize: maximize,
    find: find,
    esc: esc,
    isCompact: isCompact,
    list: function () { return Array.from(wins.values()); }
  };
})();
