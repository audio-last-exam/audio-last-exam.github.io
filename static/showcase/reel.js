'use strict';
(()=>{
 const ex=$('#examples14');
const symbol28=(paths,fill=false)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" fill="${fill?'currentColor':'none'}" stroke="${fill?'none':'currentColor'}" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true">${paths}</svg>`;
 const marks28={
   prev:symbol28('<path d="M6 6h3v20H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm4.4 11.25a1.47 1.47 0 0 1 0-2.5l14-8.5A1.45 1.45 0 0 1 26.6 7.5v17a1.45 1.45 0 0 1-2.2 1.25Z"/>',true),
   play:symbol28('<path d="M10 5.74a1.67 1.67 0 0 1 2.54-1.43l16 10.25a1.69 1.69 0 0 1 0 2.88l-16 10.25A1.67 1.67 0 0 1 10 26.26Z"/>',true),
   pause:symbol28('<rect x="7" y="5" width="6" height="22" rx="1.5"/><rect x="19" y="5" width="6" height="22" rx="1.5"/>',true),
   repeat:symbol28('<path stroke-width="2.3" d="M5.4 12.85a11.2 11.2 0 1 1-.04 6.35M5 4.15v9h8.5"/>'),
   full:symbol28('<path stroke-width="2.4" d="M4 12V5h7M21 5h7v7M28 20v7h-7M11 27H4v-7"/>'),
 };
 const WAVES={"dominoes":[8,8,8,8,8,66,85,82,66,62,61,59,60,60,42,90,100,93,69,57,53,40,40,90,86,81,24,36,86,93,91,73,72,74,77,64,48,28,25,22,57,57,51,57,48,23,39,56,67,67,47,11,74,76,82,75,57,41,72,53,33,64,62,27,9,16,19,21,12,11,12,11,11,10,11,11,13,11,13,18,16,28,37,36,43,44,61,52,51,60,88,66,75,58,54,38,35,26,29,41,15,13,11,11,11,11,11,11,10,11,12,10,12,13,12,11,10,11,12,12,13,10,8,8,8,8,8,8,8,38,60,39,8,8,73,40,21,8,8,65,50,8,29,74,32,8,8,8,8,71,26,62,14,8,72,78,27,8,8,69,63,12,8,70,54,29,8,8,77,45,8,48,84,35,14,8,8,8,70,51,19,8,8,85,75,48,8,8,8,8,8,8,71,53,66,47,8,8,8,8,8,8,8,8,36,89,68,72,45,27,9,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8],"overlap":[9,8,28,83,92,74,66,44,50,78,100,95,85,8,75,79,36,81,75,62,44,90,99,100,86,67,52,44,82,85,38,54,36,74,77,70,57,40,54,83,82,76,52,31,18,8,8,8,45,80,82,60,65,72,71,53,68,71,52,51,91,73,60,66,85,83,71,70,71,65,57,71,54,41,55,69,41,32,62,61,46,28,69,66,42,29,69,62,34,59,82,80,49,60,73,79,83,80,76,74,64,71,58,52,74,78,58,36,62,64,67,67,65,67,66,56,63,45,33,58,55,75,80,53,40,52,85,89,81,69,69,59,59,77,78,68,67,76,67,70,83,80,62,50,68,60,54,88,94,91,74,68,59,52,57,71,67,66,69,76,77,74,66,61,55,42,56,51,22,78,75,29,67,72,64,36,71,71,31,31,80,78,63,71,64,55,27,66,73,65,36,78,77,28,51,57,57,34,56,56,29,62,76,64,26,62,54,30,19,78,84,81,76,80,87,73,77,87,76,60,66,76,62,58,87,90,91,81,78,76,62,73,79,71,70,86,90,76,67,77,93,94,94,84,78,80,75,58,58,56,48,49,46,43,43,40,37,33,31,26,23,19,13,8,8],"faint":[20,25,26,41,89,97,77,74,72,57,61,58,43,88,89,87,79,40,37,32,35,38,34,34,33,32,71,100,100,85,65,39,40,53,55,88,92,97,84,72,67,57,34,34,38,41,50,51,51,53,58,55,60,58,57,64,71,68,62,52,67,59,67,53,40,25,23,34,58,55,36,54,40,60,36,57,34,34,60,77,65,37,37,36,42,47,59,29,76,73,32,66,58,56,39,50,99,61,94,48,39,43,50,36,33,47,34,37,38,40,44,38,40,32,43,60,35,32,35,29,41,45,47,60,56,59,58,62,56,65,58,54,50,66,61,55,58,54,63,55,56,51,60,61,64,62,74,77,67,71,61,64,58,63,55,57,64,66,59,66,71,69,51,53,44,41,26,47,70,59,34,40,31,34,31,92,73,57,36,39,39,33,26,52,62,45,36,33,35,52,72,84,78,38,33,47,37,30,65,76,56,37,28,37,33,29,28,60,50,36,31,37,35,28,40,83,64,32,34,46,37,33,35,79,88,54,65,43,33,33,54,95,72,38,26,30,20,30,29,28,35,43,53,60,67,57,55,56,62,60,61,56,57,57,65,59,52,56,56,54,54,43,32,24,11],"cyclist":[55,60,46,29,40,79,76,74,85,99,84,74,41,51,83,98,96,66,52,47,44,38,31,31,34,61,65,53,53,95,100,84,37,75,79,47,38,50,45,98,99,73,31,64,90,87,63,41,38,36,55,56,68,66,55,55,68,66,94,64,60,62,61,64,66,68,63,59,53,47,29,35,49,50,74,88,68,61,38,34,22,16,27,35,42,21,19,15,11,18,28,50,58,78,85,75,56,49,34,23,30,41,44,30,24,24,12,13,21,35,59,79,76,95,85,58,49,23,24,36,33,25,26,28,25,23,32,49,48,69,80,84,57,48,32,22,23,26,21,31,27,19,9,8,8,14,19,22,36,48,70,77,74,53,32,45,29,14,37,35,45,27,18,12,8,13,17,44,57,82,68,54,28,28,24,24,26,28,27,22,17,15,9,11,21,32,85,78,67,48,37,28,13,19,33,38,36,20,11,8,9,13,23,47,69,79,73,42,41,26,23,18,17,20,32,13,14,11,13,25,45,70,89,65,59,39,31,20,13,21,28,21,15,27,14,23,55,80,64,40,32,26,15,14,18,17,8,38,52,83,80,59,61,61,67,68,76,74,67,61,56,72,63,65,75],"dice":[8,9,8,14,18,70,74,64,56,59,55,45,36,18,17,19,20,19,51,63,74,75,79,83,66,56,46,46,38,30,25,16,8,8,8,8,8,48,78,83,31,21,78,62,45,74,100,92,66,49,49,30,59,83,85,82,55,55,62,56,63,79,74,60,43,38,23,13,12,9,8,8,8,9,8,8,8,8,8,8,8,8,8,39,34,64,41,31,15,99,76,52,32,25,26,46,74,30,92,85,57,39,32,27,47,40,57,27,18,25,94,62,42,39,21,21,49,57,44,29,63,77,80,62,33,39,33,44,56,46,36,42,82,95,62,34,33,35,39,50,30,24,66,92,75,32,25,23,38,40,34,34,22,78,93,71,51,43,29,22,38,18,28,19,12,12,18,10,21,20,8,8,8,8,8,8,8,8,8,8,8,8,11,8,8,8,18,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,10,8,10,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,56,32,19,15,15,11,11,11,8,9,8,8,8,8,8,8,8,8,8,8,8,8],"braille":[8,8,8,8,8,93,95,58,71,59,70,67,67,34,75,79,91,100,83,31,91,79,34,90,88,78,72,79,79,57,10,8,8,8,8,8,8,8,8,8,81,85,12,8,78,66,11,8,78,40,8,68,100,24,77,52,76,38,11,8,62,75,18,75,32,68,34,47,34,44,15,8,8,58,22,74,77,15,8,8,86,69,11,8,8,8,8,8,8,8,23,77,31,12,8,8,8,8,34,77,28,12,8,8,8,8,62,68,38,13,9,8,8,8,22,94,44,35,23,13,10,8,71,34,23,16,18,14,83,34,22,17,12,8,8,8,8,8,8,8,8,8,81,77,33,30,31,16,12,9,13,12,8,82,63,30,22,14,13,27,18,73,37,32,27,14,12,8,8,13,51,25,18,16,10,9,42,32,17,14,9,8,8,8,8,8,8,8,8,8,8,14,50,62,28,23,26,15,11,14,13,59,80,34,29,17,30,14,8,8,8,8,8,8,8,8,8,8,8,8,8,59,78,37,35,23,16,10,9,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8],"stones":[8,14,8,8,9,27,43,79,82,83,61,55,71,73,65,38,46,63,80,92,76,70,56,49,35,12,8,9,10,8,8,8,8,8,8,11,9,8,8,8,8,34,64,69,38,76,74,24,11,26,45,53,65,64,54,50,50,43,32,72,96,91,70,60,53,53,53,21,20,54,78,87,77,70,64,49,26,25,24,26,17,13,8,9,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,69,83,100,41,30,21,16,11,9,8,8,8,8,8,8,8,47,27,19,85,52,31,22,16,14,9,8,8,8,8,8,8,8,8,8,8,8,81,77,40,29,21,15,12,9,8,8,8,8,8,8,8,8,57,39,70,29,24,15,12,9,8,8,8,8,8,8,8,8,8,10,70,100,49,36,25,19,13,10,8,8,8,8,8,8,8,8,48,21,18,86,41,30,22,15,11,8,8,8,8,8,8,8,8,8,8,8,69,81,54,39,29,19,14,10,8,8,8,8,8,8,8,8,57,51,70,50,27,17,13,10,9,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8]};
 const films=[
 {id:'dominoes',name:'Falling dominoes',short:'Dominoes',time:16.2,focus:49},
 {id:'overlap',name:'Inside the orchestra',short:'Orchestra',time:14.48,focus:43},
 {id:'faint',name:'A dog in a busy market',short:'Market',time:10,focus:24},
 {id:'cyclist',name:'A cyclist’s breathing',short:'Cyclist',time:15.4,focus:54},
 {id:'dice',name:'The roll of the dice',short:'Dice',time:8.99,focus:40},
 {id:'braille',name:'Writing in Braille',short:'Braille',time:18.23,focus:70},
 {id:'stones',name:'Stones on a Go board',short:'Go',time:9,focus:46}
];
const chapters=['Hear the <em>Unheard</em>','Decode the <em>Unspoken</em>'];
const copy=['How much more can AI hear than we can?','How much more can AI understand from the very same sounds?'];

 function chapterTitle(h,k){
 const line=k===0?'M3 13 Q75 -1 155 6 T295 7':'M3 11 C80 15 134 14 198 10 Q260 6 296 10';
 const ink='<svg class="flourish" aria-hidden="true" viewBox="0 0 300 18" preserveAspectRatio="none"><path pathLength="1" d="'+line+'"/></svg>';
 return h.replace('</em>',ink+'</em>');
}
 const items28=films.map(({id,name,time,focus},i)=>({id,label:name,time,focus,aspect:id==='overlap'?16/9:50/23,group:i<3?0:1}));
 function drawSkills(){
  const items=items28,N=items.length,I=marks28;
  const fmt=t=>Math.floor(t/60)+':'+digits(Math.floor(t%60)),wrap=n=>(n%N+N)%N;
  const still=(id,cover=false)=>(typeof reelStills28==='object'&&reelStills28[id+(cover?'-cover':'')])||'media/ale-'+id+'.png';

  ex.innerHTML=`<div class="chapters" role="group" aria-label="Listening chapters">
   ${chapters.map((h,k)=>`<button type="button" class="reelChapter" data-part="${k}" data-skill="${k}" aria-pressed="${k===0}">
    <span role="heading" aria-level="2" class="headline28">${chapterTitle(h,k)}</span>
    <span class="def28">${copy[k]}</span>
   </button>`).join('')}
  </div>
  <div class="player28" role="region" aria-label="Listening videos" aria-roledescription="carousel">
   <div class="strip28" aria-label="Drag to browse videos" tabindex="0">
    ${items.map(({id,label,focus},n)=>`<button class="slide28" type="button" data-film="${id}" style="--focus:${focus}%" aria-label="Select ${label}" tabindex="-1">
     <img src="${still(id,n===0)}" alt="" draggable="false" decoding="sync">
     <video playsinline preload="none" disablepictureinpicture aria-label="${label}" tabindex="-1"></video>
    </button>`).join('')}
   </div>
   <div class="music28">
    <div class="ctrl28">
     <div class="cap28" aria-live="polite" aria-atomic="true"><span class="index28"></span><span class="name28"></span></div>
     <div class="transport28">
      <button type="button" class="prev28" aria-label="Previous video">${I.prev}</button>
      <button type="button" class="toggle28" aria-label="Play video">${I.play}</button>
      <button type="button" class="next28" aria-label="Next video">${I.prev}</button>
     </div>
     <div class="tools28">
      <div class="jumps28" role="group" aria-label="Select a video">${items.map((it,i)=>`<button type="button" data-part="${it.group}" aria-label="Select ${it.label}" title="${it.label}" aria-pressed="${!i}"></button>`).join('')}</div>
      <button type="button" class="full28" aria-label="Full screen" title="Full screen">${I.full}</button>
     </div>
    </div>
    <div class="seek28"><time>0:00</time><div class="wave28"><canvas aria-hidden="true"></canvas><input type="range" min="0" step="0.01" max="16.2" value="0" aria-label="Video position"></div><time>0:16</time></div>
   </div>
   <p class="failure28" role="alert" hidden></p>
  </div>`;
  const sel=s=>$(s,ex),all=s=>$$(s,ex),stage=sel('.strip28'),slides=all('.slide28'),videos=all('video'),tabs=all('[data-skill]'),jumps=all('.jumps28 button');
  const playBtn=sel('.toggle28'),wave=sel('.wave28'),cv=sel('.wave28 canvas'),ctx=cv.getContext('2d'),seek=sel('.seek28 input'),[elapsed,total]=all('time'),error=sel('.failure28');
  let selected=0,group=-1,rail=0,anim=0,progressFrame=0,muted=true,epoch=0,playing=false,drag=null,noClickUntil=0;
  const isGuide=location.protocol==='about:'&&!window.ALE_INLINE;
  // The horizontal reel expands only the focused film. Side frames are poster crops.
  const dist=(n,p)=>wrap(n-p+N/2)-N/2,lerp=(a,b,t)=>a+(b-a)*t;
  const endcap=document.createElement('div');
  endcap.className='slide28 capCopy28';endcap.setAttribute('aria-hidden','true');
  const endImage=new Image();endImage.alt='';endcap.append(endImage);stage.append(endcap);
  function geometry(n,w,h){
    const main=h*items[wrap(n)].aspect;
   const gutter=clamp(w*.009,5,17);
   const ratios=w<741?[1]:w<1140?[.64,.36]:[.48,.315,.205];
   const space=Math.max(0,(w-main)/2-ratios.length*gutter);
   const res=[[0,main,h,1]];
   let left=main/2;
   for(const [i,weight] of ratios.entries()){
    const width=weight*space;
    res.push([left+gutter+width/2,width,h*[.87,.729,.6][i],[1,.85,.65][i]]);
    left+=gutter+width;
   }
   while(res.length<5)res.push([w*.5+gutter,0,h*.54,0]);
   return res;
  }
  function layout(p){
   rail=p;
   const w=stage.clientWidth,h=stage.clientHeight;
   if(w<10||h<10)return;
   const lo=Math.floor(p),part=p-lo,a=geometry(lo,w,h),b=geometry(lo+1,w,h);
   function paint(el,d){
    const A=a[Math.abs(d)],B=b[Math.abs(d-1)];
    const x=lerp(A[0]*Math.sign(d),B[0]*Math.sign(d-1),part);
    const width=lerp(A[1],B[1],part),height=lerp(A[2],B[2],part);
    el.style.width=width.toFixed(3)+'px';el.style.height=height.toFixed(3)+'px';
    el.style.transform=`translate3d(${(w*.5+x-width*.5).toFixed(3)}px,${((h-height)/2).toFixed(3)}px,0)`;
    el.style.opacity=lerp(A[3],B[3],part).toFixed(3);
    el.style.visibility=width>1?'visible':'hidden';
    el.classList.toggle('main28',Math.abs(d-part)<.0001);
    el.style.setProperty('--side',Math.min(1,Math.abs(d-part)).toFixed(3));
   }
   slides.forEach((el,n)=>paint(el,dist(n,lo)));
   const edge=items[wrap(lo-3)];
   if(endcap.dataset.film!==edge.id){endcap.dataset.film=edge.id;endImage.src=still(edge.id);endcap.style.setProperty('--focus',edge.focus+'%')}
   paint(endcap,4);
  }
  function glide(target){
    cancelAnimationFrame(anim);
    const begin=rail,delta=target-begin;
    const resume=()=>{const v=videos[selected];if(v.playbackRate===0)v.playbackRate=1};
    if(!state.motion||Math.abs(delta)<.002){layout(target);resume();return}
    const start=performance.now(),len=345+Math.min(3,Math.abs(delta))*116;
    function tick(t){
      const s=clamp((t-start)/len),v=s<.36?s*s/.36:1-(1-s)*(1-s)/.64;
      layout(begin+delta*v);
      if(s<1)anim=requestAnimationFrame(tick);else{layout(target);resume()}
    }
    anim=requestAnimationFrame(tick);
  }
 function paintBar(percent){
  const arr=WAVES[items[selected].id],w=cv.width,h=cv.height,px=Math.max(1,window.devicePixelRatio||1),count=Math.max(24,Math.min(arr.length,Math.floor(w/(px*4))));
  let ink=getComputedStyle(ex),lo=ink.getPropertyValue('--pale').trim(),hi=ink.getPropertyValue('--accent').trim();
  ctx.clearRect(0,0,w,h);
  for(let i=0;i<count;i++){
   const s=Math.floor((i+.5)*arr.length/count),k=Math.max(2,arr[s]*h/102);
   ctx.fillStyle=i<count*percent?hi:lo;ctx.fillRect(Math.round((i+.5)*w/count-px),Math.round((h-k)/2),Math.max(1,Math.round(2*px)),Math.round(k));
  }
 }
  function timeline(){
   const v=videos[selected],duration=v.duration||items[selected].time,t=v.currentTime||0;
   const now=fmt(v.ended?Math.round(duration):t),end=fmt(Math.round(duration));
   if(elapsed.textContent!==now)elapsed.textContent=now;
   if(total.textContent!==end)total.textContent=end;
   seek.max=duration;seek.value=t;wave.style.setProperty('--pos',clamp(t/duration)*100+'%');paintBar(t/duration);
   seek.setAttribute('aria-valuetext',now+' of '+end);
  }
  function update(){
   cancelAnimationFrame(progressFrame);timeline();
   if(!videos[selected].paused&&!videos[selected].ended)progressFrame=requestAnimationFrame(update);
  }
  function indicators(){
   const v=videos[selected],name=items[selected].label;
   playing=!v.paused&&!v.ended;
   const what=playing?'Pause':v.ended?'Replay':'Play';
   playBtn.innerHTML=playing?I.pause:v.ended?I.repeat:I.play;
   playBtn.setAttribute('aria-label',what+' video');playBtn.title=what+' '+name;
   slides[selected].setAttribute('aria-label',what+' '+name);
   if(!isGuide&&typeof status==='function')status();
  }
  function selectUI(n){
   const clip=items[n],switched=group!==-1&&group!==clip.group;
   if(group!==clip.group){
    group=clip.group;
    tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===group)));
    ex.dataset.part=group;
    tabs.forEach((el,i)=>{const def=el.querySelector('.def28');def.setAttribute('aria-hidden',String(group!==i))});
   }
   slides.forEach((el,j)=>{
    el.classList.toggle('current28',j===n);el.setAttribute('aria-label',(j===n?'Play ':'Select ')+items[j].label);
    el.classList.toggle('switched',switched&&j===n);
    const img=el.querySelector('img'),src=still(items[j].id,j===n);
    if(img.getAttribute('src')!==src)img.src=src;
    jumps[j].setAttribute('aria-pressed',String(j===n));
   });

   sel('.index28').textContent=digits(n+1);
   sel('.name28').textContent=clip.label;
   timeline();indicators();
  }
  selectUI(0);layout(0);
  new ResizeObserver(()=>{
   const px=window.devicePixelRatio||1;cv.width=Math.round(cv.clientWidth*px);cv.height=Math.round(cv.clientHeight*px);timeline();
  }).observe(wave);
  new MutationObserver(timeline).observe(document.documentElement,{attributes:true,attributeFilter:['data-dark']});
  new ResizeObserver(()=>layout(rail)).observe(stage);
  if(isGuide)return;
  const inlineUrls=new Map();
  function srcFor(id){
    if(!window.ALE_INLINE)return 'media/ale-'+id+'.mp4';
    if(inlineUrls.has(id))return inlineUrls.get(id);
    const binary=document.getElementById('filmData27-'+id).textContent,parts=[];
    for(let i=0;i<binary.length;i+=524288){
     const chunk=binary.slice(i,i+524288);
     if(Uint8Array.fromBase64)parts.push(Uint8Array.fromBase64(chunk));
     else{const raw=atob(chunk),data=new Uint8Array(raw.length);for(let k=0;k<raw.length;k++)data[k]=raw.charCodeAt(k);parts.push(data)}
    }
    const src=URL.createObjectURL(new Blob(parts,{type:'video/mp4'}));inlineUrls.set(id,src);return src;
  }
  function prepare(n){
   const v=videos[n];
   if(!v.hasAttribute('src')||v.error){
     v.src=srcFor(items[n].id);
     v.preload='metadata';
   }
   v.muted=muted;return v;
  }
  function unavailable(n){
    if(n!==selected)return;
    error.textContent='Couldn’t play this video. ';const a=document.createElement('a');a.href=srcFor(items[n].id);a.download=items[n].id+'.mp4';a.textContent='Open the original MP4';error.append(a);error.hidden=false;
  }
  function pauseReel(){
    ++epoch;videos.forEach(v=>{if(!v.paused)v.pause();if(v.playbackRate===0)v.playbackRate=1});indicators();update();
  }
  function playCurrent(){
    const serial=++epoch,n=selected,v=prepare(n);
    error.hidden=true;
    if(!audio.paused)audio.pause();
    state.stopSignal?.();
   if(v.ended)v.currentTime=0;
   // A request during a slide begins on frame zero once the full canvas is in view.
   try{v.playbackRate=state.motion&&Math.abs(dist(n,rail))>.002?0:1}catch{v.playbackRate=1}
    v.play().then(()=>{if(selected!==n)v.pause()}).catch(e=>{
     if(epoch!==serial||e.name==='AbortError')return;
     if(v.error)unavailable(n);
     indicators();
    });
    indicators();update();
  }
  function toggle(){if(videos[selected].paused)playCurrent();else pauseReel()}
  function choose(idx,play=playing){
    const n=wrap(idx),old=selected;
    const target=rail+dist(n,rail);
    if(old!==n){
      ++epoch;videos[old].pause();videos[old].playbackRate=1;
      slides[old].classList.remove('started28');
      if(videos[old].readyState>0)videos[old].currentTime=0;
      selected=n;error.hidden=true;selectUI(n);
    }
    glide(target);
    if(play)playCurrent();else if(!videos[n].paused)pauseReel();
  }
  function move(step){choose(selected+step,playing)}
  videos.forEach((v,n)=>{
    v.onplaying=()=>{if(n!==selected){v.pause();return}slides[n].classList.add('started28');indicators();update()};
    v.onended=()=>{if(n===selected&&visible()&&!document.fullscreenElement&&!document.hidden)choose(n+1,true);else if(n===selected){indicators();update()}};
    v.onpause=()=>{if(n===selected){indicators();update()}};
    v.onseeked=()=>{if(n===selected){slides[n].classList.add('started28');timeline()}};
    v.onloadedmetadata=()=>{if(n===selected)timeline()};
    v.onerror=()=>{if(v.getAttribute('src'))unavailable(n)};
    slides[n].onclick=e=>{if(e.target===v||(e.detail>0&&performance.now()<noClickUntil))return;if(selected===n)toggle();else choose(n,playing)};
    jumps[n].onclick=()=>choose(n,playing);
  });
  tabs.forEach((b,j)=>b.onclick=()=>{if(j!==group){const idx=items.findIndex(it=>it.group===j);choose(idx,playing)}});
  sel('.prev28').onclick=()=>move(-1);sel('.next28').onclick=()=>move(1);playBtn.onclick=toggle;
  function mute(value){muted=value;videos.forEach(v=>{v.muted=value});indicators()}
  const full=sel('.full28');
  full.hidden=!videos[0].requestFullscreen&&!videos[0].webkitEnterFullscreen;
  full.onclick=async()=>{
   const v=prepare(selected);
   try{
    if(v.requestFullscreen){await v.requestFullscreen();v.controls=true}
    else v.webkitEnterFullscreen();
    slides[selected].classList.add('started28');
   }catch{error.textContent='Full screen is unavailable in this browser.';error.hidden=false}
  };
  document.addEventListener('fullscreenchange',()=>{videos.forEach(v=>{v.controls=document.fullscreenElement===v})});
  seek.oninput=()=>{
   const v=prepare(selected),s=Number(seek.value);
   if(v.readyState>=1){v.currentTime=s;timeline()}
   else{v.addEventListener('loadedmetadata',()=>{if(v===videos[selected]){v.currentTime=s;timeline()}},{once:true});v.load()}
  };
  ex.addEventListener('keydown',e=>{
    if(e.target===seek||e.altKey||e.metaKey||e.ctrlKey)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
    if(e.target===stage&&[' ','Enter'].includes(e.key)){e.preventDefault();toggle()}
  });
  // Keep vertical page scrolling available. A sideways gesture scrubs the horizontal strip.
  stage.addEventListener('pointerdown',e=>{
    if(e.button!==0||!e.isPrimary)return;
    drag={x:e.clientX,y:e.clientY,p:rail,id:e.pointerId,start:performance.now(),moving:false,wasPlaying:playing};
  });
  stage.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const x=e.clientX-drag.x,y=e.clientY-drag.y;
    if(!drag.moving){
     if(Math.max(Math.abs(x),Math.abs(y))<7)return;
     if(Math.abs(x)<Math.abs(y)){drag=null;return}
     drag.moving=true;stage.setPointerCapture(e.pointerId);stage.classList.add('dragging28');cancelAnimationFrame(anim);
    }
    const to=drag.p-clamp(x/(stage.clientWidth*.43),-2.8,2.8);
    layout(to);
  });
  function release(e){
    if(!drag||drag.id!==e.pointerId)return;
    const d=drag;drag=null;
    if(!d.moving)return;
    noClickUntil=performance.now()+280;stage.classList.remove('dragging28');
    const delta=rail-d.p,fast=performance.now()-d.start<340;
    const steps=Math.abs(delta)>(fast ? .075 : .19)?Math.sign(delta)*Math.max(1,Math.round(Math.abs(delta))):0;
    choose(Math.round(d.p)+steps,d.wasPlaying);
  }
  stage.addEventListener('pointerup',release);stage.addEventListener('pointercancel',release);
  stage.addEventListener('lostpointercapture',release);
  let wheelTime=-1e4,acc=0,done=false;
  stage.addEventListener('wheel',e=>{
    if(e.ctrlKey||e.metaKey||drag)return;
    const horizontal=Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey;
    const amount=(horizontal&&e.deltaX?e.deltaX:e.deltaY)*(e.deltaMode===1?18:1);
    if(!amount)return;
    const sign=Math.sign(amount),now=performance.now(),delta=now-wheelTime,rect=stage.getBoundingClientRect();
    if(!horizontal&&(rect.top<40||rect.bottom>innerHeight-48||(selected===0&&sign<0)||(selected===N-1&&sign>0)))return;
    if(!horizontal&&e.deltaMode===0&&Math.abs(amount)<64)return;
    e.preventDefault();wheelTime=now;
    if(delta>170||Math.sign(acc)!==sign){acc=0;done=false}
    if(done)return;
    acc+=amount;
    if(Math.abs(acc)>28){done=true;move(sign)}
  },{passive:false});
  const visible=()=>{const r=stage.getBoundingClientRect();return r.bottom>r.height*.42+60&&r.top<innerHeight-r.height*.42};
  state.stopFilm=pauseReel;
  state.filmAudible=()=>playing&&!muted;
  state.filmSound=()=>{if(!playing&&!visible())return false;if(playing)mute(!muted);else{mute(false);playCurrent()}return true};
  state.reelVisible=visible;state.toggleReel=toggle;
  let seen=visible();
  new IntersectionObserver(([e])=>{
   if(e.intersectionRatio>.4)seen=true;
   if(e.intersectionRatio<.12&&seen&&!document.fullscreenElement){seen=false;if(playing)pauseReel()}
  },{threshold:[0,.12,.4]}).observe(stage);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseReel()});
  addEventListener('pagehide',e=>{pauseReel();if(!e.persisted)inlineUrls.forEach(url=>URL.revokeObjectURL(url))});
 }

 drawSkills();
 state.startShowcase=()=>{
   if(!state.reelVisible?.()){
     if(typeof planJump==='function')planJump('findings');
     $('#findings').scrollIntoView({behavior:'instant',block:'start'});
   }
   state.filmSound?.();
 };
})();
