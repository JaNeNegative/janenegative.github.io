const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const root = document.scrollingElement;
const cover = document.querySelector('.cover');
const advantages = [...document.querySelectorAll('.adv-story article')];
const priceStory = document.querySelector('.price-story');
const priceStage = priceStory.querySelector('.price-stage');
const prices = [...priceStage.querySelectorAll('article')];
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
document.documentElement.classList.add('motion-ready');

let sceneFrame = 0;
function paintScenes() {
  sceneFrame = 0;
  const height = window.innerHeight;
  const rect = cover.getBoundingClientRect();
  const shift = reducedMotion.matches ? 0 : clamp(-rect.top, 0, rect.height) * .24;
  cover.style.setProperty('--hero-shift', shift + 'px');
  for (const card of advantages) {
    const reveal = reducedMotion.matches ? 1 : clamp((height * .92 - card.getBoundingClientRect().top) / (height * .34), 0, 1);
    card.style.setProperty('--reveal', reveal.toFixed(3));
  }
  const pinned = getComputedStyle(priceStage).position === 'sticky';
  const distance = priceStory.offsetHeight - priceStage.offsetHeight;
  const progress = pinned && distance > 0 ? clamp(-priceStory.getBoundingClientRect().top / distance, 0, 1) : 1;
  priceStage.style.setProperty('--mark', (pinned ? 12.5 + progress * 75 : 100) + '%');
  prices.forEach((price, index) => price.classList.toggle('current', pinned && index === Math.round(progress * (prices.length - 1))));
}
function scheduleScenes() {
  if (!sceneFrame) sceneFrame = requestAnimationFrame(paintScenes);
}
window.addEventListener('scroll', scheduleScenes, {passive: true});
window.addEventListener('resize', scheduleScenes);
new ResizeObserver(scheduleScenes).observe(document.body);
scheduleScenes();

// One destination per wheel gesture. Native touch, pinch and keyboard input
// can interrupt it immediately, including while the user is inside a rail.
let glide;
let wheelFrame = 0;
function stopGlide() {
  cancelAnimationFrame(wheelFrame);
  glide = null;
}
function advance(now) {
  if (!glide) return;
  const {node, horizontal, target, lastTime, lastPosition} = glide;
  const position = horizontal ? node.scrollLeft : node.scrollTop;
  if (Math.abs(position - lastPosition) > 2) return stopGlide();
  const fraction = 1 - Math.exp(-clamp(now - lastTime, 8, 48) / 68);
  const remaining = target - position;
  const step = Math.abs(remaining) <= 1 ? target : position + Math.sign(remaining) * Math.max(1, Math.abs(remaining) * fraction);
  node.scrollTo(horizontal ? {left: step, behavior: 'instant'} : {top: step, behavior: 'instant'});
  if (step === target) return stopGlide();
  glide.lastTime = now;
  glide.lastPosition = horizontal ? node.scrollLeft : node.scrollTop;
  wheelFrame = requestAnimationFrame(advance);
}
function move(node, horizontal, delta) {
  const position = horizontal ? node.scrollLeft : node.scrollTop;
  const max = horizontal ? node.scrollWidth - node.clientWidth : node.scrollHeight - node.clientHeight;
  const continuing = glide?.node === node && glide.horizontal === horizontal;
  const start = continuing && Math.sign(glide.target - position) === Math.sign(delta) ? glide.target : position;
  const target = clamp(start + delta, 0, max);
  if (Math.abs(target - position) < .5) return false;
  if (reducedMotion.matches) {
    node.scrollTo({left: target, behavior: 'instant'});
  } else if (continuing) {
    glide.target = target;
  } else {
    stopGlide();
    glide = {node, horizontal, target, lastPosition: position, lastTime: performance.now()};
    wheelFrame = requestAnimationFrame(advance);
  }
  return true;
}
window.addEventListener('wheel', event => {
  if (event.ctrlKey || event.metaKey || event.defaultPrevented || !event.cancelable ||
      document.querySelector('dialog[open]') || event.target.closest('input, select, textarea, iframe')) return;
  const rail = event.target.closest('.rail');
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
  const lateral = Math.abs(event.deltaX) > Math.abs(event.deltaY);
  const delta = (lateral ? event.deltaX : event.deltaY) * unit;
  if (rail && move(rail, true, delta)) {
    event.preventDefault();
  } else if (!lateral && !event.shiftKey && !reducedMotion.matches && move(root, false, delta)) {
    event.preventDefault();
  }
}, {passive: false});
for (const event of ['pointerdown', 'touchstart', 'keydown']) {
  window.addEventListener(event, stopGlide, {passive: true, capture: true});
}
reducedMotion.addEventListener('change', () => { stopGlide(); scheduleScenes(); });

// main.js opens the native dialog first, so its final bounds are measurable.
const photoDialog = document.querySelector('#viewer');
photoDialog.setAttribute('aria-label', "Enlarged image");
document.querySelectorAll('.zoom').forEach(link => {
  link.addEventListener('click', () => {
    if (link.closest('#works')) photoDialog.querySelector('p').textContent = '';
    if (reducedMotion.matches || !photoDialog.open) return;
    const from = link.getBoundingClientRect();
    const to = photoDialog.getBoundingClientRect();
    const x = from.left + from.width / 2 - to.left - to.width / 2;
    const y = from.top + from.height / 2 - to.top - to.height / 2;
    const scale = Math.min(1, from.width / to.width, from.height / to.height);
    photoDialog.animate([
      {transform: `translate(${x}px, ${y}px) scale(${scale})`, opacity: .5},
      {transform: 'none', opacity: 1}
    ], {duration: 340, easing: 'cubic-bezier(.2,.75,.25,1)'});
  });
});
