/* Command Prompt: a small shell over the portfolio data. Type `help`. */
(function () {
  const D = XP.data;

  const projectIds = D.projects.map(function (p) { return p.id; });

  function wrap(text, width) {
    const out = [];
    text.split('\n').forEach(function (para) {
      let line = '';
      para.split(' ').forEach(function (w) {
        if ((line + ' ' + w).trim().length > width) { out.push(line); line = w; }
        else line = (line + ' ' + w).trim();
      });
      out.push(line);
    });
    return out.join('\n');
  }

  function pad(s, n) { s = String(s); while (s.length < n) s += ' '; return s; }

  const commands = {
    help: { desc: 'List commands', run: function () {
      return Object.keys(commands).filter(function (k) { return !commands[k].hidden; }).map(function (k) { return '  ' + pad(k, 13) + commands[k].desc; }).join('\n') +
        '\n\nTip: use Up/Down for history, Tab to complete.';
    } },
    whoami: { desc: 'Who is this?', run: function () {
      return D.profile.name + '\n' + D.profile.role + ', ' + D.profile.location + '\n\n' + wrap(D.profile.tagline, 72);
    } },
    about: { desc: 'Short bio', run: function () { return wrap(D.profile.bio, 72); } },
    experience: { desc: 'Work history', run: function () {
      return D.experience.map(function (e) {
        return e.start + ' - ' + e.end + '\n  ' + e.role + ' @ ' + e.company + '\n' +
          e.points.map(function (p) { return wrap('  - ' + p, 72).replace(/\n/g, '\n    '); }).join('\n');
      }).join('\n\n');
    } },
    education: { desc: 'Degrees and certifications', run: function () {
      return D.education.map(function (e) { return e.start + ' - ' + e.end + '\n  ' + e.degree + '\n  ' + e.school; }).join('\n\n') +
        '\n\nCertifications\n' + D.certifications.map(function (c) { return '  - ' + c.name + ' (' + c.issuer + ')'; }).join('\n');
    } },
    skills: { desc: 'Technical skills', run: function () {
      return D.skills.map(function (s) { return s.group + '\n' + wrap('  ' + s.items.join(', '), 72).replace(/\n/g, '\n  '); }).join('\n\n');
    } },
    projects: { desc: 'List projects', run: function () {
      return ' Directory of C:\\Users\\Raafay\\Projects\n\n' +
        D.projects.map(function (p) { return '  <DIR>   ' + pad(p.id, 16) + p.title; }).join('\n') +
        '\n\n  ' + D.projects.length + ' Dir(s)\n\nType "open <name>" to open one, e.g. open mulescope';
    } },
    open: { desc: 'open <project|app>', run: function (args) {
      const a = (args[0] || '').toLowerCase();
      if (!a) return 'Usage: open <project|app>\nProjects: ' + projectIds.join(', ') + '\nApps: about, projects, resume, contact, skills, notepad, minesweeper';
      if (projectIds.indexOf(a) > -1) { XP.launch('projects', { project: a }); return 'Opening ' + a + '…'; }
      const apps = { about: 'about', projects: 'projects', resume: 'resume', cv: 'resume', contact: 'contact', skills: 'skills', notepad: 'notepad', readme: 'notepad', minesweeper: 'minesweeper', winmine: 'minesweeper' };
      if (apps[a]) { XP.launch(apps[a]); return 'Starting ' + a + '…'; }
      return "The system cannot find the file specified: '" + a + "'";
    } },
    resume: { desc: 'Open my resume', run: function () { XP.launch('resume'); return 'Starting resume…'; } },
    contact: { desc: 'How to reach me', run: function () {
      return 'Email     ' + D.links.email + '\nLinkedIn  ' + D.links.linkedin + '\nGitHub    ' + D.links.github + '\n\nType "mail" to open a new message.';
    } },
    mail: { desc: 'Write me an email', run: function () { XP.launch('contact'); return 'Starting New Message…'; } },
    github: { desc: 'Open my GitHub', run: function () { window.open(D.links.github, '_blank', 'noopener'); return 'Opening ' + D.links.github; } },
    linkedin: { desc: 'Open my LinkedIn', run: function () { window.open(D.links.linkedin, '_blank', 'noopener'); return 'Opening ' + D.links.linkedin; } },
    date: { desc: 'Show the date', run: function () { return 'The current date is: ' + new Date().toDateString(); } },
    time: { desc: 'Show the time', hidden: true, run: function () { return 'The current time is: ' + new Date().toLocaleTimeString(); } },
    ver: { desc: 'Show version', run: function () { return D.profile.firstName + ' XP [Version 2026.12]'; } },
    echo: { desc: 'Print text', hidden: true, run: function (args) { return args.join(' '); } },
    dir: { desc: 'List files', run: function () {
      return ' Directory of C:\\Users\\Raafay\n\n  <DIR>          Projects\n  <DIR>          Experience\n  <DIR>          Education\n                 resume.doc\n                 readme.txt\n\nType "projects", "experience" or "education" to look inside.';
    } },
    cls: { desc: 'Clear the screen', run: function (args, ctx) { ctx.clear(); return null; } },
    exit: { desc: 'Close this window', run: function (args, ctx) { ctx.exit(); return null; } }
  };
  commands.clear = { desc: 'Clear the screen', hidden: true, run: commands.cls.run };
  commands.cd = { desc: '', hidden: true, run: function () { return 'Access is denied. Try "dir" instead.'; } };
  commands.sudo = { desc: '', hidden: true, run: function () { return 'Nice try. This is XP, everyone is Administrator.'; } };

  XP.apps.cmd = {
    title: 'Command Prompt',
    icon: 'cmd',
    window: { width: 680, height: 420, minWidth: 300, minHeight: 200, className: 'cmd-window' },
    mount: function (body, win) {
      body.classList.add('cmd');
      body.innerHTML = '<div class="cmd-screen xp-scroll selectable" tabindex="0" aria-label="Command Prompt output"><pre class="cmd-out" aria-live="polite"></pre>' +
        '<div class="cmd-line"><span class="cmd-prompt">C:\\Users\\Raafay&gt;</span><label class="sr-only" for="' + win.id + '-in">Command</label>' +
        '<input class="cmd-in" id="' + win.id + '-in" autocomplete="off" autocapitalize="off" spellcheck="false"></div></div>';
      const screen = body.querySelector('.cmd-screen');
      const out = body.querySelector('.cmd-out');
      const input = body.querySelector('.cmd-in');
      const hist = [];
      let hi = 0;

      function print(t) { out.textContent += t + '\n'; screen.scrollTop = screen.scrollHeight; }
      const ctx = { clear: function () { out.textContent = ''; }, exit: function () { XP.wm.close(win.id); } };

      print(D.profile.firstName + ' XP [Version 2026.12]\n(C) ' + D.profile.name + '. Portfolio shell.\n\nType "help" to see what you can do.\n');

      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          const raw = input.value;
          input.value = '';
          print('C:\\Users\\Raafay>' + raw);
          const parts = raw.trim().split(/\s+/).filter(Boolean);
          if (!parts.length) return;
          hist.push(raw); hi = hist.length;
          const name = parts[0].toLowerCase();
          const cmd = commands[name];
          if (!cmd) { print("'" + parts[0] + "' is not recognized as an internal or external command.\nType \"help\" for a list of commands.\n"); return; }
          const res = cmd.run(parts.slice(1), ctx);
          if (res != null) print(res + '\n');
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (hi > 0) { hi--; input.value = hist[hi]; }
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (hi < hist.length - 1) { hi++; input.value = hist[hi]; } else { hi = hist.length; input.value = ''; }
        } else if (e.key === 'Tab') {
          e.preventDefault();
          const v = input.value.toLowerCase();
          const parts = v.split(' ');
          const pool = parts.length > 1 ? projectIds.concat(['about', 'resume', 'contact', 'skills', 'notepad', 'minesweeper']) : Object.keys(commands).filter(function (k) { return !commands[k].hidden; });
          const word = parts[parts.length - 1];
          const m = pool.filter(function (k) { return k.indexOf(word) === 0; });
          if (m.length === 1) { parts[parts.length - 1] = m[0]; input.value = parts.join(' ') + (parts.length === 1 ? ' ' : ''); }
          else if (m.length > 1) print(m.join('  '));
        } else if (e.key === 'l' && e.ctrlKey) {
          e.preventDefault(); ctx.clear();
        }
      });
      screen.addEventListener('click', function () { if (!window.getSelection().toString()) input.focus(); });
      setTimeout(function () { input.focus({ preventScroll: true }); }, 60);
    },
    onFocus: function (win) {
      const i = win.body.querySelector('.cmd-in');
      if (i && document.activeElement !== i && !window.getSelection().toString()) setTimeout(function () { i.focus({ preventScroll: true }); }, 0);
    }
  };
})();
