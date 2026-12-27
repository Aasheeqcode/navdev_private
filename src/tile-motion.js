import {useSiteMotion} from './site-motion.js';
import {useLayoutEffect, useRef} from 'react';

const reduced = '(prefers-reduced-motion: reduce)';
const supported = () => typeof Element.prototype.animate === 'function' &&
  CSS.supports('clip-path', 'path("M0 0H1V1Z")');

// Reveal the actual artwork in square patches. Each step adds another
// diagonal band with scattered edges. No overlay or duplicate text is needed.
export function revealTiles(node, delay = 0) {
  if (!node || !supported() || matchMedia(reduced).matches) return;
  const width = node.offsetWidth, height = node.offsetHeight;
  if (!width || !height) return;
  const type = node.matches('h1,h2,h3');
  const size = type ? Math.max(12, Math.round(parseFloat(getComputedStyle(node).fontSize) * .37), Math.ceil(width/32))
                    : Math.max(16, Math.ceil(Math.max(width,height)/12));
  const steps = 22;
  const bands = Array(steps).fill('');
  const bleed = type ? size : 0;
  for (let y = -bleed; y < height + bleed; y += size) {
    for (let x = -bleed; x < width + bleed; x += size) {
      const noise = Math.sin(x * 12.9898 + y * 78.233 + 1) * 43758.5453;
      const phase = .46 * x / width + .16 * y / height + .38 * (noise - Math.floor(noise));
      const index = Math.max(0, Math.min(steps - 1, Math.floor(phase * steps)));
      bands[index] += 'M'+x+' '+y+'h'+size+'v'+size+'h-'+size+'Z';
    }
  }
  let path = 'M0 0';
  const frames = [{clipPath:'inset(50%)'}];
  for (const band of bands) {
    path += band;
    frames.push({clipPath:'path("' + path + '")'});
  }
  return node.animate(frames, {duration:type ? 630 : 780, delay, fill:'backwards', easing:'steps(22,end)'});
}

export function useCarouselTiles(stageRef, active) {
  const previous = useRef(null);
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const layer = stage.querySelector('.collage-layer.active');
    const outgoing = previous.current;
    previous.current = layer;
    if (!outgoing || outgoing === layer || !supported() || matchMedia(reduced).matches ||
        stage.getBoundingClientRect().bottom <= 0) return;
    // Keep the last photographs visible through the gaps until the new ones settle.
    const animations = [
      outgoing.animate([{opacity:1,visibility:'visible'}, {opacity:1,visibility:'visible',offset:.84},
        {opacity:0,visibility:'hidden'}], {duration:970}),
      stage.closest('.hero').querySelector('.hero-copy')?.animate([{opacity:.55,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:480,easing:'cubic-bezier(.2,.72,.24,1)'}),
    ];
    const bounds = stage.getBoundingClientRect();
    for (const photo of layer.querySelectorAll('.collage-photo')) {
      const rect = photo.getBoundingClientRect();
      if (rect.right < bounds.left || rect.left > bounds.right ||
          rect.bottom < bounds.top || rect.top > bounds.bottom) continue;
      animations.push(revealTiles(photo, Math.max(0,(rect.left - bounds.left)/bounds.width)*145));
    }
    const stop = () => animations.forEach(animation => animation?.cancel());
    const preference = matchMedia(reduced);
    preference.addEventListener('change',stop);
    return () => {
      stop();
      preference.removeEventListener('change',stop);
    };
  },[stageRef,active]);
}

// Mount inside Suspense so the lazy division page is present before observation.
export function PageMotion() {
  useSiteMotion();
  useLayoutEffect(() => {
    document.dispatchEvent(new Event('navdev:ready'));
    // The browser may try to resolve fragments before the lazy page mounts.
    if (!location.hash) return;
    const target=document.getElementById(location.hash.slice(1));
    if (!target) return;
    const frame=requestAnimationFrame(()=>target.scrollIntoView({behavior:'instant',block:'start'}));
    return ()=>cancelAnimationFrame(frame);
  }, []);
  useLayoutEffect(() => {
    const preference = matchMedia(reduced);
    if (preference.matches || !supported() || !window.IntersectionObserver) return;
    const running = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const {target,isIntersecting} of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        const animation = target.matches('img') ? revealTiles(target,60) :
          target.animate([{opacity:.5,translate:'0 14px'},{opacity:1,translate:'0 0'}],
            {duration:560,easing:'cubic-bezier(.2,.72,.24,1)'});
        if (!animation) continue;
        running.add(animation);
        animation.onfinish = () => running.delete(animation);
      }
    }, {rootMargin:'0px 0px -3% 0px'});
    // Class already animates individual words. Let its existing timing lead.
    const targets = document.querySelectorAll(
      'main h2, .gallery-card img, ' +
      '.ps-card-image img, .ps-day-photo img, .ndc-course-photo img, ' +
      '.sp-about-grid figure img, .sp-practice-grid figure img'
    );
    for (const target of targets) {
      if (!target.closest('dialog') && !target.querySelector('.ndc-word')) observer.observe(target);
    }
    const stop = () => {
      observer.disconnect();
      running.forEach(animation => animation.cancel());
      running.clear();
    };
    preference.addEventListener('change',stop);
    return () => {
      stop();
      preference.removeEventListener('change',stop);
    };
  },[]);
  return null;
}
