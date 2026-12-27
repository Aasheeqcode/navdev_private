import {useLayoutEffect} from 'react';

const media = '.gallery-card, .finder-images, .ps-card-image, .ps-day-photo, .ndc-course-photo, .sp-practice-grid figure, .sp-about-grid figure';
const controls = '.nav-trial, .button, .ps-action, .sp-action, .ndc-btn, .gallery-controls button, .film-trigger';

export function useSiteMotion(){
  useLayoutEffect(()=>{
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const fine = matchMedia('(hover:hover) and (pointer:fine)');
    const hero = document.querySelector('.collage-hero');
    const stage = hero?.querySelector('.collage-stage');
    const menus = '.nav-shell:not(.group-bar), .ndc-nav, .ps-navbar, .sp-nav';
    const menu = document.querySelector(menus);
    function escape(event){
      if(event.key !== 'Escape' || document.querySelector('dialog[open]')) return;
      const toggle = menu?.querySelector('button[aria-expanded="true"]');
      if(toggle){toggle.click();toggle.focus();}
    }
    function outside(event){
      if(menu && !menu.contains(event.target)) menu.querySelector('button[aria-expanded="true"]')?.click();
    }
    let current, frame, x, y;
    function reset(){
      if(!current) return;
      current.style.removeProperty('--pointer-x');
      current.style.removeProperty('--pointer-y');
      current = null;
    }
    function paint(){
      frame = 0;
      if(!current) return;
      const rect=current.getBoundingClientRect();
      const range=current===stage ? 20 : current.matches(media) ? 8 : 4;
      current.style.setProperty('--pointer-x', ((x-rect.left)/rect.width-.5)*range+'px');
      current.style.setProperty('--pointer-y', ((y-rect.top)/rect.height-.5)*range+'px');
    }
    function move(event){
      if(!fine.matches || reduced.matches || event.pointerType==='touch') return;
      const target=event.target.closest(media+', '+controls+', .collage-stage');
      if(target!==current){reset();current=target;}
      x=event.clientX;y=event.clientY;
      if(current && !frame) frame=requestAnimationFrame(paint);
    }
    if(!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.target===hero) {
          hero.classList.toggle('orbit-offscreen',!entry.isIntersecting);
          continue;
        }
        if(!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if(!reduced.matches) entry.target.classList.add('arrived');
      }
    },{rootMargin:'0px 0px -5% 0px'});
    if(hero) observer.observe(hero);
    document.querySelectorAll('.branch, .news-card, .ps-section article, .sp-practice-grid article, .sp-news-card, .navdev-footer .footer-lead, .ndc-enquiry form, .contact-grid label').forEach(node=>{
      const order=Array.prototype.indexOf.call(node.parentNode.children,node);
      node.style.setProperty('--enter-delay', Math.min(order,4)*65+'ms');
      observer.observe(node);
    });
    document.addEventListener('pointermove',move,{passive:true});
    document.addEventListener('pointerdown',outside);
    document.addEventListener('keydown',escape);
    document.documentElement.addEventListener('pointerleave',reset);
    reduced.addEventListener('change',reset);
    return ()=>{
      observer.disconnect();cancelAnimationFrame(frame);reset();
      document.removeEventListener('pointermove',move);
      document.removeEventListener('pointerdown',outside);
      document.removeEventListener('keydown',escape);
      document.documentElement.removeEventListener('pointerleave',reset);
      reduced.removeEventListener('change',reset);
    };
  },[]);
}
