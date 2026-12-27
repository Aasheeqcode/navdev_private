import {Photo as ResponsivePhoto} from '../../system/Photo.jsx';
import {Copyright,MenuToggle} from '../../system/ui.jsx';
import {imgPreschoolDiscovery,imgPreschoolPlayPostcardPhotograph,imgPlayBasedPreschoolPhotograph,imgLavenderHaloBeneathNavbar,imgStar,imgArrow,imgElectricBlueAmbientGlow,imgOrbitalLine1,imgOrbitalLine2,imgOrbitalLine3,imgOrbitalLine4,imgDottedPaperPlaneFlightPath,imgStar1,imgStarBody,imgClayHighlights,imgFriendlyFace,imgStar2,imgApricotArch,imgButterArch,imgLilacArch,imgMintArch,imgFrontEngravedSymbol,imgBackEngravedSymbol,imgRightEngravedSymbol,imgStar3,imgStar4,imgPaperPlaneWingFolds,imgDown,imgCorner,imgStar5,imgStar6,imgStar7,imgEnquiryOrbitalRing1,imgEnquiryOrbitalRing2,imgEnquiryOrbitalRing3,imgEnquiryOrbitalRing4,imgStar8,programmeCards,values,routine,care,admissions,nav} from './content.js';
import {QuickAction} from '../../family-tools.jsx';
import {ContactLinks} from '../../contact-links.jsx';
import {VisitPlan,FamilyForm} from '../../journeys';
import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import './preschool.css';
import './preschool-art.css';

function Brand({footer=false}){return <a className="ps-brand" href="/" aria-label="NavDev organisation homepage"><span className="ps-brand-mark">N</span><span className="ps-brand-copy"><strong>{footer?'NavDev Preschool':'NavDev'}</strong>{!footer&&<small>INTERNATIONAL PRE-SCHOOL</small>}</span></a>}
function Icon({src}){return <img src={src} alt="" aria-hidden="true"/>}
function Scene({paused,onToggle}){const holder=useRef(null);useLayoutEffect(()=>{const el=holder.current;if(!el)return;const update=()=>el.style.setProperty('--ps-stage-scale',String(el.clientWidth/622));const observer=new ResizeObserver(update);observer.observe(el);update();return()=>observer.disconnect();},[]);return <figure className="ps-scene-holder" ref={holder} aria-label="Preschool learning scene, with children exploring through play">
<div className="ps-sc-1 ps-stage-design" data-node-id="210:27" data-name="Wonder in motion">
          <div className="ps-sc-2" data-node-id="210:28" data-name="Electric blue ambient glow">
            <div className="ps-sc-3">
              <img alt="" className="ps-sc-4" src={imgElectricBlueAmbientGlow} />
            </div>
          </div>
          <div className="ps-sc-5" data-node-id="210:29">
            <div className="ps-sc-6">
              <div className="ps-sc-7" data-name="Orbital line 1">
                <img alt="" className="ps-sc-8" src={imgOrbitalLine1} />
              </div>
            </div>
          </div>
          <div className="ps-sc-9" data-node-id="210:30">
            <div className="ps-sc-10">
              <div className="ps-sc-11" data-name="Orbital line 2">
                <img alt="" className="ps-sc-12" src={imgOrbitalLine2} />
              </div>
            </div>
          </div>
          <div className="ps-sc-13" data-node-id="210:31">
            <div className="ps-sc-14">
              <div className="ps-sc-15" data-name="Orbital line 3">
                <img alt="" className="ps-sc-16" src={imgOrbitalLine3} />
              </div>
            </div>
          </div>
          <div className="ps-sc-17" data-node-id="210:32">
            <div className="ps-sc-18">
              <div className="ps-sc-19" data-name="Orbital line 4">
                <img alt="" className="ps-sc-20" src={imgOrbitalLine4} />
              </div>
            </div>
          </div>
          <div className="ps-sc-21" data-node-id="216:953"  data-name="Dotted paper plane flight path">
            <img alt="" className="ps-sc-22" src={imgDottedPaperPlaneFlightPath} />
          </div>
          <div className="ps-sc-23" data-node-id="210:33" data-name="Scene caption">
            <div className="ps-sc-24" data-node-id="210:34" data-name="star">
              <img alt="" className="ps-sc-25" src={imgStar1} />
            </div>
            <p className="ps-sc-26" data-node-id="210:36">
              THE WONDER OF FIRSTS
            </p>
          </div>
          <div className="ps-sc-27" data-node-id="210:37" data-name="Layered photo stage">
            <div className="ps-sc-28" data-node-id="216:932"  data-name="Deep violet edge shadow" />
            <div className="ps-sc-29" data-node-id="216:931"  data-name="Lavender outer shell of photo arch" />
            <div className="ps-sc-30" data-node-id="216:930"  data-name="Apricot inner edge of photo arch" />
            <div className="ps-sc-31" data-node-id="210:38"  data-name="Preschool discovery">
              <ResponsivePhoto alt="" className="ps-sc-32" src={imgPreschoolDiscovery} />
            </div>
            <div className="ps-sc-33" data-node-id="210:39">
              <div className="ps-sc-34">
                <div className="ps-sc-35"  data-motion-for="210:39" data-name="Preschool play postcard">
                  <div className="ps-sc-36" data-node-id="210:40" data-name="Preschool play postcard photograph">
                    <ResponsivePhoto alt="" className="ps-sc-37" src={imgPreschoolPlayPostcardPhotograph} />
                  </div>
                  <div className="ps-sc-38" data-node-id="210:41" data-name="Preschool postcard caption">
                    <p className="ps-sc-39" data-node-id="210:42">
                      MADE BY LITTLE HANDS
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="ps-sc-40" data-node-id="210:43"  data-name="Floating star artwork">
              <div className="ps-sc-41" data-node-id="210:83" data-name="Lemon star mascot">
                <div className="ps-sc-42" data-node-id="210:427" data-name="Frame">
                  <div className="ps-sc-43" data-node-id="210:428" data-name="star-body">
                    <img alt="" className="ps-sc-44" src={imgStarBody} />
                  </div>
                  <div className="ps-sc-45" data-node-id="210:432" data-name="clay-highlights">
                    <img alt="" className="ps-sc-46" src={imgClayHighlights} />
                  </div>
                  <div className="ps-sc-47" data-node-id="210:436" style={{ containerType: "size" }}>
                    <div className="ps-sc-48">
                      <div className="ps-sc-49" data-name="friendly-face">
                        <div className="ps-sc-50">
                          <img alt="" className="ps-sc-51" src={imgFriendlyFace} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="ps-sc-52" data-node-id="210:44">
              <div className="ps-sc-53">
                <div className="ps-sc-54"  data-motion-for="210:44" data-name="Floating learn label">
                  <div className="ps-sc-55" data-node-id="210:45" data-name="star">
                    <img alt="" className="ps-sc-56" src={imgStar2} />
                  </div>
                  <p className="ps-sc-57" data-node-id="210:47">
                    PLAY TO LEARN
                  </p>
                </div>
              </div>
            </div>
            <div className="ps-sc-58" data-node-id="216:4"  data-name="Floating rainbow stacker">
              <div className="ps-sc-59" data-node-id="216:7" data-name="Apricot rainbow stacker">
                <div className="ps-sc-60" data-node-id="216:745" data-name="Frame">
                  <div className="ps-sc-61" data-node-id="216:746" style={{ containerType: "size" }} data-name="wooden-rainbow">
                    <div className="ps-sc-62" data-node-id="216:747" style={{ containerType: "size" }}>
                      <div className="ps-sc-63">
                        <div className="ps-sc-64" data-name="apricot-arch">
                          <img alt="" className="ps-sc-65" src={imgApricotArch} />
                        </div>
                      </div>
                    </div>
                    <div className="ps-sc-66" data-node-id="216:751" style={{ containerType: "size" }}>
                      <div className="ps-sc-67">
                        <div className="ps-sc-68" data-name="butter-arch">
                          <img alt="" className="ps-sc-69" src={imgButterArch} />
                        </div>
                      </div>
                    </div>
                    <div className="ps-sc-70" data-node-id="216:755" style={{ containerType: "size" }}>
                      <div className="ps-sc-71">
                        <div className="ps-sc-72" data-name="lilac-arch">
                          <img alt="" className="ps-sc-73" src={imgLilacArch} />
                        </div>
                      </div>
                    </div>
                    <div className="ps-sc-74" data-node-id="216:759" style={{ containerType: "size" }}>
                      <div className="ps-sc-75">
                        <div className="ps-sc-76" data-name="mint-arch">
                          <img alt="" className="ps-sc-77" src={imgMintArch} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="ps-sc-78" data-node-id="216:933" data-name="Toy block camera">
              <div className="ps-sc-79" data-node-id="216:934"  data-name="Six-sided spinning toy block">
                <div className="ps-sc-80" data-node-id="216:935" data-name="Toy block · Front">
                  <div className="ps-sc-81" data-node-id="216:936" data-name="Front engraved symbol">
                    <img alt="" className="ps-sc-82" src={imgFrontEngravedSymbol} />
                  </div>
                </div>
                <div className="ps-sc-83" data-node-id="216:938" data-name="Toy block · Back">
                  <div className="ps-sc-84" data-node-id="216:939" data-name="Back engraved symbol">
                    <img alt="" className="ps-sc-85" src={imgBackEngravedSymbol} />
                  </div>
                </div>
                <div className="ps-sc-86" data-node-id="216:941" data-name="Toy block · Right">
                  <div className="ps-sc-87" data-node-id="216:942" data-name="Right engraved symbol">
                    <img alt="" className="ps-sc-88" src={imgRightEngravedSymbol} />
                  </div>
                </div>
                <div className="ps-sc-89" data-node-id="216:944" data-name="Toy block · Left">
                  <div className="ps-sc-90" data-node-id="216:945" data-name="Left engraved symbol">
                    <img alt="" className="ps-sc-91" src={imgRightEngravedSymbol} />
                  </div>
                </div>
                <div className="ps-sc-92" data-node-id="216:947" data-name="Toy block · Top">
                  <div className="ps-sc-93" data-node-id="216:948" data-name="Top engraved symbol">
                    <img alt="" className="ps-sc-94" src={imgBackEngravedSymbol} />
                  </div>
                </div>
                <div className="ps-sc-95" data-node-id="216:950" data-name="Toy block · Bottom">
                  <div className="ps-sc-96" data-node-id="216:951" data-name="Bottom engraved symbol">
                    <img alt="" className="ps-sc-97" src={imgRightEngravedSymbol} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="ps-sc-98" data-node-id="210:48"  data-name="star">
            <img alt="" className="ps-sc-99" src={imgStar3} />
          </div>
          <div className="ps-sc-100" data-node-id="210:50"  data-name="star">
            <img alt="" className="ps-sc-101" src={imgStar4} />
          </div>
          <div className="ps-sc-102" data-node-id="210:52" data-name="Scene footer">
            <p className="ps-sc-103" data-node-id="210:53">{`IMAGINE  /  MAKE  /  GROW`}</p>
          </div>
          <div className="ps-sc-104" data-node-id="216:955" data-name="Paper plane airspace">
            <div className="ps-sc-105" data-node-id="216:956"  data-name="Folded paper plane">
              <div className="ps-sc-106" data-node-id="216:957" data-name="Paper plane wing folds">
                <img alt="" className="ps-sc-107" src={imgPaperPlaneWingFolds} />
              </div>
            </div>
          </div>
        </div>
<button className="ps-motion-toggle" type="button" onClick={onToggle} aria-label={paused?'Play animation':'Pause animation'}>{paused?'▶':'Ⅱ'}</button></figure>}

export default function PreschoolPage(){
  const [open,setOpen]=useState(false),[active,setActive]=useState('#ps-home'),[selected,setSelected]=useState(''),[topics,setTopics]=useState([]),[paused,setPaused]=useState(false);

  useEffect(()=>{const sections=nav.map(([,id])=>document.querySelector(id)).filter(Boolean);let ticking=false;const sync=()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{let at=sections[0];for(const section of sections){if(section.getBoundingClientRect().top<=150)at=section;}setActive('#'+at.id);ticking=false;})};window.addEventListener('scroll',sync,{passive:true});sync();return()=>window.removeEventListener('scroll',sync);},[]);
  function selectProgramme(name){setSelected(name);setOpen(false);}


  return <div className="preschool-division" data-paused={paused}>
    <a href="#ps-main" className="ps-skip">Skip to content</a>
    <header className="ps-navbar">
      <div className="ps-nav-inner"><Brand/><MenuToggle className="ps-menu-toggle" open={open} controls="ps-menu" onToggle={()=>setOpen(v=>!v)}/>
        <nav className={open?'ps-nav ps-open':'ps-nav'} id="ps-menu" aria-label="Preschool navigation">
          {nav.map(([label,id])=><a key={id} className={active===id?'ps-current':''} href={id} aria-current={active===id?'location':undefined} onClick={()=>{setActive(id);setOpen(false)}}>{label}</a>)}
          
          <a className="ps-action ps-dark ps-mobile" href="#ps-visit" onClick={()=>setOpen(false)}>Enquire now <Icon src={imgArrow}/></a>
        </nav>
        <div className="ps-parent-actions"><a className="ps-action ps-dark" href="#ps-visit">Enquire now <Icon src={imgArrow}/></a></div>
      </div>
    </header>
    <main id="ps-main">
      <section className="ps-hero" id="ps-home">
        <img className="ps-halo" src={imgLavenderHaloBeneathNavbar} alt="" aria-hidden="true"/>
        <div className="ps-wrap ps-hero-grid">
          <div className="ps-hero-copy"><p className="ps-label"><Icon src={imgStar}/> NavDev Preschool</p><h1>Little steps.<br/><span>Big feelings.</span></h1><p className="ps-hero-description">From a first goodbye to a first friendship, discover how play shapes each day in Daycare, Nursery, LKG and UKG.</p><div className="ps-hero-actions"><a className="ps-action" href="#ps-day">See a typical day <Icon src={imgArrow}/></a><a className="ps-action ps-outline" href="#visit-plan">Plan a visit</a></div></div>
          <Scene paused={paused} onToggle={()=>setPaused(p=>!p)}/>
          <a href="#ps-day" className="ps-cue"><Icon src={imgDown}/> A DAY WITH US</a>
        </div>
      </section>
      <section className="ps-values" aria-label="Preschool values"><div className="ps-wrap ps-values-grid">{values.map(([label,icon,tone])=><div className="ps-value" key={label}><span className={'ps-icon '+tone}><Icon src={icon}/></span><span>{label}</span></div>)}</div></section>
      <section id="ps-programmes" className="ps-programmes ps-section"><div className="ps-wrap">
        <div className="ps-section-heading"><div><p className="ps-label">EARLY YEARS PROGRAMMES</p><h2>Preschool Programmes</h2></div><p>The right start looks different for every child. Find the programme that fits their stage.</p></div>
        <div className="ps-programme-grid">{programmeCards.map(([name,age,desc,img,tone,id],i)=><article data-node-id={id} className={'ps-programme-card '+tone} key={name} id={'ps-programme-'+name.toLowerCase()}>
          <figure className="ps-card-image"><ResponsivePhoto src={img} alt={name+' activities at NavDev'} loading="lazy"/><span>{String(i+1).padStart(2,'0')}</span></figure><div className="ps-card-copy"><p className="ps-age">{age}</p><h3>{name}</h3><p>{desc}</p></div>
          <a href="#ps-visit" onClick={()=>selectProgramme(name)} className="ps-card-cta">Ask about {name}<span><Icon src={imgCorner}/></span></a>
        </article>)}</div>
        <p className="ps-note">Ask your centre about programme availability, enrolment and Play Group (1.5–2.5 years).</p>
      </div></section>
      <section className="ps-day ps-section" id="ps-day"><div className="ps-wrap ps-day-grid">
        <figure className="ps-day-photo"><ResponsivePhoto src={imgPlayBasedPreschoolPhotograph} alt="Children and their educators together in the preschool setting" loading="eager"/><div className="ps-day-sticker-wrap"><span data-motion-for="210:530" className="ps-sticker"><Icon src={imgStar5}/> A LITTLE ROOM TO WONDER</span></div></figure>
        <div className="ps-day-copy"><div className="ps-day-stars" aria-hidden="true"><Icon src={imgStar6}/><Icon src={imgStar7}/></div><p className="ps-label">A DAY AT NAVDEV PRESCHOOL</p><h2>A Typical<br/><span>Preschool Day</span></h2><p>A familiar rhythm makes space for friendship, discovery and a bit of downtime.</p><ul className="ps-routine">{routine.map(([label,desc,icon,tone,id])=><li key={label}><span data-node-id={id} className={'ps-icon '+tone}><Icon src={icon}/></span><div><strong>{label}</strong><p>{desc}</p></div></li>)}</ul><p className="ps-note">The daily schedule may vary by centre and programme.</p></div>
      </div></section>
      <section className="ps-care ps-section" id="ps-care"><div className="ps-wrap"><div className="ps-section-heading"><div><p className="ps-label">CARE &amp; SAFETY</p><h2>The details parents ask about</h2></div><p>Use your visit to talk through everyday routines with an educator.</p></div><div className="ps-care-grid">{care.map(([label,desc,icon,tone])=><article key={label} className="ps-care-card"><span className={'ps-icon '+tone}><Icon src={icon}/></span><h3>{label}</h3><p>{desc}</p></article>)}</div></div></section>
      <QuickAction href="#visit-plan">Plan a visit</QuickAction><VisitPlan topics={topics} setTopics={setTopics}/>
      <section className="ps-admissions ps-section" id="ps-admissions"><div className="ps-wrap"><div className="ps-section-heading"><div><p className="ps-label">PRESCHOOL ADMISSIONS</p><h2>How to Apply</h2></div><p>Ask your centre about places, required documents and fees before you apply.</p></div><ol className="ps-admissions-grid">{admissions.map(([label,desc,tone],i)=><li key={label} className="ps-admissions-card"><span className={'ps-number '+tone}>{String(i+1).padStart(2,'0')}</span><h3>{label}</h3><p>{desc}</p></li>)}</ol></div></section>
      <section className="ps-visit" id="ps-visit"><div className="ps-wrap ps-visit-grid"><div className="ps-visit-copy"><div className="ps-visit-orbits" aria-hidden="true">{[imgEnquiryOrbitalRing1,imgEnquiryOrbitalRing2,imgEnquiryOrbitalRing3,imgEnquiryOrbitalRing4].map((src,i)=><img key={src} className={'ps-visit-ring ps-ring-'+i} src={src} alt=""/>)}</div><div className="ps-visit-content"><p className="ps-label"><Icon src={imgStar8}/> ADMISSIONS ENQUIRY</p><h2>Visit NavDev<br/><span>Preschool</span></h2><p>Meet our educators, explore the spaces and ask about available programmes, fees and the next intake.</p></div></div>
        <FamilyForm division="Preschool" initial={selected} options={programmeCards.map(x=>x[0])} topics={topics}/>
      </div></section>
    </main>
    <footer className="ps-footer"><div className="ps-wrap"><div className="ps-footer-grid"><div><Brand footer/><p>Daycare and preschool programmes.</p><a href="/" className="ps-back-org">Back to NavDev Group ↗</a></div><div><p className="ps-footer-label">PROGRAMMES</p>{programmeCards.map(([name])=><a key={name} href={'#ps-programme-'+name.toLowerCase()}>{name}</a>)}</div><div><p className="ps-footer-label">FAMILIES</p><a href="#ps-day">A day with us</a><a href="#ps-admissions">Admissions</a><a href="#ps-visit">Enquiries</a></div><div><p className="ps-footer-label">GET IN TOUCH</p><a href="#ps-visit">Contact admissions</a><a href="#ps-care">Privacy &amp; child safety</a></div></div><ContactLinks site="preschool"/><div className="ps-legal"><span><Copyright brand="NavDev International Pre-School" rights={false}/></span><span>A little world of possibility.</span></div></div></footer>

  </div>
}
