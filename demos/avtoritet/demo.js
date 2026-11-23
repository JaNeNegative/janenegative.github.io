'use strict';

const categories = {
  sofas: [
    {image: 9, name: 'Two-seat sofa', price: 1500},
    {image: 10, name: 'Three-seat sofa', price: 1800},
    {image: 11, name: 'Four-seat sofa', price: 2200},
    {image: 12, name: 'Five-seat sofa', price: 2700}
  ],
  seats: [
    {image: 0, name: 'Fabric stool', price: 400},
    {image: 1, name: 'Upholstered dining chair', price: 400},
    {image: 2, name: 'Fabric office chair', price: 900},
    {image: 3, name: 'Office armchair', price: 500},
    {image: 4, name: 'Armchair, type 1', materials: {Fabric: 200, Leather: 650}},
    {image: 5, name: 'Armchair, type 2', materials: {Fabric: 200, Leather: 650}},
    {image: 6, name: 'Armchair, type 3', materials: {Fabric: 200, Leather: 650}},
    {image: 7, name: 'Beanbag chair', price: 200},
    {image: 8, name: 'Armchair', price: 500}
  ],
  beds: [
    {image: 13, name: 'Children’s mattress', price: 1100},
    {image: 14, name: 'Single mattress', price: 1200},
    {image: 15, name: 'Double mattress', price: 1500}
  ]
};

function asset(name) { return 'assets/' + name; }
const money = new Intl.NumberFormat('en-GB', {style:'currency', currency:'RUB', maximumFractionDigits:0});
const format = value => money.format(value);
const select = selector => document.querySelector(selector);
const minimum = 4000;
const order = new Map();
const gallery = [
  'Cleaning a sofa backrest', 'Cleaning upholstery by hand', 'Cleaning an upholstered chair seat', 'Cleaning the lounge seating'
];

function button(label, title, handler) {
  const node = document.createElement('button');
  node.type = 'button';
  node.textContent = label;
  node.setAttribute('aria-label', title);
  node.addEventListener('click', handler);
  return node;
}

function updateOrder(key, name, price, change) {
  const qty = (order.get(key)?.qty || 0) + change;
  if (qty > 0) order.set(key, {name, price, qty});
  else order.delete(key);
  renderOrder();
  if (!motion.matches) select('#total').animate([{opacity:.45,transform:'translateY(3px)'},{opacity:1,transform:'none'}], {duration:200});
  select('#cart-status').textContent = qty > 0 ? name + ', quantity ' + qty : name + ' removed from the estimate';
}

function showAddedCount(row) {
  const badge = row.querySelector('.added-count');
  const material = row.querySelector('select')?.value || '';
  const count = order.get(row.dataset.item + '/' + material)?.qty || 0;
  badge.hidden = count === 0;
  badge.textContent = 'In estimate: ' + count;
}

function renderOrder() {
  const list = select('#selection');
  const focusKey = document.activeElement?.dataset.cartKey;
  const focusDirection = document.activeElement?.dataset.direction;
  list.replaceChildren();
  let subtotal = 0;
  for (const [key, line] of order) {
    subtotal += line.price * line.qty;
    const item = document.createElement('li');
    const name = document.createElement('span');
    name.textContent = line.name;
    const quantity = document.createElement('span');
    quantity.className = 'qty';
    for (const step of [-1, 1]) {
      const control = button(step === -1 ? '−' : '+', (step === -1 ? 'Remove one: ' : 'Add one: ') + line.name,
        () => updateOrder(key, line.name, line.price, step));
      control.dataset.cartKey = key;
      control.dataset.direction = String(step);
      if (step === 1) quantity.append(String(line.qty));
      quantity.append(control);
    }
    item.append(name, quantity);
    list.append(item);
  }
  select('#empty-cart').hidden = order.size > 0;
  const jump = select('#cart-jump');
  jump.hidden = !subtotal;
  jump.textContent = 'View estimate · from ' + format(Math.max(minimum, subtotal));
  document.querySelectorAll('.product').forEach(showAddedCount);
  select('#total').textContent = subtotal ? 'from ' + format(Math.max(minimum, subtotal)) : '—';
  select('#minimum-note').textContent = subtotal && subtotal < minimum
    ? 'Price list subtotal: from ' + format(subtotal) + '. The ₽4,000 minimum applies.'
    : 'Minimum booking: ₽4,000. The final price depends on the condition of the upholstery.';
  if (focusKey) {
    const controls = [...list.querySelectorAll('button')];
    const target = controls.find(b => b.dataset.cartKey === focusKey && b.dataset.direction === focusDirection) || controls[0] || select('.tabs [aria-pressed="true"]');
    target.focus({preventScroll:true});
  }
}

function productRow(product) {
  const row = document.createElement('div');
  row.className = 'product';
  row.dataset.item = product.image;
  const image = new Image();
  image.src = asset('item-' + product.image + '.webp');
  image.alt = '';
  image.loading = 'lazy';
  const description = document.createElement('div');
  const heading = document.createElement('h3');
  heading.textContent = product.name;
  description.append(heading);
  const badge = document.createElement('small');
  badge.className = 'added-count';
  const cost = document.createElement('strong');
  let material = '';
  let price = product.price;
  if (product.materials) {
    const picker = document.createElement('select');
    picker.setAttribute('aria-label', 'Upholstery: ' + product.name);
    for (const name of Object.keys(product.materials)) picker.append(new Option(name, name));
    function selectMaterial() {
      material = picker.value;
      price = product.materials[material];
      cost.textContent = 'from ' + format(price);
    }
    picker.addEventListener('change', () => { selectMaterial(); showAddedCount(row); });
    description.append(picker);
    selectMaterial();
  }
  cost.textContent = 'from ' + format(price);
  const add = button('+', 'Add to estimate: ' + product.name, () => {
    const name = material ? product.name + ', ' + material.toLowerCase() : product.name;
    updateOrder(product.image + '/' + material, name, price, 1);
  });
  add.className = 'add';
  description.append(badge);
  row.append(image, description, cost, add);
  showAddedCount(row);
  return row;
}

function showCategory(category) {
  for (const tab of document.querySelectorAll('[data-category]')) tab.setAttribute('aria-pressed', String(tab.dataset.category === category));
  select('#products').replaceChildren(...categories[category].map(productRow));
}
for (const tab of document.querySelectorAll('[data-category]')) tab.addEventListener('click', () => showCategory(tab.dataset.category));
showCategory('sofas');

const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
let photoIndex = 0;
let slideTimer;
let galleryVisible = false;
let slidesPaused = false;
function scheduleSlide() {
  clearTimeout(slideTimer);
  if (galleryVisible && !slidesPaused && !document.hidden && !motion.matches) {
    slideTimer = setTimeout(() => showPhoto((photoIndex + 1) % gallery.length), 5000);
  }
}

let photoRequest = 0;
async function showPhoto(index) {
  const request = ++photoRequest;
  scheduleSlide();
  if (index === photoIndex) return;
  const next = new Image();
  next.src = asset('work-' + (index + 1) + '.webp');
  next.alt = gallery[index];
  try { await next.decode(); } catch { return; }
  if (request !== photoRequest) return;

  const current = select('#gallery-main');
  const figure = current.parentElement;
  figure.querySelector('.photo-leaving')?.remove();
  current.getAnimations().forEach(animation => animation.cancel());
  const direction = (index === (photoIndex + 1) % gallery.length ||
    (index > photoIndex && !(photoIndex === 0 && index === gallery.length - 1))) ? 1 : -1;
  photoIndex = index;
  current.removeAttribute('id');
  next.id = 'gallery-main';
  current.after(next);
  if (motion.matches) {
    current.remove();
  } else {
    current.className = 'photo-leaving';
    current.alt = '';
    const timing = {duration:460, easing:'cubic-bezier(.25,.8,.25,1)'};
    const outgoing = current.animate([{transform:'none'}, {transform:'translateX(' + (-direction * 25) + '%)'}], timing);
    outgoing.onfinish = () => current.remove();
    next.animate([{transform:'translateX(' + (direction * 100) + '%)'}, {transform:'none'}], timing);
  }
  select('#gallery-caption').textContent = gallery[index];
  select('#gallery-index').textContent = (index + 1) + ' / ' + gallery.length;
  [...select('#gallery-picks').children].forEach((node, i) => node.setAttribute('aria-pressed', String(i === index)));
}
gallery.forEach((caption, i) => {
  const pick = button('', 'Open photo: ' + caption, () => showPhoto(i));
  const thumb = new Image();
  thumb.src = asset('work-' + (i + 1) + '.webp');
  thumb.alt = '';
  thumb.loading = 'lazy';
  pick.append(thumb);
  pick.setAttribute('aria-pressed', String(i === 0));
  select('#gallery-picks').append(pick);
});

const upload = select('#photo');
const preview = select('#photo-preview');
const status = select('#photo-status');
let photoURL;
function clearPreview() {
  if (photoURL) URL.revokeObjectURL(photoURL);
  photoURL = '';
  preview.removeAttribute('src');
  preview.hidden = true;
}
preview.addEventListener('error', () => {
  clearPreview();
  upload.value = '';
  status.textContent = 'This image could not be opened. Please choose another one.';
});
upload.addEventListener('change', () => {
  clearPreview();
  const [file] = upload.files;
  status.textContent = '';
  if (!file) return;
  if (!['image/jpeg','image/png','image/webp','image/avif'].includes(file.type) || file.size > 10 * 1024 * 1024) {
    status.textContent = 'Choose a JPEG, PNG, WebP or AVIF image up to 10 MB.';
    upload.value = '';
    return;
  }
  photoURL = URL.createObjectURL(file);
  preview.src = photoURL;
  preview.hidden = false;
  status.textContent = 'Photo preview ready. The estimate uses the listed prices.';
});


// Start and suspend motion with the visible section.
const hero = select('#hero-video');
let heroVisible = false;
function syncHero() {
  if (heroVisible && !document.hidden && !motion.matches && !navigator.connection?.saveData) {
    hero.play().catch(() => {});
  } else {
    hero.pause();
  }
}

const pauseSlides = select('#slide-pause');
pauseSlides.addEventListener('click', () => {
  slidesPaused = !slidesPaused;
  pauseSlides.setAttribute('aria-pressed', String(slidesPaused));
  pauseSlides.textContent = slidesPaused ? 'Resume slideshow' : 'Pause slideshow';
  scheduleSlide();
});

const films = ['KZ__VAviloA','Q0vghkT5Dhs','p-T59xalCVk'];
const filmFiles = ["gallery-1-hf.mp4", "gallery-2-hf.mp4", "gallery-3-2x.mp4"];
const filmVideo = select('#gallery-video');
let filmIndex = 0;
let filmVisible = false;
let explicitlySelected = false;

function syncFilm() {
  if (!filmVisible || document.hidden || (motion.matches && !explicitlySelected)) {
    filmVideo.pause();
    return;
  }
  if (!filmVideo.hasAttribute('src')) {
    filmVideo.src = asset(filmFiles[filmIndex]);
  }
  filmVideo.play().catch(error => {
    if (error.name === 'NotSupportedError') select('#film-help').hidden = false;
  });
}

filmVideo.addEventListener('error', () => { select('#film-help').hidden = false; });
filmVideo.addEventListener('playing', () => { select('#film-help').hidden = true; });
for (const choice of document.querySelectorAll('[data-film]')) {
  choice.addEventListener('click', () => {
    const next = Number(choice.dataset.film);
    explicitlySelected = true;
    if (next !== filmIndex || filmVideo.error) {
      filmIndex = next;
      filmVideo.pause();
      filmVideo.removeAttribute('src');
      filmVideo.poster = asset('film-' + (next + 1) + '.webp');
      filmVideo.setAttribute('aria-label', 'Upholstery cleaning, video ' + (next + 1));
      filmVideo.load();
    }
    document.querySelectorAll('[data-film]').forEach(b => b.setAttribute('aria-pressed', String(b === choice)));
    select('#film-original').href = 'https://www.youtube.com/watch?v=' + films[next];
    select('#film-help').hidden = true;
    select('#film-stage').scrollIntoView({block:'center',behavior:motion.matches ? 'instant' : 'smooth'});
    syncFilm();
  });
}

function syncMotion() {
  syncHero();
  syncFilm();
  scheduleSlide();
  pauseSlides.hidden = motion.matches;
}

const visibility = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.target === hero) heroVisible = entry.isIntersecting;
    if (entry.target.id === 'film-stage') filmVisible = entry.isIntersecting;
    if (entry.target.classList.contains('gallery-main')) galleryVisible = entry.isIntersecting;
  }
  syncMotion();
}, {threshold:.15});
[hero, select('.gallery-main'), select('#film-stage')].forEach(el => visibility.observe(el));
document.addEventListener('visibilitychange', syncMotion);
motion.addEventListener('change', () => { explicitlySelected = false; syncMotion(); });

const reveals = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    reveals.unobserve(entry.target);
    if (!motion.matches) entry.target.animate([
      {opacity:0, transform:'translateY(14px)'}, {opacity:1, transform:'none'}
    ], {duration:340, easing:'cubic-bezier(.2,0,0,1)'});
  }
}, {threshold:.08});
document.querySelectorAll('.section-head, .cart, .gallery-main, .film-heading, .process-steps article, .contact-grid').forEach(el => reveals.observe(el));
