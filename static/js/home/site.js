const domainGallery=mountDomainGallery($('#domainScene'),$('#domainTrack'),$('#domainContent'));
function createGallery(){domainGallery.rebuild(dataset)}
function layoutGallery(){domainGallery.layout()}

function planJump(id){domainGallery.leaveFor(id)}
document.addEventListener('click',e=>{let a=e.target.closest('a[href^="#"]');if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey)planJump(a.hash.slice(1))},true);
function go(id){if(id==="tasks")id="protocol";planJump(id);$('#'+id).scrollIntoView({behavior:state.motion?'smooth':'instant',block:'start'})}
function jumpSearch(id,key){openLibrary({[id]:key})}

function showSkillOverlap(){
 const note=$('#skillOverlap');
 if(!note)return;
 const n=dataset.length;
 const multi=dataset.filter(t=>t.caps.length>=2).length;
 const triple=dataset.filter(t=>t.caps.length===3).length;
 if(!n){note.hidden=true;return}
 note.hidden=false;
 $('#multi20').textContent=(multi*100/n).toFixed(1)+'%';
 $('#triple20').textContent=triple;
}
function refresh(){createGallery();showSkillOverlap();protocol();state.art++}
let pending=false;
function scrollUpdate(){pending=false;
$('#progress').style.transform='scaleX('+clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')';
layoutGallery()}
function queuePage(){if(!pending){pending=true;requestAnimationFrame(scrollUpdate)}}
addEventListener('scroll',queuePage,{passive:true});addEventListener('resize',queuePage);
refresh();mountPerformance($('#board'));planJump(location.hash.slice(1));queuePage();

// Initial fragment jumps can precede the final layout of the animated domain scene.
// Align only on a fresh visit. Leave browser history restoration and user scroll alone.
(()=>{
 const hash=location.hash,section=document.getElementById(hash.slice(1));
 if(!section||performance.getEntriesByType('navigation')[0]?.type==='back_forward')return;
 const cancel=new AbortController();
 for(const event of ['wheel','touchstart','pointerdown','keydown']){
   addEventListener(event,()=>cancel.abort(),{once:true,passive:true,signal:cancel.signal});
 }
 addEventListener('load',async()=>{
   await document.fonts.ready;
   requestAnimationFrame(()=>requestAnimationFrame(()=>{
     if(cancel.signal.aborted||location.hash!==hash||section.hidden)return;
     cancel.abort();
     const top=scrollY+section.getBoundingClientRect().top-navHeight()-1;
     window.scrollTo({top:Math.max(0,top),behavior:'instant'});
   }));
 },{once:true,signal:cancel.signal});
})();
