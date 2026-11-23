(() => {
  const single = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const nav = single('#navigation');
  const toggle = single('.navbtn');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', () => setMenu(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  const modal = single('dialog');
  const article = modal.querySelector('article');
  function show(content) {
    if (!content) return;
    article.replaceChildren(content);
    modal.showModal();
    modal.scrollTop = 0;
    document.body.classList.add('modal-open');
  }
  modal.querySelector('.close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => {
    if (e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
  });
  modal.addEventListener('close', () => {
    article.replaceChildren();
    document.body.classList.remove('modal-open');
  });
  all('[data-open]').forEach(button => button.addEventListener('click', () => {
    show(document.getElementById('detail-' + button.dataset.open)?.content.cloneNode(true));
  }));
  all('[data-dialog]').forEach(button => button.addEventListener('click', () => {
    const fragment = document.getElementById('generic-' + button.dataset.dialog)?.content.cloneNode(true);
    if (!fragment) return;
    const title = button.closest('.packet')?.querySelector('.packet__head')?.textContent;
    if (title) {
      const heading = document.createElement('h2');
      heading.textContent = title;
      fragment.prepend(heading);
    }
    show(fragment);
  }));
  all('.zoom').forEach(button => button.addEventListener('click', () => {
    const image = button.querySelector('img').cloneNode();
    image.classList.add('zoomed');
    show(image);
  }));
  function playVideo(card) {
    const frame = document.createElement('iframe');
    frame.src = card.dataset.video;
    frame.allow = 'fullscreen; encrypted-media; picture-in-picture';
    frame.allowFullscreen = true;
    frame.title = "Azbuka Prazdnika introduction video";
    show(frame);
  }
  all('.pop_video_okno').forEach(card => {
    card.addEventListener('click', () => playVideo(card));
    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {event.preventDefault(); playVideo(card);}
    });
  });
  single('#video_dop')?.addEventListener('click', event => {
    event.preventDefault();
    all('.video_deactive').forEach(block => {
      block.querySelector('iframe').src = block.dataset.video;
      block.hidden = false;
    });
    event.currentTarget.hidden = true;
  });
  all('.show_filter_btn').forEach(button => button.addEventListener('click', () => {
    const kind = button.dataset.type;
    all('.show_filter_btn').forEach(other => other.setAttribute('aria-pressed', String(other === button)));
    all('#mainShow .program').forEach(card => card.hidden = kind !== 'all' && card.dataset[kind] !== '1');
  }));
  function makeRail(track) {
    const slides = [...track.children];
    if (slides.length < 2) return;
    const controls = document.createElement('div');
    controls.className = 'rail-controls';
    const counter = document.createElement('span');
    const arrow = (n,label,symbol) => {
      const b = document.createElement('button');
      b.textContent = symbol;
      b.type = 'button';
      b.setAttribute('aria-label',label);
      b.addEventListener('click', () => move(n));
      return b;
    };
    let current = 0;
    const previous = arrow(-1,"Previous",'‹'), next = arrow(1,"Next",'›');
    function move(delta) {
      let target = current + delta;
      if (target >= slides.length || (delta > 0 && next.disabled)) target = 0;
      target = Math.max(0, target);
      const distance = slides[target].getBoundingClientRect().left - slides[0].getBoundingClientRect().left;
      track.scrollTo({left: distance, behavior: reduced.matches ? 'instant' : 'smooth'});
    }
    const update = () => {
      const x = track.getBoundingClientRect().left;
      current = slides.reduce((best,el,index) => Math.abs(el.getBoundingClientRect().left - x) < Math.abs(slides[best].getBoundingClientRect().left - x) ? index : best, 0);
      previous.disabled = track.scrollLeft < 4;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      counter.textContent = (current + 1) + ' / ' + slides.length;
    };
    controls.append(counter, previous, next);
    track.after(controls);
    let queued = false;
    track.addEventListener('scroll', () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {queued = false; update();});
    },{passive:true});
    new ResizeObserver(update).observe(track);
    update();
    if (track.id !== 'slider2') return;
    const pause = document.createElement('button');
    pause.type = 'button';
    pause.textContent = 'Ⅱ';
    pause.setAttribute('aria-label',"Pause photo auto-scrolling");
    pause.setAttribute('aria-pressed','false');
    controls.insertBefore(pause,previous);
    let paused = false, visible = false;
    pause.addEventListener('click', () => {
      paused = !paused;
      pause.textContent = paused ? '▷' : 'Ⅱ';
      pause.setAttribute('aria-pressed',String(paused));
      pause.setAttribute('aria-label',paused ? "Continue autoscrolling photos" : "Pause photo auto-scrolling");
    });
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; },{threshold:.5}).observe(track);
    setInterval(() => {
      if (visible && !paused && !reduced.matches && !document.hidden && !modal.open && !track.parentElement.matches(':hover,:focus-within')) move(1);
    },5500);
  }
  all('.slider__dress,.slider__pic,.ms-center-slider').forEach(makeRail);
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {entry.target.classList.add('in-view'); reveal.unobserve(entry.target);}
    }));
    all('main>section').forEach(section => reveal.observe(section));
  }
})();
const countdown=document.querySelector('#timer[data-end]');
if(countdown){
  const end=Date.parse(countdown.dataset.end);
  function updateCountdown(){
    const minutes=Math.ceil((end-Date.now())/60000);
    if(minutes<=0){countdown.parentElement.textContent="The promotional period stated on the original page expired on November 22, 2026.";return false;}
    countdown.textContent=Math.floor(minutes/1440)+" days "+Math.floor((minutes%1440)/60)+" h "+(minutes%60)+" min";
    return true;
  }
  if(updateCountdown()){const interval=setInterval(()=>{if(!updateCountdown())clearInterval(interval)},60000);}
}
