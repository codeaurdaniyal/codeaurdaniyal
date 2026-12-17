# Portfolio website

Static HTML, CSS and vanilla JavaScript. Preview from the repository root with `python -m http.server 8000 --directory docs` and open http://localhost:8000/. GitHub Pages publishes from main /docs.

- index.html: portfolio content, optional opening overlay and static contact technology icons
- assets/site.css: responsive layout, opening transitions, contact layout
- assets/tech-balls.js: opening animation, logo fallbacks and scroll-triggered reveals
- assets/favicon.svg: favicon
- assets/mi-water-preview.png: labeled existing portfolio illustration
- .nojekyll: publish static files without Jekyll

The opening animation includes 47 brand-colored technology balls, a downward exit, title fade and hero reveal. Plays on every load or refresh, starts at the top of the portfolio, has no visible skip button, and retains Escape, a time limit, and reduced-motion support. Initial URL fragments and browser scroll restoration are cleared on fresh navigation; in-page anchor navigation remains available. Scroll effects use IntersectionObserver and the Web Animations API when supported. No content is dependent on scroll animation. The contact card contains nine static technology logos; on narrow screens they stack below the contact text. Remix Icon and Simple Icons are loaded from jsDelivr; initials remain readable if logos fail. The website portfolio contains six clickable project links using rel="nofollow noopener noreferrer" and opens them in a new tab. The web portfolio uses six owner-supplied high-resolution WebP full-page screenshots, preserving original source dimensions. Each preview is lazy-loaded, scrolls automatically only when visible, and supports pause/play and manual scrolling. The GitHub profile README still uses plain domains. No backend required.

The hero terminal types and deletes the original syntax-highlighted developer profile in a continuous loop. Its static source reserves layout space, remains available without JavaScript, and is shown for reduced-motion users. The visual animation pauses outside the viewport, in background tabs and during the opening intro.

The portfolio includes an uploaded profile photo (720 × 716 WebP), a one-page PDF CV, and experience/education sections. Compact opening layouts show a prioritized subset of up to 30 larger technology circles; desktop layouts retain all 47. Employment dates use 2024–Present rather than a future end date. The company role and exact diploma program are not specified.

Mobile and tablet widths up to 1000px use an icon-only GitHub button and accessible left-side native dialog menu. Desktop navigation is unchanged. The opening animation starts directly on each document load rather than relying on the early overlay flag; mobile browser viewport resize events no longer dismiss it. A fixed opening viewport height prevents URL-bar movement from shifting the falling balls. Reduced-motion support remains enabled.

The unfinished Content Hub planning card is omitted from the website. The underlying repository is unchanged.


The old iframe markup and desktop preview script references are removed. Local screenshots are non-clickable. Six project links retain nofollow, noopener and noreferrer. Screenshot widths range from 1238 to 1321 pixels; all original page heights are preserved. The profile photo is replaced by the supplied high-resolution version.
