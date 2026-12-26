# Aravinth Kumar R — Portfolio

A six-section, responsive personal portfolio built with plain HTML, CSS and JavaScript. There is no framework, bundler, backend, or runtime dependency.

## Files

- `index.html` — page shell, metadata and Google Fonts loading.
- `style.css` — six page themes, responsive layouts, animations and accessibility states.
- `script.js` — page rendering, hash navigation, scroll behavior, project briefs, copy-email action and mobile menu.
- `data.js` — profile information, links, page copy, skills, project briefs and editable placeholders.
- `assets/hero.png` — transparent portrait cutout used in the Home hero.

## Run locally

Use a local static server so browser clipboard permissions work as expected.

### Windows

```powershell
cd path\to\aravinth-portfolio
py -m http.server 8000
```

Then open `http://localhost:8000`.

### macOS / Linux

```bash
cd /path/to/aravinth-portfolio
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Update your information

Edit `data.js` to update your profile, biography, skills, project descriptions, social links and page copy. Replace the `[TODO: ...]` placeholders only with verified details. All six project ideas are deliberately labelled **Planned** until you have actually built them.

The portfolio uses Google Fonts for Space Grotesk, DM Sans and JetBrains Mono. A network connection is required for those web fonts; the layout still has sans-serif fallbacks.

## Deploy

This is a static site. Upload the complete `aravinth-portfolio` folder to a static host such as GitHub Pages, Netlify or Cloudflare Pages. Keep the `assets` folder beside the four source files so the relative portrait path continues to work.
