const home = document.querySelector<HTMLElement>('.home-page');
if (home) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  // Replay entrances when content re-enters from either scroll direction.
  document.querySelectorAll<HTMLElement>('.trust-top, .logo-window, .project-gallery, .process-journey, .footer-top').forEach(el=>el.setAttribute('data-reveal',''));
  const reveals = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting) entry.target.classList.add('is-visible');
      else if(!entry.target.contains(document.activeElement)) entry.target.classList.remove('is-visible');
    });
  },{threshold:0});
  if (!reduced.matches) reveals.forEach(el=>{el.classList.add('reveal-pending');observer.observe(el);});

  const hero=home.querySelector<HTMLElement>('[data-hero]')!;
  const slides=[...hero.querySelectorAll<HTMLElement>('[data-slide]')];
  let current=0;
  let playing=!reduced.matches;
  let timer:ReturnType<typeof setTimeout>|undefined;
  let inView=true;
  const schedule=()=>{
    clearTimeout(timer);
    const active=playing&&inView&&!document.hidden&&!hero.contains(document.activeElement);
    hero.classList.toggle('is-playing',active);
    if(active)timer=setTimeout(()=>{
      current=(current+1)%slides.length;
      slides.forEach((slide,i)=>{slide.classList.toggle('is-active',i===current);slide.setAttribute('aria-hidden',String(i!==current));});
      schedule();
    },8500);
  };
  hero.addEventListener('focusin',schedule);
  hero.addEventListener('focusout',()=>setTimeout(schedule,0));
  document.addEventListener('visibilitychange',schedule);
  new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;schedule();},{threshold:.15}).observe(hero);
  schedule();

  // Cursor-led project cards. Touch, dots, and keyboard remain equivalent controls.
  const gallery=home.querySelector<HTMLElement>('[data-project-gallery]');
  if(gallery){
    const cards=[...gallery.querySelectorAll<HTMLElement>('[data-gallery-card]')];
    const dots=[...gallery.querySelectorAll<HTMLButtonElement>('[data-gallery-dot]')];
    
    const stage=gallery.querySelector<HTMLElement>('.project-stage')!;
    let selected=0;
    let direction=0;
    let hoverTimer:ReturnType<typeof setTimeout>|undefined;
    let down:{x:number,y:number}|null=null;
    let swiped=false;
    const stopCursor=()=>{clearTimeout(hoverTimer);direction=0;gallery.removeAttribute('data-cursor-direction');};
    gallery.classList.add('is-enhanced');
    const showProject=(index:number)=>{
      selected=(index+cards.length)%cards.length;
      cards.forEach((card,i)=>{
        card.dataset.position=i===selected?'center':i===(selected+1)%cards.length?'next':'previous';
        card.inert=i!==selected;card.setAttribute('aria-hidden',String(i!==selected));
      });
      dots.forEach((dot,i)=>dot.setAttribute('aria-pressed',String(i===selected)));
    };
    const scheduleCursor=(delay:number)=>{
      clearTimeout(hoverTimer);
      if(!direction||down||document.hidden)return;
      hoverTimer=setTimeout(()=>{
        if(!direction||down||document.hidden)return;
        showProject(selected+direction);
        if(!reduced.matches)scheduleCursor(1500);
      },delay);
    };
    stage.addEventListener('pointermove',event=>{
      if(event.pointerType!=='mouse'||down)return;
      const rect=stage.getBoundingClientRect();
      const ratio=(event.clientX-rect.left)/rect.width;
      const nextDirection=ratio<.27?-1:ratio>.73?1:0;
      if(nextDirection===direction)return;
      stopCursor();direction=nextDirection;
      if(direction){gallery.dataset.cursorDirection=direction<0?'previous':'next';scheduleCursor(350);}
    });
    stage.addEventListener('pointerleave',stopCursor);
    gallery.addEventListener('focusin',stopCursor);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stopCursor();});
    dots.forEach((dot,i)=>dot.addEventListener('click',()=>{stopCursor();showProject(i);}));
    gallery.addEventListener('keydown',event=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      event.preventDefault();stopCursor();
      if((event.target as HTMLElement).closest('[data-gallery-card]'))gallery.focus({preventScroll:true});
      showProject(event.key==='Home'?0:event.key==='End'?cards.length-1:selected+(event.key==='ArrowRight'?1:-1));
    });
    gallery.addEventListener('pointerdown',event=>{stopCursor();down={x:event.clientX,y:event.clientY};swiped=false;});
    gallery.addEventListener('pointerup',event=>{
      if(!down)return;
      const dx=event.clientX-down.x,dy=event.clientY-down.y;down=null;
      if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5){swiped=true;showProject(selected+(dx<0?1:-1));}
    });
    gallery.addEventListener('pointercancel',()=>{down=null;stopCursor();});
    gallery.addEventListener('dragstart',event=>event.preventDefault());
    gallery.addEventListener('click',event=>{if(swiped){event.preventDefault();swiped=false;}},true);
    showProject(0);
  }

  // The process follows the reference's centered, expanding circular timeline.
  const journey=home.querySelector<HTMLElement>('[data-process-journey]');
  if(journey){
    const stops=[...journey.querySelectorAll<HTMLButtonElement>('[data-step]')];
    const details=[...journey.querySelectorAll<HTMLElement>('[data-step-detail]')];
    let active=0;
    journey.classList.add('is-enhanced');
    const showStep=(index:number)=>{
      active=(index+stops.length)%stops.length;
      stops.forEach((stop,i)=>{
        let offset=(i-active+stops.length)%stops.length;
        if(offset>2)offset-=stops.length;
        stop.style.setProperty('--offset',String(offset));
        stop.dataset.distance=String(Math.abs(offset));
        stop.hidden=false;
        stop.setAttribute('aria-hidden',String(Math.abs(offset)>1));
        stop.inert=Math.abs(offset)>1;
        stop.setAttribute('aria-pressed',String(i===active));
      });
      details.forEach((detail,i)=>{detail.hidden=i!==active;});
    };
    stops.forEach((stop,i)=>stop.addEventListener('click',()=>showStep(i)));
    journey.querySelector('[data-step-prev]')?.addEventListener('click',()=>showStep(active-1));
    journey.querySelector('[data-step-next]')?.addEventListener('click',()=>showStep(active+1));
    journey.addEventListener('keydown',event=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      event.preventDefault();showStep(event.key==='Home'?0:event.key==='End'?stops.length-1:active+(event.key==='ArrowRight'?1:-1));stops[active].focus({preventScroll:true});
    });
    showStep(0);
  }

  const logoWindow=home.querySelector<HTMLElement>('[data-logo-window]')!;
  let logosPlaying=!reduced.matches;
  new IntersectionObserver(entries=>logoWindow.classList.toggle('is-out-of-view',!entries[0].isIntersecting)).observe(logoWindow);
  const updateLogos=()=>logoWindow.classList.toggle('is-playing',logosPlaying);
  updateLogos();

  const services=[...home.querySelectorAll<HTMLAnchorElement>('[data-service-index]')];
  const serviceImages=[...home.querySelectorAll<HTMLElement>('[data-service-image]')];
  services.forEach((row,index)=>{
    const activate=()=>{services.forEach((r,i)=>r.classList.toggle('is-active',i===index));serviceImages.forEach((img,i)=>{img.classList.toggle('is-active',i===index);img.setAttribute('aria-hidden',String(i!==index));});home.querySelector<HTMLElement>('[data-service-number]')!.textContent=`0${index+1} / 04`;home.querySelector<HTMLElement>('[data-service-name]')!.textContent=row.querySelector('h3')!.textContent;};
    row.addEventListener('pointerenter',activate);row.addEventListener('focus',activate);
  });
  reduced.addEventListener('change',()=>{if(reduced.matches){playing=false;logosPlaying=false;reveals.forEach(el=>el.classList.add('is-visible'));observer.disconnect();schedule();updateLogos();}});
}
