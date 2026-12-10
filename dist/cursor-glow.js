// Brilho suave no fundo que acompanha o cursor (só mouse; desliga com movimento reduzido ou animações pausadas).
(() => {
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  const glow = document.createElement('div');
  glow.className = 'cursor-glow'; glow.setAttribute('aria-hidden', 'true');
  document.body.prepend(glow);
  let x = innerWidth / 2, y = innerHeight * .3, tx = x, ty = y, frame = 0;
  const paused = () => document.documentElement.classList.contains('paused');
  const enabled = () => fine.matches && !reduce.matches && !paused();
  const step = () => {
    x += (tx - x) * .12; y += (ty - y) * .12;
    glow.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    // Mesma posição para o brilho desenhado dentro do header (que tem fundo próprio por ficar fixo no topo).
    root.style.setProperty('--glow-x', x.toFixed(1) + 'px'); root.style.setProperty('--glow-y', y.toFixed(1) + 'px');
    frame = Math.abs(tx - x) + Math.abs(ty - y) > .5 ? requestAnimationFrame(step) : 0;
  };
  addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !enabled()) { glow.classList.remove('is-on'); root.classList.remove('glow-on'); return; }
    tx = event.clientX; ty = event.clientY;
    glow.classList.add('is-on'); root.classList.add('glow-on');
    if (!frame) frame = requestAnimationFrame(step);
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => { glow.classList.remove('is-on'); root.classList.remove('glow-on'); });
})();
