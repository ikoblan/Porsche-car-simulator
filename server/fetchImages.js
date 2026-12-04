import fs from 'fs';import path from 'path';
const dir=path.resolve(import.meta.dirname,'../client/public/cars');fs.mkdirSync(dir,{recursive:true});
for(const f of fs.readdirSync(dir))if(f.endsWith('.svg'))fs.unlinkSync(`${dir}/${f}`);
const H={'User-Agent':'PorscheStudioShowcase/2.0 (EducationalProject)'},sleep=ms=>new Promise(r=>setTimeout(r,ms));
const SERIES={'911':'Porsche 911 GT3 RS',718:'Porsche 718 Cayman GT4 RS',Taycan:'Porsche Taycan Turbo S',Panamera:'Porsche Panamera Turbo',Cayenne:'Porsche Cayenne Turbo GT',Macan:'Porsche Macan',Legends:'Porsche 918 Spyder'};
const MODELS={'911-gt2-rs':'Porsche 911 GT2 RS','911-gt3-rs':'Porsche 911 GT3 RS','911-gt3-touring':'Porsche 911 GT3 Touring','911-turbo-s':'Porsche 911 Turbo S','911-carrera-gts':'Porsche 911 Carrera GTS','911-targa-4-gts':'Porsche 911 Targa 4 GTS','911-dakar':'Porsche 911 Dakar','718-cayman-gt4-rs':'Porsche 718 Cayman GT4 RS','718-spyder-rs':'Porsche 718 Spyder RS','718-cayman-gts-40':'Porsche 718 Cayman GTS 4.0','taycan-turbo-gt':'Porsche Taycan Turbo GT','taycan-turbo-s':'Porsche Taycan Turbo S','taycan-cross-turismo':'Porsche Taycan Cross Turismo','panamera-turbo-e-hybrid':'Porsche Panamera Turbo E-Hybrid','panamera-gts':'Porsche Panamera GTS','cayenne-turbo-gt':'Porsche Cayenne Turbo GT','cayenne-gts-coupe':'Porsche Cayenne Coupe','macan-turbo-electric':'Porsche Macan Electric','macan-gts':'Porsche Macan GTS','918-spyder':'Porsche 918 Spyder','carrera-gt':'Porsche Carrera GT','959':'Porsche 959'};
const get=async u=>{let st=0;for(let i=0;i<4;i++){const r=await fetch(u,{headers:H});if(r.ok)return r;st=r.status;if(![429,503].includes(st))break;await sleep(3000*(i+1))}throw new Error('HTTP '+st)};
const bad=/interior|engine|wheel|logo|dashboard|badge|seat|detail|cockpit|steering|diagram|drawing|cutaway|\.svg/i;
async function grab(name,q){
 const api='https://commons.wikimedia.org/w/api.php?'+new URLSearchParams({action:'query',generator:'search',gsrsearch:q,gsrnamespace:'6',gsrlimit:'8',prop:'imageinfo',iiprop:'url|size|mime',iiurlwidth:'1920',format:'json'});
 const pages=Object.values((await (await get(api)).json()).query?.pages||{});
 const cand=pages.map(p=>({t:p.title,i:p.imageinfo?.[0]})).filter(x=>x.i&&/image\/(jpeg|png)/.test(x.i.mime)&&!bad.test(x.t)&&x.i.width>=1200)
  .sort((a,b)=>Math.abs(a.i.width/a.i.height-1.6)-Math.abs(b.i.width/b.i.height-1.6));
 for(const c of cand){try{
  const b=Buffer.from(await (await get(c.i.thumburl||c.i.url)).arrayBuffer()),f=`${dir}/${name}.jpg`;
  const magic=(b[0]===0xFF&&b[1]===0xD8&&b[2]===0xFF)||(b[0]===0x89&&b[1]===0x50&&b[2]===0x4E&&b[3]===0x47);
  if(!magic||b.length<=40000)continue;fs.writeFileSync(f,b);if(fs.statSync(f).size<=40000){fs.unlinkSync(f);continue}
  console.log(`OK   ${name.padEnd(26)} ${(fs.statSync(f).size/1024).toFixed(0)} КБ  ← ${c.t}`);return true}catch(e){}}
 console.log(`FAIL ${name} (${cand.length} кандидатов из ${pages.length})`);return false}
const have=n=>fs.existsSync(`${dir}/${n}.jpg`);
for(const [n,q] of [...Object.entries(SERIES),...Object.entries(MODELS)]){try{await grab(n,q)}catch(e){console.log(`FAIL ${n}: ${e.message}`)}await sleep(1000)}
const miss=Object.keys(MODELS).filter(n=>!have(n));
console.log(`\nФото моделей: ${Object.keys(MODELS).length-miss.length}/22; серии: ${Object.keys(SERIES).filter(have).length}/7`);
if(miss.length)console.log('Без собственного фото (покажется фото серии):',miss.join(', '));
