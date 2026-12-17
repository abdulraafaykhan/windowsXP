# windowsXP

The portfolio of **Abdul Raafay Khan**, AI developer in Mumbai, presented as a Windows XP style desktop in the browser. Inspired by [mitchivin.com](https://mitchivin.com/).

Boot the machine, log in, and explore:

- **My Projects**: an Explorer folder with MuleScope, Harbourline, Brand Guardian, LLM Gateway and more, each with details and a link to its source
- **About Me**: profile, experience timeline, education and certifications
- **My Resume**: a resume viewer with zoom and Print / Save as PDF
- **Contact Me**: an Outlook Express style message that opens your email app
- **My Skills**: a System Properties dialog
- **Command Prompt**: type `help`, `whoami`, `projects`, `open mulescope`…
- **Minesweeper**, **Notepad** and a Recycle Bin

Windows drag, resize, minimize, maximize and stack. The Start menu, taskbar, tray clock, context menus, Log Off and Turn Off all work, and the layout adapts to phones.

## Direct links

Append a hash to open a window straight away: `#projects`, `#projects/mulescope`, `#resume`, `#about`, `#experience`, `#education`, `#contact`, `#skills`.

## Run locally

No build step and no dependencies. Serve the folder with any static server:

```powershell
python -m http.server 5510
```

Then open http://127.0.0.1:5510.

## Edit the content

All text lives in [`js/core/data.js`](js/core/data.js): profile, links, experience, education, skills, certifications and projects. Replace `assets/avatar.svg` to change the account picture.

## Deploy

GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.

## Credits

Built with plain HTML, CSS and JavaScript. Icons, wallpaper and sounds are original to this site. Windows XP is a trademark of Microsoft Corporation; this is a fan-made tribute and is not affiliated with Microsoft.
