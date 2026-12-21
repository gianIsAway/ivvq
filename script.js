const phone='351910600024';
const whatsapp=(message)=>`https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false')}));
document.querySelectorAll('[data-wa]').forEach(a=>a.href=whatsapp(a.dataset.wa));
document.querySelectorAll('form[data-quote]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const msg='Olá, gostaria de solicitar um orçamento de catering.\n'+Array.from(data,([k,v])=>`${k}: ${v}`).join('\n');location.href=whatsapp(msg)}));
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.animate').forEach(el=>{el.classList.add('reveal');observer.observe(el)})}
