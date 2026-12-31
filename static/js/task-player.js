'use strict';
const zoomPeaks=[2,2,3,2,1,2,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,6,4,2,2,2,2,2,2,2,2,2,2,2,2,5,2,5,12,3,3,10,4,5,3,3,13,11,11,7,5,4,27,26,5,5,19,11,14,9,30,14,28,12,7,7,19,20,12,12,13,12,12,8,12,20,16,11,17,8,24,20,14,12,20,22,20,19,18,25,14,27,14,19,19,27,20,40,28,14,14,17,15,10,12,35,30,34,21,26,15,14,51,27,32,60,50,24,30,60,35,25,39,34,32,21,22,26,24,22,22,33,28,40,44,39,22,23,31,17,21,33,42,26,27,19,31,31,32,24,16,13,18,17,54,49,24,35,21,18,19,31,31,25,17,27,33,36,47,30,27,18,68,100,27,30,27,24,42,32,32,33,24,17,26,22,19,15,18,13,66,71,37,38,38,24,32,38,58,97,86,51,35,24,33,26,34,43,46,27,29,25,19,33,27,30,55,39,45,28,29,22,14,12,12,13,12,13,16,20,22,32,28,29,13,62,26,31,17];
const frameNotes=['The shared starting row is visible.','The rows are still upright.','The near row has finished.','The far row has finished.','A middle-row tile is still turning.','All three rows have finished.'];
function compareFramesHTML(){
 const bars=zoomPeaks.map((p,i)=>'<path d="M'+(i*4+2)+' '+(50-p*.46)+'v'+(p*.92)+'"/>').join('');
 return '<section class="finishLab" aria-label="Domino finish comparison">'+
 '<div class="finishTitle"><div><h3>A <em>photo finish</em></h3></div><button class="btn primary slowFinish">'+ico('play',15)+'<span>Replay finish · 0.25×</span></button></div>'+
 '<div class="dualDeck"><figure><figcaption>Original frame <time class="originalTime"></time></figcaption><div class="actualFrame"><img alt="Verified photo from the original recording"></div></figure>'+
 '<figure><figcaption>Teaching model <time class="modelTime"></time></figcaption><div class="modelFrame"><canvas width="960" height="414" aria-label="Illustrative domino motion between verified frames"></canvas></div></figure></div>'+
 '<div class="finishCaption"><strong></strong><span>Photos update at six verified timestamps. Motion between them is interpolated.</span></div>'+
 '<div class="zoomHead"><span>One second of the recording</span><span>Drag to scrub</span></div>'+
 '<div class="detailWave"><svg viewBox="0 0 960 100" preserveAspectRatio="none" aria-hidden="true">'+bars+'</svg><i></i><input type="range" min="3.34" max="4.34" step="0.001" aria-label="Scrub through the final impacts" value="3.34"></div>'+
 '<div class="zoomLabels"><span>3.34 s</span><span>3.59 s</span><span>3.84 s</span><span>4.09 s</span><span>4.34 s</span></div>'+
 '<div class="allFrameHead"><span>Recorded frames</span><button class="textlink fullReplay">Replay full recording</button></div>'+
 '<div class="photoStrip">'+db[dominoIDs[0]].ev.map((a,i)=>'<button data-still="'+i+'" aria-label="View evidence frame '+(i+1)+'" title="'+frameNotes[i]+'"><img src="'+aleRoot+'media/66-ev'+(i+1)+'.jpg" alt=""><span>'+a.toFixed(2)+' s</span></button>').join('')+'</div></section>';
}
function makeFinish(lab,source,seekTo,doSlow,doFull){
 const $f=q=>$(q,lab),frame=$f('figure img'),ticker=$f('.modelTime'),scrub=$f('input'),pointer=$f('.detailWave i'),choices=$$('.photoStrip button',lab);
 const box=$f('.modelFrame canvas'),ctx=box.getContext('2d'),control=$f('.slowFinish');
 let prior=-2,action='';
 scrub.oninput=()=>seekTo(+scrub.value);
 choices.forEach((b,k)=>b.onclick=()=>seekTo(db[dominoIDs[0]].ev[k]));
 control.onclick=doSlow;$f('.fullReplay').onclick=doFull;
 return (pos,running,slow)=>{
  const key=db[dominoIDs[0]].ev.findLastIndex(x=>x<=pos+.00008),idx=Math.max(key,0);
  if(key!==prior){
   frame.src=aleRoot+'media/66-ev'+(idx+1)+'.jpg';frame.alt=frameNotes[idx];
   $f('.originalTime').textContent=db[dominoIDs[0]].ev[idx].toFixed(2)+' s';
   $f('.finishCaption strong').textContent=key<0?'First recorded view at 0.97 s.':frameNotes[idx];
   choices.forEach((b,k)=>b.setAttribute('aria-pressed',k===idx));prior=key
  }
  const label=slow&&running?'Pause':slow&&pos>=3.34&&pos<4.33?'Resume':'Replay';
  if(action!==label){
   action=label;
   control.setAttribute('aria-label',label+' finish · 0.25×');
   control.innerHTML=ico(label==='Pause'?'pause':'play',15)+'<span>'+label+'<span class="finishWord"> finish</span> · 0.25×</span>'
  }
  ctx.clearRect(0,0,960,414);ctx.drawImage(source,0,0);ticker.textContent=pos.toFixed(2)+' s';
  scrub.value=clamp(pos,3.34,4.34);
  scrub.setAttribute('aria-valuetext',Number(scrub.value).toFixed(3)+' seconds');
  pointer.style.left=clamp(pos-3.34)*100+'%';pointer.hidden=pos<3.34||pos>4.34;
 }
}
function renderBraille(el,word){
 let cells={h:[1,2,5],e:[1,5],l:[1,2,3],o:[1,3,5]};
 if(![...word].every(c=>cells[c]))return;
 el.insertAdjacentHTML('afterbegin','<section class="dotRead"><div class="kicker">Reading side &nbsp; / &nbsp; Braille</div><div class="bCells">'+[...word].map(ch=>'<figure><div aria-label="Raised dots '+cells[ch].join(' ')+'">'+[1,4,2,5,3,6].map(p=>'<i class="'+(cells[ch].includes(p)?'raised':'')+'"></i>').join('')+'</div><figcaption>'+ch.toUpperCase()+'<span>'+cells[ch].join(' ')+'</span></figcaption></figure>').join('')+'</div><p>Dots 1–3 run down the left column. Dots 4–6 run down the right. This view shows the finished page.</p></section>')
}
function renderGrid(el,t){
 let cells=t.answer.split(' ').map(row=>row.split('/')),first=0;
 let model=document.createElement('section');
 model.className='mazeView';
 model.innerHTML='<div><span class="kicker">Reference layout</span><h3>Unfold the <em>maze</em></h3><p>The ball travels around four sides of a box. The bottom edge of this grid meets the top edge. Shift the starting row to inspect the seam.</p><div class="turnGrid"><button class="circle" aria-label="Previous starting row">'+ico('left',15)+'</button><span aria-live="polite"></span><button class="circle" aria-label="Next starting row">'+ico('right',15)+'</button></div><p>Blue lines mark walls. Shaded cells are closed on all sides.</p></div><div class="mazePlot"></div>';
 function sketch(){
  const size=29,w=size*6,h=size*14;let walls='M0 0v'+h+'M'+w+' 0v'+h,fill='',ticks='';
  for(let k=0;k<14;k++){
   let j=(first+k)%14,[row,down]=cells[j],up=cells[(j+13)%14][1];
   ticks+='<text x="-12" y="'+(k*size+18)+'" text-anchor="end">'+digits(j+1)+'</text>';
   for(let i=0;i<6;i++){
    let x=i*size,y=k*size;
    if(row[i]==='1')walls+='M'+(x+size)+' '+y+'v'+size;
    if(down[i]==='1')walls+='M'+x+' '+(y+size)+'h'+size;
    if(!k&&up[i]==='1')walls+='M'+x+' '+y+'h'+size;
    if((i===0||row[i-1]==='1')&&(i===5||row[i]==='1')&&up[i]==='1'&&down[i]==='1')fill+='<rect x="'+x+'" y="'+y+'" width="'+size+'" height="'+size+'"/>'
   }
  }
  $('.turnGrid span',model).textContent='Start at row '+digits(first+1);
  $('.mazePlot',model).innerHTML='<svg viewBox="-55 -13 261 432" role="img" aria-label="Fourteen rows of six cells, starting at row '+(first+1)+'"><g fill="var(--low)">'+ticks+'</g><g fill="var(--line)">'+fill+'</g><path d="M0 0h174M0 406h174" stroke="var(--low)" stroke-dasharray="3 4" fill="none"/><path d="'+walls+'" stroke="var(--blue)" stroke-width="2.6" fill="none" stroke-linecap="square"/></svg>'
 }
 $$('.turnGrid button',model).forEach((b,i)=>b.onclick=()=>{first=(first+(i?1:-1)+14)%14;sketch()});
 el.prepend(model);sketch()
}

const dominoIDs=['game-domino-branches-001','game-domino-row-count-001','game-domino-finish-003'].map(id=>db.findIndex(t=>t.id===id));
const recordings=new Map(),attempts=new Map(),drafts=new Map();
function rangeInfo(t){
 if(t.hint||newCatalogEntry(t))return t.hint||'';
 if(t.n===17)return 'Within 3 bpm per clip and 2 bpm mean absolute error.';
 if(t.strictAxes)return 'Each coordinate must be within 3 cm of the reference, excluding the endpoints.';
 if(t.n===13)return 'Use ±0.15 s per event and give an exact count.';
 if(t.n===16)return 'Each rate allows ±2 bpm.';
 if(t.n===54)return 'Use pixel coordinates, x then y.';
 if(t.tol)return 'Accepted tolerance ±'+t.tol+(t.n===8?' mL.':t.n===14?' bpm.':' s.');
 return t.any?'Order is unrestricted.':'';
}
function timeLabel(v){return Math.floor(v/60)+':'+digits(Math.floor(v%60))+'.'+digits(Math.floor(v*100)%100)}
function normalize(s){return String(s).toLowerCase().replace(/[.]/g,' ').replace(/[^a-z0-9\u4e00-\u9fff]+/g,' ').trim()}
function compare(t,value){
 const result32=check32(t,value);
 if(result32!==undefined)return result32===null?'Check the answer format':result32?'Matches the reference':'Compare with the reference';
 if(newCatalogEntry(t)){
  if(typeof checkCatalogAnswer!=='function')return 'Compare with the reference';
  const ok=checkCatalogAnswer(t,value);return ok==null?'Check the answer format':ok?'Matches the reference':'Compare with the reference';
 }
 const v=normalize(value);if(!v)return '';
 const rule=t.rule, nums=(value.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);
 const ans=Array.isArray(rule.answer)?rule.answer:[rule.answer];
 let ok=v===normalize(t.answer)||v===normalize(JSON.stringify(rule.answer));
 if(Array.isArray(rule.aliases)&&rule.aliases.some(s=>normalize(s)===v))ok=true;
 if(rule.normalization==='digits')ok=/^[\s\d-]+$/.test(value)&&value.replace(/\D/g,'')===t.answer;
 if(ans.every(n=>typeof n==='number')){
  const a=ans.slice(),n=nums.slice();
  if(rule.unordered){a.sort((a,b)=>a-b);n.sort((a,b)=>a-b)}
  const err=a.map((x,i)=>Math.abs(n[i]-x));
  ok=n.length===a.length&&err.every((x,i)=>t.strictAxes?x<t.strictAxes[i]:x<=(t.axes?.[i]??t.tol??0)+1e-8);
  if(rule.max_mae_bpm)ok=ok&&err.reduce((x,y)=>x+y,0)/err.length<=rule.max_mae_bpm+1e-8
 }
 if(t.n===47)ok=/^\s*(yes|true)\b/i.test(value)&&nums.length===1&&Math.abs(nums[0]-ans[1])<=t.tol+1e-8;
 if(rule.unordered&&ans.every(x=>typeof x==='string'))ok=value.split(/[,;]/).map(normalize).sort().join()===ans.map(normalize).sort().join();
 if(t.n===71){

  const goal=t.answer.split(' ').map(row=>row.split('/')),flip=x=>[...x].reverse().join('');
  let given=value.match(/[01]{5}\/[01]{6}/g)||[];
  if(given.length===14)for(const vertical of [0,1])for(const horizontal of [0,1])for(let start=0;start<14;start++){
   if(given.every((line,k)=>{let j=(start+(vertical?-k:k)+14)%14;
    let pieces=[goal[j][0],goal[(j-vertical+14)%14][1]];
    return (horizontal?pieces.map(flip):pieces).join('/')===line}))ok=true;
  }
 }
 if(t.n===15)ok=ok||v.replace(/ /g,'')===ans.join('');
 return ok?'Matches the reference':'Compare with the reference'}
function drawTiles(can,time,animate){
 const w=960,h=414;if(can.width!==w){can.width=w;can.height=h}
 let c=can.getContext('2d');c.clearRect(0,0,w,h);
 c.globalAlpha=1;let r=animate?time:5;
 function proj(x,y,z){let scale=920/(920+.245*y);return [120+(x+.19*y-325)*(scale)+325,222-.57*y-z*scale+x*.012]}
 function face(points,fill,stroke='rgba(15,45,80,.22)'){c.beginPath();points.forEach(([x,y,z],k)=>{let a=proj(x,y,z);k?c.lineTo(...a):c.moveTo(...a)});c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=stroke;c.lineWidth=.95;c.stroke()}
 function line(a,b){c.beginPath();c.moveTo(...proj(...a));c.lineTo(...proj(...b));c.strokeStyle='rgba(83,137,211,.12)';c.stroke()}
 for(let x=-100;x<=850;x+=40)line([x,-280,0],[x,300,0]);
 for(let y=-280;y<=300;y+=40)line([-100,y,0],[850,y,0]);
 function tile(x,y,start,hue,heading=0){
 let f=fade((r-start)/.083),ang=f*1.45,cos=Math.cos(ang),sin=Math.sin(ang),co=Math.cos(heading),si=Math.sin(heading),p=(xx,yy,z)=>[x+(xx*cos+z*sin)*co-yy*si,y+(xx*cos+z*sin)*si+yy*co,z*cos-xx*sin+5];
 let base=[p(-5,-15,0),p(5,-15,0),p(5,15,0),p(-5,15,0)],top=[p(-5,-15,65),p(5,-15,65),p(5,15,65),p(-5,15,65)];
 let [x0,y0]=proj(x,y,0);c.fillStyle='rgba(20,60,145,.12)';c.beginPath();c.ellipse(x0+9+19*f,y0+5,17+25*f,8,0,0,7);c.fill();
 let pal=[['#ecf5ff','#b3cee9','#fff'],['#2365c6','#0a4198','#70b5ff'],['#c5952a','#906624','#f3cc60'],['#dd6759','#b04a40','#f79380'],['#26394f','#0b1c34','#526a85'],['#16846f','#07564c','#59c5a5'],['#f29746','#da6629','#ffc482']][hue];
 face([base[1],base[2],top[2],top[1]],pal[1]);face([base[0],base[3],top[3],top[0]],pal[0]);face([base[0],base[1],top[1],top[0]],pal[1]);face(top,pal[2])
 }
 const rows=[[15,4.07,175,'Far','111111133445555'],[16,4.17,0,'Middle','1111226333445555'],[13,3.94,-175,'Near','1111122634455']];
 function pos(p,z){
   let len=z<0?477:z>0?546:604;
   return [111+len*(z!==0?p*(.78+.22*p):p),z*(.182+.818*(1-(1-p)**3))+(z===0?Math.sin(p*4.4)*11:0)]
 }
 // The opening particle arrangement is illustrative. Branch finish times follow the verification frames.
 const solid=fade((r-1.01)/.53);
 if(solid<1){
   const peaks=db[dominoIDs[0]].p;
   let slot=0;
   for(let [n,,z] of rows){
    for(let j=0;j<n;j++){
     const p=j/(n-1),[a,b]=pos(p,z);
     for(let m=0;m<94;m++){
      const id=slot*94+m,phase=(id+.5)/4136,depth=((id*3643+id%13*377)%4153)/4153;
      const startX=44+phase*872,startY=207+(depth-.5)*(28+peaks[Math.min(179,Math.floor(phase*180))]*2.8);
      const [toX,toY]=proj(a+(m%4-1.5)*2.6,b+(m*13%30)-15,depth*65);
      const q=fade((r-.08-.29*p-.22*phase)/.81);
      const x=mix(startX,toX,q),y=mix(startY,toY,q)+89*q*(1-q)*Math.sin(id*5+r*4);
      c.globalAlpha=(.29+.53*depth)*(1-solid);c.fillStyle=depth>.62?'#0099de':'#074cc5';c.fillRect(x,y,2.2,2.2)
     }
     slot++
    }
   }
 }
 c.globalAlpha=solid;

 for(let [n,end,z,label,colors] of rows){
 for(let j=n-1;j>=0;j--){let p=j/(n-1),[x,y]=pos(p,z),[xx,yy]=pos(p+.015,z);tile(x,y,3.54+(end-3.623)*p,+colors[j],Math.atan2(yy-y,xx-x))}
 let v=proj(755,z,0);c.fillStyle=r>=end?'#0b57d0':'#435875';c.font='500 21px Inter';c.textAlign='right';c.fillText(label+'  '+n,945,v[1]+39);if(r>=end){c.font='17px Plex';c.fillText('≈ '+end.toFixed(2)+' s',945,v[1]+65)}
 }
 for(let j=4;j>=0;j--)tile(-60+j*34,0,[3.25,3.34,3.43,3.49,3.53][j],0);
}
function signalCanvas(can,t,now=0,live=false){
const d=Math.min(devicePixelRatio||1,1.65),w=can.clientWidth,h=can.clientHeight;
if(!w||!h)return;if(can.width!==Math.round(w*d)||can.height!==Math.round(h*d)){can.width=Math.round(w*d);can.height=Math.round(h*d)}
const c=can.getContext('2d');c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);let f=now/t.dur;
const mat=spectral[t.n],energy=live&&state.motion?signal.amp:0;
let len=t.p.length,xUnit=w/(len||1);
if(!can._grid||can._grid.width!==can.width||can._grid.height!==can.height||can._night!==state.dark){
 let layer=can._grid=document.createElement('canvas');can._night=state.dark;layer.width=can.width;layer.height=can.height;
 const c=layer.getContext('2d',{willReadFrequently:true});c.setTransform(d,0,0,d,0,0);
 for(let j=0;j<11;j++){c.strokeStyle=j===5?'#6c9dcc44':'#6c9dcc21';c.beginPath();c.moveTo(w*j/10,0);c.lineTo(w*j/10,h);c.stroke()}

if(mat){
 const dim=mat.length;
 for(let k=0;k<dim;k++){c.fillStyle=k<dim*.35?'#72ffe0':'#b3b7ff';for(let j=0;j<164;j++){
 let v=mat[k][j]/99,r=c.globalAlpha=.052+.43*v**2;
 let x=j*w/164,y=h*.915-k*h*.78/dim-(v**2)*h*.11;
 c.fillRect(x,y,1.55+v*.7,1.55+v*.7)
 }}
}

}
c.drawImage(can._grid,0,0,w,h);
c.globalAlpha=1;
for(let j=0;j<len;j++){let v=t.p[j]/99,x=j*xUnit+.5;
 let dist=Math.abs(x/w-f),lift=1+energy*.4*Math.exp(-dist*12);
 let a=Math.max(1,v*h*.34*lift);c.fillStyle=x/w<f?'#ff8758':v>.68?'#b0e7ff':v>.4?'#6fcbff':'#6098ff';
 c.fillRect(x,h/2-a,Math.max(1,xUnit*.58),a*2)}
if(live&&state.motion){for(let k=0;k<64;k++){
 let e=signal.bins[k];c.fillStyle='#5dffe3bd';c.fillRect(w*k/64,h-3-e*h*.17,Math.max(1,w/64-3),e*h*.17)}}
c.fillStyle='#ff7644';c.fillRect(clamp(f,0,1)*w,0,1.5,h)}
const newCatalogEntry=t=>t.n>=108||t.n<0;
function mediaUI(t){
 const current=newCatalogEntry(t), src=f=>esc(t.extra?aleRoot+'v6-'+f:file13(f));
 const hasAudio=t.ok||recordings.has(t.i);
 const poster=esc(t.poster||alePosters[t.n]||'');
 const visual=t.visual&&t.files[1]?'<div class="context"><video playsinline muted '+(poster?'poster="'+poster+'" ':'')+'preload="metadata" aria-label="Visual context" src="'+src(t.files[1])+'"></video>'+
   (!current||t.visual<t.dur-.1?'<small>Visual context ends at '+Number(t.visual.toFixed(3))+' s</small>':'')+'</div>':
   t.files.slice(1).filter(Boolean).map((f,i)=>'<figure class="still"><img alt="Input image '+(i+1)+'" src="'+src(f)+'" loading="lazy"><figcaption>Image '+(i+1)+'</figcaption></figure>').join('');
 if(!hasAudio)return '<div class="visuals">'+visual+'</div>'+localPanel32(t);

return '<div class="visuals">'+visual+'</div><div class="monitor"><div class="monitorTop"><span>'+mod(t)+'</span><span>'+esc(t.audioLabel||'48 kHz · 16-bit PCM')+'</span></div><div class="listenPlot"><canvas class="wave" aria-hidden="true"></canvas><canvas hidden class="tiles" role="img" aria-label="Schematic of the recorded rows of falling dominoes"></canvas><input class="seek" aria-label="Seek through recording" type="range" min="0" max="'+t.dur+'" step=".001" value="0"></div><div class="timer"><span class="elapsed">0:00.00</span><span>'+timeLabel(t.dur)+'</span></div></div><div class="transport"><button class="circle listen" aria-label="Play recording">'+ico('play',19)+'</button><button class="back circle" title="Replay" aria-label="Replay recording">'+ico('replay',18)+'</button><div class="vol"><button aria-label="Mute recording" class="mute">'+ico('volume',19)+'</button><input type="range" min="0" max="1" step=".01" aria-label="Volume" value="'+audio.volume+'"></div><select class="speed" aria-label="Playback speed">'+(dominoIDs.includes(t.i)?[.25,.5,.75,1,1.25,1.5,2]:[.5,.75,1,1.25,1.5,2]).map(x=>'<option '+(x===1?'selected':'')+' value="'+x+'">'+x+'×</option>').join('')+'</select></div><small class="modeHint">Practice playback · Original speed is 1×</small>'
}

function catalogQuestion(t){
 const parts=(t.full||t.prompt||'').trim().split(/^##\s+(?:One\s+)?Submission\s*$/im);
 const instructions=parts.shift().replace(/^#\s+(.+)$/m,(line,title)=>
   /^(?:Auditory|Audiovisual) reasoning$/i.test(title)||title===t.title?'':line).trim();
 function prose(s){
   return esc(s.trim()).replace(/^#{1,4}\s+(.+)$/gm,'<strong>$1</strong>')
     .replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>')
     .replace(/`([^`\n]+)`/g,'<code>$1</code>')
     .replace(/^\|[^\n]+\|\r?\n\|[-: |]+\|(?:\r?\n\|[^\n]+\|)+/gm,block=>{
       const rows=block.split(/\r?\n/).map(line=>line.slice(1,-1).split('|').map(cell=>cell.trim()));
       const cells=(r,tag)=>'<tr>'+r.map(v=>'<'+tag+(tag==='th'?' scope="col"':'')+'>'+v+'</'+tag+'>').join('')+'</tr>';
       return '<div class="clipTable"><table><thead>'+cells(rows[0],'th')+'</thead><tbody>'+rows.slice(2).map(r=>cells(r,'td')).join('')+'</tbody></table></div>';
     });
 }
 const submitted=parts.length?'<details><summary>Submission format</summary><div>'+prose(parts.join('\n\n'))+'</div></details>':'';
 return '<section class="catalogBrief"><div class="catalogPrompt">'+prose(instructions)+'</div>'+submitted+'</section>';
}

function listenAt(el,id,story=false){
const ids=story?dominoIDs:[id],t=db[id],query=s=>$(s,el);
const current=newCatalogEntry(t);
el.classList.toggle('expandedTask',current);
let index=0,reveal=false,begun=false,done=false,attempt=ids.map(k=>drafts.get(k)??attempts.get(k)??''),at=0,step='listen',frame=0;
el.innerHTML='<div class="taskHead"><span class="micro">'+domains[t.dom]+'</span><span class="typeName '+(t.exp?'exp':'')+'">'+cat(t)+'</span></div><h3>'+(story?'One sound. <em>Three questions.</em>':esc(t.title))+'</h3><div class="taskGrid"><div class="deck">'+mediaUI(t)+'</div><div class="questionPanel"></div></div><div class="solution"></div><details class="taskMeta"><summary>Task details</summary><div>'+ids.map(j=>{let r=db[j];return '<section><strong>'+link(r.id,aleRoot+'tasks/?task='+encodeURIComponent(r.id))+'</strong><p>'+r.tags.map(k=>tags[k]).join(' · ')+'</p><details class="sourcePrompt"><summary>Full task instructions</summary><div>'+esc(r.full)+'</div></details></section>'}).join('')+'<span>'+dur(t)+' &nbsp; · &nbsp; '+mod(t)+' &nbsp; · &nbsp; '+esc(t.audioLabel||'48 kHz / 16-bit PCM')+' &nbsp; · &nbsp; '+(t.original?'Author recording':'Repository input')+'</span>'+(t.credit?'<p class="credit31">'+esc(t.credit)+'</p>':'')+'</div></details>';
const box=query('.questionPanel'),solution=query('.solution'),vid=query('video'),seek=query('.seek'),wave=query('.wave'),tiles=query('.tiles'),ss=query('.speed');
const film=null;
const media={el,sync,stop,resume:()=>start()};
let selection=null,renderFinish=null;
const parts=t.n===95?[[0,8,'A'],[8,16,'B']]:t.n===15?[0,5.95,11.90,17.85].map((s,k)=>[s,s+5.5,String(k+1)]):[];
function finishRange(){
 if(!selection)return;
 const speed=selection.previous;
 selection=null;
 if(desk===media&&speed>0&&speed!==audio.playbackRate)audio.playbackRate=speed;
 else if(ss&&speed)ss.value=String(speed);
}
function localSeek(pos){
 use();audio.pause();finishRange();audio.currentTime=clamp(pos,0,t.dur);at=audio.currentTime;draw();sync()
}
function rangePlay(a,b,key,speed){
 if(desk===media&&selection&&selection.key===key&&!audio.paused){audio.pause();sync();return}
 const resume=desk===media&&selection?.key===key&&audio.paused&&audio.currentTime>=a&&audio.currentTime<b-.01;
 use();
 if(!resume){
  audio.pause();finishRange();
  selection={from:a,to:b,key,previous:audio.playbackRate};
  if(speed)audio.playbackRate=speed;
  audio.currentTime=a
 }
 play();sync()
}
function launchAll(){
 use();finishRange();audio.currentTime=0;start()
}
function jumpFinish(){
 const section=query('.finishLab');
 const compact=innerHeight<850||innerWidth<691;
 (compact?query('.finishTitle'):section).scrollIntoView({behavior:'instant',block:'start'});
 rangePlay(3.34,4.34,'finish',.25)
}
function putParts(){
 if(!parts.length)return;
 let clips=document.createElement('div');clips.className='segmentBar';
 clips.innerHTML='<span>Listen separately</span><div>'+parts.map((p,j)=>'<button type="button" data-seg="'+j+'" aria-label="Play clip '+p[2]+'" aria-pressed="false">'+ico('play',10)+p[2]+'</button>').join('')+'<button class="entire" aria-label="Play full recording">'+ico('replay',13)+'All</button></div>';
 query('.transport').after(clips);
 $$('.segmentBar [data-seg]',el).forEach((b,i)=>b.onclick=()=>{let p=parts[i];rangePlay(p[0],p[1],i)});
 query('.entire').onclick=launchAll;
 if(t.n===15){
  const marks=document.createElement('div');marks.className='listenMarks';
  marks.innerHTML=parts.map(([a,b,n])=>'<i style="left:'+((a+b)/2/t.dur*100)+'%">'+n+'</i>').join('');query('.listenPlot').append(marks)
 }
}
function partStatus(){
 for(const b of $$('.segmentBar [data-seg]',el)){
  const on=desk===media&&!audio.paused&&selection?.key===+b.dataset.seg;
  if((b.getAttribute('aria-pressed')==='true')!==on){
   const label=parts[+b.dataset.seg][2];
   b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',(on?'Pause':'Play')+' clip '+label);b.innerHTML=ico(on?'pause':'play',10)+label
  }
 }
}
function seekFrame(i){
 const point=t.ev[i];
 if(!seek||point===undefined)return;
 if(t.n===15&&parts[i]){localSeek(parts[i][0]+point-1);return}
 if(t.windows?.length){
  let offset=0;for(const pair of t.windows){
   if(point>=pair[0]&&point<=pair[1]){localSeek(offset+point-pair[0]);return}
   offset+=pair[1]-pair[0]
  }
 }
}

function use(){if(desk!==media){const speed=Number(ss.value),pos=at;setAudio(id,media);audio.playbackRate=speed;audio.currentTime=Math.min(pos,t.dur)}}
function stop(){cancelVideoWait();cancelAnimationFrame(frame);finishRange();partStatus();if(vid)vid.pause();if(seek){query('.listen').innerHTML=ico('play',19);query('.listen').setAttribute('aria-label','Play recording');draw()}}
function draw(){
 if(!seek||!wave.isConnected)return;
 const active=desk===media,live=active&&!audio.paused;
 if(active)at=audio.currentTime;
 if(active&&selection&&(audio.ended||at>=selection.to-.0001)){
  const end=selection.to;
  if(end<t.dur-.015&&live)audio.pause();
  finishRange();
  if(end<t.dur-.015&&Math.abs(end-at)>.002){audio.currentTime=end;at=end}
  partStatus()
 }
 seek.value=at;seek.setAttribute('aria-valuetext',timeLabel(at));query('.elapsed').textContent=timeLabel(at);
 if(film){film(at,live);return}
 if(!tiles.hidden){
   const stamp=state.motion?at:(t.ev.findLast(k=>k<=at+.00001)??.97);
   drawTiles(tiles,stamp,true);
 }else signalCanvas(wave,t,at,live);
 if(current&&vid&&seek)alignVideo(at,live);
 else if(vid){vid.parentElement.classList.toggle('audioOnly',at>=t.visual);vid.style.visibility=at<t.visual?'visible':'hidden';if(live&&at<t.visual){if(Math.abs(vid.currentTime-at)>.085)vid.currentTime=at;vid.playbackRate=audio.playbackRate;if(vid.paused)vid.play().catch(()=>{})}else{vid.pause();if(Math.abs(vid.currentTime-at)>.02)vid.currentTime=Math.min(at,t.visual)}}
 if(reveal&&renderFinish)renderFinish(at,live,selection?.key==='finish');
}
function sync(){
 if(!seek||desk!==media)return;
 const live=!audio.paused||waitingForVideo;
 cancelAnimationFrame(frame);query('.listen').innerHTML=ico(live?'pause':'play',19);query('.listen').setAttribute('aria-label',live?'Pause recording':'Play recording');
 query('.vol input').value=audio.muted?0:audio.volume;query('.mute').innerHTML=ico(audio.muted||audio.volume===0?'mute':'volume',19);query('.mute').setAttribute('aria-label',audio.muted?'Unmute recording':'Mute recording');
 ss.value=audio.playbackRate;partStatus();
 let last=-100;
 let tick=(ms=performance.now())=>{if(desk!==media||!wave.isConnected)return;
 if(ms-last>=21||audio.paused||selection){draw();last=ms}
 if(!audio.paused)frame=requestAnimationFrame(tick)};tick()
}
// The WAV is the owner of time, gain, playback rate and transport. Keep the
// companion picture muted, including the gear task whose MP4 also has sound.
let waitingForVideo=false,waitingTimer=0;
const hint31=query('.modeHint');
function reportVideo(message){
 if(!hint31)return;
 hint31.textContent=message||'Practice playback · Original speed is 1×';
}
function cancelVideoWait(){
 waitingForVideo=false;clearTimeout(waitingTimer);
 if(current&&vid&&!vid.error)reportVideo('');
}
function resumeIfReady(){
 if(!waitingForVideo||!vid||vid.readyState<2||vid.seeking||!wave?.isConnected||desk!==media)return;
 cancelVideoWait();play()
}
function waitForPicture(){
 if(waitingForVideo||desk!==media||vid.error||at>=t.visual-.025)return;
 waitingForVideo=true;
 if(!audio.paused)audio.pause();
 reportVideo('Loading video…');
 vid.preload='auto';
 if(vid.readyState>=1&&!vid.seeking&&Math.abs(vid.currentTime-at)>.045)vid.currentTime=at;
 waitingTimer=setTimeout(()=>{
  if(desk!==media||!wave?.isConnected||!waitingForVideo)return;
  if(vid.readyState>=2&&!vid.seeking){resumeIfReady();return}
  cancelVideoWait();reportVideo('Video is taking longer than expected. Press play to retry.');sync()
 },15000);
}
function playSynced(){
 cancelVideoWait();
 if(vid.error){reportVideo('Video unavailable. Playing the audio track.');play();return}
 vid.preload='auto';vid.muted=true;
 if(vid.readyState<2&&audio.currentTime<t.visual-.025){
  try{connect()}catch{}
  at=audio.currentTime;waitForPicture();sync();return
 }
 play()
}
function alignVideo(pos,live){
 const full=t.visual>=t.dur-.1;
 const visible=full||pos<t.visual;
 vid.parentElement.classList.toggle('audioOnly',!visible);
 vid.style.visibility=visible?'visible':'hidden';
 if(!visible){vid.pause();return}
 if(vid.error)return;
 if(vid.readyState<2||vid.seeking){
  if(live&&!vid.seeking&&vid.readyState<2)waitForPicture();
  return;
 }
 const end=Number.isFinite(vid.duration)?vid.duration:t.visual;
 const target=Math.max(0,Math.min(pos,end-.001));
 if(!live){
  if(!vid.paused)vid.pause();
  if(Math.abs(vid.currentTime-target)>.015)vid.currentTime=target;
  return
 }
 const delta=target-vid.currentTime;
 if(Math.abs(delta)>.080)vid.currentTime=target;
 const speed=audio.playbackRate;
 if(vid.playbackRate!==speed)vid.playbackRate=speed;
 if(vid.paused&&target<end-.015&&!(vid.ended&&target>end-.15))vid.play().catch(()=>{});
}
if(vid&&current&&seek){
 vid.muted=true;
 for(const ev of ['loadeddata','canplay','seeked'])vid.addEventListener(ev,resumeIfReady);
 vid.addEventListener('error',()=>{
  if(!wave.isConnected)return;
  const resume=waitingForVideo&&desk===media;
  cancelVideoWait();reportVideo('Video unavailable. Audio playback is still available.');
  if(resume)play()
 });
}

function start(restart=false){use();if(restart||audio.ended){finishRange();audio.currentTime=0}if(current&&vid)playSynced();else play();if(!begun&&story){begun=true;questions()}}
if(seek){
 query('.listen').onclick=()=>{if(waitingForVideo){cancelVideoWait();sync()}else if(desk===media&&!audio.paused)audio.pause();else start()};
 query('.back').onclick=()=>start(true);seek.oninput=()=>{const value=+seek.value;use();finishRange();audio.currentTime=value;draw()};
 putParts();
 query('.vol input').oninput=e=>{const value=+e.target.value;use();audio.muted=false;audio.volume=value;sync()};query('.mute').onclick=()=>{use();audio.muted=!audio.muted;sync()};
 ss.onchange=e=>{const v=Number(e.target.value);use();finishRange();audio.playbackRate=v;sync()};
 if(t.n===95){let division=document.createElement('div');division.className='division';division.innerHTML='<span>A</span><span>B</span>';query('.listenPlot').append(division)}
 const obs=new ResizeObserver(()=>{if(!wave.isConnected)obs.disconnect();else draw()});obs.observe(query('.listenPlot'));
 draw()
}else{
 const panel=query('.localClip');
 if(panel)bindLocal32(panel,t,()=>{
  const opened=reveal;
  listenAt(el,id,story);
  if(opened)query('.reveal')?.click();
  query('.listen')?.focus({preventScroll:true});
 });
}

function questions(){
 const item=db[ids[index]];
 const info='<span class="micro">'+esc(item.id)+'</span>';
 if(story&&step==='listen'){
 box.innerHTML='<h4>A run of falling dominoes.</h4><p>Listen for the first impact, the rush of clicks and the last tile settling. You’ll make three judgments from the same six seconds.</p><button class="btn primary begin">'+(begun?'Try it yourself':ico('play',15)+'Listen now')+'</button><p class="quiet">The layout stays hidden until you reveal the answer.</p>';
 query('.begin').onclick=()=>{if(!begun)start(true);else{step='infer';questions()}};return}
 if(reveal){
 box.innerHTML=(story?'':'<span class="micro">'+'Answer explanation'+'</span>')+'<h4>'+(story?'Three branches, one start.':current?'Reference answer':esc(item.title))+'</h4>'+ids.map((key,i)=>'<div class="resultLine"><span>'+(story?['Branches','Near to far','Finish order'][i]:current?'':'Reference answer')+'</span><strong>'+esc(db[key].answer)+'</strong>'+(attempt[i]?'<small>Your answer · '+esc(attempt[i])+'<br>'+compare(db[key],attempt[i])+'</small>':'')+'</div>').join('')+'<div class="reviewActions">'+(story?'<button class="btn primary closerLook">'+ico('play',14)+'Compare finishes</button>':'')+'<button class="textlink again">Try again</button></div>';if(story)query('.closerLook').onclick=jumpFinish;
 if(typeof displayOutcomes==='function') query('.reviewActions').insertAdjacentHTML('beforebegin',ids.map(key=>displayOutcomes(key,story)).join(''));
 query('.again').onclick=()=>{cancelVideoWait();finishRange();renderFinish=null;reveal=false;begun=false;step=story?'listen':'infer';done=false;index=0;attempt=ids.map(()=> '');ids.forEach(k=>{attempts.delete(k);drafts.delete(k)});if(seek){if(desk===media){audio.pause();audio.currentTime=0}at=0;tiles.hidden=true;wave.hidden=false;query('.modeHint').textContent='Practice playback · Original speed is 1×';draw()}solution.innerHTML='';questions()};return}
 if(done){box.innerHTML='<h4>Ready to check?</h4>'+ids.map((k,i)=>'<div class="resultLine"><span>'+db[k].title+'</span><strong>'+esc(attempt[i]||'Skipped')+'</strong></div>').join('')+'<div class="buttons"><button class="btn primary reveal">Reveal answer</button><button class="textlink revise">Edit answers</button></div>';
 query('.revise').onclick=()=>{done=false;index=0;questions()};query('.reveal').onclick=showAnswer;return}
 const hint=rangeInfo(item);
 const prompt=current?catalogQuestion(item):
  '<p>'+esc(item.prompt.replace(/^Play the .*?input\.mp4.*?(?:Keep listening after the video ends\.|Continue listening after the video ends\.|then keep listening\.)\s*/,'').replace(/\*\*/g,''))+'</p>';
 box.innerHTML=(current?'<div class="answerHead31"><h4>Try it yourself</h4><button type="button" class="textlink reveal">Reveal answer</button></div>':info+'<h4>'+(story?'Question '+(index+1)+' of 3':'Try it yourself')+'</h4>')+prompt+(hint?'<p class="quiet">'+esc(hint)+'</p>':'')+(t.n===95?'<div class="choicePair"><button data-choice="A">Clip A</button><button data-choice="B">Clip B</button></div>':'')+'<form class="try"><textarea aria-label="Your answer" rows="'+(item.n===80?5:2)+'" placeholder="Your answer">'+esc(attempt[index])+'</textarea><div class="buttons"><button type="submit" class="btn primary">'+(story?(index===2?'Submit answers':'Next question'):'Submit answer')+'</button>'+(story?(index?'<button type="button" class="textlink prevQ">Previous</button>':'')+'<button type="button" class="textlink skipQ">Skip</button>':current?'':'<button type="button" class="textlink reveal">Reveal answer</button>')+'</div><div class="quiet feedback" role="status"></div></form>';
 const input=query('textarea');
 if(current){
  if(Array.isArray(item.rule?.answer)){input.placeholder='Your answer as a JSON array';input.rows=3}
  if(typeof item.rule?.answer==='number'){input.placeholder='Your answer';input.inputMode='decimal'}
 }
 $$('.choicePair button',box).forEach(b=>b.onclick=()=>{input.value=b.dataset.choice;input.oninput();$$('.choicePair button',box).forEach(btn=>btn.setAttribute('aria-pressed',btn===b))});
 if(story&&index)query('.prevQ').onclick=()=>{index--;questions()};
 if(story){input.placeholder=['Number of branches','Counts from near to far','From first to last'][index];if(index===0)input.inputMode='numeric'}
 input.oninput=()=>{attempt[index]=item.id==='comm-keyboard-text-002'?input.value:input.value.trim();drafts.set(item.i,attempt[index]);query('.feedback').textContent=''};
 function next(){drafts.delete(item.i);attempts.set(item.i,attempt[index]);if(story){if(index<2)index++;else done=true;questions()}else{query('.feedback').textContent='Answer recorded locally. Reveal the reference when ready.';query('.try .primary').textContent='Update answer'}}
 query('form').onsubmit=e=>{e.preventDefault();if(!attempt[index]){query('.feedback').textContent='Enter your answer first.';input.focus();return}next()};
 if(story)query('.skipQ').onclick=()=>{attempt[index]='';next()};else query('.reveal').onclick=showAnswer
}
function showAnswer(){
 reveal=true;questions();if(story){const startEl=(innerWidth>920&&innerHeight>=610)?query('h3'):query('.deck');if(startEl.getBoundingClientRect().top<navHeight()+2||query('.listenPlot').getBoundingClientRect().bottom>innerHeight)startEl.scrollIntoView({block:'start',behavior:'instant'});wave.hidden=true;tiles.hidden=false;query('.modeHint').textContent='Teaching model · Motion between source frames is interpolated.';}
 const timeline=story?'':(t.ev||[]).map((n,j)=>'<button class="evButton" data-frame="'+j+'" aria-label="View evidence frame '+(j+1)+'"><img loading="lazy" src="'+(t.extra?aleRoot+'v6-':aleRoot+'media/')+t.n+'-ev'+(j+1)+'.jpg" alt="Source frame '+(j+1)+'"><span>'+n.toFixed(2)+' s</span></button>').join('');
 const windows=(t.windows||[]).map(pair=>pair.map(v=>Number(v.toFixed(3))).join('–')+' s').join('  /  ');
 solution.innerHTML='<div class="explanation"><div><div class="kicker">Evidence &amp; explanation</div><h4>'+(story?'The same six seconds of sound can reveal structure, quantity, and motion.':'How to check the answer')+'</h4></div><div>'+ids.map(k=>'<p>'+esc(db[k].detail|| (current?'The reference answer is from the task’s scoring file. See Task details for the full instructions.':'The recorded result is taken from the task’s reference file. Review the original source intervals and verification notes alongside the scoring rule.'))+'</p>').join('')+(t.exp?'<p class="warning">Exploratory task. The outcome can be verified, but the sound alone may allow more than one plausible explanation.</p>':'')+(windows?'<p class="quiet">Source intervals · '+esc(windows)+'</p>':'')+ids.map(k=>link('Check '+db[k].id,aleRoot+'tasks/?task='+encodeURIComponent(db[k].id))).join(' ')+'</div></div>'+(timeline?'<p class="micro">Original evidence frames · Source time</p><div class="frames">'+timeline+'</div><div class="enlarged" hidden></div>':'');
 if(story){
   solution.insertAdjacentHTML('afterbegin',compareFramesHTML());
   renderFinish=makeFinish(query('.finishLab'),tiles,localSeek,()=>rangePlay(3.34,4.34,'finish',.25),launchAll);
   launchAll();draw()
 }
 if(t.n===76)renderBraille(solution,t.answer);
 if(t.n===71)renderGrid(solution,t);
 $$('.evButton',solution).forEach(b=>b.onclick=()=>{let i=+b.dataset.frame,pic=query('.enlarged');seekFrame(i);
 pic.hidden=false;pic.innerHTML='<button class="circle" aria-label="Collapse frame">'+ico('close',17)+'</button><img src="'+(t.extra?aleRoot+'v6-':aleRoot+'media/')+t.n+'-ev'+(i+1)+'.jpg" alt="Evidence at '+t.ev[i]+' seconds">';$('button',pic).onclick=()=>{pic.hidden=true};pic.scrollIntoView({block:'nearest'})});
 if(!story&&seek)draw();if(!story&&box.getBoundingClientRect().top<Math.max(navHeight(),modal.getBoundingClientRect().top+80))box.scrollIntoView({block:'start',behavior:'instant'})
}
questions();
}
function clearDesk(){audio.pause();if(desk){desk.stop();desk=null}sourceID=-1}
function openTask(i,pool=[]){
 state.stopSignal?.();
 clearDesk();openDialog('Task · '+db[i].id,'<div class="experience" id="inside"></div>');
 let place=pool.indexOf(i);
 const host=$('#inside');
 const render=(key)=>{
   $('#modalTitle').textContent='Task · '+db[key].id;
   listenAt(host,key);
   if(dominoIDs.includes(key)&&dominoIDs.every(j=>db[j]?.files.length)){
    let line=document.createElement('button');line.className='textlink groupStory';line.textContent='Try all three questions with this recording';
    line.onclick=()=>{clearDesk();listenAt(host,dominoIDs[0],true);$('#modalTitle').textContent='Three questions · Dominoes';modal.scrollTop=0};
    $('.taskHead',host).after(line)
   }
   modal.scrollTop=0
 };
 render(i);
 if(pool.length<2||place<0)return;
 const control=document.createElement('div');control.className='modalBrowse';
 control.innerHTML='<button class="circle" title="Previous task" aria-label="Previous matched task">'+ico('left',14)+'</button><span aria-live="polite"></span><button class="circle" title="Next task" aria-label="Next matched task">'+ico('right',14)+'</button>';
 $('#close').before(control);
 const label=()=>$('span',control).textContent=(place+1)+' / '+pool.length;label();
 $$('button',control).forEach((b,j)=>b.onclick=()=>{
  place=(place+(j?1:-1)+pool.length)%pool.length;
  clearDesk();render(pool[place]);label()
 })
}

$('#theme').addEventListener('click',()=>{if(desk)desk.sync();else window.dispatchEvent(new Event('resize'))});

// Practice checker for the 59 additions. Model-run scores use the repository verifiers.
function checkCatalogAnswer(t, input) {
  const r=t.rule, target=r.answer, s=String(input??'').trim();
  if(!s || s.length>16384) return null;
  const strict = /^(?:phys-gold-impact|bio-watermelon-ripeness|ind-(?:tap-map|gear-motion|train-impact)|geo-|music-missing-performer|forensics-box-cushioning|daily-(?:jar-contents|speaker-posture))/.test(t.id) || r.normalization==='strict';
  const decimal = Symbol();
  let given;
  try {
    if(typeof target==='string' && !/^["\[{]/.test(s)) given=s;
    else {
      // Only arrays and primitives can appear inside the optional {"answer": ...} wrapper.
      if(s[0]==='{' && (!/^\{\s*"answer"\s*:/.test(s) ||
        !/^\{\s*_\s*:[^:{}]*\}$/.test(s.replace(/"(?:[^"\\]|\\.)*"/g,'_'))))return null;
      given=JSON.parse(s,(_,v,ctx)=>typeof v==='number' && ctx?.source && /[.eE]/.test(ctx.source)
        ? {[decimal]:v}:v);
      if(s[0]==='{') given=given.answer;
    }
  } catch {return null}
  const number=v=>v?.[decimal]??v;
  function clean(v) {
    if(strict)return v;
    const a=v.trim().replace(/\s+/g,' ').replace(/’/g,"'").toLowerCase();
    return ['word','phrase'].includes(r.normalization)?a.replace(/[.,!?。！？，]+$/u,'').trim():a;
  }
  function same(x,y,index,depth=0){
    if(depth===1 && r.unscored_indices?.includes(index))return [null,'N','NE','E','SE','S','SW','W','NW'].includes(x);
    if(Array.isArray(y)) {
      if(!Array.isArray(x)||x.length!==y.length)return false;
      if(r.unordered || (depth===1 && r.unordered_groups?.includes(index))){
        const remaining=y.map((v,i)=>({v,i}));
        return x.every(a=>{
          const matched=remaining.findIndex(({v,i})=>same(a,v,i,depth+1));
          if(matched<0)return false;
          remaining.splice(matched,1);
          return true;
        });
      }
      return y.every((v,i)=>same(x[i],v,i,depth+1));
    }
    if(typeof y==='string') {
      if(typeof x!=='string')return false;
      const choices=[y,...(depth===0?r.aliases||[]:r.labels?.[index]||[])];
      return choices.some(z=>clean(x)===clean(z));
    }
    if(typeof y!=='number')return x===y;
    const tol=depth===0?r.tolerance:depth===1?r.axis_tolerances?.[index]:
      (r.period_tolerance_s && depth===2 && (index===1||index===2)?r.period_tolerance_s:undefined);
    if(tol===undefined)return Number.isInteger(x)&&x===y;
    const n=number(x);
    // The reference values use at most six decimal places. Round the endpoints once.
    return Number.isFinite(n) && n>=+(y-tol).toFixed(9) && n<=+(y+tol).toFixed(9);
  }
  if(!same(given,target))return false;
  return !r.period_tolerance_s || number(given[0][1])<number(given[0][2]);
}

function localWave32(buffer){
 const channels=Array.from({length:buffer.numberOfChannels},(_,i)=>buffer.getChannelData(i));
 const peaks=Array.from({length:180},(_,i)=>{
  const start=Math.floor(i*buffer.length/180),end=Math.floor((i+1)*buffer.length/180);
  let v=0;
  for(const ch of channels)for(let j=start;j<end;j++)v=Math.max(v,Math.abs(ch[j]));
  return v
 });
 const max=Math.max(...peaks)||1;
 return peaks.map(v=>Math.round((v/max)**.57*99))
}
function localPanel32(t){
 return '<div class="localClip"><h4>Play the original recording</h4>'+
  '<p>Drop the '+esc(dur(t))+' WAV here or choose it from your task folder. It stays in this tab.</p>'+
  '<code>tasks/'+esc(t.id)+'/environment/assets/input.wav</code>'+
  '<button class="btn pickWav32" type="button">Choose recording</button><input type="file" accept=".wav,audio/wav,audio/x-wav" hidden>'+
  '<p class="checkFile" role="status">You can reveal the answer without a recording.</p></div>';
}
function bindLocal32(panel,t,ready){
 const input=panel.querySelector('input'),message=panel.querySelector('.checkFile');
 let request=0;
 async function load(file){
  if(!file)return;
  const serial=++request;
  const valid=()=>input.isConnected&&serial===request;
  const notify=s=>{if(valid())message.textContent=s};
  const mismatch='This file does not match this task. Choose the original input.wav from the folder above.';
  if(!t.sha||file.size!==t.dur*192000+44){notify(mismatch);return}
  notify('Checking the recording…');
  if(!globalThis.crypto?.subtle){notify('Use HTTPS to verify this recording.');return}
  let raw;
  try{
   const bytes=await file.arrayBuffer();
   if(!valid())return;
   const digest=await crypto.subtle.digest('SHA-256',bytes);
   if(!valid())return;
   if(Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')!==t.sha){notify(mismatch);return}
   const context=new OfflineAudioContext(2,48000,48000);
   raw=await context.decodeAudioData(bytes);
   if(!valid())return;
   if(raw.numberOfChannels!==2||Math.abs(raw.duration-t.dur)>.05){notify(mismatch);return}
  }catch{notify('Could not open this recording. Choose the original WAV and try again.');return}
  t.p=localWave32(raw);
  recordings.set(t.i,raw);
  ready();
  document.dispatchEvent(new CustomEvent('ale-recording-ready',{detail:t.i}));
 }
 panel.querySelector('.pickWav32').onclick=()=>input.click();
 input.onchange=()=>{const file=input.files[0];input.value='';load(file)};
 panel.ondragover=e=>{e.preventDefault();e.dataTransfer.dropEffect='copy';panel.classList.add('drop32')};
 panel.ondragleave=e=>{if(!panel.contains(e.relatedTarget))panel.classList.remove('drop32')};
 panel.ondrop=e=>{e.preventDefault();panel.classList.remove('drop32');load(e.dataTransfer.files[0])};
}

// Practice grading for the nine rules changed in ec53e6e. Other tasks retain their original graders.
function check32(t, value) {
  const id = t.id;
  const kind = {
    'bio-chopper-pair-001': 'letters',
    'comm-keyboard-text-002': 'word',
    'daily-jar-contents-001': 'jars',
    'daily-jar-contents-002': 'jars',
    'daily-loading-crew-003': 'sack',
    'daily-loading-crew-004': 'bricks',
    'forensics-tree-fall-001': 'tree',
    'geo-metro-identify-001': 'metro',
    'sport-skating-motion-002': 'skating'
  }[id];
  if (typeof kind !== 'string') return undefined;
  const rule = t.rule, key = rule.answer;
  let answer = value;
  if (typeof value === 'string') {
    if (!value.trim() || value.length > 16384) return null;
    const s = value.trim();
    if (/^[[{"]/.test(s)) {
      // The website accepts plain fields and the benchmark's single-field submission.
      if (s.startsWith('{') && (!/^\{\s*"answer"\s*:/.test(s) ||
          !/^\{\s*_\s*:[^:{}]*\}$/.test(s.replace(/"(?:[^"\\]|\\.)*"/g, '_')))) return null;
      try {
        const data = JSON.parse(s);
        answer = s.startsWith('{') ? data.answer : data;
      } catch { return null; }
    } else if (Array.isArray(key)) {
      if (kind === 'letters' || kind === 'jars') return null;
      answer = s.split(',').map(field => field.trim());
    }
  }
  function clean(str) {
    let text = str.toLowerCase().replace(/ſ/g, 's').replace(/ß/g, 'ss')
      .replace(/[\p{White_Space}\u001c-\u001f]+/gu, ' ').replace(/^ | $/g, '').replace(/’/g, "'");
    if (rule.normalization === 'phrase') text = text.replace(/[.,!?。！？，]+$/u, '').trim();
    if (kind === 'sack') return text.replace(/^the /, '');
    if (kind === 'bricks') return text.replace(/ the bricks/g, ' bricks');
    return text;
  }
  if (kind === 'word') {
    if (typeof answer !== 'string') return null;
    return /^[\x00-\x7f]+$/.test(answer) && answer.toLowerCase() === key;
  }
  if (kind === 'tree') {
    if (typeof answer !== 'string') return null;
    const line = clean(answer);
    if ([key, ...rule.aliases].some(label => clean(label) === line)) return true;
    const intro = '(?:(?:next|then|soon|i think|i predict|the sound of) )?';
    const subject = '(?:(?:a|the|one) )?(?:(?:large|big|tall|old|whole|entire) )?(?:tree(?: trunk)?|trunk)';
    const future = '(?:(?:will|is about to|is going to|is|has|was|starts to|begins to|may|might|could) )?';
    const breaking = '(?:(?:snaps?|snapping|breaks?|breaking|splits?|splitting) (?:and |then |and then ))?';
    const motion = '(?:(?:fall|falls|falling|fallen|fell|topple|topples|toppling|toppled|collapse|collapses|collapsing|crash|crashes|crashing|come crashing|comes crashing)(?: down| over)?|(?:comes?|coming|came) down)';
    return new RegExp('^' + intro + subject + ' ' + future + '(?:suddenly )?' + breaking + motion + '(?: to (?:the )?ground)?$').test(line);
  }
  if (!Array.isArray(answer) || answer.length !== key.length ||
      !answer.every(field => typeof field === 'string')) return null;
  if (kind === 'letters') return answer.every((field,i) => /^[a-zA-Z]$/.test(field) && field.toUpperCase() === key[i]);
  if (kind === 'skating' || kind === 'jars') {
    if (rule.unordered) return new Set(answer).size === key.length && answer.every(field => key.includes(field));
    return answer.every((field,i) => field === key[i]);
  }
  // Keep each role's aliases tied to its original index, even in unordered answers.
  const remaining = key.map((field,i) => [field, ...(rule.labels[i] || [])].map(clean));
  return answer.every((field,i) => {
    const text = clean(field);
    if (!rule.unordered) return remaining[i].includes(text);
    const pos = remaining.findIndex(labels => labels.includes(text));
    if (pos < 0) return false;
    remaining.splice(pos, 1);
    return true;
  });
}

