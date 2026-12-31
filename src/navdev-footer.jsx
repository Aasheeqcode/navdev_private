import {divisionLink} from './division-routes.jsx';
import {Copyright} from './system/ui.jsx';
import {ContactLinks} from './contact-links.jsx';
import React from 'react';

const programmes=[['Class','/class'],['Preschool','/preschool'],['Sports','/sports'],['Foundation','/foundation']];
const more=[['About NavDev','/#about'],['Find a centre','/#locations'],['News and events','/#news'],['Get in touch','#contact']];

export function NavDevFooter({site}){
  return <footer id="footer" className="navdev-footer" data-motion="blend">
    <div className="footer-inner">
      <div className="footer-lead">
        <h2>Learning, play and<br className="footer-break"/> support for families.</h2>
        <nav aria-label="Footer programmes"><ul>{programmes.map(([label,href])=><li key={href}><a {...divisionLink(href)}>{label}</a></li>)}</ul></nav>
        <nav aria-label="Footer information"><ul>{more.map(([label,href])=><li key={href}><a href={href}>{label}</a></li>)}</ul></nav>
      </div>
      <ContactLinks site={site}/>
      <a className="footer-wordmark" href="/" aria-label="NavDev home">
        <svg viewBox="0 0 1200 252" role="presentation" focusable="false"><text x="1" y="211" textLength="1198" lengthAdjust="spacingAndGlyphs">NavDev</text></svg>
      </a>
      <div className="footer-legal">
        <span><Copyright/></span>
        <a href="/#faq">FAQs</a>
        <a className="footer-top" href={site==="foundation"?"#giving":"#home"}>Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </div>
  </footer>;
}
