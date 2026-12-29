'use strict';
// Enable the project links only when the benchmark repository is public.
const projectRepo={url:'https://github.com/audio-last-exam/audio-last-exam',published:false};
const keys=Object.keys(domains),examples=[6,15,22,30,44,46,66,75,83,86,95];
const coreColors=['#1d6be0','#008d82','#b47a2a'],cat=t=>t.exp?'Exploratory':'Standard',mod=t=>t.files.length===1?'Audio only':t.visual?'Audio + video':'Audio + image',dur=t=>Number(t.dur.toFixed(3))+' s',link=(s,url)=>'<a class="textlink" target="_blank" rel="noreferrer" href="'+url+'">'+s+'</a>',snapURL=()=>projectRepo.url+'/tree/'+revisions[state.rev],opt=(k,n)=>'<option value="'+k+'">'+esc(n)+'</option>',opts=obj=>Object.entries(obj).map(([k,v])=>opt(k,v)).join(''),listOf=(a,f)=>a.filter(f).length;
const explain=['Pick out a brief impact, a faint signal or a subtle change in timing.','Follow several sources at once, count rapid events or connect sounds minutes apart.','Infer an action, an object or a layout from the pattern of sound.'];
const dataset=db;
let activeSet=new Set(),pageNum=0;
const modal=$('#modal'),body=$('#dialogBody');
function openDialog(label,layout){state.stopFilm?.();state.stopSignal?.();if(!audio.paused)audio.pause();$('#modalTitle').textContent=label;body.innerHTML=layout;modal.showModal();modal.scrollTop=0;document.documentElement.classList.add('locked')}
$('#close').onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left||e.target===modal&&e.clientX>modal.getBoundingClientRect().right)modal.close()};modal.onclose=()=>{if(desk&&body.contains(desk.el)){audio.pause();desk.stop();desk=null;sourceID=-1}body.innerHTML='';$('.modalBrowse')?.remove();document.documentElement.classList.remove('locked')};
function protocol(){
let std=listOf(dataset,t=>!t.exp);
const steps=[['Audio input','48 kHz stereo','M3 20v8m5-17v25m5-31v38m5-25v12m5-22v32m5-36v40m5-29v18m5-23v28m5-18v8'],['Analysis','Offline workspace','M5 14l19-10 19 10-19 10zM5 24l19 10 19-10M5 34l19 10 19-10'],['Submission','JSON answer','M17 5h-4Q9 5 9 11v7q0 6-6 6 6 0 6 6v7q0 6 6 6h2M31 5h4q4 0 4 6v7q0 6 6 6-6 0-6 6v7q0 6-6 6h-2M19 24h1m4 0h1m4 0h1'],['Verification','Independent rules','M38 20a16 16 0 1 1-32 0 16 16 0 1 1 32 0ZM34 32l10 11M14 21l6 6 10-12'],['Result','Pass or fail','M5 4h38v40H5zM5 24h38M13 13l4 4 7-8m-10 21 7 7m0-7-7 7M30 14h7m-7 20h7']];
if($('.pipeline'))$('.pipeline').innerHTML=steps.map(([name,body,path])=>'<div><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="'+path+'"/></svg><strong>'+name+'</strong><span>'+body+'</span></div>').join('');
const sections=[
 ['What can a model access?','Under Harbor task schema 1.4, the model works offline with the prompt and input files. Every task includes 48 kHz, 16-bit stereo PCM audio. Four tasks include images or a diagram. Eleven include synchronized silent video. In some clips, the picture ends before the audio.'],
 ['How is an answer graded?','The model writes a JSON object with one answer field to /workspace/answer.json. A verifier checks each required value, its order and the allowed tolerances. Missing or invalid answers score zero. Practice answers here do not affect the leaderboard.'],
 ['Why report two task types?','The '+std+' standard tasks and '+(dataset.length-std)+' exploratory tasks are scored separately. An exploratory task has a documented outcome, but the recording may support several plausible answers.'],
 ['How are answers verified?','Reviewers check original recordings against evidence frames, instrument readings and independent records. Tasks that share a source stay in the same split.'],
 ['Do the models outperform people?','This study compares model runs. Establishing a consistent advantage over trained listeners requires the same inputs, tools, replay limits and time budget for both groups.']
];
$('#methods').innerHTML=sections.map(([q,a],i)=>'<details '+(i||!$('.pipeline')?'':'open')+'><summary>'+q+'</summary><p>'+a+'</p></details>').join('');
const rules=$$('#methods details');
rules[1].id='verification';
if($('.pipeline'))$('#spec').onclick=()=>{rules[1].open=rules[3].open=true};
renderProjectLinks();
}
function renderProjectLinks(){
 const {url,published}=projectRepo;
 const github=$('#github');
 if(github&&published){
  const a=document.createElement('a');
  a.className='btn';a.href=url;a.target='_blank';a.rel='noreferrer';
  a.append(github.firstElementChild,'GitHub');
  github.replaceWith(a);
 }
 const pending=label=>'<span class="soonContact" aria-disabled="true">'+label+' <span class="soon">(Coming soon)</span></span>';
 const resources=$('.resources');
 if(resources){
  const actions=[['Paper',''],['GitHub',''],['Contribute a Task','/issues/new?title=Task%20proposal'],['Report an Issue','/issues/new']];
  resources.innerHTML=published?actions.map(([label,path])=>link(label,url+path)).join(''):'<span class="soonContact">Paper &amp; GitHub <span class="soon">(Coming soon)</span></span>';
 }
}

const file13=f=>'media/'+f;
function openLibrary(params={}){const query=new URLSearchParams(params).toString();location.href='tasks.html'+(query?'?'+query:'')}
Object.assign(paths,{detail:'M3 12h3l2-5 3 10 3-13 3 12 2-4h2M4 5v2M20 5v2',tracks:'M2 8h5l2-4 3 8 2-4h8M2 17h5l2-3 3 6 3-6 2 3h5',layers:'M2 7l10-5 10 5 10-5-10-5M2 12l10 5 10-5M2 17l10 5 10-5'});
const filmClock=x=>Math.floor(x/60)+':'+digits(Math.floor(x%60));
function navHeight(){return $('header').offsetHeight-1}
if(document.body.classList.contains('protocolOnly'))protocol();
document.querySelector('#theme').addEventListener('click',()=>{try{localStorage.setItem('ale-theme13',state.dark?'dark':'light')}catch{}});
try{if(localStorage.getItem('ale-theme13')==='dark'&&!state.dark)document.querySelector('#theme').click()}catch{}
