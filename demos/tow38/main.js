const photos = [
  [6, 'Transporting an SUV on the highway', 'An SUV on a flatbed beside the highway barrier'],
  [8, 'Night-time accident recovery', 'A car with front-end damage on a lit flatbed at night'],
  [15, 'An SUV on the flatbed', 'A blue SUV on a gold tow truck'],
  [4, 'Loading a passenger car', 'A dark sedan on a tilted truck bed'],
  [5, 'Transporting a damaged vehicle', 'A fire-damaged SUV on a tow truck'],
  [16, 'Sports coupe transport', 'A low blue coupe on the flatbed near the cab'],
  [12, 'Minibus recovery at night', 'A grey minibus on a tow truck under streetlights'],
  [10, 'Collecting an estate car', 'A light-coloured estate car on a flatbed outside a house'],
  [7, 'Accident recovery', 'A damaged vehicle secured to the flatbed by the roadside'],
  [11, 'Sedan transport', 'A sedan on a flatbed outside a building'],
  [14, 'Loading a crossover', 'A black crossover on a lowered flatbed by a garage'],
  [9, 'City towing', 'A light-coloured sedan on a tow truck in the city'],
  [17, 'Crossover transport', 'A dark crossover on a tow truck on a sunny day'],
  [3, 'Petrol station call-out', 'A tow truck carrying a silver crossover at a petrol station'],
  [13, 'Car on the flatbed', 'A dark car with its wheels secured to the flatbed'],
];

const gallery = document.querySelector('#works');
const cards = [...gallery.querySelectorAll('.gallery-frame')];
const controls = gallery.querySelector('.gallery-controls');
const autoButton = document.querySelector('#autoplay');
const counter = document.querySelector('#counter');
const announcement = document.querySelector('#announcement');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const pictureUrl = id => './assets/job-' + String(id).padStart(2, '0') + '.webp';
let selected = 0;
let autoEnabled = !motionPreference.matches;
let inView = false;
let hovered = false;
let timer = null;
let sequence = 0;
let touchOrigin = null;

function schedule() {
  clearTimeout(timer);
  if (autoEnabled && inView && !hovered && !document.hidden) {
    timer = setTimeout(() => changePhoto(1), 6500);
  }
}

function setAutomatic(enabled) {
  autoEnabled = enabled;
  const label = enabled ? 'Pause slideshow' : 'Play slideshow';
  autoButton.setAttribute('aria-label', label);
  autoButton.title = label;
  autoButton.querySelector('use').setAttribute('href', enabled ? '#pause' : '#play');
  schedule();
}

async function changePhoto(direction, manual = false) {
  if (manual) setAutomatic(false);
  clearTimeout(timer);
  selected = (selected + direction + photos.length) % photos.length;
  const revision = ++sequence;
  const pair = [photos[selected], photos[(selected + 1) % photos.length]];
  await Promise.all(pair.map(async ([id]) => {
    const preload = new Image();
    preload.src = pictureUrl(id);
    try { await preload.decode(); } catch { /* The visible image retains its alt text if loading fails. */ }
  }));
  if (revision !== sequence) return;
  cards.forEach((frame, index) => {
    const [id, caption, alt] = pair[index];
    const image = frame.querySelector('img');
    image.alt = alt;
    image.src = pictureUrl(id);
    frame.querySelector('figcaption').textContent = caption;
    image.classList.remove('picture-change');
    image.style.setProperty('--nudge', direction < 0 ? '-9px' : '9px');
    requestAnimationFrame(() => {
      if (revision === sequence) image.classList.add('picture-change');
    });
  });
  counter.textContent = String(selected + 1).padStart(2, '0') + ' / ' + photos.length;
  if (manual) announcement.textContent = 'Photo ' + (selected + 1) + ' of ' + photos.length + '. ' + pair[0][1];
  schedule();
}

controls.hidden = false;
document.querySelector('#back').addEventListener('click', () => changePhoto(-1, true));
document.querySelector('#forward').addEventListener('click', () => changePhoto(1, true));
autoButton.addEventListener('click', () => setAutomatic(!autoEnabled));
gallery.addEventListener('focusin', event => {
  if (event.target.matches(':focus-visible') && !gallery.contains(event.relatedTarget)) setAutomatic(false);
});
gallery.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') { hovered = true; schedule(); }
});
gallery.addEventListener('pointerleave', () => { hovered = false; schedule(); });
gallery.addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  changePhoto(event.key === 'ArrowLeft' ? -1 : 1, true);
});
const photoArea = gallery.querySelector('.gallery-pair');
photoArea.addEventListener('touchstart', event => {
  touchOrigin = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });
photoArea.addEventListener('touchcancel', () => { touchOrigin = null; });
photoArea.addEventListener('touchend', event => {
  if (!touchOrigin) return;
  const dx = event.changedTouches[0].clientX - touchOrigin.clientX;
  const dy = event.changedTouches[0].clientY - touchOrigin.clientY;
  touchOrigin = null;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) changePhoto(dx < 0 ? 1 : -1, true);
}, { passive: true });

setAutomatic(autoEnabled);
motionPreference.addEventListener('change', () => setAutomatic(!motionPreference.matches));
document.addEventListener('visibilitychange', schedule);
if ('IntersectionObserver' in window) {
  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    schedule();
  }, { threshold: .35 });
  visibility.observe(photoArea);
  const entrance = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrived');
      entrance.unobserve(entry.target);
    }
  }, { threshold: .12 });
  document.querySelectorAll('.section-heading, .price-intro, .price-info, .area-list, .contact-grid').forEach(block => entrance.observe(block));
} else {
  inView = true;
  schedule();
}
