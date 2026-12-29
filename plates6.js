'use strict';
// Each print uses the recording's envelope and STFT. The central drawings are illustrations.
const prints=[
 ['#4ebeff','#032361','#e3ffff','#1465d9','#002c6d','Sliding coin'],
 ['#ff96ab','#5c0626','#fff0dd','#cb2552','#a52249','Chest sounds'],
 ['#58e6b5','#003d32','#f1ffab','#008969','#006454','Bird calls'],
 ['#ffc648','#3f210c','#fff4c7','#d45224','#914012','Counting machine'],
 ['#ecdfc7','#281b67','#fffdea','#5b54dc','#4940ac','Concert hall'],
 ['#78d8ff','#011c40','#e6fff6','#005dba','#12529a','Engine ignition'],
 ['#cbf55c','#0a3524','#ffffeb','#4f9f50','#316522','Badminton rally'],
 ['#ff623a','#300e1e','#ffedba','#b42527','#b12e1a','Falling dominoes'],
 ['#b3a0ff','#251343','#feebf9','#6253e2','#5636b9','Tap dance'],
 ['#78e2ee','#042740','#fffde7','#0874ab','#005982','Two keyboards'],
 ['#ffa088','#411c39','#fff5d9','#b22e50','#ae1e3f','Banknotes'],
 ['#ffcd71','#3b1816','#fff3d0','#d45220','#87360b','Coffee grinder']
];
function paintPlate(cv,slot,t=0,strength=0,motion=0,targetX=0){
 const index=slot>=5?slot+1:slot;
 const task=examples[slot],ampl=db[task].p,mat=spectral[db[task].n],c=cv.getContext('2d');
 const [paper,ink,ivory,mid]=prints[index],tau=2*Math.PI,{sin,cos,pow,abs,sqrt}=Math;
 const energy=u=>ampl[Math.floor((u+5)%1*(ampl.length-1))]/99;
 const bin=(u,v)=>mat[Math.floor(clamp(v)* (mat.length-1))][Math.floor(clamp(u)*163)]/99;
 const wob=motion*sin(t*1.2),lift=strength*18,drift=motion*.045*sin(t*.56)+targetX*.075;
 c.setTransform(cv.width/900,0,0,cv.height/470,0,0);c.clearRect(0,0,900,470);
 c.lineJoin='round';c.lineCap='round';
 function paint(a,b,w=2){if(a){c.fillStyle=a;c.fill()}if(b){c.strokeStyle=b;c.lineWidth=w;c.stroke()}}
 function line(a,col=ink,w=2){c.beginPath();a.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));paint(null,col,w)}
 function path(a,fill,col=ink,w=2){c.beginPath();for(const [x,y] of a)c.lineTo(x,y);c.closePath();paint(fill,col,w)}
 function poly(s,fill,col=ink,w=2){let p=new Path2D(s);if(fill){c.fillStyle=fill;c.fill(p)}if(col){c.strokeStyle=col;c.lineWidth=w;c.stroke(p)}}
 function ell(x,y,w,h,fill,col=ink,weight=2,ang=0){c.beginPath();c.ellipse(x,y,w,h,ang,0,tau);paint(fill,col,weight)}
 function circle(x,y,r,col){ell(x,y,r,r,col,null)}
 function box(x,y,w,h,r,col,stroke=ink,size=2){c.beginPath();c.roundRect(x,y,w,h,r);paint(col,stroke,size)}
 function place(x,y,ang,fn,scale=1,sy=scale){c.save();c.translate(x,y);c.rotate(ang);c.scale(scale,sy);fn();c.restore()}
 function fadeInk(a,fn){c.save();c.globalAlpha*=a;fn();c.restore()}
 function star(x,y,r,col){path(Array.from({length:8},(_,i)=>{let a=i*Math.PI/4,b=i%2?r*.20:r;return [x+b*cos(a),y+b*sin(a)]}),col,null)}
 function curve(n,fn,col,w=1.8){line(Array.from({length:n+1},(_,j)=>fn(j/n)),col,w)}
 function orbital(x,y,rx,ry,ang,n=5){fadeInk(.61,()=>{for(let j=0;j<n;j++)ell(x,y,rx+j*11,ry+j*5,null,ink,j===0?1.8:1.12,ang)})}
 // A halftone field printed from the actual spectrogram, quiet behind the drawing.
 fadeInk(.34,()=>{
  c.fillStyle=mid;
  for(let row=0;row<mat.length;row++){
    c.beginPath();
    for(let a=0;a<164;a+=2){
     let val=mat[row][a]/99;if(val<.14)continue;
     const x=a*5.62, y=434-row*(374/mat.length)+14*sin(a*.052+.86*index);
     let r=.85+val*2.6;c.moveTo(x+r,y);c.arc(x,y,r,0,tau)
    }c.fill()
  }
 });
 // Leave the ID line and title clear, even for the tallest instrument.
 const scale=[.96,.94,.815,.86,.86,.835,.91,.96,.75,.89,.91,.855][index];
 const axis=[0,0,26,-4,0,0,0,0,0,0,0,0][index];
 c.save();c.translate(450,235+axis);c.scale(scale,scale);c.translate(-450,-235);
 if(index===0){
  orbital(445,245,378,96,-.24);
  for(let n=0;n<3;n++)place([247,444,649][n], [306,167,305][n]-wob*8,[.47,-.49,-.66][n]+drift,()=>{
   const H=[40,38,32][n]+lift;
   ell(0,H,145,83,ink,ink,4);
   for(let k=0;k<=96;k++){let a=k*Math.PI/96;let x=145*cos(a),y=83*sin(a);line([[x,y],[x,H+y]],k%3?paper:ivory,1.6)}
   ell(0,0,145,83,ivory,ink,4);ell(0,0,128,71,paper,ink,2);
   for(let k=0;k<112;k++){let a=k*tau/112;line([[136*cos(a),77*sin(a)],[129*cos(a),73*sin(a)]],ink,1.3)}
   for(let k=0;k<4;k++)ell(0,0,100-k*6,57-k*4,null,mid,1.5);
   curve(160,u=>[(u-.5)*169,-sin(u*16)*energy(u)*26],ink,4)
  },n===1?1.22:.83);
  star(671,88,33,ivory);star(194,146,18,ink)
 }else if(index===1){
  place(450,215,0,()=>{
   for(let side of [1,-1])place(0,0,0,()=>{
    const lung='M41 -50 C49 -120 109 -198 157 -164 C212 -127 298 15 283 139 C275 218 226 229 153 183 C107 156 21 169 24 91 Q21 20 41 -50Z';
    poly(lung,mid,ink,3);
    c.save();c.clip(new Path2D(lung));
    for(let j=0;j<61;j++)ell(130,23,65+j*3,35+j*3.6,null,ivory,1.25,.6);c.restore();
    function branch(x,y,a,len,d,weight,seed){
      let X=x+len*cos(a),Y=y+len*sin(a);
      line([[x,y],[X,Y]],ink,weight+2.8);line([[x,y],[X,Y]],d>2?ivory:paper,weight);
      if(d>0){for(let s of [-1,1])branch(X,Y,a+s*(.5+.17*sin(seed+s*2))+.05*wob,len*(.61+.10*cos(seed+s)),d-1,weight*.6,seed*2+s)}
    }
    branch(0,-42,.44,91,1,18,3);branch(74,-4,-.76,68,5,12,4);branch(74,-4,.96,81,5,12,8);branch(92,4,.23,80,5,10,12);
   },side*(1+strength*.045),1+wob*.033);
   box(-20,-184,40,142,12,ivory,ink,4);
   for(let i=0;i<11;i++)box(-22,-177+i*12,44,6,3,paper,ink,2);
  });
 }else if(index===2){
  // Offset vanes echo the separated calls in the mixture.
  for(let j=0;j<3;j++)place(202+j*28,427-j*3,[-.94,-.58,-.20][j]+drift,()=>{
   for(let k=0;k<154;k++){
    let u=k/154,x=78+u*524,ym=-39*sin(u*3.14),size=pow(sin(u*3.14),.8)*(97+9*wob)+energy(u)*13;
    for(let side of [-1,1]){
     const len=size*(side>0?.88:1),gap=(k>108&&k<113)||(k>41&&k<46);
     if(!gap)line([[x,ym],[x+len*.61,ym+side*len*.82],[x+len*1.37,ym+side*len]],j===1?(k%4?ink:ivory):(j===0?mid:k%3?ivory:ink),3.2)
    }
   }
   curve(150,u=>[u*618,-40*sin((u-.13)*3.5)],ink,6);curve(150,u=>[u*617,-40*sin((u-.13)*3.5)-3],ivory,2)
  },j===1?1.09:.8)
 }else if(index===3){
  place(450,243,-.19+drift,()=>{
    for(let j=0;j<20;j++){
     let x=-284+j*8,y=76-j*12,d=7*sin(j*.45+t)*motion+strength*j*.52;
     let corners=[[x,y],[x+255,y-35],[x+480,y+103-d],[x+189,y+158-d]];
     path(corners,j===19?ivory:j%4?paper:mid,ink,3);
     if(j===19){
       path([[x+54,y+8],[x+247,y-19],[x+426,y+95-d],[x+190,y+133-d]],paper,ink,2);
       ell(x+243,y+56,86,40,mid,ink,3,.18);for(let s=0;s<11;s++)ell(x+243,y+56,75-4*s,35-1.9*s,null,ivory,1.1,.18);
       for(let a of [0,1])for(let r=0;r<8;r++)line([[x+99+a*238+r*5,y+14+a*53],[x+180+a*210+r*5,y+81+a*27]],ink,1.7);
     }
    }
  });
 }else if(index===4){
   place(450,222,drift*.4,()=>{
    for(let i=0;i<22;i++){
     let s=pow(.91,i),x=150*(1-s),y=47*(1-s)-30;
     place(x,y,0,()=>{
      poly('M-365 258 L-365 30 C-365 -280 365 -280 365 30 L365 258Z',i===21?ink:i%5===0?mid:paper,ink,3.2/s);
      poly('M-349 258 L-349 29 C-349 -257 349 -257 349 29 L349 258',null,i%5===0?ivory:mid,2/s)
     },s);
    }
    for(let j=-6;j<=6;j++)line([[136,32],[j*106,229]],ink,1.6)
   });
 }else if(index===5){
  place(460,225,-.34+drift,()=>{
   for(let j=0;j<31;j++){
    const x=-234+j*12,s=161+(j>21?(j-21)*4:23*Math.cos(j*.22));
    ell(x,0,s*.62,s,j%3?paper:mid,ink,3)
   }
   place(145,0,0,()=>{
    ell(0,0,208,208,ivory,ink,4);circle(0,0,195,ink);
    for(let k=0;k<26;k++)place(0,0,k*tau/26+t*.34+strength*.5,()=>poly('M-4 -13 Q78 -98 30 -183 L-9 -185 Q46 -82 -13 -15Z',k%3?paper:ivory,mid,1.5));
    circle(0,0,45,ink);circle(0,0,36,paper);circle(-8,0,26,mid);circle(-14,-5,11,ivory)
   },.73,1)
  })
 }else if(index===6){
   // Feathered shuttle, with a ribbed cork and time history in the flight lines.
   place(426,250,-.37+drift,()=>{
    for(let k=0;k<48;k++){const u=k/47;
      const start=180+106*energy(u);
      line([[start,-137+u*280],[615,-130+u*301-37]],k%7?mid:ink,k%3?.95:2.7)
    }
    for(let k=0;k<15;k++){
     const a=k/14*2-1,base=a*61,end=a*160,y=20*Math.cos(a*2.3);
     place(-153,base,Math.atan2(end-base,421),()=>{
       const endX=420+y+lift,edge=27-9*abs(a);
       path([[0,0],[128,-edge*.34],[endX-37,-edge],[endX,0],[endX-46,edge],[124,edge*.4]],k%3?ivory:paper,ink,2.6);
       for(let j=0;j<38;j++){
        let u=j/38,x=137+u*(endX-178),h=edge*(.39+.6*u);
        line([[x+22,-h],[x,0],[x+20,h]],k%3?mid:ink,1.4)
       }
       line([[0,0],[endX,0]],ink,3.25);
     })
    }
    for(let x of [-113,-61,-3]){let h=71+(x+113)*.255;
      poly('M'+x+' '+(-h)+'q-48 '+h+' 0 '+(2*h),null,ink,8);
      poly('M'+(x-2)+' '+(-h)+'q-48 '+h+' 0 '+(2*h),null,ivory,2)
    }
    poly('M-167 -77 L-218 -77 A77 77 0 0 0 -218 77 L-167 77 Q-210 0 -167 -77',ivory,ink,4);
    poly('M-177 -77 Q-213 0 -177 77 L-140 77 Q-174 0 -140 -77Z',ink,ink,4);
    for(let j=0;j<9;j++)poly('M-202 '+(42+j*4)+'l-56 -'+j*3,null,mid,1.6);
    star(-319,-58,34,ivory);star(-366,42,17,ink);
   },1.12)
 }else if(index===7){
  // Curved chain of cuboids. This illustration does not model any answer.
  place(443,237,-.085+drift*.5,()=>{
   for(let k=0;k<7;k++)curve(126,u=>[(u-.5)*886,58+sin(u*5.9+.31)*55-64*(u-.5)+k*3.5],k?mid:ink,k?1.3:2.2);
   star(-316,-96,27,ivory);star(-261,-130,11,ink);star(300,137,16,ivory);
   for(let j=11;j>=0;j--){
    const u=j/11,theta=u*5.6+.02,x0=(u-.5)*687,y0=105+34*sin(theta)-63*(u-.5),depth=1.005-.13*u+.024*cos(theta);
    const tilt=clamp((u-.045)*1.91+.15*wob+.11*strength-.048*energy(u));
    const ang=(1-tilt)*1.06+.03+sin(u*5.6)*.065-.09*u;
    const H=(226+8*energy(u))*depth,W=107*depth,B=23*depth;
    // Local 3D basis projected on the plate.
    const bx=B*.93*cos(ang),by=-B*(.93*sin(ang)+cos(ang)*.40);
    const at=(a,b,p=0)=>[x0+W*a*.61+b*H*sin(ang)*.843+bx*p,y0+W*a*.39-b*H*(.93*cos(ang)+.35*sin(ang))+by*p];
    path([at(-.5,0),at(.5,0),at(.5,1),at(-.5,1)],j%4===0?ink:ivory,ink,3.1);
    path([at(.5,0),at(.5,0,1),at(.5,1,1),at(.5,1)],ink,ink,2);
    path([at(-.5,1),at(.5,1),at(.5,1,1),at(-.5,1,1)],j%4?paper:ivory,ink,2.3);
    for(let a=1;a<=8;a++)line([at(.5,a/9),at(.5,a/9,1)],mid,1.15);
    const dot=j%4?ink:ivory;
    line([at(-.45,.50),at(.45,.50)],dot,2.35);
    function pip(a,b){let p=at(a,b);ell(p[0],p[1],8.4*depth,6.8*depth,dot,null,1,-.58)}
    for(let part=0;part<2;part++){
      let n=1+(j*5+part*3)%6,y=.25+part*.50;
      if(n%2)pip(0,y);if(n>=2){pip(-.245,y-.113);pip(.245,y+.113)}
      if(n>=4){pip(.245,y-.113);pip(-.245,y+.113)}
      if(n===6){pip(.245,y);pip(-.245,y)}
    }
   }
  });
 }else if(index===8){
  place(450,242,-.23+drift,()=>{
    for(let j=0;j<96;j++){
     const f=1-j/103;
     curve(270,u=>{
      const ang=tau*u,r=(313+22*sin(ang*5+f*7+.5*t)+48*sin(ang*3+2.1*f-t*.26)+bin(u,1-f)*58+lift)*f;
      return [r*cos(ang),r*.534*sin(ang)+sin(4*ang+f*8+t*.81)*53*f]
     },j%12===0?ivory:ink,j%8===0?4:1.9);
    }
    ell(0,0,77,50,ivory,ink,4);ell(0,0,49,32,mid,ink,3);ell(0,0,15,10,ink,ink);
    star(213,-103,30,ivory);star(-272,19,22,ivory)
  },1.08)
 }else if(index===9){
  place(458,243,-.19+drift,()=>{
   for(let j=0;j<4;j++)for(let k=0;k<7;k++){
    let p=energy((j*7+k)/28),h=14+p*36+6*wob+lift;
    place((k-3)*99+(j-1.5)*27,(j-1.5)*87-h,0,()=>{
     path([[-40,0],[-28,h+20],[55,h+20],[49,-15]],ink,ink);
     path([[50,-14],[61,h-7],[55,h+20],[38,17]],mid,ink);
     box(-48,-34,98,63,10,(j+k)%6?ivory:paper,ink,3);
     box(-39,-27,77,45,7,(j+k)%6?paper:ink,ink);
     for(let i=0;i<7;i++)line([[-22+7*i,3],[-22+7*i,3-(6+bin((k+i/7)/7,j/4)*18)]],(j+k)%6?ink:ivory,2.8)
    })
   }
  })
 }else if(index===10){
   place(450,236,-.18+drift,()=>{
    box(-359,-171,718,342,5,ivory,ink,4);box(-340,-154,680,308,3,paper,mid,4);
    for(let j=0;j<50;j++){
      curve(290,u=>[640*u-320,(j-25)*4.8+sin(u*21+t*.84+j*.29)*25],mid,1);
    }
    for(const [x,r] of [[-245,74],[245,74],[0,185]])place(x,0,0,()=>{
     for(let j=0;j<28;j++){
       let k=j/28;
       curve(380,u=>{
        let b=u*tau,d=r*(.68+.185*sin(b*17+k*tau)+.11*cos(b*11-t*.55))+lift*.35;
        return [d*cos(b),d*sin(b)]
       },j%4===0?ivory:ink,j%4===0?3:1.45)
     }
     circle(0,0,r*.29,ink);circle(0,0,r*.23,ivory);star(0,0,r*.19,mid)
    })
   })
 }else if(index===11){
  place(442,227,-.42+drift,()=>{
    for(let k=0;k<68;k++)place(0,0,k*tau/68+t*.06,()=>{
      path([[86,-4],[199,36+energy(k/68)*15],[218,40],[217,47],[78,5]],k%3===1?ivory:ink,ink,1)
    },1.17,.9);
    for(let k=0;k<3;k++)ell(0,0,113-k*9,83-k*6,k===0?mid:paper,ink,3);
    for(let [x,y,r,a] of [[-306,-25,79,-.43],[279,69,92,-.80],[37,8,66,1.83],[-230,112,50,.83],[244,-65,51,.77]])place(x,y+wob*7,a,()=>{
      ell(0,0,r*.63,r,ink,ink,2);
      poly('M0 '+(-r)+' C-47 3 38 -6 0 '+r,null,ivory,5);
      ell(-r*.24,-r*.4,r*.073,r*.32,paper,null,0,.38)
    })
  })
 }
 c.restore();
}
