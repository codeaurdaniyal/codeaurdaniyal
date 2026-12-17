/* A fixed 1440 x 900 CSS-pixel viewport keeps each embedded homepage in desktop layout. */
(() => {
  'use strict';
  const previews = [...document.querySelectorAll('.live-preview-viewport')];
  if (!previews.length) return;
  function fit(preview) {
    const width = preview.clientWidth;
    if (!width) return;
    preview.style.setProperty('--desktop-preview-scale', String(width / 1440));
    preview.classList.add('is-desktop-preview');
  }
  previews.forEach(fit);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(entries => entries.forEach(entry => fit(entry.target)));
    previews.forEach(preview => observer.observe(preview));
  } else {
    window.addEventListener('resize', () => previews.forEach(fit), {passive:true});
  }
  window.addEventListener('pageshow', () => previews.forEach(fit));
})();