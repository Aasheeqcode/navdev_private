// Four notebooks: lift only the selected volume, using its fixed resting centre.
const {Cam, fit, proj, facing, rings, prism, seg, rrect, poly, ringAt, mk, tween, tset, tval, tdone, disposer, pointer, register, clamp} = HL;
function mount({stage,svg,read},value){
 const bag=disposer(), C=Cam(45,.50,1.62);
 const books=[{x:0,y:12,z:0},{x:40,y:-7,z:6},{x:80,y:6,z:12},{x:120,y:18,z:3}];
 const W=35,D=60, TH=11;
 fit(C,[[0,-7,0],[155,78,0],[155,-7,TH+32],[0,78,TH+32]],200,160);
 const P=proj(C),front=facing(C);
 const labels=['class','school','sports','foundation'];
 const group=mk('g',{},svg);
 const parts=books.map((b,i)=>{
  const [outer,crease]=rings(b.x,b.y,b.x+W,b.y+D,3,1.1);
  const [pages,pageInset]=rings(b.x+1.7,b.y+1.5,b.x+W-1.5,b.y+D-1.5,2,0.7);
  const g=mk('g',{},group),bottom=mk('path',{class:'sil'},g),body=mk('path',{class:'sil'},g),top=mk('path',{class:'sil'},g),fold=mk('path',{class:'nf lo'},g),pageLines=mk('path',{class:'nf lo'},g);
  return {b,i,g,outer,crease,pages,pageInset,bottom,body,top,fold,pageLines,pin:P(b.x+W/2,b.y+D/2,b.z+TH),lift:tween(0)};
 });
 function draw(o,add){
  const z=o.b.z+add,{b}=o;
  const bottom=prism(P,front,o.outer,o.crease,z,z+1.8);
  const body=prism(P,front,o.pages,o.pageInset,z+1.8,z+TH-1.8);
  const top=prism(P,front,o.outer,o.crease,z+TH-1.8,z+TH);
  o.bottom.setAttribute('d',bottom.sil);
  o.body.setAttribute('d',body.sil);
  o.top.setAttribute('d',top.sil);
  o.fold.setAttribute('d',top.crease+seg(P(b.x+5,b.y+5,z+TH),P(b.x+5,b.y+D-5,z+TH)));
  o.pageLines.setAttribute('d',[4,6,8].map(v=>seg(P(b.x+W-1.5,b.y+5,z+v),P(b.x+W-1.5,b.y+D-5,z+v))).join(''));
 }
 let active=-1, amount=value;
 const select=a=>{
  if(a===active)return;
  active=a;const now=performance.now();
  parts.forEach(o=>{
   tset(o.lift,o.i===a?clamp(amount,8,30):0,now,Math.abs(o.i-Math.max(0,a))*35);
   o.top.classList.toggle('hi',o.i===(a<0?2:a));
  });
  read.textContent=a<0?'rest':labels[a]; clock.wake();
 };
 parts.forEach(o=>{draw(o,0);o.top.classList.toggle('hi',o.i===2)});
 const clock=register(stage,(_dt,now)=>{
  let moving=false;
  parts.forEach(o=>{draw(o,tval(o.lift,now));if(!tdone(o.lift,now))moving=true});
  return moving;
 });
 bag.add(clock.unregister);
 bag.add(pointer(stage,{move:([x,y])=>{
  let best=-1,dist=Infinity;
  parts.forEach(o=>{const d=Math.hypot(x-o.pin[0],y-o.pin[1]);if(d<dist){dist=d;best=o.i}});
  select(dist<62?best:-1);
 },leave:()=>select(-1)}));
 bag.add(()=>svg.replaceChildren());
 return {set:v=>{amount=v;if(active>=0){const a=active;active=-2;select(a)}},destroy:bag.dispose};
}
hairline({name:'programmes',means:'Four notebooks represent NavDev’s programmes; the notebook nearest the pointer lifts from its resting place.',rules:[1,2,3,4,5,7,9],range:[8,18,30],tour:[[105,135],[180,135],[275,174],null],mount});
