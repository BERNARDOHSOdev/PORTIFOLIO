// Preenche os links de contato do novo palco (#contato) a partir de site-data.js.
const contact=(window.portfolioData||{}).contact||{};
const emailLink=document.querySelector('#contact-email');
const whatsappLink=document.querySelector('#contact-whatsapp');
const hasEmail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email||'');
const phoneDigits=(contact.phone||'').replace(/\D/g,'');
if(emailLink&&hasEmail){
 emailLink.href='mailto:'+contact.email+'?subject='+encodeURIComponent('Contato pelo portfólio');
 emailLink.hidden=false;
}
if(whatsappLink&&phoneDigits){
 whatsappLink.href='https://wa.me/'+phoneDigits+'?text='+encodeURIComponent('Olá! Vi seu portfólio e quero conversar sobre um projeto.');
 whatsappLink.hidden=false;
}
