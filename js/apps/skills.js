/* My Skills: a System Properties dialog with General / Skills / Certifications tabs. */
(function () {
  const D = XP.data;
  const esc = function (s) { return XP.wm.esc(s); };

  function general() {
    const p = D.profile;
    const now = D.experience.find(function (e) { return e.current; });
    const edu = D.education[0];
    return '<div class="sys-general">' +
      '<div class="sys-art">' + XP.icon('computer', 96) + '</div>' +
      '<div class="sys-info selectable">' +
        '<p class="sys-k">System:</p><p class="sys-v">' + esc(p.name) + '<br>' + esc(p.role) + '<br>' + esc(p.location) + '</p>' +
        '<p class="sys-k">Currently:</p><p class="sys-v">' + esc(now.role) + '<br>' + esc(now.company) + '<br>' + esc(now.start) + ' – ' + esc(now.end) + '</p>' +
        '<p class="sys-k">Education:</p><p class="sys-v">' + esc(edu.degree) + '<br>' + esc(edu.school) + '</p>' +
        '<p class="sys-k">Focus:</p><p class="sys-v">' + esc(p.tagline) + '</p>' +
      '</div></div>';
  }

  function skills() {
    return D.skills.map(function (g) {
      return '<fieldset class="xp-group"><legend>' + esc(g.group) + '</legend><ul class="chips">' +
        g.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></fieldset>';
    }).join('');
  }

  function certs() {
    return '<fieldset class="xp-group"><legend>Certifications</legend><ul class="cert-list">' +
      D.certifications.map(function (c) { return '<li>' + XP.icon('cert', 24) + '<div><b>' + esc(c.name) + '</b><span>' + esc(c.issuer) + '</span></div></li>'; }).join('') +
      '</ul></fieldset>';
  }

  const tabs = [['general', 'General', general], ['skills', 'Skills', skills], ['certs', 'Certifications', certs]];

  XP.apps.skills = {
    title: 'System Properties',
    icon: 'skills',
    window: { width: 470, height: 520, minWidth: 320, minHeight: 360, resizable: true },
    mount: function (body, win, params) {
      body.classList.add('dialog-body');
      body.innerHTML =
        '<div class="xp-tabs" role="tablist" aria-label="System Properties">' +
          tabs.map(function (t, i) { return '<button type="button" role="tab" id="' + win.id + '-t' + i + '" aria-controls="' + win.id + '-p" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + t[1] + '</button>'; }).join('') +
        '</div>' +
        '<div class="xp-tabpanel xp-scroll" role="tabpanel" id="' + win.id + '-p"></div>' +
        '<div class="dialog-buttons"><button type="button" class="xp-btn" data-act="ok">OK</button><button type="button" class="xp-btn" data-act="cancel">Cancel</button><button type="button" class="xp-btn" disabled>Apply</button></div>';

      const panel = body.querySelector('[role="tabpanel"]');
      const tabBtns = Array.from(body.querySelectorAll('[role="tab"]'));
      function select(i) {
        tabBtns.forEach(function (b, j) { b.setAttribute('aria-selected', String(i === j)); b.tabIndex = i === j ? 0 : -1; });
        panel.setAttribute('aria-labelledby', tabBtns[i].id);
        panel.innerHTML = tabs[i][2]();
      }
      win.selectTab = select;
      body.querySelector('[role="tablist"]').addEventListener('click', function (e) {
        const b = e.target.closest('[role="tab"]');
        if (b) select(tabBtns.indexOf(b));
      });
      body.querySelector('[role="tablist"]').addEventListener('keydown', function (e) {
        const i = tabBtns.indexOf(document.activeElement);
        if (i < 0) return;
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabBtns.length) % tabBtns.length;
          select(n);
          tabBtns[n].focus();
        }
      });
      body.querySelector('.dialog-buttons').addEventListener('click', function (e) {
        const b = e.target.closest('[data-act]');
        if (b) XP.wm.close(win.id);
      });
      select(params.tab === 'skills' ? 1 : 0);
    }
  };
})();
