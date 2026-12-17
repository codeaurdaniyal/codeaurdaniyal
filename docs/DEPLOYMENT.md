# Portfolio website

This folder contains a static HTML/CSS/JavaScript portfolio for Daniyal Saleem.

## Local preview
From repository root:
```sh
python -m http.server 8000 --directory docs
```
Open http://localhost:8000/.

## Publish with GitHub Pages
In the repository, open Settings > Pages > Build and deployment. Choose Deploy from a branch, main, /docs, then Save. The expected project site is https://codeaurdaniyal.github.io/codeaurdaniyal/ after a successful deployment.

## Structure
- index.html: all sections and content
- assets/site.css: responsive layout, colors and typography
- assets/tech-balls.js: interactive technology balls and accessible animation controls
- assets/favicon.svg: local favicon
- assets/mi-water-preview.png: existing portfolio illustration
- .nojekyll: publish static files without Jekyll

External project websites are displayed as non-clickable domains. GitHub source links are provided for engineering projects. The Content Hub project is labeled planning; illustrations are labeled, not live screenshots. Uses Remix Icon 4.9.0 from jsDelivr for decorative interface icons. The final full-width technology section uses a local vanilla JavaScript falling-logo simulation and Simple Icons v16 SVGs from jsDelivr, with text fallbacks when logos are unavailable. It starts when the section enters the viewport and supports pause, replay, pointer dragging and reduced-motion preferences. Balls use individual brand-color backgrounds and contrast-adjusted logos. Contact uses a mailto link; no backend or contact form required.

The optional opening intro uses the same brand-color technology list. It plays once per browser tab session, can be skipped with the button or Escape, and is omitted for reduced-motion preferences or direct section links. The intro is time-limited and does not depend on logo downloads. The main portfolio remains available if JavaScript is disabled.
