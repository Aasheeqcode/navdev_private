// Generate compact mobile variants only when the source changes. Never overwrite original photography.
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');
const root='public/assets';
(async()=>{
 const browser=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:process.platform==='win32'?{channel:'msedge'}:{});
 try{
  const page=await browser.newPage();
  const widths={};
  for(const rel of fs.readdirSync(root,{recursive:true}).sort()){
   const key=rel.split(path.sep).join('/');
   if(key.startsWith('compact/')||!key.endsWith('.webp'))continue;
   const original=fs.readFileSync(path.join(root,rel));
   if(original.length<60000||original.includes(Buffer.from('ANIM')))continue;
   const result=await page.evaluate(async base64=>{
    const img=new Image();
    img.src='data:image/webp;base64,'+base64;
    await img.decode();
    if(img.width<1000)return null;
    const canvas=document.createElement('canvas');
    canvas.width=720;
    canvas.height=Math.round(720*img.height/img.width);
    const context=canvas.getContext('2d');
    context.imageSmoothingQuality='high';
    context.drawImage(img,0,0,canvas.width,canvas.height);
    return {width:img.width,data:canvas.toDataURL('image/webp',.85).split(',')[1]};
   },original.toString('base64'));
   if(!result)continue;
   const small=Buffer.from(result.data,'base64');
   if(small.length>original.length*.78)continue;
   const out=path.join(root,'compact',rel);
   fs.mkdirSync(path.dirname(out),{recursive:true});
   fs.writeFileSync(out,small);
   widths[key]=result.width;
  }
  fs.writeFileSync('src/system/photo-widths.json',JSON.stringify(widths,null,2)+'\n');
  console.log('Mobile photos generated:',Object.keys(widths).length);
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
