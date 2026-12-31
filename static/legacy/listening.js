'use strict';
(()=>{
const main=document.getElementById('hearing'),root=main||document.body;
const $=s=>root.querySelector(s),audio=$('audio'),canvas=$('.soundLab canvas'),ctx=canvas.getContext('2d'),seek=$('.soundLab input');
const art=window.listeningAssets||{},uri=f=>art[f]||'media/'+f;
const groups=['Sensitivity','Capacity','Decoding'],counts=[81,63,89];
const casesA=[
 [66,'game-domino-finish-003','Zoom in on the finish','Which row finishes last?','Watch the green tiles on the right. The near row finishes first, then the far row. The middle row is still tipping at 4.14 s.','The last two photos are only 70 ms apart. The blue band marks that interval.',3.82,4.32,[[3,3.94,'Near row down'],[4,4.07,'Far row down'],[5,4.14,'Middle still moving'],[6,4.21,'All rows down']]],
 [66,'game-domino-row-count-001','Track three rows at once','How many tiles fall in each row?','The sound merges into one rush. The source layout gives 13 tiles in the near row, 16 in the middle and 15 in the far row.','Each dot is one tile. The rows light up as the photos confirm each finish.',0,5.994,[[1,.97,'Shared start'],[2,2.33,'Three rows'],[3,3.94,'Near row down'],[6,4.21,'All rows down']]],
 [66,'game-domino-branches-001','Rebuild the path','What layout made this sound?','A short row of white tiles sets off three branches. Follow the split in the diagram, then check it against the opening frames.','Motion between photos is illustrative. The recording gives the waveform, and the photos show the layout.',0,5.994,[[1,.97,'Before the push'],[2,2.33,'Three branches'],[4,4.07,'Two rows down'],[6,4.21,'All rows down']]]
];
const casesB=[
 [47,'sport-basket-time-001','The first net contact','When does the ball touch the net?','The ball reaches the net 2.75 seconds into the clip. Compare the frame just before contact with the one immediately after it.','The clip begins at 178.95 s in the original video. The net contact at 181.70 s is 2.75 s into the clip.',2.48,3.02,[[1,2.68,'Before contact'],[2,2.75,'First contact'],[3,2.82,'After contact']]],
 [30,'ind-banknote-count-001','Group the count by tens','Can you count the banknotes?','The motor and feed rollers produce overlapping spikes. The final display confirms that the machine counted 97 notes.','Individual peaks can come from the same note. The count comes from the machine display.',0,6.025,[[1,.25,'Notes inserted'],[2,2.8,'Counting'],[3,5.97,'Display reads 97']]],
 [84,'comm-rotary-dial-001','From clicks to digits','Which numbers did the caller dial?','A rotary dial travels a different distance for each digit. Compare the short and long returns with the first three finger positions.','The source frames identify the digits. The trace shows the timing of the sound as the dial returns.',2.5,8,[[1,3.15,'Digit 2'],[2,4.42,'Digit 0'],[3,6.79,'Digit 2']]]
];
const clip=$('#play'),snd=$('#labSound'),speed=$('.soundLab select'),dialog=$('dialog');
let data,mode=0,variant,from,to,pos=0,raf,idx=-1;
const getT=()=>pos.toFixed(2)+' s';
const playIcon='<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M6 3l15 9-15 9Z"/></svg>';
const pauseIcon='<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M5 4h5v16H5zm9 0h5v16h-5z"/></svg>';

let phase=0;
function draw(){
 if(!data)return;
 particleDiagram(canvas,data,mode,variant,pos,idx,phase)
}
function sync(t){
 pos=Math.max(from,Math.min(to,t));seek.value=pos;$('time').textContent=getT();
 const n=data[8].findLastIndex(f=>pos>=f[1]-.001);
 if(idx!==n){idx=n;[...$('#proof').children].forEach((b,j)=>b.setAttribute('aria-current',j===n?'true':'false'))}
 draw()
}
const headerSound=main&&document.getElementById('sound');
let ownsHeader=false;
function syncSound(){
 const enabled=!audio.muted&&audio.volume>0;
 snd.textContent=enabled?'Sound on':'Sound off';
 snd.title=enabled?'Mute clip':'Unmute clip';
 snd.setAttribute('aria-pressed',String(enabled));
 if(!headerSound||(audio.paused&&!ownsHeader))return;
 ownsHeader=!audio.paused;
 const live=ownsHeader&&enabled;
 headerSound.setAttribute('aria-pressed',String(live));
 headerSound.title=live?'Pause playback':ownsHeader?'Unmute clip':'Play a recording';
 document.getElementById('soundText').textContent=live?'Sound on':'Sound off';
}
function stop(){audio.pause();cancelAnimationFrame(raf);clip.innerHTML=playIcon;clip.setAttribute('aria-label','Play clip');syncSound()}
function tick(){
 if(audio.paused)return;
 if(audio.currentTime>=to){stop();sync(to);return}
 phase=audio.currentTime*3;sync(audio.currentTime);raf=requestAnimationFrame(tick)
}
function start(replay=false){
 if(main){state.stopFilm?.();clearDesk()}
 if(replay||pos>=to-.005)sync(from);
 audio.currentTime=pos;audio.playbackRate=+speed.value;
 audio.play().then(()=>{if(audio.paused)return;syncSound();clip.innerHTML=pauseIcon;clip.setAttribute('aria-label','Pause clip');cancelAnimationFrame(raf);tick()}).catch(e=>{if(e.name!=='AbortError')$('#plotTime').textContent='Playback unavailable'})
}
function load(k,maintain=false){
 stop();mode=k;variant=main?(variant||'A'):location.hash==='#B'?'B':'A';phase=0;
 const prev=data;data=(variant==='B'?casesB:casesA)[k];
 const [id,task,title,question,story,note,a,b,frames]=data;
 const same=maintain&&prev&&prev[0]===id;
 from=a;to=b;idx=-2;
 root.dataset.mode=k;root.dataset.clip=id;
 if(main)root.querySelectorAll('[data-demo]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.demo===variant));
 document.querySelectorAll('.variants a').forEach(a=>a.setAttribute('aria-pressed',a.hash==='#'+variant));
 if(!main)$('#context').textContent=variant==='A'?'One recording · Three listening tasks':'Three recordings · Three listening tasks';
 if(!main)$('#dimensions').innerHTML=groups.map((name,i)=>`<button data-k="${i}" aria-pressed="${k===i}">${name}<small>${counts[i]}</small></button>`).join('');
 $('#story').innerHTML=`<h2>${question}</h2><p>${story}</p><p class="sourceNote">${note}</p>`;
 $('#source').href='tasks.html?task='+encodeURIComponent(task);
 $('#focusLabel').textContent=title;
 $('#plotTime').textContent=!k?'Zoom · '+Math.round(1000*(b-a))+' ms':variant==='A'?(k===1?'44 tiles across three rows':'Illustrative motion'):k===1?'Verified count · waveform below':'Source labels · first three digits';
 $('#scale').innerHTML=Array.from({length:5},(_,i)=>'<span>'+(from+(to-from)*i/4).toFixed(2)+' s</span>').join('');
 $('#proof').style.setProperty('--cols',frames.length);
 $('#proof').innerHTML=frames.map(([f,t,name],j)=>`<button data-index="${j}"><i class="crop"><img src="${uri(id+'-ev'+f+'.jpg')}" alt="${name}"></i><span>${t.toFixed(2)} s</span><b>${name}</b></button>`).join('');
 seek.max=to;seek.min=from;speed.value=k?'1':'0.25';
 if(!same)audio.src=uri(id+'.wav');
 sync(same&&pos>=from&&pos<to&&!prev[6]?pos:from);
}
if(!main)$('#dimensions').onclick=e=>{let b=e.target.closest('button');if(b){load(+b.dataset.k,true);$('#dimensions [aria-pressed=true]').focus({preventScroll:true})}};
$('#proof').onclick=e=>{const b=e.target.closest('button');if(!b)return;stop();const f=data[8][+b.dataset.index];sync(f[1]);$('dialog img').src=b.querySelector('img').src;$('dialog img').alt=f[2];$('dialog p').textContent=getT()+' · '+f[2];dialog.showModal()};
$('#dismiss').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
clip.onclick=()=>audio.paused?start():stop();$('#replay').onclick=()=>start(true);
// Enable the source recording on the first user-initiated play. A manual mute
// then persists across replay, capability changes and recording switches.
audio.defaultMuted=false;
audio.muted=false;
audio.onvolumechange=syncSound;
audio.onpause=()=>{if(audio.paused)stop()};
audio.onended=()=>{stop();sync(to)};
snd.onclick=()=>{audio.muted=!audio.muted;syncSound()};
if(headerSound){
 const otherPlayback=headerSound.onclick;
 headerSound.onclick=function(event){
  const rect=main.getBoundingClientRect(),mid=window.innerHeight/2;
  const inLab=rect.top<=mid&&rect.bottom>mid&&!document.querySelector('dialog[open]');
  if(audio.paused&&!inLab)return otherPlayback.call(this,event);
  if(!audio.paused&&!audio.muted){stop();return}
  audio.muted=false;
  if(audio.paused)start();else syncSound()
 };
}
seek.oninput=()=>{stop();sync(+seek.value)};speed.onchange=()=>audio.playbackRate=+speed.value;
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
if(!main)window.addEventListener('hashchange',()=>load(mode));
else{
 state.showSignal=k=>load(k,true);
 state.stopSignal=stop;
 root.querySelectorAll('[data-demo]').forEach(b=>b.onclick=()=>{variant=b.dataset.demo;load(mode)});
 new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stop()}).observe(root)
}
load(0);new ResizeObserver(draw).observe(canvas);document.fonts.ready.then(draw)
})();
