(() => {
  if (typeof window.Lenis !== 'function') return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let instance = null;

  function configure() {
    const disabled = reduce.matches || document.documentElement.classList.contains('paused');
    if (disabled) {
      instance?.destroy();
      instance = null;
      window.portfolioScroll = null;
      return;
    }
    if (instance) return;
    instance = new Lenis({
      autoRaf: true,
      smoothWheel: true,
      lerp: 0.075,
      wheelMultiplier: 0.75,
      syncTouch: false,
      allowNestedScroll: true,
      anchors: { offset: -(document.querySelector('.header')?.offsetHeight || 68) - 16 },
      /* Textarea fora do prevent: o Lenis rola a pagina suavemente sobre o campo vazio; quando o campo tem transbordo real, o hasNestedScroll do proprio Lenis devolve o controle ao scroll nativo dele. Select continua prevenido (roda muda o valor). */
      prevent: node => node.closest?.('select, [data-native-scroll]') || false
    });
    window.portfolioScroll = instance;
  }

  reduce.addEventListener('change', configure);
  new MutationObserver(configure).observe(document.documentElement, {
    attributes: true, attributeFilter: ['class']
  });
  addEventListener('load', () => instance?.resize());
  configure();
})();
