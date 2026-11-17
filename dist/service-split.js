(() => {
  const split=document.querySelector('.service-split');if(!split)return;
  const tabs=[...split.querySelectorAll('.service-tab')];
  const panels=[...split.querySelectorAll('.service-panel')];
  if(!tabs.length||!panels.length)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const activate=index=>{
    tabs.forEach((t,i)=>{const on=i===index;t.classList.toggle('is-active',on);t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;});
    panels.forEach((p,i)=>{const on=i===index;p.classList.toggle('is-active',on);p.setAttribute('aria-hidden',String(!on));});
  };
  tabs.forEach((t,i)=>{
    t.addEventListener('click',()=>activate(i));
    t.addEventListener('keydown',event=>{
      const step={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[event.key];
      if(!step)return;
      event.preventDefault();
      const next=(i+step+tabs.length)%tabs.length;
      activate(next);tabs[next].focus();
    });
    if(matchMedia('(hover: hover) and (pointer: fine)').matches)t.addEventListener('mouseenter',()=>activate(i));
  });
  panels.forEach((p,i)=>p.setAttribute('aria-hidden',String(i!==0)));
  if(!reduce.matches&&!document.documentElement.classList.contains('paused')){
    split.classList.add('ss-armed');
    const io=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){split.classList.add('is-in');io.disconnect()}
    },{rootMargin:'0px 0px -8% 0px'});
    io.observe(split);
    new MutationObserver(()=>{
      if(document.documentElement.classList.contains('paused')){split.classList.remove('ss-armed','is-in');io.disconnect()}
    }).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  }
})();
