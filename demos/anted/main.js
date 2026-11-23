const nav = document.querySelector('#navigation');
const toggle = document.querySelector('.menu');
toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
nav.addEventListener('click', () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); });
const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.rail-controls').forEach(controls => {
  const track = controls.nextElementSibling;
  controls.querySelectorAll('button').forEach((button, index) => button.addEventListener('click', () => {
    const distance = track.children[0].offsetWidth + parseFloat(getComputedStyle(track).columnGap);
    track.scrollBy({left: (index ? 1 : -1) * distance, behavior: motion ? 'smooth' : 'instant'});
  }));
});
const viewer = document.querySelector('#viewer');
document.querySelectorAll('.zoom').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  const title = link.querySelector('img').alt;
  viewer.querySelector('img').src = link.href;
  viewer.querySelector('img').alt = title;
  viewer.querySelector('p').textContent = title;
  viewer.showModal();
}));
document.querySelectorAll('[data-popup]').forEach(button => button.addEventListener('click', () => document.getElementById(button.dataset.popup)?.showModal()));
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
});
const fields = document.querySelector('.fields');
if (fields) {
  const value = id => Math.max(0, Math.trunc(Number(document.getElementById(id).value) || 0));
  fields.addEventListener('input', () => {
    const base = value('TYPE') * value('SQUARE');
    const extras = ['LUSTER','LIGHTS','TUBE'].reduce((sum,id) => sum + value(id) * Number(document.getElementById(id).dataset.price),0);
    const total = base + extras;
    const money = n => new Intl.NumberFormat('en-GB').format(n) + ' ₽';
    const out = fields.querySelector('output');
    out.replaceChildren();
    if (!base) {out.textContent='—';return;}
    const old = document.createElement('del');
    old.textContent=money(Math.round(total*1.3));
    out.append(old,' ',money(total));
  });
}
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {entry.target.classList.add('arrived');observer.unobserve(entry.target);}
}));
document.querySelectorAll('.block h2,.advantages article,.examples article').forEach(node => observer.observe(node));
