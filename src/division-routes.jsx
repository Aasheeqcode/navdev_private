import React from 'react';
const pageModules=import.meta.glob('./divisions/*/*Page.jsx');
const routes={
  '/class':{id:'class',title:'NavDev Class',description:'Explore tuition, exam preparation and hands-on learning at NavDev Class.',load:pageModules['./divisions/class/ClassPage.jsx']},
  '/preschool':{id:'preschool',title:'NavDev Preschool',description:'Explore early learning and preschool programmes at NavDev.',load:pageModules['./divisions/preschool/PreschoolPage.jsx']},
  '/sports':{id:'sports',title:'NavDev Sports',description:'Explore coaching and sports programmes at NavDev Sports.',load:pageModules['./divisions/sports/SportsPage.jsx']},
};
export const divisionHref={class:'/class',school:'/preschool',sports:'/sports',foundation:'/foundation'};
export function divisionRoute(){
  const path=location.pathname.replace(/\/+$/,'')||'/';
  const route=routes[path==='/school'?'/preschool':path];
  return route?.load?{...route,Page:React.lazy(route.load)}:null;
}
