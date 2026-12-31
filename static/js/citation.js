// Keep a single, visible, selectable copy of the repository citation.
(()=>{
 const $s=s=>document.querySelector(s);
 const bib=$s('#bib'),copy=$s('#copy'),drawing=$s('#citation .etching');
 let resetCopy;
 copy.onclick=async()=>{
  const label=copy.lastElementChild;
  try{await navigator.clipboard.writeText(bib.textContent);label.textContent='Copied'}
  catch{const sel=getSelection();sel.selectAllChildren(bib);let ok=false;try{ok=document.execCommand('copy')}catch{}if(ok)sel.removeAllRanges();else note('Citation selected. Press Ctrl+C or ⌘C to copy.');label.textContent=ok?'Copied':'Selected'}
  clearTimeout(resetCopy);resetCopy=setTimeout(()=>label.textContent='Copy BibTeX',1900);
 };
 let cached='';
 function printArt(){
 const w=drawing.clientWidth,h=drawing.clientHeight;
 const s=Math.min(devicePixelRatio||1,2);
 const key=[w,h,s].join('_');if(w<1||h<1||key===cached)return;cached=key;
 drawing.width=w*s;drawing.height=h*s;
 const ctx=drawing.getContext('2d'), pi=Math.PI;
 ctx.scale(s,s);
 const blend=(arr,x=0,y=0,x1=w,y1=0)=>{
  const g=ctx.createLinearGradient(x,y,x1,y1);
  arr.forEach((v,j)=>g.addColorStop(j/(arr.length-1),v));return g;
 };
 ctx.lineCap='round';ctx.lineJoin='round';

  const mobile=w<790;
  for(let side=0;side<2;side++){
   ctx.save();
   if(side){ctx.translate(w,h);ctx.rotate(pi)}
   const colors=side?['#ff8655','#ff9776','#53ccec','#4486fb']:['#579aff','#78c6ff','#5affe6','#2cb4e9'];
   const X=w*(mobile ? .86 : .39),Y=h*(mobile ? .29 : 1);
   ctx.strokeStyle=ctx.fillStyle=blend(colors,0,0,X,Y*.2);
   ctx.lineWidth=.68;
   for(let j=0;j<73;j++){
    const u=j/72;
    ctx.beginPath();
    for(let i=0;i<=320;i++){
     const t=i/320, x=X*t;
     const y=Y*(.53+(.23*Math.cos(5*t-1.8*u)+.145*Math.sin(12*t+4*u)+.105*Math.sin(17*t+u*4.7))*(1-t*t)+.43*(u-.5)*Math.pow(1-t,1.8));
     if(i%3===0){
      ctx.globalAlpha=(1-t*t)*(.6+.4*Math.sin(i*32+u*73)**2);
      const r=.65+.78*Math.sin(i*57+u*194)**2;ctx.fillRect(x,y,r,r);
     }
     ctx.lineTo(x,y);
    }
    ctx.globalAlpha=.23;ctx.stroke()
   }
   ctx.restore()
  }

 }
let scheduled=0;
new ResizeObserver(()=>{
 cancelAnimationFrame(scheduled);
 scheduled=requestAnimationFrame(printArt);
}).observe(drawing);

 printArt();
})();
