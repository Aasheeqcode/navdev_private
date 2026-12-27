import {programmes,gallery,athletes,sports} from './content';
export const names=['Class','Preschool','Sports','Foundation'];
export const slides=[
 {id:'group',label:'NavDev',title:'One childhood.',line:'A world of possibilities.',desc:'Find preschool, tuition, sports and school support for your child.',hero:[programmes[1].hero[2],programmes[2].hero[1],programmes[0].hero[2]],photo:programmes[0].photo},
 ...programmes.map((p,i)=>({...p,label:names[i],title:['Curiosity becomes confidence.','Little steps. Big discoveries.','More than a game.','A chance to learn.'][i],desc:['Explore school tuition, exam preparation, robotics and coding.','Explore a preschool day filled with stories, play and discovery.','Try football, tennis, chess or kabaddi with a coach.','Help children stay in school with books, uniforms and support for fees.'][i]}))
];
export const tamilSlides=[
 ['ஒரு குழந்தைப் பருவம்.','எண்ணற்ற வாய்ப்புகள்.','ஆரம்பக் கல்வி, பயிற்சி வகுப்புகள், விளையாட்டு மற்றும் சமூக ஆதரவு.'],
 ['ஆர்வம் தரும் நம்பிக்கை.','','கணிதம், அறிவியல், நிரலாக்கம் மற்றும் ஆங்கிலப் பயிற்சி.'],
 ['சிறிய அடிகள். பெரிய கண்டுபிடிப்புகள்.','','கதைகள் மற்றும் விளையாட்டுகள் வழியாகக் கற்போம்.'],
 ['விளையாட்டைத் தாண்டி.','','கால்பந்து, டென்னிஸ், சதுரங்கம் மற்றும் கபடி மூலம் குழு உணர்வை வளர்ப்போம்.'],
 ['வாய்ப்புகள் மாற்றத்தைத் தரும்.','','குழந்தைகளின் கல்வி, உணவு மற்றும் பள்ளிப் பொருட்களுக்கு உதவுங்கள்.']
];
 const extras=[
  [['imgCarouselAnnualDayParentsInTheFrontRow','Community day'],['imgCarouselLibraryHourGrade4','Library hour'],['imgCarouselFoundationMealDrive','Community meal']],
  [['imgCarouselFoundersFirstEveningClass','Evening class'],['imgCarouselLibraryHourGrade4','Library hour'],['imgCarouselAnnualDayParentsInTheFrontRow','Community day']],
  [['imgCarouselLibraryHourGrade4','Learning together'],['imgCarouselAnnualDayParentsInTheFrontRow','Family day'],['imgCarouselFoundersFirstEveningClass','NavDev community']],
  [['imgCarouselASaturdayOnTheFootballGround','Football ground'],['imgBarKabaddi','Kabaddi'],['imgBarSaniaMirza','Tennis inspiration']],
  [['imgCarouselFoundationMealDrive','Community meal drive'],['imgCarouselAnnualDayParentsInTheFrontRow','Families together'],['imgCarouselLibraryHourGrade4','Learning and opportunity']]
 ];
 function collageFor(p,index){
  return [...p.hero,[p.photo,p.heading],...extras[index]];
 }
 function worldTiles(p,index){
   const primary=new Set(collageFor(p,index).map(v=>v[0]));
   const all=[...programmes.flatMap(item=>[...item.hero,[item.photo,item.heading]]),...gallery,...athletes.map(item=>[item[1],item[0]]),...sports.filter(item=>item.photo).map(item=>[item.photo,item.name])];
   const pool=[...new Map(all.filter(v=>!primary.has(v[0])).map(v=>[v[0],v])).values()];
   const sectors=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]];
   const variants=[[12,7,25,35,-3],[52,25,20,44,3],[25,67,31,29,-2]];
   return sectors.flatMap(([x,y],n)=>variants.map(([tx,ty,w,h,rot],j)=>{
     const item=pool[(n*3+j+index*5)%pool.length];
     return {item,key:n+'-'+j,left:x*100+tx+(n%2)*3,top:y*100+ty,width:w,height:h,rot};
   }));
 }

// The collage geometry is static across renders.
export const layouts=slides.map((slide,index)=>({photos:collageFor(slide,index),tiles:worldTiles(slide,index)}));
