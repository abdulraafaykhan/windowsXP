/* About Me: profile, experience, education and certifications in an Explorer frame. */
(function () {
  const D = XP.data;
  const esc = function (s) { return XP.wm.esc(s); };
  const ROOT = 'C:\\Documents and Settings\\Raafay\\About Me';

  const chips = function (list) { return '<ul class="chips">' + list.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'; };
  const range = function (a, b) { return esc(a) + ' – ' + esc(b); };

  function sidebar(nav, active) {
    const sec = function (id, label, icon) {
      return { label: label, icon: icon, active: active === id, action: function (n) { if (n.current.name !== id) n.go({ name: id }); } };
    };
    return [
      { title: 'About Me', special: true, items: [
        sec('profile', 'Profile', 'user'),
        sec('experience', 'Experience', 'briefcase'),
        sec('education', 'Education & Certifications', 'cap')
      ] },
      { title: 'Find me online', items: [
        { label: 'GitHub', icon: 'github', href: D.links.github },
        { label: 'LinkedIn', icon: 'linkedin', href: D.links.linkedin },
        { label: 'Email me', icon: 'mail', href: 'mailto:' + D.links.email }
      ] },
      { title: 'Other Places', items: [
        { label: 'My Projects', icon: 'projects', action: function () { XP.launch('projects'); } },
        { label: 'My Resume', icon: 'resume', action: function () { XP.launch('resume'); } },
        { label: 'My Skills', icon: 'skills', action: function () { XP.launch('skills'); } },
        { label: 'Contact Me', icon: 'mail', action: function () { XP.launch('contact'); } }
      ] }
    ];
  }

  function profile() {
    const p = D.profile;
    const now = D.experience.find(function (e) { return e.current; });
    const edu = D.education[0];
    const featured = D.projects.filter(function (x) { return x.group === 'featured'; });
    return '<div class="doc about">' +
      '<header class="about-hero">' +
        '<img class="about-avatar" src="' + esc(p.avatar) + '" alt="' + esc(p.initials) + ' monogram" width="96" height="96">' +
        '<div class="about-hero-text">' +
          '<h1>' + esc(p.name) + '</h1>' +
          '<p class="about-role">' + esc(p.role) + ' · ' + esc(p.location) + '</p>' +
          '<p class="about-tagline">' + esc(p.tagline) + '</p>' +
          '<div class="about-actions">' +
            '<button type="button" class="xp-btn" data-launch="projects">' + XP.icon('projects', 16) + 'My Projects</button>' +
            '<button type="button" class="xp-btn" data-launch="resume">' + XP.icon('resume', 16) + 'My Resume</button>' +
            '<button type="button" class="xp-btn" data-launch="contact">' + XP.icon('mail', 16) + 'Contact Me</button>' +
          '</div>' +
        '</div>' +
      '</header>' +
      '<section><h2>About</h2><p>' + esc(p.bio) + '</p><p>' + esc(p.headline) + '</p></section>' +
      '<section><h2>At a glance</h2><div class="facts">' +
        '<div class="fact">' + XP.icon('briefcase', 32) + '<div><small>Currently</small><b>' + esc(now.role) + '</b><span>' + esc(now.company) + ' · since ' + esc(now.start) + '</span></div></div>' +
        '<div class="fact">' + XP.icon('cap', 32) + '<div><small>Education</small><b>' + esc(edu.degree) + '</b><span>' + esc(edu.school) + '</span></div></div>' +
        '<div class="fact">' + XP.icon('projects', 32) + '<div><small>Featured work</small><b>' + featured.map(function (f) { return esc(f.title); }).join(', ') + '</b><span>Agentic AI, RAG and LLM tooling</span></div></div>' +
        '<div class="fact">' + XP.icon('globe', 32) + '<div><small>Based in</small><b>' + esc(p.location) + '</b><span>' + esc(D.links.email) + '</span></div></div>' +
      '</div></section>' +
      '<section><h2>Right now at ' + esc(now.company) + '</h2><ul class="bullets">' + now.points.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></section>' +
      '<section><h2>Core stack</h2>' + chips(['Python', 'LangGraph', 'CrewAI', 'Agentic RAG', 'FastAPI', 'MongoDB', 'React', 'TypeScript', 'Azure AI', 'Docker']) + '</section>' +
      '<p class="more-link"><button type="button" class="linkish" data-go="experience">See full experience ›</button></p>' +
    '</div>';
  }

  function experience() {
    return '<div class="doc"><h1 class="doc-title">' + XP.icon('briefcase', 32) + 'Experience</h1>' +
      '<ol class="timeline">' + D.experience.map(function (e) {
        return '<li class="tl-item">' +
          '<div class="tl-head"><div><h2>' + esc(e.role) + '</h2><p class="tl-org">' +
            (e.link ? '<a href="' + esc(e.link) + '" target="_blank" rel="noopener">' + esc(e.company) + '</a>' : esc(e.company)) +
            (e.location ? ' · ' + esc(e.location) : '') + '</p></div>' +
            '<span class="tl-date' + (e.current ? ' now' : '') + '">' + range(e.start, e.end) + '</span></div>' +
          '<ul class="bullets">' + e.points.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
          (e.tags ? chips(e.tags) : '') +
        '</li>';
      }).join('') + '</ol></div>';
  }

  function education() {
    return '<div class="doc"><h1 class="doc-title">' + XP.icon('cap', 32) + 'Education</h1>' +
      '<ol class="timeline">' + D.education.map(function (e) {
        return '<li class="tl-item">' +
          '<div class="tl-head"><div><h2>' + esc(e.degree) + '</h2><p class="tl-org">' +
            (e.link ? '<a href="' + esc(e.link) + '" target="_blank" rel="noopener">' + esc(e.school) + '</a>' : esc(e.school)) +
            (e.place ? ' · ' + esc(e.place) : '') + '</p></div>' +
            '<span class="tl-date">' + range(e.start, e.end) + '</span></div>' +
          '<ul class="bullets">' + e.points.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
        '</li>';
      }).join('') + '</ol>' +
      '<h1 class="doc-title">' + XP.icon('cert', 32) + 'Certifications</h1>' +
      '<ul class="cert-list">' + D.certifications.map(function (c) {
        return '<li>' + XP.icon('cert', 24) + '<div><b>' + esc(c.name) + '</b><span>' + esc(c.issuer) + '</span></div></li>';
      }).join('') + '</ul></div>';
  }

  const views = {
    profile: { html: profile, label: '', status: 'Profile' },
    experience: { html: experience, label: '\\Experience', status: D.experience.length + ' positions' },
    education: { html: education, label: '\\Education', status: D.education.length + ' programs, ' + D.certifications.length + ' certifications' }
  };

  XP.apps.about = {
    title: 'About Me',
    icon: 'user',
    window: { width: 820, height: 600, minWidth: 360, minHeight: 300 },
    mount: function (body, win, params) {
      const start = params.section && views[params.section] ? params.section : 'profile';
      win.nav = XP.explorer.create(body, win, {
        addressIcon: 'user',
        initial: { name: 'profile' },
        render: function (view) {
          const v = views[view.name];
          return {
            address: ROOT + v.label,
            html: v.html(),
            sidebar: sidebar(win.nav, view.name),
            status: v.status,
            parent: view.name === 'profile' ? null : { name: 'profile' }
          };
        },
        onMain: function (e, nav) {
          const l = e.target.closest('[data-launch]');
          if (l) XP.launch(l.dataset.launch);
          const g = e.target.closest('[data-go]');
          if (g) nav.go({ name: g.dataset.go });
        }
      });
      if (start !== 'profile') win.nav.go({ name: start });
    },
    reopen: function (win, params) {
      if (params && params.section && views[params.section] && win.nav.current.name !== params.section) win.nav.go({ name: params.section });
    }
  };
})();
