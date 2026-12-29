'use strict';
const domains={"phys":"Physical sciences","med":"Health and Medicine","bio":"Biology","ind":"Industry","geo":"Earth & architecture","sport":"Sports","game":"Games & puzzles","music":"Music & acoustics","comm":"Language & HCI","forensics":"Forensics","daily":"Everyday Life and Behavior"};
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
  const panels=[
    ['capability','By capability',caps],
    ['domain','By domain',data.domain.map(row=>domains[row.key])],
    ['modality','By modality',['Audio only','Audio + vision']],
    ['type','By task type',['Standard','Exploratory']],
    ['skill','By subskill',data.skill.map(row=>tags[row.key])]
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
      const stride=Math.ceil(Math.max(52,data.overall.n)/total);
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
})({"date":"27 Dec 2026","revision":"3c8b6ae","catalog":"0d9c8133a31a8d21d5d8ead50c52a7ee80956dd5","total":163,"models":["gpt-6.3-astra__xhigh","gpt-6.3-astra","gpt-6.3-astra__medium","gpt-6.3-astra__low","gpt-6.2-astra","gpt-6.2-sol","gpt-6-astra","gpt-5.6-luna","gpt-6.1-sol"],"names":["GPT-6.3 Astra","GPT-6.3 Astra","GPT-6.3 Astra","GPT-6.3 Astra","GPT-6.2 Astra","GPT-6.2 Sol","GPT-6 Astra","GPT-5.6 Luna","GPT-6.1 Sol"],"efforts":["xhigh","high","medium","low","high","high","high","high","high"],"configurations":["GPT-6.3 Astra · xhigh","GPT-6.3 Astra · high","GPT-6.3 Astra · medium","GPT-6.3 Astra · low","GPT-6.2 Astra · high","GPT-6.2 Sol · high","GPT-6 Astra · high","GPT-5.6 Luna · high","GPT-6.1 Sol · high"],"overall":{"key":"overall","n":104,"pass":[39,32,30,20,24,20,19,21,15],"total":163},"capability":[{"key":"1","n":77,"pass":[28,24,22,15,17,14,15,17,12],"total":136},{"key":"2","n":61,"pass":[23,21,19,12,17,12,13,11,10],"total":106},{"key":"3","n":85,"pass":[34,26,24,16,19,14,16,18,14],"total":144}],"domain":[{"key":"phys","n":13,"pass":[4,2,2,1,2,2,0,2,0],"total":21},{"key":"med","n":7,"pass":[3,4,4,2,4,2,2,0,2],"total":14},{"key":"bio","n":9,"pass":[6,3,4,3,2,2,2,0,1],"total":15},{"key":"ind","n":9,"pass":[3,2,2,2,2,2,2,1,1],"total":18},{"key":"geo","n":7,"pass":[3,2,2,1,2,2,1,0,3],"total":14},{"key":"sport","n":10,"pass":[6,4,4,3,2,1,3,2,1],"total":11},{"key":"game","n":14,"pass":[5,4,3,2,2,2,2,4,3],"total":20},{"key":"music","n":3,"pass":[0,0,0,0,0,0,0,0,0],"total":6},{"key":"comm","n":9,"pass":[3,2,1,0,1,0,0,1,0],"total":10},{"key":"forensics","n":8,"pass":[2,3,2,2,2,1,2,5,2],"total":13},{"key":"daily","n":15,"pass":[4,6,6,4,5,6,5,6,2],"total":21}],"skill":[{"key":"1.1","n":17,"pass":[5,4,2,1,2,2,1,3,0],"total":18},{"key":"1.2.1","n":10,"pass":[3,2,2,1,1,0,3,2,1],"total":16},{"key":"1.2.2","n":24,"pass":[9,7,5,4,5,3,3,3,2],"total":29},{"key":"1.2.3","n":45,"pass":[15,15,13,10,10,9,8,12,9],"total":94},{"key":"1.3","n":11,"pass":[6,6,7,5,4,4,3,1,1],"total":14},{"key":"2.1","n":36,"pass":[12,13,10,8,10,7,8,7,9],"total":75},{"key":"2.2","n":26,"pass":[10,8,8,5,7,6,5,3,2],"total":36},{"key":"2.3","n":20,"pass":[7,6,6,3,6,3,4,4,1],"total":23},{"key":"3.1","n":41,"pass":[13,10,9,7,6,7,7,13,5],"total":75},{"key":"3.2","n":41,"pass":[20,15,13,9,12,7,7,3,7],"total":74},{"key":"3.3","n":22,"pass":[8,7,5,3,4,2,4,4,1],"total":25},{"key":"3.4","n":12,"pass":[5,4,4,1,2,1,2,1,2],"total":27}],"modality":[{"key":"01","n":89,"pass":[31,27,25,15,19,16,15,19,12],"total":104},{"key":"vision","n":15,"pass":[8,5,5,5,5,4,4,2,3],"total":59}],"type":[{"key":"standard","n":19,"pass":[9,8,8,4,7,5,7,3,1],"total":22},{"key":"exploratory","n":85,"pass":[30,24,22,16,17,15,12,18,14],"total":141}],"agreement":[46,12,12,6,7,7,4,4,3,3],"invalid":[0,0,0,0,1,1,1,0,1]});
