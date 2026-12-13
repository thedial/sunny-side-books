/* The bug jar: every critter she finds goes in, and stays (localStorage ssb.jar, counts by kind, this tablet only).
   A jar on the bookshelf opens it; the critters inside wiggle and answer a tap with their own sound. */
const JAR_MAX=36;
const jarGet=()=>{ try{ return JSON.parse(store.get('ssb.jar')||'{}')||{}; }catch(e){ return {}; } };
function jarAdd(kind){ const j=jarGet(); j[kind]=(j[kind]||0)+1; store.set('ssb.jar',JSON.stringify(j)); }
const jarTotal=j=>Object.values(j).reduce((a,b)=>a+b,0);
const JAR_GLASS='M150 120 Q150 90 180 90 H420 Q450 90 450 120 V140 Q520 170 520 260 V600 Q520 660 460 660 H140 Q80 660 80 600 V260 Q80 170 150 140 Z';
function jarSvg(j,big){
  const kinds=Object.keys(j).filter(k=>FINDS[k]&&j[k]>0), bugs=[];
  for(const k of kinds) for(let n=0;n<j[k];n++) bugs.push(k);
  const shown=bugs.slice(-JAR_MAX);
  let h=7; const rand=()=>((h=Math.imul(h^(h>>>15),2246822507)^Math.imul(h^(h>>>13),3266489909)+1)>>>0)/4294967296;
  const cols=6, s=shown.length>18?.42:.55;
  const inside=shown.map((k,i)=>{ const r=Math.floor(i/cols), c=i%cols, x=140+c*64+rand()*24, y=610-r*70-rand()*20, rot=(rand()*50-25)|0;
    return `<g class="${big?'tap jarBug':''}" data-kind="${k}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${rot}) scale(${s})"><g class="anim body" style="animation-delay:-${(rand()*2).toFixed(2)}s">${FINDS[k].draw()}</g></g>`; }).join('');
  return `<svg viewBox="70 40 460 630" ${big?'class="jarBig"':''}><defs><clipPath id="jarIn${big?1:0}"><path d="${JAR_GLASS}"/></clipPath></defs>
    <path d="${JAR_GLASS}" fill="${INK.cream}" opacity=".55"/>
    <g clip-path="url(#jarIn${big?1:0})">${inside}</g>
    <path d="${JAR_GLASS}" fill="none" stroke="${INK.plum}" stroke-width="12" stroke-linejoin="round"/>
    <path d="M120 300 Q118 220 170 180" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".7"/>
    <rect x="140" y="52" width="320" height="56" rx="14" fill="${INK.coral}" stroke="${INK.plum}" stroke-width="10"/>
    ${[190,250,310,370,430].map(x=>`<path d="M${x} 60 V100" stroke="${INK.coralD}" stroke-width="8" stroke-linecap="round"/>`).join('')}</svg>`;
}
function jarButton(){ const j=jarGet(), n=jarTotal(j); const b=$('jarBtn'); if(!b) return;
  b.innerHTML=jarSvg(j,false)+`<b>${n}</b>`; b.setAttribute('aria-label',`Bug jar, ${n} critters`); }
function jarOpen(){ const j=jarGet(); const el=$('jar');
  const counts=Object.keys(j).filter(k=>FINDS[k]&&j[k]>0).map(k=>`<span>${FINDS[k].icon}<b>${j[k]}</b></span>`).join('');
  el.innerHTML=`<div class="jarCard">${jarSvg(j,true)}<div class="jarCounts">${counts||'<em>Find a ladybug in a book and it goes in here!</em>'}</div><button class="jarClose" aria-label="Close">✕</button></div>`;
  if(typeof printIcons==='function') printIcons(el.querySelector('.jarCounts'));
  el.hidden=false; }
function jarTap(e){ const el=$('jar'); if(e.target.closest('.jarClose')||e.target===el){ ctx(); sfx.page(); el.hidden=true; return; }
  const g=e.target.closest('.jarBug'); if(!g) return; ctx(); const F=FINDS[g.dataset.kind]; const bd=g.querySelector('.body');
  if(!bd.classList.contains('jarHop')) animate(bd,'jarHop',700); F.snd(); }
const JAR_CSS=`#shelf #jarBtn{position:fixed;left:calc(14px + env(safe-area-inset-left,0px));top:calc(12px + env(safe-area-inset-top,0px));width:84px;min-width:0;height:96px;padding:6px 4px 2px;overflow:visible;display:block;border:0;border-radius:22px;background:${INK.paper}!important;box-shadow:4px 4px 0 ${INK.teal}!important;z-index:3;box-sizing:border-box}
#shelf #jarBtn svg{width:100%;height:100%}#shelf #jarBtn b{position:absolute;right:-10px;bottom:-8px;min-width:34px;height:34px;border-radius:17px;background:${INK.coral};color:#fff;font:800 18px 'Baloo 2',system-ui,sans-serif;display:grid;place-items:center;padding:0 6px;box-sizing:border-box}
#jar{position:fixed;inset:0;z-index:9;display:flex;align-items:center;justify-content:center;background:rgba(58,34,68,.55)}
#jar[hidden]{display:none}
.jarCard{position:relative;background:${INK.paper};border-radius:28px;box-shadow:10px 10px 0 ${INK.teal};padding:18px 26px;display:flex;align-items:center;gap:24px;max-width:92vw;max-height:90vh;box-sizing:border-box}
.jarBig{height:min(78vh,560px);width:auto}
.jarCounts{display:flex;flex-direction:column;gap:10px;font:800 30px 'Baloo 2',system-ui,sans-serif;color:${INK.plum}}
.jarCounts span{display:flex;align-items:center;gap:10px;font-size:34px}.jarCounts .pi{width:44px;height:44px}.jarCounts em{font-size:22px;max-width:220px;font-style:normal}
.jarClose{position:absolute;right:-14px;top:-14px;width:52px;height:52px;border-radius:50%;border:0;background:${INK.coral};color:#fff;font:800 24px system-ui;box-shadow:4px 4px 0 ${INK.plum}}
.jarBug .body{animation:jarWiggle 2.2s ease-in-out infinite alternate}@keyframes jarWiggle{from{transform:rotate(-6deg)}to{transform:rotate(6deg) translateY(-6px)}}
.jarBug .body.jarHop{animation:jarHop .7s ease-out}@keyframes jarHop{40%{transform:translateY(-60px) rotate(20deg)}}
@media (prefers-reduced-motion: reduce){.jarBug .body{animation:none}}`;
