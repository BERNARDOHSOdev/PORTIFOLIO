(() => {
  const split=document.querySelector('.service-split');if(!split)return;
  const tabs=[...split.querySelectorAll('.service-tab')];
  const panels=[...split.querySelectorAll('.service-panel')];
  if(!tabs.length||!panels.length)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const hoverable=matchMedia('(hover: hover) and (pointer: fine)');
  let current=0,manual=null;
  const activate=index=>{
    current=index;
    tabs.forEach((t,i)=>{const on=i===index;t.classList.toggle('is-active',on);t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;});
    panels.forEach((p,i)=>{const on=i===index;p.classList.toggle('is-active',on);p.setAttribute('aria-hidden',String(!on));});
  };
  tabs.forEach((t,i)=>{
    t.addEventListener('click',()=>{manual={index:i,y:scrollY};activate(i)});
    t.addEventListener('keydown',event=>{
      const step={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[event.key];
      if(!step)return;
      event.preventDefault();
      const next=(i+step+tabs.length)%tabs.length;
      manual={index:next,y:scrollY};
      activate(next);tabs[next].focus();
    });
  });
  panels.forEach((p,i)=>p.setAttribute('aria-hidden',String(i!==0)));
  // --- Cards mobile (estilo fragment: itens numerados com tudo visivel) ---
  const buildCards=()=>{
    if(split.querySelector('.service-cards'))return;
    const wrap=document.createElement('div');wrap.className='service-cards';
    tabs.forEach((t,i)=>{
      const card=document.createElement('div');card.className='service-card';
      const num=document.createElement('span');num.className='service-card-num';num.textContent='0'+(i+1);
      const title=document.createElement('h3');title.className='service-card-title';title.textContent=t.textContent.trim();
      const body=panels[i].cloneNode(true);
      body.removeAttribute('id');body.removeAttribute('aria-hidden');body.removeAttribute('role');body.removeAttribute('tabindex');
      card.append(num,title,body);
      wrap.append(card);
    });
    split.appendChild(wrap);
    split.classList.add('has-cards');
  };
  buildCards();
  // --- Modo pin (desktop): a secao gruda no topo e o progresso do scroll troca as abas. ---
  const ZONES=tabs.length;let topOffset=120;
  const canPin=()=>matchMedia('(min-width:801px) and (min-height:620px)').matches;
  const isPaused=()=>document.documentElement.classList.contains('paused');
  let pin=null,zone=0,driveFrame=0,ro=null;
  const eligible=()=>canPin()&&!reduce.matches&&!isPaused();
  function sizePin(){
    if(!pin)return;
    zone=Math.max(240,Math.round(innerHeight*.55));
    topOffset=Math.max(120,Math.round((innerHeight-split.offsetHeight)/2));
    split.style.top=topOffset+'px';
    pin.style.height=(split.offsetHeight+zone*ZONES)+'px';
    requestDrive();
  }
  function requestDrive(){if(!driveFrame)driveFrame=requestAnimationFrame(()=>{driveFrame=0;drive()})}
  function drive(){
    if(!pin)return;
    const travel=zone*ZONES;
    const p=Math.min(1,Math.max(0,(topOffset-pin.getBoundingClientRect().top)/travel));
    let index=Math.min(tabs.length-1,Math.floor(p*ZONES));
    if(manual){
      if(p>=1||Math.abs(scrollY-manual.y)>48)manual=null;
      else index=manual.index;
    }
    if(index!==current)activate(index);
  }
  function setupPin(){
    if(pin||!eligible())return;
    pin=document.createElement('div');pin.className='service-pin';
    pin.style.marginTop=getComputedStyle(split).marginTop;
    split.style.marginTop='0';
    split.parentNode.insertBefore(pin,split);
    pin.appendChild(split);
    split.classList.add('is-pinned');
    sizePin();
    addEventListener('scroll',requestDrive,{passive:true});
    addEventListener('resize',sizePin);
    if('ResizeObserver' in window){ro=new ResizeObserver(sizePin);ro.observe(split)}
  }
  function teardownPin(){
    if(!pin)return;
    removeEventListener('scroll',requestDrive);
    removeEventListener('resize',sizePin);
    if(ro){ro.disconnect();ro=null}
    if(driveFrame){cancelAnimationFrame(driveFrame);driveFrame=0}
    split.classList.remove('is-pinned');
    split.style.marginTop='';
    pin.parentNode.insertBefore(split,pin);
    pin.remove();pin=null;manual=null;
  }
  if(!reduce.matches&&!isPaused())setupPin();
  if(hoverable.matches&&!pin)tabs.forEach((t,i)=>t.addEventListener('mouseenter',()=>activate(i)));
  if(!reduce.matches&&!isPaused()){
    split.classList.add('ss-armed');
    const io=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){split.classList.add('is-in');io.disconnect()}
    },{rootMargin:'0px 0px -8% 0px'});
    io.observe(split);
    setTimeout(()=>split.classList.add('is-in'),2000);
  }
  new MutationObserver(()=>{
    if(isPaused()){split.classList.remove('ss-armed','is-in');teardownPin()}
    else if(!reduce.matches)setupPin();
  }).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  reduce.addEventListener('change',()=>{if(reduce.matches)teardownPin();else setupPin()});
})();
