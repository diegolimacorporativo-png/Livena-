/* Como nasce um home spray */
{
const sp=document.getElementById('spray'),v=document.getElementById('spv');
const kids=['sf1','sf2','sf3','sf4'].flatMap(id=>[...document.getElementById(id).children]);
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),seg=(x,a,b)=>clamp((x-a)/(b-a));
let seeking=false,primed=false;v.addEventListener('seeked',()=>{seeking=false});
const prime=()=>{if(primed)return;primed=true;const p=v.play();if(p&&p.then)p.then(()=>v.pause()).catch(()=>{primed=false})};
v.addEventListener('loadeddata',prime);addEventListener('touchstart',prime,{passive:true,once:true});addEventListener('wheel',prime,{passive:true,once:true});
function tick(){
 const H=innerHeight,W=innerWidth,mob=W<=820||W/H<1,r=sp.getBoundingClientRect(),len=sp.offsetHeight-H;
 if(r.top<H&&r.bottom>0){
  const p=clamp(-r.top/len),D=v.duration||13.5,want=Math.min(D-.05,clamp(p/.9)*D);
  if(!seeking&&v.readyState>=2&&Math.abs(v.currentTime-want)>1/30){seeking=true;try{v.currentTime=want}catch(e){seeking=false}}
  const a=mob?22:H*80/900*.9-Math.max(70,H*.13)*.35,b=mob?74:H*80/900*.9+Math.max(70,H*.13);
  for(const k of kids){const t=k.getBoundingClientRect().top,o=seg(t,a,b);
   if(o>=1){if(k._o!==1){k.style.opacity='';k.style.filter='';k._o=1}}else{k.style.opacity=o.toFixed(3);k.style.filter=`blur(${((1-o)*9).toFixed(1)}px)`;k._o=o}}
 }
 requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
}
