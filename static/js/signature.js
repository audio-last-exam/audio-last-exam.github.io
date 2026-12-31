'use strict';
function aleSignature(){
 // Give each crest a wider envelope while keeping adjacent strands in order.
 const line=t=>{
  const y=(mid,width)=>Number((mid+t*width).toFixed(2));
  return [
   `M6 ${y(94,.45)} C54 ${y(94,.45)} 74 ${y(35,16)} 118 ${y(35,16)}`,
   `C139 ${y(35,16)} 151 ${y(48,2.2)} 165 ${y(61,2.2)}`,
   `C179 ${y(74,2.2)} 195 ${y(87,11)} 216 ${y(87,11)}`,
   `C235 ${y(87,11)} 245 ${y(80,1.8)} 257 ${y(71,1.8)}`,
   `C269 ${y(62,1.8)} 279 ${y(54,10)} 296 ${y(54,10)}`,
   `C322 ${y(54,10)} 334 ${y(79,1.3)} 358 ${y(79,1.3)}`
  ].join(' ');
 };
 const traces=Array.from({length:19},(_,i)=>{
  const t=(i-9)/9;
  return `<path d="${line(t)}" opacity="${(.42+.23*t*t).toFixed(2)}" stroke-width=".75"/>`;
 }).join('');
 return `<svg class="aleSignature" viewBox="0 0 400 122" fill="none" aria-hidden="true">
  <defs><linearGradient id="aleFlow" gradientUnits="userSpaceOnUse" x1="6" x2="358">
   <stop stop-color="#91adc9" stop-opacity=".18"/>
   <stop offset=".22" stop-color="#668db9"/>
   <stop offset=".41" stop-color="#335d92"/>
   <stop offset=".6" stop-color="#82a5ce"/>
   <stop offset=".8" stop-color="#486f9f"/>
   <stop offset="1" stop-color="#7d9dc6" stop-opacity=".6"/>
  </linearGradient></defs>
  <g stroke="url(#aleFlow)" stroke-linecap="round">${traces}</g>
  <path class="audioGleam" d="${line(0)}" pathLength="100" stroke="#5886bf" stroke-linecap="round" stroke-width="1.45"/>
  <g fill="#3368c5"><circle class="rippling" cx="378" cy="79" r="9" opacity=".12"/><circle cx="378" cy="79" r="6.5"/></g>
 </svg>`;
}
