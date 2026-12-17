/* Minesweeper: classic rules, first click is always safe, right-click or long-press to flag. */
(function () {
  const LEVELS = {
    beginner: { w: 9, h: 9, m: 10, label: 'Beginner' },
    intermediate: { w: 16, h: 16, m: 40, label: 'Intermediate' },
    expert: { w: 30, h: 16, m: 99, label: 'Expert' }
  };

  XP.apps.minesweeper = {
    title: 'Minesweeper',
    icon: 'mine',
    window: { width: 200, height: 300, resizable: false, autoHeight: true, className: 'mines-window' },
    mount: function (body, win) {
      body.classList.add('mines');
      let level = XP.store.get('mines.level', 'beginner');
      if (!LEVELS[level]) level = 'beginner';
      let cfg, cells, started, over, flags, revealed, timer, seconds;

      body.innerHTML =
        '<div class="menubar"><button type="button" data-menu-trigger data-m="game" aria-haspopup="true">Game</button><span aria-hidden="true">Help</span></div>' +
        '<div class="ms-frame">' +
          '<div class="ms-head">' +
            '<span class="ms-lcd" data-mines aria-label="Mines left">010</span>' +
            '<button type="button" class="ms-face" aria-label="New game">🙂</button>' +
            '<span class="ms-lcd" data-time aria-label="Seconds">000</span>' +
          '</div>' +
          '<div class="ms-grid" role="grid" aria-label="Minefield"></div>' +
        '</div>' +
        '<p class="sr-only" aria-live="polite" data-live></p>';

      const grid = body.querySelector('.ms-grid');
      const face = body.querySelector('.ms-face');
      const lcdM = body.querySelector('[data-mines]');
      const lcdT = body.querySelector('[data-time]');
      const live = body.querySelector('[data-live]');
      const lcd = function (n) { n = Math.max(-99, Math.min(999, n)); return (n < 0 ? '-' + String(-n).padStart(2, '0') : String(n).padStart(3, '0')); };

      function stopTimer() { clearInterval(timer); timer = null; }
      win.cleanup.push(stopTimer);

      function newGame() {
        stopTimer();
        cfg = LEVELS[level];
        started = false; over = false; flags = 0; revealed = 0; seconds = 0;
        cells = [];
        for (let i = 0; i < cfg.w * cfg.h; i++) cells.push({ mine: false, n: 0, open: false, flag: false });
        grid.style.gridTemplateColumns = 'repeat(' + cfg.w + ', 16px)';
        let html = '';
        for (let y = 0; y < cfg.h; y++) {
          html += '<div role="row" class="ms-row">';
          for (let x = 0; x < cfg.w; x++) html += '<button type="button" role="gridcell" class="ms-cell" data-i="' + (y * cfg.w + x) + '" aria-label="Row ' + (y + 1) + ', column ' + (x + 1) + ', hidden"></button>';
          html += '</div>';
        }
        grid.innerHTML = html;
        face.textContent = '🙂';
        lcdM.textContent = lcd(cfg.m);
        lcdT.textContent = lcd(0);
        live.textContent = '';
      }

      function neighbors(i) {
        const x = i % cfg.w, y = Math.floor(i / cfg.w), out = [];
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          const nx = x + dx, ny = y + dy;
          if (nx >= 0 && ny >= 0 && nx < cfg.w && ny < cfg.h) out.push(ny * cfg.w + nx);
        }
        return out;
      }

      function plant(safe) {
        const banned = new Set(neighbors(safe).concat([safe]));
        let placed = 0;
        while (placed < cfg.m) {
          const r = Math.floor(Math.random() * cells.length);
          if (cells[r].mine || banned.has(r)) continue;
          cells[r].mine = true; placed++;
        }
        cells.forEach(function (c, i) { c.n = neighbors(i).filter(function (j) { return cells[j].mine; }).length; });
      }

      function el(i) { return grid.querySelector('[data-i="' + i + '"]'); }

      function paint(i) {
        const c = cells[i], b = el(i);
        b.classList.toggle('open', c.open);
        b.classList.toggle('flag', c.flag && !c.open);
        if (c.open) {
          if (c.mine) { b.textContent = '💣'; b.setAttribute('aria-label', 'Mine'); }
          else { b.textContent = c.n || ''; b.dataset.n = c.n; b.setAttribute('aria-label', c.n ? c.n + ' adjacent mines' : 'Empty'); }
        } else {
          b.textContent = c.flag ? '🚩' : '';
          b.setAttribute('aria-label', b.getAttribute('aria-label').replace(/, (hidden|flagged)$/, '') + (c.flag ? ', flagged' : ', hidden'));
        }
      }

      function reveal(i) {
        const stack = [i];
        while (stack.length) {
          const k = stack.pop();
          const c = cells[k];
          if (c.open || c.flag) continue;
          c.open = true; revealed++;
          paint(k);
          if (!c.mine && c.n === 0) neighbors(k).forEach(function (j) { if (!cells[j].open) stack.push(j); });
        }
      }

      function lose(i) {
        over = true; stopTimer();
        cells.forEach(function (c, k) {
          if (c.mine && !c.flag) { c.open = true; paint(k); }
          if (!c.mine && c.flag) { el(k).textContent = '❌'; }
        });
        el(i).classList.add('boom');
        face.textContent = '😵';
        live.textContent = 'Boom. Game over. Press the face to try again.';
      }

      function checkWin() {
        if (revealed === cells.length - cfg.m) {
          over = true; stopTimer();
          cells.forEach(function (c, k) { if (c.mine && !c.flag) { c.flag = true; paint(k); } });
          lcdM.textContent = lcd(0);
          face.textContent = '😎';
          live.textContent = 'You win in ' + seconds + ' seconds.';
          XP.sound.ding();
        }
      }

      function open(i) {
        if (over) return;
        const c = cells[i];
        if (c.flag) return;
        if (!started) {
          started = true;
          plant(i);
          timer = setInterval(function () { seconds++; lcdT.textContent = lcd(seconds); }, 1000);
        }
        if (c.open) { chord(i); return; }
        if (c.mine) { c.open = true; paint(i); lose(i); return; }
        reveal(i);
        checkWin();
      }

      // Click a satisfied number to open its neighbours.
      function chord(i) {
        const c = cells[i];
        if (!c.open || !c.n) return;
        const ns = neighbors(i);
        const f = ns.filter(function (j) { return cells[j].flag; }).length;
        if (f !== c.n) return;
        for (const j of ns) {
          const d = cells[j];
          if (d.open || d.flag) continue;
          if (d.mine) { d.open = true; paint(j); lose(j); return; }
          reveal(j);
        }
        checkWin();
      }

      function flag(i) {
        if (over) return;
        const c = cells[i];
        if (c.open) return;
        c.flag = !c.flag;
        flags += c.flag ? 1 : -1;
        lcdM.textContent = lcd(cfg.m - flags);
        paint(i);
      }

      let press = null;
      grid.addEventListener('pointerdown', function (e) {
        const b = e.target.closest('.ms-cell');
        if (!b || over) return;
        if (e.button === 0) face.textContent = '😮';
        if (e.pointerType !== 'mouse') {
          press = { i: +b.dataset.i, t: setTimeout(function () { flag(+b.dataset.i); press.done = true; if (navigator.vibrate) navigator.vibrate(15); }, 420), done: false };
        }
      });
      const release = function () { if (!over) face.textContent = '🙂'; };
      grid.addEventListener('pointerup', release);
      grid.addEventListener('pointerleave', release);
      grid.addEventListener('pointercancel', function () { if (press) clearTimeout(press.t); press = null; release(); });
      grid.addEventListener('click', function (e) {
        const b = e.target.closest('.ms-cell');
        if (!b) return;
        if (press) { clearTimeout(press.t); const done = press.done; press = null; if (done) return; }
        open(+b.dataset.i);
      });
      grid.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        const b = e.target.closest('.ms-cell');
        if (b && !press) flag(+b.dataset.i);
      });
      grid.addEventListener('keydown', function (e) {
        const b = e.target.closest('.ms-cell');
        if (!b) return;
        const i = +b.dataset.i;
        const x = i % cfg.w, y = Math.floor(i / cfg.w);
        let n = null;
        if (e.key === 'ArrowRight' && x < cfg.w - 1) n = i + 1;
        if (e.key === 'ArrowLeft' && x > 0) n = i - 1;
        if (e.key === 'ArrowDown' && y < cfg.h - 1) n = i + cfg.w;
        if (e.key === 'ArrowUp' && y > 0) n = i - cfg.w;
        if (n != null) { e.preventDefault(); el(n).focus(); }
        if (e.key === 'f' || e.key === 'F') { e.preventDefault(); flag(i); }
      });
      face.addEventListener('click', newGame);

      const gm = body.querySelector('[data-m="game"]');
      gm.addEventListener('click', function () {
        const r = gm.getBoundingClientRect();
        XP.menu.show(r.left, r.bottom, [
          { label: 'New Game (F2)', action: newGame },
          { sep: true },
          { label: 'Beginner', checked: level === 'beginner', action: function () { setLevel('beginner'); } },
          { label: 'Intermediate', checked: level === 'intermediate', action: function () { setLevel('intermediate'); } },
          { label: 'Expert', checked: level === 'expert', action: function () { setLevel('expert'); } },
          { sep: true },
          { label: 'Exit', action: function () { XP.wm.close(win.id); } }
        ], { focus: true });
      });
      body.addEventListener('keydown', function (e) { if (e.key === 'F2') { e.preventDefault(); newGame(); } });

      function setLevel(l) {
        level = l;
        XP.store.set('mines.level', l);
        newGame();
        fit();
      }

      function fit() {
        win.el.style.width = 'auto';
        win.el.style.height = 'auto';
        // Keep the window on screen after growing.
        requestAnimationFrame(function () {
          const r = win.el.getBoundingClientRect();
          if (r.right > window.innerWidth) win.el.style.left = Math.max(0, window.innerWidth - r.width - 4) + 'px';
          if (r.bottom > window.innerHeight - 30) win.el.style.top = Math.max(0, window.innerHeight - 30 - r.height - 4) + 'px';
        });
      }

      newGame();
      fit();
    }
  };
})();
