'use strict';
const aleRoot = document.documentElement.dataset.root || './';
const $=(s,root=document)=>root.querySelector(s),$$=(s,root=document)=>Array.from(root.querySelectorAll(s)),clamp=(v,m=0,M=1)=>Math.max(m,Math.min(M,v)),mix=(a,b,v)=>a+(b-a)*v,fade=(v)=>clamp(v)**2*(3-2*clamp(v)),digits=i=>String(i).padStart(2,'0'),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const paths={
 moon:'M20.6 14.2A9 9 0 0 1 9.8 3.4a9 9 0 1 0 10.8 10.8Z',sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z',
 menu:'M3 8h18M3 16h18',tiles:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 chart:'M4 10h4v10H4zM10 4h4v16h-4zM16 13h4v7h-4z',paper:'M5 3h9l5 5v13H5zM14 3v6h5M9 13h6M9 17h5',
 replay:'M3 5v6h6M3.4 10.3a8.8 8.8 0 1 1 1 6.4',close:'M5 5l14 14M5 19 19 5',pause:'M7 4h3v16H7zM14 4h3v16h-3z',play:'M6 3l15 9-15 9Z',
 left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',copy:'M8 8h12v13H8zM4 16H3V3h12v1',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6',volume:'M3 9h4l5-4v14l-5-4H3ZM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m-6 0 6-6',waves:'M2 10v4m4-7v10m4-14v18m4-15v12m4-10v8m4-6v4',
 git:'M12 .6A11.6 11.6 0 0 0 8.32 23.2c.58.1.79-.25.79-.56v-2.2c-3.24.71-3.92-1.38-3.92-1.38-.53-1.35-1.29-1.7-1.29-1.7-1.06-.72.08-.7.08-.7 1.16.08 1.78 1.19 1.78 1.19 1.04 1.76 2.71 1.25 3.38.96.1-.74.4-1.26.74-1.55-2.58-.29-5.3-1.29-5.3-5.74 0-1.27.45-2.31 1.19-3.12-.12-.29-.52-1.47.12-3.08 0 0 .98-.31 3.2 1.2a11.15 11.15 0 0 1 5.82 0c2.21-1.51 3.18-1.2 3.18-1.2.64 1.61.24 2.79.12 3.08a4.5 4.5 0 0 1 1.2 3.12c0 4.46-2.73 5.44-5.32 5.73.42.36.79 1.07.79 2.16v3.23c0 .32.21.67.8.56A11.6 11.6 0 0 0 12 .6Z'
};
const ico=(name,w=20)=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="'+w+'" height="'+w+'" fill="'+(['play','pause','git'].includes(name)?'currentColor" stroke="none':'none" stroke="currentColor')+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="'+paths[name]+'"/></svg>';
$$('[data-icon]').forEach(el=>el.innerHTML=ico(el.dataset.icon));
function waveBars(el,a){el.innerHTML=a.map((n,i)=>'<i style="--h:'+n+'px;--delay:-'+((i*7)%11)/9+'s"></i>').join('')}
waveBars($('.waveIcon'),[5,12,19,10,15,6]);$$('.sig').forEach(el=>waveBars(el,[2,4,6,3,10,16,6,12,22,30,17,34,21,9,16,23,13,5,9,6,3,2]));
const defaultTask=db.findIndex(t=>t.id==='med-rppg-seated-001');
const state={preview:defaultTask,dark:false,motion:!matchMedia('(prefers-reduced-motion:reduce)').matches,rev:0,cap:0,capGoal:0,task:defaultTask,art:0};
let timer;function note(s){const o=$('#notice');o.textContent=s;o.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>o.classList.remove('show'),3200)}
$('#theme').onclick=()=>{const dark=state.dark=!state.dark;document.documentElement.toggleAttribute('data-dark',dark);$('#theme').setAttribute('aria-pressed',dark);$('#theme').innerHTML=ico(dark?'sun':'moon');state.art++};
function motion(m){state.motion=m;document.documentElement.classList.toggle('paused',!m);$('#motion').innerHTML=ico(m?'pause':'play');$('#motion').title=m?'Pause motion':'Resume motion';$('#motion').setAttribute('aria-label',$('#motion').title);state.art++}
motion(state.motion);$('#motion').onclick=()=>motion(!state.motion);
function menu(show){$('#nav').classList.toggle('open',show);$('#menu').setAttribute('aria-expanded',show);$('#menu').setAttribute('aria-label',show?'Close menu':'Open menu');$('#menu').innerHTML=ico(show?'close':'menu')}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));document.addEventListener('click',e=>{if(!e.composedPath().includes($('#menu'))&&$('#nav').classList.contains('open'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('#menu').focus()}});
const playCopies25={"36":aleRoot+"media/ale-listen-36.wav","37":aleRoot+"media/ale-listen-37.wav","76":aleRoot+"media/ale-listen-76.wav"};
const path25=i=>db[i].n>=108?file13(db[i].files[0]):playCopies25[db[i].n]||((db[i].extra?aleRoot+'v6-':aleRoot+'media/')+db[i].n+'.wav');
const primaryAudio=new Audio();let audio=primaryAudio,channels;audio.preload='none';audio.volume=.85;let ac,ana,L,R,buf,tl,tr,sourceID=-1,desk=null;
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!audio.paused)audio.pause()});
const signal={lo:0,mid:0,hi:0,amp:0,pan:0,beat:0,pos:0,bins:new Float32Array(64)};
function connect(){
if(location.protocol==='file:'||location.protocol==='about:'||window.ALE_INLINE||!window.AudioContext)return;
if(!ac){ac=new AudioContext();let src=ac.createMediaElementSource(primaryAudio);ana=ac.createAnalyser();ana.fftSize=2048;ana.smoothingTimeConstant=.65;ana.maxDecibels=-16;buf=new Uint8Array(1024);src.connect(ana);ana.connect(ac.destination);channels=ac.createChannelSplitter(2);src.connect(channels);L=ac.createAnalyser();R=ac.createAnalyser();L.fftSize=R.fftSize=1024;tl=new Float32Array(1024);tr=new Float32Array(1024);channels.connect(L,0);channels.connect(R,1)}
if(ac.state==='suspended')ac.resume();
}
function analyse(){
const s=signal,live=ac&&!audio.paused;
let lo=0,mid=0,hi=0,amp=0,pan=0;
if(live){ana.getByteFrequencyData(buf);L.getFloatTimeDomainData(tl);R.getFloatTimeDomainData(tr);let a=0,b=0;for(let i=0;i<1024;i++){a+=tl[i]*tl[i];b+=tr[i]*tr[i]}
amp=Math.min(1,Math.pow((a+b)/2048,.32)*2.5);pan=(b-a)/(b+a+.0001);
for(let i=0;i<64;i++){let j=Math.floor(Math.pow(850,i/64)),k=Math.ceil(Math.pow(850,(i+1)/64)),v=0;for(let l=j;l<k;l++)v+=buf[l]/255;v/=k-j;s.bins[i]=mix(s.bins[i],v,.38);if(i<21)lo+=v/21;else if(i<45)mid+=v/24;else hi+=v/19}
s.pos=audio.currentTime/(audio.duration||1)}
s.beat=Math.max(.87*s.beat,clamp((amp-s.amp)*3.4));
for(const [k,v] of Object.entries({lo,mid,hi,amp,pan}))s[k]=mix(s[k],v,v>s[k]?.29:.12);
}
// File-bound clips stay in Web Audio. They never need a network or blob URL.
class LocalPlayback {
 constructor(buffer,level){this.buffer=buffer;this.duration=buffer.duration;this.speed=1;this.level=level;this.silent=false;this.position=0;this.node=null;this.ended=false}
 get paused(){return this.node===null}
 get currentTime(){return this.paused?this.position:Math.min(this.duration,this.position+(ac.currentTime-this.started)*this.speed)}
 set currentTime(t){let live=!this.paused;this.halt();this.position=clamp(t,0,this.duration);this.ended=false;if(live)this.run();status()}
 get playbackRate(){return this.speed}
 set playbackRate(r){let live=!this.paused;this.halt();this.speed=r;if(live)this.run();status()}
 get volume(){return this.level}
 set volume(v){this.level=clamp(v);this.updateLevel()}
 get muted(){return this.silent}
 set muted(flag){this.silent=flag;this.updateLevel()}
 updateLevel(){if(this.gain)this.gain.gain.value=this.silent?0:this.level}
 halt(){
   if(!this.node)return;
   this.position=this.currentTime;
   const src=this.node;this.node=null;src.onended=null;
   src.stop();src.disconnect();this.gain.disconnect()
 }
 run(){
   if(this.position>=this.duration)this.position=0;
   this.ended=false;
   const src=this.node=ac.createBufferSource();this.gain=ac.createGain();this.updateLevel();
   src.buffer=this.buffer;src.playbackRate.value=this.speed;src.connect(this.gain);this.gain.connect(ana);this.gain.connect(channels);
   this.started=ac.currentTime;
   src.onended=()=>{if(src!==this.node)return;this.node=null;src.disconnect();this.gain.disconnect();this.position=this.duration;this.ended=true;status()};
   src.start(0,this.position)
 }
 async play(){if(this.paused)this.run();status()}
 pause(){if(this.paused)return;this.halt();status()}
}
function setAudio(i,owner){
if(sourceID!==i||owner!==desk){audio.pause();if(desk)desk.stop();desk=owner;sourceID=i;
const vol=audio.volume;if(!db[i].ok&&recordings.has(i)){audio=new LocalPlayback(recordings.get(i),vol)}
else{audio=primaryAudio;audio.volume=vol;audio.src=path25(i)}audio.playbackRate=1;audio.loop=false;audio.muted=false}
}
function play(){state.stopFilm?.();state.stopSignal?.();if(!desk?.el?.classList?.contains('clip14')){try{connect()}catch{}}if(ac?.state==='suspended')ac.resume().catch(()=>{});const id=sourceID;audio.play().catch(e=>{if(id===sourceID&&e.name!=='AbortError')note('Unable to play this recording. Try replaying the sample.')})}
function status(){let live=!!state.filmAudible?.()||(!audio.paused&&!audio.muted&&audio.volume>0);$('#sound').setAttribute('aria-pressed',live);$('#soundText').textContent=live?'Sound on':'Sound off';$('#sound').title=live?'Pause playback':'Play a recording through the sound field';if(desk)desk.sync();state.updateSamples?.()}
for(const evt of ['pause','playing','ended','loadedmetadata','seeking','seeked','ratechange','volumechange'])audio.addEventListener(evt,status);
$('#sound').onclick=()=>{if(state.filmSound?.())return;if(audio.muted||!audio.volume){audio.muted=false;if(!audio.volume)audio.volume=.85;if(!audio.paused){status();return}}if(!audio.paused){audio.pause();return}if(desk?.resume){desk.resume();return}if(!desk&&state.startShowcase){state.startShowcase();return}if(!desk){setAudio(state.task,null)}play()};

primaryAudio.addEventListener('error',()=>{
 if(sourceID<0||audio!==primaryAudio)return;
 const n=db[sourceID].n;
 if(playCopies25[n]&&primaryAudio.getAttribute('src')===playCopies25[n]){
  delete playCopies25[n];primaryAudio.src=path25(sourceID);primaryAudio.play().catch(()=>note('Select Play to retry.'));return;
 }
 note('The recording could not be loaded. Please open the complete offline copy.');
});
