import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import './preschool.css';
import './preschool-art.css';

const asset=name=>import.meta.env.BASE_URL+'assets/preschool/'+name;
const imgPreschoolDiscovery=asset('imgPreschoolDiscovery.webp');
const imgPreschoolPlayPostcardPhotograph=asset('imgPreschoolPlayPostcardPhotograph.webp');
const imgDaycarePhotograph=asset('imgDaycarePhotograph.webp');
const imgLkgPhotograph=asset('imgLkgPhotograph.webp');
const imgPlayBasedPreschoolPhotograph=asset('imgPlayBasedPreschoolPhotograph.webp');
const imgLavenderHaloBeneathNavbar=asset('imgLavenderHaloBeneathNavbar.svg');
const imgStar=asset('imgStar.svg');
const imgArrow=asset('imgArrow.svg');
const imgElectricBlueAmbientGlow=asset('imgElectricBlueAmbientGlow.svg');
const imgOrbitalLine1=asset('imgOrbitalLine1.svg');
const imgOrbitalLine2=asset('imgOrbitalLine2.svg');
const imgOrbitalLine3=asset('imgOrbitalLine3.svg');
const imgOrbitalLine4=asset('imgOrbitalLine4.svg');
const imgDottedPaperPlaneFlightPath=asset('imgDottedPaperPlaneFlightPath.svg');
const imgStar1=asset('imgStar1.svg');
const imgStarBody=asset('imgStarBody.svg');
const imgClayHighlights=asset('imgClayHighlights.svg');
const imgFriendlyFace=asset('imgFriendlyFace.svg');
const imgStar2=asset('imgStar2.svg');
const imgApricotArch=asset('imgApricotArch.svg');
const imgButterArch=asset('imgButterArch.svg');
const imgLilacArch=asset('imgLilacArch.svg');
const imgMintArch=asset('imgMintArch.svg');
const imgFrontEngravedSymbol=asset('imgFrontEngravedSymbol.svg');
const imgBackEngravedSymbol=asset('imgBackEngravedSymbol.svg');
const imgRightEngravedSymbol=asset('imgRightEngravedSymbol.svg');
const imgStar3=asset('imgStar3.svg');
const imgStar4=asset('imgStar4.svg');
const imgPaperPlaneWingFolds=asset('imgPaperPlaneWingFolds.svg');
const imgDown=asset('imgDown.svg');
const imgBook=asset('imgBook.svg');
const imgSchool=asset('imgSchool.svg');
const imgSports=asset('imgSports.svg');
const imgHeart=asset('imgHeart.svg');
const imgCorner=asset('imgCorner.svg');
const imgStar5=asset('imgStar5.svg');
const imgSun=asset('imgSun.svg');
const imgSpark=asset('imgSpark.svg');
const imgMoon=asset('imgMoon.svg');
const imgHome=asset('imgHome.svg');
const imgStar6=asset('imgStar6.svg');
const imgStar7=asset('imgStar7.svg');
const imgShield=asset('imgShield.svg');
const imgLock=asset('imgLock.svg');
const imgReport=asset('imgReport.svg');
const imgMsg=asset('imgMsg.svg');
const imgEnquiryOrbitalRing1=asset('imgEnquiryOrbitalRing1.svg');
const imgEnquiryOrbitalRing2=asset('imgEnquiryOrbitalRing2.svg');
const imgEnquiryOrbitalRing3=asset('imgEnquiryOrbitalRing3.svg');
const imgEnquiryOrbitalRing4=asset('imgEnquiryOrbitalRing4.svg');
const imgStar8=asset('imgStar8.svg');
const imgChevron=asset('imgChevron.svg');
const imgArrow1=asset('imgArrow1.svg');

const programmeCards=[
 ['Daycare','CARE & ROUTINES','Familiar routines, time to rest and plenty of room for play.',imgDaycarePhotograph,'lilac','210:471'],
 ['Nursery','2.5–3.5 YEARS','Build confidence and language through play, stories and friendship.',imgPreschoolPlayPostcardPhotograph,'coral','210:485'],
 ['LKG','3.5–4.5 YEARS','Explore early language and number skills through hands-on activities.',imgLkgPhotograph,'lime','210:499'],
 ['UKG','4.5–5.5 YEARS','Grow independence and get ready for the move to primary school.',imgPreschoolDiscovery,'pink','210:513']
];
const values=[['Play-led learning',imgBook,'lilac'],['Caring educators',imgSchool,'coral'],['Verified pickup',imgSports,'lime'],['Progress updates',imgHeart,'pink']];
const routine=[
 ['A warm welcome','Check in, settle down and say hello at circle time.',imgSun,'butter','216:765'],
 ['Play & create','Make, move and explore with friends.',imgSpark,'coral','216:772'],
 ['Pause & recharge','Snack and quiet time follow your centre’s routine.',imgMoon,'lilac','216:779'],
 ['Stories & home time','Wind down before handover to an authorised adult.',imgHome,'lime','216:786']
];
const care=[
 ['Authorised pickup','Staff verify that the person collecting your child has active authorisation. They escalate any mismatch.',imgShield,'lime'],
 ['Privacy by design','Only staff who need sensitive information can access it. Guardian consent can be updated or withdrawn.',imgLock,'lilac'],
 ['Progress, not marks','Families see published reports with teacher observations, milestones and attendance, not exam marks.',imgReport,'coral'],
 ['Family updates','See preschool notices, fee status and approved daily updates in your parent account.',imgMsg,'pink']
];
const admissions=[
 ['Start with an enquiry','Tell us your preferred centre and the programme you’re interested in.','coral'],
 ['Visit and apply','Meet the educators, get a feel for the day and apply when you’re ready.','lime'],
 ['Hear back','The centre reviews your application and confirms the outcome and next steps.','lilac']
];
const nav=[['Home','#ps-home'],['Programmes','#ps-programmes'],['A day with us','#ps-day'],['Care & safety','#ps-care'],['Admissions','#ps-admissions'],['Contact','#ps-visit']];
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
              <img alt="" className="ps-sc-32" src={imgPreschoolDiscovery} />
            </div>
            <div className="ps-sc-33" data-node-id="210:39">
              <div className="ps-sc-34">
                <div className="ps-sc-35"  data-motion-for="210:39" data-name="Preschool play postcard">
                  <div className="ps-sc-36" data-node-id="210:40" data-name="Preschool play postcard photograph">
                    <img alt="" className="ps-sc-37" src={imgPreschoolPlayPostcardPhotograph} />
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
<button className="ps-motion-toggle" type="button" onClick={onToggle} aria-pressed={paused}>{paused?'Play animation':'Pause animation'}</button></figure>}

export default function PreschoolPage(){
  const [open,setOpen]=useState(false),[active,setActive]=useState('#ps-home'),[selected,setSelected]=useState(''),[sent,setSent]=useState(false),[paused,setPaused]=useState(false);
  const formRef=useRef(null),loginRef=useRef(null);
  useEffect(()=>{const sections=nav.map(([,id])=>document.querySelector(id)).filter(Boolean);let ticking=false;const sync=()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{let at=sections[0];for(const section of sections){if(section.getBoundingClientRect().top<=150)at=section;}setActive('#'+at.id);ticking=false;})};window.addEventListener('scroll',sync,{passive:true});sync();return()=>window.removeEventListener('scroll',sync);},[]);
  function selectProgramme(name){setSelected(name);setSent(false);setOpen(false);}
  const showLogin=()=>{setOpen(false);loginRef.current?.showModal()};
  function submit(e){e.preventDefault();if(!e.currentTarget.checkValidity())return;setSent(true);e.currentTarget.reset();setSelected('');}
  return <div className="preschool-division" data-paused={paused}>
    <a href="#ps-main" className="ps-skip">Skip to content</a>
    <header className="ps-navbar">
      <div className="ps-nav-inner"><Brand/><button type="button" className="ps-menu-toggle" aria-expanded={open} aria-controls="ps-menu" onClick={()=>setOpen(v=>!v)}>{open?'Close':'Menu'}</button>
        <nav className={open?'ps-nav ps-open':'ps-nav'} id="ps-menu" aria-label="Preschool navigation">
          {nav.map(([label,id])=><a key={id} className={active===id?'ps-current':''} href={id} aria-current={active===id?'location':undefined} onClick={()=>{setActive(id);setOpen(false)}}>{label}</a>)}
          <button className="ps-login ps-mobile" type="button" onClick={showLogin}>Parent login</button>
          <a className="ps-action ps-dark ps-mobile" href="#ps-visit" onClick={()=>setOpen(false)}>Enquire now <Icon src={imgArrow}/></a>
        </nav>
        <div className="ps-parent-actions"><button className="ps-login" type="button" onClick={showLogin}>Parent login</button><a className="ps-action ps-dark" href="#ps-visit">Enquire now <Icon src={imgArrow}/></a></div>
      </div>
    </header>
    <main id="ps-main">
      <section className="ps-hero" id="ps-home">
        <img className="ps-halo" src={imgLavenderHaloBeneathNavbar} alt="" aria-hidden="true"/>
        <div className="ps-wrap ps-hero-grid">
          <div className="ps-hero-copy"><p className="ps-label"><Icon src={imgStar}/> NavDev Preschool</p><h1>Preschool<br/><span>Through Play</span></h1><p className="ps-hero-description">Explore Daycare, Nursery, LKG and UKG, or plan a visit to see a typical day.</p><div className="ps-hero-actions"><a className="ps-action" href="#ps-programmes">Explore programmes <Icon src={imgArrow}/></a><a className="ps-action ps-outline" href="#ps-visit">Plan a visit</a></div></div>
          <Scene paused={paused} onToggle={()=>setPaused(p=>!p)}/>
          <a href="#ps-day" className="ps-cue"><Icon src={imgDown}/> SEE WHAT THEIR DAY COULD LOOK LIKE</a>
        </div>
      </section>
      <section className="ps-values" aria-label="Preschool values"><div className="ps-wrap ps-values-grid">{values.map(([label,icon,tone])=><div className="ps-value" key={label}><span className={'ps-icon '+tone}><Icon src={icon}/></span><span>{label}</span></div>)}</div></section>
      <section id="ps-programmes" className="ps-programmes ps-section"><div className="ps-wrap">
        <div className="ps-section-heading"><div><p className="ps-label">01 &nbsp; / &nbsp; EARLY YEARS PROGRAMMES</p><h2>Preschool Programmes</h2></div><p>The right start looks different for every child. Find the programme that fits their stage.</p></div>
        <div className="ps-programme-grid">{programmeCards.map(([name,age,desc,img,tone,id],i)=><article data-node-id={id} className={'ps-programme-card '+tone} key={name} id={'ps-programme-'+name.toLowerCase()}>
          <figure className="ps-card-image"><img src={img} alt={name+' activities at NavDev'} loading="lazy"/><span>{String(i+1).padStart(2,'0')}</span></figure><div className="ps-card-copy"><p className="ps-age">{age}</p><h3>{name}</h3><p>{desc}</p></div>
          <a href="#ps-visit" onClick={()=>selectProgramme(name)} className="ps-card-cta">Ask about {name}<span><Icon src={imgCorner}/></span></a>
        </article>)}</div>
        <p className="ps-note">Ask your centre about programme availability, enrolment and Play Group (1.5–2.5 years).</p>
      </div></section>
      <section className="ps-day ps-section" id="ps-day"><div className="ps-wrap ps-day-grid">
        <figure className="ps-day-photo"><img src={imgPlayBasedPreschoolPhotograph} alt="Children and their educators together in the preschool setting" loading="eager"/><div className="ps-day-sticker-wrap"><span data-motion-for="210:530" className="ps-sticker"><Icon src={imgStar5}/> A LITTLE ROOM TO WONDER</span></div></figure>
        <div className="ps-day-copy"><div className="ps-day-stars" aria-hidden="true"><Icon src={imgStar6}/><Icon src={imgStar7}/></div><p className="ps-label">02 &nbsp; / &nbsp; A DAY AT NAVDEV PRESCHOOL</p><h2>A Typical<br/><span>Preschool Day</span></h2><p>A familiar rhythm makes space for friendship, discovery and a bit of downtime.</p><ul className="ps-routine">{routine.map(([label,desc,icon,tone,id])=><li key={label}><span data-node-id={id} className={'ps-icon '+tone}><Icon src={icon}/></span><div><strong>{label}</strong><p>{desc}</p></div></li>)}</ul><p className="ps-note">The daily schedule may vary by centre and programme.</p></div>
      </div></section>
      <section className="ps-care ps-section" id="ps-care"><div className="ps-wrap"><div className="ps-section-heading"><div><p className="ps-label">03 &nbsp; / &nbsp; CARE &amp; SAFETY</p><h2>Pickup, Safety and Updates</h2></div><p>What families can expect from preschool, from the first drop-off to the next milestone.</p></div><div className="ps-care-grid">{care.map(([label,desc,icon,tone])=><article key={label} className="ps-care-card"><span className={'ps-icon '+tone}><Icon src={icon}/></span><h3>{label}</h3><p>{desc}</p></article>)}</div></div></section>
      <section className="ps-admissions ps-section" id="ps-admissions"><div className="ps-wrap"><div className="ps-section-heading"><div><p className="ps-label">04 &nbsp; / &nbsp; PRESCHOOL ADMISSIONS</p><h2>How to Apply</h2></div><p>Ask your centre about places, required documents and fees before you apply.</p></div><ol className="ps-admissions-grid">{admissions.map(([label,desc,tone],i)=><li key={label} className="ps-admissions-card"><span className={'ps-number '+tone}>{String(i+1).padStart(2,'0')}</span><h3>{label}</h3><p>{desc}</p></li>)}</ol></div></section>
      <section className="ps-visit" id="ps-visit"><div className="ps-wrap ps-visit-grid"><div className="ps-visit-copy"><div className="ps-visit-orbits" aria-hidden="true">{[imgEnquiryOrbitalRing1,imgEnquiryOrbitalRing2,imgEnquiryOrbitalRing3,imgEnquiryOrbitalRing4].map((src,i)=><img key={src} className={'ps-visit-ring ps-ring-'+i} src={src} alt=""/>)}</div><div className="ps-visit-content"><p className="ps-label"><Icon src={imgStar8}/> 05 &nbsp; / &nbsp; ADMISSIONS ENQUIRY</p><h2>Visit NavDev<br/><span>Preschool</span></h2><p>Meet our educators, explore the spaces and ask about available programmes, fees and the next intake.</p></div></div>
        <form className="ps-form" ref={formRef} onSubmit={submit} onChange={()=>setSent(false)}><h3>Plan a preschool visit</h3>
         <div className="ps-form-two"><label>Parent or guardian name<input name="parent" placeholder="Your name" autoComplete="name" required/></label><label>Phone or email<input name="contact" placeholder="How we can reach you" autoComplete="off" required/></label></div>
         <label>Preschool programme<span className="ps-select-wrap"><select required value={selected} onChange={e=>setSelected(e.target.value)} name="programme"><option value="">Select a programme, or ask for advice</option>{[...programmeCards.map(x=>x[0]),'Play Group','Ask for advice'].map(name=><option key={name} value={name}>{name}</option>)}</select><Icon src={imgChevron}/></span></label>
         <label className="ps-consent"><input type="checkbox" required name="consent"/> I agree to be contacted about this enquiry.</label>
         <Button label="Request a callback" variant="primary" size="lg" className="ps-submit" type="submit"/>
         <p className="ps-form-note">Please don’t include sensitive information about your child. Demo only; no information is sent or stored.</p>
         <p className="ps-form-status" role="status" aria-live="polite">{sent?'Demo enquiry complete. No message or information was sent or stored.':''}</p>
        </form>
      </div></section>
    </main>
    <footer className="ps-footer"><div className="ps-wrap"><div className="ps-footer-grid"><div><Brand footer/><p>Daycare and preschool programmes.</p><a href="/" className="ps-back-org">Back to NavDev Group ↗</a></div><div><p className="ps-footer-label">PROGRAMMES</p>{programmeCards.map(([name])=><a key={name} href={'#ps-programme-'+name.toLowerCase()}>{name}</a>)}</div><div><p className="ps-footer-label">FAMILIES</p><a href="#ps-day">A day with us</a><a href="#ps-admissions">Admissions</a><button type="button" onClick={showLogin}>Parent login</button><a href="#ps-visit">Enquiries</a></div><div><p className="ps-footer-label">GET IN TOUCH</p><a href="#ps-visit">Contact admissions</a><a href="#ps-care">Privacy &amp; child safety</a></div></div><div className="ps-legal"><span>© 2026 NavDev International Pre-School</span><span>A little world of possibility.</span></div></div></footer>
    <dialog ref={loginRef} className="ps-dialog" onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}><h2>Parent login</h2><p>The parent portal is not connected in this frontend preview. No account details are collected.</p><a className="ps-action" href="#ps-visit" onClick={()=>loginRef.current.close()}>Ask our team <Icon src={imgArrow}/></a><button type="button" className="ps-action ps-outline" onClick={()=>loginRef.current.close()}>Close</button></dialog>
  </div>
}
