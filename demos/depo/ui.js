(()=> {
 const nav = document.querySelector('nav'), menu = document.querySelector('.menubtn'), groups = [...nav.querySelectorAll('.navgroup')];
 const current = location.pathname.split('/').pop() || 'index.html';
 nav.querySelectorAll('a').forEach(a => { if(a.getAttribute('href')===current) a.setAttribute('aria-current','page'); });
 function setGroup(group, open) {
   group.classList.toggle('open',open);
   group.querySelector('.subtoggle')?.setAttribute('aria-expanded',String(open));
 }
 function closeGroups(except) { groups.forEach(g=>{if(g!==except)setGroup(g,false)}); }
 groups.forEach(group=>{
   const toggle=group.querySelector('.subtoggle');
   if(!toggle)return;
   toggle.addEventListener('click',()=>{const open=!group.classList.contains('open');closeGroups(group);setGroup(group,open)});
   group.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse' && innerWidth>740){closeGroups(group);setGroup(group,true)}});
   group.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse' && innerWidth>740 && !group.contains(document.activeElement))setGroup(group,false)});
   group.addEventListener('focusout',e=>{if(!group.contains(e.relatedTarget))setGroup(group,false)});
 });
 menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('mopen'))));
 document.addEventListener('click',e=>{if(!nav.contains(e.target))closeGroups()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const g=document.activeElement?.closest('.navgroup.open');closeGroups();if(g)g.querySelector('.subtoggle')?.focus();else if(nav.classList.contains('mopen')){menu.click();menu.focus()}}});
 const slides=document.querySelector('.slides');
 document.querySelectorAll('[data-slide]').forEach(b=>b.addEventListener('click',()=>{
  const children=[...slides.children];const current=children.reduce((best,el)=>Math.abs(el.getBoundingClientRect().left-slides.getBoundingClientRect().left)<Math.abs(best.getBoundingClientRect().left-slides.getBoundingClientRect().left)?el:best);
  const i=(children.indexOf(current)+Number(b.dataset.slide)+children.length)%children.length;slides.scrollTo({left:children[i].offsetLeft-children[0].offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }));
 const light=document.querySelector('#light'),works=[...document.querySelectorAll('.work')];let selected=0;
 function renderWork(i){selected=(i+works.length)%works.length;const w=works[selected];light.querySelector('img').src=w.querySelector('img').src;light.querySelector('img').alt=w.dataset.caption;light.querySelector('p').textContent=w.dataset.caption}
 works.forEach((button,i)=>button.addEventListener('click',()=>{renderWork(i);light.showModal()}));
 if(light){light.querySelector('.close').onclick=()=>light.close();light.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>renderWork(selected+Number(b.dataset.step)));light.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')renderWork(selected-1);if(e.key==='ArrowRight')renderWork(selected+1)});light.addEventListener('click',e=>{if(e.target===light){const r=light.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)light.close()}})}
 if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.catcard,.product,.work,.sectiontop').forEach(el=>observer.observe(el))}
})();

(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let destination = null;
  let lastWheel = 0;
  const reset = () => { destination = null; };
  window.addEventListener('pointerdown', reset, {passive:true});
  window.addEventListener('keydown', reset);
  window.addEventListener('wheel', event => {
    const delta = event.deltaY;
    const notch = event.deltaMode === 1 || (event.deltaMode === 0 && Math.abs(delta) >= 100 &&
      (delta % 100 === 0 || delta % 120 === 0));
    if (!notch || !delta || event.defaultPrevented || !event.cancelable || reduced.matches ||
        event.ctrlKey || event.shiftKey || event.deltaX || document.querySelector('dialog[open]') ||
        event.target.closest?.('select,textarea,nav,.slides')) {
      reset();
      return;
    }
    const now = performance.now();
    const start = destination !== null && now - lastWheel < 200 ? destination : scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    destination = Math.max(0, Math.min(max, start + delta * (event.deltaMode === 1 ? 22 : 1)));
    lastWheel = now;
    event.preventDefault();
    window.scrollTo({top:destination, behavior:'smooth'});
  }, {passive:false});
})();
