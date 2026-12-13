/* Read to me: a button on the words card reads the page aloud and lights each word as it is said.
   Only a voice that runs on the tablet itself (localService) is used: the text holds the child's name, and a network
   voice would send it off the tablet. No such voice, no button. */
let READ_VOICE=null, readTimer=0;
function pickVoice(){ if(!('speechSynthesis' in window)) return null;
  const vs=speechSynthesis.getVoices().filter(v=>v.localService&&/^en/i.test(v.lang));
  return vs.find(v=>/en-US/i.test(v.lang)&&/samantha|aaron|nicky|female|zira|jenny/i.test(v.name))||vs.find(v=>/en-US/i.test(v.lang))||vs[0]||null; }
if('speechSynthesis' in window){ READ_VOICE=pickVoice(); speechSynthesis.addEventListener?.('voiceschanged',()=>{ READ_VOICE=pickVoice(); readButton(); }); }
const READ_ICON=`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 12 Q16 8 23 13 V38 Q16 33 6 37 Z M42 12 Q32 8 25 13 V38 Q32 33 42 37 Z" fill="currentColor"/><path d="M30 4 q6 4 0 9 M35 1 q10 7 0 15" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`;
function readButton(){ const w=$('words'); if(!w||w.hidden) return; let b=w.querySelector('.readBtn');
  if(!READ_VOICE){ if(b) b.remove(); return; }
  if(!b){ w.insertAdjacentHTML('afterbegin',`<button class="readBtn" aria-label="Read to me">${READ_ICON}</button>`); b=w.querySelector('.readBtn'); b.onclick=e=>{ e.stopPropagation(); ctx(); readPage(); }; } }
function readStop(){ clearTimeout(readTimer); if('speechSynthesis' in window) speechSynthesis.cancel(); const w=$('words'); if(w) w.querySelectorAll('.rw').forEach(s=>s.classList.remove('on')); w&&w.classList.remove('reading'); }
/* wrap each word of the card in a span, remembering where it starts in the spoken string */
function readWords(w){ const spans=[]; let text='';
  const walk=n=>{ for(const c of [...n.childNodes]){ if(c.nodeType===3){ const parts=c.textContent.split(/(\s+)/); const frag=document.createDocumentFragment();
        for(const p of parts){ if(!p) continue; if(/^\s+$/.test(p)){ frag.append(p); text+=' '; continue; } const s=document.createElement('span'); s.className='rw'; s.textContent=p; s.dataset.at=text.length; text+=p; spans.push(s); frag.append(s); }
        c.replaceWith(frag); }
      else if(c.nodeType===1&&!c.classList.contains('readBtn')){ if(c.classList.contains('rw')){ c.dataset.at=text.length; text+=c.textContent; spans.push(c); } else walk(c); } } };
  walk(w); return {spans,text:text.replace(/\s+/g,' ')}; }
function readPage(){ readStop(); const w=$('words'); if(!READ_VOICE||muted||!w||w.hidden) return;
  const {spans,text}=readWords(w); if(!text.trim()) return;
  const u=new SpeechSynthesisUtterance(text); u.voice=READ_VOICE; u.lang=READ_VOICE.lang; u.rate=.85; u.pitch=1.1;
  const light=i=>spans.forEach((s,k)=>s.classList.toggle('on',k===i));
  let heard=false;
  u.onboundary=e=>{ if(e.name&&e.name!=='word') return; heard=true; let i=0; for(let k=0;k<spans.length;k++) if(+spans[k].dataset.at<=e.charIndex) i=k; light(i); };
  u.onstart=()=>{ w.classList.add('reading'); let k=0; const step=()=>{ if(heard) return; light(k); k++; if(k<spans.length) readTimer=setTimeout(step,Math.max(260,spans[k-1].textContent.length*85)); }; readTimer=setTimeout(step,0); };   /* some voices never report word boundaries: light the words on a timer instead */
  u.onend=u.onerror=()=>{ clearTimeout(readTimer); light(-1); w.classList.remove('reading'); };
  speechSynthesis.speak(u); }
const READ_CSS=`#words .readBtn{float:left;width:52px;height:52px;margin:-4px 12px -4px -6px;border-radius:50%;border:0;background:${INK.teal};color:#fff;display:grid;place-items:center;padding:8px;box-shadow:3px 3px 0 ${INK.plum};cursor:pointer}
#words .readBtn svg{width:100%;height:100%}#words.reading .readBtn{background:${INK.coral}}
#words .rw{border-radius:6px;transition:background .12s}#words .rw.on{background:${INK.mustardL};box-shadow:0 0 0 3px ${INK.mustardL}}
@media (max-height:520px){#words .readBtn{width:36px;height:36px;padding:5px;margin:-2px 8px -2px -4px}}`;
