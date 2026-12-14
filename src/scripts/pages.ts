const page = document.querySelector<HTMLElement>('.inner-page');
if (page) {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const editorial=page.querySelector('.about-refresh,.journal-refresh');
 if(editorial) editorial.querySelectorAll<HTMLElement>('section h2,section h3,section p,section figure,.journal-categories,.about-statistics>div').forEach(el=>{if(!el.closest('[data-page-reveal],dialog,.philosophy-visual'))el.setAttribute('data-page-reveal','');});
 const elements=[...page.querySelectorAll<HTMLElement>('[data-page-reveal]')].filter(el=>!el.closest('.half-photo-hero'));
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('is-visible');else if(entry.boundingClientRect.bottom<0||entry.boundingClientRect.top>innerHeight)entry.target.classList.remove('is-visible');}),{threshold:0,rootMargin:'0px 0px -24px 0px'});
 if(!reduced.matches) elements.forEach(el=>{el.classList.add('reveal-pending');observer.observe(el);});
 const counters=[...page.querySelectorAll<HTMLElement>('.about-statistics strong')];
 const frames=new Map<HTMLElement,number>();
 const totals=new Map(counters.map(el=>[el,el.textContent||'']));
 const counterObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target as HTMLElement;counterObserver.unobserve(el);const original=totals.get(el)!;const match=original.match(/^(\d+)(.*)$/);if(!match||reduced.matches)return;const end=Number(match[1]),suffix=match[2];el.setAttribute('aria-label',original);const start=performance.now();const tick=(now:number)=>{const progress=Math.min(1,(now-start)/1300);el.textContent=Math.round(end*(1-Math.pow(1-progress,3)))+suffix;if(progress<1)frames.set(el,requestAnimationFrame(tick));};frames.set(el,requestAnimationFrame(tick));}),{threshold:.5});
 counters.forEach(el=>counterObserver.observe(el));
 reduced.addEventListener('change',()=>{if(reduced.matches){elements.forEach(el=>el.classList.add('is-visible'));observer.disconnect();counterObserver.disconnect();frames.forEach(cancelAnimationFrame);totals.forEach((text,el)=>el.textContent=text);}});
}


// Center anchored people sections after images and fonts have established their layout.
const centerPeopleSection=()=>{
 if(location.hash!=='#founder'&&location.hash!=='#team')return;
 const section=document.querySelector(location.hash);
 section?.scrollIntoView({block:'center',behavior:'instant'});
};
if(document.readyState==='complete')requestAnimationFrame(centerPeopleSection);
else addEventListener('load',centerPeopleSection,{once:true});
addEventListener('hashchange',centerPeopleSection);

