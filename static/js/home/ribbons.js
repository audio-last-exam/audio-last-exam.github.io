/* The gradient follows the same curved paths as the sound-field threads. */
(()=>{
 const bands=Array.from(document.querySelectorAll('.fade16'));
 const tau=2*Math.PI;
 const cap=t=>Math.max(0,Math.min(1,t)),smooth=t=>cap(t)*cap(t)*(3-2*cap(t));
 const rgb=h=>h.match(/[0-9a-f]{2}/ig).map(c=>parseInt(c,16));
 const mix=(a,b,q)=>a.map((v,i)=>Math.round(v+(b[i]-v)*q));
 const ink=el=>getComputedStyle(el).getPropertyValue('--ink16').trim();
 const dark=()=>document.documentElement.hasAttribute('data-dark');
 function paint(el){
    const canvas=el.querySelector('canvas'),ctx=canvas.getContext('2d');
    const w=el.clientWidth,h=el.clientHeight;
    if(!w||!h)return;
    const pixel=Math.min(2,window.devicePixelRatio||1,3400/w);
    const key=[w,h,pixel,dark()].join('/');
    if(canvas.dataset.size===key)return;canvas.dataset.size=key;
    const phase=Number(el.dataset.flow),night=dark(),navy=rgb(ink(el));
    const start=rgb(night?'050e20':'ffffff');
    canvas.width=Math.ceil(w*pixel);canvas.height=Math.ceil(h*pixel);
    const cols=canvas.width,rows=canvas.height;
    const base=ctx.createImageData(cols,rows),pixels=base.data;
    const pal=night?
     [[0,start],[.35,mix(start,navy,.35)],[.58,mix(rgb('153352'),navy,.54)],[1,navy]]:
     [[0,start],[.085,rgb('f8fbff')],[.23,rgb('d9e7fa')],[.38,rgb('9fbfdf')],[.54,rgb('547aab')],[.67,rgb('224576')],[.84,mix(navy,rgb('1b3765'),.25)],[1,navy]];
    const lut=Array.from({length:1025},(_,i)=>{
      const t=i/1024;
      const k=Math.max(1,pal.findIndex(p=>p[0]>=t));
      const [a,c]=pal[k-1],[b,d]=pal[k];
      return mix(c,d,(t-a)/(b-a));
    });
    for(let x=0;x<cols;x++){
       const u=x/(cols-1),bend=.116*Math.sin(tau*u*1.26+phase)+.037*Math.sin(2.16*tau*u-phase*.87);
       const ripple=Math.cos(u*12+phase*1.13)*.032;
       for(let y=0;y<rows;y++){
         const p=y/(rows-1);
         const q=cap(p+4*p*(1-p)*(bend+ripple*(p-.5)*2));
         const c=lut[Math.round(q*1024)];
         const off=(y*cols+x)*4;pixels[off]=c[0];pixels[off+1]=c[1];pixels[off+2]=c[2];pixels[off+3]=255;
       }
    }
    ctx.putImageData(base,0,0);
    ctx.setTransform(cols/w,0,0,rows/h,0,0);
    const grad=ctx.createLinearGradient(0,0,w,0);
    const tints=phase<2?['#cce9ff','#93ecfc','#f1f6ff','#b6c8fa','#7bede3']:['#6cccff','#e4edff','#85e8eb','#e3f3ff','#a7caff'];
    tints.forEach((col,j)=>grad.addColorStop(j/4,col));
    ctx.strokeStyle=grad;
    for(let j=0;j<39;j++){
      const r=j/38;
      ctx.globalAlpha=(.14+.18*Math.sin(Math.PI*r))*(night?.35:1);
      ctx.lineWidth=.71;
      ctx.beginPath();
      const pieces=Math.min(620,Math.max(180,Math.ceil(w/3)));
      for(let i=0;i<=pieces;i++){
        const u=i/pieces,k=r-.5;
        const y=.53-.124*Math.sin(tau*u*1.26+phase+.69*k)
          +.052*Math.sin(u*17+phase+k*4.1)
          +.062*k+.089*k*Math.cos(u*10.5-phase-1.5);
        if(i===0)ctx.moveTo(0,y*h);else ctx.lineTo(u*w,y*h);
      }
      ctx.stroke()
    }
    ctx.globalAlpha=1;
 }
 const resize=new ResizeObserver(e=>e.forEach(rec=>paint(rec.target)));
 bands.forEach(el=>{resize.observe(el);paint(el)});
 new MutationObserver(()=>bands.forEach(paint)).observe(document.documentElement,{attributes:true,attributeFilter:['data-dark']});
})();
