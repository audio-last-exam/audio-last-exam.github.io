'use strict';
const domainIcons=[
'M12 10v4M10 12h4M3 5c4-4 21 11 18 14S0 9 3 5ZM3 19C0 15 17 1 21 5S7 23 3 19Z',
'M2 12h6l2-5 4 10 2-5h6M5 10C1 4 9 1 12 6c3-5 11-2 7 4M6 15l6 6 6-6',
'M12 22v-8C6 14 3 11 3 6c6 0 9 3 9 8Zm0-4C12 5 16 3 22 3c0 6-3 9-10 9',
'M3 21V10l6 3v-3l6 3V5h4l2 16ZM7 17h2m4 0h2',
'M2 20h20L14 5l-4 7-2-3Zm9-9 3 2 3-2',
'M12 2a10 10 0 1 0 .01 0M4 6l14 14M4 18 18 4M2 11Q12 12 13 2M11 22q1-10 11-11',
'M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3ZM8 8h.2M12 12h.2M16 16h.2',
'M9 17V5l11-2v12M9 9l11-2M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M20 15a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
'M3 4h18v13H10l-5 4v-4H3ZM7 9h10M7 12h6',
'M12 2 3 6v6q1 6 9 10 8-4 9-10V6ZM8 12l3 3 5-6',
'M2 11 12 3l10 8m-17-2v12h14V9m-9 12v-7h4v7'
];domainIcons.forEach((d,i)=>paths['lib'+i]=d);
(()=>{
 const panel=$('#library'),side=$('#libSide'),cards=$('#libCards'),term=$('#search'),kind=$('#category'),exit=$('#closeIndex');
 let group='domain',selected='',intersect=[],sub='',found=[],before=null;
 const labels=()=>group==='domain'?Object.entries(domains):Object.entries(caps);
 const icon=k=>k===''?'tiles':group==='domain'?'lib'+keys.indexOf(k):['detail','tracks','layers'][k];
 const wave=(n=64)=>Array.from({length:n},(_,j)=>{const d=j/(n-1)-.5;return `<path d="M0 63 C76 ${63-d*49} 107 ${63+156*d} 183 ${63-105*d} S291 ${63+150*d} 380 63" stroke-opacity="${.36+Math.cos(d*6)*.14}"/>`}).join('');
 $('.libWave').innerHTML=aleSignature();
 const sampleWave=t=>`<svg class="libTrace" viewBox="0 0 360 154" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.35" d="${t.p.map((v,i)=>'M'+i*2+' '+(77-v*.52)+'v'+Math.max(2,v*1.04)).join('')}"/></svg>`;
 // Neutral scene-setting frames only. Keep outcomes, readings and answers out of the task browser.
 const neutral=new Set([2,3,4,5,7,8,9,11,12,18,28,30,34,36,37,38,39,40,41,42,43,48,58,60,61,62,64,65,71,75,85,90,91,92,95,97,98,100,101,102,104,105,106]);
 // Stream only the first frame for cards entering view, not every video in the library.
 let previewObserver;
 function observeThumbs(){
  previewObserver?.disconnect();
  const hydrate=el=>{if(el.dataset.preview){el.src=el.dataset.preview;delete el.dataset.preview}};
  if(!('IntersectionObserver' in window))return;
  previewObserver=new IntersectionObserver(entries=>entries.forEach(e=>{
   if(!e.isIntersecting)return;
   previewObserver.unobserve(e.target);hydrate(e.target);
  }),{rootMargin:'160px'});
  $$('video[data-preview]',cards).forEach(el=>previewObserver.observe(el))
 }
 function newCatalogCard(t){
  const ok=t.ok||recordings.has(t.i), image=t.poster||alePosters[t.n]||(!t.visual&&t.files[1]?file13(t.files[1]):'');
  const type=t.visual?'video':t.hasVisual?'image':'audio';
  const action=ok?'Play ':'Open task with local WAV · ',label=(ok?'':'Local WAV · ')+mod(t)+' · '+dur(t);
  const poster=image?'<img src="'+esc(image)+'" loading="lazy" decoding="async" alt="">':
   t.visual&&t.files[1]?'<video muted playsinline aria-hidden="true" preload="metadata" data-preview="'+esc(file13(t.files[1]))+'"></video>':
   t.p?.length?sampleWave(t):'<span class="clipKind">'+ico(type==='audio'?'waves':'layers',40)+label.split(' · ')[0]+'</span>';
  return '<button class="libThumb '+type+' t-'+t.n+'" '+(ok?'data-play':'data-read')+'="'+t.i+'" aria-label="'+esc(action+t.title)+'" title="'+esc(label)+'">'+
   poster+'<span class="libStamp">'+(ok?'':'Local WAV · ')+ico(t.visual?'play':type==='audio'?'waves':'layers',13)+
   (t.dur<1?t.dur.toFixed(2)+'s':filmClock(Math.ceil(t.dur)))+'</span><span class="libPlay">'+ico(ok?'play':'paper',14)+'</span></button>';
 }

 function thumb(t){
   if(newCatalogEntry(t))return newCatalogCard(t);
   const label=mod(t);
   if(!t.files.length){
     const name='Read task · '+t.title;
     return '<button class="libThumb catalogOnly" data-read="'+t.i+'" aria-label="'+esc(name)+'" title="'+esc(name)+'">'+
       ico('lib'+keys.indexOf(t.dom),46)+'<span>'+label+'</span>'+
       '<span class="libStamp">'+dur(t)+'</span><span class="readLabel">'+ico('paper',14)+' Read task</span></button>';
   }
   // Poster and evidence filenames refer to the recording, not the catalog index.
   const img=t.visual?alePosters[t.n]:t.files.length>1?file13(t.files[1]):neutral.has(t.n)&&t.ev.length?file13(t.n+'-ev1.jpg'):'';
   const type=t.visual?'video':t.files.length>1?'image':'audio';
   return `<button class="libThumb ${type} t-${t.n}" data-play="${t.i}" aria-label="Play ${esc(t.title)}" title="${label} · ${dur(t)}${img&&type==='audio'?' · Preview photo only':''}">${img?`<img src="${img}" alt="" loading="lazy" decoding="async">`:sampleWave(t)}<span class="libStamp">${ico(t.visual?'play':type==='audio'?'waves':'layers',13)}${t.dur<1?t.dur.toFixed(2)+'s':filmClock(Math.ceil(t.dur))}</span><span class="libPlay">${ico('play',14)}</span></button>`
 }
 const runFilter=$('#runFilter'),statusBar=$('#outcomeFilter');
 const modalities=aleScores.data.modality;
 const visionLabel='Audio + vision';
 const choices=[['','All'],['pass','Passed'],['fail','Not passed'],['all','All runs passed'],['some','Mixed results'],['none','No runs passed'],['missing','Missing'],['untested','Not evaluated']];
 runFilter.innerHTML='<option value="">All runs</option>'+aleScores.models.map(m=>opt(m.id,m.name)).join('');
 let outcome='',run=-1;
 function matches(t,mode){
  if(!mode)return true;
  const a=outcomes[t.id];
  if(!a)return mode==='untested';
  const n=a.reduce((x,y)=>x+y,0);
  return ({pass:a[run]===1,fail:a[run]===0,none:n===0,all:n===a.length,some:n>0&&n<a.length,missing:!!omitted[t.id]?.[run]})[mode];
 }
 statusBar.onclick=e=>{const b=e.target.closest('button');if(!b)return;outcome=b.dataset.result;paint(false);saveView()};
 runFilter.onchange=()=>{run=runFilter.selectedIndex-1;outcome='';paint(false);saveView()};
 function paint(top=false){
   const tokens=term.value.toLowerCase().trim().split(/\s+/);
   const basePool=dataset.filter(t=>(!kind.value||kind.value===cat(t)||kind.value===mod(t)||
    (kind.value===visionLabel&&t.hasVisual))&&
    tokens.every(x=>[t.id,t.title,t.prompt,domains[t.dom],cat(t),mod(t),t.mode,...t.tags.map(k=>tags[k]),...t.caps.map(k=>caps[k])].join(' ').toLowerCase().includes(x)));
   const match=(t,key)=>key===''||(group==='domain'?t.dom===key:t.caps.includes(+key));
   const subset=basePool.filter(t=>match(t,selected)&&(!sub||t.tags.includes(sub))&&intersect.every(k=>t.caps.includes(k)));
   statusBar.innerHTML=choices.map(([key,label])=>{
      const n=subset.filter(t=>matches(t,key)).length;
      if(run<0&&['missing','pass','fail'].includes(key))return '';
      if(run>=0&&(['some','none','all'].includes(key)||key==='missing'&&!n&&outcome!=='missing'))return '';
      return '<button aria-pressed="'+(outcome===key)+'" data-result="'+key+'">'+label+' <strong>'+n+'</strong></button>';
   }).join('');
   const pool=basePool.filter(t=>matches(t,outcome));
   const rows=pool.filter(t=>match(t,selected)&&(!sub||t.tags.includes(sub))&&intersect.every(k=>t.caps.includes(k)));
   found=rows.map(t=>t.i);
   $$('#libMode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.axis===group));
   const opts=[['','All tasks'],...labels()];
   side.innerHTML=opts.map(([k,v])=>`<button data-filter="${k}" aria-pressed="${k===selected&&!sub&&!intersect.length}">${ico(icon(k),19)}<span>${esc(v)}</span><small>${pool.filter(t=>match(t,k)).length}</small></button>`).join('');
   let title=sub?tags[sub]:intersect.length?intersect.map(i=>caps[i]).join(' + '):opts.find(([k])=>k===selected)?.[1]||'All tasks';
   $('.libHeading h2').innerHTML=ico(icon(selected),26)+esc(title);
   $('#hits').textContent=rows.length+(rows.length===1?' task':' tasks');
   const score=$('#viewScores');
   let params=new URLSearchParams();
   if(sub){params.set('view','skill');params.set('row',sub)}
   else if(selected!==''){params.set('view',group);params.set('row',group==='domain'?selected:String(+selected+1))}
   if(state.dark)params.set('theme','dark');
   score.textContent=intersect.length||kind.value||term.value?'All scores':'View scores';
   if(intersect.length||kind.value||term.value)params=new URLSearchParams(state.dark?'theme=dark':'');
   const modality=modalities.find(g=>g.label.toLowerCase()===kind.value.toLowerCase());
   const type=aleScores.data.type.find(g=>g.key===kind.value.toLowerCase());
   if((modality||type)&&!sub&&!intersect.length&&selected===''&&!term.value){
    score.textContent='View scores';
    params.set('view',modality?'modality':'type');
    params.set('row',(modality||type).key);
   }
   if(run>=0)params.set("model",aleScores.models[run].id);score.href='leaderboard13.html'+(params.size?'?'+params:'');
   $('#libExtra').innerHTML=kind.value||term.value||sub||intersect.length||outcome||run>=0?'<button id="libReset">Clear filters ×</button>':'';
   cards.innerHTML=rows.map(t=>`<article class="libCard" style="--hue:${[211,173,23][t.caps[0]]}">${thumb(t)}<button class="libTitle" data-read="${t.i}"><span>${esc(t.title)}</span><small aria-hidden="true"></small></button><div class="libVerdict">${compactOutcome(t.i,run)}</div><div class="libTags">${t.caps.map(k=>`<button data-cap="${k}" title="Browse ${caps[k]}" class="label${k}">${ico(['detail','tracks','layers'][k],14)}${caps[k]}</button>`).join('')}</div></article>`).join('')||'<p class="libEmpty">No matching tasks. Try a different group or clear the filters.</p>';
   observeThumbs();
   if(top)window.scrollTo({top:Math.min(scrollY,Math.max(0,$('.libTools').getBoundingClientRect().top+scrollY-navHeight()-14)),behavior:'instant'});
 }
 document.addEventListener('ale-recording-ready',e=>{
  const t=db[e.detail];
  if(!t||!recordings.has(t.i))return;
  const card=cards.querySelector('.libThumb[data-read="'+t.i+'"]');
  if(card)card.outerHTML=newCatalogCard(t);
 });
 function saveView(){
   const p=new URLSearchParams();
   if(group!=='domain')p.set('axis',group);
   p.set('group',selected||'all');
   if(run>=0)p.set('run',runFilter.value);
   if(outcome)p.set('outcome',outcome);
   if(term.value)p.set('q',term.value);if(kind.value)p.set('kind',kind.value);
   if(sub)p.set('ability',sub);if(intersect.length)p.set('caps',intersect.join(','));
   try{history.replaceState(history.state,'',location.pathname+(p.size?'?'+p:''))}catch{}
 }
 function choose(axis,k,top=true){group=axis;selected=k;intersect=[];sub='';paint(top);saveView()}
 $('#libMode').onclick=e=>{const b=e.target.closest('button');if(b)choose(b.dataset.axis,'')};
 side.onclick=e=>{const b=e.target.closest('button');if(b)choose(group,b.dataset.filter)};
 term.oninput=kind.onchange=()=>{paint(false);saveView()};
 $('#libExtra').onclick=()=>{term.value=kind.value=outcome='';run=-1;runFilter.selectedIndex=0;choose(group,'')};
 cards.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-cap')){choose('capability',b.dataset.cap);return}
  const i=Number(b.dataset.play??b.dataset.read);
  openTask(i,found);
  if(b.hasAttribute('data-play'))$('#inside .listen')?.click();
 };
 function route(){
   const p=new URLSearchParams(location.search);
   group=p.get('axis')==='capability'||p.has('ability')||p.get('caps')?'capability':'domain';
   selected=p.get('domain')??p.get('group')??'';
   outcome=choices.find(z=>z[0]===p.get('outcome'))?.[0]||'';
   run=aleScores.models.findIndex(m=>m.id===p.get('run'));
   if(['some','none','all'].includes(outcome))run=-1;
   if(run<0&&['pass','fail','missing'].includes(outcome))run=0;
   runFilter.selectedIndex=run+1;
   sub='';intersect=[];
   if(p.has('ability')){const k=p.get('ability');if(tags[k]){sub=k;selected=String(+k[0]-1)}else selected=k}
   if(p.get('caps')){intersect=p.get('caps').split(',').filter(k=>/^[012]$/.test(k)).map(Number);selected=intersect.length===1?String(intersect.shift()):''}
   if(!labels().some(([k])=>k===selected))selected='';
   term.value=p.get('q')||'';
   const request=(p.get('kind')||p.get('type')||'').toLowerCase();
   kind.value=Array.from(kind.options).find(opt=>opt.value.toLowerCase()===request)?.value||'';

   paint(false);
   const target=dataset.find(t=>t.id===p.get('task'));
   if(target)openTask(target.i,found);
 }
 exit.onclick=()=>{location.href='edition13.html#domains'};
 route();
})();
