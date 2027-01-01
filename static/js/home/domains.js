'use strict';
// Keep the original order of the illustrations in plates6.js. Task numbers
// change when new rows are inserted, but the domain and task IDs are stable.
const galleryArt={
 phys:['phys-coin-slide-value-002','phys-ball-range-001'],
 med:['med-lung-match-001','med-rppg-seated-001'],
 bio:['bio-bird-mixture-001','bio-food-prep-006'],
 ind:['ind-banknote-count-001','ind-ignition-time-001'],
 geo:['geo-soundscape-002','geo-metro-identify-001'],
 sport:['sport-badminton-contact-001','sport-basket-time-001'],
 game:['game-domino-branches-001','game-marble-bell-001'],
 music:['music-tap-dance-001','music-tap-dance-001'],
 comm:['comm-keyboard-text-003','comm-rotary-dial-001'],
 forensics:['forensics-note-sequence-001','forensics-winch-cable-001'],
 daily:['daily-grinder-load-001','daily-loading-crew-003']
};
const gallerySlots=Object.keys(galleryArt);
const examples=gallerySlots.map(key=>{
 const eligible=t=>t.dom===key&&t.ok&&t.p.length>0&&spectral[t.n];
 const task=db.find(t=>t.id===galleryArt[key][0]&&eligible(t))||db.find(eligible);
 return task?.i;
});
function gallerySignal(key){
 return db[examples[gallerySlots.indexOf(key)]]?.p||[0]
}
function galleryPreview(key){
 const input=t=>t.files.find(f=>/\.(?:mp4|webm|jpe?g|png|webp)$/i.test(f));
 const available=t=>t.dom===key&&t.ok&&t.n>=0;
 const task=db.find(t=>available(t)&&t.id===galleryArt[key][1]&&(input(t)||t.ev.length))
  ||db.find(t=>available(t)&&input(t));
 if(!task)return null;
 const file=input(task);
 return {task,file:file||task.n+'-ev1.jpg',video:/\.(?:mp4|webm)$/i.test(file||''),source:!file}
}
// The normal document scrollbar drives the overview and the gallery in both directions.
const mathEase=(p,a,b)=>fade((p-a)/(b-a));
class DomainFlow {
 constructor(host,track,root){
  this.track=track;this.host=host;
  this.header=document.querySelector('header');
  this.shell=root.querySelector('#shell');
  this.stage=root.querySelector('#stage');
  this.bar=root.querySelector('.bar');
  this.sheet=root.querySelector('#curtain');
  this.ctx=this.sheet.getContext('2d',{willReadFrequently:true});
  this.headline=root.querySelector('#heroTitle');
  this.traces=[...root.querySelectorAll('.trace')];
  this.traces.forEach(t=>t.pen=t.getContext('2d'));
  Object.assign(this,{p:1,fold:0,release:0,title:1,scale:1,titleShift:0,offsetY:0,stamp:'',w:0,behind:false});
 }
 measure(){
  const w=this.shell.clientWidth,h=this.shell.clientHeight,sh=this.stage.clientHeight;
  if(!h||!w||!sh)return;
  const oldSize=this.w===w&&this.h===h&&this.sh===sh&&this.ratio===Math.min(1.7,devicePixelRatio||1,2350/w);
  this.w=w;this.h=h;this.sh=sh;
  this.phone=matchMedia('(max-width:735px),(max-aspect-ratio:4/5)').matches&&!matchMedia('(max-height:520px) and (orientation:landscape)').matches;
  if(!oldSize){
   const ratio=this.ratio=Math.min(1.7,devicePixelRatio||1,2350/w);
   this.sheet.width=Math.round(w*ratio);this.sheet.height=Math.round(h*ratio);
   this.ctx.setTransform(this.sheet.width/w,0,0,this.sheet.height/h,0,0);
  }
  // Reserve a safe, responsive band between the eleven original covers.
  this.headline.style.fontSize='100px';
  const widthAt100=Math.max(this.headline.offsetWidth,1);
  const usable=(this.phone?.672:.412)*w;
  const size=Math.min(100*usable/widthAt100,sh*(this.phone?.134:.136));
  this.headline.style.fontSize=size.toFixed(3)+'px';
  this.font=size;
  this.offsetY=0;
  const gutter=clamp(w*.008,3,18);
  const allowed=(w*(this.phone?.976:.637)-this.headline.offsetWidth)*.5-gutter;
  const waveWidth=Math.max(6,Math.min(allowed,size*2.05));
  const waveHeight=Math.min(size*1.375,sh*.212);
  this.shell.style.setProperty('--waveGap',gutter+'px');
  this.traces.forEach((t,side)=>{
    t.width=Math.max(3,Math.round(waveWidth*2));
    t.height=Math.max(3,Math.round(waveHeight*2));
    t.style.width=waveWidth+'px';t.style.height=waveHeight+'px';
    this.buildWave(t,side);
  });

  if(!oldSize)this.buildField();
  this.waveStamp=this.stamp='';
  this.draw();
 }
 buildWave(canvas,side){
  const {width:w,height:h}=canvas;
  const pts=gallerySignal(side?'music':'phys');
  const n=clamp(Math.round(w/4.7),19,93);
  const wave=[];
  const bell=(x,mu,sigma)=>Math.exp(-.5*((x-mu)/sigma)**2);
  for(let i=0;i<n;i++){
    const u=(i+.5)/n;
    const a=pts[Math.floor((i+.1)*pts.length/n)]/99;
    const b=pts[Math.floor((i+.735)*pts.length/n)]/99;
    const profile=side
     ? .055+.185*bell(u,.355,.202)+.655*bell(u,.669,.048)+.361*bell(u,.745,.084)
     : .1+.74*bell(u,.32,.18)+.58*bell(u,.586,.145)+.04*bell(u,.785,.09);
    const end=Math.pow(Math.max(0,Math.sin(u*Math.PI)),.33);
    const amp=Math.min(.986,profile*end*(.65+.405*Math.max(a,b)+.1*Math.sin(25*i+.44)));
    wave.push([(i+.5)*w/n,u,amp*h*.453,.48+.46*Math.max(a,.4*b)])
  }
  canvas.samples=wave;
  canvas.stroke=Math.min(2.65,w/n*.61)
 }
 // The traces have the contours of two project recordings, in cyan and vermilion.
 animateWaves(clock,mouse){
  const {p,fold,traces}=this;
  if(!this.w||this.title<=.001||fold>.3)return;
  const frame=state.motion?Math.floor(clock*30):0;
  const stamp=frame+'-'+Math.round(p*1300)+'-'+Math.round(fold*170);
  if(this.waveStamp===stamp)return;
  this.waveStamp=stamp;
  const t=frame/30;
  const extent=mathEase(p,.465,.868)*(1-mathEase(fold,0,.265));
  const hover=mouse?Math.abs(mouse.rx):0;
  traces.forEach((tile,side)=>{
    const c=tile.pen,w=tile.width,h=tile.height;
    c.clearRect(0,0,w,h);
    if(extent<.001)return;
    c.fillStyle=side?'#ff895a':'#77dafa';
    c.globalAlpha=.26;c.fillRect(0,h/2-.6,w,1.2);
    const sweep=state.motion?((t*.257+side*.53)%1)*1.48-.25:-1;
    for(const [x,u,v,z] of tile.samples){
      const peak=Math.exp(-(((u-sweep)/.16)**2));
      const breathe=1+.048*Math.sin(t*2.5+u*9+side)+.086*peak+.035*hover;
      const away=side?u:1-u;
      const reveal=mathEase(extent*1.3-away,-.03,.29);
      const y=Math.min(h*.492,(.8+v*breathe)*(.088+.912*reveal));
      c.globalAlpha=Math.min(1,z*(.78+.19*reveal)+.18*peak);
      c.fillRect(x-tile.stroke*.5,h*.5-y,tile.stroke,y*2)
    }
    c.globalAlpha=1
  })
 }
 // Cache the backdrop once per viewport. All directions share the same field.
 buildField(){
  const {w,h,sh,ctx:c}=this;
  const tau=2*Math.PI,x=w/2,y=sh/2+this.offsetY;
  const radius=Math.max(w*.627,h*.752),m=Math.min(sh,w);
  const wash=c.createRadialGradient(x,y,m*.047,x,y,radius);
  wash.addColorStop(0,'#060f21');wash.addColorStop(.26,'#09152c');wash.addColorStop(.50,'#0c2047');wash.addColorStop(.756,'#112e68');wash.addColorStop(1,'#091329');
  c.fillStyle=wash;c.fillRect(0,0,w,h);
  c.save();c.translate(x,y);
  const rand=j=>j-Math.floor(j);
  for(let j=0;j<178;j++){
   const a=j*2.39996323,dx=w*Math.cos(a),dy=sh*1.16*Math.sin(a);
   const from=.092+.156*rand(j*.57312),to=.61+.15*rand(j*.311);
   c.beginPath();c.moveTo(dx*from,dy*from);c.lineTo(dx*to,dy*to);
   c.strokeStyle=j%19===0?'#75bffb':'#71a8f1';c.lineWidth=.49+rand(j*.8311)*.56;
   c.globalAlpha=j%15===0?.205:j%6===0?.118:.041;c.stroke()
  }
  c.lineCap='round';
  for(let j=0;j<592;j++){
   const a=tau*rand(j*.38196601),u=rand(j*.713647),d=.116+.62*u;
   const dx=w*Math.cos(a),dy=sh*Math.sin(a);
   const r=.0143*rand(j*.419)*d;
   c.globalAlpha=(.096+.42*rand(j*.2277))*(.68+u*.3);
   c.strokeStyle=j%17===2?'#67dfd2':j%21===1?'#ff997b':j%3?'#7fbcfb':'#b0cfff';
   c.lineWidth=.54+rand(j*.38189)*1.04;
   c.beginPath();c.moveTo(dx*d,dy*d);
   c.lineTo(dx*(d+(j%4?.00065:r)),dy*(d+(j%4?.00065:r)));c.stroke()
  }
  c.restore();
  const edge=c.createLinearGradient(0,0,0,h);
  edge.addColorStop(0,'#070f24');edge.addColorStop(.191,'#070f2400');
  edge.addColorStop(.682,'#070f2400');edge.addColorStop(sh/h,'#070f24');
  c.fillStyle=edge;c.fillRect(0,0,w,h);
 }

 setOffset(offset,extent){
  if(!this.w)return;
  const covered=offset>=-1.5,release=clamp((offset-extent)/this.h);
  if(covered===this.behind&&release===this.release)return;
  this.behind=covered;this.release=release;this.draw();
 }
 exit(p,time,mouse){
  this.fold=p;this.draw();this.animateWaves(time,mouse)
 }
 draw(){
  const {p,fold,w,h,sh}=this;
  const key=[Math.round(p*5000),Math.round(fold*4000),Math.round(this.release*300),state.dark,this.behind].join('|');
  if(key===this.stamp||!w)return;
  this.stamp=key;
  const night=mathEase(p,.19,.89)*(1-mathEase(fold,.018,.755))*(1-mathEase(this.release,0,.45));
  const center=sh*.5;
  const ink=d=>mathEase(night,d*.29,.617+d*.383);
  const stops=[];
  if(night>.0001&&night<.9999){
    for(let i=0;i<=14;i++){
     const yy=i/14;
     const d=clamp(Math.abs(yy*h-center)/(yy*h<center?center:h-center));
     stops.push('rgba(0,0,0,'+ink(d).toFixed(4)+') '+(yy*100).toFixed(2)+'%')
    }
  }
  this.sheet.style.maskImage=stops.length?'linear-gradient(180deg,'+stops.join(',')+')':'none';
  this.sheet.style.opacity=night<=.0001?0:1;
  const edge=ink(1),light=mathEase(edge,.406,.529);
  if(this.seamTone!==edge){
    this.seamTone=edge;
    document.documentElement.style.setProperty('--gallery16',edge.toFixed(3));
  }
  const glow=state.dark?0:Math.sin(night*Math.PI);
  this.shell.style.backgroundColor=glow>.0001?'rgb('+(255-Math.round(glow*37))+','+(255-Math.round(glow*16))+',255)':'';
  const rgb=(a,b,n)=>'rgb('+a.map((ch,i)=>Math.round(mix(ch,b[i],n))).join(',')+')';
  const dark=state.dark;
  const values={
    '--panel':rgb(dark?[7,18,37]:[255-glow*37,255-glow*16,255],[7,15,36],edge),
    '--panelText':rgb(dark?[241,247,255]:[18,33,58],[244,248,255],light),
    '--panelLink':rgb(dark?[133,169,223]:[16,56,137],[167,197,246],light),
    '--panelDim':rgb(dark?[188,204,226]:[73,93,120],[190,205,229],light),
    '--panelRule':rgb(dark?[43,64,91]:[220,228,238],[36,51,83],edge),
    '--actionInk':rgb(dark?[133,169,223]:[16,56,137],[255,132,82],light),
    '--logoLight':(dark?1.75:1)+8*light
  };
  if(this.panelState!==JSON.stringify(values)){
    this.panelState=JSON.stringify(values);
    for(const [k,v] of Object.entries(values)){
      this.header.style.setProperty(k,v);
      this.shell.style.setProperty(k,v);
    }
   }
  this.header.classList.toggle('ink',this.behind&&edge>.0001);
 }
 fail(){
  this.header.classList.remove('ink');this.track.classList.add('open');
  this.host.inert=false;
 }
}

function mountDomainGallery(host,track,template){
const displayFace=getComputedStyle(host).getPropertyValue('--title').trim();
const root=host.attachShadow({mode:'open'});
root.append(template.content.cloneNode(true));
host.replaceChildren(); // The interactive gallery now provides the domain links.
const cuts=new DomainFlow(host,track,root);
const titles=keys.map(k=>domains[k]),countDomains=keys.length,lastDomain=countDomains-1;
const slots=keys.map(key=>gallerySlots.indexOf(key));
const palette=prints.filter((_,i)=>i!==5);
const inks=slots.map(slot=>palette[slot]);
let amounts=[],catalog=[],info=[],count=0,version=0,printed=-1,near=false,booting=false,painted=false;
const head=()=>document.querySelector('header .top').offsetHeight;

const $=q=>root.querySelector(q), cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), clamp=cl, mix=(a,b,t)=>a+(b-a)*t, curve=t=>(t=cl(t),t*t*(3-2*t)),tau=Math.PI*2;
const pad=n=>('0'+n).slice(-2),mod=(n,m=countDomains)=>(n%m+m)%m, gap=(i,k)=>mod(i-k+countDomains/2)-countDomains/2;
// Use the same wording as the filters and the leaderboard, including "and" vs "&".
const breaks=titles.map(title=>{
 const joint=title.search(/ (?:and|&) /);
 const split=joint<0?title.indexOf(' '):joint;
 return split<0?[title]:[title.slice(0,split),title.slice(split+1)];
});
const col=s=>[parseInt(s.slice(1,3),16)/255,parseInt(s.slice(3,5),16)/255,parseInt(s.slice(5,7),16)/255];
const paints=inks.map(p=>col(p[0]));
const PW=768,PH=524,ratio=PW/PH;

function cover(i,art){
 const p=document.createElement('canvas');p.width=PW;p.height=PH;
 const c=p.getContext('2d',{alpha:false,willReadFrequently:true}),[paper,ink]=inks[i];
 c.fillStyle=paper;c.fillRect(0,0,PW,PH);
 // One print for the ring and the close-up. Only task counts get a dark block.
 const number=String(amounts[i]);
 paintPlate(art,slots[i]);
 // A waveform in the empty lead-in is taken from the domain's sample.
 c.font='750 116px Inter';c.letterSpacing='-5px';c.textAlign='left';
 const first=c.measureText(number);
 c.font='570 62px Inter';c.letterSpacing='-2px';
 const second=c.measureText('tasks'),sp=18;
 const nW=first.width+sp+second.width;
 const bw=nW+57,bh=129,bx=PW-bw-21,by=20,midY=by+bh/2;
 c.fillStyle=ink;c.globalAlpha=.86;
 const points=gallerySignal(keys[i]);
 const signalX=35,length=bx-71,N=58;
 let peaks=[],high=0;
 for(let k=0;k<N;k++){
  const a=Math.floor(k*points.length/N),b=Math.ceil((k+1)*points.length/N);
  const v=Math.max(...points.slice(a,b));peaks.push(v);high=Math.max(high,v)
 }
 for(let k=0;k<N;k++){
  const h=(3+Math.pow(peaks[k]/max(high,1),.85)*32)*(.59+.41*Math.sin(k/(N-1)*Math.PI));
  c.fillRect(signalX+k*length/N,midY-h,Math.min(3.7,.61*length/N),h*2)
 }
 c.globalAlpha=1;
 c.fillStyle='#081932';c.beginPath();c.roundRect(bx,by,bw,bh,18);c.fill();
 c.fillStyle='white';c.textBaseline='alphabetic';c.font='750 116px Inter';c.letterSpacing='-5px';
 const x=bx+(bw-nW)/2-3;
 c.fillText(number,x,midY+(first.actualBoundingBoxAscent-first.actualBoundingBoxDescent)*.5);
 c.font='570 62px Inter';c.letterSpacing='-2px';c.fillStyle='#f2f7ff';
 c.fillText('tasks',x+first.width+sp,midY+(second.actualBoundingBoxAscent-second.actualBoundingBoxDescent)*.5+3);
 c.textAlign='left';c.letterSpacing='-1.55px';c.fillStyle=ink;c.strokeStyle=ink;c.lineWidth=1.27;c.lineJoin='round';
 const fit=(word,y,size)=>{
  c.font=size+'px '+displayFace;let w=c.measureText(word).width;
  if(w>709)c.font=(size*704/w)+'px '+displayFace;
  c.fillText(word,30,y);c.strokeText(word,30,y);return y-c.measureText(word).actualBoundingBoxAscent
 };
 c.font='69px '+displayFace;
 const long=breaks[i].length>1&&c.measureText(titles[i]).width>704;
 let top;
 if(long){const pair=breaks[i];top=fit(pair[0],405,72);fit(pair[1],484,72)}
 else top=fit(titles[i],481,86);
 // Keep the ink inside its own area, reserving space for both the tag and title.
 const ceiling=162,floor=Math.floor(top)-11;
 const pixels=art.getContext('2d').getImageData(0,0,art.width,art.height).data;
 let firstRow=3,lastRow=pixels.length-1;
 while(firstRow<lastRow&&pixels[firstRow]<103)firstRow+=4;
 while(lastRow>firstRow&&pixels[lastRow]<103)lastRow-=4;
 const lo=Math.floor(firstRow/(4*art.width)),hi=Math.floor(lastRow/(4*art.width))+1;
 const scale=min((floor-ceiling)/(hi-lo),(long?511:618)/art.width);
 const aw=scale*art.width,ah=scale*art.height;
 c.save();c.beginPath();c.rect(0,ceiling-3,PW,floor-ceiling+6);c.clip();
 c.drawImage(art,(PW-aw)/2,(floor+ceiling-(hi+lo)*scale)/2,aw,ah);c.restore();

 return p
}
const space=$('#space');
let W=0,H=0,screenH=0,D=1,mobile=false,low=false,stageRect,hitPlanes=[],lastSize='',pass=0;
const rect=()=>$('#stage').getBoundingClientRect();
const cpu=space.getContext('2d',{alpha:true}),previews=[],sleeves=[];
const deck=document.createElement('div');
deck.id='sleeves';deck.setAttribute('aria-hidden','true');space.after(deck);
// Draw each print just once, then send the same perspective projection to the compositor.
function flatPrint(i,cell,alpha){
 const tile=sleeves[i];
 if(alpha<.002){tile.style.visibility='hidden';return}
 const point=cardPoint(cell);
 const a=point(0,0),b=point(1,0),d=point(0,1),c=point(1,1);
 const u=b[2]/a[2],v=d[2]/a[2];
 const tw=tile.paperW,th=tile.paperH;
 const m=[(b[0]*u-a[0])/tw,(b[1]*u-a[1])/tw,0,(u-1)/tw,
          (d[0]*v-a[0])/th,(d[1]*v-a[1])/th,0,(v-1)/th,
          0,0,1,0,a[0],a[1],0,1];
 tile.style.visibility='';
 tile.style.transform='matrix3d('+m.join(',')+')';
 tile.style.opacity=alpha.toFixed(4);
 tile.style.zIndex=String(3000-Math.round(cell.z*1000));
 hitPlanes.push({id:i,depth:cell.z,quad:[a,b,c,d],alpha})
}
async function printAll(){
 const art=document.createElement('canvas');art.width=840;art.height=439;art.getContext('2d',{willReadFrequently:true});
 for(let i=0;i<countDomains;i++){
  const poster=cover(i,art);
  previews[i]=poster;
  const t=document.createElement('canvas'),sw=Math.max(304,Math.min(548,Math.ceil(host.clientWidth*.31)));
  t.width=t.paperW=sw;t.height=t.paperH=Math.round(sw/ratio);
  const c=t.getContext('2d',{alpha:false,willReadFrequently:true});
  c.imageSmoothingQuality='high';c.drawImage(poster,0,0,t.width,t.height);
  if(sleeves[i])sleeves[i].replaceWith(t);else deck.append(t);
  sleeves[i]=t;
  if(i%4===3)await new Promise(r=>requestAnimationFrame(r))
 }
}
// Swap only the foreground texture. Reuse the printed sleeve when the ring comes back.
const filmFor=keys.map(galleryPreview);
let sample=null;
function dropSample(){
 if(!sample)return;
 const {i,el,poster}=sample;
 sample=null;previews[i]=poster;
 if(el.tagName==='VIDEO'){el.pause();el.removeAttribute('src');el.load()}
}
function updateSample(){
 const i=chosen;
 if(zoom<.84||i<0||!visibleNow||document.hidden||document.documentElement.classList.contains('libraryOpen')||document.querySelector('#modal').open){dropSample();return false}
 if(!previews[i]||!filmFor[i]||typeof file13==='undefined')return false;
 if(!sample||sample.i!==i){
   dropSample();
   const {task:t,file,video}=filmFor[i],el=document.createElement(video?'video':'img');
   const sheet=document.createElement('canvas');sheet.width=PW;sheet.height=PH;
   sample={i,t,el,poster:previews[i],video,stamp:-1,sheet};
   if(video){
    el.muted=true;el.playsInline=true;el.loop=true;el.preload='auto';el.onloadeddata=wake;
    el.src=file13(file);if(state.motion)el.play().catch(()=>{});
   }else{el.onload=wake;el.src=file13(file)}
 }
 const {sheet,t,el,video}=sample;
 const w=video?el.videoWidth:el.naturalWidth,h=video?el.videoHeight:el.naturalHeight;
 if(!w||!h||video&&el.readyState<2)return false;
 if(video){if(!state.motion&&!el.paused)el.pause();else if(state.motion&&el.paused)el.play().catch(()=>{})}
 const stamp=video?Math.floor(el.currentTime*23):0;
 if(sample.stamp===stamp)return false;
 sample.stamp=stamp;
 const crop=t.id==='music-tap-dance-001';
 const c=sheet.getContext('2d'),factor=Math.max(PW/w,PH/h)*(crop?3:1);
 c.drawImage(el,(PW-w*factor)*.5,(PH-h*factor)*(crop?.56:.5),w*factor,h*factor);
 const shade=c.createLinearGradient(0,PH*.38,0,PH);
 shade.addColorStop(0,'#020e2400');shade.addColorStop(1,'#02122cef');
 c.fillStyle=shade;c.fillRect(0,0,PW,PH);
 c.fillStyle=inks[i][0];c.fillRect(0,PH-11,PW,11);
 c.fillStyle='#06142bea';c.beginPath();c.roundRect(PW-196,20,174,69,10);c.fill();
 c.fillStyle='white';c.textAlign='right';c.font='600 36px Inter';c.fillText(amounts[i]+' tasks',PW-38,67);
 c.textAlign='left';c.font='500 24px Plex, monospace';c.fillStyle='#dbeaff';c.fillText(video?'VIDEO PREVIEW':filmFor[i].source?'SOURCE DETAIL':'INPUT IMAGE',30,PH-101);
 c.fillStyle='white';c.font='500 40px Inter';c.fillText(t.title,30,PH-45,PW-56);
 previews[i]=sheet;return true;
}
function resumeCard(){if(visibleNow)wake()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)dropSample();else resumeCard()});
document.querySelector('#modal').addEventListener('close',resumeCard);
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#catalog'))dropSample();else resumeCard()});

let drop=1;
function resize(){
 stageRect=rect();W=Math.max(1,Math.round(stageRect.width));H=Math.max(1,Math.round(stageRect.height));
 mobile=matchMedia('(max-width:735px),(max-aspect-ratio:4/5)').matches&&!(matchMedia('(max-height:520px) and (orientation:landscape)').matches);
 low=H<390;
 screenH=Math.max(H,$('#shell').clientHeight);
 space.style.height=screenH+'px';
 D=Math.min(devicePixelRatio||1,Math.sqrt(2048000/(W*screenH)),1.65)*drop;
 space.width=Math.round(W*D);space.height=Math.round(screenH*D);
 lastSize='';staticField=orbitField=null;pass=0;maskKey=orbitKey=''
}
function visible(x,y){
 let nearest=100,id=-1;
 for(const piece of hitPlanes){
  if(piece.alpha<.26||piece.depth>=nearest)continue;
  let pts=piece.quad,cross=false;
  for(let i=0,j=3;i<4;j=i++){
   const a=pts[i],b=pts[j];
   if((a[1]>y)!=(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])cross=!cross
  }
  if(cross){nearest=piece.depth;id=piece.id}
 }
 return id
}
function flush(cursor,amp){
 cpu.setTransform(1,0,0,1,0,0);cpu.clearRect(0,0,space.width,space.height);
 hitPlanes.sort((a,b)=>b.depth-a.depth);
 for(const p of hitPlanes){
   const [a,b,c,d]=p.quad;
   const ww=(p.u1-p.u0)*PW,scale=D;
   const flip=(b[0]-a[0])*(d[1]-a[1])<(b[1]-a[1])*(d[0]-a[0]);
   const l=flip?b:a,r=flip?a:b,k=flip?c:d;
   cpu.setTransform((r[0]-l[0])/ww*scale,(r[1]-l[1])/ww*scale,(k[0]-l[0])/PH*scale,(k[1]-l[1])/PH*scale,l[0]*scale,l[1]*scale);
   cpu.globalAlpha=cl(p.alpha*p.light);cpu.drawImage(previews[p.id],(flip?1-p.u1:p.u0)*PW,0,ww,PH,0,0,ww+.38,PH)
 }
}


const {sin,cos,abs,exp,sqrt,min,max,PI}=Math;
const out=x=>1-(1-cl(x))**3;
let staticField=null,orbitField=null,maskKey='',orbitKey='';
const blendPt=(p,q,t)=>[mix(p[0],q[0],t),mix(p[1],q[1],t),mix(p[2],q[2],t),mix(p[3],q[3],t)];
// The same eleven prints wrap around the cylinder.
function surface(i,point,N,alpha=1,shine=1,fit=0,wall=0){
 if(alpha<.003)return;
 let a=point(0,0),d=point(0,1);
 for(let j=0;j<N;j++){
   const u0=j/N,u1=(j+1)/N,b=point(u1,0),c=point(u1,1);
   hitPlanes.push({id:i,depth:(a[2]+b[2]+c[2]+d[2])*.25,quad:[a,b,c,d],alpha,light:shine*(a[3]+b[3])*.5*(1-wall*.72),u0,u1});
   a=b;d=c
 }
}
// A. A fixed address for every cover, clockwise around an open tunnel.
const rim=[[.243,.178],[.414,.14],[.586,.14],[.757,.178],[.902,.342],[.899,.66],[.697,.835],[.5,.867],[.303,.835],[.101,.66],[.098,.342]];
function station(i,opening,t,mouse,hover,zoom){
 let [x,y]=rim[i],side=x<.15||x>.85;
 if(mobile){
  const row=Math.floor(i/3),col=i%3;
  x=.5+(col-(row===3?.5:1))*.316;
  y=[.098,.258,.742,.902][row]+(row<2?1:-1)*.021*(col-1)**2;
 }
 const m=1-opening,vx=x-.5,vy=y-.5;
 const k=1-m*.754+.008*zoom-.01*hover;
 let cx=W*(.5+vx*k-vy*m*.124)+mouse.rx*W*.006*(x-.67);
 let cy=H*(.5+vy*k+vx*m*.167)+mouse.ry*H*.009*(y-.65);
 cy+=min(H,W)*.0034*sin(t*.672+i*1.351);
 let w=mobile?min(W*.292,H*.198):side?min(W*.149,H*.353):min(W*.15,H*.311);
 w*=(.32+.68*opening)*(1+.07*hover-.021*zoom);
 const yaw=(mobile?.46:side?.88:.73)*vx+mouse.rx*.038;
 const pitch=(mobile?.47:.84)*vy+mouse.ry*.035;
 const roll=-vx*vy*(mobile?.44:.68)+.009*sin(t*.38+i*.483)+m*.17;
 return {cx,cy,w,yaw,pitch,roll,z:1.16+abs(vy)*.19-.13*hover+.35*m}
}
function cardPoint(c){
 const cr=cos(c.roll),sr=sin(c.roll),cy=cos(c.yaw),sy=sin(c.yaw),cp=cos(c.pitch),sp=sin(c.pitch);
 return (u,v)=>{
  const x=(u-.5),y=(v-.5)/ratio;
  const sx=x*cy,sy2=y*cp;
  const depth=1-(x*sy+y*sp)*.46;
  return [c.cx+c.w*(sx*cr-sy2*sr)/depth,c.cy+c.w*(sx*sr+sy2*cr)/depth,c.z*depth,1]
 }
}
// One surface per print. Its path is continuous from the rim to the cylinder.
// The viewing direction tilts while the cards wind around a narrower axis.
const ramp=(x,a,b)=>curve((x-a)/(b-a));
const centerPhi=a=>mod((a-1.5)*tau/countDomains+PI,tau)-PI;
function camera(p,mouse,speed){
 const y0=mobile?.392:.482, endX=mobile?.5:.718;
 const maxR=mobile?min(W*.358,H*.177):min(W*.198,H*.497);
 const push=ramp(p,.075,.895),pitch=ramp(p,.214,.885),spin=ramp(p,.133,.962);
 const lean=(-.213+mouse.rx*.02)*pitch;
 const angle=.205+mouse.ry*.047;
 const r=maxR*(1-cl(abs(speed)*.008,0,.1));
 const cx=mix(.5,endX,push)*W-mouse.rx*r*.053*push,cy=mix(.5,y0,push)*H-mouse.ry*r*.047*push;
 return {cx,cy,r,maxR,push,pitch,spin,ca:cos(angle),sa:sin(angle),sl:sin(lean),cl:cos(lean),
  bend:ramp(p,.223,.95),fold:ramp(p,0,.468),close:ramp(p,.18,.88),lead:ramp(p,.01,.34),
  axis:mix(mobile?.337*W:.392*W,r,push),pitchHeight:mix(.359*H,0,pitch)}
}
function route(id,pose,p,base,pos,source,mouse,amp){
 const {cx,cy,r,push,pitch,spin,ca,sa,sl,cl:co,bend,fold,close,lead,axis,pitchHeight}=pose;
 const atRest=p>=.99999;
 const d=atRest?gap(id,pos):gap(id,base)-gap(pos,base)*ramp(p,.67,.98);
 const origin=centerPhi(base);
 const around=tau*mix(1/countDomains,1/4.52,spin);
 const firstAngle=origin*(1-spin)+.043*mouse.rx*spin+.108*sin(p*PI);
 const brightness=1-.465*cl(abs(d)/6)*sin(p*PI)**2;
 const from=cardPoint(source);
 const endOpacity=(1-ramp(abs(d),4.94,5.97)*ramp(p,.429,.83))*(1-.32*ramp(abs(d),2.7,5.4)*sin(PI*p)**2);
 const flatW=mix(source.w,r*.84,push)*(1-bend);
 const flatH=mix(source.w/ratio,r*.6,push)*(1-bend);
 const lift=1+(.018*amp+.018)*exp(-3*d*d)*spin;
 const sample=(u,v)=>{
  const s=d+(u-.5)*.961*bend;
  const a=around*s+firstAngle,x=sin(a),z=cos(a);
  const uLift=(u-.5)*flatW,vLift=(v-.5)*flatH;
  const y=(s*.321+(v-.5)*.911*bend)*r;
  const X=x*axis*lift+uLift;
  const Y=(y*ca+(z*lift*sa-.13)*r)*pitch-(z*pitchHeight)+vLift+(v-.5)*r*.911*bend*(1-pitch);
  const Z=z*lift*ca-(y/r)*sa*pitch;
  const depth=1-Z*mix(.095,1/5.18,pitch);
  const pt=[cx+(X*co-Y*sl)/depth,cy+(Y*co+X*sl)/depth,depth,(1-.185*spin+.185*spin*z)*brightness];
  return fold>=1?pt:blendPt(from(u,v),pt,fold)
 };
 return {d,sample,endOpacity}
}
function maskForPhone(p){
 const t=mobile?ramp(p,.485,.948):0,key=Math.round(t*420);
 if(maskKey===key)return;
 maskKey=key;
 const gradient=!key?'':'linear-gradient(transparent '+(20*t)+'%,black '+(26.4*t)+'%,black '+(100-47.2*t)+'%,transparent '+(100-42*t)+'%)';
 space.style.maskImage=gradient
}
function renderGallery(time,entry,p,origin,pos,speed,mouse,amp,hover,force){
 hitPlanes.length=0;
 deck.hidden=p>0;space.style.visibility=p>0?'':'hidden';
 const pose=camera(p,mouse,speed);
 maskForPhone(p);
 cuts.exit(p,time,mouse);
 const jobs=[];
 for(let i=0;i<countDomains;i++){
  const s=out((entry-.021*i)/.76);
  const cell=station(i,s,time,mouse,hover[i],0);
  if(p<=0)flatPrint(i,cell,curve(s*1.42));
  else{
   const track=route(i,pose,p,origin,pos,cell,mouse,amp);
   if(track.endOpacity>.001)jobs.push({...track,i})
  }
 }
 for(let j of jobs.sort((a,b)=>abs(b.d)-abs(a.d))){
  surface(j.i,j.sample,26,j.endOpacity,1,hover[j.i]*(1-p))
 }
 if(p>0)flush(p,amp);
 if(!body.classList.contains("printed"))body.classList.add("printed")
}

const body=$('#shell'),stage=$('#stage'),intro=$('#intro'),detail=$('#detail');
const overview=$('#overview'),pauseTour=$('#pauseTour');
const media={get matches(){return !state.motion}};
let current=0,chosen=-1,driver=false,marks=0,tourTime=0;
let time=0,entry=1,reveal=1,amp=0,scheduled=0,previous=0,dirty=true,active=false;
let tracking=null,lastWheel=0,accum=0,hot=-1;
let position=0,target=0,velocity=0,stiffness=11.4,zoom=0,cursor=0,flight=0,opening=false,anchor=0,queued=0;
const hover=new Float64Array(countDomains);
const mouse={rx:0,ry:0,tx:0,ty:0,x:-1000,y:-1000},raf=()=>{if(!scheduled&&active&&near&&!document.hidden)scheduled=requestAnimationFrame(animate)};
function wake(){dirty=true;raf()}
const attr=(el,key,v)=>el.setAttribute(key,String(v)),icon=(el,id)=>attr(el.querySelector('use'),'href','#'+id);
const rail=[];

function rebuild(tasks){
 count=tasks.length;
 catalog=keys.map(dom=>{
  const rows=tasks.filter(t=>t.dom===dom).map(t=>({i:t.i,name:t.title,axes:t.caps}));
  return {rows,counts:caps.map((_,a)=>rows.filter(t=>t.axes.includes(a)).length),overlap:rows.filter(t=>t.axes.length>1).length}
 });
 amounts=catalog.map(c=>c.rows.length);
 info=titles.map((name,i)=>name+' · '+amounts[i]+' tasks');
 $('#globalCount').textContent=count;$('#domainCount').textContent=keys.length;
 attr($('#start'),'aria-label','Browse '+count+' tasks across '+keys.length+' domains');
 $('#coverInfo').textContent=info.join('. ');
 rail.forEach((btn,i)=>{btn.dataset.tip=info[i];attr(btn,'aria-label',info[i])});
 version++;label(chosen,true);if(near)boot()
}
for(const [i,title] of titles.entries()){
 const btn=document.createElement('button');
 btn.innerHTML='<i></i>';$('#rail').append(btn);rail.push(btn);
 btn.addEventListener('click',()=>pick(i));
 btn.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')setHover(i)});
 btn.addEventListener('focus',()=>{if(btn.matches(':focus-visible'))setHover(i)});
 for(let ev of ['pointerleave','blur'])btn.addEventListener(ev,()=>setHover(-1))
}
function setHover(i){if(hot!==i){hot=i;wake()}}

function showTask(i){dropSample();stopTour();openTask(i,catalog[current].rows.map(t=>t.i))}
$('#browse').onclick=()=>{stopTour();jumpSearch('domain',keys[current])};
$('#toIndex').onclick=()=>{stopTour();go('performance')};
const matrix=$('#matrix'),clue=$('#clue'),numbers=[...root.querySelectorAll('.metricCounts strong')];
function describeTask(k=-1){
 const row=catalog[current].rows[k];
 for(const [n,col] of [...matrix.children].entries())col.classList.toggle('pointed',k===n);
 clue.textContent=row?row.name+' ↗':''
}
function showReport(i,first){
 const record=catalog[i],n=record.rows.length;

 const heading=document.createElement('h2');
 const lines=breaks[i],widest=Math.max(...lines.map(line=>line.length));
 heading.className=widest>12?'long':widest>9?'wide':'';
 heading.textContent=lines[0];
 if(lines.length>1){
  const emphasis=document.createElement('em');emphasis.textContent=' '+lines[1];heading.append(emphasis);
 }
 $('#name').replaceChildren(heading);$('#totalNumber').textContent=n;
 const multi=record.overlap;
 attr(matrix,'aria-label',multi+' of '+n+' tasks test more than one capability. Open a task to explore it.');
 attr($('#browse'),'aria-label','View '+n+' tasks in '+titles[i]);

 numbers.forEach((node,k)=>{node.textContent=record.counts[k];attr(node,'aria-label',caps[k]+', '+record.counts[k]+' tasks')});
 matrix.replaceChildren();
 record.rows.forEach((task,k)=>{
  const col=document.createElement('button');col.className='sampleCol';
  col.style.setProperty('--lag',Math.round(220*k/n)+'ms');
  attr(col,'aria-label','Task '+(k+1)+', '+task.name+'. '+task.axes.map(j=>caps[j]).join(', '));
  for(let axis=0;axis<3;axis++){
   const cell=document.createElement('i');if(task.axes.includes(axis))cell.className='on';col.append(cell)
  }
  col.onpointerenter=e=>{if(e.pointerType!=='touch')describeTask(k)};
  col.onfocus=()=>{if(col.matches(':focus-visible'))describeTask(k)};
  col.onblur=()=>describeTask();
  col.onclick=()=>showTask(task.i);
  matrix.append(col)
 });
 describeTask();
 if(!first&&!media.matches){
  const next={duration:390,easing:'cubic-bezier(.19,.73,.23,1)'};
  heading.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],next);
  for(const item of [$('#totalNumber'),...numbers]){
   item.getAnimations().forEach(a=>a.cancel());
   item.animate([{opacity:.12,transform:'translateY(6px)'},{opacity:1,transform:'none'}],next)
  }
 }
}
matrix.addEventListener('pointerleave',()=>describeTask());
function label(i,force=false){
 if(!force&&chosen===i)return;
 const on=i>=0;

 const first=chosen<0;
 chosen=i;if(on)current=i;
 const palette=inks[on?i:7];
 for(const [name,color] of [['accent',palette[0]],['tone',palette[1]],['print',palette[4]]])body.style.setProperty('--'+name,color);

 body.classList.toggle('viewing',on);
 for(let k=0;k<countDomains;k++){
  attr(rail[k],'aria-pressed',k===i);
  rail[k].style.setProperty('--key',inks[k][on&&!state.dark?4:0])
 }

 $('#counter').innerHTML=on?'<strong>'+pad(i+1)+'</strong> / '+pad(countDomains):'<strong>01–'+pad(countDomains)+'</strong>';
 if(on){intro.inert=true;attr(intro,'aria-hidden',true)}
 if(on){
  showReport(i,force||first);

 }
 $('#readout').textContent=on?titles[i]+', '+amounts[i]+' tasks. '+caps.map((v,c)=>v+' '+catalog[i].counts[c]).join(', ')+'.':'All '+countDomains+' domains, '+count+' tasks.';
 wake()
}
let pinnedScene=false,offset=0,step=140,stepNow=-1,passing=false,visibleNow=false;
let nativeStop=0,lastSign=0,lastAction=0;
function stopTour(){
 if(!driver)return;
 driver=false;icon($('#autoplay'),'play');$('#autoplay span').textContent='Play tour';
 attr($('#autoplay'),'aria-pressed',false);pauseTour.hidden=true;wake()
}
function toggleTour(){
 if(driver){stopTour();return}
 driver=true;marks=0;tourTime=.42;pauseTour.hidden=false;
 icon($('#autoplay'),'pause');$('#autoplay span').textContent='Pause tour';
 attr($('#autoplay'),'aria-pressed',true);wake()
}
function clearMouse(){
 tracking=null;stage.classList.remove('busy','hit');setHover(-1);queued=0
}
function returnToRing(replay=false){
 stopTour();clearMouse();
 entry=1;
 if(cursor>.999)anchor=mod(Math.round(position));
 target=position;velocity=0;opening=false;label(-1,true);wake()
}
function startFold(i){
 if(cursor===0)anchor=target=position=i;
 else target=position+gap(i,position);
 velocity=0;opening=true;
 setHover(-1);queued=0;label(i);wake()
}
function flyTo(i,route=null){
 if(chosen<0){startFold(i);return}
 target=route===null?position+gap(i,position):route;
 stiffness=abs(target-position)>2?7.86:10.85;label(i);wake()
}

function theme(){
 const dark=state.dark;
 body.classList.toggle('dim',dark);body.classList.toggle('still',!state.motion);
 rail.forEach((btn,i)=>btn.style.setProperty('--key',inks[i][chosen<0||dark?0:4]));
 pass=0;wake()
}

// The pinned section has one address for the ring and one per domain.
// The document keeps its own scrollbar. No separate inner scroll container.
function destination(i,snap=false){
 if(!active||tracking)return;
 if(i===chosen&&!snap)return;
 setHover(-1);
 if(snap){
  cursor=zoom=+(i>=0);opening=i>=0;flight=velocity=0;
  anchor=position=target=max(0,i);label(i);wake();return
 }
 if(i<0){returnToRing();return}
 if(chosen<0){startFold(i);return}
 flyTo(i)
}
function scrollZone(){return track.getBoundingClientRect()}
function layout(sync=false){
 const r=scrollZone(),h=head(),extent=r.height-host.offsetHeight;
 if(extent<50)return;
 step=extent/(countDomains+1);offset=h-r.top;
 const was=visibleNow;
 visibleNow=r.bottom>h&&r.top<innerHeight;
 pinnedScene=offset>=-1.5&&offset<=extent+1.5;
 cuts.setOffset(offset,extent,sync||!was);
 
 reveal=1;
 const exit=media.matches?0:ramp((offset-extent)/host.offsetHeight,.015,.8);
 if(visibleNow){
  body.style.setProperty('--out',exit.toFixed(4));
  body.style.setProperty('--away',(exit*-7).toFixed(2)+'%');
  body.style.setProperty('--shrink',(1-exit*.086).toFixed(4));
  entry=1;
  host.style.opacity=passing&&chosen<0?String(1-ramp(cuts.release,.025,.45)):'';
 }
 if(!visibleNow){
  if(was){dropSample();stopTour();leave();clearMouse()}
  return
 }
 if(!near||!active||passing||tracking)return;
 const idx=cl(Math.floor(offset/step+.54)-1,-1,lastDomain);
 if(idx!==stepNow||idx!==chosen){
  stepNow=idx;
  if(driver&&idx!==chosen)stopTour();
  destination(idx,!was&&offset>step*2||offset>extent+2||offset < -8)
 }
 if(!was)previous=0;
 if(!was||offset<2)wake()
}
function moveTo(i,automatic=false){
 if(!automatic)stopTour();
 passing=false;
 const r=scrollZone(),extent=r.height-host.offsetHeight;
 if(extent<50)return;
 i=cl(i,-1,lastDomain);
 const dest=i===lastDomain?extent:(i+1)*extent/(countDomains+1);
 const y=scrollY+r.top-head()+dest;
 stepNow=i;
 window.scrollTo({top:y,behavior:'instant'});
 destination(i);layout()
}
function pick(i){lastWheel=accum=queued=0;moveTo(i)}
function advance(dir,automatic=false){
 if(chosen===lastDomain&&dir>0){if(automatic)stopTour();else go('performance');return}
 moveTo(chosen+dir,automatic)
}
function leaveFor(id){
 if(!id)return;
 stopTour();clearMouse();
 if(id==='domains'&&pinnedScene){moveTo(-1);return}
 passing=true;
 if(id==='domains'&&active&&chosen!==-1){stepNow=-1;destination(-1,true)}
 clearTimeout(nativeStop);nativeStop=setTimeout(finishJump,1700)
}
function finishJump(){
 if(!passing)return;
 passing=false;clearTimeout(nativeStop);layout()
}
window.addEventListener('scrollend',finishJump,{passive:true});
window.addEventListener('wheel',()=>{if(passing){passing=false;clearTimeout(nativeStop)}},{passive:true});
window.addEventListener('touchstart',()=>{if(passing){passing=false;clearTimeout(nativeStop)}},{passive:true});
$('#prev').onclick=()=>advance(-1);
$('#next').onclick=()=>advance(1);
$('#start').onclick=()=>moveTo(0);
overview.onclick=()=>moveTo(-1);
$('#autoplay').onclick=toggleTour;
pauseTour.onclick=stopTour;
window.addEventListener('keydown',e=>{
 if(!active||!pinnedScene||!near||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented||document.querySelector('dialog[open]'))return;
 const from=e.composedPath()[0];
 if(from.matches?.('input,textarea,select,[contenteditable=true]')||(!host.contains(e.target)&&e.target!==document.body&&e.target!==document.documentElement&&e.target.closest('button,a')&&!e.target.matches('#nav a[href="#domains"]')))return;
 const key=e.key;
 if(['ArrowRight','ArrowDown'].includes(key)&&chosen<lastDomain)advance(1);
 else if(['ArrowLeft','ArrowUp'].includes(key)&&chosen>=0)advance(-1);
 else if(key==='Escape'&&chosen>=0)moveTo(-1);
 else return;
 e.preventDefault()
});
// Keep small trackpad deltas native. Treat deliberate wheel notches as one step.
// At either end the page resumes normal scrolling without requiring a click.
host.addEventListener('wheel',e=>{
 if(e.ctrlKey||e.metaKey||!active||tracking||!e.cancelable)return;
 stopTour();
 const val=abs(e.deltaX)>abs(e.deltaY)?e.deltaX:e.deltaY;
 if(!val)return;
 const n=Math.sign(val),power=abs(val)*(e.deltaMode===1?35:e.deltaMode===2?innerHeight:1);
 const now=performance.now(),gapMs=now-lastWheel,reverse=n!==lastSign;
 lastWheel=now;lastSign=n;
 if(!pinnedScene){
  if(n>0&&offset<0&&offset+power>=0&&power>55&&abs(e.deltaY)>abs(e.deltaX)){
   e.preventDefault();moveTo(-1)
  }
  return
 }
 if(n>0&&chosen===lastDomain||n<0&&chosen<0)return;
 if(power<64&&abs(e.deltaY)>=abs(e.deltaX))return;
 e.preventDefault();
 if(!reverse&&now-lastAction<162&&gapMs<118)return;
 if(opening&&cursor<.68&&n>0)return;
 if(opening&&cursor<.72&&n<0){moveTo(-1);return}
 lastAction=now;advance(n)
},{passive:false});
function locate(e){
 stageRect=rect();
 const x=mouse.x=e.clientX-stageRect.left,y=mouse.y=e.clientY-stageRect.top;
 if(e.pointerType!=='touch'&&!media.matches){mouse.tx=cl(x/W*2-1,-1,1);mouse.ty=cl(y/H*2-1,-1,1)}
 if(cuts.p<.922)return -1;
 const i=mobile&&zoom>.95&&(y<H*.216||y>H*.57)?-1:visible(x,y);
 if(!tracking&&e.pointerType!=='touch'&&!e.target.closest('button')){
  stage.classList.toggle('hit',i>=0);
  if(zoom<.09)setHover(i);

 }
 wake();return i
}
function leave(){
 mouse.tx=mouse.ty=0;mouse.x=mouse.y=-1000;stage.classList.remove('hit');setHover(-1);wake()
}
stage.addEventListener('pointerdown',e=>{
 if(!active||tracking||e.button!==0||e.target.closest('button'))return;
 const id=locate(e);
 tracking={id:e.pointerId,x:e.clientX,y:e.clientY,slot:id,moved:false,origin:position,
    phase:cursor,was:chosen,fold:false,ts:performance.now(),last:position,speed:0};
 stage.setPointerCapture(e.pointerId);stopTour();lastWheel=accum=queued=0;wake()
});
stage.addEventListener('pointermove',e=>{
 if(e.target.closest('button')&&!tracking){return}
 locate(e);if(!tracking||e.pointerId!==tracking.id)return;
 const tr=tracking,dx=e.clientX-tr.x,dy=e.clientY-tr.y,now=performance.now();
 if(!tr.moved){
  if(Math.hypot(dx,dy)<5)return;
  if(e.pointerType==='touch'&&abs(dy)>=abs(dx)){tracking=null;leave();return}
  tr.moved=true;tr.across=abs(dx)>abs(dy);tr.last=tr.origin;tr.ts=now;
  tr.fold=(tr.phase<.93||!tr.across&&dy>0&&tr.was===0);
  if(tr.fold){
   if(tr.phase===0){anchor=position=target=0;velocity=0;label(0)}
   if(tr.phase>=.93)anchor=mod(Math.round(position));
   flight=0
  }
  setHover(-1);stage.classList.remove('hit');stage.classList.add('busy')
 }
 if(tr.fold){
  const change=tr.across?-dx/cl(W*.43,120,330):-dy/cl(H*.47,145,330);
  cursor=cl(tr.phase+change);opening=cursor>=.5;
  if(cursor>.11&&chosen<0)label(anchor);
  if(cursor<=.11&&chosen>=0)label(-1);
  wake();return
 }
 const unit=tr.across?-dx/cl(W*.195,103,315):-dy/cl(H*.26,80,210);
 const end=tr.origin+unit,dt=max(1,now-tr.ts)*.001;
 tr.speed=mix(tr.speed,cl((end-tr.last)/dt,-6.2,6.2),1-exp(-dt*22));
 tr.ts=now;tr.last=end;target=end;label(mod(Math.round(end)));wake()
});
function release(e){
 if(!tracking||tracking.id!==e.pointerId)return;
 const tr=tracking;tracking=null;
 if(e.type==='pointercancel'){layout();return}
 if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId);
 stage.classList.remove('busy');
 if(tr.moved&&tr.fold){
  const delta=cursor-tr.phase;opening=abs(delta)>.128?delta>0:cursor>=.5;
  label(opening?anchor:-1);moveTo(opening?anchor:-1)
 }else if(tr.moved){
  const kick=tr.speed*.122*exp(-max(0,performance.now()-tr.ts-36)/54);
  let end=Math.round(target+kick);
  if(tr.was>=0&&end===Math.round(tr.origin)&&abs(tr.last-tr.origin)>.264)end+=Math.sign(tr.last-tr.origin);
  flyTo(mod(end),end);moveTo(mod(end))
 }else if(e.type==='pointerup'&&tr.slot>=0&&!(cursor>.03&&cursor<.91)){
  if(tr.slot!==chosen)pick(tr.slot);else if(chosen>=0){showTask(filmFor[chosen])}
 }
 if(e.pointerType==='touch')leave();wake()
}
for(const ev of ['pointercancel','pointerup','lostpointercapture'])stage.addEventListener(ev,release);
stage.addEventListener('pointerleave',leave);
function approach(x,v,to,k,dt){
 if(media.matches)return [to,0];
 const d=x-to,j=v+d*k,fall=exp(-k*dt);
 x=to+(d+j*dt)*fall;v=(v-k*j*dt)*fall;
 return abs(x-to)<.00018&&abs(v)<.0025?[to,0]:[x,v]
}

let prevZoom=-1;
function advancePhase(dt){
 if(!tracking?.fold){
  const goal=opening?1:0;
  if(media.matches){cursor=goal;flight=0}
  else if(cursor!==goal){
   const desired=opening?.82:-.89;
   flight=mix(flight,desired,1-exp(-dt*14));
   cursor=cl(cursor+dt*flight);
   if(cursor===goal)flight=0
  }
 }
 // The winding angles already ease at both ends. Spend more of the scroll in the middle.
 zoom=cl(cursor+.018*sin(cursor*tau));


 const openForInput=cuts.p>=.922;
 const inFocus=zoom>.565, isOverview=chosen<0&&zoom<.15&&openForInput;
 if(intro.inert===isOverview){intro.inert=!isOverview;attr(intro,'aria-hidden',!isOverview)}
 if(body.classList.contains('focused')!==inFocus){body.classList.toggle('focused',inFocus);$('.gesture').inert=inFocus}

 // One continuous, reversible motion. The title arrives slightly before its figures.
 const alpha=ramp(zoom,mobile?.655:.56,.895),report=ramp(zoom,mobile?.685:.615,.96);
 const ready=chosen>=0&&report>.36;
 if(detail.inert===ready){detail.inert=!ready;attr(detail,'aria-hidden',!ready)}
 if(zoom!==prevZoom){
  detail.style.visibility=alpha===0?'hidden':'visible';
  detail.style.setProperty('--heading-alpha',alpha);detail.style.setProperty('--report-alpha',report);
  detail.style.setProperty('--heading-x',((alpha-1)*(mobile?0:50))+'px');
  detail.style.setProperty('--heading-y',((alpha-1)*(mobile?24:0))+'px');
  detail.style.setProperty('--report-x',((report-1)*(mobile?0:38))+'px');
  detail.style.setProperty('--report-y',((1-report)*(mobile?24:5))+'px');
  prevZoom=zoom
 }
 intro.style.opacity=cuts.title*curve((entry-.13)/.52)*(1-ramp(zoom,0,.243));
 intro.style.transform='translate3d(-50%,calc(-50% + '+cuts.titleShift+'px),0) scale('+((1-.16*zoom-.054*(1-entry))*cuts.scale)+')'
}
function tick(dt){
 let motion=false;const damping=media.matches?1:1-exp(-dt*10.5);
 mouse.rx=mix(mouse.rx,mouse.tx,damping);mouse.ry=mix(mouse.ry,mouse.ty,damping);
 if(!media.matches&&cuts.p>.34)time+=Math.min(.07,dt);
 entry=media.matches?1:min(reveal,entry+dt*1.5);
 if(driver&&entry===1&&(cursor===1||cursor===0&&!opening)){
  tourTime-=dt;
  if(tourTime<=0){
   if(marks===countDomains)moveTo(-1)
   else{advance(1,true);marks++;tourTime=3.75}
  }
 }
 advancePhase(dt);
 if(cursor>.78){
  [position,velocity]=approach(position,velocity,target,tracking?.moved?38:stiffness,dt)
 }
 if(!tracking&&abs(position)>120){
  const n=Math.trunc(position/countDomains)*countDomains;position-=n;target-=n
 }
 for(let i=0;i<countDomains;i++){
  const h=hot===i&&!tracking&&zoom<.055?1:0;
  hover[i]=mix(hover[i],h,damping);
  if(abs(hover[i]-h)<.001)hover[i]=h;else motion=true
 }
 const fresh=updateSample(),playing=!!(sample?.video&&state.motion&&!sample.el.paused);
 if(playing&&!fresh&&position===target&&cursor===1&&!motion&&!tracking&&!driver&&abs(mouse.rx-mouse.tx)<.001)return true;
 amp=0;
 renderGallery(time,entry,zoom,anchor,position,velocity,mouse,amp,hover,abs(flight)*sin(PI*cursor));
 return motion||entry!==reveal||cursor!==Number(opening)||(cursor>.78&&position!==target)||driver||tracking||playing||amp>.002||abs(mouse.rx-mouse.tx)+abs(mouse.ry-mouse.ty)>.001||(!media.matches&&cursor===0&&cuts.p>.34)
}
function animate(now){
 scheduled=0;const dt=previous?cl((now-previous)/1000,.0003,.16):.0167;
 previous=now;dirty=false;
 if((tick(dt)||dirty)&&visibleNow)raf();else previous=0
}

function measure(){
 if(!active)return;
 resize();cuts.measure();prevZoom=-1;layout(true);wake()
}
let resizing=0;
function scheduleResize(){if(!resizing)resizing=requestAnimationFrame(()=>{resizing=0;measure()})}
const ro=new ResizeObserver(scheduleResize);
ro.observe(stage);ro.observe(host);
document.querySelector('#motion').addEventListener('click',()=>{if(!state.motion)stopTour();theme();layout(true)});
document.querySelector('#theme').addEventListener('click',()=>{theme();cuts.draw()});
window.addEventListener('resize',scheduleResize,{passive:true});

document.addEventListener('visibilitychange',()=>{
 if(document.hidden){stopTour();cancelAnimationFrame(scheduled);scheduled=0;previous=0;tracking=null}
 else if(near){previous=0;measure()}
});
function fallback(){
 const box=document.createElement('div');box.className='fallback';
 const title=document.createElement('h2');title.textContent=keys.length+' domains · '+count+' tasks';box.append(title);
 titles.forEach((name,i)=>{
  const el=document.createElement('button');el.style.background=inks[i][0];el.style.color=inks[i][1];
  el.textContent=info[i];el.onclick=()=>jumpSearch('domain',keys[i]);box.append(el)
 });
 track.classList.add('unavailable');body.replaceChildren(box)
}
async function boot(){
 if(booting||!version||printed===version)return;
 booting=true;
 try{
  await Promise.all([document.fonts.load('64px '+displayFace),document.fonts.load('italic 64px '+displayFace),document.fonts.load('14px Plex'),document.fonts.load('500 14px Inter'),document.fonts.load('760 112px Inter')]);
  if(!painted){resize();painted=true}
  do{const startedVersion=version;await printAll();printed=startedVersion}while(printed!==version);
  active=true;previous=0;theme();measure();$('#load').classList.add('done');wake()
 }catch(e){console.error(e);fallback();cuts.fail()}finally{booting=false}
}
new IntersectionObserver(([item])=>{
 near=item.isIntersecting;
 if(near){if(!active||printed!==version)boot();else{measure();wake()}}
 else{cancelAnimationFrame(scheduled);scheduled=previous=0;stopTour();clearMouse()}
},{rootMargin:'135% 0px'}).observe(track);
return {layout,leaveFor,rebuild}
}
