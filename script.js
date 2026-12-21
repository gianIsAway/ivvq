// Navegação e WhatsApp
const phone = '351910600024';
const whatsapp = message => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
menu?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
}));
document.querySelectorAll('[data-wa]').forEach(a => a.href = whatsapp(a.dataset.wa));
// Galeria
const dialog = document.querySelector('#gallery-dialog');
const items = document.querySelectorAll('.gallery-item');
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    items.forEach(item => item.hidden = button.dataset.filter !== 'all' && item.dataset.category !== button.dataset.filter);
}));
items.forEach(item => item.addEventListener('click', () => {
    const image = dialog.querySelector('img');
    image.src = item.dataset.image;
    image.alt = item.dataset.title;
    dialog.querySelector('p').textContent = item.dataset.title;
    dialog.showModal();
}));
dialog?.querySelector('button').addEventListener('click', () => dialog.close());
// Animações de entrada
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    }), { threshold: .08 });
    document.querySelectorAll('.animate').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}
