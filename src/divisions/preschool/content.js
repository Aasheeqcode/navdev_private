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
const values=[['Play-led learning',imgBook,'lilac'],['Caring educators',imgSchool,'coral'],['Pickup routines',imgSports,'lime'],['Progress updates',imgHeart,'pink']];
const routine=[
 ['A warm welcome','Check in, settle down and say hello at circle time.',imgSun,'butter','216:765'],
 ['Play & create','Make, move and explore with friends.',imgSpark,'coral','216:772'],
 ['Pause & recharge','Snack and quiet time follow your centre’s routine.',imgMoon,'lilac','216:779'],
 ['Stories & home time','Wind down before handover to an authorised adult.',imgHome,'lime','216:786']
];
const care=[
 ['Authorised pickup','Ask how your centre checks the adult at pickup and what happens when plans change.',imgShield,'lime'],
 ['Privacy by design','Find out who can see your child’s information and how to change photo permissions.',imgLock,'lilac'],
 ['Growing independence','What did your child try on their own today? Ask how teachers share these small milestones.',imgReport,'coral'],
 ['Family updates','Agree on how to hear about meals, rest, friendships and the first few days away from home.',imgMsg,'pink']
];
const admissions=[
 ['Start with an enquiry','Tell us your preferred centre and the programme you’re interested in.','coral'],
 ['Visit and apply','Meet the educators, get a feel for the day and apply when you’re ready.','lime'],
 ['Hear back','The centre reviews your application and confirms the outcome and next steps.','lilac']
];
const nav=[['Home','#ps-home'],['Programmes','#ps-programmes'],['A day with us','#ps-day'],['Care & safety','#ps-care'],['Admissions','#ps-admissions'],['Contact','#ps-visit']];

export { imgPreschoolDiscovery, imgPreschoolPlayPostcardPhotograph, imgPlayBasedPreschoolPhotograph, imgLavenderHaloBeneathNavbar, imgStar, imgArrow, imgElectricBlueAmbientGlow, imgOrbitalLine1, imgOrbitalLine2, imgOrbitalLine3, imgOrbitalLine4, imgDottedPaperPlaneFlightPath, imgStar1, imgStarBody, imgClayHighlights, imgFriendlyFace, imgStar2, imgApricotArch, imgButterArch, imgLilacArch, imgMintArch, imgFrontEngravedSymbol, imgBackEngravedSymbol, imgRightEngravedSymbol, imgStar3, imgStar4, imgPaperPlaneWingFolds, imgDown, imgCorner, imgStar5, imgStar6, imgStar7, imgEnquiryOrbitalRing1, imgEnquiryOrbitalRing2, imgEnquiryOrbitalRing3, imgEnquiryOrbitalRing4, imgStar8, programmeCards, values, routine, care, admissions, nav };
