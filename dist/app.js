const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(hover: hover) and (pointer: fine)');
let paused = reduced.matches;
// A brief welcome sequence, independent of loading or network requests.
const welcome=document.querySelector('.welcome');
const skipIntro=document.querySelector('.welcome-skip');
const pageContent=[...document.body.children].filter(el=>el!==welcome&&el.tagName!=='SCRIPT');
let introTimer,exitTimer,previousFocus,introActive=false;
const introStorageKey='bernardo-portfolio-intro-seen';
function hasSeenIntro(){
 try{return sessionStorage.getItem(introStorageKey)==='true';}
 catch{return false;}
}
function rememberIntro(){
 try{sessionStorage.setItem(introStorageKey,'true');}
 catch{}
}
function finishIntro(immediate=false){
 if(!introActive)return;
 introActive=false;clearTimeout(introTimer);clearTimeout(exitTimer);
 rememberIntro();
 welcome.classList.add('leaving');root.classList.remove('intro-running');
 pageContent.forEach(el=>el.inert=false);
 if(welcome.contains(document.activeElement)) (previousFocus?.isConnected?previousFocus:document.querySelector('.brand')).focus({preventScroll:true});
 const hide=()=>{welcome.hidden=true;welcome.classList.remove('leaving');};
 if(immediate||reduced.matches)hide();else exitTimer=setTimeout(hide,1450);
}
function playIntro(replay=false){
 clearTimeout(introTimer);clearTimeout(exitTimer);previousFocus=document.activeElement;
 root.classList.remove('intro-lock');
 document.querySelectorAll('header,main,footer').forEach(el=>el.hidden=false);
 welcome.hidden=false;welcome.classList.remove('leaving');introActive=true;root.classList.add('intro-running');
 pageContent.forEach(el=>el.inert=true);
 // Na primeira vez a animação só começa quando o logo já carregou; no replay ela reinicia.
 if(replay)welcome.getAnimations({subtree:true}).forEach(animation=>{animation.cancel();animation.play();});
 skipIntro.focus({preventScroll:true});
 const logo=welcome.querySelector('.welcome-logo-img');
 const ready=logo&&!logo.complete?Promise.race([logo.decode().catch(()=>{}),new Promise(r=>setTimeout(r,800))]):Promise.resolve();
 ready.then(()=>{if(!introActive)return;welcome.classList.add('is-ready');introTimer=setTimeout(()=>finishIntro(),reduced.matches||paused?900:3100);});
}
skipIntro.addEventListener('click',()=>finishIntro(true));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&introActive)finishIntro(true);});
document.querySelector('.replay-intro')?.addEventListener('click',()=>playIntro(true));
reduced.addEventListener('change',()=>{if(reduced.matches)finishIntro(true);});
if(!reduced.matches&&(!location.hash||location.hash==='#inicio')){
  playIntro();
} else {
  root.classList.remove('intro-lock');
  document.querySelectorAll('header,main,footer').forEach(el=>el.hidden=false);
}
const toggle = document.querySelector('.motion-toggle');
function syncMotion(){root.classList.toggle('paused',paused);toggle.setAttribute('aria-pressed',String(paused));toggle.querySelector('.motion-label').textContent=paused?'Retomar animações':'Pausar animações';toggle.firstElementChild.textContent=paused?'▷':'Ⅱ';}
toggle.addEventListener('click',()=>{paused=!paused;syncMotion();});
reduced.addEventListener('change',()=>{paused=reduced.matches;syncMotion();});syncMotion();
document.querySelector('#year').textContent=new Date().getFullYear();
// Certificates and technologies are being moved to dedicated sections later.
const tabs=[...document.querySelectorAll('[role="tab"]')];
const projects=window.portfolioData?.projects||[];
if(projects.length){
 const panel=document.querySelector('#panel-projects');panel.replaceChildren();
 // Recent work: stacked cards, each with the project's home screen.
 const stack=document.createElement('div');stack.className='work-stack';panel.append(stack);
 projects.forEach((project,index)=>{
  const card=document.createElement('a');card.className='work-stack-card';card.style.setProperty('--i',String(index));
  card.href='project.html?id='+encodeURIComponent(project.id);
  card.setAttribute('aria-label',project.title+': ver estudo de caso');
  const inner=document.createElement('div');inner.className='work-stack-inner';
  const media=document.createElement('div');media.className='work-stack-media';
  const img=document.createElement('img');img.src=project.homeImage||project.campaignImage;img.alt='Tela inicial do '+project.title;img.width=2048;img.height=1280;img.decoding='async';if(index)img.loading='lazy';
  media.append(img);
  const badge=document.createElement('span');badge.className='work-stack-badge'+(project.liveUrl?' is-live':'');badge.textContent=project.liveUrl?'No ar':'Estudo de caso';
  const cap=document.createElement('div');cap.className='work-stack-cap';
  const meta=document.createElement('p');meta.className='work-stack-meta';meta.textContent=project.category;
  const title=document.createElement('h3');title.textContent=project.title;
  const summary=document.createElement('p');summary.className='work-stack-summary';summary.textContent=project.summary;
  const pills=document.createElement('div');pills.className='work-stack-pills';
  project.technologies.slice(0,3).forEach(tech=>{const pill=document.createElement('span');pill.textContent=tech;pills.append(pill);});
  const more=document.createElement('span');more.className='work-stack-more';more.innerHTML='Ver projeto <span aria-hidden="true">↗</span>';
  cap.append(meta,title,summary,pills,more);
  const dim=document.createElement('span');dim.className='work-stack-dim';dim.setAttribute('aria-hidden','true');
  const arrow=document.createElement('span');arrow.className='work-stack-arrow';arrow.setAttribute('aria-hidden','true');arrow.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  inner.append(media,badge,arrow,cap,dim);
  // Selo de premiação no canto superior esquerdo (só para projetos com prêmio em site-data.js).
  if(project.award){
   const seal=document.createElement('span');seal.className='work-stack-seal';seal.setAttribute('role','img');seal.setAttribute('aria-label',project.award.label);
   seal.innerHTML='<svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="seal-arc-'+index+'" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"/></defs><text class="seal-ring" textLength="279" lengthAdjust="spacing"><textPath href="#seal-arc-'+index+'" startOffset="0">'+project.award.ring+'</textPath></text></svg><span class="seal-core"><svg class="seal-medal" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 2h8l-2.2 6.2M8 2l2.2 6.2" /><circle cx="12" cy="15" r="6"/><path d="m12 12.3.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2-1.45-1.4 2-.3z" class="seal-star"/></svg><strong>'+project.award.place+'</strong><small>'+project.award.short+'</small></span>';
   inner.append(seal);
  }
  card.append(inner);stack.append(card);
 });

}
function selectTab(tab){
tabs.forEach(t=>{const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!active;});
const panel=document.getElementById(tab.getAttribute('aria-controls'));
if(!paused&&!reduced.matches)panel.animate([{opacity:.3,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:220,easing:'cubic-bezier(.23,1,.32,1)'});
updateScroll();
}
tabs.forEach((tab,index)=>{
tab.addEventListener('click',()=>selectTab(tab));
tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(index+1)%tabs.length;if(e.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();selectTab(tabs[next]);tabs[next].focus();}});
});
const progress=document.querySelector('.scroll-progress');let scrollQueued=false;
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${max>0?scrollY/max:0})`;scrollQueued=false;}
addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(updateScroll);}},{passive:true});addEventListener('resize',updateScroll);updateScroll();
const links=[...document.querySelectorAll('.header nav a')];
const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){links.forEach(a=>{const active=a.hash==='#'+entry.target.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}}},{rootMargin:'-15% 0px -50% 0px',threshold:0});
document.querySelectorAll('main section[id]').forEach(section=>observer.observe(section));

