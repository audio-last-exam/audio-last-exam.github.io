'use strict';
(()=>{
$('#particles').addEventListener('click',e=>{let b=e.target.closest('[data-task]');if(!b)return;let pool=dataset.filter(t=>[...activeSet].every(k=>t.caps.includes(k))).map(t=>t.i);openTask(+b.dataset.task,pool)});
// Exact capability combinations partition the 108 tasks. A mark opens its
// original task. Subskill views can repeat a task, counts always use IDs.
const plot=$('#plot'),tip=$('#tip'),dotsEl=$('#particles'),groupEl=$('#groups');
const fits=t=>[...activeSet].every(k=>t.caps.includes(k));
const groupElInput=$('#group');
function chooseSet(){
 const subset=dataset.filter(fits);
 $$('#summary .legend').forEach((el,i)=>el.setAttribute('aria-pressed',activeSet.has(i)));
 $('#clearCap').hidden=!activeSet.size;
 $('#matchList').textContent='Browse '+subset.length+(activeSet.size?' matching':'')+' tasks';
 $('#matchList').disabled=!subset.length;
 arrange()
}
$('#matchList').onclick=()=>{openLibrary(activeSet.size?{caps:[...activeSet].sort().join(',')}:{group:'all'})};
function distribution(){
 const n=dataset.length,totals=[1,2,3].map(k=>dataset.filter(t=>t.caps.length===k).length),multi=totals[1]+totals[2];
 $('#summary').innerHTML='<div class="big">'+(multi*100/n).toFixed(1)+'<em>%</em></div><p>'+multi+' of '+n+' tasks require at least two skills.</p>'+
 '<div class="scopeHeading">Filter by skill<button class="textlink" id="clearCap" hidden>Clear</button></div>'+
 '<div class="choices">'+caps.map((name,i)=>'<button class="legend" style="--color:var(--c'+i+')" aria-pressed="false"><i></i>'+name+'<b>'+dataset.filter(t=>t.caps.includes(i)).length+'</b></button>').join('')+'</div>';
 $$('#summary .legend').forEach((el,i)=>el.onclick=()=>{if(activeSet.has(i))activeSet.delete(i);else activeSet.add(i);chooseSet()});
 $('#clearCap').onclick=()=>{activeSet.clear();chooseSet();};
 tip.setAttribute('role','tooltip');
 $('#matchList').setAttribute('aria-live','polite');
 groupElInput.onchange=arrange;chooseSet()
}
function barsFor(mode){
 let list=[];
 function add(name,test,ink,short=name){
   const tasks=dataset.filter(test);
   if(tasks.length)list.push({name,short,tasks,ink,count:tasks.filter(fits).length});
 }
 if(!mode){
   const masks=[...new Set(dataset.map(t=>t.caps.join('')))];
   for(const mask of masks){
     const parts=[...mask].map(Number),n=parts.length;
     const name=n===3?'All three':n===1?caps[parts[0]]+' only':parts.map(k=>caps[k]).join(' + ');
     const ink=n===1?'var(--c'+parts[0]+')':'linear-gradient(to bottom,'+parts.map((k,j)=>'var(--c'+k+') '+(100*j/n)+'% '+(100*(j+1)/n)+'%').join(',')+')';
     add(name,t=>t.caps.join('')===mask,ink)
   }
 }else if(mode===1){
   const labels=['Physical sciences','Clinical medicine','Biology & food','Manufacturing','Architecture & Earth','Competitive sports','Games & puzzles','Music & acoustics','Language & HCI','Safety & forensics','Daily life'];
   keys.forEach((key,i)=>add(domains[key],t=>t.dom===key,'var(--c0)',labels[i]))
 }else if(mode===2){
   const labels=['Brief transients','Spatial differences','Timing differences','Acoustic differences','Masked signals','Long-range links','Multiple sources','Dense events','Physical reasoning','Domain knowledge','Behavior','Spatial layout'];
   Object.keys(tags).forEach((key,i)=>add(tags[key],t=>t.tags.includes(key),'var(--c'+(+key[0]-1)+')',labels[i]))
 }else{
   for(const exp of [false,true])add(exp?'Exploratory':'Standard',t=>t.exp===exp,exp?'var(--c1)':'var(--c0)')
 }
 return list.sort((a,b)=>b.tasks.length-a.tasks.length)
}
function arrange(){
 tip.hidden=true;
 const mode=groupElInput.selectedIndex,series=barsFor(mode),limit=Math.max(...series.map(r=>r.tasks.length));
 plot.dataset.mode=String(mode);
 $('.picker20').textContent=groupElInput.selectedOptions[0].textContent;
 $('#count20').textContent=activeSet.size?'Matching tasks':'Tasks';
 rememberView();
 dotsEl.innerHTML=series.map((row,ix)=>{
  const slots=row.tasks.slice().sort((a,b)=>Number(fits(b))-Number(fits(a)));
  return '<div class="band'+(!row.count?' quiet':'')+'" style="--pigment:'+row.ink+'"><span class="bandName" title="'+esc(row.name)+'">'+esc(row.short)+'</span>'+
   '<div class="ruler" role="group" aria-label="'+esc(row.name)+'"><div style="width:'+(slots.length/limit*100)+'%">'+
   slots.map((t,i)=>'<button data-task="'+t.i+'" class="'+(fits(t)?'':'dim')+'" aria-label="'+esc(t.title)+'" '+(!fits(t)?'disabled':i?'tabindex="-1"':'')+'></button>').join('')+
   '</div></div><strong>'+row.count+'</strong></div>'
 }).join('');
 let caption=$('#chartNote');
 if(!caption){caption=document.createElement('p');caption.id='chartNote';dotsEl.after(caption)}
 const total=[1,2,3].map(k=>dataset.filter(t=>fits(t)&&t.caps.length===k).length);
 caption.innerHTML='<span>Select a mark to open its task.</span>'+(mode===0?'<span>'+total[0]+' with one skill · '+total[1]+' with two · '+total[2]+' with three</span>':mode===2?'<span>Tasks can appear in several rows.</span>':'');
 for(const b of $$('#particles button:not(:disabled)')){
   const t=db[b.dataset.task];
   function show(){
    const r=plot.getBoundingClientRect(),u=b.getBoundingClientRect();
    tip.hidden=false;
    tip.innerHTML='<strong>'+esc(t.title)+'</strong><span>'+t.caps.map(i=>caps[i]).join(' · ')+'</span><small>'+esc(domains[t.dom])+'</small>';
    tip.style.left=clamp(u.left+u.width/2-r.left-tip.offsetWidth/2,0,r.width-tip.offsetWidth)+'px';
    tip.style.top=(u.top-r.top>tip.offsetHeight+8?u.top-r.top-tip.offsetHeight-6:u.bottom-r.top+6)+'px'
   }
   b.onmouseenter=b.onfocus=show;
   b.onmouseleave=b.onblur=b.onclick=()=>tip.hidden=true;
   b.onkeydown=e=>{
     if(e.key==='Escape'){tip.hidden=true;return}
     if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
     e.preventDefault();
     const row=[...b.parentElement.querySelectorAll('button:not(:disabled)')];
     const ix=e.key==='Home'?0:e.key==='End'?row.length-1:clamp(row.indexOf(b)+(e.key==='ArrowLeft'?-1:1),0,row.length-1);
     b.tabIndex=-1;row[ix].tabIndex=0;row[ix].focus();
   }
 }
}



const toggle=$('#breakdown20'),chart20=$('#distribution'),shelf=$('#taskShelf20');
let started=false;
function rememberView(){
 if(!started)return;
 const filters={mode:groupElInput.selectedIndex,picks:[...activeSet]};
 history.replaceState({...history.state,breakdown20:filters},'');
}
function setView(open,save=false){
 toggle.setAttribute('aria-expanded',String(open));
 chart20.hidden=!open;
 shelf.hidden=open;
 if(open&&!started){
   const saved=history.state?.breakdown20;
   if(saved && saved.mode>=0 && saved.mode<groupElInput.options.length){
    groupElInput.selectedIndex=saved.mode;
    for(const k of saved.picks||[])if(Number.isInteger(k)&&k>=0&&k<caps.length)activeSet.add(k);
   }
   started=true;distribution();
 }
 if(!open)tip.hidden=true;
 if(save)history.replaceState(history.state,'',location.pathname+location.search+(open?'#breakdown':''));
}
const syncView=()=>setView(location.hash==='#breakdown'||location.hash==='#distribution');
toggle.addEventListener('click',()=>setView(chart20.hidden,true));
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||chart20.hidden||modal.open||e.defaultPrevented||e.target.closest('select,[data-task]')||$('#nav').classList.contains('open'))return;
 setView(false,true);toggle.focus();
});
addEventListener('hashchange',syncView);
syncView();

})();
