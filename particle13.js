'use strict';
// Time is horizontal. Only the wave amplitude is measured. Row and digit layouts are reference diagrams.
function particleDiagram(canvas,data,mode,variant,pos,idx,phase){
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio||1,2);
 if(!w||!h)return;
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
 const c=canvas.getContext('2d'),small=w<500;
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);
 const [id,,,,,,from,to,frames]=data;
 const A=variant==='A',pad=11,span=w-pad*2,X=t=>pad+span*(t-from)/(to-from),wave=peaks[id],u=(pos-from)/(to-from),x=X(pos);
 const color=['#60b5ff','#45e5c0','#ffa372'][mode],light=['#d1f8ff','#d7fff1','#ffead0'][mode];
 const dot=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
 const label=(x,y,t,col=light,size=12,align='center')=>{c.fillStyle=col;c.font='500 '+size+'px Plex,monospace';c.textAlign=align;c.fillText(t,x,y)};
 const line=(x,y,x1,y1,col,l=1)=>{c.strokeStyle=col;c.lineWidth=l;c.beginPath();c.moveTo(x,y);c.lineTo(x1,y1);c.stroke()};
 const glow=(x,y,r,col)=>{const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,col+'64');g.addColorStop(.45,col+'21');g.addColorStop(1,col+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
 const sat=t=>Math.min(1,Math.max(0,t));
 let seed=1729;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const Y=h*(mode?.815:.55),amp=h*(mode?.145:.331),N=Math.min(960,Math.floor(span*1.4)),vals=[];
 for(let j=0;j<=N;j++){
  let t=from+(to-from)*j/N,start=Math.floor(t*1000),end=Math.max(start+1,Math.ceil((t+(to-from)/N)*1000)),peak=0;
  for(let l=start;l<end;l++)peak=Math.max(peak,wave[l]||0);
  vals.push(peak)
 }
 const max=Math.max(1,...vals);
 for(let j=0;j<5;j++){let v=pad+span*j/4;line(v,mode?h*.655:39,v,h-5,'#8fc6f12a')}
 line(pad,Y,w-pad,Y,color+'6b');
 if(!mode){
  const a=X(frames[A?2:0][1]),b=X(frames[A?3:2][1]);
  const band=c.createLinearGradient(a,0,b,0);band.addColorStop(0,'#5ebeff1b');band.addColorStop(.5,'#65c3ff45');band.addColorStop(1,'#5ebeff1b');c.fillStyle=band;c.fillRect(a,34,b-a,h-40);
  line(a,34,b,34,light);line(a,30,a,h-5,light+'ad');line(b,30,b,h-5,light+'ad');
  label((a+b)/2,21,A?'70 ms':'140 ms',light,small?15:18);
  if(!small)label(pad,21,A?'FINAL TWO FRAMES':'CONTACT WINDOW',color,11,'left');
  frames.forEach(([f,t],j)=>{let p=X(t);line(p,41,p,h-7,j===idx?'#fff':color+'66');dot(p,41,j===idx?4:2.4,j===idx?'white':color);label(p,h-9,t.toFixed(2),j===idx?'white':light,small?10:12)});
  glow((a+b)/2,Y,(b-a)*.65,color)
 }
 // A particle ribbon sampled from the short-window peak envelope of the source WAV.
 const rr=mode?12:28;
 for(let j=0;j<=N;j++){
  const p=pad+span*j/N,r=vals[j]/max,sz=Math.max(1,amp*r),hot=Math.exp(-((p-x)**2)/630);
  const shine=(!mode&&p>=X(frames[A?2:0][1])&&p<=X(frames[A?3:2][1]))||p<x;
  c.fillStyle=shine?light:color;
  c.globalAlpha=shine?.77:.53;
  for(let k=0;k<rr;k++){
   const f=k/(rr-1)*2-1,y=f*sz+(Math.sin(f*7+j*.025-phase)*1.3+rand()*2-1)*(.3+sz*.016);
   const r0=(.53+rand()*.92)*(1+.52*hot);
   c.fillRect(p+rand()*1.1-.54,Y+y,r0,r0)
  }
  if(!mode){c.fillStyle=shine?'#fff':light;c.fillRect(p,Y-sz,1.4,1.3);c.fillRect(p,Y+sz,1.4,1.3)}
 }
 c.globalAlpha=1;
 if(mode===1&&A){
  ['Far','Middle','Near'].forEach((name,i)=>{
   const y=h*(.1+i*.207),n=[15,16,13][i],end=[4.07,4.21,3.94][i],done=pos>=end;
   const left=small?54:82,step=(w-left-51)/15,r=Math.min(step*.33,h*.047);
   label(1,y+4,name,light,small?11:14,'left');
   for(let j=0;j<n;j++){
    let px=left+j*step;
    dot(px,y,r,done?color:'#0f5255');
    c.fillStyle=done?'white':color;
    for(let k=0;k<48;k++){
     const a=rand()*6.28+phase*.3,l=r*(.7+rand()*.47);
     c.fillRect(px+Math.cos(a)*l,y+Math.sin(a)*l,1.15,1.15)
    }
    if(j%5===4)dot(px,y,r*.33,light)
   }
   label(w-5,y+6,n,done?'#fff':color,small?17:22,'right')
  })
 }else if(mode===1){
  // The machine's final count is a reference, not a peak detector.
  const L=w*.03,step=span*.68/10;
  for(let i=0;i<97;i++){
    const x=L+(i%10)*step+step*.35,y=(.065+Math.floor(i/10)*.054)*h;
    c.fillStyle=i>=90?light:color;
    for(let j=0;j<18;j++)c.fillRect(x+(rand()-.5)*step*.68,y+(rand()-.5)*h*.026+Math.sin(i*.4+phase)*.6,1.8,1.8)
  }
  label(w*.842,h*.34,'97',light,small?40:57);label(w*.842,h*.445,'9 × 10 + 7',color,small?10:14)
 }else if(mode===2&&A){
  const x0=w*.235,y0=h*.31;
  for(let k=0;k<5;k++){let xx=11+k*(x0-10)/5;dot(xx,y0,small?3.1:4.2,pos>[3.25,3.34,3.43,3.49,3.53][k]?'#fff':'#b7bfcf')}
  [15,16,13].forEach((n,i)=>{
   const yy=h*(.093+.217*i),end=[4.07,4.17,3.94][i],len=w-68-x0,dx=len/(n-1),width=Math.min(18,dx*.82);
   for(let j=0;j<650;j++){
    const p=rand(),z=1-(1-p)**4;
    c.fillStyle=j%4===0?light:color+'85';c.fillRect(x0-8+p*(len+10),y0+(yy-y0)*z+(rand()-.5)*(3+Math.sin(p*32+phase)*2),1,1)
   }
   for(let j=0;j<n;j++){
    const f=j/(n-1),a=sat((pos-3.54-(end-3.623)*f)/.083),y=yy+(y0-yy)*(1-f)**4;
    c.save();c.translate(x0+len*f,y);c.rotate(a*1.45);c.fillStyle=a?light:color;c.fillRect(-width*.18,-width*.59,width*.36,width*1.18);c.restore()
   }
   label(w-5,yy+5,['Far','Middle','Near'][i],light,small?11:14,'right')
  })
 }else if(mode===2){
  frames.forEach(([f,t,s],i)=>{
   const cx=w*(.172+i*.326),cy=h*.263,reach=pos>=t;
   if(i<2)label(cx+w*.163,cy+4,'→',color,small?15:23);
   const r=Math.min(w*.09,h*.20);
   glow(cx,cy,r*1.55,color);c.fillStyle=reach?light:color;
   for(let j=0;j<1300;j++){
    let a=rand(),xx,yy;
    if(i===1){xx=Math.sin(a*6.283)*.67;yy=Math.cos(a*6.283)}
    else if(a<.54){let t=a/.54*3.94;xx=-Math.cos(t)*.66;yy=-.34-Math.sin(t)*.66}
    else if(a<.806){let t=(a-.54)/.266;xx=.46-1.13*t;yy=.136+.864*t}
    else{xx=-.67+1.37*(a-.806)/.194;yy=1}
    c.fillRect(cx+r*(xx+(rand()-.5)*.15),cy+r*(yy+(rand()-.5)*.15),1.2,1.2)
   }
   const end=X(t);label(cx,h*.564,t.toFixed(2)+' s',light,small?11:13);line(cx,h*.58,end,Y-10,color+'99');dot(end,Y-10,3,light)
  })
 }
 line(x,mode?h*.665:38,x,mode?h-5:h-27,'#fff',1.3);glow(x,Y,29,light);dot(x,Y,3,'white');
}
