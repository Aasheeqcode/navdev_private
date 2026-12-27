import React from 'react';
import {createRoot} from 'react-dom/client';
import {Theme} from '@astryxdesign/core/theme';
import './family-tools.css';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import {themes,defaultThemeSlug} from './astryx-themes.js';
import '@fontsource-variable/inter';
import '@fontsource-variable/fraunces';
import './system/tokens.css';
import './styles.css';
import './motion.css';
import './section-choreography.css';
import './editorial-finish.css';
import './site-motion.css';
import './reading.css';
import './journeys.css';
import './mobile.css';
import './system/accessibility.css';
import {divisionRoute} from './division-routes.jsx';
import {PageMotion} from './tile-motion.js';

const division=divisionRoute();
const foundation=location.pathname.replace(/\/+$/,'')==='/foundation';
if(division||foundation){
 document.getElementById('navdev-preloader')?.remove();
 document.documentElement.dataset.division=division?.id||'foundation';
}

// Load only the route requested. The HTML loader is already visible during this import.
const root=createRoot(document.getElementById('root'));
async function mount(){
 try{
  const {default:Page}=await (division?division.load():import('./GroupPage.jsx'));
  root.render(
   <Theme theme={themes[defaultThemeSlug]}>
    <div className={division?'navdev-division-shell':'navdev-theme'}>
     <Page/><PageMotion/>
    </div>
   </Theme>
  );
 }catch(error){
  console.error('Could not load NavDev page',error);
  document.getElementById('navdev-preloader')?.remove();
  document.dispatchEvent(new Event('navdev:ready'));
  root.render(<main className="division-loading"><div role="alert">
   <p>We couldn’t load this page. Check your connection and try again.</p>
   <button onClick={()=>location.reload()}>Try again</button> · <a href="/">NavDev home</a>
  </div></main>);
 }
}
mount();
