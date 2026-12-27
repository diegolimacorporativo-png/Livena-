/* Sequência de quadros desenhada num canvas: rolagem suave em qualquer celular (sem "seek" de vídeo) */
window.LivenaSeq=function(canvas,base,count,fps){
 const ctx=canvas.getContext('2d'),imgs=new Array(count),ok=new Uint8Array(count);
 let started=false,last=-1,queue=[],active=0;
 const src=i=>base+String(i+1).padStart(3,'0')+'.webp';
 function pump(){
  while(active<6&&queue.length){
   const i=queue.shift();if(imgs[i])continue;
   const im=new Image();imgs[i]=im;active++;im.decoding='async';
   im.onload=()=>{ok[i]=1;active--;if(last<0||Math.abs(i-want)<Math.abs(last-want))last=-2;pump()};
   im.onerror=()=>{active--;pump()};im.src=src(i);
  }
 }
 function start(){
  if(started)return;started=true;
  const seen=new Set();for(const step of [16,8,4,2,1])for(let i=0;i<count;i+=step)if(!seen.has(i)){seen.add(i);queue.push(i)}
  pump();
 }
 new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))start()},{rootMargin:'150% 0px'}).observe(canvas);
 let want=0;
 return{
  frames:count,fps,
  draw(t){
   want=Math.max(0,Math.min(count-1,Math.round(t*fps)));
   let k=-1;for(let d=0;d<count;d++){if(want-d>=0&&ok[want-d]){k=want-d;break}if(want+d<count&&ok[want+d]){k=want+d;break}}
   if(k<0||k===last)return;last=k;ctx.drawImage(imgs[k],0,0,canvas.width,canvas.height);
  }
 };
};
