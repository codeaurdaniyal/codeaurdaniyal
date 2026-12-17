# Portfolio website

Static HTML, CSS and vanilla JavaScript. Preview from the repository root with `python -m http.server 8000 --directory docs` and open http://localhost:8000/. GitHub Pages publishes from main /docs.

- index.html: portfolio content, optional opening overlay and static contact technology icons
- assets/site.css: responsive layout, opening transitions, contact layout
- assets/tech-balls.js: opening animation, logo fallbacks and scroll-triggered reveals
- assets/favicon.svg: favicon
- assets/mi-water-preview.png: labeled existing portfolio illustration
- .nojekyll: publish static files without Jekyll

The opening animation includes 47 brand-colored technology balls, a downward exit, title fade and hero reveal. Plays on every load or refresh, starts at the top of the portfolio, has no visible skip button, and retains Escape, a time limit, and reduced-motion support. Initial URL fragments and browser scroll restoration are cleared on fresh navigation; in-page anchor navigation remains available. Scroll effects use IntersectionObserver and the Web Animations API when supported. No content is dependent on scroll animation. The contact card contains nine static technology logos; on narrow screens they stack below the contact text. Remix Icon and Simple Icons are loaded from jsDelivr; initials remain readable if logos fail. The website portfolio contains six clickable project links using rel="nofollow noopener noreferrer" and opens them in a new tab. The web portfolio embeds the six actual homepages using lazy-loaded responsive iframes. Each has a permanently visible nofollow link for visitors whose browser or the target site prevents framing. Sandboxing allows scripts and same-origin resources while restricting forms, pop-ups and top-level navigation. Cross-origin frame scrolling is manual; automatic scrolling cannot be controlled by the parent page. The GitHub profile README still uses plain domains. No backend required.

The hero terminal types and deletes the original syntax-highlighted developer profile in a continuous loop. Its static source reserves layout space, remains available without JavaScript, and is shown for reduced-motion users. The visual animation pauses outside the viewport, in background tabs and during the opening intro.

The portfolio includes an uploaded profile photo (optimized 200px WebP), a one-page PDF CV, and experience/education sections. Compact opening layouts show a prioritized subset of up to 30 larger technology circles; desktop layouts retain all 47. Employment dates use 2024–Present rather than a future end date. The company role and exact diploma program are not specified.

Mobile and tablet widths up to 1000px use an icon-only GitHub button and accessible left-side native dialog menu. Desktop navigation is unchanged. The opening animation starts directly on each document load rather than relying on the early overlay flag; mobile browser viewport resize events no longer dismiss it. A fixed opening viewport height prevents URL-bar movement from shifting the falling balls. Reduced-motion support remains enabled.

The unfinished Content Hub planning card is omitted from the website. The underlying repository is unchanged.

The previous screenshot assets are retained in the repository but are no longer loaded by the portfolio. No changes were made to the external websites or their framing headers.

Homepage embeds use a fixed 1440 × 900 CSS-pixel desktop viewport scaled proportionally to the available card width. ResizeObserver refits previews on layout changes. Manual iframe scrolling and the nofollow external links remain available. No changes are made to embedded sites; user-agent-specific layouts may still differ.

Read-only homepage previews now disable pointer interaction and iframe tab focus. Their outer containers scroll automatically using approximate full-page canvas heights estimated from the supplied screenshots, with manual scrolling and pause/play controls. Cross-origin document scrolling is not accessed. Viewport-height-dependent layouts and changed page lengths may produce cropping or extra blank space; exact internal scroll requires a cooperating script on each target site. External links remain nofollow.
