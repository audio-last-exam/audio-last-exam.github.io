'use strict';
const domains={"phys":"Physical sciences","med":"Health and Medicine","bio":"Biology","ind":"Industry","geo":"Earth & architecture","sport":"Sports","game":"Games & puzzles","music":"Music & acoustics","comm":"Language & HCI","forensics":"Forensics","daily":"Everyday Life and Behavior"};
const tags={"1.1":"Brief transients","1.2.1":"Subtle spatial differences","1.2.2":"Subtle timing differences","1.2.3":"Subtle acoustic differences","1.3":"Faint sounds under masking","2.1":"Linking cues over time","2.2":"Tracking multiple sources","2.3":"Processing dense events","3.1":"Physical reasoning","3.2":"Applying domain knowledge","3.3":"Reconstructing actions","3.4":"Reconstructing spaces"};
const caps=['Sensitivity','Capacity','Decoding'];

// MiniMax M4: 2 unassessable responses score zero. Gemini 4 Neon: 8 imputed results score zero.
// n counts matched tasks. Pass counts and outcomes follow data.models order.
const aleScores=(function bindScores(data){
  const palette=[['#16c7ae','#68f4d6'],['#367efe','#80caff'],['#8976ff','#bbabff'],['#ff7545','#ffba77'],['#ee7e4b','#ffae83'],['#318dec','#96caff'],['#169f93','#58e3d5'],['#c47c2d','#ffd599'],['#d56354','#ff9985'],['#4b91b3','#8fd4eb']];
  const models=data.models.map((id,i)=>({
    i,id,
    name:data.configurations[i],model:data.names[i],harness:data.harnesses[i],effort:data.efforts[i],
    tint:palette[i % palette.length][1],base:palette[i % palette.length][0]
  }));
  const panels=[
    ['capability','By capability',caps],
    ['domain','By domain',data.domain.map(row=>domains[row.key])],
    ['modality','By modality',['Audio only','Audio + vision']],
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
})({"date":"31 Dec 2026","revision":"ec53e6e","catalog":"0d9c8133a31a8d21d5d8ead50c52a7ee80956dd5","total":163,"models":["gpt-6.3-astra__ultra","gpt-6.3-astra","deepseek-v4.1-flash-1214","deepseek-v4.1-flash-1017","gpt-6.2-astra","gpt-6.2-sol","gpt-6-astra","gpt-5.6-luna","gpt-6.1-sol","minimax-m4","gemini-4-neon","kimi-k3.2-flash"],"names":["GPT-6.3 Astra","GPT-6.3 Astra","DeepSeek 1214","DeepSeek 1017","GPT-6.2 Astra","GPT-6.2 Sol","GPT-6 Astra","GPT-5.6 Luna","GPT-6.1 Sol","MiniMax M4","Gemini 4 Neon","Kimi K3.2 Flash"],"efforts":["ultra","high","high","high","high","high","high","high","high","high","high","high"],"configurations":["GPT-6.3 Astra · ultra","GPT-6.3 Astra · high","DeepSeek V4.1 Flash 1214 · high","DeepSeek V4.1 Flash 1017 · high","GPT-6.2 Astra · high","GPT-6.2 Sol · high","GPT-6 Astra · high","GPT-5.6 Luna · high","GPT-6.1 Sol · high","MiniMax M4 · high","Gemini 4 Neon · high","Kimi K3.2 Flash · high"],"overall":{"key":"overall","n":163,"pass":[62,48,32,25,37,33,26,27,25,28,37,36],"total":163},"capability":[{"key":"1","n":136,"pass":[49,40,27,22,30,27,22,23,22,22,29,27],"total":136},{"key":"2","n":106,"pass":[38,34,21,15,29,22,19,14,17,19,22,19],"total":106},{"key":"3","n":144,"pass":[55,42,29,21,32,27,23,24,24,23,31,33],"total":144}],"domain":[{"key":"phys","n":21,"pass":[7,4,5,3,3,3,0,3,1,3,4,4],"total":21},{"key":"med","n":14,"pass":[5,4,4,1,5,3,3,0,3,3,6,4],"total":14},{"key":"bio","n":15,"pass":[4,3,0,2,2,2,2,0,1,1,3,1],"total":15},{"key":"ind","n":18,"pass":[8,7,6,3,6,5,3,1,2,2,3,6],"total":18},{"key":"geo","n":14,"pass":[6,5,2,4,4,4,3,2,5,3,3,5],"total":14},{"key":"sport","n":11,"pass":[7,4,3,2,2,1,3,2,1,3,3,2],"total":11},{"key":"game","n":20,"pass":[6,5,5,3,2,3,2,5,4,6,3,5],"total":20},{"key":"music","n":6,"pass":[3,2,0,0,3,0,0,0,1,0,2,0],"total":6},{"key":"comm","n":10,"pass":[4,2,2,0,1,1,0,1,1,0,1,1],"total":10},{"key":"forensics","n":13,"pass":[5,5,1,3,3,4,4,7,4,3,2,4],"total":13},{"key":"daily","n":21,"pass":[7,7,4,4,6,7,6,6,2,4,7,4],"total":21}],"skill":[{"key":"1.1","n":18,"pass":[6,4,3,2,2,2,1,3,0,3,2,3],"total":18},{"key":"1.2.1","n":16,"pass":[4,4,3,1,4,2,3,2,1,3,4,1],"total":16},{"key":"1.2.2","n":29,"pass":[13,10,8,3,8,7,3,4,5,2,7,5],"total":29},{"key":"1.2.3","n":94,"pass":[32,28,15,16,18,18,14,17,15,14,18,20],"total":94},{"key":"1.3","n":14,"pass":[6,6,4,2,5,5,4,1,2,4,5,2],"total":14},{"key":"2.1","n":75,"pass":[25,24,17,11,19,15,13,10,16,11,10,15],"total":75},{"key":"2.2","n":36,"pass":[15,12,6,4,12,9,6,3,3,10,11,5],"total":36},{"key":"2.3","n":23,"pass":[10,7,6,3,7,5,4,4,2,8,8,5],"total":23},{"key":"3.1","n":75,"pass":[26,21,18,12,12,16,11,19,11,14,10,20],"total":75},{"key":"3.2","n":74,"pass":[31,24,10,8,20,11,10,5,11,7,19,15],"total":74},{"key":"3.3","n":25,"pass":[10,8,5,3,4,3,5,4,2,6,6,3],"total":25},{"key":"3.4","n":27,"pass":[10,9,5,5,7,4,5,3,5,3,6,5],"total":27}],"modality":[{"key":"01","n":104,"pass":[38,29,19,15,20,18,16,19,13,20,26,21],"total":104},{"key":"vision","n":59,"pass":[24,19,13,10,17,15,10,8,12,8,11,15],"total":59}],"type":[{"key":"standard","n":22,"pass":[12,11,5,2,9,7,8,3,3,6,8,5],"total":22},{"key":"exploratory","n":141,"pass":[50,37,27,23,28,26,18,24,22,22,29,31],"total":141}],"agreement":[63,27,14,13,9,6,7,6,5,6,1,4,2],"invalid":[0,0,0,0,1,1,1,0,1,0,0,0],"harnesses":["Codex","Codex","Claude","Claude","Codex","Codex","Codex","Codex","Codex","Claude","Antigravity CLI","Claude"]});
