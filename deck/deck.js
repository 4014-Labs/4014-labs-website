const slides = [...document.querySelectorAll('.slide')];
document.querySelector('#print').addEventListener('click', () => window.print());
document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
  const direction = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 }[event.key];
  if (!direction) return;
  event.preventDefault();
  const current = slides.reduce((best, slide, index) => Math.abs(slide.getBoundingClientRect().top - 64) < Math.abs(slides[best].getBoundingClientRect().top - 64) ? index : best, 0);
  const next = Math.max(0, Math.min(slides.length - 1, current + direction));
  slides[next].scrollIntoView();
  history.replaceState(null, '', `#${slides[next].id}`);
});
