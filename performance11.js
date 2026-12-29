'use strict';
function mountPerformance(host){
  const {data,models,standings,pct,strokes}=aleScores;
  const numberWord=n=>['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'][n]||String(n);
  const runTotal=models.length,modelTotal=new Set(models.map(m=>m.model)).size;
  document.getElementById('resultLead').textContent='Across '+numberWord(runTotal)+(runTotal===1?' run of ':' runs of ')+numberWord(modelTotal)+(modelTotal===1?' model, ':' models, ')+data.agreement[0]+' of the '+data.overall.n+' tasks went unsolved.';
  const primary=[data.overall,...data.capability];
  const el=s=>host.querySelector(s);
  host.innerHTML=`
    <div class="scoreModes">
      <div class="scoreScope"><strong id="scopeCount"></strong><span>Matched runs · 27 Dec 2026</span></div>
      <div class="scoreChoices" role="group" aria-label="Compare pass rates by capability">
        ${primary.map((r,i)=>`<button type="button" data-score="${i}">${esc(r.label)}</button>`).join('')}
      </div>
      <div class="scoreSelect">
       <span aria-hidden="true"><b class="scoreDomainLabel">By domain</b><svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7l6 6 6-6"/></svg></span>
       <select class="scoreDomain" aria-label="Compare pass rates by domain">
        <option value="">By domain</option>${data.domain.map((r,i)=>opt(i,r.label)).join('')}
       </select>
      </div>
    </div>
    <div class="scoreStage">
      <figure class="scoreFocus">
        <figcaption><div class="scoreTotal"><b></b> <span></span></div>
         <p>Tasks passed by <strong></strong></p>
        </figcaption>
        <svg class="scoreWave" viewBox="-12 0 384 148" fill="none" stroke-linecap="round" aria-hidden="true"></svg>
      </figure>
      <div class="scoreChart">
        <div class="scoreCols" aria-hidden="true">
          <span>Model · effort</span><span class="scoreHarness">Harness</span><span class="scoreRank">#</span>
          <div class="scoreTicks"></div><span>Passed</span>
        </div>
        <div class="scoreRows" role="group" aria-label="Model rankings"></div>
      </div>
    </div>
    <div class="scoreNote"><span>Each line represents one task. Bright lines show passes.</span>
      <span>Each row shows the model, reasoning effort and harness. Missing submissions score zero.</span></div>
    <div role="status" class="scoreSr"></div>`;
  const group=el('.scoreRows'),wave=el('.scoreWave'),figure=el('.scoreFocus'),domain=el('.scoreDomain');
  const buttons=Array.from(host.querySelectorAll('[data-score]')),detail=document.getElementById('scoreDetails');
  let selection,pinned=null;
  const rows=models.map(m=>{
    const b=document.createElement('button');
    b.type='button';
    b.className='scoreRow';
    b.innerHTML=`<span class="scoreName"><span>${esc(m.model)}<small>${esc(m.effort)}</small></span></span>
      <span class="scoreHarness">${esc(m.harness)}</span><span class="scoreRank"></span>
      <span class="scorePlot"><span class="scoreFill"></span><b></b></span><span class="scoreFraction"></span>`;
    b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&pinned===null)focusModel(m.i)});
    b.addEventListener('focus',()=>focusModel(m.i));
    b.onclick=()=>{pinned=m.i;focusModel(m.i);linkToDetails()};
    group.append(b);
    return b;
  });
  function linkToDetails(){
    if(location.protocol==='about:')return;
    const url=new URL('leaderboard13.html',document.baseURI);
    if(selection.group!=='overall'){
      url.searchParams.set('view',selection.group);
      url.searchParams.set('row',selection.key);
    }
    if(pinned!==null)url.searchParams.set('model',models[pinned].id);
    if(state.dark)url.searchParams.set('theme','dark');
    detail.href=url.href;
    rememberChart();
  }
  // Keep the comparison local to this browser history entry.
  function rememberChart(){
    if(location.protocol==='about:'||window.ALE_INLINE)return;
    const model=pinned===null?'':models[pinned].id;
    const subset=selection.group+'.'+selection.key;
    const page=new URL(location.href);
    if(page.searchParams.has('subset')||page.searchParams.has('focus')||page.searchParams.has('theme')){
      if(selection.group==='overall')page.searchParams.delete('subset');
      else page.searchParams.set('subset',subset);
      if(model)page.searchParams.set('focus',model);
      else page.searchParams.delete('focus');
      if(state.dark)page.searchParams.set('theme','dark');
      else page.searchParams.delete('theme');
    }
    history.replaceState({...history.state,aleChart:{model,subset,dark:state.dark}},'',page);
  }
  document.getElementById('theme').addEventListener('click',linkToDetails);
  function focusModel(i){
    const total=selection.n,n=selection.pass[i],model=models[i];
    el('.scoreTotal b').textContent=n;
    el('.scoreTotal span').textContent='/ '+total;
    el('.scoreFocus p strong').textContent=model.name;
    Array.from(wave.children).forEach((path,j)=>path.classList.toggle('lit',j<n));
    rows.forEach((row,j)=>row.setAttribute('aria-pressed',j===i?'true':'false'));
  }
  function restore(){
    const focused=rows.indexOf(document.activeElement);
    focusModel(focused!==-1?focused:pinned??standings(selection)[0].i)
  }
  group.addEventListener('pointerleave',restore);
  group.addEventListener('focusout',e=>{if(!group.contains(e.relatedTarget))focusModel(pinned??standings(selection)[0].i)});
  function update(r){
    selection=r;pinned=null;
    const list=standings(r),high=list[0].rate*100;
    const limit=[20,40,60,80,100].find(v=>high<=v*.89)||100;
    const chosen=r.group==='domain';
    const prev=new Map(rows.map(b=>[b,b.getBoundingClientRect().top]));
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',primary[i]===r?'true':'false'));
    domain.value=chosen?String(data.domain.indexOf(r)):'';
    domain.classList.toggle('chosen',chosen);
    el('.scoreDomainLabel').textContent=domain.selectedOptions[0].textContent;
    domain.title=chosen?r.label:'Select a domain';
    el('#scopeCount').textContent=`${r.n}\u00a0of\u00a0${r.total}\u00a0tasks tested`;
    el('.scoreTicks').innerHTML=Array.from({length:5},(_,i)=>`<span style="left:${i*25}%">${i*limit/4}%</span>`).join('');
    wave.innerHTML=strokes(r.n);
    el('.scoreNote span').textContent=r.n<26?'Each wave segment represents one task. Bright segments show passes.':'Each line represents one task. Bright lines show passes.';
    for(const m of list){
      const row=rows[m.i],rate=pct(m.solved,r.n),ratio=m.rate*100/limit;
      row.querySelector('.scoreRank').textContent=m.rank;
      row.querySelector('.scorePlot b').textContent=rate;
      row.querySelector('.scoreFraction').textContent=`${m.solved}/${r.n}`;
      row.style.setProperty('--percent',ratio*100+'%');
      row.style.setProperty('--ratio',ratio);
      row.setAttribute('aria-label',`Rank ${m.rank}, ${m.name}, ${m.harness} harness, ${rate}, ${m.solved} of ${r.n} tasks passed`);
      group.append(row);
    }
    if(state.motion&&host.classList.contains('ready')){
      const moves=rows.map(b=>[b,prev.get(b)-b.getBoundingClientRect().top]);
      for(const [b,dy] of moves){
        b.getAnimations().forEach(a=>a.cancel());
        if(Math.abs(dy)>1)b.animate([{transform:`translateY(${dy}px)`},{transform:'translateY(0)'}],{duration:400,easing:'cubic-bezier(.22,.72,.24,1)'});
      }
    }
    focusModel(pinned??list[0].i);
    linkToDetails();
    const best=list.filter(m=>m.rank===1).map(m=>m.name).join(', ');
    el('.scoreSr').textContent=high===0?'No model passed any task in this selection.':`${r.label}. ${r.n} evaluated tasks. ${best} ranked first at ${pct(list[0].solved,r.n)}.`;
  }
  buttons.forEach((b,i)=>b.onclick=()=>update(primary[i]));
  domain.onchange=()=>update(domain.value===''?data.overall:data.domain[+domain.value]);
  const params=new URL(location.href).searchParams;
  const saved=history.state?.aleChart;
  const subset=saved?.subset??params.get('subset');
  const model=saved?.model??params.get('focus');
  const useDark=saved?.dark??(params.get('theme')==='dark');
  const initial=[...data.capability,...data.domain].find(r=>r.group+'.'+r.key===subset);
  update(initial||data.overall);
  const selected=models.find(m=>m.id===model);
  if(selected){pinned=selected.i;focusModel(pinned);linkToDetails()}
  if(useDark&&!state.dark)document.getElementById('theme').click();
  if(location.protocol==='about:')host.classList.add('ready');
  new IntersectionObserver(([entry],observer)=>{
    if(!entry.isIntersecting)return;
    host.classList.add('ready');
    observer.disconnect();
  },{threshold:.1}).observe(host);
}
