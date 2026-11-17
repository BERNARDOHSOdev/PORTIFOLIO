(() => {
 const titlePatterns=[
  ['#tecnologias .expertise-heading','Tecnologias','Áreas de','conhecimento.'],
  ['#portfolio .portfolio-heading','Portfólio','Trabalhos','selecionados.'],
  ['#modelos .landing-intro','Landing pages','Landing pages','selecionadas.'],
  ['#contato .contact-heading','Contato','Seu próximo site','começa aqui.']
 ];
 titlePatterns.forEach(([selector,kicker,first,outline])=>{
  const heading=document.querySelector(selector);if(!heading)return;
  heading.classList.add('section-standard-heading');
  let label=heading.querySelector('.section-standard-kicker');
  if(!label){label=document.createElement('span');label.className='section-standard-kicker';label.innerHTML='<i></i>'+kicker;heading.prepend(label)}
  const title=heading.querySelector('h2');
  if(title)title.innerHTML='<span>'+first+'</span><span class="title-outline">'+outline+'</span>';
 });
 const section=document.querySelector('#portfolio');
 const grid=section?.querySelector('.project-grid');
 const panel=section?.querySelector('#panel-projects');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 if(!grid||!panel)return;
 section.classList.add('work-editorial');
 grid.querySelectorAll('.project-card').forEach((card,index)=>{
  card.style.setProperty('--i',String(index));
  const link=card.querySelector('.project-card-link');
  const content=card.querySelector('.project-card-content');if(!content)return;
  const number=document.createElement('span');number.className='project-number';number.textContent=String(index+1).padStart(2,'0');number.setAttribute('aria-hidden','true');content.prepend(number);
  const project=(window.portfolioData?.projects||[])[index];
  if(link&&project){
   const badge=document.createElement('span');badge.className='project-badge';badge.setAttribute('aria-hidden','true');
   const dot=document.createElement('i');
   const label=project.liveUrl?'No ar':(/desenvolv/i.test(project.category||'')?'Em breve':'No ar');
   badge.append(dot,document.createTextNode(label));link.append(badge);
  }
 });
 grid.addEventListener('focusin',event=>{
  event.target.closest('.project-card')?.querySelectorAll('.scroll-entrance').forEach(el=>el.classList.add('is-visible'));
 });
 const cards=[...grid.querySelectorAll('.project-card')];
 let frame=0;
 function paintStack(){
  frame=0;
  const disabled=reduce.matches||document.documentElement.classList.contains('paused');
  const top=innerWidth<=800?80:96;
  const rects=cards.map(card=>card.getBoundingClientRect());
  cards.forEach((card,index)=>{
   const link=card.querySelector('.project-card-link');
   const progress=disabled||index===cards.length-1?0:Math.max(0,Math.min(1,(top+rects[index].height-rects[index+1].top)/rects[index].height));
   link.style.transform=progress?`scale(${1-progress*.07})`:'';
   link.style.opacity=String(1-progress*.6);
  });
 }
 function scheduleStack(){if(!frame)frame=requestAnimationFrame(paintStack)}
 addEventListener('scroll',scheduleStack,{passive:true});addEventListener('resize',scheduleStack);reduce.addEventListener('change',scheduleStack);
 new MutationObserver(scheduleStack).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
 paintStack();
 const landings=document.querySelector('#modelos');
 const rail=landings?.querySelector('.model-grid');
 if(rail){
  landings.classList.add('landing-carousel');
  rail.setAttribute('data-lenis-prevent-horizontal','');
  rail.setAttribute('aria-label','Landing pages');
  const controls=document.createElement('div');controls.className='landing-controls';
  controls.innerHTML='<button type="button" aria-label="Landing pages anteriores">←</button><button type="button" aria-label="Próximas landing pages">→</button>';
  landings.querySelector('.landing-intro').append(controls);
  const [prev,next]=controls.querySelectorAll('button');
  const sync=()=>{prev.disabled=rail.scrollLeft<=2;next.disabled=rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-2};
  function move(direction){rail.scrollBy({left:direction*(rail.firstElementChild.getBoundingClientRect().width+22),behavior:reduce.matches||document.documentElement.classList.contains('paused')?'instant':'smooth'})}
  prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
  rail.addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();move(event.key==='ArrowRight'?1:-1)}});
  rail.addEventListener('scroll',sync,{passive:true});new ResizeObserver(sync).observe(rail);sync();
   let drag=null,dragMoved=false,glideId=0,velPx=0,lastX=0,lastT=0;
   const stopGlide=()=>{if(glideId){cancelAnimationFrame(glideId);glideId=0}};
   rail.addEventListener('dragstart',event=>event.preventDefault());
   rail.addEventListener('pointerdown',event=>{if(event.pointerType!=='mouse'||event.button!==0)return;stopGlide();drag={x:event.clientX,left:rail.scrollLeft};velPx=0;lastX=event.clientX;lastT=performance.now();dragMoved=false;rail.classList.add('dragging')});
   addEventListener('pointermove',event=>{if(!drag)return;const dx=event.clientX-drag.x;if(Math.abs(dx)>6)dragMoved=true;rail.scrollLeft=drag.left-dx;const now=performance.now(),dt=now-lastT;if(dt>0){velPx=velPx*.7+(-(event.clientX-lastX)/dt)*.3;lastX=event.clientX;lastT=now}},{passive:true});
   const glide=now=>{if(!lastT)lastT=now;const dt=Math.min(48,now-lastT);lastT=now;rail.scrollLeft+=velPx*dt;velPx*=Math.pow(.94,dt/16);const max=rail.scrollWidth-rail.clientWidth;if(Math.abs(velPx)>.35&&rail.scrollLeft>0&&rail.scrollLeft<max){glideId=requestAnimationFrame(glide)}else{glideId=0}};
   const endDrag=()=>{if(!drag)return;drag=null;rail.classList.remove('dragging');if(!reduce.matches&&!document.documentElement.classList.contains('paused')&&Math.abs(velPx)>.6&&performance.now()-lastT<90){velPx=Math.max(-3.5,Math.min(3.5,velPx));lastT=0;glideId=requestAnimationFrame(glide)}};
   addEventListener('pointerup',endDrag);addEventListener('pointercancel',endDrag);
   rail.addEventListener('click',event=>{if(dragMoved){event.preventDefault();event.stopPropagation()}},true);
 }
 const targets=document.querySelectorAll('.about-heading,.about-content>p,.service-focus>article,.expertise-heading,.expertise-row,.portfolio-heading,.landing-intro,.contact-heading,.contact-compose,.footer-invite,.footer-grid');
 if(!('IntersectionObserver' in window)||reduce.matches)return;
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}
 },{threshold:0,rootMargin:'0px 0px -7% 0px'});
 targets.forEach(element=>{
  if(element.getBoundingClientRect().bottom<0)return;
  element.classList.add('scroll-entrance');
  if(element.classList.contains('landing-image'))element.classList.add('reveal-picture');
  if(element.classList.contains('landing-copy'))element.style.setProperty('--reveal-delay','80ms');
  observer.observe(element);
 });
 reduce.addEventListener('change',()=>{if(reduce.matches){targets.forEach(element=>element.classList.add('is-visible'));observer.disconnect()}});
})();
