/* Como nasce uma vela */
{
const $=id=>document.getElementById(id);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,seg=(x,a,b)=>clamp((x-a)/(b-a));
const eIO=x=>x<.5?4*x*x*x:1-((-2*x+2)**3)/2;

/* cards */
const leaf='<path d="M60 150C60 110 70 70 100 40" stroke="#344039" stroke-width="2" fill="none"/><path d="M78 92c-14-2-22-12-22-24 14 2 22 11 22 24zM86 74c10-10 22-12 30-6-8 9-19 11-30 6zM70 118c-14 0-24-8-26-20 14 0 23 8 26 20zM82 106c11-8 23-8 30 0-9 7-20 8-30 0z" fill="#344039" opacity=".55"/>';
const jar=c=>`<svg viewBox="0 0 160 160" aria-hidden="true"><rect x="38" y="52" width="84" height="92" rx="14" fill="${c}"/><rect x="38" y="52" width="84" height="12" rx="6" fill="#000" opacity=".08"/><path d="M80 52v-10" stroke="#5a4636" stroke-width="2.4"/><path d="M80 18c6 8 7 14 0 22-7-8-6-14 0-22z" fill="#f2b35a"/><rect x="52" y="84" width="56" height="40" rx="3" fill="#F4EFE5" opacity=".92"/><path d="M66 100c6-6 14-8 22-6M70 98c-2-4 0-7 4-8" stroke="#5E927A" stroke-width="1.6" fill="none"/><path d="M62 112h36" stroke="#5E927A" stroke-width="1.2"/></svg>`;
const C=[
 {k:'FRUTADO',n:'Flor de Figo',s:'figo maduro, folhas, cedro',bg:'#F2E2E3',img:'assets/img/vela-flor-de-figo.webp',x:46,y:392,d:.08},
 {k:'ALGODÃO',n:'Linho Branco',s:'algodão, almíscar, lírio',bg:'#F1ECE2',img:'assets/img/vela-figo.webp',x:300,y:470,d:.16},
 {k:'FLORAL',n:'Lavanda do Campo',s:'lavanda, bergamota, camomila',bg:'#ECE3EF',img:'assets/img/vela-lavanda.webp',x:898,y:454,d:.16},
 {k:'AMADEIRADO',n:'Chá Branco & Cedro',s:'chá branco, cedro, laranjeira',bg:'#E5EADF',img:'assets/img/vela-cha-cedro.webp',x:1150,y:384,d:.08}];
$('cards').innerHTML=C.map(a=>`<article class="v-card v-bz" style="left:calc(var(--n)*${a.x});top:calc(var(--n)*${a.y});--d:${a.d}s;background:${a.bg}e6"><h4>${a.k}</h4><svg class="v-hz" viewBox="0 0 24 24" fill="none" stroke="#5E625A" stroke-width="1.5"><path d="M12 20s-7.5-4.6-7.5-10a4.2 4.2 0 0 1 7.5-2.6A4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/></svg><div class="v-tile" style="background:${a.bg} url(${a.img}) ${a.pos||'50% 55%'}/${a.size||'cover'} no-repeat"></div><h5>${a.n}</h5><p>${a.s}</p><div class="v-bt"><a href="#aromas" data-go="velas">Comprar</a><a href="#aromas" data-go="velas">Ver aroma</a></div></article>`).join('');

/* entrance */
const rvs=[...document.querySelectorAll('#f1 .v-rv')];
rvs.forEach((e,i)=>e.style.transitionDelay=(.15+i*.08)+'s');
const goIO=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){document.documentElement.classList.add('v-go');goIO.disconnect()}},{threshold:.15});goIO.observe($('s1'));

/* scrolling */
const lenis=window.__lenisMain||null;const story=$('story'),vnav=document.querySelector('.v-nav'),filmEl=$('film');
document.addEventListener('click',e=>{const a=e.target.closest('#story a[href^="#s"]');if(!a)return;e.preventDefault();const t=document.querySelector(a.getAttribute('href'));
 const y=story.offsetTop+(t.id==='s4'?t.offsetTop+innerHeight*1.6:t.offsetTop);lenis?lenis.scrollTo(y,{duration:1.6}):scrollTo({top:y,behavior:RM?'auto':'smooth'})});

/* videos */
const v1=$('v1'),vf=$('vf'),v3=$('v3'),vs=$('vs'),L1=$('L1'),LF=$('LF'),L3=$('L3'),shop=$('shop'),shopui=$('shopui'),acc=$('acc');
const FD=21.35; let seeking=false,want=0,primed=false;
vf.addEventListener('seeked',()=>{seeking=false});
const prime=()=>{if(primed)return;primed=true;const p=vf.play();if(p&&p.then)p.then(()=>vf.pause()).catch(()=>{primed=false})};
vf.addEventListener('loadeddata',prime);addEventListener('touchstart',prime,{passive:true,once:true});addEventListener('wheel',prime,{passive:true,once:true});
if(RM){[v1,v3].forEach(v=>{v.removeAttribute('autoplay');v.pause()})}
const play=(v,on)=>{if(RM)return;if(on&&v.paused){const p=v.play();p&&p.catch&&p.catch(()=>{})}else if(!on&&!v.paused)v.pause()};

/* text blur-out under nav */
const kids=['f1','f2','f3'].flatMap(id=>[...$(id).children]);
let H=innerHeight,W=innerWidth,mob=W<=820||W/H<1;
addEventListener('resize',()=>{H=innerHeight;W=innerWidth;mob=W<=820||W/H<1});
const t0=performance.now()+1e9*0;let shopIn=false;
function loop(now){
  const g=lenis?lenis.scroll:scrollY;const top=story.offsetTop;const y=g-top;
 const s4=$('s4').offsetTop;
 const aro=$('aromas').getBoundingClientRect().top,spT=$('spray').getBoundingClientRect().top;
 const act=g>top-H*.95&&spT>0;filmEl.style.visibility=act?'visible':'hidden';
 vnav.classList.toggle('on',g>top-H*.1&&aro>80);
 if(!act){[v1,v3,vs].forEach(v=>{if(!v.paused)v.pause()});requestAnimationFrame(loop);return}
 /* film time: despejo over the hero scroll, essência over s3 arriving, acender as s4 docks */
 const a1=seg(y,0,1.45*H),a2=seg(y,1.45*H,2.45*H),a3=seg(y,2.45*H,s4);
 want=a1<1?a1*8.9:a2<1?lerp(8.9,18.6,a2):lerp(18.6,FD-.05,eIO(a3));
 if(!seeking&&vf.readyState>=2&&Math.abs(vf.currentTime-want)>1/30){seeking=true;try{vf.currentTime=want}catch(e){seeking=false}}
 const idle=y<6;
 L1.style.opacity=idle?1:clamp(1-y/(.12*H));play(v1,y<.15*H);
 LF.style.opacity=idle?0:1;
 const end=seg(y,s4-.08*H,s4);L3.style.opacity=end;play(v3,end>0&&y<s4+2*H);
 /* dissolve to shop */
 const p3=seg(y,s4,s4+1.6*H);
 const dz=eIO(seg(p3,.38,.8));
 acc.style.opacity=1-dz;acc.style.filter=dz>0?`blur(${dz*9}px)`:'none';
 acc.style.transform=`translateY(${-seg(p3,.3,.8)*H*.3}px)`;
 shop.style.opacity=dz;shop.style.setProperty('--sb',((1-dz)*10).toFixed(2)+'px');shop.style.setProperty('--ss',(1+(1-dz)*.04).toFixed(4));
 play(vs,dz>.05);
 if(!shopIn&&p3>.72){shopIn=true;shopui.classList.add('v-in','v-live')}else if(shopIn&&p3<.5){shopIn=false;shopui.classList.remove('v-in','v-live')}
 story.classList.toggle('v-light',dz>.5);
 /* headlines blur out under the nav */
 if(now-t0>2300){
  const a=mob?22:H*80/900*.9-Math.max(70,H*.13)*.35,b=mob?74:H*80/900*.9+Math.max(70,H*.13);
  for(const k of kids){const r=k.getBoundingClientRect(),o=seg(r.top,a,b);
   if(o>=1){if(k._o!==1){k.style.opacity='';k.style.filter='';k._o=1}}else{k.style.opacity=o.toFixed(3);k.style.filter=`blur(${((1-o)*9).toFixed(1)}px)`;k._o=o}}
 }
 requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
window.__story=()=>({y:lenis?lenis.scroll:scrollY,want,t:vf.currentTime,shopIn});
}
