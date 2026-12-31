'use strict';
const performanceRun = ()=>aleScores.models.findIndex(m=>m.id===$('#runFilter')?.value);
function resultAt(i,m=0){
 const k=db[i].id;
 if(!outcomes[k])return 'Not evaluated';
 return omitted[k]?.[m]?'Missing':outcomes[k][m]?'Passed':'Not passed';
}
function runCount(i){return outcomes[db[i].id]?.reduce((s,v)=>s+v,0)??null}
function resultIcon(ok){
 return '<svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.1" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="'+(ok?'M6.15 10l2.5 2.6 5.4-5.4':'M7 7l6 6m0-6l-6 6')+'" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>'
}
function allRunsOutcome(i){
 const n=runCount(i);
 if(n===null)return '<span class="out14 pending14">Not evaluated</span>';
 return '<span class="out14 '+(n?'yes':'no')+'">'+resultIcon(n>0)+n+' of '+aleScores.models.length+' runs passed</span>';
}
function compactOutcome(i,m=0){
 if(m<0||!outcomes[db[i].id])return allRunsOutcome(i);
 const r=resultAt(i,m),n=runCount(i),pass=r==='Passed';
 return `<span class="out14 ${pass?'yes':'no'}">${resultIcon(pass)}${r}</span><span class="all14">${n}/${aleScores.models.length} runs passed</span>`
}
function displayOutcomes(i,story=false){
 if(!outcomes[db[i].id])return '<div class="verdict14">'+allRunsOutcome(i)+'</div>';
 const r=performanceRun(),a=aleScores.models;
 return `<div class="verdict14">
 ${story?'<b>'+esc(db[i].title)+'</b>':''}
 <div class="run14">${r<0?'':'<strong>'+esc(a[r].name)+'</strong>'}${compactOutcome(i,r)}</div>
 <details><summary>Compare runs</summary><div class="roll14">${a.map(m=>{
   const ok=outcomes[db[i].id][m.i];
   return '<div><span>'+esc(m.name)+'</span><b class="'+(ok?'yes':'no')+'">'+resultAt(i,m.i)+'</b></div>'
 }).join('')}</div></details>
 </div>`
}
