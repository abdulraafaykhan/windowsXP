/* My Resume: a document viewer rendering the resume as a printable page. */
(function () {
  const D = XP.data;
  const esc = function (s) { return XP.wm.esc(s); };
  const PAGE_W = 816; // US Letter at 96dpi

  function page() {
    const p = D.profile, L = D.links;
    const strip = function (u) { return u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''); };
    const sec = function (t) { return '<h2>' + esc(t) + '</h2>'; };
    const exp = D.experience.map(function (e) {
      const pts = e.resumePoints || e.points;
      const org = '<span>' + (e.company === 'Freelance' ? '<b>Freelance ' + esc(e.role) + '</b>' : '<b>' + esc(e.company) + '</b> | <i>' + esc(e.role) + '</i>' + (e.location ? ', ' + esc(e.location) : '')) + '</span>';
      return '<div class="rs-entry"><div class="rs-row">' + org + '<b>' + esc(e.start) + ' – ' + esc(e.end) + '</b></div>' +
        '<ul>' + pts.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
    }).join('');
    const edu = D.education.filter(function (e) { return e.degree.indexOf('Diploma') !== 0; }).map(function (e) {
      return '<div class="rs-row"><span><b>' + esc(e.degree) + '</b> | <i>' + esc(e.school) + ', ' + esc(e.place) + '</i></span><b>' + esc(e.start) + ' – ' + esc(e.end) + '</b></div>';
    }).join('');
    const proj = D.projects.filter(function (x) { return x.onResume; }).map(function (x) {
      return '<div class="rs-entry"><div class="rs-row"><b>' + esc(x.title) + ' – ' + esc(x.subtitle) + '</b><a href="' + esc(x.repo) + '" target="_blank" rel="noopener">GitHub</a></div>' +
        '<div class="rs-stack">' + x.stack.map(esc).join(', ') + '</div>' +
        '<ul>' + x.points.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
    }).join('');
    const skills = D.skills.map(function (s) { return '<div><b>' + esc(s.group) + ':</b> ' + s.items.map(esc).join(', ') + '</div>'; }).join('');
    const certs = D.certifications.map(function (c) { return '<li>' + esc(c.name) + ' – ' + esc(c.issuer) + '</li>'; }).join('');

    return '<div class="resume-page selectable" role="document" aria-label="Resume of ' + esc(p.name) + '">' +
      '<header><h1>' + esc(p.name) + '</h1>' +
        '<p class="rs-contact">' + esc(p.location) + ' | <a href="mailto:' + esc(L.email) + '">' + esc(L.email) + '</a> | ' +
          '<a href="' + esc(L.linkedin) + '" target="_blank" rel="noopener">' + esc(strip(L.linkedin)) + '</a> | ' +
          '<a href="' + esc(L.github) + '" target="_blank" rel="noopener">' + esc(strip(L.github)) + '</a></p>' +
        '<p class="rs-tag">' + esc(p.tagline) + '</p></header>' +
      sec('Education') + edu +
      sec('Experience') + exp +
      sec('Projects') + proj +
      sec('Technical Skills') + '<div class="rs-skills">' + skills + '</div>' +
      sec('Certifications') + '<ul>' + certs + '</ul>' +
    '</div>';
  }

  XP.apps.resume = {
    title: 'My Resume - Resume Viewer',
    icon: 'resume',
    window: { width: 900, height: 680, minWidth: 340, minHeight: 300 },
    mount: function (body, win) {
      body.classList.add('resume-viewer');
      body.innerHTML =
        '<div class="menubar" aria-hidden="true"><span>File</span><span>Edit</span><span>View</span><span>Document</span><span>Help</span></div>' +
        '<div class="toolbar" role="toolbar" aria-label="Resume tools">' +
          '<button type="button" class="tb-btn" data-act="print">' + XP.icon('print', 26) + '<span>Print / Save as PDF</span></button>' +
          '<span class="tb-sep"></span>' +
          '<button type="button" class="tb-btn" data-act="out" aria-label="Zoom out">' + XP.icon('zoomout', 26) + '</button>' +
          '<label class="sr-only" for="' + win.id + '-zoom">Zoom</label>' +
          '<select class="zoom-select" id="' + win.id + '-zoom"><option value="fit">Fit width</option><option value="0.5">50%</option><option value="0.75">75%</option><option value="1">100%</option><option value="1.25">125%</option><option value="1.5">150%</option></select>' +
          '<button type="button" class="tb-btn" data-act="in" aria-label="Zoom in">' + XP.icon('zoomin', 26) + '</button>' +
          '<span class="tb-sep"></span>' +
          '<button type="button" class="tb-btn" data-act="contact">' + XP.icon('mail', 26) + '<span>Email me</span></button>' +
        '</div>' +
        '<div class="resume-stage xp-scroll"><div class="resume-sizer">' + page() + '</div></div>' +
        '<div class="statusbar"><span>1 page</span><span class="zoom-label">100%</span></div>';

      const stage = body.querySelector('.resume-stage');
      const sizer = body.querySelector('.resume-sizer');
      const pg = body.querySelector('.resume-page');
      const sel = body.querySelector('.zoom-select');
      const label = body.querySelector('.zoom-label');
      let mode = 'fit';
      let zoom = 1;

      function apply() {
        if (mode === 'fit') zoom = Math.max(0.3, Math.min(1.5, (stage.clientWidth - 40) / PAGE_W));
        pg.style.transform = 'scale(' + zoom + ')';
        sizer.style.width = PAGE_W * zoom + 'px';
        sizer.style.height = pg.offsetHeight * zoom + 'px';
        label.textContent = Math.round(zoom * 100) + '%';
        sel.value = mode === 'fit' ? 'fit' : (sel.querySelector('option[value="' + zoom + '"]') ? String(zoom) : sel.value);
      }
      win.applyZoom = apply;

      const steps = [0.5, 0.75, 1, 1.25, 1.5];
      body.querySelector('.toolbar').addEventListener('click', function (e) {
        const b = e.target.closest('[data-act]');
        if (!b) return;
        const a = b.dataset.act;
        if (a === 'print') {
          const root = document.getElementById('print-root');
          root.innerHTML = page();
          document.body.classList.add('printing');
          const done = function () { document.body.classList.remove('printing'); root.innerHTML = ''; window.removeEventListener('afterprint', done); };
          window.addEventListener('afterprint', done);
          window.print();
          setTimeout(function () { if (!window.matchMedia('print').matches) done(); }, 1000);
        }
        if (a === 'in' || a === 'out') {
          const next = a === 'in'
            ? steps.find(function (s) { return s > zoom + 0.001; })
            : steps.slice().reverse().find(function (s) { return s < zoom - 0.001; });
          if (next) { mode = 'manual'; zoom = next; apply(); }
        }
        if (a === 'contact') XP.launch('contact');
      });
      sel.addEventListener('change', function () {
        if (sel.value === 'fit') mode = 'fit';
        else { mode = 'manual'; zoom = +sel.value; }
        apply();
      });

      requestAnimationFrame(apply);
      if (window.ResizeObserver) {
        const ro = new ResizeObserver(function () { if (mode === 'fit') apply(); });
        ro.observe(stage);
        win.cleanup.push(function () { ro.disconnect(); });
      }
    },
    onResize: function (win) { if (win.applyZoom) win.applyZoom(); }
  };
})();
