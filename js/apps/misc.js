/* Smaller programs: Notepad (readme), Recycle Bin, Run dialog and message boxes. */
(function () {
  const D = XP.data;
  const esc = function (s) { return XP.wm.esc(s); };

  // ---------------------------------------------------------------- Notepad

  const README = [
    'readme.txt',
    '==========',
    '',
    'Welcome to ' + D.profile.firstName + ' XP, the portfolio of ' + D.profile.name + '.',
    D.profile.tagline,
    '',
    'Getting around',
    '--------------',
    '- Double-click a desktop icon to open it. On a phone, tap it.',
    '- The Start menu has everything else, plus Log Off and Turn Off.',
    '- Drag windows by their title bar and resize them from the edges.',
    '- Double-click a title bar to maximize. Use the taskbar to switch.',
    '- Right-click the desktop to arrange icons or toggle the CRT effect.',
    '',
    "What's on this machine",
    '----------------------',
    'My Projects ...... what I have built, with links to the code',
    'About Me ......... profile, experience and education',
    'My Resume ........ printable resume (Print / Save as PDF)',
    'Contact Me ....... write me an email',
    'My Skills ........ System Properties, but for me',
    'Command Prompt ... type "help"',
    'Minesweeper ...... for a short break',
    '',
    'Direct links',
    '------------',
    'Add #projects, #resume, #about, #contact or #skills to the address',
    'to open that window straight away, e.g. #projects/mulescope',
    '',
    'Contact',
    '-------',
    'Email     ' + D.links.email,
    'LinkedIn  ' + D.links.linkedin,
    'GitHub    ' + D.links.github,
    '',
    'About this site',
    '---------------',
    'A Windows XP style desktop built with plain HTML, CSS and JavaScript.',
    'Inspired by mitchivin.com. Icons and wallpaper are drawn for this site.',
    'Fan-made and not affiliated with Microsoft.',
    'Source: ' + D.links.source,
    ''
  ].join('\n');

  XP.apps.notepad = {
    title: 'readme.txt - Notepad',
    icon: 'notepad',
    window: { width: 600, height: 520, minWidth: 260, minHeight: 180 },
    mount: function (body, win) {
      body.classList.add('notepad');
      body.innerHTML =
        '<div class="menubar"><button type="button" data-menu-trigger data-m="format" aria-haspopup="true" aria-expanded="false">Format</button><span aria-hidden="true">File</span><span aria-hidden="true">Edit</span><span aria-hidden="true">Help</span></div>' +
        '<label class="sr-only" for="' + win.id + '-ta">readme.txt</label>' +
        '<textarea class="notepad-ta xp-scroll" id="' + win.id + '-ta" spellcheck="false" wrap="soft"></textarea>' +
        '<div class="statusbar"><span class="np-pos">Ln 1, Col 1</span></div>';
      const ta = body.querySelector('textarea');
      ta.value = README;
      let wrapOn = true;
      const pos = body.querySelector('.np-pos');
      const upd = function () {
        const before = ta.value.slice(0, ta.selectionStart).split('\n');
        pos.textContent = 'Ln ' + before.length + ', Col ' + (before[before.length - 1].length + 1);
      };
      ta.addEventListener('keyup', upd);
      ta.addEventListener('click', upd);
      const fmt = body.querySelector('[data-m="format"]');
      fmt.addEventListener('click', function () {
        const r = fmt.getBoundingClientRect();
        fmt.setAttribute('aria-expanded', 'true');
        const m = XP.menu.show(r.left, r.bottom, [
          { label: 'Word Wrap', checked: wrapOn, action: function () { wrapOn = !wrapOn; ta.classList.toggle('nowrap', !wrapOn); ta.setAttribute('wrap', wrapOn ? 'soft' : 'off'); } }
        ], { focus: true });
        const obs = new MutationObserver(function () { if (!document.body.contains(m)) { fmt.setAttribute('aria-expanded', 'false'); obs.disconnect(); } });
        obs.observe(document.body, { childList: true });
      });
    }
  };

  // ---------------------------------------------------------------- Recycle Bin

  XP.apps.recycle = {
    title: 'Recycle Bin',
    icon: 'bin',
    window: { width: 560, height: 380, minWidth: 320, minHeight: 240 },
    mount: function (body, win) {
      XP.explorer.create(body, win, {
        addressIcon: 'bin',
        initial: { name: 'bin' },
        render: function () {
          return {
            address: 'Recycle Bin',
            html: '<div class="empty-folder">' + XP.icon('bin', 64) + '<p>This folder is empty.</p><p class="muted">Every project made it to GitHub instead.</p></div>',
            status: '0 objects',
            sidebar: [
              { title: 'Recycle Bin Tasks', special: true, items: [{ label: 'Empty the Recycle Bin', icon: 'bin', disabled: true }, { label: 'Restore all items', icon: 'back', disabled: true }] },
              { title: 'Other Places', items: [
                { label: 'My Projects', icon: 'projects', action: function () { XP.launch('projects'); } },
                { label: 'About Me', icon: 'user', action: function () { XP.launch('about'); } }
              ] }
            ]
          };
        }
      });
    }
  };

  // ---------------------------------------------------------------- Run…

  const RUN_MAP = {
    about: 'about', projects: 'projects', explorer: 'projects', resume: 'resume', cv: 'resume', contact: 'contact', mail: 'contact', msimn: 'contact',
    skills: 'skills', 'sysdm.cpl': 'skills', cmd: 'cmd', command: 'cmd', notepad: 'notepad', readme: 'notepad', 'readme.txt': 'notepad',
    minesweeper: 'minesweeper', winmine: 'minesweeper', recycle: 'recycle'
  };

  XP.apps.run = {
    title: 'Run',
    icon: 'run',
    window: { width: 380, height: 190, resizable: false, autoHeight: true, className: 'run-window' },
    mount: function (body, win) {
      body.classList.add('dialog-body');
      body.innerHTML =
        '<form class="run-form">' +
          '<div class="run-top">' + XP.icon('run', 32) + '<p>Type the name of a program or page, and it will open for you. Try <i>cmd</i>, <i>winmine</i>, <i>resume</i> or <i>github</i>.</p></div>' +
          '<div class="run-row"><label for="' + win.id + '-run">Open:</label><input class="xp-input" id="' + win.id + '-run" list="' + win.id + '-list" autocomplete="off" spellcheck="false">' +
          '<datalist id="' + win.id + '-list">' + Object.keys(RUN_MAP).concat(['github', 'linkedin']).map(function (k) { return '<option value="' + k + '">'; }).join('') + '</datalist></div>' +
          '<p class="run-err" role="alert"></p>' +
          '<div class="dialog-buttons"><button type="submit" class="xp-btn">OK</button><button type="button" class="xp-btn" data-cancel>Cancel</button></div>' +
        '</form>';
      const form = body.querySelector('form');
      const input = form.querySelector('input');
      const err = form.querySelector('.run-err');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const v = input.value.trim().toLowerCase();
        if (!v) return;
        if (v === 'github' || v === 'linkedin') { window.open(D.links[v], '_blank', 'noopener'); XP.wm.close(win.id); return; }
        if (/^https?:\/\//.test(v)) { err.textContent = 'This machine only opens its own programs.'; return; }
        if (RUN_MAP[v]) { XP.wm.close(win.id); XP.launch(RUN_MAP[v]); return; }
        err.textContent = "Cannot find '" + input.value.trim() + "'. Make sure you typed the name correctly.";
      });
      form.querySelector('[data-cancel]').addEventListener('click', function () { XP.wm.close(win.id); });
      setTimeout(function () { input.focus(); }, 60);
    }
  };

  // ---------------------------------------------------------------- Message box

  XP.apps.msgbox = {
    title: 'Message',
    icon: 'info',
    multi: true,
    window: { width: 340, height: 150, resizable: false, autoHeight: true },
    mount: function (body, win, params) {
      win.setTitle(params.title || 'Message');
      body.classList.add('dialog-body');
      body.innerHTML = '<div class="msg-row">' + XP.icon(params.icon || 'info', 32) + '<p>' + esc(params.text || '') + '</p></div>' +
        '<div class="dialog-buttons"><button type="button" class="xp-btn">OK</button></div>';
      const ok = body.querySelector('.xp-btn');
      ok.addEventListener('click', function () { XP.wm.close(win.id); if (params.onOk) params.onOk(); });
      setTimeout(function () { ok.focus(); }, 30);
    }
  };
  XP.msgbox = function (title, text, icon, onOk) { XP.wm.open('msgbox', { title: title, text: text, icon: icon, onOk: onOk }); };
})();
