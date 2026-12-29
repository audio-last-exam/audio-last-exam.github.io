'use strict';
(()=>{
 const $=s=>document.querySelector(s), {data,models,panels}=aleScores, all=data.overall;
 const options=[['overall','Overall'],...panels], params=new URL(location.href).searchParams;
 const view=$('#view'),pick=$('#pick'),runs=$('#runs'),measure=$('#measure'),info=$('#explain'),modes=$('#modes');
 const fmt=(p,n)=>n?(p*100/n).toFixed(1)+'%':'—';
 const short={phys:'Physical science',med:'Clinical medicine',bio:'Biology & food',ind:'Manufacturing',geo:'Architecture & Earth',sport:'Sports',game:'Games & puzzles',music:'Music & acoustics',comm:'Language & HCI',forensics:'Safety & forensics',daily:'Everyday life'};
 let detail=params.get('page')!=='overview';
 let mode=options.find(([k])=>k===params.get('view'))?.[0]||'overall';
 let selected=params.get('model')||'',sort='',desc=true;
 const requestedRow=params.get('row');
 const rowKey=mode==='modality'&&['02','03'].includes(requestedRow)?'vision':requestedRow;
 let row=Array.isArray(data[mode])?data[mode].find(g=>g.key===rowKey)?.key:null;
 runs.value=params.get('runs')==='high'?'high':'all';
 measure.value=params.get('format')==='count'?'count':'rate';
 function updateURL(){
  const url=new URL(location.href),chart=new URL('edition13.html',document.baseURI);
  const dark=document.documentElement.hasAttribute('data-dark');
  url.search='';
  for(const [k,v] of Object.entries({page:detail?'':'overview',view:mode==='overall'?'':mode,row,model:selected,format:measure.value==='count'?'count':'',runs:runs.value==='high'?'high':'',theme:dark?'dark':''})){
   if(v)url.searchParams.set(k,v);
  }
  if(url.href!==location.href)try{history.replaceState(null,'',url)}catch{}
  if(row&&['domain','capability'].includes(mode))chart.searchParams.set('subset',mode+'.'+row);
  if(selected)chart.searchParams.set('focus',selected);
  if(dark)chart.searchParams.set('theme','dark');
  chart.hash='performance';
  document.querySelectorAll('.returnChart,.rankReturn a:first-child').forEach(a=>a.href=chart.href);
 }
 document.addEventListener('ale-theme',updateURL);
 $('#visual').innerHTML=aleSignature();
 function render(){
  const arr=models.filter(m=>runs.value==='all'||m.effort==='high');
  if(!arr.some(m=>m.id===selected))selected='';
  const rank=m=>1+arr.filter(a=>all.pass[a.i]>all.pass[m.i]).length;
  $('h1').innerHTML=detail?'Leaderboard':'Model <em>performance</em>';
  $('#intro').textContent=(runs.value==='high'?'High reasoning effort':'All reasoning settings')+' · '+all.n+' tasks';
  document.querySelectorAll('#pageSwitch button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.page==='detail')===detail));
  pick.innerHTML='<option value="">All runs</option>'+arr.map(m=>`<option value="${m.id}">${m.name}</option>`).join('');
  pick.value=selected;
  modes.hidden=$('.sub').hidden=!detail;
  modes.innerHTML=options.map(([k,t])=>`<button data-mode="${k}" aria-pressed="${mode===k}">${t}</button>`).join('');
  if(detail && modes.scrollWidth>modes.clientWidth){
   const tab=modes.querySelector('[aria-pressed="true"]').getBoundingClientRect(), box=modes.getBoundingClientRect();
   if(tab.left<box.left || tab.right>box.right) modes.scrollLeft+=tab.left-box.left+(tab.width-box.width)/2;
  }
  const groups=detail&&mode!=='overall'?[...data[mode]]:[];
  if(row&&mode!=='modality')groups.sort((a,b)=>Number(b.key===row)-Number(a.key===row));
  const counts=detail&&measure.value==='count';
  info.textContent=groups.length?'Select a score to see passed tasks. Zero opens the tasks that did not pass.':'Select a pass or failure count to see those tasks. Missing answers count as failures.';
  const sortGroup=groups.find(g=>g.key===sort)||all;
  const ordered=[...arr].sort((a,b)=>{
   const cmp=sort==='model'?b.name.localeCompare(a.name):sort==='missing'?data.invalid[b.i]-data.invalid[a.i]:
    sort==='failed'||sort==='rank'?all.pass[a.i]-all.pass[b.i]:sortGroup.pass[b.i]-sortGroup.pass[a.i];
   return (desc?cmp:-cmp)||all.pass[b.i]-all.pass[a.i]||a.i-b.i
  });
  const th=(k,title,cls='')=>`<th scope="col" class="${cls}" aria-sort="${sort===k?(desc?'descending':'ascending'):'none'}"><button data-sort="${k}">${title}<span aria-hidden="true">${sort===k?(desc?'↓':'↑'):'↕'}</span></button></th>`;
  const inlineHarness=m=>detail&&mode==='modality'?`<span class="mobileHarness"> · ${m.harness}</span>`:'';
  const identity=m=>`<th scope="row" class="identity"><button data-model="${m.id}" aria-pressed="${m.id===selected}" title="Highlight · ${m.name}"><b>${m.model}</b><small>${m.effort}${inlineHarness(m)}</small></button></th><td class="harness">${m.harness}</td>`;
  function tasksUrl(m, result, g){
    const query=new URLSearchParams({group:'all',run:m.id,outcome:result});
    if(g){
     if(mode==='capability')query.set('ability',String(+g.key-1));
     if(mode==='domain')query.set('group',g.key);
     if(mode==='skill')query.set('ability',g.key);
     if(mode==='type')query.set('kind',g.key==='standard'?'Standard':'Exploratory');
     if(mode==='modality')query.set('kind',g.label);
    }
    return 'tasks.html?'+query;
  }
  const metric=(g,m,i)=>{
   const p=g.pass[m.i],value=g.n?p/g.n:0,lead=p>0&&p===Math.max(...arr.map(x=>g.pass[x.i]));
   const shade=mode==='capability'?i%3:0;
   const tint=['#80a4d2','#90b2b6','#c1b4a7'][shade],tone=['#416fac','#50817e','#9a7757'][shade];
   const heat=3+74*Math.pow(Math.min(1,value/.65),1.35);
   const tip=`${m.name} · ${g.label} · ${p}/${g.n} (${fmt(p,g.n)})`;
   return `<td class="metric ${lead?'best':''}" style="--tone:${tone};--washTone:${tint};--heat:${heat.toFixed(2)}%;--f:${(100*value).toFixed(3)}%"><button data-url="${tasksUrl(m,p?'pass':'fail',g)}" data-tip="${tip}"  title="${tip}" aria-label="${tip}">${counts?p+'/'+g.n:fmt(p,g.n)}</button></td>`
  };
  let head=th('model','Model · effort','identity')+'<th class="harness" scope="col">Harness</th>',cells;
  if(groups.length){
   head+=groups.map(g=>th(g.key,`<span title="${g.label}">${mode==='domain'?short[g.key]:g.label} <small>(${g.n})</small></span>`,'groupHead'+(row===g.key?' marked':''))).join('');
   cells=m=>groups.map((g,i)=>metric(g,m,i)).join('');
  }else{
   head+=th('rank','Rank','rank')+'<th class="scale" scope="col">Share of '+all.n+' tasks</th>'+th('overall',counts?'Passed / tested':'Pass rate','rateHead');
   if(detail)head+=th('passed',counts?'Pass rate':'Passed')+th('failed','Failed')+th('missing','Missing');
   cells=m=>{
    const p=all.pass[m.i],pct=fmt(p,all.n);
    const extras=detail?`<td><a class="count14" aria-label="Passed, ${m.name}, ${p}" href="${tasksUrl(m,'pass')}">${counts?pct:p}</a></td><td><a class="count14" aria-label="Failed, ${m.name}, ${all.n-p}" href="${tasksUrl(m,'fail')}">${all.n-p}</a></td><td>${data.invalid[m.i]?'<a class="count14" href="'+tasksUrl(m,'missing')+'">'+data.invalid[m.i]+'</a>':'0'}</td>`:'';
    return `<td class="rank">${String(rank(m)).padStart(2,'0')}</td><td class="total"><div class="bar" aria-hidden="true"><b style="width:${pct}"></b></div></td><td class="pct">${counts?p+'/'+all.n:pct}</td>${extras}`
   };
  }
  const old=view.scrollLeft;
  view.dataset.mode=detail?mode:'overall';
  view.innerHTML=`<table class="${groups.length?'matrix':'overall'} ${detail?'details':'overview'}"><thead><tr>${head}</tr></thead><tbody>${ordered.map(m=>`<tr class="${m.id===selected?'picked':''} ${rank(m)===1?'first':''}">${identity(m)}${cells(m)}</tr>`).join('')}</tbody></table>`;
  view.scrollLeft=old;
  $('#legend').textContent=groups.length?'A small diamond marks the highest nonzero score in each column, including ties. '+(['skill','capability'].includes(mode)?'Tags can overlap. ':'')+'Column headings show task counts.':'Tied runs share the same rank. Select a model name to highlight its run.';
  $('#nextPage').textContent=detail?'← View overview':'View leaderboard →';
  updateURL();
 }
 function resetSort(){sort='';desc=true;view.scrollLeft=0;render()}
 $('#pageSwitch').onclick=e=>{const b=e.target.closest('[data-page]');if(b){detail=b.dataset.page==='detail';resetSort()}};
 $('#nextPage').onclick=()=>{detail=!detail;resetSort();scrollTo(0,0)};
 modes.onclick=e=>{const b=e.target.closest('[data-mode]');if(!b)return;mode=b.dataset.mode;row=null;resetSort()};
 view.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.url){location.assign(b.dataset.url);return}
  if(b.dataset.model)selected=selected===b.dataset.model?'':b.dataset.model;
  if(b.dataset.sort){desc=sort===b.dataset.sort?!desc:!['model','rank'].includes(b.dataset.sort);sort=b.dataset.sort}
  const attr=b.dataset.model?'model':'sort';
  render();view.querySelector('[data-'+attr+'="'+b.dataset[attr]+'"]')?.focus({preventScroll:true});
 };
 view.onmouseover=view.onfocusin=e=>{const b=e.target.closest('[data-tip]');if(b)info.textContent=b.dataset.tip};
 pick.onchange=()=>{selected=pick.value;render()};
 runs.onchange=measure.onchange=render;
 render()
})();
