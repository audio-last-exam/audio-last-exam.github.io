'use strict';
(()=>{
// A closed, variable-width ruled surface in camera space. Each column has
// a center, a tangent frame, a depth and the energy of a recorded signal.
const stops=[
[-.158,.52,.32,.116,-.30,1],[-.024,.596,.51,.202,.39,1],
[.080,.49,.57,.224,.77,.99],[.145,.285,.32,.158,1.63,.93],
[.262,.203,.15,.103,2.92,.79],[.405,.245,-.44,.081,3.94,.48],
[.548,.234,-.78,.098,4.46,.32],[.702,.175,-.44,.089,5.59,.75],
[.852,.236,.16,.163,6.40,.97],[.959,.405,.65,.241,7.25,1],
[1.087,.365,.17,.17,8.54,.94],[1.168,.31,-.35,.114,9.2,.8],
[1.165,.534,-.29,.16,9.83,.85],[1.006,.523,-.47,.212,10.52,.99],
[.913,.622,-.09,.213,11.65,1],[.811,.791,.37,.153,12.52,.98],
[.665,.841,.04,.107,13.72,.87],[.513,.813,-.37,.093,14.68,.67],
[.348,.86,.14,.113,15.65,.84],[.204,.797,.67,.182,16.63,1],
[.099,.642,.11,.148,17.93,.93],[-.014,.366,-.65,.21,18.67,.7],
[-.152,.318,-.44,.20,18.87,.82]
];
function sample(u){
const n=stops.length,m=(1+u%1)%1*n,i=m|0,t=m-i,a=stops[(i+n-1)%n],b=stops[i],c=stops[(i+1)%n],d=stops[(i+2)%n];
return b.map((x,j)=>.5*(2*x+t*((-a[j]+c[j])+t*((2*a[j]-5*x+4*c[j]-d[j])+t*(-a[j]+3*x-3*c[j]+d[j])))))}
function shape(n,ratio){
const data=new Float32Array(n*12),pks=db.find(t=>t.id==='game-domino-branches-001').p,grinder=db.find(t=>t.id==='daily-grinder-load-001').p;
for(let i=0;i<n;i++){const u=i/(n-1),[x,y,z,w,tw,intensity]=sample(u),a=sample(u-.0005),b=sample(u+.0005),angle=Math.atan2(b[1]-a[1],(b[0]-a[0])*ratio),v=pks[Math.floor(u*720)%180]/99;
data.set([x,y,z,w,tw,intensity,-Math.sin(angle),Math.cos(angle),u,v,(grinder[Math.floor(u*360)%180]||0)/99,Math.cos(u*6.283)],i*12)}
return data}
const vs=`#version 300 es
precision highp float;
layout(location=0) in vec4 track;
layout(location=1) in vec4 frame;
layout(location=2) in vec4 au;
uniform vec4 view;
uniform float spectrum[64];
uniform vec4 power;
uniform vec4 sound;
uniform vec4 move;
uniform vec4 anim;
uniform vec4 ctl;
uniform vec4 touch;
uniform vec4 space;
uniform vec4 style;
out vec4 color;
const float PI=3.14159265359;
float rnd(vec2 p){vec3 h=fract(p.xyx*vec3(.1031,.103,.0973));h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);}
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
float t=anim.x;float u=au.x;float ratio=view.x/view.y;
float h=float(gl_InstanceID), v=h/max(1.,style.y-1.)*2.-1.;
vec2 seed=vec2(float(gl_VertexID),h);
float r=rnd(seed),s=rnd(seed.yx+6.),j=rnd(seed+32.);
float particle=step(.5,style.x), fine=step(1.5,style.x);
float phase=u*PI*2.;
float fft=spectrum[int(min(63.,floor(64.*u)))]*min(1.,power.w*4.);
float cv=phase*13.-t*.43;
float a=frame.x+sin(phase*6.-t*.36)*.41+v*.5+move.w*.24;
float spread=track.w*(.91+.11*sin(phase*10.+t*.65)+power.x*.38);
float zz=track.z;
float flow=anim.y*6.283185;
float ridge=sin(phase*10.+v*3.8-flow)*.12+sin(phase*17.-v*5.4+flow*.8)*.063;
float b=cos(v*2.8+phase*7.-t*.33)*.22+.06*sin(v*6.-cv*2.)+.038*sin(v*11.+cv*2.3);
float ribbon=sin(a)*v+cos(a)*(b+ridge);
float depth=cos(a)*v-sin(a)*(b+ridge);
float grain=particle*(.005+fine*(.029+au.y*.105));
ribbon+=(r-.5)*grain+(s-.5)*fine*.07;
float fluct=(sin(phase*29.-t*2.+v*4.)*.3+sin(phase*47.+t*1.6-v*7.)*.21)*power.y;
ribbon+=(.028+.32*fft)*au.y*cos(v*7.+phase*8.-t*.5)+fft*(.16*cos(v*6.+t)+.12*(r-.5))+fluct+fine*(r-.5)*(pow(j,3.)*.87+power.w*1.3)+particle*power.z*(s-.5)*.15;
float p=abs(u-touch.x);p=min(p,1.-p);
float pulse=exp(-abs(p-touch.y*.27)*130.)*(1.-smoothstep(1.35,1.92,touch.y));
pulse+=max(0.,1.-abs(u-sound.z)*85.)*(sound.y*.8+power.w*.5);
ribbon+=pulse*(v*.28+.15)+power.w*.043*sin(phase*21.+t*2.);
vec2 normal=frame.zw;
vec2 side=vec2(normal.y,-normal.x);
float z=zz+depth*.49;
float near=clamp(.56+z*.48,0.,1.);
float mob=1.-smoothstep(.72,1.27,ratio);
vec2 mid=track.xy;
float center=1.-smoothstep(.21,.48,abs(mid.x-.5));
mid.y+=mob*(mid.y-.51)*.165*center;
mid.x+=(mid.x-.5)*(.032+mob*.41);
mid.y+=.014*sin(phase*9.+t*.36)+.009*cos(phase*16.-t*.36)+.01*cos(phase*3.+t*.7);
vec2 plane=vec2(ratio,1.);
vec2 xy=(mid-.5)*plane*(1.-zz*.135)+normal*spread*ribbon+side*spread*(depth*.3+.1*cos(v*4.+cv));
xy+=particle*(r-.5)*side*.0025;
xy+=((move.xy-.5)*.032+vec2(.018*sound.x,.0))*z+vec2(.026*move.z,-.013*move.w)*(z+.45);
float camera=1./(1.-.135*z);
xy*=camera;
vec2 D=xy-(move.xy-.5)*plane;
float dst=length(D);
float force=exp(-dst*dst*65.)*ctl.w;
xy+=normalize(D+.00001)*force*(.029+.009*sin(dst*71.-t*5.3)+.02*fine*r);
float scroll=anim.w;
float focus=smoothstep(.0,.78,scroll);
xy.y-=focus*.205;
xy*=1.+.53*focus;
// Unfurl the existing folds on a flowing, tapered path as the cover leaves.
float trailAlpha=1.;
if(scroll>.28 && ctl.x<.5 && ctl.z<.5){
  float joinWave=smoothstep(.28,.61,scroll);
  float drift=t*.39;
  float edge=smoothstep(.0,.14,u)*(1.-smoothstep(.84,1.,u));
  float swell=.5+.5*sin(phase*2.72+drift+.7);
  float arc=.322+.041*sin(phase*1.64-drift+.52)
    +.018*sin(phase*3.53+drift*.64-.3)+.007*cos(phase*6.24-drift);
  float widthWave=(.014+.039*swell+.009*au.y)*(.25+.75*edge);
  float twist=.56*v+.64*ribbon+.19*depth;
  float flattenWave=smoothstep(.56,.739,scroll);
  float envelope=.0028+.029*pow(clamp(au.y,.0,1.),1.36);
  vec2 target=vec2((u-.5)*.98*ratio+.012*depth,arc+widthWave*twist);
  target+=fine*vec2((r-.5)*.04,(s-.5)*(.023+.089*j*j));
  vec2 straight=vec2((u-.5)*.983*ratio+.0014*depth,.312+envelope*(v+.13*ribbon));
  straight+=fine*vec2(.006*(r-.5),(.012+.082*j*j)*(s-.5));
  xy=mix(xy,mix(target,straight,flattenWave),joinWave);
  trailAlpha=mix(1.,mix(edge*(.34+.26*swell),.81,flattenWave)*(1.-smoothstep(.755,.88,scroll)),joinWave);
}
float ink=frame.y*mix(.65,1.12,near)*(1.+.5*fft);
float f=sin(phase*8.+v*2.-flow*.53)*.5+.5;
float weave=sin(v*35.+phase*6.+sin(phase*9.+v*4.-flow)*1.4);
float dens=.54+.36*f+.19*weave;
float trace=exp(-pow(abs(u-sound.z)*27.,2.))*min(1.,power.w*4.);
dens+=trace*.66;
float distanceLight=1.-smoothstep(.1,.9,near);
float sz=view.z;
float alpha;
vec3 blue;
if(ctl.x<.5){
  vec2 pos=abs(xy/plane);
  float halo=smoothstep(.0,.13,pos.y-.145+max(0.,pos.x-.19)*.8);
  float clear=mix(.024,1.,halo);
  float typeGuard=smoothstep(.295,.455,pos.x)+smoothstep(.152,.304,pos.y);
  clear*=mix(.12,1.,min(1.,typeGuard));
  clear*=mix(1.,smoothstep(.338,.54,pos.x)+smoothstep(.168,.292,pos.y),mob);
  float cov=pow(max(.0,1.-abs(v)),.26)*.7+.27;
  float light=clamp(.42*f+.18*weave+.13*v+.08+.25*distanceLight+.35*pulse,0.,1.);
  blue=mix(vec3(.006,.23,.86),vec3(.04,.53,1.),light);
  blue=mix(blue,vec3(.25,.73,.99),smoothstep(.68,1.,light)*.7);
  if(ctl.y>.5)blue=mix(vec3(.07,.32,.96),vec3(.35,.92,1.),light);
  // The two warm folds follow the strip, independent of the camera.
  float flowU=u+.009*sin(t*.38+phase)+.006*v+.006*weave;
  float orange=max(1.-smoothstep(.012,.067,abs(flowU-.353)),1.-smoothstep(.006,.051,abs(flowU-.787)));
  float mint=max(1.-smoothstep(.012,.064,abs(flowU-.162)),1.-smoothstep(.01,.066,abs(flowU-.621)));
  float deep=clamp(.84-light*.72+.1*weave,0.,1.);
  vec3 blueInk=mix(vec3(.002,.11,.98),vec3(.03,.6,1.),light);
  if(ctl.y>.5)blueInk=mix(vec3(.09,.3,1.),vec3(.29,.84,1.),light);
  vec3 ice=mix(vec3(.0,.83,.77),vec3(.0,.48,.64),deep);
  vec3 flame=mix(vec3(1.,.52,.09),vec3(1.,.125,.057),deep);
  blue=mix(mix(blueInk,ice,mint),flame,orange);
  if(ctl.y>.5)blue=mix(blue,vec3(1.,.97,.69),light*.26);
  float fl=sin(phase*96.+t*.31+v*3.)*.5+.5;
  if(particle<.5){alpha=(.125+dens*.18)*(.53+.53*near)*cov; if(mod(h,8.)<.5)alpha*=1.48;sz=1.;}
  else if(fine<.5){
     float flux=.5+.5*cos(phase*32.+v*4.-flow*2.);
     sz*=mix(.88,1.83,near)*(.73+.47*s+.2*flux);
     alpha=(.43+.35*r)*(.36+.62*near)*(.67+.31*fl)*cov;
  } else {
     sz*=mix(.64,2.35,near)*(.56+1.09*s*s);
     alpha=(.08+.49*r*r)*(.35+.58*near)*(1.-.35*j)*(.65+au.z*.6);
  }
  blue=mix(blue,vec3(.01,.9,.84),trace*.83);
  alpha*=ink*clear*(1.39+pulse+force*.5+trace*.74+.26*orange+.12*mint)*mix(1.,.78,ctl.y);
  alpha*=smoothstep(.068,.145,xy.y+.5)*(1.-smoothstep(.867,.948,xy.y+.5));
  // Reveal at the final radius. Random offsets on a LINE_STRIP connect distant vertices.
  float reveal=smoothstep(0.,1.,clamp(anim.z*1.32-.25*(.5+.5*cos(phase*2.-.65))-.07*v*v,0.,1.));
  xy*=1.+(1.-reveal)*.045;
  alpha*=reveal*trailAlpha;
  if(ctl.z<.5)blue=mix(vec3(.035,.155,.32),blue,.56+.31*reveal);
  sz*=1.+power.w*.24+pulse*.53;
}else{
  float mode=space.x;
  float w=1.-smoothstep(.0,1.,mode);
  float fraction=space.y;
  float focusIn=smoothstep(.05,.88,fraction)*w;
  float d=smoothstep(1.,2.,mode);
  float ix=float(gl_VertexID)/max(1.,style.z-1.);
  float row=h/max(1.,style.y-1.);
  float q=ix*2.-1.;
  float th=ix*2.*PI;
  float k=sin(5.*q+4.*v+t*.44)*.2+cos(3.*v-6.*q-t*.36)*.15;
  float wave=sin(q*9.+t*.55+v*2.)*.14+cos(q*4.-v*4.+t*.43)*.13;
  float needle=exp(-pow(abs(q-.14*sin(t*.7))*11.,2.)-pow(abs(v)*1.9,2.));
  vec3 field=vec3(q*.73,wave-.31*needle*(.5+sound.y+power.w)+k*.62,v*.8);
  field.y+=.022*v+power.y*.12*sin(q*24.+v*5.+t);
  field.y-=needle*(.08+.23*focusIn)+.047*fft;
  field.xy*=1.+.17*focusIn;
  field.xz=rot(.22+.14*sin(t*.22))*field.xz;
  field.yz=rot(.48)*field.yz;
  float ribbonId=floor(row*24.);
  float rf=ribbonId/24.;
  float angle=2.*PI*rf+t*.31+q*3.8;
  float width=sin(q*4.+rf*7.+t*.32)*.13+.25;
  float l=fract(row*24.)-.5;
  vec3 tracks=vec3(q*.87,sin(angle)*width+l*.052+v*.22,cos(angle)*.68);
  tracks.y+=.29*sin(q*3.-t*.41)*v+.07*sin(22.*q-rf*31.+t*1.32)*power.y;
  float isTracking=1.-clamp(abs(mode-1.)*2.7,0.,1.);
  float spreadTime=mix(mode<1.?0.:1.,fraction,isTracking);
  float activeLane=1.-smoothstep(.006,.05,abs(rf-.5)-.51*smoothstep(0.,.49,spreadTime));
  float band=smoothstep(.44,.92,spreadTime);
  tracks.y=mix(tracks.y,v*.58+.018*sin(q*20.+t+rf*14.),band*.72);
  tracks.xz=rot(-.28)*tracks.xz;
  float col=floor(ix*14.),line=floor(row*5.);
  vec2 block=vec2(fract(ix*14.)-.5,fract(row*5.)-.5);
  float lift=sin(1.2*col+line*1.8+t*2.)*.05+.17*power.w;
  vec3 keys=vec3((col-6.5+block.x*.90+line*.16)*.104,-.15+max(abs(block.x),abs(block.y))*.075+lift,(line-2.+block.y*.91)*.22);
  keys.xz=rot(.43)*keys.xz;keys.yz=rot(.76)*keys.yz;
  vec3 world=mix(mix(tracks,field,w),keys,d);
  float assemble=smoothstep(.0,.69,fraction)*smoothstep(1.6,2.,mode);
  vec3 cloud=vec3(q*.65, .31*sin(th*2.+v*4.+t*.5)+.4*v+.12*(s-.5),.37*cos(phase*2.+v*5.+t*.29));
  world=mix(world,cloud,clamp(smoothstep(1.52,1.98,mode)-assemble,0.,1.));
  world.xy+=vec2(s-.5,j-.5)*(.004+power.z*.015+fine*.062);
  world.xy+=vec2(.03*sound.x,0.);
  world.xz=rot(.17*(move.x-.5)+.03*touch.w)*world.xz;
  world.yz=rot(.2*(move.y-.5))*world.yz;
  xy=world.xy/(1.+world.z*.4)*.61;
  xy.x*=mix(.73,1.,smoothstep(.5,1.25,ratio));
  xy.y+=.027;
  float lit=clamp(.32-world.z*.75+.4*sin(th*3.+v*3.+t*.64)+.5*needle*w+power.w,0.,1.);
  blue=mix(vec3(.02,.20,.98),vec3(.02,.72,1.),lit);
  vec3 hot=mix(vec3(.94,.054,.015),vec3(1.,.52,.075),lit);
  vec3 jade=mix(vec3(.004,.35,.36),vec3(.04,.98,.60),lit);
  blue=mix(blue,jade,smoothstep(.61,1.,v*.18+lit*.95)*w);
  blue=mix(blue,jade,isTracking*(.25+.7*smoothstep(.2,.78,rf)));
  blue=mix(blue,hot,d*.93);
  blue=mix(blue,hot,isTracking*(1.-smoothstep(.04,.16,abs(rf-.5))));
  blue=mix(blue,vec3(.97,.99,.92),smoothstep(.71,1.12,lit)*.85);
  alpha=(.42+.54*s)*(.46+lit)*(.8+power.w*.45);
  alpha*=mix(1.,mix(.025,1.,activeLane),isTracking);
  alpha*=mix(1.,.46+needle*1.34,focusIn);
  if(fine>.5)alpha*=.27;
  sz*=mix(1.1,2.48,lit)*(.75+.56*r);
}
/* The acoustic ribbon opens into a bank of frequency slices. */
if(ctl.z>.5){
  float s0=anim.w;
  float slice=v*1.12;
  float x0=u-.5;
  float valley=.095*sin(u*5.3+slice*1.5+t*.27)+.05*cos(phase*2.2-slice*1.8-t*.3);
  float rotator=2.6*sin(phase*.68-s0*.8)+1.5*s0;
  float dz=slice*cos(rotator)+valley;
  float spectrumHeight=(au.z-.57)*.145+fft*.18;
  float blade=sin(rotator)*slice+valley;
  float rise=sin(phase*1.8+t*.31+slice*1.6)*.028 + .016*sin(phase*4.2-t*.42+slice*4.);
  float py=.015-x0*.25+valley+blade*(.053+.114*s0)+rise+dz*.045
    -spectrumHeight*(.55+.45*cos(10.*slice+phase))+.035*(r-.5)*particle;
  py+=fine*((j-.5)*.27+power.w*(r-.5)*.36);
  float px=x0*(1.12+.13*s0)+.045*dz;
  xy=vec2(px*ratio,py);
  float lit=smoothstep(-.17,.09,py);
  blue=mix(vec3(.01,.25,.79),vec3(.21,.72,1.),lit);
  blue=mix(blue,vec3(.0,.92,.72),smoothstep(.54,.85,u));\n  blue=mix(blue,vec3(1.,.25,.048),(1.-smoothstep(.08,.41,u))*smoothstep(-.99,-.14,slice));\n  blue=mix(blue,vec3(.93,.99,1.),lit*.9*pow(abs(cos(6.2*slice+phase-t*.44)),8.));
  alpha=(.32+.19*dz)*(.65+.35*lit)*(.51+.49*cos(4.1*slice+u*7.));
  alpha*=particle>.5?(fine>.5?.53:1.45):.58;
  sz=view.z*(.9+1.25*r+.4*dz);
}
color=vec4(blue,clamp(alpha,0.,1.));
gl_Position=vec4(xy/plane*vec2(2.,-2.),0.,1.);
gl_PointSize=clamp(sz,1.,7.);
}`;
const fs=`#version 300 es
precision highp float;
in vec4 color;out vec4 result;
uniform vec4 style;
void main(){float a=color.a;if(style.x>.5){float radius=distance(gl_PointCoord,vec2(.5));a*=1.-smoothstep(.20,.54,radius);}result=vec4(color.rgb,a);}`;
const hero=$('#home'),header=$('header'),letters=$('#letters'),lh=letters.getContext('2d'),copy=$('.cover'),title=$('h1'),late=$$('.later');
let introTime=0,entering=false,playhead=1,elapsed=0,quality=1,smooth=0,model=0,prev=0,count=0,period=0;
const curs={x:.5,y:.5,g:0,u:0,v:0,targetX:.5,targetY:.5,du:0,dv:0,over:false,p:null,speed:0,trigger:0,age:9};
const size=(cv,ratio)=>{let w=cv.clientWidth,h=cv.clientHeight;cv.width=Math.round(w*ratio);cv.height=Math.round(h*ratio);return [w,h,ratio]};
function geometry(canvas,lab){
const crossing=canvas.parentElement.id==="crossing";
const gl=canvas.getContext('webgl2',{alpha:true,antialias:!crossing&&!lab,depth:false,powerPreference:'high-performance',premultipliedAlpha:true});
if(!gl)return fallback(canvas,lab);
function shader(type,txt){let s=gl.createShader(type);gl.shaderSource(s,txt);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vs));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
const loc={};for(let name of ['spectrum','view','power','sound','move','anim','ctl','touch','space','style'])loc[name]=gl.getUniformLocation(program,name);
const vec=(key,...a)=>gl.uniform4f(loc[key],...a);const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);for(let j=0;j<3;j++){gl.enableVertexAttribArray(j);gl.vertexAttribPointer(j,4,gl.FLOAT,false,48,j*16)}
gl.enable(gl.BLEND);gl.clearColor(0,0,0,0);
let n=0,w=0,h=0,res=0,q=0,pts,cacheSignal=-1;
function resize(){q=quality;[w,h,res]=size(canvas,Math.min(devicePixelRatio||1,1.85)*(.74+q*.26));gl.viewport(0,0,canvas.width,canvas.height);n=crossing?Math.round(clamp(w*.83,420,1360)*q):lab?Math.round(344*q):Math.floor(clamp(2.03*w,1344,3950)*(.57+.43*q));pts=shape(n,w/h);cacheSignal=-1;gl.bufferData(gl.ARRAY_BUFFER,pts,gl.STATIC_DRAW)}
function draw(sc){
if(gl.isContextLost())return;
if(w!==canvas.clientWidth||h!==canvas.clientHeight||q!==quality)resize();
if(!(w*h))return;
// Sample envelopes across the continuous strip, keeping the spline and live FFT independent.
let use=sourceID>=0&&db[sourceID]?.p?.length?sourceID:state.preview;
if(!lab&&!crossing&&use!==cacheSignal){
  cacheSignal=use;
  let a=db[use].p;
  for(let j=0;j<n;j++){const u=j/(n-1),k=j*12;pts[k+9]=a[Math.min(a.length-1,Math.floor(u*a.length))]/99}
  gl.bufferSubData(gl.ARRAY_BUFFER,0,pts)
}
gl.clear(gl.COLOR_BUFFER_BIT);gl.blendFuncSeparate(gl.SRC_ALPHA,lab?gl.ONE:gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
const c=curs,a=signal;
vec('view',w,h,res,quality);vec('power',a.lo,a.mid,a.hi,a.amp);vec('move',c.x,c.y,c.u,c.v);vec('sound',a.pan,a.beat,a.pos,0);vec('anim',elapsed,smooth,playhead,sc);
gl.uniform1fv(loc.spectrum,a.bins);vec('ctl',+lab,+state.dark,+crossing,c.g);vec('touch',c.trigger,c.age,0,c.u);vec('space',model,state.fraction||0,0,0);
function batch(kind,rows,cols=n){rows=Math.max(4,Math.round(rows));vec('style',kind,rows,cols,0);gl.drawArraysInstanced(kind?gl.POINTS:gl.LINE_STRIP,0,cols,rows)}
if(crossing){batch(0,58*q);batch(1,56*q);batch(2,32*q)}else if(!lab){batch(0,80*(.6+q*.4));batch(1,102*q);batch(2,63*q)}else{batch(1,190*q);batch(2,73*q)}}
canvas.addEventListener('webglcontextrestored',()=>{if(!canvas.isConnected)return;state.art++;if(crossing)transitionGL=geometry(canvas,false);else if(lab)labGL=geometry(canvas,true);else mainGL=geometry(canvas,false)});
draw.suspend=()=>{if(w>0&&!gl.isContextLost()){canvas.width=1;canvas.height=1;w=h=0;q=-1;state.art++}};
return draw}
// Software rendering of the same ruled surface for tabs without a WebGL context.
// The control points, twist, projection, two warm folds and two mint folds are
// shared with the original ribbon. Interpolate between columns at pixel scale.
function softwareCover(cv){
 const ctx=cv.getContext('2d',{alpha:true,willReadFrequently:true});
 const {sin,cos,abs,min,max,PI,exp,floor,sqrt}=Math;
 const remap=(x,a,b)=>{const z=max(0,min(1,(x-a)/(b-a)));return z*z*(3-2*z)};
 let width,height,W,H,N,R,cloud,pts,previous,buffer,data,stamp=0,revision=-1,lastSc=0;
 function reshape(){
   width=cv.clientWidth;height=cv.clientHeight;
   const scale=min(devicePixelRatio||1,1.65,sqrt(2800000/(width*height)));
   W=cv.width=Math.round(width*scale);H=cv.height=Math.round(height*scale);
   N=Math.round(min(1070,max(478,W*.425)));R=Math.round(min(88,max(60,H*.081)));
   pts=shape(N,W/H);previous=new Float32Array(R*2);
   buffer=ctx.createImageData(W,H);data=buffer.data;
   let seed=138742;
   cloud=Float32Array.from({length:N*R*4},()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296)
 }
 // Composite a translucent grain onto its neighbors in the shared surface.
 function mark(id,ink,red,green,blue){
   const a=data[id+3],next=ink+a-ink*a/255;
   if(next<.7)return;
   if(a===0){data[id]=red;data[id+1]=green;data[id+2]=blue}
   else{
    const part=ink/next;
    data[id]+=(red-data[id])*part;data[id+1]+=(green-data[id+1])*part;data[id+2]+=(blue-data[id+2])*part
   }
   data[id+3]=next
 }
 function grain(x,y,a,r,g,b){
   const ix=x|0,iy=y|0;
   if(ix<0||iy<0||ix>=W-1||iy>=H-1)return;
   const k=(iy*W+ix)*4,fx=x-ix,fy=y-iy;
   mark(k,a*(1-fx)*(1-fy),r,g,b);mark(k+4,a*fx*(1-fy),r,g,b);
   mark(k+W*4,a*(1-fx)*fy,r,g,b);mark(k+W*4+4,a*fx*fy,r,g,b)
 }
 function render(sc){
  if(!cv.clientWidth||!cv.clientHeight)return;
  const resized=width!==cv.clientWidth||height!==cv.clientHeight;
  const now=performance.now();
  if(!resized&&now-stamp<27&&revision===state.art&&lastSc===sc&&!entering)return;
  if(resized)reshape();
  stamp=now;revision=state.art;lastSc=sc;
  if(!playhead){ctx.clearRect(0,0,W,H);return}
  data.fill(0);
  const ratio=W/H,px=W/width,mob=1-remap(ratio,.72,1.27),dark=state.dark;
  const tau=2*PI,t=elapsed,flow=smooth*tau,audioPeaks=db[sourceID]?.p?.length?db[sourceID].p:db[state.preview].p;
  const focus=remap(sc,0,.78),join=remap(sc,.28,.61);
  const zoom=1+.53*focus,drift=t*.39,leave=1-remap(sc,.755,.88);
  const power=signal,c=curs,mx=(c.x-.5)*ratio,my=c.y-.5;
  for(let i=0;i<N;i++){
   const k=i*12,u=pts[k+8],phase=tau*u,normalX=pts[k+6],normalY=pts[k+7];
   const peak=audioPeaks[min(audioPeaks.length-1,floor(u*audioPeaks.length))]/99||0;
   const fft=power.bins[min(63,floor(u*64))]*min(1,power.amp*4);
   const z0=pts[k+2],spread=pts[k+3]*(.91+.11*sin(phase*10+t*.65)+power.lo*.38);
   const core=1-remap(abs(pts[k]-.5),.21,.48);
   let bx=(pts[k]-.5)*(1.032+mob*.41)*ratio,by=pts[k+1]-.5+mob*(pts[k+1]-.51)*.165*core;
   by+=.014*sin(phase*9+t*.36)+.009*cos(phase*16-t*.36)+.01*cos(phase*3+t*.7);
   bx*=1-z0*.135;by*=1-z0*.135;
   const spin=pts[k+4]+sin(phase*6-t*.36)*.41+c.v*.24,cvv=phase*13-t*.43;
   const pd=abs(u-c.trigger),dist=min(pd,1-pd);
   const pulse=exp(-abs(dist-c.age*.27)*130)*(1-remap(c.age,1.35,1.92))+max(0,1-abs(u-power.pos)*85)*(power.beat*.8+power.amp*.5);
   const colorU=u+.009*sin(t*.38+phase),run=sin(phase*9-flow),luma=pts[k+5];
   // Compute column terms once for every strand in this cross-section.
   let arc=0,widthWave=0,trailAlpha=1;
   if(join>0){
    const edge=remap(u,0,.14)*(1-remap(u,.84,1));
    const swell=.5+.5*sin(phase*2.72+drift+.7);
    arc=.322+.041*sin(phase*1.64-drift+.52)
      +.018*sin(phase*3.53+drift*.64-.3)+.007*cos(phase*6.24-drift);
    widthWave=(.014+.039*swell+.009*peak)*(.25+.75*edge);
    const flattenWave=remap(sc,.56,.739);arc=mix(arc,.312,flattenWave);widthWave=mix(widthWave,.0028+.029*Math.pow(peak,1.36),flattenWave);trailAlpha=mix(1,mix(edge*(.34+.26*swell),.81,flattenWave)*leave,join);
   }
   for(let j=0;j<R;j++){
    const v=2*j/(R-1)-1,at=(i*R+j)*4,r=cloud[at],s=cloud[at+1],f=cloud[at+2],q=cloud[at+3];
    const ang=spin+v*.5,sa=sin(ang),ca=cos(ang);
    const ripple=sin(phase*10+v*3.8-flow)*.12+sin(phase*17-v*5.4+flow*.8)*.063
     +cos(v*2.8+phase*7-t*.33)*.22+.06*sin(v*6-cvv*2)+.038*sin(v*11+cvv*2.3);
    const depth=ca*v-sa*ripple,z=z0+depth*.49,near=max(0,min(1,.56+z*.48));
    let rail=sa*v+ca*ripple+(.028+.32*fft)*peak*cos(v*7+phase*8-t*.5)+fft*(.16*cos(v*6+t)+.12*(r-.5));
    rail+=pulse*(v*.28+.15)+power.amp*.043*sin(phase*21+t*2);
    const side=spread*(depth*.3+.1*cos(v*4+cvv)),across=spread*rail;
    const lens=1/(1-.135*z);
    let x=(bx+normalX*across+normalY*side+((c.x-.5)*.032+.018*power.pan)*z+.026*c.u*(z+.45))*lens;
    let y=(by+normalY*across-normalX*side+(c.y-.5)*.032*z-.013*c.v*(z+.45))*lens;
    if(c.g>.01){
     const dx=x-mx,dy=y-my,dd=dx*dx+dy*dy;
     if(dd<.12){const ds=sqrt(dd)+.0001,force=exp(-dd*65)*c.g*(.029+.009*sin(ds*71-t*5.3))/ds;x+=dx*force;y+=dy*force}
    }
    x*=zoom;y=(y-.205*focus)*zoom;
    if(join>0){
     x=mix(x,(u-.5)*.98*ratio+.012*depth*(1-.88*remap(sc,.56,.739)),join);
     y=mix(y,arc+widthWave*mix(.56*v+.64*rail+.19*depth,v+.13*rail,remap(sc,.56,.739)),join);
    }
    const ax=abs(x/ratio),ay=abs(y);
    const arrive=remap(playhead*1.32-.25*(.5+.5*cos(phase*2-.65))-.07*v*v,0,1);
    const radius=1+(1-arrive)*.045;
    const X=(.5+x*radius/ratio)*W,Y=(.5+y*radius)*H;
    const startX=previous[2*j],startY=previous[2*j+1];
    previous[2*j]=X;previous[2*j+1]=Y;
    if(!i||X< -50||X>W+50||Y< -45||Y>H+45||!arrive)continue;
    const halo=remap(ay-.145+max(0,ax-.19)*.8,0,.13);
    let clear=(.024+.976*halo)*(.12+.88*min(1,remap(ax,.295,.455)+remap(ay,.152,.304)));
    clear*=mix(1,remap(ax,.338,.54)+remap(ay,.168,.292),mob);
    clear*=remap(y+.5,.068,.145)*(1-remap(y+.5,.867,.948));
    const coverage=Math.pow(max(0,1-abs(v)),.26)*.7+.27;
    const weave=sin(v*35+phase*6+run*1.4),flowU=colorU+.006*v+.006*weave;
    const warm=1-min(remap(abs(flowU-.353),.012,.067),remap(abs(flowU-.787),.006,.051));
    const mint=1-min(remap(abs(flowU-.162),.012,.064),remap(abs(flowU-.621),.01,.066));
    const shade=.5+.5*sin(phase*8+v*2-flow*.53);
    const lit=max(0,min(1,.42*shade+.18*weave+.13*v+.08+.25*(1-remap(near,.1,.9))+.35*pulse));
    const deep=max(0,min(1,.84-lit*.72+.1*weave));
    const redBase=mix((dark?23+49*lit:1+7*lit)*(1-mint),255,warm);
    const greenBase=mix(mix(dark?76+138*lit:28+125*lit,212-89*deep,mint),133-101*deep,warm);
    const blueBase=mix(mix(250+5*lit,196-33*deep,mint),23-9*deep,warm);
    const saturation=.56+.31*arrive, red=mix(9,redBase,saturation),green=mix(40,greenBase,saturation),blue=mix(82,blueBase,saturation);
    const ink=luma*(.65+.47*near)*clear*coverage*(1+.5*fft)*(1.39+pulse+.26*warm+.12*mint)*(dark?.78:1)*arrive*trailAlpha;
    if(ink<.002)continue;
    const dx=X-startX,dy=Y-startY,len=sqrt(dx*dx+dy*dy);
    if(len>W*.07)continue;
    const density=.54+.36*shade+.19*weave;
    const strength=(.125+.18*density)*(.53+.53*near)*(j%8===0?1.48:1);
    const steps=max(1,min(18,Math.ceil(len*.94)));
    const line=min(190,ink*strength*199*min(1,len)*px);
    if(line>.65)for(let m=0;m<steps;m++)grain(X-dx*m/steps,Y-dy*m/steps,line,red,green,blue);
    const along=s-.5,off=(r-.5)*spread*H;
    const grainX=X+dx*along+normalX*off*.013,grainY=Y+dy*along+normalY*off*.013;
    grain(grainX,grainY, min(247,ink*(62+156*r)*(.68+.49*near)*px),red,green,blue);
    const spray=off*(.034+peak*.105+q*q*q*.87+power.amp*1.28)+(f-.5)*.035*spread*H;
    const intensity=min(224,ink*(28+145*f*f)*(.42+.66*near)*px);
    const rx=X+normalX*spray+dx*(q-.5)+join*H*(r-.5)*.04;
    const ry=Y+normalY*spray+dy*(q-.5)+join*H*(s-.5)*(.023+.089*q*q);
    grain(rx,ry,intensity,red,green,blue);
    if(q>.84&&near>.47){grain(rx+px*.7,ry+.32,intensity*.94,red,green,blue);grain(rx+.17,ry+px*.79,intensity*.74,red,green,blue)}
   }
  }
  ctx.putImageData(buffer,0,0);
 }
 render.suspend=()=>{if(width){cv.width=cv.height=1;width=height=0;buffer=data=previous=cloud=pts=null}};
 return render
}

function fallback(cv,lab){
if(!lab&&cv.id==="field")return softwareCover(cv);
const ctx=cv.getContext('2d');let w,h,d,pts;return sc=>{
if(w!==cv.clientWidth||h!==cv.clientHeight){[w,h,d]=size(cv,Math.min(1.5,devicePixelRatio));ctx.setTransform(d,0,0,d,0,0);pts=shape(1300,w/h)}
ctx.clearRect(0,0,w,h);ctx.fillStyle=lab?'#4aa8ff':state.dark?'#639bff':'#0057e8';
for(let row=0;row<62;row++){const v=row/31-1;for(let i=0;i<1300;i++){const k=i*12,u=i/1300,ang=pts[k+4]+v*.55+Math.sin(u*36+elapsed*.32)*.38,z=pts[k+2]+Math.cos(ang)*v*.52;
let amp=h*pts[k+3]*(Math.sin(ang)*v+.16*Math.cos(v*5+u*40+elapsed*.55)+signal.amp*Math.sin(40*u)*.28);
let x=w*(pts[k]+(pts[k]-.5)*.06*z)+pts[k+6]*amp,y=h*(pts[k+1]+.019*Math.cos(u*40+elapsed*.45)-sc*.2)+pts[k+7]*amp;
if(lab){x=w*(.07+u*.86);y=h*(.5+v*.19+Math.sin(u*7+elapsed+model*v*4)*.19+Math.sin(v*3+u*8)*.08)}
if(i%6===0){let f=i/1300;ctx.fillStyle=lab?['#48beff','#48eab5','#ff6b30'][state.cap]:(Math.abs(f-.35)<.054||Math.abs(f-.78)<.042?'#ff4820':Math.abs(f-.16)<.05||Math.abs(f-.62)<.067?'#00a899':state.dark?'#6f9dff':'#1647ee')}
ctx.globalAlpha=clamp((lab?.4:(.42+z*.22)*pts[k+5])*playhead);let sz=1.28+.4*z;ctx.fillRect(x,y,sz,sz)}}}}
let mainGL,labGL,transitionGL;
function create(cv,l){try{return geometry(cv,l)}catch(e){console.warn(e.message);const next=cv.cloneNode();cv.replaceWith(next);return fallback(next,l)}}
mainGL=create($('#field'),false);
$('#field').addEventListener('webglcontextlost',e=>{e.preventDefault();const old=e.target;if(!old.isConnected)return;const fresh=old.cloneNode();old.replaceWith(fresh);mainGL=softwareCover(fresh);control(fresh,false);state.art++},{once:true});
function pulse(x,y){let min=1e3;for(let j=0;j<460;j++){let p=sample(j/460),dist=Math.hypot((p[0]-x)*1.6,p[1]-y);if(dist<min){curs.trigger=j/460;min=dist}}curs.age=0;state.art++}
function control(el,l){
function point(e){let box=el.getBoundingClientRect();curs.targetX=(e.clientX-box.x)/box.width;curs.targetY=(e.clientY-box.y)/box.height}
el.onpointerdown=e=>{if(e.button!==0)return;point(e);curs.p=[e.clientX,e.clientY];curs.over=true;el.setPointerCapture(e.pointerId)};
el.onpointermove=e=>{point(e);curs.over=true;if(curs.p){curs.du=clamp((e.clientX-curs.p[0])/140,-2,2);curs.dv=clamp((e.clientY-curs.p[1])/130,-2,2);curs.speed=clamp(curs.du*1.9,-3,3);state.art++}};
el.onpointerup=e=>{if(!curs.p)return;let dx=e.clientX-curs.p[0],dy=e.clientY-curs.p[1];if(l&&Math.abs(dx)>32)state.choose?.((state.cap+(dx<0?1:2))%3);else if(Math.abs(dx)+Math.abs(dy)<12)pulse(curs.targetX,curs.targetY);curs.p=null;curs.du=curs.dv=0};
el.onpointerleave=()=>{curs.over=false;if(!curs.p)curs.targetX=curs.targetY=.5};el.onpointercancel=()=>{curs.p=null;curs.du=curs.dv=0;curs.over=false}}
control($('#field'),false);
let dots=[],bounds;
let inkMask, pendingIntro=true, fontsReady=false;
function trace(){
 const [w,h]=size(letters,Math.min(2,devicePixelRatio||1));
 if(!w||!h||!letters.width||!letters.height){finish();return false}
 const r=hero.getBoundingClientRect(), box=title.getBoundingClientRect();
 const m=document.createElement('canvas');m.width=letters.width;m.height=letters.height;
 inkMask=m;
 const cr=m.getContext('2d'),sx=m.width/w,sy=m.height/h;
 cr.setTransform(sx,0,0,sy,0,0);
 const marker=document.createElement('i');
 marker.style.cssText='display:inline-block;width:0;height:0;vertical-align:baseline';
 title.firstElementChild.append(marker);
 const base=marker.getBoundingClientRect().top-r.top;marker.remove();
 bounds=[box.left-r.left,box.top-r.top,box.width,box.height];
 for(const el of title.children){
  const b=el.getBoundingClientRect(),cs=getComputedStyle(el);
  cr.font=cs.fontStyle+' '+cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;
  if('letterSpacing' in cr)cr.letterSpacing=cs.letterSpacing;
  const str=el.textContent;
  cr.save();cr.translate(b.x-r.x,base);
  cr.scale(b.width/Math.max(cr.measureText(str).width,1),1);
  cr.fillText(str,0,0);cr.restore();
 }
 const layer=document.createElement('canvas');layer.width=w;layer.height=h;
 const lc=layer.getContext('2d',{willReadFrequently:true});
 lc.drawImage(m,0,0,w,h);
 const data=lc.getImageData(0,0,w,h).data;
 dots=[];const pitch=w>1560?3:w>720?2:1;
 const x0=Math.max(0,Math.floor(bounds[0]-14)),x1=Math.min(w,bounds[0]+bounds[2]+14);
 const y0=Math.max(0,Math.floor(bounds[1]-15)),y1=Math.min(h,bounds[1]+bounds[3]+15);
 for(let y=y0;y<y1;y+=pitch)for(let x=x0;x<x1;x+=pitch)if(data[(y*w+x)*4+3]>90){
  let z=Math.random(),d=Math.random(),u=(x-bounds[0])/bounds[2];
  dots.push([x,y,u,d,z,pitch*(.55+.4*d)]);
 }
 lh.setTransform(sx,0,0,sy,0,0);
}
function paintIntro(t){
 const w=letters.clientWidth,h=letters.clientHeight;
 const [left,top,width,cap]=bounds,mid=top+cap*.53;
 lh.clearRect(0,0,w,h);lh.globalAlpha=1;
 const alpha=fade((t-.86)/.64);
 title.style.opacity=alpha;
 late.forEach(el=>{const a=fade((t-1.52)/.82);el.style.opacity=a;el.style.transform='translateY('+((1-a)*10)+'px)'});
 playhead=fade((t-1.18)/1.65);
 if(alpha<1){
  const tones=state.dark?['#b2ceff','#46c4ff','#7896ff']:['#091f53','#123f90','#087799'];
  for(const [x,y,u,d,z,rad] of dots){
   const age=t-.3*u-.23*z;if(age<=0)continue;
   const settle=fade((age-.04)/.86),free=1-settle;
   if(d>settle*.92+.08)continue;
   const pitch=Math.sin(u*32-t*5+z*1.5)*.4+Math.sin(54*u+t*6)*.23;
   const a=fade(age/.18)*(1-alpha)*(.4+.6*z);
   lh.globalAlpha=a;lh.fillStyle=tones[d<.55?0:d<.9?1:2];
   const start=mid+cap*(pitch*(.4+z)+(.5-z)*.55);
   lh.fillRect(x-free*(z-.37)*width*.058,mix(start,y,settle),rad,rad);
  }
 }
 if(t>1.24&&t<2.64){
  // A single pulse travels within the letterforms, then continues across the outer ribbon.
  const k=clamp((t-1.24)/1.4),band=width*.145,center=left-band+k*(width+2*band);
  const wash=lh.createLinearGradient(center-band,0,center+band,0);
  wash.addColorStop(0,'rgba(29,71,255,0)');wash.addColorStop(.22,'#123a88');
  wash.addColorStop(.51,state.dark?'#55edff':'#1682a8');wash.addColorStop(.69,'#133b91');wash.addColorStop(1,'rgba(24,80,255,0)');
  lh.globalAlpha=state.dark?.55:.62;lh.fillStyle=wash;lh.fillRect(center-band,top-6,band*2,cap+12);
  lh.beginPath();lh.lineWidth=clamp(cap*.023,1.4,4.5);lh.lineJoin='round';
  for(let a=-1;a<=1;a+=.005){
   const x=center+band*a,y=mid+cap*.22*Math.sin(23*a)*Math.exp(-a*a*12);
   if(a===-1)lh.moveTo(x,y);else lh.lineTo(x,y);
  }
  const line=lh.createLinearGradient(center-band,0,center+band,0);
  line.addColorStop(0,'#cffaff00');line.addColorStop(.5,'#e4ffff');line.addColorStop(1,'#cffaff00');
  lh.strokeStyle=line;lh.stroke();lh.globalAlpha=1;
  lh.globalCompositeOperation='destination-in';lh.drawImage(inkMask,0,0,w,h);lh.globalCompositeOperation='source-over';
 }
 lh.globalAlpha=1;
}
function finish(){
 entering=false;playhead=1;letters.hidden=true;title.style.opacity='';
 late.forEach(el=>el.removeAttribute('style'));state.art++;dots=[];inkMask=null;
}
function begin(){
 if(!pendingIntro||!fontsReady||document.hidden||scrollY>20)return;
 pendingIntro=false;
 if(!state.motion){finish();return}
 entering=true;letters.hidden=false;if(trace()===false)return;introTime=performance.now();paintIntro(0);
}
if(state.motion&&scrollY<20&&(!location.hash||location.hash==='#home')){
 [title,...late].forEach(el=>el.style.opacity=0);playhead=0;
}else finish();
document.fonts.ready.then(()=>{fontsReady=true;if(scrollY>20)finish();else begin()});
addEventListener('pageshow',e=>{if(e.persisted){pendingIntro=true;begin()}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)begin()});
const lab=$('#hearing');let prior=-1,sc0=-1,lastHero=0,lastLab=0,lastCross=0;
const art=hero.querySelector('.art');
function approach(bounds,sc){const trail=bounds.bottom>0?4.7*fade((sc-.065)/.42):0;art.style.transform=trail?'translate3d(0,'+trail+'%,0)':'';}
function frame(ms){
requestAnimationFrame(frame);if(document.hidden||document.documentElement.classList.contains('libraryOpen'))return;let delta=Math.min(75,ms-prev);prev=ms;
const r=hero.getBoundingClientRect(),on=r.bottom>2,isLab=false,cv=null;
const sc=state.motion?clamp(-r.y/r.height):0;
if(on)art.style.transform=sc?("translateY("+(3*sc)+"%)"):"";
const cross=$('#crossing canvas'),cr=cross.getBoundingClientRect(),inCross=cr.top<innerHeight&&cr.bottom>0;
if(pendingIntro&&on&&scrollY<=20)begin();
if(entering){const t=Math.max(0,ms-introTime)*.001;if(t>=2.85||sc>.10||!state.motion)finish();else paintIntro(t)}
let dt=state.motion?delta/1000:0;
if(!audio.paused||signal.amp>.002){analyse();state.meters?.(ms,on)}
if(on)lastHero=ms;else if(lastHero&&ms-lastHero>1800){mainGL?.suspend?.();lastHero=0}
if(isLab)lastLab=ms;else if(lastLab&&ms-lastLab>1600){labGL?.suspend?.();lastLab=0}
if(inCross)lastCross=ms;else if(lastCross&&ms-lastCross>1300){transitionGL?.suspend?.();lastCross=0}
if(!isLab&&!on&&!entering&&!inCross)return;
if(!state.motion&&sc===sc0&&state.art===prior&&audio.paused&&(!on||$('#field').width>1)&&(!isLab||(labGL&&cv.width>1))&&(!inCross||(transitionGL&&cross.width>1)))return;
prior=state.art;sc0=sc;let c=curs;c.age+=dt;let damp=1-Math.exp(-delta*.009);
c.u=mix(c.u,c.du,damp);c.v=mix(c.v,c.dv,damp);if(!c.p)c.speed*=Math.exp(-delta*.0028);
c.x=mix(c.x,c.targetX,damp);c.y=mix(c.y,c.targetY,damp);c.g=mix(c.g,+c.over,damp);
smooth+=dt*(.11+c.speed);elapsed+=dt*(.8+signal.amp*.65+c.speed*1.3);
if(on){
copy.style.opacity=1-fade(sc/.81);copy.style.transform='translateY('+sc*r.height*.14+'px) scale('+(1-.12*sc)+')';mainGL(sc);
}
if(inCross){if(!transitionGL)transitionGL=create(cross,false);transitionGL(state.motion?clamp((innerHeight-cr.top)/(cr.height+innerHeight)):.62)}
if(isLab){if(!labGL)labGL=create(cv,true);model=state.motion?mix(model,state.capGoal,damp*.68):state.capGoal;labGL(0)}
if(!entering&&dt>0&&delta<=75){period+=delta;count++;if(count===55){if(period/count>29&&quality>.54)quality-=.18;count=period=0}}
}
document.addEventListener('visibilitychange',()=>{prev=performance.now()});
addEventListener('resize',()=>{state.art++;if(entering)trace()});requestAnimationFrame(frame)
})();

