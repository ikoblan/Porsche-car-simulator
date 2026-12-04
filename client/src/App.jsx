import {useEffect,useRef,useState} from 'react';
import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import Lenis from 'lenis';
import {Search,Trash2,Save,GitCompare,Play,Printer,X,FileText,Heart,Sparkles,Share2,Camera,Shuffle} from 'lucide-react';import CarStage from './CarStage.jsx';
gsap.registerPlugin(ScrollTrigger);
const PAINTS={'Чёрный металлик (Jet Black)':'#0a0a0c','Красный (Guards Red)':'#D5001C','Серебристый (GT Silver)':'#b4b8bd','Жёлтый (Racing Yellow)':'#ffd200','Синий (Shark Blue)':'#1b6fb5','Зелёный (Python Green)':'#3a7d44'};
const WHEELS={'Матовое золото (Satin Neodyme)':'#C9A96E','Серебристый сплав (GT Silver)':'#c8ccd0','Чёрный глянец (Gloss Black)':'#111111'};
const SERIES=[['All','Все модели'],['911','911'],['718','718'],['Taycan','Taycan'],['Panamera','Panamera'],['Cayenne','Cayenne'],['Macan','Macan'],['Legends','Легенды']];
const PT={ICE:'ДВС',Hybrid:'Гибрид',Electric:'Электро'},DR={RWD:'Задний привод',AWD:'Полный привод'};
const sm=(p,a,b)=>{const x=Math.min(1,Math.max(0,(p-a)/(b-a)));return x*x*(3-2*x)};
const code=(b,m)=>`PEM-${m.slug.replace(/\W/g,'').slice(0,4).toUpperCase()}-${String(b.id).padStart(5,'0')}`;
const NP=[[60,200],[90,140],[160,120],[220,150],[270,100],[340,70],[420,90],[470,140],[540,130],[560,200],[520,250],[450,230],[400,280],[330,310],[260,280],[200,310],[130,290],[80,250]];
const PD=(()=>{const p=NP,n=p.length;let d=`M${p[0]}`;for(let i=0;i<n;i++){const a=p[(i-1+n)%n],b=p[i],c=p[(i+1)%n],e=p[(i+2)%n];d+=`C${b[0]+(c[0]-a[0])/6},${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6},${c[1]-(e[1]-b[1])/6} ${c[0]},${c[1]}`}return d+'Z'})();
const secs=t=>{const [m,x]=t.split(':');return +m*60+ +x},fmt=x=>`${Math.floor(x/60)}:${(x%60).toFixed(3).padStart(6,'0')}`;
function Chrono({t=0,size=104}){const s=t%60,m=Math.floor(t/60)%30;return <svg width={size} height={size} viewBox="0 0 120 120"><circle cx="60" cy="60" r="57" fill="#08080a" stroke="#C9A96E" strokeOpacity=".5"/>{[...Array(60)].map((_,i)=><line key={i} x1="60" y1="6" x2="60" y2={i%5?9:13} stroke="#aaa" strokeWidth={i%5?.6:1.4} transform={`rotate(${i*6} 60 60)`}/>)}<circle cx="60" cy="86" r="14" fill="none" stroke="#555"/><line x1="60" y1="86" x2="60" y2="75" stroke="#C9A96E" transform={`rotate(${m*12} 60 86)`}/><line x1="60" y1="60" x2="60" y2="12" stroke="#D5001C" strokeWidth="1.6" transform={`rotate(${s*6} 60 60)`}/><text x="60" y="40" textAnchor="middle" fontSize="7" fill="#aaa" letterSpacing="2">SPORT CHRONO</text></svg>}
function Tach({rpm}){const a=v=>-135+v/9000*270,pt=(v,r)=>{const t=(a(v)-90)*Math.PI/180;return [50+r*Math.cos(t),50+r*Math.sin(t)]};
 return <svg width="96" height="96" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#08080a" stroke="#ffffff22"/><path d={`M${pt(7500,44)} A44 44 0 0 1 ${pt(9000,44)}`} stroke="#D5001C" strokeWidth="3" fill="none"/>
 {[...Array(10)].map((_,i)=>{const [x,y]=pt(i*1000,34);return <text key={i} x={x} y={y+3} fontSize="8" textAnchor="middle" fill={i>=8?'#D5001C':'#ddd'}>{i}</text>})}
 <line x1="50" y1="50" x2="50" y2="10" stroke="#C9A96E" strokeWidth="2" transform={`rotate(${a(rpm)} 50 50)`}/><circle cx="50" cy="50" r="3" fill="#C9A96E"/><text x="50" y="72" textAnchor="middle" fontSize="6" fill="#999">×1000 об/мин</text><text x="50" y="86" textAnchor="middle" fontSize="9" fill="#fff" fontFamily="monospace">{Math.round(rpm)}</text></svg>}
function Battle({A,B}){
 const path=useRef(),raf=useRef(),[t,setT]=useState(0),[run,setRun]=useState(false);
 const ta=secs(A.nurburgring_time),tb=secs(B.nurburgring_time),tm=Math.min(ta,tb),D=14,end=D*Math.max(ta,tb)/tm+.5;
 useEffect(()=>{setRun(false);setT(0)},[A.slug,B.slug]);
 useEffect(()=>{if(!run)return;const t0=performance.now(),f=n=>{const x=(n-t0)/1000;setT(x);if(x<end)raf.current=requestAnimationFrame(f);else setRun(false)};raf.current=requestAnimationFrame(f);return()=>cancelAnimationFrame(raf.current)},[run]);
 const st=(M,tt)=>{const k=1+(M.horsepower/M.weight_kg-.35)*.6,u=Math.min(1,t/(D*tt/tm)),e=1-Math.pow(1-u,k),L=path.current?.getTotalLength()||0,q=path.current?.getPointAtLength(e*L)||{x:0,y:0};return {x:q.x,y:q.y,lap:u*tt,pw:Math.round(M.horsepower/M.weight_kg*1000)}};
 const a=st(A,ta),b=st(B,tb);
 return <div className="mt-12 grid gap-6 md:grid-cols-[1fr_auto] items-center backdrop-blur-xl bg-white/[0.03] border border-white/10 p-6 max-w-4xl">
  <svg viewBox="0 0 600 360" className="w-full"><path ref={path} d={PD} fill="none" stroke="#ffffff30" strokeWidth="8" strokeLinecap="round"/><path d={PD} fill="none" stroke="#C9A96E55" strokeWidth="1" strokeDasharray="3 5"/>
   <text x="300" y="195" textAnchor="middle" fill="#888" fontSize="11" letterSpacing="4">NÜRBURGRING NORDSCHLEIFE</text>
   <circle cx={a.x} cy={a.y} r="8" fill="#C9A96E"/><circle cx={b.x} cy={b.y} r="8" fill="#D5001C"/></svg>
  <div className="font-mono text-xs space-y-4"><button onClick={()=>{setT(0);setRun(true)}} className="flex items-center gap-2 bg-[#D5001C] text-white px-4 py-2"><Play size={14}/>Заезд</button>
   {[[A,a,ta,'#C9A96E'],[B,b,tb,'#D5001C']].map(([M,r,tt,col])=><div key={M.slug}><p style={{color:col}}>{M.name}</p><p className="text-white text-lg">{fmt(r.lap)}</p><p>рекорд: {M.nurburgring_time} · {r.pw} л.с./т</p></div>)}
   <Chrono t={Math.max(a.lap,b.lap)%60} size={90}/></div></div>}
function Quiz({all,onPick}){
 const [a,setA]=useState({}),Q=[['use','Для чего вам Porsche?',[['track','Трек и рекорды'],['daily','Каждый день'],['family','Семья и дорога'],['collect','Коллекция']]],['pt','Тип силовой установки',[['','Не важно'],['ICE','ДВС'],['Hybrid','Гибрид'],['Electric','Электро']]],['bud','Бюджет',[[120000,'до $120 тыс.'],[250000,'до $250 тыс.'],[1e9,'без ограничений']]]];
 const done=Q.every(([k])=>k in a),res=done?all.filter(m=>m.base_price<=a.bud&&(!a.pt||m.powertrain===a.pt)).map(m=>{const t=secs(m.nurburgring_time);let sc;
  if(a.use==='track')sc=-t;else if(a.use==='daily')sc=(['911','Panamera','Taycan'].includes(m.series)?200:0)-t*.3;else if(a.use==='family')sc=(['Cayenne','Macan','Panamera'].includes(m.series)||m.slug.includes('cross')?300:0)-t*.2;else sc=(m.series==='Legends'?400:0)+m.horsepower*.1;return [m,sc]}).sort((x,y)=>y[1]-x[1]).slice(0,3):[];
 const pl=on=>`px-3 py-1.5 text-[11px] tracking-[.15em] border backdrop-blur-xl ${on?'bg-[#C9A96E]/15 border-[#C9A96E]/60 text-[#C9A96E]':'bg-white/[0.03] border-white/10 hover:border-white/30'}`;
 return <section id="quiz" className="px-8 py-16"><h2 className="silver text-4xl mb-6 flex items-center gap-3"><Sparkles/>Подбор Porsche</h2>
  <div className="space-y-4 max-w-3xl">{Q.map(([k,t,o])=><div key={k}><p className="text-xs tracking-widest mb-2">{t}</p><div className="flex flex-wrap gap-2">{o.map(([v,l])=><button key={l} onClick={()=>setA(x=>({...x,[k]:v}))} className={pl(a[k]===v)}>{l}</button>)}</div></div>)}</div>
  {done&&<div className="mt-6"><p className="text-xs tracking-widest mb-2 text-[#C9A96E]">ВАМ ПОДХОДЯТ</p>{res.length?<div className="grid gap-3 md:grid-cols-3">{res.map(([m],i)=><button key={m.slug} onClick={()=>onPick(m)} className="text-left p-4 backdrop-blur-xl bg-white/[0.03] border border-white/10 hover:border-[#C9A96E]/60"><p className="text-xs text-[#C9A96E]">№{i+1}</p><p className="text-white text-lg">{m.name}</p><p className="text-xs">{m.horsepower} л.с. · от ${(+m.base_price).toLocaleString('ru-RU')}</p></button>)}</div>:<p className="text-zinc-500">Под такие условия моделей нет — смягчите бюджет или тип привода.</p>}<button onClick={()=>setA({})} className="mt-3 text-xs underline">Начать заново</button></div>}</section>}
function Finance({m}){
 const [d,setD]=useState(20),[n,setN]=useState(60),[r,setR]=useState(7);
 const P=+m.base_price,L=P*(1-d/100),i=r/1200,pay=i?L*i/(1-Math.pow(1+i,-n)):L/n,tot=pay*n+P*d/100,f=x=>'$'+Math.round(x).toLocaleString('ru-RU');
 const sl=(l,v,set,a,b,u)=><label className="block text-xs tracking-widest">{l}: <b className="text-white">{v}{u}</b><input type="range" min={a} max={b} value={v} onChange={e=>set(+e.target.value)} className="w-full accent-[#C9A96E]"/></label>;
 return <section id="finance" className="px-8 py-16"><h2 className="silver text-4xl mb-6">Калькулятор покупки — {m.name}</h2>
  <div className="grid gap-8 md:grid-cols-2 max-w-4xl backdrop-blur-xl bg-white/[0.03] border border-white/10 p-6"><div className="space-y-5">{sl('Первый взнос',d,setD,0,70,'%')}{sl('Срок',n,setN,12,84,' мес.')}{sl('Ставка',r,setR,0,25,'%')}</div>
  <div className="font-mono space-y-3"><p className="text-xs tracking-widest text-[#C9A96E]">ПЛАТЁЖ В МЕСЯЦ</p><p className="text-4xl text-white font-light">{f(pay)}</p>
   <p className="text-xs">Цена: {f(P)} · взнос: {f(P*d/100)}</p><p className="text-xs">Переплата: {f(tot-P)} · итого: {f(tot)}</p><p className="text-[10px] text-zinc-600">Оценочный аннуитетный расчёт, не предложение банка.</p></div></div></section>}
const RM=[['hp','Мощность, л.с.',1,m=>m.horsepower],['z','Разгон 0–100, с',0,m=>+m.zero_hundred],['v','Макс. скорость, км/ч',1,m=>m.top_speed_kmh],['ring','Нюрбургринг, круг',0,m=>secs(m.nurburgring_time)],['pw','Удельная мощность, л.с./т',1,m=>Math.round(m.horsepower/m.weight_kg*1000)],['pr','Цена, $',0,m=>+m.base_price]];
function Rank({all,sel,onPick}){
 const [k,setK]=useState(0),[,lab,hi,get]=RM[k],rows=[...all].sort((a,b)=>hi?get(b)-get(a):get(a)-get(b)),best=get(rows[0]||{})||1,show=v=>k===3?fmt(v):v.toLocaleString('ru-RU');
 return <section id="rank" className="px-8 py-16"><h2 className="silver text-4xl mb-6">Рейтинг моделей</h2>
  <div className="flex flex-wrap gap-2 mb-6">{RM.map(([id,l],i)=><button key={id} onClick={()=>setK(i)} className={`px-3 py-1.5 text-[11px] tracking-[.15em] border backdrop-blur-xl ${i===k?'bg-[#C9A96E]/15 border-[#C9A96E]/60 text-[#C9A96E]':'bg-white/[0.03] border-white/10 hover:border-white/30'}`}>{l}</button>)}</div>
  <div className="space-y-1 max-w-4xl font-mono text-xs">{rows.map((m,i)=>{const v=get(m),w=Math.max(4,(hi?v/best:best/v)*100);return <div key={m.slug} onClick={()=>onPick(m)} className="grid grid-cols-[28px_190px_1fr_90px] items-center gap-3 cursor-pointer hover:bg-white/[0.03] py-1">
   <span className="text-zinc-600">{i+1}</span><span className={sel?.slug===m.slug?'text-[#C9A96E]':'text-white'}>{m.name}</span><span className="h-[3px] bg-white/10"><span className="block h-full" style={{width:w+'%',background:i===0?'#D5001C':'#C9A96E'}}/></span><span className="text-right">{show(v)}</span></div>})}</div></section>}
function Guess({all}){
 const mk=()=>{const c=all[Math.floor(Math.random()*all.length)],o=[c,...all.filter(x=>x!==c).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);return {c,o}};
 const [r,setR]=useState(mk),[ans,setAns]=useState(null),[sc,setSc]=useState([0,0]);
 const go=m=>{if(ans)return;setAns(m);setSc(([a,b])=>[a+(m===r.c?1:0),b+1])},next=()=>{setR(mk());setAns(null)};
 return <section id="game" className="px-8 py-16"><h2 className="silver text-4xl mb-2">Угадай Porsche</h2><p className="text-xs tracking-widest mb-6 font-mono">СЧЁТ: {sc[0]} / {sc[1]}</p>
  <div className="max-w-3xl backdrop-blur-xl bg-white/[0.03] border border-white/10 p-6"><div className="grid grid-cols-2 gap-4 font-mono mb-6">{[['Двигатель',r.c.engine_ru],['Мощность',r.c.horsepower+' л.с.'],['Разгон 0–100',r.c.zero_hundred+' с'],['Год',r.c.year]].map(([a,b])=><div key={a}><p className="text-[10px] tracking-widest text-[#C9A96E]">{a}</p><p className="text-white">{b}</p></div>)}</div>
  <div className="grid gap-2 sm:grid-cols-2">{r.o.map(m=><button key={m.slug} onClick={()=>go(m)} className={`p-3 text-left border text-sm ${ans&&m===r.c?'border-[#C9A96E] text-[#C9A96E]':ans===m?'border-[#D5001C] text-[#D5001C]':'border-white/10 hover:border-white/30'}`}>{m.name}</button>)}</div>
  {ans&&<button onClick={next} className="mt-4 bg-[#D5001C] text-white px-4 py-2 text-sm">{ans===r.c?'Верно! Дальше':'Неверно. Дальше'}</button>}</div></section>}
function History({all,sel,onPick}){
 const rows=[...all].sort((a,b)=>a.year-b.year||a.horsepower-b.horsepower);
 return <section id="history" className="py-16"><h2 className="silver text-4xl mb-6 px-8">История моделей</h2>
  <div className="flex gap-4 overflow-x-auto px-8 pb-4">{rows.map(m=><button key={m.slug} onClick={()=>onPick(m)} className={`shrink-0 w-52 text-left p-4 backdrop-blur-xl bg-white/[0.03] border ${sel?.slug===m.slug?'border-[#C9A96E]':'border-white/10'} hover:border-white/30`}>
   <p className="font-mono text-3xl text-[#C9A96E] font-light">{m.year}</p><div className="h-px bg-white/10 my-3"/><p className="text-white">{m.name}</p><p className="text-xs mt-1">{m.horsepower} л.с. · {m.top_speed_kmh} км/ч</p></button>)}</div></section>}
function Engine({ev}){
 const [on,setOn]=useState(false),[rpm,setRpm]=useState(0),A=useRef({}),th=useRef(false);
 const stop=()=>{clearInterval(A.current.iv);A.current.ctx?.close();A.current={};setOn(false);setRpm(0)};
 const start=()=>{if(on)return stop();const ctx=new AudioContext(),out=ctx.createGain(),lp=ctx.createBiquadFilter();out.gain.value=.22;lp.type='lowpass';lp.frequency.value=ev?5000:1300;out.connect(lp);lp.connect(ctx.destination);
  const M=ev?[1,2,3.01]:[1,.5,2.01],T=ev?['sine','triangle','sine']:['sawtooth','square','sawtooth'];
  const os=M.map((_,i)=>{const o=ctx.createOscillator(),gn=ctx.createGain();o.type=T[i];gn.gain.value=i?.35:.6;o.connect(gn);gn.connect(out);o.start();return o});
  let r=ev?0:900;const iv=setInterval(()=>{const tg=th.current?(ev?9000:7500):(ev?0:900);r+=(tg-r)*.07;const f=ev?100+r/9000*1500:r/60*3;os.forEach((o,i)=>o.frequency.setTargetAtTime(f*M[i],ctx.currentTime,.03));out.gain.setTargetAtTime(ev&&r<50?0:.22,ctx.currentTime,.05);setRpm(r)},33);
  A.current={ctx,iv};setOn(true)};
 useEffect(()=>stop,[]);
 return <div className="flex items-center gap-3 backdrop-blur-xl bg-white/[0.03] border border-white/10 px-3 py-1">
  <Tach rpm={rpm}/>
  <button onClick={start} className="text-xs tracking-widest border border-[#C9A96E] text-[#C9A96E] px-3 py-2">{on?'ЗАГЛУШИТЬ':'ЗАПУСТИТЬ ДВИГАТЕЛЬ'}</button>
  {on&&<button onPointerDown={()=>th.current=true} onPointerUp={()=>th.current=false} onPointerLeave={()=>th.current=false} className="text-xs tracking-widest bg-[#D5001C] text-white px-4 py-2">ГАЗ</button>}</div>}
function Launch({m}){
 const [s,setS]=useState({t:0,v:0,g:0}),r=useRef();useEffect(()=>()=>cancelAnimationFrame(r.current),[]);
 const go=()=>{cancelAnimationFrame(r.current);const T=+m.zero_hundred,t0=performance.now();
  const f=now=>{const t=Math.min(T,(now-t0)/1000),u=t/T;setS({t,v:100*(1-Math.pow(1-u,1.5)),g:u>=1?0:150/T*Math.sqrt(1-u)/3.6/9.81});if(t<T)r.current=requestAnimationFrame(f)};r.current=requestAnimationFrame(f)};
 return <div className="flex flex-wrap items-center gap-8"><Chrono t={s.t}/><button onClick={go} className="flex items-center gap-2 bg-[#D5001C] text-white px-5 py-3 text-sm"><Play size={14}/>СТАРТ 0–100 КМ/Ч</button>
  {[['Скорость',s.v.toFixed(0)+' км/ч'],['Время',s.t.toFixed(2)+' с'],['Перегрузка',s.g.toFixed(2)+' G'],['Паспорт',m.zero_hundred+' с']].map(([a,b])=><div key={a}><p className="text-xs tracking-widest">{a}</p><p className="text-3xl text-white font-light">{b}</p></div>)}</div>}
function Cert({b,m,onClose}){const rows=[['Мощность',m.horsepower+' л.с.'],['Крутящий момент',m.torque_nm+' Н·м'],['Разгон 0–100 км/ч',m.zero_hundred+' с'],['Макс. скорость',m.top_speed_kmh+' км/ч'],['Коэффициент Cx',m.cd],['Подвеска',m.suspension_ru]];
 return <div className="fixed inset-0 z-[60] bg-black/85 grid place-items-center p-4"><div className="cert bg-[#0a0a0a] border-2 border-[#C9A96E] p-10 max-w-xl w-full text-center relative">
  <button onClick={onClose} className="absolute top-3 right-3 no-print"><X/></button><p className="tracking-[.5em] text-xs text-[#C9A96E]">PORSCHE EXCLUSIVE MANUFAKTUR</p>
  <h3 className="silver text-3xl my-3">Сертификат индивидуальной спецификации</h3><p className="text-white text-xl">{m.name}</p><p className="text-xs mt-1">{m.engine_ru}</p>
  <p className="my-4 text-sm">Окраска: <b className="text-white">{b.paint}</b><br/>Диски: <b className="text-white">{b.wheel}</b></p>
  <div className="grid grid-cols-2 gap-2 text-sm text-left my-4">{rows.map(([a,v])=><div key={a} className="border-b border-zinc-800 py-1"><span className="text-zinc-500">{a}: </span><span className="text-white">{v}</span></div>)}</div>
  <p className="tracking-[.3em] text-[#C9A96E]">КОД СБОРКИ {code(b,m)}</p><button onClick={()=>print()} className="no-print mt-5 flex items-center gap-2 mx-auto bg-[#D5001C] text-white px-4 py-2 text-sm"><Printer size={14}/>Печать / PDF</button></div></div>}
export default function App(){
 const [models,setModels]=useState([]),[all,setAll]=useState([]),[series,setSeries]=useState('All'),[search,setSearch]=useState(''),[pt,setPt]=useState(''),[dr,setDr]=useState(''),
  [sel,setSel]=useState(null),[paint,setPaint]=useState(Object.keys(PAINTS)[1]),[wheel,setWheel]=useState(Object.keys(WHEELS)[0]),[builds,setBuilds]=useState([]),[cmp,setCmp]=useState(['','']),[mode,setMode]=useState('studio'),[copied,setCopied]=useState(false),[onlyFav,setOnlyFav]=useState(false),[fav,setFav]=useState(()=>{try{return JSON.parse(localStorage.getItem('fav')||'[]')}catch{return[]}}),[cert,setCert]=useState(null),
  prog=useRef(0),track=useRef(),hud=useRef();
 const loadB=()=>fetch('/api/builds').then(r=>r.json()).then(setBuilds).catch(()=>{});
 useEffect(()=>{fetch('/api/models').then(r=>r.json()).then(d=>{setAll(d);const H=new URLSearchParams(location.hash.slice(1));setSel(d.find(x=>x.slug===H.get('m'))||d[0]);if(PAINTS[H.get('p')])setPaint(H.get('p'));if(WHEELS[H.get('w')])setWheel(H.get('w'));setCmp([d[0]?.slug,d[1]?.slug])}).catch(()=>{});loadB()},[]);
 useEffect(()=>{const q=new URLSearchParams({series,search});if(pt)q.set('powertrain',pt);if(dr)q.set('drivetrain',dr);fetch('/api/models?'+q).then(r=>r.json()).then(setModels).catch(()=>{})},[series,search,pt,dr]);
 useEffect(()=>{const l=new Lenis();l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0);
  const st=ScrollTrigger.create({trigger:track.current,start:'top top',end:'bottom bottom',scrub:true,onUpdate:s=>{prog.current=s.progress;
   hud.current.querySelectorAll('.hud').forEach(h=>h.style.opacity=sm(s.progress,.15,.35)*(1-sm(s.progress,.5,.62)));
   hud.current.querySelector('#hero').style.opacity=1-sm(s.progress,0,.12)}});
  return()=>{st.kill();l.destroy()}},[]);
 const tf=slug=>setFav(f=>{const n=f.includes(slug)?f.filter(x=>x!==slug):[...f,slug];try{localStorage.setItem('fav',JSON.stringify(n))}catch{}return n});
 const link=()=>{navigator.clipboard?.writeText(`${location.origin}/#${new URLSearchParams({m:sel.slug,p:paint,w:wheel})}`);setCopied(true);setTimeout(()=>setCopied(false),1500)};
 const pick=m=>{setSel(m);scrollTo({top:0,behavior:'smooth'})};
 const save=async()=>{const r=await fetch('/api/builds',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model_slug:sel.slug,paint,wheel,name:`${sel.name} — ${paint}`})});const b=await r.json();loadB();setCert({b,m:sel})};
 useEffect(()=>{const k=e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||!all.length||e.key.length>1&&!e.key.startsWith('Arrow'))return;const i=all.findIndex(x=>x.slug===sel?.slug);
  if(e.key==='ArrowRight')setSel(all[(i+1)%all.length]);else if(e.key==='ArrowLeft')setSel(all[(i-1+all.length)%all.length]);else if('1234'.includes(e.key))setMode(['studio','night','xray','cfd'][+e.key-1])};
  addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[all,sel]);
 const del=async id=>{await fetch('/api/builds/'+id,{method:'DELETE'});loadB()};
 const df=sel?Math.round(.5*1.225*55.6**2*2.1*Math.max(0,(+sel.cd-.2)*3)/9.81):0;
 const A=all.find(m=>m.slug===cmp[0]),B=all.find(m=>m.slug===cmp[1]);
 const rows=[['Мощность (л.с.)','horsepower'],['Крутящий момент (Н·м)','torque_nm'],['Разгон 0–100 км/ч (с)','zero_hundred'],['Макс. скорость (км/ч)','top_speed_kmh'],['Коэффициент Cx','cd'],['Тормозной путь 100–0 (м)','braking_100_0_m'],['Цена ($)','base_price']];
 const pill=a=>`px-3 py-1.5 text-[11px] tracking-[.2em] uppercase backdrop-blur-xl border ${a?'bg-[#C9A96E]/15 border-[#C9A96E]/60 text-[#C9A96E]':'bg-white/[0.03] border-white/10 hover:border-white/30'}`;
 return <div className="bg-black min-h-screen">
  <style>{'@media print{body *{visibility:hidden}.cert,.cert *{visibility:visible}.cert{position:fixed;inset:0;max-width:none}.no-print{display:none}}'}</style>
  <nav className="fixed top-0 inset-x-0 z-50 flex justify-between px-8 py-4 bg-gradient-to-b from-black"><b className="silver tracking-[.4em]">PORSCHE</b>
   <div className="flex gap-6 text-xs tracking-widest">{[['models','МОДЕЛИ'],['studio','КОНФИГУРАТОР'],['garage','МОЙ ГАРАЖ'],['quiz','ПОДБОР'],['rank','РЕЙТИНГ'],['game','ИГРА'],['history','ИСТОРИЯ'],['compare','СРАВНЕНИЕ']].map(([s,t])=><a key={s} href={'#'+s} className="hover:text-white">{t}</a>)}</div></nav>
  <div ref={track} style={{height:'500vh'}}><div ref={hud} className="sticky top-0 h-screen overflow-hidden">
   <CarStage model={sel} paint={PAINTS[paint]} wheel={WHEELS[wheel]} prog={prog} mode={mode}/>
   <div id="hero" className="absolute bottom-28 left-8 pointer-events-none"><p className="text-xs tracking-[.4em] text-[#C9A96E]">{sel?.series} / {sel?.year}</p><h1 className="silver text-6xl font-light">{sel?.name}</h1><p className="mt-2 text-sm text-zinc-500">Прокрутите для инженерного разбора · Двигайте курсор для обзора</p><p className="mt-1 text-[10px] tracking-widest text-zinc-600 font-mono">← → СМЕНА МОДЕЛИ · 1–4 РЕЖИМЫ</p></div>
   {sel&&<><div className="hud top-24 left-1/2 -translate-x-1/2">Двигатель<b>{sel.engine_ru}</b></div>
   <div className="hud top-32 left-8">Аэродинамика<b>{sel.cd} CX</b></div><div className="hud top-32 right-8">Мощность<b>{sel.horsepower} Л.С.</b></div>
   <div className="hud top-1/2 right-8">Макс. скорость<b>{sel.top_speed_kmh} КМ/Ч</b></div><div className="hud bottom-28 left-8">Подвеска<b>{sel.suspension_ru}</b></div>
   <div className="hud bottom-28 right-8">Торможение<b>100–0 КМ/Ч ЗА {sel.braking_100_0_m} М</b></div></>}
   {mode==='cfd'&&sel&&<><div className="tel top-24 right-8">Прижимная сила (расч., 200 км/ч)<b>{df} кг</b></div><div className="tel top-24 left-8">Коэффициент Cx<b>{sel.cd}</b></div></>}
   <div className="absolute bottom-4 inset-x-0 flex flex-wrap justify-center items-center gap-2 z-10">
    {[['studio','Студия'],['night','Ночной трек'],['xray','Рентген / CAD'],['cfd','Аэротруба (CFD)']].map(([v,t])=><button key={v} onClick={()=>setMode(v)} className={pill(mode===v)}>{t}</button>)}<button onClick={()=>all.length&&setSel(all[Math.floor(Math.random()*all.length)])} className={pill(false)}><Shuffle size={12} className="inline mr-2"/>Случайная</button><button title="Сохранить кадр" onClick={()=>{const c=document.querySelector('canvas'),a=document.createElement('a');a.href=c.toDataURL('image/png');a.download=`${sel.slug}.png`;a.click()}} className={pill(false)}><Camera size={12} className="inline mr-2"/>Снимок</button>{sel&&<Engine key={sel.slug} ev={sel.powertrain==='Electric'}/>}</div>
  </div></div>
  <section id="models" className="px-8 py-24"><h2 className="silver text-4xl mb-6">Все модели Porsche</h2>
   <div className="flex flex-wrap gap-2 mb-4">{SERIES.map(([k,t])=><button key={k} onClick={()=>setSeries(k)} className={pill(k===series)}>{t}</button>)}
    {[['','Любой тип'],['ICE','ДВС'],['Hybrid','Гибрид'],['Electric','Электро']].map(([k,t])=><button key={k} onClick={()=>setPt(k)} className={pill(k===pt)}>{t}</button>)}
    <select value={dr} onChange={e=>setDr(e.target.value)} className="bg-zinc-900 text-xs px-2"><option value="">Любой привод</option><option value="RWD">Задний привод</option><option value="AWD">Полный привод</option></select>
    <button onClick={()=>setOnlyFav(v=>!v)} className={pill(onlyFav)}>♥ Избранное ({fav.length})</button>
    <label className="flex items-center gap-2 border border-zinc-700 px-3"><Search size={14}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Поиск модели Porsche..." className="bg-transparent outline-none text-sm w-56"/></label></div>
   <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{models.filter(m=>!onlyFav||fav.includes(m.slug)).map(m=><div key={m.slug} role="button" tabIndex={0} onClick={()=>pick(m)} className={`cursor-pointer relative text-left p-5 border ${sel?.slug===m.slug?'border-[#C9A96E]':'border-zinc-800'} hover:border-zinc-500`}>
    <p className="text-xs text-[#C9A96E] tracking-widest">{m.series} · {DR[m.drivetrain]} · {PT[m.powertrain]}</p><h3 className="text-white text-xl">{m.name}</h3>
    <p className="text-sm mt-1">{m.horsepower} л.с. · 0–100 км/ч {m.zero_hundred} с · {m.top_speed_kmh} км/ч</p><p className="text-xs text-zinc-500 mt-2">{m.description_ru}</p><p className="text-xs mt-2">от ${(+m.base_price).toLocaleString('ru-RU')}</p><button title="В избранное" onClick={e=>{e.stopPropagation();tf(m.slug)}} className="absolute top-4 right-4"><Heart size={16} fill={fav.includes(m.slug)?'#D5001C':'none'} color={fav.includes(m.slug)?'#D5001C':'#888'}/></button></div>)}</div></section>
  {sel&&<section className="px-8 py-12"><h2 className="silver text-4xl mb-6">Launch Control — {sel.name}</h2><Launch key={sel.slug} m={sel}/></section>}
  {all.length>0&&<Quiz all={all} onPick={pick}/>}
  {sel&&<Finance m={sel}/>}
  <section id="studio" className="px-8 py-16"><h2 className="silver text-4xl mb-6">Конфигуратор — {sel?.name}</h2>
   <p className="text-xs tracking-widest mb-2">ЦВЕТ КУЗОВА</p><div className="flex gap-3 mb-2">{Object.entries(PAINTS).map(([n,c])=><button key={n} title={n} onClick={()=>setPaint(n)} className={`w-9 h-9 rounded-full border-2 ${n===paint?'border-[#C9A96E]':'border-zinc-700'}`} style={{background:c}}/>)}</div><p className="text-sm mb-6 text-white">{paint}</p>
   <p className="text-xs tracking-widest mb-2">ДИСКИ</p><div className="flex flex-wrap gap-2 mb-6">{Object.keys(WHEELS).map(n=><button key={n} onClick={()=>setWheel(n)} className={pill(n===wheel)}>{n}</button>)}</div>
   <button onClick={save} className="flex items-center gap-2 bg-[#D5001C] text-white px-5 py-2 text-sm"><Save size={14}/>Сохранить в «Мой гараж»</button><button onClick={link} className={pill(false)+' mt-3'}><Share2 size={12} className="inline mr-2"/>{copied?'Ссылка скопирована':'Поделиться сборкой'}</button><p className="text-xs mt-2 text-zinc-500">Цвет применяется к стенду наверху страницы.</p></section>
  <section id="garage" className="px-8 py-16"><h2 className="silver text-4xl mb-6">Мой гараж</h2>{builds.length>0&&<button onClick={()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(builds,null,2)],{type:'application/json'}));a.download='my-porsche-garage.json';a.click()}} className={pill(false)+' mb-4'}>Экспорт гаража (JSON)</button>}
   {!builds.length&&<p className="text-zinc-500">Сохранённых сборок пока нет.</p>}{builds.map(b=>{const m=all.find(x=>x.slug===b.model_slug);return <div key={b.id} className="flex justify-between items-center border-b border-zinc-800 py-3"><span><b className="text-white">{b.model_name}</b> — {b.paint}, {b.wheel}</span><span className="flex gap-4"><button title="Сертификат" onClick={()=>m&&setCert({b,m})}><FileText size={16}/></button><button title="Удалить" onClick={()=>del(b.id)}><Trash2 size={16}/></button></span></div>})}</section>
  {all.length>0&&<History all={all} sel={sel} onPick={pick}/>}
  {all.length>3&&<Guess all={all}/>}
  {all.length>0&&<Rank all={all} sel={sel} onPick={pick}/>}
  <section id="compare" className="px-8 py-16 pb-32"><h2 className="silver text-4xl mb-6 flex items-center gap-3"><GitCompare/>Сравнение моделей</h2>
   <div className="grid grid-cols-3 gap-4 max-w-3xl"><span/>{[0,1].map(i=><select key={i} value={cmp[i]||''} onChange={e=>setCmp(c=>c.map((v,j)=>j===i?e.target.value:v))} className="bg-zinc-900 p-2 text-sm">{all.map(m=><option key={m.slug} value={m.slug}>{m.name}</option>)}</select>)}
    {A&&B&&rows.map(([l,k])=>{const a=+A[k],b=+B[k],low=['zero_hundred','cd','braking_100_0_m','base_price'].includes(k),w=a===b?0:(a<b)===low?1:2;
     return [<span key={l} className="text-xs tracking-widest py-2">{l}</span>,<span key={l+'a'} className={w===1?'text-[#C9A96E]':'text-white'}>{a.toLocaleString('ru-RU')}</span>,<span key={l+'b'} className={w===2?'text-[#C9A96E]':'text-white'}>{b.toLocaleString('ru-RU')}</span>]})}</div>{A&&B&&<Battle A={A} B={B}/>}</section>
  {cert&&<Cert {...cert} onClose={()=>setCert(null)}/>}
 </div>}
