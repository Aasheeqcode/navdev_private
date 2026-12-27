import {useEffect,useRef,useImperativeHandle} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {Draggable} from 'gsap/Draggable';
import {InertiaPlugin} from 'gsap/InertiaPlugin';

gsap.registerPlugin(ScrollTrigger,Draggable,InertiaPlugin);

// The stage is the viewport; the moving world is a separate plane. The copy,
// nav, CTA and normal page scroll stay outside the draggable plane.
export function useHeroCollage(canvasRef,active,touchExplore,onExplore){
  const controls=useRef({});
  const touch=useRef(touchExplore);touch.current=touchExplore;
  const explore=useRef(onExplore);explore.current=onExplore;
  useEffect(()=>{
    const stage=canvasRef.current;
    if(!stage)return;
    const world=stage.querySelector('.collage-world'),hero=stage.closest('.hero');
    if(!world)return;
    const fine=matchMedia('(pointer: fine)'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
    const dimensions=()=>({minX:-stage.clientWidth*.94,maxX:stage.clientWidth*.94,minY:-stage.clientHeight*.84,maxY:stage.clientHeight*.84});
    const current=()=>({x:Number(gsap.getProperty(world,'x')),y:Number(gsap.getProperty(world,'y'))});
    const indicator=()=>{
      const b=dimensions(),{x,y}=current();
      const px=gsap.utils.clamp(0,100,(b.maxX-x)/(b.maxX-b.minX)*100);
      const py=gsap.utils.clamp(0,100,(b.maxY-y)/(b.maxY-b.minY)*100);
      hero.style.setProperty('--map-x',px+'%');hero.style.setProperty('--map-y',py+'%');
      stage.dataset.panX=x.toFixed(1);stage.dataset.panY=y.toFixed(1);
      hero.classList.toggle('world-panned',Math.abs(x)>12||Math.abs(y)>12);
    };
    gsap.set(world,{x:0,y:0});
    const drag=Draggable.create(world,{
      type:'x,y',trigger:stage,bounds:dimensions(),inertia:!reduce.matches,
      edgeResistance:.88,dragResistance:.05,throwResistance:1000,
      minDuration:.18,maxDuration:1.5,allowNativeTouchScrolling:false,dragClickables:false,
      zIndexBoost:false,cursor:'grab',activeCursor:'grabbing',
      onDragStart(){explore.current?.();stage.classList.add('is-dragging');},
      onDrag:indicator,onThrowUpdate:indicator,onThrowComplete:indicator,
      onDragEnd(){stage.classList.remove('is-dragging');indicator();}
    })[0];
    stage.dataset.drag='ready';
    function syncTouch(){
      const enabled=fine.matches||touch.current;
      if(enabled){drag.enable();stage.style.touchAction='none'}
      else{drag.disable();stage.style.touchAction='pan-y'}
      stage.dataset.drag=enabled?'ready':'touch-wait';
    }
    function moveTo(x,y,duration=.45){
      const b=dimensions();
      drag.tween?.kill();gsap.killTweensOf(world);
      gsap.to(world,{x:gsap.utils.clamp(b.minX,b.maxX,x),y:gsap.utils.clamp(b.minY,b.maxY,y),duration:reduce.matches?0:duration,ease:'power3.out',onUpdate:indicator,onComplete:()=>{drag.update(true);indicator()}});
    }
    function pan(x,y,duration=.45){const now=current();explore.current?.();moveTo(now.x+x*stage.clientWidth,now.y+y*stage.clientHeight,duration)}
    function reset(){moveTo(0,0)}
    function key(e){
      if(e.target!==stage)return;
      const steps={ArrowLeft:[.28,0],ArrowRight:[-.28,0],ArrowUp:[0,.28],ArrowDown:[0,-.28]};
      if(steps[e.key]){e.preventDefault();pan(...steps[e.key]);}
      else if(e.key==='Home'){e.preventDefault();reset();}
    }
    function wheel(e){
      if(!fine.matches)return;
      const horizontal=e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)*1.25;
      if(!horizontal)return;
      e.preventDefault();const now=current();explore.current?.();
      moveTo(now.x-(e.shiftKey?e.deltaY:e.deltaX),now.y-e.deltaY*(e.shiftKey?0:.3),.24);
    }
    function resize(){drag.applyBounds(dimensions());indicator()}
    const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(resize):null;
    ro?.observe(stage);
    const reduced=()=>{drag.vars.inertia=!reduce.matches;if(reduce.matches)drag.tween?.kill();indicator()};
    stage.addEventListener('keydown',key);stage.addEventListener('wheel',wheel,{passive:false});
    fine.addEventListener('change',syncTouch);reduce.addEventListener('change',reduced);
    controls.current={reset,pan,syncTouch};
    syncTouch();indicator();
    return ()=>{
      stage.removeEventListener('keydown',key);stage.removeEventListener('wheel',wheel);
      fine.removeEventListener('change',syncTouch);reduce.removeEventListener('change',reduced);
      ro?.disconnect();drag.kill();gsap.killTweensOf(world);
      stage.style.removeProperty('touch-action');stage.classList.remove('is-dragging');delete stage.dataset.drag;
      controls.current={};
    };
  },[canvasRef]);
  useEffect(()=>controls.current.syncTouch?.(),[touchExplore]);

  // A single scrubbed tween applies depth only to the images in the current
  // visible programme. It never competes with the world's drag transform.
  useEffect(()=>{
    const stage=canvasRef.current;if(!stage)return;
    const hero=stage.closest('.hero'),mm=gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      const images=[...stage.querySelectorAll('.collage-layer.active .collage-photo img')];
      stage.dataset.engine='gsap';
      gsap.fromTo(images,{scale:1.06,yPercent:0},{scale:1.115,yPercent:i=>(i%3-1)*4,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:.75}});
      return ()=>delete stage.dataset.engine;
    });
    return ()=>mm.revert();
  },[canvasRef,active]);
  return {reset:()=>controls.current.reset?.(),pan:(x,y)=>controls.current.pan?.(x,y)};
}

// React 19 passes ref as a prop. The collage remains visible while GSAP loads.
export default function HeroMotion({ref,canvas,active,touchExplore,onExplore}){
 const controls=useHeroCollage(canvas,active,touchExplore,onExplore);
 useImperativeHandle(ref,()=>controls,[controls]);
 return null;
}
