'use strict';
const domains={"phys":"Physical Science","med":"Clinical Medicine","bio":"Biology, Agriculture & Food","ind":"Industrial Manufacturing","geo":"Architecture & Earth Science","sport":"Competitive Sports","game":"Games, Magic & Puzzles","music":"Music & Acoustics","comm":"Language & Human–Computer Interaction","forensics":"Safety, Forensics & Authentication","daily":"Everyday Life & Behavior"};
const tags={"1.1":"Brief transients","1.2.1":"Subtle spatial differences","1.2.2":"Subtle timing differences","1.2.3":"Subtle acoustic differences","1.3":"Faint sounds under masking","2.1":"Linking cues over time","2.2":"Tracking multiple sources","2.3":"Processing dense events","3.1":"Physical reasoning","3.2":"Applying domain knowledge","3.3":"Reconstructing actions","3.4":"Reconstructing spaces"};
const caps=['Sensitivity','Capacity','Decoding'];

// The ID-matched evaluation subset is fixed. Only group sizes reflect the full collection.
// n counts evaluated tasks only. The nine pass counts are in the fixed model order below.
const aleScores=(function bindScores(data){
  const palette=[['#16c7ae','#68f4d6'],['#367efe','#80caff'],['#8976ff','#bbabff'],['#ff7545','#ffba77'],['#ee7e4b','#ffae83'],['#318dec','#96caff'],['#169f93','#58e3d5'],['#c47c2d','#ffd599'],['#d56354','#ff9985'],['#4b91b3','#8fd4eb']];
  const models=data.models.map((id,i)=>({
    i,id,
    name:data.configurations[i],model:data.names[i],harness:'Codex',effort:data.efforts[i],
    tint:palette[i][1],base:palette[i][0]
  }));
  // Still-image and video tasks partition the visual inputs. Add counts per run
  // before computing rates so each tested task carries the same weight.
  const visual=data.modality.filter(r=>r.key==='02'||r.key==='03');
  const sum=field=>visual.reduce((acc,r)=>acc+r[field],0);
  data.modality=[
    data.modality.find(r=>r.key==='01'),
    {key:'vision', n:sum('n'), total:sum('total'),
     pass:models.map(m=>visual.reduce((acc,r)=>acc+r.pass[m.i],0))}
  ];
  const panels=[
    ['capability','By capability',caps],
    ['domain','By domain',data.domain.map(row=>domains[row.key])],
    ['modality','By modality',['Audio only','Audio + vision']],
    ['type','By task type',['Standard','Exploratory']],
    ['skill','By subskill',data.skill.map(row=>tags[row.key]||'Beyond the audible range')]
  ];
  panels.forEach(([key,label,names])=>data[key].forEach((r,i)=>{r.label=names[i];r.group=key}));
  data.overall.label='Overall';
  data.overall.group='overall';
  const pct=(p,n)=>n?(p*100/n).toFixed(2)+'%':'—';
  function standings(row){
    return models.map(m=>({...m,solved:row.pass[m.i],rate:row.n?row.pass[m.i]/row.n:0,
      rank:row.n?1+row.pass.filter(p=>p>row.pass[m.i]).length:null
    })).sort((a,b)=>b.solved-a.solved||a.i-b.i);
  }
  // In small subsets a bundle of strokes stands for one task. Group passes first.
  function strokes(total){
    if(total>0&&total<26){
      const stride=Math.ceil(108/total);
      const lines=strokes(total*stride).match(/<path [^>]+>/g);
      return Array.from({length:total},(_,i)=>'<g>'+lines.slice(i*stride,(i+1)*stride-1).join('')+'</g>').join('');
    }
    const count=Math.max(1,total),width=360,gap=width/count;
    return Array.from({length:total},(_,i)=>{
      const t=(i+.5)/count,x=width*t,peak=(pos,spread)=>Math.exp(-1*((t-pos)/spread)**2);
      const a=6+43*peak(.23,.121)+26*peak(.56,.126)+14*peak(.84,.088);
      const center=74-10*Math.sin(2*Math.PI*t+.58)+6*Math.sin(5*Math.PI*t);
      const drift=9*Math.sin(2*Math.PI*t+.6)+4*Math.sin(5*Math.PI*t);
      const top=center-a,bot=center+a;
      const d=`M${(x-drift).toFixed(1)} ${top.toFixed(1)} Q${(x+drift*.85).toFixed(1)} ${center.toFixed(1)} ${(x+drift).toFixed(1)} ${bot.toFixed(1)}`;
      return `<path d="${d}" stroke-width="${Math.min(5,gap*.56).toFixed(2)}"/>`;
    }).join('');
  }
  return {data,models,panels,pct,standings,strokes};
})({"date":"27 Dec 2026","revision":"3c8b6ae","catalog":"8ebb4350293a44c4516e27bba8a5e2b22c7c3f74","total":108,"models":["gpt-6.3-astra__xhigh","gpt-6.3-astra","gpt-6.3-astra__medium","gpt-6.3-astra__low","gpt-6.2-astra","gpt-6.2-sol","gpt-6-astra","gpt-5.6-luna","gpt-6.1-sol"],"names":["GPT-6.3 Astra","GPT-6.3 Astra","GPT-6.3 Astra","GPT-6.3 Astra","GPT-6.2 Astra","GPT-6.2 Sol","GPT-6 Astra","GPT-5.6 Luna","GPT-6.1 Sol"],"efforts":["xhigh","high","medium","low","high","high","high","high","high"],"configurations":["GPT-6.3 Astra · xhigh","GPT-6.3 Astra · high","GPT-6.3 Astra · medium","GPT-6.3 Astra · low","GPT-6.2 Astra · high","GPT-6.2 Sol · high","GPT-6 Astra · high","GPT-5.6 Luna · high","GPT-6.1 Sol · high"],"overall":{"key":"overall","n":108,"pass":[39,32,30,20,25,20,19,21,15],"total":108},"capability":[{"key":"1","n":81,"pass":[28,24,22,15,18,14,15,17,12],"total":81},{"key":"2","n":63,"pass":[23,21,19,12,18,12,13,11,10],"total":63},{"key":"3","n":89,"pass":[34,26,24,16,20,14,16,18,14],"total":89}],"domain":[{"key":"phys","n":13,"pass":[4,2,2,1,2,2,0,2,0],"total":13},{"key":"med","n":8,"pass":[3,4,4,2,5,2,2,0,2],"total":8},{"key":"bio","n":9,"pass":[6,3,4,3,2,2,2,0,1],"total":9},{"key":"ind","n":9,"pass":[3,2,2,2,2,2,2,1,1],"total":9},{"key":"geo","n":7,"pass":[3,2,2,1,2,2,1,0,3],"total":7},{"key":"sport","n":10,"pass":[6,4,4,3,2,1,3,2,1],"total":10},{"key":"game","n":17,"pass":[5,4,3,2,2,2,2,4,3],"total":17},{"key":"music","n":3,"pass":[0,0,0,0,0,0,0,0,0],"total":3},{"key":"comm","n":9,"pass":[3,2,1,0,1,0,0,1,0],"total":9},{"key":"forensics","n":8,"pass":[2,3,2,2,2,1,2,5,2],"total":8},{"key":"daily","n":15,"pass":[4,6,6,4,5,6,5,6,2],"total":15}],"skill":[{"key":"1.1","n":17,"pass":[5,4,2,1,2,2,1,3,0],"total":17},{"key":"1.2.1","n":10,"pass":[3,2,2,1,1,0,3,2,1],"total":10},{"key":"1.2.2","n":24,"pass":[9,7,5,4,5,3,3,3,2],"total":24},{"key":"1.2.3","n":48,"pass":[15,15,13,10,10,9,8,12,9],"total":48},{"key":"1.3","n":12,"pass":[6,6,7,5,5,4,3,1,1],"total":12},{"key":"2.1","n":38,"pass":[12,13,10,8,11,7,8,7,9],"total":38},{"key":"2.2","n":26,"pass":[10,8,8,5,7,6,5,3,2],"total":26},{"key":"2.3","n":20,"pass":[7,6,6,3,6,3,4,4,1],"total":20},{"key":"3.1","n":44,"pass":[13,10,9,7,6,7,7,13,5],"total":44},{"key":"3.2","n":42,"pass":[20,15,13,9,13,7,7,3,7],"total":42},{"key":"3.3","n":22,"pass":[8,7,5,3,4,2,4,4,1],"total":22},{"key":"3.4","n":12,"pass":[5,4,4,1,2,1,2,1,2],"total":12}],"modality":[{"key":"01","n":93,"pass":[31,27,25,15,20,16,15,19,12],"total":93},{"key":"02","n":4,"pass":[4,2,2,2,2,3,2,0,3],"total":4},{"key":"03","n":11,"pass":[4,3,3,3,3,1,2,2,0],"total":11}],"type":[{"key":"standard","n":19,"pass":[9,8,8,4,7,5,7,3,1],"total":19},{"key":"exploratory","n":89,"pass":[30,24,22,16,18,15,12,18,14],"total":89}],"agreement":[49,13,12,6,7,7,4,4,3,3],"invalid":[0,0,0,0,1,1,1,0,1]});
