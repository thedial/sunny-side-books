/* Print look chrome: the buttons, word card, hunt chips, shelf and page turn, plus one paper-grain tile. Styles apply
   under body[data-look="print"]; PRINT_ICON swaps the default emoji for drawn icons in the same inks. */
const PRINT_ICON=(()=>{ const I=INK, sv=b=>`<svg class="pi" viewBox="0 0 24 24" aria-hidden="true">${b}</svg>`;
  const bug=`<circle cx="12" cy="7" r="3.4" fill="${I.plum}"/><ellipse cx="12" cy="14" rx="7.5" ry="7" fill="${I.coral}"/><path d="M12 7.5v13.4" stroke="${I.plum}" stroke-width="1.4"/><circle cx="8.8" cy="12.5" r="1.5" fill="${I.plum}"/><circle cx="15.2" cy="12.5" r="1.5" fill="${I.plum}"/><circle cx="9.4" cy="17" r="1.3" fill="${I.plum}"/><circle cx="14.6" cy="17" r="1.3" fill="${I.plum}"/>`;
  return {
    '🐞':sv(bug),
    '🐝':sv(`<ellipse cx="12" cy="13" rx="7" ry="5.5" fill="${I.mustard}"/><path d="M10 8v10M14 8v10" stroke="${I.plum}" stroke-width="2"/><ellipse cx="9" cy="6.5" rx="3.5" ry="2.5" fill="${I.cream}"/><ellipse cx="15" cy="6.5" rx="3.5" ry="2.5" fill="${I.cream}"/><circle cx="18" cy="12" r="1.2" fill="${I.plum}"/>`),
    '🐛':sv(`<circle cx="5" cy="15" r="3.2" fill="${I.teal}"/><circle cx="9.5" cy="14" r="3.2" fill="${I.tealL}"/><circle cx="14" cy="14" r="3.2" fill="${I.teal}"/><circle cx="18.5" cy="12" r="3.6" fill="${I.tealL}"/><circle cx="19.5" cy="11.2" r="1" fill="${I.plum}"/>`),
    '🐌':sv(`<path d="M3 18h16c1.5 0 2-1 2-2" stroke="${I.mustardD}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="11" cy="12" r="6" fill="${I.coral}"/><path d="M11 12a2.5 2.5 0 1 1 2.5 2.5" stroke="${I.plum}" stroke-width="1.5" fill="none"/><path d="M19 15l1-5" stroke="${I.mustardD}" stroke-width="1.6"/>`),
    '🦑':sv(`<path d="M12 2c4 3 5 7 4 10H8C7 9 8 5 12 2z" fill="${I.coral}"/><path d="M9 12l-2 8M11 12l-1 9M13 12l1 9M15 12l2 8" stroke="${I.coral}" stroke-width="2" stroke-linecap="round"/><circle cx="10.5" cy="9" r="1" fill="${I.plum}"/><circle cx="13.5" cy="9" r="1" fill="${I.plum}"/>`),
    '🐙':sv(`<circle cx="12" cy="9" r="6" fill="${I.coral}"/><path d="M7 13q-3 5 0 7M10 14q-1 5 1 7M14 14q1 5-1 7M17 13q3 5 0 7" stroke="${I.coral}" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="10" cy="9" r="1.1" fill="${I.plum}"/><circle cx="14" cy="9" r="1.1" fill="${I.plum}"/>`),
    '🐠':sv(`<path d="M3 12c4-6 11-6 15 0-4 6-11 6-15 0z" fill="${I.mustard}"/><path d="M18 12l4-4v8z" fill="${I.coral}"/><path d="M9 7v10M13 7v10" stroke="${I.coral}" stroke-width="1.6"/><circle cx="6.5" cy="11" r="1.1" fill="${I.plum}"/>`),
    '🥚':sv(`<ellipse cx="12" cy="13" rx="6.5" ry="8.5" fill="${I.cream}" stroke="${I.mustardD}" stroke-width="1.5"/><ellipse cx="9.5" cy="10" rx="1.5" ry="2.5" fill="#fff" opacity=".8"/>`),
    '⭐':sv(`<path d="M12 2.5l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.8 6.2 20l1.4-6.4-4.9-4.4 6.5-.7z" fill="${I.mustard}"/>`),
    '👀':sv(`<ellipse cx="8" cy="12" rx="4" ry="5" fill="${I.cream}" stroke="${I.plum}" stroke-width="1.4"/><ellipse cx="16" cy="12" rx="4" ry="5" fill="${I.cream}" stroke="${I.plum}" stroke-width="1.4"/><circle cx="9" cy="13" r="2" fill="${I.plum}"/><circle cx="17" cy="13" r="2" fill="${I.plum}"/>`),
    '🚪':sv(`<rect x="5" y="3" width="14" height="19" rx="1.5" fill="${I.coral}"/><path d="M7.5 5.5h9v14h-9zM7.5 5.5l9 14M16.5 5.5l-9 14" fill="none" stroke="${I.cream}" stroke-width="1.5"/><circle cx="15" cy="13" r="1" fill="${I.mustard}"/>`),
    '🌿':sv(`<path d="M3 19c0-6 4-10 9-10s9 4 9 10z" fill="${I.teal}"/><path d="M6 19c0-4 3-7 6-7s6 3 6 7" fill="${I.tealL}"/>`),
    '🌳':sv(`<rect x="11" y="13" width="2.5" height="9" fill="${I.plum}"/><circle cx="12" cy="9.5" r="7" fill="${I.leaf}"/><circle cx="9" cy="8" r="1.3" fill="${I.coral}"/><circle cx="14.5" cy="11" r="1.3" fill="${I.coral}"/>`),
    '🌾':sv(`<rect x="3" y="8" width="18" height="12" rx="2" fill="${I.mustard}"/><path d="M3 12h18M3 16h18" stroke="${I.mustardD}" stroke-width="1.2"/><path d="M8 8v12M16 8v12" stroke="${I.coral}" stroke-width="1.6"/>`),
    '📦':sv(`<rect x="3" y="8" width="18" height="13" rx="1.5" fill="${I.mustard}"/><path d="M2 5h20v4H2z" fill="${I.coral}"/><path d="M12 5v16" stroke="${I.coral}" stroke-width="3"/>`),
    '🛏️':sv(`<rect x="3" y="9" width="18" height="11" rx="2" fill="${I.coral}"/><path d="M3 13h18M3 17h18M9 9v11M15 9v11" stroke="${I.cream}" stroke-width="1.4"/><circle cx="12" cy="7" r="3" fill="${I.skin}"/>`),
    '📚':sv(`<rect x="3" y="5" width="4" height="15" rx="1" fill="${I.coral}"/><rect x="8" y="3" width="4" height="17" rx="1" fill="${I.teal}"/><rect x="13.5" y="6" width="4" height="14" rx="1" fill="${I.mustard}" transform="rotate(-12 15.5 13)"/><path d="M2 21h20" stroke="${I.plum}" stroke-width="2" stroke-linecap="round"/>`),
    '🔊':sv(`<path d="M3 9h4l5-4v14l-5-4H3z" fill="${I.plum}"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" stroke="${I.plum}" stroke-width="2" fill="none" stroke-linecap="round"/>`),
    '🔇':sv(`<path d="M3 9h4l5-4v14l-5-4H3z" fill="${I.plumL}"/><path d="M15 9l6 6M21 9l-6 6" stroke="${I.coral}" stroke-width="2.2" stroke-linecap="round"/>`),
    '⚙️':sv(`<circle cx="12" cy="12" r="6.5" fill="none" stroke="${I.plum}" stroke-width="3.4" stroke-dasharray="3.4 1.7"/><circle cx="12" cy="12" r="4.2" fill="${I.plum}"/><circle cx="12" cy="12" r="1.8" fill="${I.paper}"/>`),
    '▶':sv(`<path d="M8 4.5l11 7.5-11 7.5z" fill="${I.plum}" stroke="${I.plum}" stroke-width="2" stroke-linejoin="round"/>`),
    '◀':sv(`<path d="M16 4.5L5 12l11 7.5z" fill="${I.plum}" stroke="${I.plum}" stroke-width="2" stroke-linejoin="round"/>`),
    '↺':sv(`<path d="M6.5 8.5A7 7 0 1 1 5 13" stroke="${I.plum}" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M3.5 4.5l3.5 4.5 4.5-3" stroke="${I.plum}" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
  }; })();
/* swap known emoji inside an element's HTML for drawn icons (Print look only) */
const printIcons=el=>{ if(!el||document.body.dataset.look!=='print') return; let h=el.innerHTML;
  for(const k in PRINT_ICON) if(h.includes(k)) h=h.split(k).join(PRINT_ICON[k]); if(h!==el.innerHTML) el.innerHTML=h; };
/* one paper-grain tile, drawn once */
let PRINT_GRAIN='';
const printGrain=()=>{ if(PRINT_GRAIN) return PRINT_GRAIN; try{ const c=document.createElement('canvas'); c.width=c.height=192; const g=c.getContext('2d'), d=g.createImageData(192,192);
  let s=9; for(let i=0;i<d.data.length;i+=4){ s=(s*16807)%2147483647; const v=200+(s%56); d.data[i]=v; d.data[i+1]=v-6; d.data[i+2]=v-18; d.data[i+3]=(s>>8)%3?0:46; }
  g.putImageData(d,0,0); PRINT_GRAIN=c.toDataURL(); }catch(e){} return PRINT_GRAIN; };
const PRINT_CSS=`
body[data-look="print"]{--ink:${INK.plum};--paper:${INK.paper};--sun:${INK.mustard};--red:${INK.coral};--display:'Baloo 2',system-ui,sans-serif}
body[data-look="print"] #grain{display:block}
body[data-look="print"] [hidden]{display:none!important}
#grain{display:none;position:fixed;inset:0;pointer-events:none;z-index:3;mix-blend-mode:multiply;opacity:.9}
body[data-look="print"] #frame{border:0;box-shadow:none}
body[data-look="print"] #words{background:${INK.paper};border:0;border-radius:6px;color:${INK.plum};font-weight:600;box-shadow:7px 7px 0 ${INK.coral}}
body[data-look="print"] #words b{color:${INK.coral}}
body[data-look="print"] .navbtn{border:0;background:${INK.mustard};box-shadow:6px 6px 0 ${INK.plum}}
body[data-look="print"] #back{background:${INK.paper}}
body[data-look="print"] .navbtn .pi{width:52%;height:52%}
body[data-look="print"] #hunt{background:${INK.paper};border:0;border-radius:40px;color:${INK.plum};box-shadow:5px 5px 0 ${INK.teal};padding:6px 16px;display:flex;align-items:center;gap:8px;letter-spacing:1px}
body[data-look="print"] #hunt span{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:50%;background:${INK.cream};position:relative}
body[data-look="print"] #hunt .pi{width:30px;height:30px}
@media (max-width:820px){body[data-look="print"] #hunt{gap:4px;padding:4px 10px;font-size:13px}body[data-look="print"] #hunt span{width:34px;height:34px}body[data-look="print"] #hunt .pi{width:24px;height:24px}}
body[data-look="print"] #hunt .got{opacity:1;filter:none;background:${INK.tealL}}
body[data-look="print"] #hunt .got::after{content:"";position:absolute;right:-4px;bottom:-4px;width:20px;height:20px;border-radius:50%;background:${INK.plum} url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5 10.5l3.2 3.2L15 7' fill='none' stroke='%23f3e6c8' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/80% no-repeat}
body[data-look="print"] #home,body[data-look="print"] #mute,body[data-look="print"] #gear{border:0;background:${INK.paper};box-shadow:4px 4px 0 ${INK.teal};display:grid;place-items:center;padding:0}
body[data-look="print"] #home .pi,body[data-look="print"] #mute .pi,body[data-look="print"] #gear .pi{width:60%;height:60%}
body[data-look="print"] #shelf{background:${INK.paper}}
body[data-look="print"] #shelf h1{color:${INK.coral};-webkit-text-stroke:0;text-shadow:5px 5px 0 ${INK.teal};font-family:'Baloo 2',system-ui,sans-serif;font-weight:800;letter-spacing:0}
body[data-look="print"] #shelf button{border:0;border-radius:8px;background:${INK.cream};box-shadow:8px 8px 0 ${INK.plum}}
body[data-look="print"] #shelf span{border-top:0;background:${INK.mustard};color:${INK.plum};font-family:'Baloo 2',system-ui,sans-serif;font-weight:800;letter-spacing:0}
body[data-look="print"] .choice{border:0!important;border-radius:10px;box-shadow:8px 8px 0 ${INK.plum}!important;background:${INK.cream}}
body[data-look="print"] .choice span{border-top:0;background:${INK.mustard};color:${INK.plum}}
body[data-look="print"] .bubble{font-family:'Baloo 2',system-ui,sans-serif;font-weight:800;letter-spacing:0}
body[data-look="print"] #stage.press{animation:press .75s cubic-bezier(.3,1.4,.5,1)}
@keyframes press{0%{transform:translate(14px,-10px);opacity:.25}40%{transform:translate(-6px,4px);opacity:1}100%{transform:none}}
@media (prefers-reduced-motion: reduce){body[data-look="print"] #stage.press{animation:none}}
`;
/* page color behind the drawing, seen past the picture's edges on wide or tall screens */
const PRINT_BG={yard:LOOKS.print.field,pond:LOOKS.print.field,meadow:LOOKS.print.field,garden:LOOKS.print.field,barn:INK.paperD,night:INK.nField};
