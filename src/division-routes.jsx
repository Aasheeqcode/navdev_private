
const pageModules=import.meta.glob('./divisions/*/*Page.jsx');
const routes={
  '/class':{id:'class',title:'NavDev Class',description:'Explore tuition, exam preparation and hands-on learning at NavDev Class.',load:pageModules['./divisions/class/ClassPage.jsx']},
  '/preschool':{id:'preschool',title:'NavDev Preschool',description:'Explore early learning and preschool programmes at NavDev.',load:pageModules['./divisions/preschool/PreschoolPage.jsx']},
  '/sports':{id:'sports',title:'NavDev Sports',description:'Explore coaching and sports programmes at NavDev Sports.',load:pageModules['./divisions/sports/SportsPage.jsx']},
};
export const divisionHref={class:'/class',school:'/preschool',sports:'/sports',foundation:'/foundation'};
// Keep the starting page available when visitors explore a different division.
export function divisionLink(href){
 const path=href.split(/[?#]/)[0];
 if(!Object.values(divisionHref).includes(path)||path===location.pathname.replace(/\/+$/,''))return {href};
 return {href,target:'_blank',rel:'noopener',title:'Opens in a new tab'};
}

export function divisionRoute(){
  const path=location.pathname.replace(/\/+$/,'')||'/';
  const route=routes[path==='/school'?'/preschool':path];
  return route?.load?route:null;
}
