import {useEffect,useRef} from 'react';
const cl=x=>Math.min(1,Math.max(0,x));
const WM=m=>m.series==='Legends'?(m.slug==='918-spyder'?'918':m.slug==='959'?'959':'CGT'):m.series.toUpperCase();
export default function CarStage({model,paint,mode,prog}){
 const ref=useRef(),P=useRef({});P.current={model,paint,mode};
 useEffect(()=>{
  const c=ref.current,g=c.getContext('2d'),off=document.createElement('canvas'),og=off.getContext('2d');
  let img=null,slug,raf,mx=.5,my=.5,sm=[],fl=[],T=0;
  const load=m=>{slug=m.slug;img=null;const ok=t=>()=>{if(slug===m.slug)img=t},a=new Image();a.onload=ok(a);
   a.onerror=()=>{const s=new Image();s.onload=ok(s);s.src=`/cars/${m.series}.jpg`};a.src=`/cars/${m.slug}.jpg`};
  const mv=e=>{mx=e.clientX/innerWidth;my=e.clientY/innerHeight};addEventListener('pointermove',mv);
  const loop=()=>{raf=requestAnimationFrame(loop);T+=.016;
   const {model:m,paint:pc,mode:md}=P.current;if(!m)return;
   if(c.width!==c.clientWidth||c.height!==c.clientHeight){c.width=c.clientWidth;c.height=c.clientHeight}
   if(slug!==m.slug)load(m);
   const W=c.width,H=c.height,p=prog.current,ln=cl((p-.55)/.45),xr=Math.max(cl(p/.4)*(1-cl((p-.55)/.1)),md==='xray'?1:0),nt=md==='night';
   g.globalCompositeOperation='source-over';g.globalAlpha=1;g.filter='none';g.fillStyle='#060607';g.fillRect(0,0,W,H);
   g.font=`700 ${W*.22}px "Space Grotesk",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=1;g.strokeStyle='rgba(255,255,255,.07)';g.strokeText(WM(m),W/2-(mx-.5)*40,H*.4);
   if(!img){g.fillStyle='#777';g.font='13px "JetBrains Mono",monospace';g.fillText('Фото не загружено — выполните: node server/fetchImages.js',W/2,H/2);return}
   const bw=Math.min(W*.78,H*1.6),bh=bw*img.naturalHeight/img.naturalWidth,x0=W/2-bw/2-(mx-.5)*30+ln*ln*W*1.4,y0=H*.48-bh/2-(my-.5)*10,fy=y0+bh*.9;
   if(off.width!==Math.round(bw)||off.height!==Math.round(bh)){off.width=Math.round(bw);off.height=Math.round(bh)}
   og.globalCompositeOperation='source-over';og.globalAlpha=1;og.clearRect(0,0,bw,bh);og.drawImage(img,0,0,bw,bh);
   og.globalCompositeOperation='color';og.globalAlpha=.3;og.fillStyle=pc;og.fillRect(0,0,bw,bh);
   og.globalCompositeOperation='soft-light';og.globalAlpha=1;const sx=mx*W-x0,sy=bh*.25,sg=og.createRadialGradient(sx,sy,0,sx,sy,bw*.45);sg.addColorStop(0,'rgba(255,255,255,.6)');sg.addColorStop(1,'rgba(255,255,255,0)');og.fillStyle=sg;og.fillRect(0,0,bw,bh);
   og.globalCompositeOperation='destination-in';og.save();og.translate(bw/2,bh/2);og.scale(1,bh/bw);
   const rg=og.createRadialGradient(0,0,0,0,0,bw/2);rg.addColorStop(0,'#fff');rg.addColorStop(.6,'#fff');rg.addColorStop(1,'rgba(0,0,0,0)');og.fillStyle=rg;og.fillRect(-bw/2,-bw/2,bw,bw);og.restore();
   const fg=g.createLinearGradient(0,fy,0,H);fg.addColorStop(0,'#0d0d10');fg.addColorStop(1,'#060607');g.fillStyle=fg;g.fillRect(0,fy,W,H-fy);
   g.save();g.filter=nt?'brightness(.4)':'none';g.translate(0,2*fy);g.scale(1,-1);g.globalAlpha=.22*(1-xr);g.drawImage(off,x0,y0);g.restore();
   g.globalAlpha=.8;g.fillStyle=fg;g.fillRect(0,fy,W,H-fy);g.globalAlpha=1;
   g.save();g.filter=nt?'brightness(.45) contrast(1.25) saturate(1.3)':'none';
   for(let k=5;k>0;k--){g.globalAlpha=.1*ln;g.drawImage(off,x0-k*ln*45,y0)}
   g.globalAlpha=1-xr*.75;g.drawImage(off,x0,y0);
   if(xr>.01){g.filter='grayscale(1) invert(1) contrast(1.8) hue-rotate(185deg) brightness(1.15)';g.globalAlpha=xr;g.drawImage(off,x0,y0)}g.restore();g.globalAlpha=1;
   if(xr>.05){const ly=y0+bh*((T*.35)%1),lg=g.createLinearGradient(0,ly-20,0,ly+2);lg.addColorStop(0,'rgba(127,208,255,0)');lg.addColorStop(1,`rgba(127,208,255,${.35*xr})`);g.fillStyle=lg;g.fillRect(x0,ly-20,bw,22)}
   if(nt){g.globalCompositeOperation='lighter';const eg=g.createRadialGradient(x0+bw/2,fy,0,x0+bw/2,fy,bw*.5);eg.addColorStop(0,'rgba(255,0,30,.25)');eg.addColorStop(1,'rgba(255,0,30,0)');g.fillStyle=eg;g.fillRect(x0,fy-bw*.25,bw,bw*.5);g.globalCompositeOperation='source-over'}
   // Аэротруба: линии потока вокруг (невидимого) объёма автомобиля, турбулентность ~ Cx
   if(md==='cfd'){const cx=x0+bw/2,cy=y0+bh*.55,a=bw*.36,b=bh*.32,turb=(+m.cd-.18)*10;
    while(fl.length<280)fl.push({x:Math.random()*W,y:H*.15+Math.random()*H*.7,h:[]});
    g.lineWidth=1.1;fl.forEach(f=>{const X=(f.x-cx)/a,Y=(f.y-cy)/b,r2=Math.max(X*X+Y*Y,.01),vX=1-(X*X-Y*Y)/(r2*r2),vY=-2*X*Y/(r2*r2);
     f.h.push([f.x,f.y]);if(f.h.length>16)f.h.shift();f.x+=6*vX;f.y+=6*vY*(b/a)+(X>.8?(Math.random()-.5)*turb:0);
     if(f.x>W||r2<.9||f.y<0||f.y>H){f.x=-10;f.y=H*.15+Math.random()*H*.7;f.h=[]}
     g.strokeStyle=vX>1.15?'rgba(201,169,110,.55)':'rgba(140,200,255,.4)';g.beginPath();f.h.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()})}
   const vg=g.createRadialGradient(W/2,H*.5,H*.35,W/2,H*.5,W*.7);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.75)');g.fillStyle=vg;g.fillRect(0,0,W,H);
   if(ln>0&&ln<.92)for(let k=0;k<6;k++)sm.push({x:W*.2+ln*ln*W*.5+Math.random()*30,y:fy-bh*.04,vx:-Math.random()*1.2,vy:-Math.random()*.6,r:10,a:.5});
   sm=sm.filter(s=>s.a>0);sm.forEach(s=>{s.x+=s.vx;s.y+=s.vy;s.r+=1.1;s.a-=.007;const r=g.createRadialGradient(s.x,s.y,0,s.x,s.y,s.r);r.addColorStop(0,`rgba(225,225,225,${s.a*.35})`);r.addColorStop(1,'rgba(225,225,225,0)');g.fillStyle=r;g.fillRect(s.x-s.r,s.y-s.r,s.r*2,s.r*2)});
   if(sm.length>900)sm.splice(0,200)};
  loop();return()=>{cancelAnimationFrame(raf);removeEventListener('pointermove',mv)}},[]);
 return <canvas ref={ref} className="absolute inset-0 w-full h-full"/>}
