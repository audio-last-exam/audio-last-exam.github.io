'use strict';
(()=>{
 const ex=$('#examples14');
const symbol28=(paths,fill=false)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" fill="${fill?'currentColor':'none'}" stroke="${fill?'none':'currentColor'}" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true">${paths}</svg>`;
 const marks28={
   ear:symbol28('<path d="M6.5 12.8a9.65 9.65 0 1 1 18.85 2.86c-1.32 4.09-5.15 4.93-6.48 9.04-.87 2.69-2.77 4.48-5.54 4.48a5.9 5.9 0 0 1-5.77-5.83"/><path d="M10.86 13.01a5.36 5.36 0 0 1 10.69-.35c.16 1.65-.74 3.35-1.88 4.47M10.95 13c2.29-.41 4.78 1 4.64 3.65-.06 1.7-1.27 2.68-2.2 3.39-.81.62-1 1.18-1 2.1"/>'),
   flow:symbol28('<path d="M2 10c4.8 0 5.1-5.4 10.1-5.4 4.55 0 6.18 5.4 10.33 5.4 3.08 0 5.22-2.48 7.57-4.24M2 18.52c4.8 0 5.1-5.4 10.1-5.4 4.55 0 6.18 5.4 10.33 5.4 3.08 0 5.22-2.48 7.57-4.24M2 27c4.8 0 5.1-5.4 10.1-5.4 4.55 0 6.18 5.4 10.33 5.4 3.08 0 5.22-2.48 7.57-4.24"/>'),
   layers:symbol28('<path d="M2.7 10.1 16 3.5l13.3 6.6L16 16.9Z" fill="currentColor" fill-opacity=".08"/><path d="m2.7 16.1 13.3 6.7 13.3-6.7M2.7 22.1 16 28.8l13.3-6.7" stroke-width="2.05"/>'),
   prev:symbol28('<path d="M6 6h3v20H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm4.4 11.25a1.47 1.47 0 0 1 0-2.5l14-8.5A1.45 1.45 0 0 1 26.6 7.5v17a1.45 1.45 0 0 1-2.2 1.25Z"/>',true),
   play:symbol28('<path d="M10 5.74a1.67 1.67 0 0 1 2.54-1.43l16 10.25a1.69 1.69 0 0 1 0 2.88l-16 10.25A1.67 1.67 0 0 1 10 26.26Z"/>',true),
   pause:symbol28('<rect x="7" y="5" width="6" height="22" rx="1.5"/><rect x="19" y="5" width="6" height="22" rx="1.5"/>',true),
   repeat:symbol28('<path stroke-width="2.3" d="M5.4 12.85a11.2 11.2 0 1 1-.04 6.35M5 4.15v9h8.5"/>'),
   sound:symbol28('<path d="M3 12h6l7-6v20l-7-6H3ZM21 11.5c2.9 2.8 2.9 6.2 0 9M24.8 7.7c5.1 5.3 5.1 11.3 0 16.6"/>'),
   mute:symbol28('<path d="M3 12h6l7-6v20l-7-6H3ZM22 12l7 8M29 12l-7 8"/>'),
 };
 const groups28=[
  {name:'Sensitivity',icon:'ear',desc:'Detect faint sounds, brief events and subtle differences.'},
  {name:'Capacity',icon:'flow',desc:'Separate and track sounds that overlap or follow in quick succession.'},
  {name:'Decoding',icon:'layers',desc:'Use sound patterns and domain knowledge to infer what happened.'}
 ];
 const items28=[
  ['cyclist','A cyclist’s breathing',15.4,0],['faint','A dog in a busy market',10,0],
  ['overlap','Inside the orchestra',14.48,1],['dominoes','Falling dominoes',16.2,1],
  ['braille','Reading braille by ear',18.23,2],['dice','The roll of the dice',8.99,2],['stones','Three stones on a Go board',9,2]
 ].map(([id,label,time,group])=>({id,label,time,aspect:id==='overlap'?16/9:1600/736,group}));
 function drawSkills(){
  const g=groups28,items=items28,N=items.length,I=marks28;
  const fmt=t=>Math.floor(t/60)+':'+digits(Math.floor(t%60)),wrap=n=>(n%N+N)%N;
  const still=id=>window.aleStills27?.[id]||'media/ale-'+id+'.png';
  ex.innerHTML=`<div class="skills28" role="group" aria-label="Listening skills">
   ${g.map((c,k)=>`<button type="button" aria-label="${c.name}" aria-describedby="meaning28-${k}" data-skill="${k}" aria-pressed="${k===0}">
    <span class="word28">${I[c.icon]}${c.name}</span>
    <span class="def28" id="meaning28-${k}">${c.desc}</span>
   </button>`).join('')}

  </div>
  <div class="player28" role="region" aria-label="Listening videos" aria-roledescription="carousel">
   <div class="strip28" aria-label="Drag to browse videos" tabindex="0">
    ${items.map(({id,label},n)=>`<button class="slide28" type="button" data-film="${id}" aria-label="Play ${label}" tabindex="-1">
     <img src="${still(id)}" alt="" draggable="false" decoding="sync">
     <video playsinline preload="none" disablepictureinpicture aria-label="${label}" tabindex="-1"></video>
    </button>`).join('')}
   </div>
   <div class="music28">
    <div class="cap28" aria-live="polite" aria-atomic="true"><span class="name28"></span></div>
    <div class="transport28">
     <button type="button" class="prev28" aria-label="Previous video">${I.prev}</button>
     <button type="button" class="toggle28" aria-label="Play video">${I.play}</button>
     <button type="button" class="next28" aria-label="Next video">${I.prev}</button>
    </div>
    <div class="tools28">
     <div class="jumps28" role="group" aria-label="Select a video">${items.map((it,i)=>`<button type="button" aria-label="Select ${it.label}" title="${it.label}" aria-pressed="${!i}"><span></span></button>`).join('')}</div>
     <button type="button" class="mute28" aria-label="Mute video">${I.sound}</button>
    </div>
    <div class="seek28"><time>0:00</time><input type="range" min="0" step="0.01" max="15.4" value="0" aria-label="Video position"><time>0:15</time></div>
   </div>
   <p class="failure28" role="alert" hidden></p>
  </div>`;
  const sel=s=>$(s,ex),all=s=>$$(s,ex),stage=sel('.strip28'),slides=all('.slide28'),videos=all('video'),tabs=all('[data-skill]'),jumps=all('.jumps28 button');
  const playBtn=sel('.toggle28'),muteBtn=sel('.mute28'),seek=sel('.seek28 input'),[elapsed,total]=all('time'),error=sel('.failure28');
  let selected=0,group=-1,rail=0,anim=0,progressFrame=0,muted=false,epoch=0,playing=false,drag=null,noClickUntil=0;
  const isGuide=location.protocol==='about:'&&!window.ALE_INLINE;
  // The horizontal reel expands only the focused film. Side frames are poster crops.
  const dist=(n,p)=>wrap(n-p+N/2)-N/2,lerp=(a,b,t)=>a+(b-a)*t;
  const endcap=document.createElement('div');
  endcap.className='slide28 capCopy28';endcap.setAttribute('aria-hidden','true');
  const endImage=new Image();endImage.alt='';endcap.append(endImage);stage.append(endcap);
  function geometry(n,w,h){
    const main=h*items[wrap(n)].aspect;
   const gutter=Math.min(14,Math.max(5,w*.008));
   const ratios=w<610?[1]:w<1190?[.609,.391]:[.46,.327,.213];
   const space=Math.max(0,(w-main)/2-ratios.length*gutter);
   const res=[[0,main,h,1]];
   let left=main/2;
   for(const [i,weight] of ratios.entries()){
    const width=weight*space;
    res.push([left+gutter+width/2,width,h*[.878,.743,.621][i],[.96,.87,.73][i]]);
    left+=gutter+width;
   }
   while(res.length<5)res.push([w*.5+gutter,0,h*.54,0]);
   return res;
  }
  // The three labels turn on the same axis as the film reel, only at group boundaries.
  function turnLabels(lo,amount){
   const from=items[wrap(lo)].group,next=items[wrap(lo+1)].group;
   const progress=from===next?0:amount;
   const focus=from+progress;
   tabs.forEach((el,k)=>{
    const pos=((k-focus+4.5)%3)-1.5;
    const side=Math.min(1,Math.abs(pos));
    el.style.setProperty('--slot',pos.toFixed(4));
    el.style.setProperty('--off',side.toFixed(4));
    el.style.setProperty('--show',clamp(1-(Math.abs(pos)-1)*2.25).toFixed(4));
    el.style.setProperty('--explain',clamp(1-side*2.32).toFixed(4));
   });
  }
  function layout(p){
   rail=p;
   const w=stage.clientWidth,h=stage.clientHeight;
   if(w<10||h<10)return;
   const lo=Math.floor(p),part=p-lo,a=geometry(lo,w,h),b=geometry(lo+1,w,h);
   turnLabels(lo,part);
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
   if(endcap.dataset.film!==edge.id){endcap.dataset.film=edge.id;endImage.src=still(edge.id)}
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
  function timeline(){
   const v=videos[selected],duration=v.duration||items[selected].time,t=v.currentTime||0;
   const now=fmt(v.ended?Math.round(duration):t),end=fmt(Math.round(duration));
   if(elapsed.textContent!==now)elapsed.textContent=now;
   if(total.textContent!==end)total.textContent=end;
   seek.max=duration;seek.value=t;seek.style.setProperty('--pos',clamp(t/duration)*100+'%');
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
   muteBtn.innerHTML=muted?I.mute:I.sound;
   muteBtn.setAttribute('aria-label',muted?'Unmute video':'Mute video');
   if(!isGuide&&typeof status==='function')status();
  }
  function selectUI(n){
   const clip=items[n];
   if(group!==clip.group){
    group=clip.group;
    tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===group)));
    ex.dataset.playingSkill=group;
    tabs.forEach((el,i)=>{const def=el.querySelector('.def28');def.setAttribute('aria-hidden',String(group!==i))});
   }
   slides.forEach((el,j)=>{
    el.classList.toggle('current28',j===n);el.setAttribute('aria-label','Play '+items[j].label);
    jumps[j].setAttribute('aria-pressed',String(j===n));
   });

   sel('.name28').textContent=clip.label;
   timeline();indicators();
  }
  selectUI(0);layout(0);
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
    v.onpause=v.onended=()=>{if(n===selected){indicators();update()}};
    v.onseeked=()=>{if(n===selected){slides[n].classList.add('started28');timeline()}};
    v.onloadedmetadata=()=>{if(n===selected)timeline()};
    v.onerror=()=>{if(v.getAttribute('src'))unavailable(n)};
    slides[n].onclick=e=>{if(e.detail>0&&performance.now()<noClickUntil)return;if(selected===n)toggle();else choose(n,true)};
    jumps[n].onclick=()=>choose(n,playing);
  });
  tabs.forEach((b,j)=>b.onclick=()=>{if(j!==group){const idx=items.findIndex(it=>it.group===j);choose(idx,playing)}});
  sel('.prev28').onclick=()=>move(-1);sel('.next28').onclick=()=>move(1);playBtn.onclick=toggle;
  function mute(value){muted=value;videos.forEach(v=>{v.muted=value});indicators()}
  muteBtn.onclick=()=>mute(!muted);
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
   if(e.intersectionRatio<.12&&seen){seen=false;if(playing)pauseReel()}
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
   state.toggleReel?.();
 };
})();
