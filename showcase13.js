'use strict';
(()=>{
 const items=[
 {file:'sensitivity',name:'Badminton',duration:36.3,question:'Which shots belong to the camera wearer?',intro:'In a doubles rally, a racket close to the microphone can leave a short swish before impact. Ignore the serve.',text:'The swish just before an impact can help distinguish a player from their teammate. How small a cue can a listener pick out?',cues:[[0,'Meet the doubles team'],[5.2,'Listen to the rally'],[10.45,'Separate the two teams'],[17.99,'Check for a swish'],[31,'Watch the replay']],test:'How many returns did the player wearing the camera make? Exclude the serve.',answer:'Two. The teammate made the first return. A short swish precedes each of the camera wearer’s two hits.',label:'Demonstration · sport-badminton-contact-002',end:10.4},
 {file:'capacity',name:'Bells',duration:14.5,question:'How many bells are ringing?',intro:'The bag moves several times. A single bell can ring more than once. Follow the frequencies that rise and fade together.',text:'Several bells can sound at once. Can we track each one across repeated shakes of the same bag?',cues:[[0,'Listen to the bag'],[6.1,'Find related frequencies'],[8.4,'Follow each pair'],[12,'Look inside the bag']],test:'Count the bells inside the bag. Give one number.',answer:'Four bells. Each produces a pair of related frequencies. The final shot confirms the count.',label:'daily-bag-count-001',task:94,end:5.9},
 {file:'decoding',name:'Hidden maze',duration:52.7,question:'Can you map a maze by sound?',intro:'A steel ball rolls through the walls of a wooden box. Use the sounds of its turns and the size of the box to narrow the possible routes.',text:'Several routes can produce the same sequence of impacts. Which layout fits both the recording and the dimensions of the box?',cues:[[0,'Inspect the box'],[9.2,'Follow the steel ball'],[14.6,'Compare possible paths'],[31,'Test the combinations'],[45.8,'Unfold the maze']],test:'The six sounds admit 3, 2, 2, 4, 2 and 3 candidate paths. How many combinations are possible before checking the box dimensions?',answer:'288 combinations. The dimensions and connections narrow these choices to one matching set. The benchmark asks for the full wall layout.',label:'game-maze-route-001 · Guided example',task:71,end:30.7}
 ];
 const host=$('#exhibit'),modes=$('#demoModes'),answers=['','',''];let film,idx=0;
 modes.innerHTML=caps.map((v,i)=>`<button data-mode="${i}">${ico(['detail','tracks','layers'][i],20)}${v}</button>`).join('');
 function show(k){
  film?.pause();idx=k;const item=items[k];if(!item)return;
  $$('#demoModes button').forEach((b,j)=>b.setAttribute('aria-pressed',j===k));
  if($('#exampleLink'))$('#exampleLink').textContent=item.text;
  host.innerHTML=`<div class="filmLayout">
   <div class="screenSide">
    <div class="filmBox">
     <video controls playsinline preload="metadata" aria-label="${item.name} walkthrough" poster="media/${item.file}.jpg" src="media/${item.file}.mp4"></video>
     <button class="filmStart" aria-label="Play ${item.name} walkthrough">${ico('play',25)}</button>
    </div>
    <div class="shortFilms" role="group" aria-label="Walkthroughs">${items.map((t,i)=>`<button data-switch="${i}" aria-pressed="${i===k}"><span><img src="media/${t.file}.jpg" alt=""><small>${filmClock(Math.round(t.duration))}</small></span>${t.name}</button>`).join('')}</div>
   </div>
   <div class="guide">
    <div class="guideTabs"><button aria-pressed="true">${ico('play',13)} Walkthrough</button><button aria-pressed="false">${ico('tiles',14)} Try it yourself</button></div>
    <h3>${item.question}</h3>
    <div class="steps"><div class="cueList">${item.cues.map(([a,b],i)=>`<button data-jump="${i}"><i></i><span>${b}</span><time>${a.toFixed(1)}s</time>${ico('right',13)}</button>`).join('')}</div><p>${item.intro}</p></div>
    <div class="practice" hidden><p>${item.test}</p><button class="listenExcerpt textlink">${ico('play',12)} Replay the question</button><input aria-label="Your answer" placeholder="Your answer" value="${esc(answers[k])}"><button class="btn primary showSolution">Reveal answer</button><p class="filmSolution" hidden>${item.answer}</p></div>
    ${item.task!=null?`<a class="filmCredit" href="tasks.html?task=${db[item.task].id}">Open benchmark task ↗</a>`:'<span class="filmCredit">'+item.label+'</span>'}
   </div></div>`;
  const q=s=>host.querySelector(s),v=film=q('video'),btn=q('.filmStart'),guided=q('.steps'),test=q('.practice'),cues=$$('.cueList button',host);
  let quiz=false;
  function playHere(start){if(start!=null)v.currentTime=start;v.play().catch(e=>{if(e.name!=='AbortError')note('Use the video controls to resume playback.')})}
  function update(){
   if(v!==film)return;
   if(quiz&&v.currentTime>=item.end&&!v.paused){v.pause();v.currentTime=0}
   const cur=Math.max(0,item.cues.findLastIndex(([a])=>v.currentTime>=a-.01));
   cues.forEach((b,j)=>b.setAttribute('aria-current',cur===j?'step':'false'));
   btn.hidden=!v.paused||v.currentTime>.01&&!v.ended;
   if(!desk||audio.paused){$('#soundText').textContent=v.paused||v.muted?'Sound off':'Sound on';$('#sound').setAttribute('aria-pressed',!v.paused&&!v.muted)}
  }
  btn.onclick=()=>playHere(0);cues.forEach((b,j)=>b.onclick=()=>playHere(item.cues[j][0]));
  v.onplay=()=>{state.stopSignal?.();if(!audio.paused)audio.pause();update()};
  v.onpause=v.ontimeupdate=v.onvolumechange=v.onseeked=v.onended=update;
  $$('.guideTabs button',host).forEach((b,j)=>b.onclick=()=>{
    quiz=!!j;guided.hidden=quiz;test.hidden=!quiz;
    $$('.guideTabs button',host).forEach(c=>c.setAttribute('aria-pressed',b===c));
    if(quiz){v.pause();v.currentTime=0;update()}
  });
  q('.listenExcerpt').onclick=()=>playHere(0);
  q('.practice input').oninput=e=>answers[k]=e.target.value;
  q('.showSolution').onclick=e=>{let a=q('.filmSolution');a.hidden=!a.hidden;e.currentTarget.textContent=a.hidden?'Reveal answer':'Hide answer'};
  $$('.shortFilms button',host).forEach((b,j)=>b.onclick=()=>switchTo(j));update()
 }
 function switchTo(k){
   if(idx===k)return;
   if(document.body.classList.contains('walkPage'))history.replaceState(null,'','?film='+items[k].file);
   show(k);
 }
 modes.onclick=e=>{let b=e.target.closest('button');if(b)switchTo(+b.dataset.mode)};
 show(Math.max(0,items.findIndex(t=>t.file===new URLSearchParams(location.search).get('film'))));
 state.stopFilm=()=>film?.pause();
 state.startShowcase=()=>{if(film.paused)film.play().catch(()=>{});else film.pause()};
 const fallback=$('#sound').onclick;
 $('#sound').onclick=()=>{if(!film.paused){if(film.muted)film.muted=false;else film.pause()}else fallback()};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)film.pause()});
})();
