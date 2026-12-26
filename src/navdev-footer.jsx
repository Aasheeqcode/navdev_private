import React from 'react';

const programmes=[['Class','#class'],['School','#school'],['Sports','#sports'],['Foundation','#foundation']];
const more=[['About NavDev','#about'],['Find a centre','#locations'],['News and events','#news'],['Free trial','#contact']];

export function NavDevFooter(){
  return <footer id="footer" className="navdev-footer" data-motion="blend">
    <div className="footer-inner">
      <div className="footer-lead">
        <h2>Learning, play and<br className="footer-break"/> support for families.</h2>
        <nav aria-label="Footer programmes"><ul>{programmes.map(([label,href])=><li key={href}><a href={href}>{label}</a></li>)}</ul></nav>
        <nav aria-label="Footer information"><ul>{more.map(([label,href])=><li key={href}><a href={href}>{label}</a></li>)}</ul></nav>
      </div>
      <div className="footer-wordmark" aria-hidden="true">
        <svg viewBox="0 0 1200 252" role="presentation" focusable="false"><text x="1" y="211" textLength="1198" lengthAdjust="spacingAndGlyphs">NavDev</text></svg>
      </div>
      <div className="footer-legal">
        <span>© {new Date().getFullYear()} NavDev. All rights reserved.</span>
        <a href="#contact">Policies and terms</a>
        <a className="footer-top" href="#home">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </div>
  </footer>;
}
