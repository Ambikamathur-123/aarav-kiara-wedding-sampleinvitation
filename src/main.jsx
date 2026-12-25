import React,{useState,useEffect,useRef} from 'react';import {createRoot} from 'react-dom/client';
import {motion,AnimatePresence,MotionConfig} from 'framer-motion';
import {Volume2,VolumeX,ChevronLeft,ChevronRight,ChevronDown,X,MapPin,Sun,Leaf,Music,FerrisWheel,Flame,Sparkles} from 'lucide-react';
import {art,WEDDING,MAPS,gallery,story,events} from './data';import './index.css';
const icons={Sun,Leaf,Music,FerrisWheel,Flame,Sparkles};
const H=({children})=><h2 className="font-script text-5xl md:text-6xl text-center mb-6">{children}</h2>;
const Photo=({src,fallback,...p})=>{const [bad,set]=useState(null);return <img {...p} src={bad===src?fallback:src} onError={()=>set(src)}/>};
const Corners=()=><>{['top-0 left-0','top-0 right-0 -scale-x-100','bottom-0 left-0 -scale-y-100','bottom-0 right-0 -scale-100'].map(c=><img key={c} src={art.corner} alt="" className={`pointer-events-none absolute w-28 md:w-60 ${c}`}/>)}</>;
const Petals=({n=16})=><div aria-hidden className="pointer-events-none fixed inset-0 z-30 overflow-hidden">{Array.from({length:n},(_,i)=><motion.i key={i} className="absolute block w-3 h-4 bg-rose/70" style={{left:`${(i*61)%100}%`,borderRadius:'80% 10% 70% 30%'}} initial={{y:-30}} animate={{y:'105vh',x:[0,30,-20,15],rotate:360}} transition={{duration:8+i%6,delay:(i%8)*.7,repeat:Infinity,ease:'linear'}}/>)}</div>;

function Envelope({onOpen}){
 const [o,set]=useState(false);
 const open=()=>{if(o)return;set(true);onOpen()};
 return <div className="relative h-full grid place-items-center p-6 text-center" style={{backgroundImage:`url(${art.paper})`,color:'#642E39'}}><Corners/>
  <div className="absolute inset-3 border border-gold pointer-events-none"/>
  <div className="relative w-full max-w-md"><p className="font-script text-4xl md:text-5xl">You Are Cordially Invited</p><p className="font-serif italic text-xl mb-10">A Royal Celebration of Love</p>
   <div className="relative aspect-[4/3] card !bg-[#f3e7d3]" style={{perspective:900}}>
    <motion.div className="absolute inset-x-5 top-4 bottom-4 bg-[#FFFDF8] grid place-items-center font-script text-4xl" animate={o?{y:-90}:{y:0}} transition={{delay:.9,duration:.9}}>Aarav & Aadhya</motion.div>
    <div className="absolute inset-0 bg-[#f6ead6]" style={{clipPath:'polygon(0 0,50% 58%,100% 0,100% 100%,0 100%)'}}/>
    <motion.div className="absolute inset-x-0 top-0 h-[62%] bg-[#ecdcc0] origin-top" style={{clipPath:'polygon(0 0,100% 0,50% 100%)',zIndex:o?0:2}} animate={{rotateX:o?180:0}} transition={{delay:.35,duration:.8}}/>
    <button onClick={open} aria-label="Break the wax seal and open the invitation" className="absolute left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 w-24 h-24 z-10">
     {[0,1].map(i=><motion.span key={i} className="absolute inset-0 rounded-full grid place-items-center font-serif text-xl text-[#f0d996] shadow-lg" style={{background:'radial-gradient(circle at 35% 30%,#9c3f50,#642E39 70%)',border:'4px double #C6A46B',clipPath:i?'polygon(52% 0,100% 0,100% 100%,46% 100%,57% 55%,44% 40%)':'polygon(0 0,52% 0,44% 40%,57% 55%,46% 100%,0 100%)'}} animate={o?{x:i?60:-60,y:50,rotate:i?35:-35,opacity:0}:{}} transition={{duration:.7}}>A & A</motion.span>)}
    </button></div>
   <p className="mt-8 font-light">Tap to unveil our invitation</p></div></div>}

function Couple(){
 const [now,set]=useState(Date.now());useEffect(()=>{const t=setInterval(()=>set(Date.now()),1000);return()=>clearInterval(t)},[]);
 const s=Math.max(0,(WEDDING-now)/1000|0);
 return <div className="relative text-center card rounded-t-[14rem] px-4 pt-20 pb-10 max-w-xl mx-auto"><img src={art.pink} alt="" className="w-20 mx-auto"/>
  <h1 className="font-script text-7xl md:text-8xl leading-tight">Aarav<br/><span className="text-4xl text-gold">&</span><br/>Aadhya</h1>
  <p className="font-serif italic text-2xl my-4">Two Hearts, One Royal Beginning</p>
  <p className="font-serif text-lg">Aarav, son of Mr. Rajesh Mathur & Mrs. Sunita Mathur<br/>Aadhya, daughter of Mr. Vikram Mathur & Mrs. Meera Mathur</p>
  <div className="grid grid-cols-4 mt-8" role="timer">{[['Days',s/86400],['Hours',s/3600%24],['Minutes',s/60%60],['Seconds',s%60]].map(([l,v])=><div key={l}><b className="font-serif text-4xl tabular-nums">{Math.floor(v)}</b><p className="text-sm font-light">{l}</p></div>)}</div></div>}

function Scratch(){
 const ref=useRef(),last=useRef(),count=useRef(0);const [done,set]=useState(false);
 useEffect(()=>{const c=ref.current,x=c.getContext('2d'),g=x.createLinearGradient(0,0,600,440);['#a57f43','#f0d996','#b48c4e','#ead08c','#9d773b'].forEach((k,i)=>g.addColorStop(i/4,k));x.fillStyle=g;x.fillRect(0,0,600,440);x.strokeStyle='#fff3cc';x.lineWidth=3;x.strokeRect(18,18,564,404);x.fillStyle='#642E39';x.textAlign='center';x.font='italic 38px "Cormorant Garamond",serif';x.fillText('A little surprise awaits...',300,210);x.font='24px Jost,sans-serif';x.fillText('✿  Scratch to reveal  ✿',300,265)},[]);
 const move=e=>{if(!last.current)return;const c=ref.current,r=c.getBoundingClientRect(),x=c.getContext('2d'),p=[(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*440/r.height];x.globalCompositeOperation='destination-out';x.lineWidth=80;x.lineCap='round';x.beginPath();x.moveTo(...last.current);x.lineTo(p[0]+.1,p[1]);x.stroke();last.current=p;
  if(++count.current%12===0){const d=x.getImageData(0,0,600,440).data;let n=0,t=0;for(let i=3;i<d.length;i+=64){t++;if(!d[i])n++}if(n/t>.5)set(true)}};
 return <div className="max-w-lg mx-auto text-center"><img src={art.peach} alt="" className="w-20 mx-auto mb-4"/><div className="relative card aspect-[15/11]">
  <div className="absolute inset-0 grid content-center"><p className="font-script text-5xl">Save the Date</p><p className="font-serif text-5xl my-2">14.02.2027</p><p className="font-serif italic text-lg">Umaid Bhawan Palace, Jodhpur</p></div>
  <canvas ref={ref} width="600" height="440" aria-hidden className={`absolute inset-0 w-full h-full touch-none cursor-pointer transition-opacity duration-700 ${done?'opacity-0 pointer-events-none':''}`} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);const r=e.currentTarget.getBoundingClientRect();last.current=[(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*440/r.height];move(e)}} onPointerMove={move} onPointerUp={()=>last.current=null} onPointerCancel={()=>last.current=null}/></div>
  {done?<Petals n={24}/>:<button className="mt-6 underline" onClick={()=>set(true)}>Reveal without scratching</button>}</div>}

const Story=()=><><H>Our Love Story</H>{story.map(([t,p,src,fallback],i)=><article key={t} className={`flex flex-col gap-6 items-center mb-12 ${i%2?'md:flex-row-reverse':'md:flex-row'}`}><Photo src={src} fallback={fallback} loading="lazy" alt={`Couple photo for ${t}`} className={`w-full md:w-1/2 h-72 object-cover card ${i===1?'':'rounded-t-full'}`}/><div className="md:w-1/2 text-center"><h3 className="font-serif text-3xl mb-2">{t}</h3><p className="font-light">{p}</p></div></article>)}</>;

function Events(){
 const [open,set]=useState(-1);
 return <><H>Wedding Celebrations</H><div className="grid md:grid-cols-2 gap-7 items-start">{events.map(([name,fn,date,time,dress,desc,flower,col,ic],i)=>{const I=icons[ic];return <motion.article key={name} initial={{opacity:0,rotate:i%2?3:-3}} whileInView={{opacity:1,rotate:0}} viewport={{once:true}} transition={{delay:i*.1}} whileHover={{y:-6}} className={`card relative overflow-hidden p-6 text-center ${['rounded-t-[8rem]','rounded-[3rem]','rounded-t-3xl','rounded-b-[6rem]','rounded-t-full','rounded-none'][i]}`} style={{borderColor:col,background:`linear-gradient(${col}26,${col}0d),var(--cream)`}}>
  <motion.img src={flower} alt="" className={`absolute w-24 opacity-80 -bottom-6 ${i%2?'-left-6':'-right-6'}`} animate={{rotate:[-8,8,-8]}} transition={{duration:7,repeat:Infinity}}/>
  <I className="mx-auto mt-3" color={col}/><h3 className="font-script text-4xl mt-2">{name}</h3><p className="font-serif text-xl">{fn}</p><p className="font-light">{date}<br/>{time}</p>
  <button className="relative mt-3 inline-flex items-center gap-1 underline" aria-expanded={open===i} onClick={()=>set(open===i?-1:i)}>{open===i?'Hide details':'View details'}<ChevronDown size={16}/></button>
  <AnimatePresence>{open===i&&<motion.div initial={{height:0}} animate={{height:'auto'}} exit={{height:0}} className="overflow-hidden"><p className="font-serif italic text-lg pt-3">{desc}</p><p className="text-sm mt-2 pb-2">Dress code: {dress}</p></motion.div>}</AnimatePresence></motion.article>})}</div><p className="text-center text-sm mt-8">Sample schedule for a fictional wedding, not a confirmed venue booking.</p></>}

function Venue(){const [o,set]=useState(false);return <div className="text-center"><H>Umaid Bhawan Palace</H><img src={art.palace} alt="Illustration inspired by Umaid Bhawan Palace" className="w-full card"/>
 <p className="mt-6 flex justify-center gap-2"><MapPin size={18}/>Circuit House Road, Jodhpur, Rajasthan 342006, India</p><p className="font-serif text-xl my-4 max-w-xl mx-auto">A golden sandstone landmark on Chittar Hill, with a great central dome and gardens looking over the Blue City.</p>
 <div className="flex flex-wrap gap-3 justify-center"><button className="btn" aria-expanded={o} onClick={()=>set(!o)}>{o?'Close':'Explore Venue'}</button><a className="btn" href={MAPS} target="_blank" rel="noreferrer">Get directions</a></div>
 {o&&<ul className="font-serif text-lg mt-5"><li>Built between 1928 and 1943 for Maharaja Umaid Singh</li><li>Designed by architect Henry Lanchester in Indo-Deco style</li><li>Part palace hotel, part museum and royal residence</li></ul>}</div>}

function Gallery(){const [a,set]=useState(null);const step=d=>set((a+d+gallery.length)%gallery.length);
 useEffect(()=>{if(a===null)return;const k=e=>{e.key==='Escape'&&set(null);e.key==='ArrowRight'&&step(1);e.key==='ArrowLeft'&&step(-1)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[a]);
 return <><H>Moments Before Forever</H><p className="text-center text-sm mb-4">Sample photos: Ankit Patel on Pexels</p><div className="columns-2 md:columns-3 gap-4">{gallery.map((g,i)=><button key={g.title} onClick={()=>set(i)} className="group relative block w-full mb-4 overflow-hidden card"><Photo src={g.src} fallback={g.fallback} loading="lazy" alt={g.title} className={`w-full object-cover transition duration-700 group-hover:scale-110 ${i%3===1?'h-72':'h-52'}`}/><span className="absolute inset-x-0 bottom-0 bg-[#642E39cc] text-[#FFFDF8] font-serif italic p-1">{g.title}</span></button>)}</div>
 {a!==null&&<div role="dialog" aria-modal aria-label={gallery[a].title} className="fixed inset-0 z-50 bg-[#1d0d11f2] flex flex-col items-center justify-center p-4 text-[#FFFDF8]"><button autoFocus aria-label="Close" className="absolute top-5 right-5" onClick={()=>set(null)}><X/></button><Photo src={gallery[a].src} fallback={gallery[a].fallback} alt={gallery[a].title} className="max-h-[75%] max-w-full object-contain"/><div className="flex gap-6 items-center mt-4"><button aria-label="Previous photo" onClick={()=>step(-1)}><ChevronLeft/></button><p className="font-serif text-xl">{gallery[a].title}</p><button aria-label="Next photo" onClick={()=>step(1)}><ChevronRight/></button></div></div>}</>}

function Rsvp(){const [state,set]=useState(''),[err,setErr]=useState(''),[f,setF]=useState({name:'',guests:1,attending:'Attending',events:[],message:''});const up=k=>e=>setF({...f,[k]:e.target.value});
 const send=async e=>{e.preventDefault();const yes=f.attending==='Attending';const m=!f.name.trim()?'Enter your name.':yes&&!(f.guests>=1&&f.guests<=10)?'Guests must be between 1 and 10.':yes&&!f.events.length?'Choose at least one function.':'';setErr(m);if(m)return;
  const url=import.meta.env.VITE_RSVP_ENDPOINT;if(!url)return set('demo');set('busy');try{const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(f)});if(!r.ok)throw 0;set('sent')}catch{set('');setErr('Your reply was not sent. Check your connection and try again.')}};
 if(state==='demo'||state==='sent')return <motion.div initial={{scale:.6,opacity:0}} animate={{scale:1,opacity:1}} className="card max-w-md mx-auto p-10 text-center" role="status"><Petals n={20}/><img src={art.red} alt="" className="w-24 mx-auto"/><p className="font-script text-5xl">Thank you, {f.name}</p><p className="mt-3">{f.attending==='Attending'?'We cannot wait to celebrate with you.':'You will be missed.'}</p>{state==='demo'&&<p className="text-sm mt-4">Demo mode: this reply was not sent or saved anywhere.</p>}<button className="btn mt-5" onClick={()=>set('')}>Edit reply</button></motion.div>;
 return <form noValidate onSubmit={send} className="card max-w-md mx-auto p-7 space-y-4"><H>We Saved You a Seat</H>
  <label className="block">Guest name<input value={f.name} onChange={up('name')}/></label>
  <label className="block">Attendance<select value={f.attending} onChange={up('attending')}><option>Attending</option><option>Not Attending</option></select></label>
  {f.attending==='Attending'&&<><label className="block">Number of guests<input type="number" min="1" max="10" value={f.guests} onChange={up('guests')}/></label>
  <fieldset><legend>Functions you will attend</legend>{events.map(([n,fn])=><label key={fn} className="flex gap-2 py-1"><input type="checkbox" className="!w-auto accent-[#C6A46B]" checked={f.events.includes(fn)} onChange={()=>setF({...f,events:f.events.includes(fn)?f.events.filter(x=>x!==fn):[...f.events,fn]})}/>{fn}</label>)}</fieldset></>}
  <label className="block">Message (optional)<textarea rows="2" value={f.message} onChange={up('message')}/></label>
  {err&&<p role="alert" className="text-red-600">{err}</p>}<button className="btn w-full justify-center" disabled={state==='busy'}>{state==='busy'?'Sending…':'Send RSVP'}</button></form>}

const Final=()=><div className="card max-w-xl mx-auto text-center px-6 py-12 font-serif text-xl rounded-t-[14rem]"><img src={art.cream} alt="" className="w-24 mx-auto mt-8"/><p className="font-script text-5xl my-4">With Love & Blessings</p><p>Rajesh & Sunita Mathur<br/>and<br/>Vikram & Meera Mathur</p><p className="my-5">Request the pleasure of your company as we celebrate the wedding of Aarav & Aadhya.</p><p className="text-3xl">14 February 2027</p>
 <motion.p initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{delay:.6,duration:2.5}} className="font-script text-3xl mt-8">Some stories are written in the stars.<br/>Ours begins with forever.</motion.p></div>;

const slides=[['Couple',Couple],['Save the date',Scratch],['Our story',Story],['Celebrations',Events],['Venue',Venue],['Gallery',Gallery],['RSVP',Rsvp],['Blessings',Final]];
function App(){
 const [opened,set]=useState(false),[playing,setP]=useState(false),[i,setI]=useState(0);const audio=useRef(),box=useRef();
 const toggle=()=>{const a=audio.current;a.paused?a.play().catch(()=>{}):a.pause()};
 const go=n=>document.getElementById('s'+n)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 const onScroll=()=>{const mid=box.current.clientHeight/2;let k=0;slides.forEach((_,n)=>{if(document.getElementById('s'+n).getBoundingClientRect().top<mid)k=n});setI(k)};
 return <MotionConfig reducedMotion="user"><audio ref={audio} src={art.music} loop onPlay={()=>setP(true)} onPause={()=>setP(false)}/>
  <button onClick={toggle} aria-label={playing?'Mute music':'Play music'} className="fixed top-5 right-5 z-40 btn !p-3" style={{marginTop:'env(safe-area-inset-top,0px)'}}>{playing?<Volume2 size={18}/>:<VolumeX size={18}/>}</button>
  <AnimatePresence mode="wait">{!opened?<motion.div key="env" className="h-full" exit={{opacity:0,scale:1.15}} transition={{duration:.8}}><Envelope onOpen={()=>{toggle();setTimeout(()=>set(true),2300)}}/></motion.div>:
  <motion.main key="page" ref={box} onScroll={onScroll} className="h-full overflow-y-auto" style={{backgroundImage:'radial-gradient(#C6A46B22 1px,transparent 1px)',backgroundSize:'22px 22px'}} initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.8}}>
    {slides.map(([n,S],k)=><section key={n} id={'s'+k} aria-label={n} className="max-w-4xl mx-auto px-5 py-16"><S/></section>)}<div className="h-16"/></motion.main>}</AnimatePresence>
  {opened&&<><Petals n={12}/><nav aria-label="Sections" className="fixed bottom-0 inset-x-0 z-40 bg-cream border-t border-gold flex justify-center items-center py-2" style={{paddingBottom:'calc(.5rem + env(safe-area-inset-bottom,0px))'}}>
   {slides.map(([n],k)=><button key={n} aria-label={'Go to '+n} aria-current={k===i} onClick={()=>go(k)} className="p-2"><span className={`block h-2 rounded-full transition-all ${k===i?'w-6 bg-gold':'w-2 bg-rose'}`}/></button>)}</nav></>}
 </MotionConfig>}
createRoot(document.getElementById('root')).render(<App/>);
