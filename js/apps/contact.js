/* Contact Me: an Outlook Express style "New Message" that hands off to the visitor's mail app. */
(function () {
  const D = XP.data;
  const esc = function (s) { return XP.wm.esc(s); };

  XP.apps.contact = {
    title: 'New Message - Contact Me',
    icon: 'mail',
    window: { width: 620, height: 520, minWidth: 320, minHeight: 320 },
    mount: function (body, win) {
      const id = win.id;
      body.classList.add('mail-app');
      body.innerHTML =
        '<div class="menubar" aria-hidden="true"><span>File</span><span>Edit</span><span>View</span><span>Insert</span><span>Format</span><span>Tools</span><span>Message</span><span>Help</span></div>' +
        '<div class="toolbar" role="toolbar" aria-label="Message">' +
          '<button type="button" class="tb-btn tb-tall" data-act="send">' + XP.icon('send', 26) + '<span>Send</span></button>' +
          '<span class="tb-sep"></span>' +
          '<button type="button" class="tb-btn tb-tall" data-act="copy">' + XP.icon('copy', 26) + '<span>Copy address</span></button>' +
          '<a class="tb-btn tb-tall" href="' + esc(D.links.linkedin) + '" target="_blank" rel="noopener">' + XP.icon('linkedin', 26) + '<span>LinkedIn</span></a>' +
          '<a class="tb-btn tb-tall" href="' + esc(D.links.github) + '" target="_blank" rel="noopener">' + XP.icon('github', 26) + '<span>GitHub</span></a>' +
        '</div>' +
        '<form class="mail-form" novalidate>' +
          '<div class="mail-fields">' +
            '<span class="mail-label">' + XP.icon('mail', 14) + 'To:</span>' +
            '<div class="mail-to selectable">' + esc(D.profile.name) + ' &lt;' + esc(D.links.email) + '&gt;</div>' +
            '<label class="mail-label" for="' + id + '-from">From:</label>' +
            '<input class="xp-input" id="' + id + '-from" name="from" autocomplete="name" placeholder="Your name" maxlength="80">' +
            '<label class="mail-label" for="' + id + '-subj">Subject:</label>' +
            '<input class="xp-input" id="' + id + '-subj" name="subject" placeholder="What is this about?" maxlength="120">' +
          '</div>' +
          '<label class="sr-only" for="' + id + '-msg">Message</label>' +
          '<textarea class="xp-textarea mail-body" id="' + id + '-msg" name="message" placeholder="Hi Raafay," maxlength="4000"></textarea>' +
        '</form>' +
        '<div class="statusbar"><span class="mail-status" role="status" aria-live="polite">Send opens your email app with this message filled in.</span></div>';

      const form = body.querySelector('form');
      const status = body.querySelector('.mail-status');
      const from = form.elements.from, subj = form.elements.subject, msg = form.elements.message;

      function send() {
        const text = msg.value.trim();
        if (text.length < 10) {
          status.textContent = 'Please write a message of at least 10 characters.';
          status.classList.add('err');
          msg.focus();
          return;
        }
        status.classList.remove('err');
        const subject = subj.value.trim() || 'Hello from your portfolio';
        const bodyText = text + (from.value.trim() ? '\n\n— ' + from.value.trim() : '');
        const href = 'mailto:' + D.links.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(bodyText);
        window.location.href = href;
        status.textContent = 'Opening your email app… If nothing happens, write to ' + D.links.email + '.';
      }

      body.querySelector('.toolbar').addEventListener('click', function (e) {
        const b = e.target.closest('[data-act]');
        if (!b) return;
        if (b.dataset.act === 'send') send();
        if (b.dataset.act === 'copy') {
          const done = function () { status.classList.remove('err'); status.textContent = 'Copied ' + D.links.email + ' to the clipboard.'; };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(D.links.email).then(done, function () { status.textContent = D.links.email; });
          else status.textContent = D.links.email;
        }
      });
      form.addEventListener('submit', function (e) { e.preventDefault(); send(); });
      msg.addEventListener('keydown', function (e) { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send(); } });
      setTimeout(function () { from.focus({ preventScroll: true }); }, 60);
    }
  };
})();
