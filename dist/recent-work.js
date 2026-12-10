// Trabalhos selecionados: cada card encolhe e escurece quando o próximo o cobre.
(() => {
  const section = document.querySelector('#portfolio');
  const cards = [...document.querySelectorAll('.work-stack-card')];
  if (!section || !cards.length) return;
  section.classList.add('work-recent');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  function paint() {
    frame = 0;
    const off = reduce.matches || document.documentElement.classList.contains('paused');
    const rects = cards.map(card => card.getBoundingClientRect());
    cards.forEach((card, index) => {
      const inner = card.querySelector('.work-stack-inner');
      const dim = card.querySelector('.work-stack-dim');
      const next = rects[index + 1];
      const progress = off || !next ? 0 : Math.max(0, Math.min(1, (rects[index].top + rects[index].height - next.top) / rects[index].height));
      inner.style.transform = progress ? `scale(${(1 - progress * 0.1).toFixed(4)})` : '';
      dim.style.opacity = (progress * 0.6).toFixed(3);
    });
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  reduce.addEventListener('change', schedule);
  paint();
})();
