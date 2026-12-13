/* Background music: a quiet music-box waltz under everything, made here (no files, works offline).
   Melody and bass use only C pentatonic notes (the same scale as the fence posts and stars), so any note she
   taps fits the tune. Night pages: slower, lower, softer. It dips while a page is read aloud, stops with mute or
   ssb.music="0", and only starts after her first tap (the browser's rule for sound). */
const NOTE_HZ={C3:131,D3:147,G2:98,A2:110,C4:262,D4:294,E4:330,G4:392,A4:440,C5:523,D5:587,E5:659};
/* 16 bars of 3/4: [bass, beat 1, beat 2, beat 3]; 0 is a rest */
const TUNE=[['C3','G4','E4','G4'],['A2','A4',0,'G4'],['D3','E4','D4','E4'],['G2','D4',0,0],
  ['C3','G4','E4','G4'],['A2','A4','C5','A4'],['G2','G4','E4','D4'],['C3','C4',0,0],
  ['A2','E5',0,'D5'],['C3','C5',0,'A4'],['D3','A4','G4','E4'],['G2','G4',0,0],
  ['C3','E4','G4','A4'],['A2','C5',0,'A4'],['G2','G4','D4','E4'],['C3','C4',0,0],[0,0,0,0]];
const MUS={g:null,next:0,step:0};
const musicNight=()=>{ const p=typeof BOOK!=='undefined'&&BOOK&&$('shelf').hidden?BOOK.pages[cur]:null; return !!p&&(p.scene==='night'||!!MECH.night); };
function musicNote(a,f,t,vol,dur,bell){ const o=a.createOscillator(), g=a.createGain(); o.type='sine'; o.frequency.value=f;
  g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+(bell?.012:.08)); g.gain.exponentialRampToValueAtTime(.0005,t+dur);
  o.connect(g).connect(MUS.g); o.start(t); o.stop(t+dur+.05);
  if(bell){ const o2=a.createOscillator(), g2=a.createGain(); o2.type='sine'; o2.frequency.value=f*4.02;   /* the tine's bright ping, gone fast */
    g2.gain.setValueAtTime(0,t); g2.gain.linearRampToValueAtTime(vol*.18,t+.006); g2.gain.exponentialRampToValueAtTime(.0005,t+dur*.25);
    o2.connect(g2).connect(MUS.g); o2.start(t); o2.stop(t+dur*.25+.05); } }
function musicTick(){ setTimeout(musicTick,150); const a=ac; if(!a||a.state!=='running') return;
  if(!MUS.g){ MUS.g=a.createGain(); MUS.g.gain.value=0; MUS.g.connect(soundBus(a)); MUS.next=a.currentTime+.5; }
  const off=muted||document.hidden||store.get('ssb.music')==='0', night=musicNight(), w=$('words');
  MUS.g.gain.setTargetAtTime(off?0:w&&w.classList.contains('reading')?.3:1,a.currentTime,.5);
  if(off||MUS.next<a.currentTime-.2) MUS.next=a.currentTime+.3;   /* back from a pause: carry on, no pile of late notes */
  if(off) return;
  const vol=TABLES.sound.music*(night?.6:1), beat=night?.92:.62;
  while(MUS.next<a.currentTime+.5){ const bar=TUNE[Math.floor(MUS.step/3)%TUNE.length], b=MUS.step%3, t=MUS.next;
    if(b===0&&bar[0]) musicNote(a,NOTE_HZ[bar[0]],t,vol*.7,beat*3.2,false);
    if(bar[b+1]) musicNote(a,NOTE_HZ[bar[b+1]]*(night?1:2),t,vol,beat*2.4,true);
    MUS.next+=beat; MUS.step++; } }
setTimeout(musicTick,500);
