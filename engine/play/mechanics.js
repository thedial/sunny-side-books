/* Moving parts (BOOK-FORMAT "Pull-tabs, wheels, sliders"): a page can have pull-tabs, one turning wheel and one day/night slider.
   Each answers a tap (tabs and the slider flip, the wheel turns one window) and a drag (the part follows the finger, then settles).
   A tap acts on pointerup, so a drag and a tap never both fire. State lives in MECH and is reset by every page turn. */
let MECH={tabs:{},wheel:0,night:0};
const MECH_TAB={up:[0,-1],down:[0,1],right:[1,0],left:[-1,0]};
function mechReset(){ MECH={tabs:{},wheel:0,night:0}; }
function mechArt(page,at){ let s='';
  (page.tabs||[]).forEach((t,i)=>{ const [x,y,k]=at(t.x,t.y), fn=P[t.who]; if(!fn) return; const sc=(t.s||1)*k, d=(t.dist||200)*k, dir=MECH_TAB[t.dir||'up'];
    const [tx,ty]=t.tab?at(t.tab[0],t.tab[1]):[x+170*k,y+10*k], pc=fn(x,y,...(t.args||[])), id='mt'+i;
    const clip=t.dir==='up'||!t.dir?`<clipPath id="${id}c"><rect x="-4000" y="${y-6000}" width="9600" height="${6000+4}"/></clipPath>`:'';   /* rising out of the ground: hidden below its own line */
    const ang=Math.atan2(dir[1],dir[0])*180/Math.PI;
    s+=`<g class="mechTab${dir[1]?'':' side'}" data-i="${i}">${clip}<g ${clip?`clip-path="url(#${id}c)"`:''}><g class="tabMove" data-dx="${dir[0]*d}" data-dy="${dir[1]*d}" style="transform:translate(${-dir[0]*d}px,${-dir[1]*d}px)"><g transform="translate(${x} ${y})"><g class="waddle"><g transform="scale(${sc}) translate(${-x} ${-y})">${pc}</g></g></g></g></g>
      <g class="tap mech" data-mech="tab" data-i="${i}" transform="translate(${tx} ${ty}) rotate(${ang}) scale(${k})"><g class="anim tabHandle"><rect x="-40" y="-70" width="170" height="140" fill="transparent"/>
      <rect x="-60" y="-10" width="40" height="20" rx="10" fill="${INK.plum}" opacity=".6"/>
      <path d="M-10 -34 H70 a22 22 0 0 1 22 22 V12 a22 22 0 0 1 -22 22 H-10z" fill="${INK.paper}"/><path transform="translate(6 6)" d="M-10 -34 H70 a22 22 0 0 1 22 22 V12 a22 22 0 0 1 -22 22 H-10z" fill="none" stroke="${INK.coral}" stroke-width="5"/>
      <path d="M16 0 H64 M48 -16 L66 0 L48 16" stroke="${INK.plum}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g></g>`; });
  if(page.wheel){ const w=page.wheel, [x,y,k]=at(w.x,w.y), r=(w.r||80)*k, R=r*2.3, n=w.items.length;
    const items=w.items.map((it,j)=>{ const fn=P[it.who]; if(!fn) return ''; const sc=it.s?it.s*k:1.3*r/(HEIGHT[it.who]||150), h=(HEIGHT[it.who]||150)*sc;   /* no s: the item fills the window */
      return `<g transform="rotate(${j*360/n}) translate(0 ${-R+h/2})"><g transform="scale(${sc})" class="nohit">${fn(0,0,...(it.args||[]))}</g></g>`; }).join('');
    s+=`<g class="mechWheel"><clipPath id="mwc"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath>
      <circle cx="${x}" cy="${y}" r="${r}" fill="${INK.cream}"/>
      <g clip-path="url(#mwc)"><g transform="translate(${x} ${y+R})"><g class="wheelDisc">${Array.from({length:36},(_,j)=>`<path transform="rotate(${j*10})" d="M-10 ${-R-r} L10 ${-R-r} L7 ${-R-r+16} L-7 ${-R-r+16}z" fill="${j%2?INK.mustard:INK.coral}"/>`).join('')}${items}</g></g></g>
      <circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK.paper}" stroke-width="${14*k}"/><circle cx="${x+5*k}" cy="${y+5*k}" r="${r}" fill="none" stroke="${INK.teal}" stroke-width="${4*k}" opacity=".6"/>
      <path d="M${x+r+22*k} ${y-r*.7} a${r*1.25} ${r*1.25} 0 0 1 0 ${r*1.4}" stroke="${INK.plum}" stroke-width="${8*k}" fill="none" stroke-linecap="round"/><path d="M${x+r+8*k} ${y+r*.62} l${16*k} ${8*k} l${4*k} ${-18*k}" stroke="${INK.plum}" stroke-width="${8*k}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <g class="tap mech" data-mech="wheel" data-cx="${x}" data-cy="${y+R}"><circle cx="${x}" cy="${y}" r="${r+46*k}" fill="transparent"/></g></g>`; }
  if(page.slider){ const v=page.slider, [x,y,k]=at(v.x||560,v.y||150), W=(v.w||480)*k;
    s+=`<g class="mechNight nohit" style="opacity:0"><rect x="-2000" y="-2000" width="5600" height="4400" fill="${INK.nSky}" opacity=".62"/>
      ${Array.from({length:26},(_,j)=>`<circle cx="${(j*167)%1600}" cy="${120+(j*89)%460}" r="${3+j%3*2}" fill="${INK.paper}"/>`).join('')}<circle cx="240" cy="230" r="70" fill="${INK.paper}"/><circle cx="270" cy="210" r="62" fill="${INK.nSky}" opacity=".9"/></g>
      <g class="mechSlider" transform="translate(${x} ${y})"><rect x="0" y="${-22*k}" width="${W}" height="${44*k}" rx="${22*k}" fill="${INK.plum}" opacity=".85"/>
      <g fill="${INK.mustard}" opacity=".8">${[.15,.32,.5,.68,.85].map(f=>`<circle cx="${W*f}" cy="0" r="${4*k}"/>`).join('')}</g>
      <g class="tap mech" data-mech="slider" data-x0="${x}" data-w="${W}"><rect x="${-60*k}" y="${-70*k}" width="${W+120*k}" height="${140*k}" fill="transparent"/>
      <g class="knob" style="transform:translateX(0px)"><circle r="${58*k}" fill="${INK.mustard}"/><circle r="${58*k}" fill="none" stroke="${INK.paper}" stroke-width="${7*k}"/>
      <g class="kSun" transform="scale(${k})"><circle r="18" fill="${INK.coral}"/>${Array.from({length:8},(_,j)=>`<rect x="-4" y="-34" width="8" height="10" rx="4" fill="${INK.coral}" transform="rotate(${j*45})"/>`).join('')}</g>
      <g class="kMoon" transform="scale(${k})" style="opacity:0"><path d="M8 -22 a24 24 0 1 0 14 36 a20 20 0 1 1 -14 -36z" fill="${INK.paper}"/></g></g></g></g>`; }
  return s; }

/* ---- the three parts ---- */
const mechPage=()=>BOOK.pages[cur]||{};
function tabSet(i,out,p){ const m=world.querySelector(`.mechTab[data-i="${i}"]`), g=m&&m.querySelector('.tabMove'); if(!g) return; const dx=+g.dataset.dx, dy=+g.dataset.dy, f=p==null?(out?1:0):p;
  const side=m.classList.contains('side'), walk=side?1.3:.55;   /* sideways critters walk there (rocking steps), not glide */
  g.style.transition=p==null?(side?`transform ${walk}s ease-in-out`:'transform .55s cubic-bezier(.3,1.4,.5,1)'):'none'; g.style.transform=`translate(${-dx*(1-f)}px,${-dy*(1-f)}px)`;
  if(side){ m.classList.add('walking'); m.classList.toggle('back',p==null?!out:false); clearTimeout(m._wt); if(p==null) m._wt=setTimeout(()=>m.classList.remove('walking','back'),walk*1000); }
  if(p!=null) return; const was=!!MECH.tabs[i]; MECH.tabs[i]=out;
  if(out&&!was){ const t=mechPage().tabs[i]; later(()=>{ if(!MECH.tabs[i]) return; if(SOUND[t.who]) SOUND[t.who](); if(t.say){ const [x,y]=[t.x,t.y-(HEIGHT[t.who]||150)*(t.s||1)-30]; bubble(x,y,t.say,'tab'+i); } },side?walk*1000-150:380); }
  else if(!out) tone(520,380,.12,'triangle',.06); }
function wheelSet(n,deg){ const d=world.querySelector('.wheelDisc'), w=mechPage().wheel; if(!d||!w) return; const N=w.items.length;
  if(deg!=null){ d.style.transition='none'; d.style.transform=`rotate(${deg}deg)`; return; }
  MECH.wheel=n; d.style.transition='transform .55s cubic-bezier(.3,1.5,.5,1)'; d.style.transform=`rotate(${-n*360/N}deg)`;
  const it=w.items[((n%N)+N)%N]; later(()=>{ if(SOUND[it.who]) SOUND[it.who](); const say=it.say||(w.say&&w.say[((n%N)+N)%N]); if(say) bubble(w.x+(w.r||80)+40,w.y-(w.r||80),say,'wheel'); },300); }
function nightSet(p,settle){ const g=world.querySelector('.mechSlider .knob'), el=world.querySelector('.mechNight'), sl=world.querySelector('.mechSlider [data-mech]'); if(!g||!el) return;
  const W=+sl.dataset.w, tr=settle?'transform .6s cubic-bezier(.3,1.3,.5,1), opacity .6s':'none';
  [g,el,g.querySelector('.kSun'),g.querySelector('.kMoon')].forEach(e=>e.style.transition=tr);
  g.style.transform=`translateX(${p*W}px)`; el.style.opacity=p; g.querySelector('.kSun').style.opacity=1-p; g.querySelector('.kMoon').style.opacity=p;
  if(!settle) return; const was=MECH.night; MECH.night=p>.5?1:0; if(MECH.night===was) return;
  later(()=>{ const v=mechPage().slider||{}; if(MECH.night){ [0,.15,.3].forEach((d,j)=>tone(PENTA[4-j],PENTA[4-j],.6,'sine',.08,d)); bubble((v.x||560)+(v.w||480)/2,(v.y||150)+170,(v.say||[])[1]||'Night night, sun!','slider'); }
    else { tone(440,880,.2,'triangle',.08); bubble((v.x||560)+(v.w||480)/2,(v.y||150)+170,(v.say||[])[0]||'Good morning!','slider'); } },250); }

/* ---- one press: follow the finger, then a tap flips and a drag settles ---- */
function mechDown(g,e){ const kind=g.dataset.mech, i=+g.dataset.i, p0=toWorld(e); let moved=0, last=p0;
  let a0=0, base=0;
  if(kind==='wheel'){ a0=Math.atan2(p0.y-+g.dataset.cy,p0.x-+g.dataset.cx)*180/Math.PI; base=-MECH.wheel*360/mechPage().wheel.items.length; }
  const dir=kind==='tab'?MECH_TAB[mechPage().tabs[i].dir||'up']:null;
  const mv=ev=>{ const p=toWorld(ev); last=p; moved=Math.max(moved,Math.hypot(p.x-p0.x,p.y-p0.y)); if(moved<20) return;
    if(kind==='tab'){ const pr=((p.x-p0.x)*dir[0]+(p.y-p0.y)*dir[1])/90; tabSet(i,null,Math.max(0,Math.min(1,(MECH.tabs[i]?1:0)+pr))); }
    else if(kind==='wheel'){ let d=Math.atan2(p.y-+g.dataset.cy,p.x-+g.dataset.cx)*180/Math.PI-a0; if(d>180) d-=360; if(d<-180) d+=360; wheelSet(0,base+d*1.4); }
    else nightSet(Math.max(0,Math.min(1,(p.x-+g.dataset.x0)/+g.dataset.w)),false); };
  const up=()=>{ removeEventListener('pointermove',mv); removeEventListener('pointerup',up); removeEventListener('pointercancel',up);
    animate(g.querySelector('.anim'),'boing',500);
    if(kind==='tab'){ const pr=moved<20?null:((last.x-p0.x)*dir[0]+(last.y-p0.y)*dir[1]); tabSet(i,pr==null?!MECH.tabs[i]:pr>12?true:pr<-12?false:!!MECH.tabs[i]); }
    else if(kind==='wheel'){ if(moved<20) wheelSet(MECH.wheel+1); else { const N=mechPage().wheel.items.length, cur_=new DOMMatrix(getComputedStyle(world.querySelector('.wheelDisc')).transform), deg=Math.atan2(cur_.b,cur_.a)*180/Math.PI; wheelSet(Math.round(-deg/(360/N))); } }
    else { const now=parseFloat(world.querySelector('.mechSlider .knob').style.transform.replace(/[^\d.-]/g,''))/+g.dataset.w||0; nightSet(moved<20?(MECH.night?0:1):(now>.5?1:0),true); } };
  addEventListener('pointermove',mv); addEventListener('pointerup',up); addEventListener('pointercancel',up); }
const MECH_CSS=`.waddle{transform-origin:0 0;transform-box:view-box}.walking .waddle{animation:waddle .44s ease-in-out infinite}.walking.back .waddle{animation-direction:reverse}
@keyframes waddle{0%,100%{transform:rotate(0)}25%{transform:translateY(-14px) rotate(-10deg)}50%{transform:rotate(0)}75%{transform:translateY(-14px) rotate(10deg)}}
@media (prefers-reduced-motion: reduce){.walking .waddle{animation:none}}
.wheelDisc{transform-origin:0 0;transform-box:view-box}.wheelDisc,.tabMove,.mechSlider .knob{will-change:transform}`;
