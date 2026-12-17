/*
 * Hand-drawn SVG icon sprite in the spirit of the XP "Luna" icon set.
 * Injected once at startup; icons are used with XP.icon('name').
 */
window.XP = window.XP || {};

(function () {
  const defs = `
    <linearGradient id="g-folder-back" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7dc84"/><stop offset="1" stop-color="#dfae3a"/></linearGradient>
    <linearGradient id="g-folder-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".45" stop-color="#f8cf58"/><stop offset="1" stop-color="#e7a826"/></linearGradient>
    <linearGradient id="g-paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e2e8f2"/></linearGradient>
    <linearGradient id="g-blue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6aaaff"/><stop offset="1" stop-color="#1c56d0"/></linearGradient>
    <linearGradient id="g-skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe0bf"/><stop offset="1" stop-color="#eab184"/></linearGradient>
    <linearGradient id="g-shirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5c9bff"/><stop offset="1" stop-color="#1946b8"/></linearGradient>
    <linearGradient id="g-screen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7cc0ff"/><stop offset="1" stop-color="#1a55d1"/></linearGradient>
    <linearGradient id="g-beige" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8f6ef"/><stop offset="1" stop-color="#cbc3ad"/></linearGradient>
    <linearGradient id="g-env" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9e3f2"/></linearGradient>
    <linearGradient id="g-green" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fdc6a"/><stop offset="1" stop-color="#248a1f"/></linearGradient>
    <linearGradient id="g-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a6e"/><stop offset="1" stop-color="#d23a0a"/></linearGradient>
    <linearGradient id="g-yellow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd96a"/><stop offset="1" stop-color="#e49b12"/></linearGradient>
    <linearGradient id="g-bin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8cde0"/><stop offset=".45" stop-color="#f1f7fc"/><stop offset="1" stop-color="#9fb7cc"/></linearGradient>
    <linearGradient id="g-tile" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6f6f6"/><stop offset="1" stop-color="#bdbdbd"/></linearGradient>
    <linearGradient id="g-titleblue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a92ff"/><stop offset="1" stop-color="#0b4bd2"/></linearGradient>
    <radialGradient id="g-globe" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#bfe6ff"/><stop offset=".5" stop-color="#3d94ea"/><stop offset="1" stop-color="#0c4aa6"/></radialGradient>
  `;

  const symbols = {
    folder: `
      <path d="M5 12.5C5 11.1 6.1 10 7.5 10h10.8c.7 0 1.3.3 1.8.8L23 14h17.5c1.4 0 2.5 1.1 2.5 2.5V21H5z" fill="url(#g-folder-back)" stroke="#b5861c"/>
      <path d="M3.2 19.5c-.2-1 .6-2 1.6-2h38.4c1 0 1.8.9 1.6 2l-2.6 19.3c-.2 1.2-1.2 2.2-2.5 2.2H8.3c-1.3 0-2.3-.9-2.5-2.2z" fill="url(#g-folder-front)" stroke="#c4931f"/>
      <path d="M5.6 20.6h36.8" stroke="#fff7d6" stroke-width="1.2" opacity=".85"/>`,
    projects: `
      <path d="M5 12.5C5 11.1 6.1 10 7.5 10h10.8c.7 0 1.3.3 1.8.8L23 14h17.5c1.4 0 2.5 1.1 2.5 2.5V21H5z" fill="url(#g-folder-back)" stroke="#b5861c"/>
      <rect x="10" y="7" width="22" height="18" rx="1" fill="#fff" stroke="#8a97ad" transform="rotate(-6 21 16)"/>
      <path d="M13 12h14M13 16h12M13 20h9" stroke="#3a6fd8" stroke-width="1.6" transform="rotate(-6 21 16)"/>
      <path d="M3.2 19.5c-.2-1 .6-2 1.6-2h38.4c1 0 1.8.9 1.6 2l-2.6 19.3c-.2 1.2-1.2 2.2-2.5 2.2H8.3c-1.3 0-2.3-.9-2.5-2.2z" fill="url(#g-folder-front)" stroke="#c4931f"/>
      <path d="M5.6 20.6h36.8" stroke="#fff7d6" stroke-width="1.2" opacity=".85"/>`,
    user: `
      <rect x="3" y="3" width="42" height="42" rx="7" fill="url(#g-paper)" stroke="#7d8ea8"/>
      <path d="M9 44c0-8.6 6.7-14 15-14s15 5.4 15 14z" fill="url(#g-shirt)" stroke="#123c9c"/>
      <path d="M20 30.5l4 5 4-5z" fill="#fff"/>
      <circle cx="24" cy="19" r="8" fill="url(#g-skin)" stroke="#b07a4f"/>
      <path d="M15.8 18.5c0-5 3.6-8.3 8.2-8.3s8.2 3.3 8.2 8.3c-1.4-3-4.5-4.3-8.2-4.3s-6.8 1.3-8.2 4.3z" fill="#2d1f16"/>`,
    resume: `
      <path d="M11 4h19l9 9v29a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="url(#g-paper)" stroke="#7d8ea8"/>
      <path d="M30 4v7a2 2 0 0 0 2 2h7" fill="#dfe6f0" stroke="#7d8ea8"/>
      <rect x="13.5" y="9" width="13" height="3.2" rx="1" fill="#2a5bd7"/>
      <path d="M13.5 17h21M13.5 21h21M13.5 25h16M13.5 29h18" stroke="#9aa9c2" stroke-width="1.8"/>
      <rect x="21" y="32" width="21" height="10" rx="2" fill="url(#g-red)" stroke="#9e2a05"/>
      <text x="31.5" y="39.6" text-anchor="middle" font-family="Tahoma, Verdana, sans-serif" font-size="7.5" font-weight="700" fill="#fff">CV</text>`,
    mail: `
      <rect x="4" y="11" width="40" height="27" rx="3" fill="url(#g-env)" stroke="#5878a8"/>
      <path d="M5.5 36.5l14-12M42.5 36.5l-14-12" stroke="#a5b8d6" stroke-width="1.3"/>
      <path d="M5 13l19 14.5L43 13" fill="none" stroke="#5878a8" stroke-width="1.6"/>
      <circle cx="38" cy="34" r="8" fill="url(#g-blue)" stroke="#fff" stroke-width="1.5"/>
      <text x="38" y="37.4" text-anchor="middle" font-family="Tahoma, Verdana, sans-serif" font-size="10" font-weight="700" fill="#fff">@</text>`,
    send: `
      <rect x="4" y="13" width="34" height="24" rx="2.5" fill="url(#g-env)" stroke="#5878a8"/>
      <path d="M5 15l16 12 16-12" fill="none" stroke="#5878a8" stroke-width="1.6"/>
      <path d="M28 30h12v-5l7 8-7 8v-5H28z" fill="url(#g-green)" stroke="#1d6b1d"/>`,
    cmd: `
      <rect x="4" y="7" width="40" height="34" rx="2" fill="#0c0c0c" stroke="#6f6f6f"/>
      <path d="M4 9a2 2 0 0 1 2-2h36a2 2 0 0 1 2 2v5H4z" fill="url(#g-titleblue)"/>
      <path d="M10 21l6 4.5-6 4.5" stroke="#d8d8d8" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="19" y="29" width="10" height="2.2" fill="#d8d8d8"/>`,
    mine: `
      <rect x="4" y="4" width="40" height="40" rx="3" fill="url(#g-tile)" stroke="#7b7b7b"/>
      <g stroke="#111" stroke-width="2.6" stroke-linecap="round"><path d="M24 10v28M10 24h28M14.5 14.5l19 19M33.5 14.5l-19 19"/></g>
      <circle cx="24" cy="24" r="9" fill="#111"/>
      <circle cx="21" cy="21" r="2.6" fill="#fff"/>`,
    notepad: `
      <rect x="10" y="7" width="28" height="36" rx="1.5" fill="#fff" stroke="#6b7c99"/>
      <rect x="10" y="7" width="28" height="7" fill="url(#g-blue)"/>
      <path d="M14 20h20M14 25h20M14 30h20M14 35h13" stroke="#93b2e2" stroke-width="1.6"/>
      <g fill="#e1e6ee" stroke="#5f6f8c"><circle cx="15.5" cy="7" r="2"/><circle cx="21.2" cy="7" r="2"/><circle cx="26.8" cy="7" r="2"/><circle cx="32.5" cy="7" r="2"/></g>`,
    github: `
      <circle cx="24" cy="24" r="20.5" fill="#fff" stroke="#c8ced6"/>
      <g transform="translate(4 4) scale(2.5)"><path fill="#1b1f24" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></g>`,
    linkedin: `
      <rect x="5" y="5" width="38" height="38" rx="6" fill="#0a66c2" stroke="#06427f"/>
      <rect x="11" y="20" width="5.6" height="16" fill="#fff"/>
      <circle cx="13.8" cy="13.8" r="3.2" fill="#fff"/>
      <path d="M20.5 20h5.3v2.3c.9-1.6 2.8-2.8 5.3-2.8 4.4 0 5.9 2.7 5.9 7.1V36h-5.6v-8.2c0-2-.4-3.6-2.5-3.6s-2.9 1.6-2.9 3.7V36h-5.5z" fill="#fff"/>`,
    bin: `
      <path d="M11 13h26l-3.1 28.6a2.4 2.4 0 0 1-2.4 2.2H16.5a2.4 2.4 0 0 1-2.4-2.2z" fill="url(#g-bin)" stroke="#5f7c96"/>
      <path d="M18 18.5l1 21M24 18.5v21M30 18.5l-1 21" stroke="#8aa5bd" stroke-width="1.4"/>
      <ellipse cx="24" cy="13" rx="14" ry="3.6" fill="#e3edf5" stroke="#5f7c96"/>
      <ellipse cx="24" cy="13" rx="10" ry="1.8" fill="#b7cadb"/>`,
    computer: `
      <rect x="6" y="5" width="36" height="27" rx="2.5" fill="url(#g-beige)" stroke="#7d7768"/>
      <rect x="9.5" y="8.5" width="29" height="20" rx="1" fill="url(#g-screen)" stroke="#2c4f8f"/>
      <path d="M11 10h13l-13 11z" fill="#fff" opacity=".22"/>
      <path d="M18 32h12l2 5H16z" fill="url(#g-beige)" stroke="#7d7768"/>
      <rect x="8" y="37" width="32" height="6" rx="1.5" fill="url(#g-beige)" stroke="#7d7768"/>
      <rect x="30" y="39" width="6" height="1.6" fill="#57c24a"/>`,
    logo: `
      <path d="M4 9.5c5.5-3 10.5-3 18.5 0v13c-8-3-13-3-18.5 0z" fill="#f35325"/>
      <path d="M24.5 10.2c6.3 2.4 13 2.2 19.5-.8v13c-6.5 3-13.2 3.2-19.5.8z" fill="#81bc06"/>
      <path d="M4 25c5.5-3 10.5-3 18.5 0v13c-8-3-13-3-18.5 0z" fill="#05a6f0"/>
      <path d="M24.5 25.7c6.3 2.4 13 2.2 19.5-.8v13c-6.5 3-13.2 3.2-19.5.8z" fill="#ffba08"/>`,
    power: `
      <rect x="4" y="4" width="40" height="40" rx="8" fill="url(#g-red)" stroke="#fff" stroke-width="2.5"/>
      <path d="M17 16.5a11 11 0 1 0 14 0" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M24 11v12" stroke="#fff" stroke-width="3.8" stroke-linecap="round"/>`,
    logoff: `
      <rect x="4" y="4" width="40" height="40" rx="8" fill="url(#g-yellow)" stroke="#fff" stroke-width="2.5"/>
      <path d="M14 24h19M27 16.5l7.5 7.5-7.5 7.5" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    restart: `
      <rect x="4" y="4" width="40" height="40" rx="8" fill="url(#g-green)" stroke="#fff" stroke-width="2.5"/>
      <path d="M33 18a11 11 0 1 0 1.6 9" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M35 10v9h-9" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>`,
    back: `
      <circle cx="24" cy="24" r="19" fill="url(#g-green)" stroke="#1d6b1d"/>
      <path d="M27 14L17 24l10 10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    forward: `
      <circle cx="24" cy="24" r="19" fill="url(#g-green)" stroke="#1d6b1d"/>
      <path d="M21 14l10 10-10 10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    up: `
      <path d="M5 14.5C5 13.1 6.1 12 7.5 12h10.8c.7 0 1.3.3 1.8.8L23 16h17.5c1.4 0 2.5 1.1 2.5 2.5V23H5z" fill="url(#g-folder-back)" stroke="#b5861c"/>
      <path d="M3.2 21.5c-.2-1 .6-2 1.6-2h38.4c1 0 1.8.9 1.6 2l-2.4 17.3c-.2 1.2-1.2 2.2-2.5 2.2H8.1c-1.3 0-2.3-.9-2.5-2.2z" fill="url(#g-folder-front)" stroke="#c4931f"/>
      <path d="M24 37V24M18 29.5l6-6.5 6 6.5" stroke="#1f8a1f" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    search: `
      <circle cx="20" cy="20" r="12" fill="#e8f4ff" fill-opacity=".85" stroke="#4a6fa5" stroke-width="3"/>
      <path d="M15 15a7 7 0 0 1 8-2" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M29 29l12 12" stroke="#8a5a1c" stroke-width="6" stroke-linecap="round"/>`,
    globe: `
      <circle cx="24" cy="24" r="19" fill="url(#g-globe)" stroke="#0b3f8f"/>
      <g fill="none" stroke="#e6f4ff" stroke-width="1.3" opacity=".85"><ellipse cx="24" cy="24" rx="8.5" ry="19"/><path d="M5 24h38M8 14h32M8 34h32M24 5v38"/></g>`,
    info: `
      <circle cx="24" cy="24" r="19" fill="url(#g-blue)" stroke="#fff" stroke-width="2"/>
      <circle cx="24" cy="14.5" r="3" fill="#fff"/>
      <rect x="21.2" y="20" width="5.6" height="16" rx="1.5" fill="#fff"/>`,
    help: `
      <circle cx="24" cy="24" r="19" fill="url(#g-blue)" stroke="#fff" stroke-width="2"/>
      <path d="M18 18.5a6 6 0 1 1 8.5 5.4c-1.6.8-2.5 1.8-2.5 3.6v1.5" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="24" cy="35.5" r="2.7" fill="#fff"/>`,
    run: `
      <rect x="5" y="9" width="38" height="30" rx="2" fill="#fff" stroke="#6b7c99"/>
      <path d="M5 11a2 2 0 0 1 2-2h34a2 2 0 0 1 2 2v5H5z" fill="url(#g-titleblue)"/>
      <path d="M13 27h17M24 21l7 6-7 6" stroke="#1f8a1f" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    print: `
      <rect x="13" y="5" width="22" height="14" fill="#fff" stroke="#6b7c99"/>
      <rect x="5" y="17" width="38" height="16" rx="3" fill="url(#g-beige)" stroke="#7d7768"/>
      <rect x="12" y="28" width="24" height="15" fill="#fff" stroke="#6b7c99"/>
      <path d="M15 33h18M15 37h13" stroke="#9aa9c2" stroke-width="1.5"/>
      <circle cx="37" cy="22" r="1.6" fill="#57c24a"/>`,
    zoomin: `
      <circle cx="20" cy="20" r="12" fill="#fff" stroke="#4a6fa5" stroke-width="3"/>
      <path d="M14 20h12M20 14v12" stroke="#1f8a1f" stroke-width="3" stroke-linecap="round"/>
      <path d="M29 29l12 12" stroke="#8a5a1c" stroke-width="6" stroke-linecap="round"/>`,
    zoomout: `
      <circle cx="20" cy="20" r="12" fill="#fff" stroke="#4a6fa5" stroke-width="3"/>
      <path d="M14 20h12" stroke="#c0392b" stroke-width="3" stroke-linecap="round"/>
      <path d="M29 29l12 12" stroke="#8a5a1c" stroke-width="6" stroke-linecap="round"/>`,
    copy: `
      <rect x="6" y="5" width="24" height="30" rx="1.5" fill="#fff" stroke="#6b7c99"/>
      <rect x="17" y="13" width="25" height="30" rx="1.5" fill="url(#g-paper)" stroke="#6b7c99"/>
      <path d="M21 21h17M21 26h17M21 31h12" stroke="#9aa9c2" stroke-width="1.6"/>`,
    volume: `
      <path d="M6 18h8l11-9v30l-11-9H6z" fill="#fff" stroke="#3a4f7a" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M31 17c3 3.6 3 10.4 0 14M36 12c6 6.4 6 17.6 0 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    mute: `
      <path d="M6 18h8l11-9v30l-11-9H6z" fill="#fff" stroke="#3a4f7a" stroke-width="1.5" stroke-linejoin="round"/>
      <circle cx="37" cy="31" r="8" fill="#d23a0a" stroke="#fff" stroke-width="2"/>
      <path d="M33.5 27.5l7 7M40.5 27.5l-7 7" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`,
    skills: `
      <rect x="6" y="5" width="36" height="27" rx="2.5" fill="url(#g-beige)" stroke="#7d7768"/>
      <rect x="9.5" y="8.5" width="29" height="20" rx="1" fill="url(#g-screen)" stroke="#2c4f8f"/>
      <path d="M14 23l4-5 4 3 5-7 5 4" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M18 32h12l2 5H16z" fill="url(#g-beige)" stroke="#7d7768"/>
      <rect x="8" y="37" width="32" height="6" rx="1.5" fill="url(#g-beige)" stroke="#7d7768"/>`,
    desktop: `
      <rect x="4" y="8" width="40" height="28" rx="2" fill="url(#g-screen)" stroke="#2c4f8f"/>
      <path d="M4 30c10-8 22-9 40-3v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#4fa83a"/>
      <rect x="16" y="36" width="16" height="5" fill="url(#g-beige)" stroke="#7d7768"/>`,
    briefcase: `
      <rect x="15" y="8" width="18" height="8" rx="2.5" fill="none" stroke="#6e4a1d" stroke-width="3"/>
      <rect x="4" y="14" width="40" height="27" rx="3" fill="url(#g-folder-front)" stroke="#a66f12"/>
      <path d="M4 24h40" stroke="#a66f12"/>
      <rect x="21" y="21" width="6" height="6" rx="1" fill="#6e4a1d"/>`,
    cap: `
      <path d="M24 9L3 18l21 9 21-9z" fill="#2d3a55" stroke="#11182a"/>
      <path d="M12 23v9c0 3 5.4 6 12 6s12-3 12-6v-9l-12 5z" fill="#3e4d6d" stroke="#11182a"/>
      <path d="M41 19.5V32" stroke="#e7b416" stroke-width="2"/>
      <circle cx="41" cy="33.5" r="2.4" fill="#e7b416"/>`,
    cert: `
      <rect x="4" y="8" width="40" height="28" rx="2" fill="#fffdf2" stroke="#a08a4b"/>
      <rect x="7" y="11" width="34" height="22" fill="none" stroke="#d1b968"/>
      <path d="M12 17h18M12 22h14" stroke="#8e7a44" stroke-width="1.8"/>
      <circle cx="34" cy="30" r="6" fill="#d23a0a" stroke="#8f2306"/>
      <path d="M31 35l-2 8 5-3 5 3-2-8" fill="#d23a0a" stroke="#8f2306"/>`
  };

  const sprite = '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden">' +
    '<defs>' + defs + '</defs>' +
    Object.keys(symbols).map(function (k) { return '<symbol id="i-' + k + '" viewBox="0 0 48 48">' + symbols[k] + '</symbol>'; }).join('') +
    '</svg>';

  XP.injectIcons = function () {
    if (document.getElementById('xp-icon-sprite')) return;
    const holder = document.createElement('div');
    holder.id = 'xp-icon-sprite';
    holder.innerHTML = sprite;
    document.body.prepend(holder);
  };

  // Returns markup for an icon. size in px.
  XP.icon = function (name, size, cls) {
    size = size || 32;
    return '<svg class="xp-icon ' + (cls || '') + '" width="' + size + '" height="' + size + '" aria-hidden="true" focusable="false"><use href="#i-' + name + '"/></svg>';
  };
})();
