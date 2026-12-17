/* My Projects: an Explorer folder of project tiles, each opening a detail page. */
(function () {
  const D = XP.data;
  const esc = function (s) { return XP.wm.esc(s); };
  const ROOT = 'C:\\Documents and Settings\\Raafay\\My Projects';

  const byId = function (id) { return D.projects.find(function (p) { return p.id === id; }); };
  const badge = function (p, cls) { return '<span class="proj-badge ' + (cls || '') + '" style="--c:' + esc(p.color) + '" aria-hidden="true">' + esc(p.initials) + '</span>'; };

  function details(p) {
    if (!p) return '<p class="muted">Select a project to see its details. Double-click to open it.</p>';
    return '<p><b>' + esc(p.title) + '</b><br>' + esc(p.subtitle) + '</p><p class="muted">' + p.stack.slice(0, 5).map(esc).join(', ') + (p.stack.length > 5 ? '…' : '') + '</p>';
  }

  function rootView() {
    const html = '<div class="tiles-wrap">' + D.projectGroups.map(function (g) {
      const items = D.projects.filter(function (p) { return p.group === g.id; });
      return '<section class="tile-group"><h2>' + esc(g.title) + '</h2><div class="tiles" role="list">' + items.map(function (p) {
        return '<button type="button" class="ex-tile" role="listitem" data-id="' + p.id + '" aria-label="' + esc(p.title + ', ' + p.subtitle) + '. Press Enter to open.">' +
          badge(p) +
          '<span class="ex-tile-text"><b>' + esc(p.title) + '</b><span>' + esc(p.subtitle) + '</span><small>' + p.stack.slice(0, 3).map(esc).join(' · ') + '</small></span>' +
        '</button>';
      }).join('') + '</div></section>';
    }).join('') + '</div>';

    return {
      title: 'My Projects',
      address: ROOT,
      html: html,
      status: D.projects.length + ' objects',
      tools: [{ icon: 'github', label: 'All repositories', href: D.links.github + '?tab=repositories' }],
      sidebar: [
        { title: 'Project Tasks', special: true, items: [
          { label: 'Browse all repositories', icon: 'github', href: D.links.github + '?tab=repositories' },
          { label: 'Read my resume', icon: 'resume', action: function () { XP.launch('resume'); } }
        ] },
        { title: 'Other Places', items: [
          { label: 'About Me', icon: 'user', action: function () { XP.launch('about'); } },
          { label: 'My Skills', icon: 'skills', action: function () { XP.launch('skills'); } },
          { label: 'Contact Me', icon: 'mail', action: function () { XP.launch('contact'); } }
        ] },
        { title: 'Details', html: '<div class="ex-details" data-details>' + details(null) + '</div>' }
      ]
    };
  }

  function projectView(p) {
    const others = D.projects.filter(function (x) { return x.group === 'featured' && x.id !== p.id; });
    const list = function (arr) { return '<ul class="bullets">' + arr.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'; };
    const html = '<article class="doc proj">' +
      '<header class="proj-head" style="--c:' + esc(p.color) + '">' + badge(p, 'lg') +
        '<div><h1>' + esc(p.title) + '</h1><p>' + esc(p.subtitle) + '</p></div></header>' +
      '<p class="proj-summary">' + esc(p.summary) + '</p>' +
      (p.points ? '<h2>Highlights</h2>' + list(p.points) : '') +
      (p.design ? '<h2>How it is designed</h2><dl class="proj-design">' + p.design.map(function (d) { return '<div><dt>' + esc(d[0]) + '</dt><dd>' + esc(d[1]) + '</dd></div>'; }).join('') + '</dl>' : '') +
      '<h2>Built with</h2><ul class="chips">' + p.stack.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      (p.note ? '<p class="proj-note">' + XP.icon('info', 16) + esc(p.note) + '</p>' : '') +
      '<p class="proj-cta"><a class="xp-btn" href="' + esc(p.repo) + '" target="_blank" rel="noopener">' + XP.icon('github', 16) + 'View source on GitHub</a>' +
      '<button type="button" class="xp-btn" data-back>' + XP.icon('back', 16) + 'All projects</button></p>' +
    '</article>';

    return {
      title: p.title + ' - My Projects',
      address: ROOT + '\\' + p.title,
      addressIcon: 'folder',
      html: html,
      status: p.stack.length + ' technologies',
      parent: { name: 'root' },
      tools: [{ icon: 'github', label: 'View source', href: p.repo }],
      sidebar: [
        { title: 'Project Tasks', special: true, items: [
          { label: 'View source on GitHub', icon: 'github', href: p.repo },
          { label: 'Back to all projects', icon: 'up', action: function (nav) { nav.go({ name: 'root' }); } }
        ] },
        { title: 'Other featured projects', items: others.map(function (o) {
          return { label: o.title, icon: 'folder', action: function (nav) { nav.go({ name: 'project', id: o.id }); } };
        }) },
        { title: 'Other Places', items: [
          { label: 'About Me', icon: 'user', action: function () { XP.launch('about'); } },
          { label: 'My Resume', icon: 'resume', action: function () { XP.launch('resume'); } },
          { label: 'Contact Me', icon: 'mail', action: function () { XP.launch('contact'); } }
        ] }
      ]
    };
  }

  XP.apps.projects = {
    title: 'My Projects',
    icon: 'projects',
    window: { width: 860, height: 600, minWidth: 360, minHeight: 300 },
    mount: function (body, win, params) {
      let lastPointer = 'mouse';
      const select = function (main, tile) {
        main.querySelectorAll('.ex-tile.selected').forEach(function (t) { t.classList.remove('selected'); });
        if (tile) tile.classList.add('selected');
        const det = body.querySelector('[data-details]');
        if (det) det.innerHTML = details(tile ? byId(tile.dataset.id) : null);
      };
      const openTile = function (nav, tile) { nav.go({ name: 'project', id: tile.dataset.id }); };

      body.addEventListener('pointerdown', function (e) { lastPointer = e.pointerType || 'mouse'; }, true);

      win.nav = XP.explorer.create(body, win, {
        addressIcon: 'projects',
        initial: { name: 'root' },
        render: function (view) {
          if (view.name === 'project' && byId(view.id)) return projectView(byId(view.id));
          return rootView();
        },
        onMain: function (e, nav) {
          if (e.target.closest('[data-back]')) { nav.go({ name: 'root' }); return; }
          const tile = e.target.closest('.ex-tile');
          if (!tile) { select(nav.main, null); return; }
          if (lastPointer !== 'mouse') openTile(nav, tile);
          else select(nav.main, tile);
        },
        onMainDbl: function (e, nav) {
          const tile = e.target.closest('.ex-tile');
          if (tile && lastPointer === 'mouse') openTile(nav, tile);
        },
        onMainKey: function (e, nav) {
          const tile = e.target.closest('.ex-tile');
          if (tile && e.key === 'Enter') { e.preventDefault(); openTile(nav, tile); }
        },
        afterRender: function (main) {
          main.querySelectorAll('.ex-tile').forEach(function (t) {
            t.addEventListener('focus', function () { select(main, t); });
          });
        }
      });
      if (params.project && byId(params.project)) win.nav.go({ name: 'project', id: params.project });
    },
    reopen: function (win, params) {
      if (params && params.project && byId(params.project)) win.nav.go({ name: 'project', id: params.project });
    }
  };
})();
