/* Abertura, painel, aromas e navegação (inclui o Lenis compartilhado) */
{
const $=id=>document.getElementById(id);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const V2=!!$('aromas');
const stage=$('stage'),vid=$('vid'),video=$('video'),panel=$('panel');
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const eOC=x=>1-(1-x)**3,eIO=x=>x<.5?4*x*x*x:1-((-2*x+2)**3)/2;
const bez=(x1,y1,x2,y2)=>x=>{let lo=0,hi=1,t=x;for(let i=0;i<28;i++){t=(lo+hi)/2;const cx=3*x1*t*(1-t)**2+3*x2*t*t*(1-t)+t**3;if(cx<x)lo=t;else hi=t}return 3*y1*t*(1-t)**2+3*y2*t*t*(1-t)+t**3};
const grow_e=bez(.88,.08,.48,.84);

/* ---- aromas (v2) ---- */
const AR=[
 {n:'Âmbar & Sálvia',c:'#AEBB98',t:'#E6EAD9',img:'assets/img/vela-ambar-salvia.webp',notes:'âmbar, sálvia, baunilha suave',m:'Para o fim do dia, com a luz baixa e a casa em silêncio.'},
 {n:'Flor de Figo',c:'#8E4A57',t:'#F2E2E3',img:'assets/img/vela-flor-de-figo.webp',notes:'figo maduro, folha de figueira, cedro',m:'Para a casa que acorda devagar, com a janela aberta.'},
 {n:'Linho Branco',c:'#E9DFCF',t:'#F3ECE1',img:'assets/img/vela-figo.webp',notes:'algodão, almíscar branco, lírio',m:'Para lençóis limpos e um quarto arrumado.'},
 {n:'Lavanda do Campo',c:'#9C8AA8',t:'#ECE3EF',img:'assets/img/vela-lavanda.webp',notes:'lavanda, bergamota, camomila',m:'Para os minutos antes de dormir.'},
 {n:'Chá Branco & Cedro',c:'#C6CFB7',t:'#E5EADF',img:'assets/img/vela-cha-cedro.webp',notes:'chá branco, cedro, flor de laranjeira',m:'Para receber alguém em casa.'}];
const FMT={vela:{f:'Vela de cera vegetal · pavio de algodão',img:'assets/img/r-loop3.jpg',alt:'Vela Livena acesa em pote de cerâmica verde',pos:'50% 50%',tag:'VELA'},
 spray:{f:'Home spray · para o ar e os tecidos',img:'assets/img/spray-ambar-salvia.webp',alt:'Home spray Livena Âmbar & Sálvia sobre pedra, com sálvia e linho',pos:'50% 50%',tag:'SPRAY'}};
let fmt='vela',sel=0;
function renderA(){
 if(!V2)return;
 $('list').innerHTML=AR.map((a,i)=>`<button class="ar" aria-pressed="${i===sel}" data-i="${i}"><span class="sw" style="background:${a.c}"></span><strong>${a.n}</strong><em>${a.notes}</em><small>${FMT[fmt].tag}</small></button>`).join('');
 const a=AR[sel],F=FMT[fmt];
 $('vsw').style.background=a.c;$('vname').textContent=a.n;$('vfmt').textContent=F.f;
 $('mood').innerHTML='';const b=document.createElement('b');b.textContent=a.n+': ';$('mood').append(b,a.m+(fmt==='vela'?' Também em home spray.':' Também em vela.'));
 const src=fmt==='vela'?a.img:F.img,im=$('vimg');if(!im.src.endsWith(src)){im.src=src;im.alt=fmt==='vela'?'Vela Livena '+a.n+' acesa':F.alt;im.style.objectPosition=fmt==='vela'?'50% 55%':F.pos}
 $('aromas').style.background=a.t;
 $('tb-vela').setAttribute('aria-selected',fmt==='vela');$('tb-spray').setAttribute('aria-selected',fmt==='spray');
}
if(V2){
 $('list').addEventListener('click',e=>{const b=e.target.closest('.ar');if(b){sel=+b.dataset.i;renderA()}});
 $('tb-vela').onclick=()=>{fmt='vela';renderA()};$('tb-spray').onclick=()=>{fmt='spray';renderA()};
 document.querySelector('.tabs').addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){fmt=fmt==='vela'?'spray':'vela';renderA();$('tb-'+fmt).focus()}});
 renderA();
}

/* ---- layout measuring ---- */
let W,H,u,portrait,M={},loaderOff={x:0,y:0},tile={},S1={},S2={},P;
const FG=['note','award','pcard','hdisc','explore','title'].map($);
function measure(){
 W=innerWidth;H=innerHeight;portrait=W/H<=1;u=portrait?Math.min(W/390,H/844):Math.min(W/1440,H/900);
 $('spacer').style.height=(H*1.91)+'px';
 const tw=portrait?W*.5:W*.183,th=portrait?H*.32:H*.36;
 tile={t:H*.6-th/2,b:H-(H*.6+th/2),l:(W-tw)/2,r:(W-tw)/2};
 const a=$('sL').getBoundingClientRect(),b=$('sH').getBoundingClientRect();loaderOff={x:a.left-b.left,y:a.top-b.top};
 const hd=$('hdisc');hd.style.top=($('title').offsetTop+$('title').offsetHeight+(portrait?18:36)*u)+'px';
 /* portrait: fit the hero clip into the free band between the copy and the cards */
 {const vv=$('video'),pp=$('po');
  if(portrait){const top0=hd.offsetTop+hd.offsetHeight+10*u,bot=Math.min($('award').offsetTop,$('pcard').offsetTop)-4*u,avail=Math.max(120,bot-top0);
   let h=avail/.503,w=h*1276/720;const wm=Math.min(2.6*W,1.5*H);if(w>wm){w=wm;h=w*720/1276}
   const top=top0-.358*h+(avail-.503*h)/2;
   [vv,pp].forEach(e=>{e.style.width=w+'px';e.style.height=h+'px';e.style.top=(top+h/2)+'px'})}
  else [vv,pp].forEach(e=>{e.style.width='';e.style.height='';e.style.top=''})}
 FG.forEach(el=>{M[el.id]={top:el.offsetTop,h:el.offsetHeight,left:el.offsetLeft,w:el.offsetWidth}});
 P=H*.91;
 const pt=$('ptitle');pt.style.fontSize='';
 if(portrait&&pt.offsetWidth>W-32*u)pt.style.fontSize=(parseFloat(getComputedStyle(pt).fontSize)*(W-32*u)/pt.offsetWidth)+'px';
 const ptw=pt.offsetWidth,ptfs=parseFloat(getComputedStyle(pt).fontSize),cw=$('pcC').offsetWidth,ch=$('pcL').offsetHeight,dw=$('pdisc').offsetWidth;
 if(!portrait){
  const sc=88/104;
  S1={tx:(W-ptw*sc)/2,ty:H*.092,sc,cx:(W-cw)/2,cy:H*.092+96*u,dx:(W-dw)/2,dy:H*.092+192*u,
   L:[W*.125-72*u,H*.137-72*u,144*u,144*u],R:[W*.897-72*u,H*.225-72*u,144*u,144*u]};
  const gw=W*.44-32*u,cxL=W-170*u-cw,rh=.58*(P-160*u)-16*u;
  S2={tx:24*u,ty:22*u,sc:1,cx:cxL,cy:20*u,dx:cxL,dy:Math.max(92*u,20*u+ch+10*u),
   L:[24*u,128*u,W*.56-32*u,P-144*u],R:[W-24*u-gw,P-16*u-rh,gw,rh],T:[W-24*u-gw,128*u,gw,.42*(P-160*u)]};
 }else{
  const sc=50/56;
  S1={tx:(W-ptw*sc)/2,ty:H*.08,sc,cx:(W-cw)/2,cy:H*.08+58*u,dx:(W-dw)/2,dy:H*.08+150*u,
   L:[14*u,H*.08+140*u,76*u,76*u],R:[W-14*u-76*u,H*.08+162*u,76*u,76*u]};
  const cdw=W*.5-22*u,cdh=P*.33-12*u,ct=P-16*u-cdh;
  S2={tx:16*u,ty:18*u,sc:1,cx:16*u,cy:76*u,dx:16*u,dy:Math.max(174*u,76*u+ch+12*u),
   L:[16*u,Math.max(206*u,76*u+ch+52*u),W-32*u,0],R:[W-16*u-cdw,ct,cdw,cdh],T:[16*u,ct,cdw,cdh]};
  S2.L[3]=ct-12*u-S2.L[1];
 }
 const T=$('tcard').style;T.left=S2.T[0]+'px';T.top=S2.T[1]+'px';T.width=S2.T[2]+'px';T.height=S2.T[3]+'px';
 S1.ptfs=ptfs;
}
measure();addEventListener('resize',measure);

/* ---- intro ---- */
let t0=null,introDone=false,lenis=null;
if(!RM&&window.Lenis){lenis=new Lenis({lerp:.1,smoothWheel:true,syncTouch:false});lenis.stop()}
window.__lenisMain=lenis;
function start(){
 if(t0!==null)return;t0=performance.now();stage.classList.remove('pre');
 const p=video.play();if(p&&p.catch)p.catch(()=>{$('po').style.backgroundImage='url(assets/img/vela-final.jpg)'});
}
if(RM){
 t0=-1e9;stage.classList.remove('pre');introDone=true;
 const toEnd=()=>{try{video.currentTime=Math.max(0,video.duration-.05)}catch(e){}};
 video.addEventListener('loadedmetadata',toEnd);if(video.readyState>=1)toEnd();
}else{
 video.addEventListener('canplaythrough',start,{once:true});if(video.readyState>=4)start();
 setTimeout(start,2500);
}

/* ---- links ---- */
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-go]');if(!a)return;e.preventDefault();
 const g=a.dataset.go;
 if(g==='top'||!V2){lenis?lenis.scrollTo(0):scrollTo({top:0,behavior:RM?'auto':'smooth'});return}
 if(g==='story'){const y=$('story').offsetTop;lenis?lenis.scrollTo(y,{duration:1.8}):scrollTo({top:y,behavior:RM?'auto':'smooth'});return}
 fmt=g==='spray'?'spray':'vela';renderA();
 const y=$('aromas').getBoundingClientRect().top+(lenis?lenis.scroll:scrollY);
 lenis?lenis.scrollTo(y,{duration:1.6}):scrollTo({top:y,behavior:RM?'auto':'smooth'});
});

function setRect(el,r){put(el,'left',px(r[0]));put(el,'top',px(r[1]));put(el,'width',px(r[2]));put(el,'height',px(r[3]))}
/* ---- frame loop ---- */
const shots=[...document.querySelectorAll('#pcard .shot')];
let last=performance.now(),rotL=0,rotR=12,kT=0,curShot=0,ended=RM;
video.addEventListener('ended',()=>{ended=true});
const tl=$('tileL'),tr=$('tileR'),tc=$('tcard'),glow=$('glow'),cap=$('cap'),dim=$('dim'),rootS=document.documentElement.style;
const C=new Map();
const put=(el,p,v)=>{let m=C.get(el);if(!m)C.set(el,m={});if(m[p]!==v){m[p]=v;p.startsWith('--')?el.style.setProperty(p,v):el.style[p]=v}};
const px=v=>v.toFixed(1)+'px';
/* the finished jar, as it sits in the video frame (video pixels 1276x720) */
const JB={x:485,y:258,w:310,h:400,fx:630,fy:450};
let J={};
function measureJar(){
 const r=video.getBoundingClientRect(),so=stage.getBoundingClientRect().top;
 const k=Math.max(r.width/1276,r.height/720),ox=r.left+(r.width-1276*k)/2,oy=r.top-so+(r.height-720*k)/2;
 J={x:ox+JB.x*k,y:oy+JB.y*k,w:JB.w*k,h:JB.h*k,k};
}
measureJar();addEventListener('resize',()=>{measureJar();C.clear()});
function frame(now){
 if(lenis)lenis.raf(now);
 const dt=Math.min(.1,(now-last)/1000);last=now;
 const f=RM?1:1-(1-.14)**(dt*60);
 const s=lenis?lenis.scroll:scrollY;
 const t=t0===null?0:(now-t0)/1000;
 if(!introDone&&t>=1.65){introDone=true;lenis&&lenis.start()}
 if(t>5.3)ended=true;
 /* intro */
 const grow=RM?1:grow_e(clamp((t-.592)/.896));
 put(document.documentElement,'--ct',px(lerp(tile.t,0,grow)));put(document.documentElement,'--cb',px(lerp(tile.b,0,grow)));
 put(document.documentElement,'--cl',px(lerp(tile.l,0,grow)));put(document.documentElement,'--cr',px(lerp(tile.r,0,grow)));
 put(document.documentElement,'--cr0',px(lerp(4,0,grow)));put(document.documentElement,'--sh',grow.toFixed(3));
 const go=RM?0:clamp(1-grow*1.6);put(glow,'opacity',go.toFixed(3));put(glow,'visibility',go>0?'visible':'hidden');
 put(cap,'opacity',(RM?0:1-clamp((t-.592)/.35)).toFixed(3));
 const c=clamp(grow*1.4),col=`rgb(${Math.round(lerp(52,255,c))},${Math.round(lerp(64,255,c))},${Math.round(lerp(57,255,c))})`;
 put(document.documentElement,'--navc',col);put(document.documentElement,'--tc',col);
 put($('lg1'),'opacity',(1-c).toFixed(3));put($('lg2'),'opacity',c.toFixed(3));
 const tp=RM?1:eIO(clamp((t-.96)/.528));
 const cp=RM?1:eOC(clamp((t-1.168)/.32)),np=RM?1:eOC(clamp((t-1.232)/.368));
 const intro={
  title:[loaderOff.x*(1-tp),loaderOff.y*(1-tp),1],
  award:[-(M.award.left+M.award.w+20)*(1-cp),0,1],
  pcard:[(portrait?(W-M.pcard.left+20):-(M.pcard.left+M.pcard.w+20))*(1-cp),0,1],
  note:[0,12*(1-np),np],hdisc:[0,12*(1-np),np],explore:[0,0,1]};
 /* hero foreground */
 const sc=Math.min(s,H*.91);
 FG.forEach(el=>{
  const m=M[el.id],i=intro[el.id],cy=m.top+m.h/2;
  const o=clamp((cy-sc-.1*H)/Math.max(1,Math.min(.32*H,cy-.1*H)));
  put(el,'translate',`${i[0].toFixed(1)}px ${(i[1]-sc).toFixed(1)}px`);
  const op=i[2]*o;put(el,'opacity',op.toFixed(3));put(el,'visibility',op>0.002?'visible':'hidden');
  put(el,'filter',o<1&&o>0?`blur(${((1-o)*6).toFixed(1)}px)`:'none');
 });
 /* montage */
 if(t>=1.168){const tt=t-1.168,idx=RM?0:Math.floor(tt/2.08)%3;
  if(idx!==curShot){shots[curShot].classList.remove('on');shots[idx].classList.add('on');curShot=idx}
  put(shots[idx].firstElementChild,'--k',(RM?1:1+.06*((tt%2.08)/2.08)).toFixed(4));}
 /* panel */
 const pTop=Math.max(H-sc,.09*H);
 put(panel,'transform',`translate3d(0,${pTop.toFixed(1)}px,0)`);
 const g=clamp((sc-.375*H)/(.535*H));
 put($('ptitle'),'transform',`translate(${lerp(S1.tx,S2.tx,g).toFixed(1)}px,${lerp(S1.ty,S2.ty,g).toFixed(1)}px) scale(${lerp(S1.sc,1,g).toFixed(4)})`);
 const cT=`translate(${lerp(S1.cx,S2.cx,g).toFixed(1)}px,${lerp(S1.cy,S2.cy,g).toFixed(1)}px)`;
 put($('pcC'),'transform',cT);put($('pcL'),'transform',cT);
 const xo=clamp((g-.38)/.08);put($('pcC'),'opacity',(1-xo).toFixed(3));put($('pcL'),'opacity',xo.toFixed(3));
 put($('pdisc'),'transform',`translate(${lerp(S1.dx,S2.dx,g).toFixed(1)}px,${lerp(S1.dy,S2.dy,g).toFixed(1)}px)`);
 /* the finished candle leaves the hero, drops into the small tilted tile, then grows into the first photo */
 const cov=(w,h)=>{const k=Math.max(w/1276,h/720);return[1276*k,clamp(w/2-JB.fx*k,w-1276*k,0),clamp(h/2-JB.fy*k,h-720*k,0)]};
 const a=eIO(clamp(sc/(.375*H)));
 let x,y,w,h,bg,rot;
 if(g<=0){
  const L=S1.L;x=lerp(J.x,L[0],a);y=lerp(J.y,L[1]+.625*H,a)-pTop;w=lerp(J.w,L[2],a);h=lerp(J.h,L[3],a);
  const c1=cov(L[2],L[3]),v=[1276*J.k,-JB.x*J.k,-JB.y*J.k];bg=v.map((q,i)=>lerp(q,c1[i],a));
  rotL=-12*a;
 }else{
  [x,y,w,h]=S1.L.map((q,i)=>lerp(q,S2.L[i],g));bg=cov(w,h);
  rotL+=(-12*(1-g)-rotL)*f;
 }
 put(tl,'left','0px');put(tl,'top','0px');put(tl,'width',px(w));put(tl,'height',px(h));
 put(tl,'transform',`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${rotL.toFixed(2)}deg)`);
 put(tl,'backgroundSize',`${bg[0].toFixed(1)}px auto`);put(tl,'backgroundPosition',`${bg[1].toFixed(1)}px ${bg[2].toFixed(1)}px`);
 const pa=clamp(a*3);
 put(tl,'borderRadius',px(lerp(0,14*u,pa)));
 put(tl,'boxShadow',`0 ${(10*u).toFixed(1)}px ${(30*u).toFixed(1)}px rgba(36,44,39,${(.18*pa).toFixed(3)})`);
 put(tl,'opacity',clamp(sc/(.025*H)).toFixed(3));
 put(tl,'--io',clamp((g-.85)/.15).toFixed(3));
 put(dim,'opacity',(.6*clamp(sc/(.45*H))).toFixed(3));
 /* tray tile + text card */
 setRect(tr,S1.R.map((v,i)=>lerp(v,S2.R[i],g)));
 rotR+=(12*(1-g)-rotR)*f;put(tr,'transform',`rotate(${rotR.toFixed(2)}deg)`);
 kT+=(clamp((g-.3)/.6)-kT)*f;
 put(tc,'transform',`translate3d(${((1-eOC(kT))*(W-S2.T[0]+30)).toFixed(1)}px,0,0)`);
 /* v2: stage scrolls away after the grid */
 put(stage,'transform',V2&&s>H*.91?`translate3d(0,${(-(s-H*.91)).toFixed(1)}px,0)`:'none');
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
}
