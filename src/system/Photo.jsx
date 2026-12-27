import React from 'react';
import widths from './photo-widths.json';

const base=import.meta.env.BASE_URL+'assets/';

// Keep the img as the layout element. The browser picks a source for its pixel density.
export function Photo({src,alt='',sizes='(max-width: 760px) 92vw, 100vw',...props}){
 const key=src?.startsWith(base)?src.slice(base.length):'';
 const width=widths[key];
 const srcSet=width?base+'compact/'+key+' 720w, '+src+' '+width+'w':undefined;
 return <img src={src} srcSet={srcSet} sizes={width?sizes:undefined} alt={alt} {...props}/>;
}
