/* The raised cells are the reading side of the paper. Waveforms are sampled from each original clip. */
function audioPlate(i){
 const blue='#154f9f',teal='#008b86',tomato='#b8472b';
 const rep=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join('');
 const ink=i===76||i===36||i===66?blue:tomato;
 const svg=(art,desc)=>`<svg class="testPlate" viewBox="0 0 580 207" role="img" aria-label="${desc}" preserveAspectRatio="xMidYMid meet">
 <defs>
 <linearGradient id="paper${i}" x1="0" y1="0" x2=".86" y2=".3"><stop stop-color="#fff"/><stop offset="1" stop-color="#f1f7ff"/></linearGradient>
 <radialGradient id="pearl${i}" cx=".28" cy=".2" r=".83"><stop stop-color="#81c2ee"/><stop offset=".4" stop-color="#3076bd"/><stop offset="1" stop-color="#0a3579"/></radialGradient>
 <linearGradient id="caps${i}" x2=".4" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#e5effa"/></linearGradient>
 </defs>${art}</svg>`;
 const path=(d,c=ink,o=.7,w=1)=>`<path d="${d}" fill="none" stroke="${c}" opacity="${o}" stroke-width="${w}"/>`;
 const text=(x,y,t,c=ink,size=13,f='Plex')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-family="${f}" fill="${c}">${t}</text>`;
 const cr=(x,y,r,col,opc=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${opc}"/>`;
 const ripple=(x,y,start,end,c=ink,k=16)=>rep(k,j=>{
   let z=j/(k-1),v=18+z*32;
   return path(`M ${x+start} ${y+2*j-k} Q ${x+start*.43} ${y+v} ${x} ${y} T ${x+end} ${y+2*j-k}`,c,.15,.9)
 });
 const flow=(y,amp,c,phase=0)=>rep(24,k=>{
   let s=(k-11.5)/11.5;
   return path(rep(151,n=>{
     const x=n*4,f=x/580,b=Math.sin(f*9.3+s*.86+phase);
     return (n?'L':'M')+x+' '+(y+amp*(b*.6+s*(.32+.22*Math.cos(f*11+phase)))) .toFixed(1)
   }),c,.23,.7);
 });
 if(i===76){
  let art=flow(98,57,teal)+flow(118,38,blue,2);
  art+=`<g transform="translate(290 104) rotate(-5) skewX(-4)">
    <rect x="-181" y="-61" width="366" height="141" rx="6" fill="#96b2ce" opacity=".22"/>
    <rect x="-185" y="-67" width="370" height="140" rx="6" stroke="#a4c4df" fill="#cedff1"/>
    <rect x="-185" y="-71" width="370" height="140" rx="6" stroke="#93b5d5" fill="url(#paper76)"/>
    ${path('M-185 -54H185M-185 40H185',blue,.19)}
    ${rep(20,k=>cr(-167+17.6*k,-62,2.1,'#b8cfe9'))}
    ${['125','15','123','123','135'].map((pattern,k)=>{
      const x=(k-2)*68;
      return `<g>${rep(6,j=>{
        const u=x+(j<3?-11:11),v=-30+(j%3)*23;
        return pattern.includes(String(j+1))?cr(u+1,v+2,8.7,'#103773',.18)+cr(u,v,8,'url(#pearl76)'):cr(u,v,4.1,'#d6e5f1');
       })}${text(x,60,'HELLO'[k],blue,16)}
       ${k<4?path('M'+(x+34)+' -43v74',blue,.11):''}</g>`
    }).join('')}
   </g>`;
  return svg(art,'The raised braille cells for the letters H, E, L, L and O.');
 }
 if(i===83){
   function instrument(x,y,turn,col){
    const row=['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'];
    let keys='';
    function key(l,a,b,w,active){
      const fc=active?col:'url(#caps83)',bc=col;
      return `<g transform="translate(${a} ${b})"><rect y="4" width="${w}" height="21.5" rx="3" fill="${bc}" opacity=".85"/><rect width="${w}" height="21" rx="3.3" fill="${fc}" stroke="${bc}" stroke-width=".88"/>${text(w/2,14.4,l,active?'#fff':bc,11)}</g>`
    }
    row.forEach((r,j)=>{keys+=rep(r.length,k=>key(r[k],11+12*j+k*25.5,9+j*28,23,(k+4*j+(turn>0?3:1))%7===0))});
    keys+=key('',25,93,29,false)+key('',57,93,150,false)+key('',210,93,29,false);
    return `<g transform="translate(${x},${y}) rotate(${turn}) skewX(-12) scale(.95 .79)"> <rect x="-3" y="8" width="278" height="127" rx="9" fill="${col}" opacity=".36"/><rect x="-4" y="-1" width="278" height="129" rx="9" fill="#f9fbff" stroke="${col}" stroke-width="1.5"/><rect x="3" y="5" width="264" height="117" rx="5" fill="${col}" opacity=".13"/>${keys}</g>`
   }
   return svg(flow(124,51,blue,1)+flow(87,47,tomato,5)+instrument(66,57,-8,blue)+instrument(293,56,9,tomato),'Two keyboards with different switches, one blue and one red.');
 }
if(i===36||i===37){
   const exact=i===37;
   const accent=exact?'#a1422b':'#21539d';
   const layers=exact?['#b9513e','#e3956c','#fac49f']:['#154578','#2e76a9','#56b8bf','#bbebea'];
   const piece=(y,layer,k)=>{
     const right=exact?118:109;
     const side=exact?10:8;
     return `<g transform="translate(0 ${y})">
     <path d="M-173 1L-36 -33L173 1L38 43L-173 13Z" fill="#304665" opacity=".14" transform="translate(4 6)"/>
     <path d="M-175 0 L37 32 L175 -6 V${side-6}L37 ${32+side} L-175 ${side}Z" fill="${layer}" stroke="${accent}" stroke-width="1"/>
     <path d="M37 32L175 -6V${side-6}L37 ${32+side}Z" fill="#172342" opacity=".19"/>
     <path d="M-175 0L-38 -36 L175 -6L37 32Z" fill="${layer}" stroke="${accent}" stroke-width="1.25"/>
     <path d="M-175 0L-38 -36 L175 -6L37 32Z" fill="url(#weave${i})"/>
     <path d="M-166 3 L37 34L173 -3" fill="none" stroke="#fff" opacity=".68" stroke-dasharray="2.8 2.3" stroke-width="1.3"/>
     <path d="M-137 1L37 26L141 -3" fill="none" stroke="${accent}" opacity=".84" stroke-width="1.5" stroke-dasharray="7 5" stroke-linecap="round"/>
     </g>`;
   };
   let art=flow(105,46,exact?tomato:teal,2)+flow(119,39,accent,3);
   art+=`<defs>
     <pattern id="weave${i}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(9)">
       <path d="M0 0V5M0 1.4H5" stroke="#fff" stroke-width="1.1" opacity=".46"/>
       <path d="M3 0V5M0 3.9H5" stroke="${accent}" stroke-width=".6" opacity=".45"/>
     </pattern>
     <linearGradient id="steel${i}" x1="0" y1=".5" x2="1" y2=".5"><stop stop-color="#7189a5"/><stop offset=".3" stop-color="#fff"/><stop offset=".58" stop-color="#d5e2ed"/><stop offset="1" stop-color="#546d8b"/></linearGradient>
     </defs><g transform="translate(288 0) rotate(-4 0 111)">`;
   art+=layers.map((v,k)=>piece((exact?154:145)-k*(exact?35:9),v,k)).join('');
   if(exact){
     art+=`<path d="M192 79h10v81h-10M193 114h9" fill="none" stroke="${accent}" stroke-width="2" stroke-linejoin="round"/>
        ${text(226,131,'?',accent,38,'Instrument')}
        <path d="M-111 66Q-143 38 -108 25T-29 47L-15 63" fill="none" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M-58 33L8 87L-46 33Q-64 18 -58 33Z" stroke="#415772" stroke-width="1.4" fill="url(#steel${i})"/>
        <path d="M-55 29l9 7" stroke="${accent}" stroke-width="2.5" stroke-linecap="round"/>`;
   }else {
     art+=`<g stroke="#344e72" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="4" cy="121" rx="73" ry="9" fill="#173663" opacity=".15" stroke="none"/>
      <path d="M-6 116L-108 99" stroke="${accent}" stroke-width="2.2" stroke-dasharray="7 5"/>
      <path d="M18 9H47V89L36 108L1 115L-14 109L6 91L18 84Z" fill="url(#steel${i})"/>
      <path d="M17 9Q30 3 47 9V20Q30 14 17 20Z" fill="#4e6484"/>
      <path d="M-58 100Q-48 110 -32 110L-3 106L32 99Q54 98 65 89L74 92Q74 104 62 111L19 124L-28 126Q-57 124 -65 110Z" fill="url(#steel${i})"/>
      <path d="M-63 110Q-47 121 -25 119L22 117L63 104" fill="none"/>
      <path d="M-20 4H1V50H-20Z" fill="url(#steel${i})"/>
      <path d="M-27 36Q-10 31 8 37V57L-6 66H-17L-27 56Z" fill="url(#steel${i})"/>
      <circle cx="-25" cy="48" r="8" fill="#7b99b1"/><path d="M-29 49l8 -3"/>
      <path d="M-14 66H-9L-10 117Z" fill="#d6edf7"/>
      <path d="M-105 7Q-126 76 -31 74Q-19 75 -12 110" stroke="${blue}" fill="none" stroke-width="2.3"/>
      <path d="M-12 105v6" stroke="#102546" stroke-width="3"/>
     </g>`;
   }
   return svg(art+'</g>',exact?'An exploded view of stitched fabric layers.':'A sewing needle passing through a stack of fabric.');
 }
 const finished=i===66;
 const colors=[teal,blue,tomato];
 let body='';
 const poly=(pts,c,a=1)=>`<polygon points="${pts.map(r=>r.join(',')).join(' ')}" fill="${c}" opacity="${a}" stroke="white" stroke-width=".65"/>`;
 const tile=(x,y,col,angle)=>{
  const px=Math.cos(angle)*13,py=-Math.cos(angle)*6,dx=Math.sin(angle)*29,dy=29*Math.cos(angle)+dx*.14;
  const A=[x,y],B=[x+px,y+py],C=[x+dx,y-dy],D=[x+px+dx,y+py-dy];
  return poly([A,B,D,C],col,.95)+poly([C,D,[D[0]+5,D[1]+1.7],[C[0]+5,C[1]+1.7]],col,.62)+poly([B,[B[0]+5,B[1]+1.7],[D[0]+5,D[1]+1.7],D],col,.68);
 };
 const n=[15,16,13];
 for(let k=0;k<3;k++) {
    const y=58+52*k;
    body+=path(`M31 111H94L${144+k*13} ${y}l360 11`,colors[k],.54,1.35);
    for(let j=0;j<n[k];j++)body+=tile(145+k*13+j*21,y+j*.75,colors[k],finished?(j<n[k]-4?.95:j===n[k]-4?.6:j===n[k]-3?.34:0):0);
    if(!finished)body+=text(529,y-2,'?',colors[k],24);
 }
 return svg(body,'Three branches of a domino setup. The near, middle and far rows have 13, 16 and 15 tiles.');
}
