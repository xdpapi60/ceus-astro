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
