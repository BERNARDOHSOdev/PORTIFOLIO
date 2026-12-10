(() => {
  const hero = document.querySelector('#inicio');
  const portrait = hero?.querySelector('.portrait-frame img');
  const cards = [...document.querySelectorAll('#sobre .service-focus article')];
  if (!hero || !portrait || cards.length !== 3) return;

  cards.forEach((card, index) => {
    card.querySelector('.service-index').textContent = String(index + 1).padStart(2, '0');
    const detail = card.querySelector('.service-detail');
    const labels = detail.textContent.split('·').map(label => label.trim());
    detail.replaceChildren(...labels.map(label => {
      const tag = document.createElement('span');
      tag.textContent = label;
      return tag;
    }));
  });

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

  function paint() {
    frame = 0;
    const disabled = reduce.matches || document.documentElement.classList.contains('paused');
    const portraitRect = portrait.getBoundingClientRect();
    const fade = portraitRect.height > 0 ? clamp(portraitRect.bottom / (innerHeight * .55)) : 1;
    portrait.style.setProperty('--portrait-opacity', disabled ? '1' : String(fade));

    cards.forEach((card, index) => {
      if (disabled || index === cards.length - 1) {
        card.style.transform = '';
        return;
      }
      const next = cards[index + 1].getBoundingClientRect();
      const stickyTop = parseFloat(getComputedStyle(card).top) || 90;
      const progress = clamp((stickyTop + card.offsetHeight - next.top) / Math.max(1, card.offsetHeight * .8));
      card.style.transform = `translate3d(0, ${Math.round(progress * 22)}px, 0) scale(${(1 - progress * .10).toFixed(4)})`;
    });
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(paint); }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  addEventListener('load', schedule);
  portrait.addEventListener('load', schedule);
  reduce.addEventListener('change', schedule);
  new MutationObserver(schedule).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  paint();
})();
