// Copies images from the WordPress site into public/img (skips existing ones).
// Run this while WordPress is still online, then commit public/img.
import {mkdir,writeFile,access} from 'node:fs/promises';
const base='https://ceusconsulting.com/wp-content/uploads/';
const files=['Jun-2022-White-Rubik-regular-light.svg','CEUS-expert-coaching-a-team-of-radiologists.webp','Contrast-Ultrasound-Coaching.jpg','lecture.webp','us3.webp','POST_LinkedIn_Webinar_13.12.2023.webp','ukcardio24.jpg','A2_navy_square.ico',...['Canon','Esaote','GE','Mindray','Philips','Siemens'].map(n=>n+'-1920x1085.png'),'Samsung_old_logo_before_year_2015.svg-1920x638.webp'];
await mkdir('public/img',{recursive:true});
for(const f of files){
  const out='public/img/'+f;
  try{await access(out);continue}catch{}
  const r=await fetch(base+f);
  if(r.ok) await writeFile(out,Buffer.from(await r.arrayBuffer()));
  else console.warn('Missing:',f,r.status);
}

// Webinar artwork
await mkdir('public/img/webinars',{recursive:true});
for(const f of ['Ad_LinkedIn_Webinar_15.05.2023_V3.webp','Flyer-Cardio_2024_FINAL-small.webp','POST_LinkedIn_Webinar_13.12.2023.webp','Program-UK-Cardio-2023.webp','POST_LinkedIn_October_13_V2.webp','POST_LinkedIn.webp','Program.webp','1200-x-627-hr.webp','Post_LinkedIn-no-back-1200.webp','Ibiscus-2020.jpg']){
  const out='public/img/webinars/'+f;
  try{await access(out);continue}catch{}
  const r=await fetch('https://ceusconsulting.com/webinars/wp-content/uploads/2025/09/'+f);
  if(r.ok) await writeFile(out,Buffer.from(await r.arrayBuffer()));
  else console.warn('Missing:',f,r.status);
}

// Trim empty margins from the manufacturer logos so they look evenly sized
const {default:sharp}=await import('sharp');
await mkdir('public/img/logos-trim',{recursive:true});await mkdir('public/img/logos',{recursive:true});
for(const n of ['Canon','Esaote','GE','Mindray','Philips','Samsung','Siemens']){
  const src='public/img/'+(n==='Samsung'?'Samsung_old_logo_before_year_2015.svg-1920x638.webp':n+'-1920x1085.png');
  try{await sharp(src).trim().png().toFile(`public/img/logos-trim/${n.toLowerCase()}.png`)}catch(e){console.warn('Logo not trimmed:',n,e.message)}
}
