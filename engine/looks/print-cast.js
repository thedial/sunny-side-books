/* Print look cast: people, pets and loveys in inks. Same signatures and footprints as person(), pet(), lovey() in
   cast.js (local units, feet at 0; grown-up 250 tall, kid 190, baby 145, pet and lovey 150). The family's own colors
   are drawn as picked; the print feel comes from flat shapes, plum ink for faces, and an offset plum print shadow.
   Each role is drawn at its own design size and scaled to the footprint. */
const PRINT_CAST=(()=>{
  const n=v=>(+v).toFixed(1);
  const lum=hex=>{ const [r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)); return .3*r+.59*g+.11*b; };
  /* plum features vanish on dark skin, hair or coat, so those get a paper rim */
  const rim=(x,y,r,on)=>on?`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${INK.cream}"/>`:'';
  /* the print shadow: the silhouette again, offset down-right in plum */
  const ghost=d=>`<path d="${d}" transform="translate(6 6)" fill="${INK.plum}" opacity=".16"/>`;
  /* the misprint: a second ink's edge a few units off register */
  const misprint=(d,c)=>`<path d="${d}" transform="translate(4 4)" fill="none" stroke="${c}" stroke-width="4" opacity=".75"/>`;
  const second=c=>Math.abs(lum(c)-lum(INK.mustard))<30?INK.coral:INK.mustard;

  function face(hr,hy,sk,o={}){
    const s=hr/56, cy=hy+6, dk=lum(sk)<95, P=INK.plum;
    let f=[-1,1].map(d=>rim(d*18*s,cy,12.5*s,dk)
      +`<ellipse cx="${n(d*18*s)}" cy="${n(cy)}" rx="${n(8*s)}" ry="${n(10.5*s)}" fill="${P}"/><circle cx="${n(d*18*s+3*s)}" cy="${n(cy-4*s)}" r="${n(3*s)}" fill="${INK.cream}"/>`
      +`<circle cx="${n(d*32*s)}" cy="${n(cy+20*s)}" r="${n(10*s)}" fill="${INK.coral}" opacity=".45"/>`).join('');
    if(o.brows) f+=[-1,1].map(d=>`<path d="M${n(d*10*s)} ${n(cy-22*s)} q${n(d*10*s)} ${n(-6*s)} ${n(d*20*s)} ${n(-1*s)}" stroke="${dk?INK.cream:P}" stroke-width="${n(5*s)}" fill="none" stroke-linecap="round"/>`).join('');
    if(o.grin) f+=`<path d="M${n(-14*s)} ${n(cy+18*s)} q${n(14*s)} ${n(22*s)} ${n(28*s)} 0z" fill="${P}"/><path d="M${n(-8*s)} ${n(cy+26*s)} q${n(8*s)} ${n(8*s)} ${n(16*s)} 0z" fill="${INK.coral}"/>`;
    else f+=`<path d="M${n(-13*s)} ${n(cy+19*s)} q${n(13*s)} ${n(14*s)} ${n(26*s)} 0" stroke="${dk?INK.cream:P}" stroke-width="${n(5*s)}" fill="none" stroke-linecap="round"/>`;
    if(o.glasses) f+=[-1,1].map(d=>`<circle cx="${n(d*18*s)}" cy="${n(cy)}" r="${n(16*s)}" fill="${INK.cream}" fill-opacity=".22" stroke="${P}" stroke-width="${n(4.5*s)}"/>`).join('')
      +`<path d="M${n(-2*s)} ${n(cy-2*s)} h${n(4*s)}" stroke="${P}" stroke-width="${n(4.5*s)}"/>`
      +[-1,1].map(d=>`<path d="M${n(d*34*s)} ${n(cy-4*s)} L${n(d*(hr-2))} ${n(cy-8*s)}" stroke="${P}" stroke-width="${n(4*s)}" stroke-linecap="round"/>`).join('');
    return f;
  }

  /* hair, in head units: hr the head radius, hy the head center; the head is a slightly tall ellipse */
  const cap=(c,hr,hy,line)=>`<path d="M${n(-hr-3)} ${n(hy+4)} Q${n(-hr-2)} ${n(hy-hr*1.22)} 0 ${n(hy-hr*1.16)} Q${n(hr+2)} ${n(hy-hr*1.22)} ${n(hr+3)} ${n(hy+4)} L${n(hr-6)} ${n(hy+4)} Q${n(hr-4)} ${n(hy-hr*line)} 0 ${n(hy-hr*(line+.18))} Q${n(-hr+4)} ${n(hy-hr*line)} ${n(-hr+6)} ${n(hy+4)} Z" fill="${c}"/>`;
  const framed=(c,hr,hy)=>`<path d="M${n(-hr-3)} ${n(hy+hr*.6)} L${n(-hr-3)} ${n(hy-6)} Q${n(-hr)} ${n(hy-hr*1.22)} 0 ${n(hy-hr*1.16)} Q${n(hr)} ${n(hy-hr*1.22)} ${n(hr+3)} ${n(hy-6)} L${n(hr+3)} ${n(hy+hr*.6)} L${n(hr-8)} ${n(hy+hr*.6)} Q${n(hr-6)} ${n(hy-hr*.42)} 0 ${n(hy-hr*.52)} Q${n(-hr+6)} ${n(hy-hr*.42)} ${n(-hr+8)} ${n(hy+hr*.6)} Z" fill="${c}"/>`;
  const shortCut=(c,hr,hy)=>`<path d="M${n(-hr-2)} ${n(hy+10)} Q${n(-hr-4)} ${n(hy-hr*1.22)} 0 ${n(hy-hr*1.14)} Q${n(hr+4)} ${n(hy-hr*1.22)} ${n(hr+2)} ${n(hy+10)} L${n(hr-7)} ${n(hy+10)} L${n(hr-6)} ${n(hy-hr*.3)} Q${n(hr*.3)} ${n(hy-hr*.7)} ${n(-hr*.1)} ${n(hy-hr*.58)} Q${n(-hr*.55)} ${n(hy-hr*.5)} ${n(-hr+6)} ${n(hy-hr*.26)} L${n(-hr+7)} ${n(hy+10)} Z" fill="${c}"/>`;
  function hairBack(st,c,hr,hy){
    if(st==='long') return `<path d="M${n(-hr-10)} ${n(hy)} Q${n(-hr-10)} ${n(hy-hr*1.3)} 0 ${n(hy-hr*1.24)} Q${n(hr+10)} ${n(hy-hr*1.3)} ${n(hr+10)} ${n(hy)} L${n(hr+16)} ${n(hy+hr*1.55)} Q0 ${n(hy+hr*1.7)} ${n(-hr-16)} ${n(hy+hr*1.55)} Z" fill="${c}"/>`;
    if(st==='bob') return `<path d="M${n(-hr-10)} ${n(hy+hr*.85)} L${n(-hr-10)} ${n(hy)} Q${n(-hr-10)} ${n(hy-hr*1.3)} 0 ${n(hy-hr*1.24)} Q${n(hr+10)} ${n(hy-hr*1.3)} ${n(hr+10)} ${n(hy)} L${n(hr+10)} ${n(hy+hr*.85)} Z" fill="${c}"/>`;
    if(st==='ponytail') return `<path d="M${n(hr*.6)} ${n(hy-hr*.7)} Q${n(hr*1.7)} ${n(hy-hr*.6)} ${n(hr*1.25)} ${n(hy+hr*.9)} Q${n(hr*1.05)} ${n(hy+hr*.2)} ${n(hr*.7)} ${n(hy-hr*.2)} Z" fill="${c}"/>`;
    if(st==='pigtails') return [-1,1].map(d=>`<path d="M${n(d*hr*.85)} ${n(hy-hr*.35)} Q${n(d*hr*1.75)} ${n(hy-hr*.2)} ${n(d*hr*1.45)} ${n(hy+hr*.85)} Q${n(d*hr*1.1)} ${n(hy+hr*.3)} ${n(d*hr*.9)} ${n(hy+hr*.1)} Z" fill="${c}"/><circle cx="${n(d*hr*.98)}" cy="${n(hy-hr*.25)}" r="${n(hr*.14)}" fill="${INK.coral}"/>`).join('');
    if(st==='bun') return `<circle cy="${n(hy-hr*1.3)}" r="${n(hr*.42)}" fill="${c}"/>`;
    if(st==='curly') return Array.from({length:11},(_,i)=>{ const a=Math.PI*(0.88+i*0.124); return `<circle cx="${n(Math.cos(a)*(hr+2))}" cy="${n(hy+Math.sin(a)*(hr+2)+hr*.1)}" r="${n(hr*.34)}" fill="${c}"/>`; }).join('');
    return '';
  }
  function hairFront(st,c,hr,hy){
    const shine=`<path d="M${n(-hr*.45)} ${n(hy-hr*.72)} q${n(hr*.22)} ${n(-hr*.16)} ${n(hr*.46)} ${n(-hr*.12)}" fill="none" stroke="${INK.cream}" stroke-width="${n(hr*.1)}" stroke-linecap="round" opacity=".55"/>`;
    if(st==='bald') return shine;
    if(st==='balding') return shine+[-1,1].map(d=>`<path d="M${n(d*(hr-8))} ${n(hy+12)} L${n(d*(hr+3))} ${n(hy+12)} Q${n(d*(hr+6))} ${n(hy-hr*.45)} ${n(d*hr*.5)} ${n(hy-hr*.78)} Q${n(d*(hr-4))} ${n(hy-hr*.4)} ${n(d*(hr-8))} ${n(hy+12)} Z" fill="${c}"/>`).join('');
    if(st==='buzz') return `<g opacity=".72">${cap(c,hr*.97,hy,.5)}</g>`;
    if(st==='spiky') return Array.from({length:7},(_,i)=>{ const a=(203+i*22.5)*Math.PI/180, w=.18, at=(t,r)=>`${n(Math.cos(t)*r)} ${n(hy+Math.sin(t)*r*1.08)}`;
        return `<path d="M${at(a-w,hr)} L${at(a,hr*1.42)} L${at(a+w,hr)} Z" fill="${c}"/>`; }).join('')+shortCut(c,hr,hy);
    if(st==='swoop') return shortCut(c,hr,hy)+`<path d="M${n(-hr*.8)} ${n(hy-hr*.55)} C${n(-hr*.8)} ${n(hy-hr*1.75)} ${n(hr*.95)} ${n(hy-hr*1.75)} ${n(hr*.95)} ${n(hy-hr*.66)} Q${n(hr*.3)} ${n(hy-hr*1.05)} ${n(-hr*.8)} ${n(hy-hr*.55)} Z" fill="${c}"/>`;
    if(st==='pixie') return shortCut(c,hr,hy)+`<path d="M${n(hr*.85)} ${n(hy-hr*.6)} Q${n(hr*.1)} ${n(hy-hr*.7)} ${n(-hr*.85)} ${n(hy-hr*.02)} Q${n(-hr*.5)} ${n(hy-hr*.95)} ${n(hr*.85)} ${n(hy-hr*.6)} Z" fill="${c}"/>`;
    if(st==='short') return shortCut(c,hr,hy);
    if(st==='tuft') return `<path d="M${n(-hr*.07)} ${n(hy-hr*1.04)} q${n(-hr*.11)} ${n(-hr*.54)} ${n(hr*.32)} ${n(-hr*.5)} q${n(hr*.25)} ${n(hr*.04)} ${n(hr*.11)} ${n(hr*.29)} q${n(-hr*.14)} ${n(hr*.14)} ${n(-hr*.21)} ${n(-hr*.04)}" stroke="${c}" stroke-width="${n(hr*.13)}" fill="none" stroke-linecap="round"/>`;
    if(st==='curly') return Array.from({length:6},(_,i)=>`<circle cx="${n(-hr*.78+i*hr*.31)}" cy="${n(hy-hr*(.78+.22*Math.sin(Math.PI*i/5)))}" r="${n(hr*.3)}" fill="${c}"/>`).join('');
    if(st==='bun'||st==='ponytail'||st==='pigtails') return cap(c,hr,hy,.32);
    return framed(c,hr,hy);
  }

  /* design sizes per role (scaled to 250 / 190 / 145 tall): head, shoulders, hem, body half-widths */
  const ROLEP={grownup:{hr:54,hy:-246,sh:-190,hem:-64,hemM:-92,top:304,w1:30,w2:84,wm:44},
               kid:{hr:50,hy:-190,sh:-138,hem:-46,hemM:-62,top:246,w1:24,w2:62,wm:34},
               baby:{hr:58,hy:-150,top:212}};
  const FOOT={grownup:250,kid:190,baby:145};
  function person(m){
    const role=ROLEP[m.role]?m.role:'grownup', R=ROLEP[role], sk=m.skin||SWATCH.skin[1], hc=m.hairColor||SWATCH.hair[1],
      sh1=m.shirt||SWATCH.cloth[2], pants=m.pants||SWATCH.cloth[5], {hr,hy}=R, k=FOOT[role]/R.top, P=INK.plum;
    const bd=m.look!=='m'||role!=='grownup'?'no':m.beard==='yes'?'full':(m.beard||'no');
    let out='', body='';
    if(role==='baby'){
      const tri='M0 -114 L56 -4 L-56 -4 Z';
      body=ghost(tri)+`<path d="${tri}" fill="${sh1}"/>`+misprint(tri,second(sh1))
        +`<circle cy="-62" r="4.5" fill="${P}" opacity=".5"/><circle cy="-40" r="4.5" fill="${P}" opacity=".5"/>`
        +[-1,1].map(d=>`<circle cx="${d*22}" cy="0" r="13" fill="${sk}"/>`).join('')
        +[-1,1].map(d=>`<path d="M${d*14} -86 L${d*58} -100" stroke="${sh1}" stroke-width="17" stroke-linecap="round"/><circle cx="${d*66}" cy="-104" r="13" fill="${sk}"/>`).join('');
    } else {
      const f=m.look!=='m', hem=f?R.hem:R.hemM;
      const shoes=[-1,1].map(d=>{ const x0=d<0?(f?-32:-R.wm+4):(f?8:6); return d<0?`<path d="M${x0+30} -12 h-22 q-10 0 -10 12 h32 z" fill="${P}"/>`:`<path d="M${x0} -12 h22 q10 0 10 12 h-32 z" fill="${P}"/>`; }).join('');
      let legs, torso;
      if(f){
        legs=[-1,1].map(d=>`<rect x="${d<0?-26:10}" y="${hem-8}" width="16" height="${-hem+2}" fill="${pants}"/>`).join('');
        torso=`M${-R.w1} ${R.sh} L${R.w1} ${R.sh} L${R.w2} ${hem} L${-R.w2} ${hem} Z`;
      } else {
        legs=`<path d="M${-R.wm+6} ${hem-6} L${R.wm-6} ${hem-6} L${R.wm-8} -6 L4 -6 L0 ${n(hem*.45)} L-4 -6 L${-R.wm+8} -6 Z" fill="${pants}"/>`;
        torso=`M${-R.wm} ${R.sh+6} Q${-R.wm} ${R.sh} ${-R.wm+10} ${R.sh} L${R.wm-10} ${R.sh} Q${R.wm} ${R.sh} ${R.wm} ${R.sh+6} L${R.wm+6} ${hem} L${-R.wm-6} ${hem} Z`;
      }
      const ax=f?R.w1-4:R.wm-8, ay=R.sh+12, len=(hem-R.sh);
      /* the near arm rests a hand on the hip, the far one hangs: a bit of attitude, like the mock's Mama */
      const armL=`<path d="M${-ax} ${ay} L${n(-ax-len*.34)} ${n(ay+len*.4)} L${n(-ax-len*.1)} ${n(ay+len*.68)}" stroke="${sh1}" stroke-width="${role==='kid'?17:20}" fill="none" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${n(-ax-len*.1)}" cy="${n(ay+len*.7)}" r="${role==='kid'?11:13}" fill="${sk}"/>`;
      const armR=`<path d="M${ax} ${ay} L${n(ax+len*.24)} ${n(ay+len*.42)} L${n(ax+len*.3)} ${n(ay+len*.78)}" stroke="${sh1}" stroke-width="${role==='kid'?17:20}" fill="none" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${n(ax+len*.3)}" cy="${n(ay+len*.82)}" r="${role==='kid'?11:13}" fill="${sk}"/>`;
      body=ghost(torso)+legs+shoes+armL+armR+`<path d="${torso}" fill="${sh1}"/>`+misprint(torso,second(sh1))
        +(f?`<path d="M${n(-R.w2+8)} ${hem-12} L${n(R.w2-8)} ${hem-12}" stroke="${INK.cream}" stroke-width="5" opacity=".9"/>`
             +[[-.45,.55],[0,.3],[.45,.55],[-.2,.8],[.22,.85]].map(([x,t])=>`<circle cx="${n(x*R.w2*.9)}" cy="${n(R.sh+(hem-R.sh)*t)}" r="4.5" fill="${INK.cream}" opacity=".85"/>`).join('')
           :`<path d="M-12 ${R.sh} L0 ${R.sh+16} L12 ${R.sh}" stroke="${INK.cream}" stroke-width="5" fill="none" stroke-linejoin="round" opacity=".9"/><path d="M${-R.wm-4} ${hem-10} L${R.wm+4} ${hem-10}" stroke="${P}" stroke-width="4" opacity=".3"/>`);
      body+=`<rect x="-9" y="${hy+hr-6}" width="18" height="${R.sh-hy-hr+10}" fill="${sk}"/>`;
    }
    out+=hairBack(m.hair,hc,hr,hy)+body;
    out+=[-1,1].map(d=>`<circle cx="${d*hr}" cy="${hy+6}" r="${n(hr*.2)}" fill="${sk}"/>`).join('')
      +`<ellipse cy="${hy}" rx="${hr}" ry="${n(hr*1.06)}" fill="${sk}"/>`;
    if(bd==='short') out+=`<path d="M${n(-hr*.96)} ${hy+2} Q${n(-hr*.9)} ${n(hy+hr*1.08)} 0 ${n(hy+hr*1.14)} Q${n(hr*.9)} ${n(hy+hr*1.08)} ${n(hr*.96)} ${hy+2} Q${n(hr*.78)} ${n(hy+hr*.86)} 0 ${n(hy+hr*.88)} Q${n(-hr*.78)} ${n(hy+hr*.86)} ${n(-hr*.96)} ${hy+2} Z" fill="${hc}"/>`;
    if(bd==='full') out+=`<path d="M${n(-hr*.94)} ${hy+4} Q${n(-hr*.86)} ${n(hy+hr*1.26)} 0 ${n(hy+hr*1.3)} Q${n(hr*.86)} ${n(hy+hr*1.26)} ${n(hr*.94)} ${hy+4} Q${n(hr*.6)} ${n(hy+hr*.62)} 0 ${n(hy+hr*.6)} Q${n(-hr*.6)} ${n(hy+hr*.62)} ${n(-hr*.94)} ${hy+4} Z" fill="${hc}"/>`;
    out+=face(hr,hy,sk,{brows:role!=='baby',grin:role==='baby',glasses:m.glasses==='yes'});
    if(bd==='full') out+=`<path d="M${n(-hr*.3)} ${n(hy+hr*.46)} q${n(hr*.15)} ${n(-hr*.12)} ${n(hr*.3)} ${n(-hr*.02)} q${n(hr*.15)} ${n(-hr*.1)} ${n(hr*.3)} ${n(hr*.02)}" stroke="${hc}" stroke-width="${n(hr*.13)}" fill="none" stroke-linecap="round"/>`;
    out+=hairFront(m.hair,hc,hr,hy);
    return `<g transform="scale(${k.toFixed(4)})">${out}</g>`;
  }

  function pet(m){
    const c=m.coat||SWATCH.coat[0], dk=tint(c,-.3), lt=tint(c,.55), cat=m.type==='cat', mk=m.marks||'none', pointy=cat||m.ears==='pointy', P=INK.plum, dkc=lum(c)<95;
    const bx=cat?-6:-10, by=cat?-54:-62, rx=cat?58:70, ry=cat?28:36, hx=cat?46:58, hy=cat?-96:-112, hr=cat?32:38;
    const legX=cat?[-46,-26,18,36]:[-58,-36,22,44];
    const tail=`M${bx-rx+8} ${by-6} ${cat?'q-40 -10 -34 -70 q4 -14 14 -4':'q-30 -16 -26 -52'}`;
    const torso=`M${bx-rx} ${by} a${rx} ${ry} 0 1 0 ${2*rx} 0 a${rx} ${ry} 0 1 0 ${-2*rx} 0 Z`;
    let s=ghost(torso)+`<path class="wag" d="${tail}" fill="none" stroke="${mk==='stripes'?dk:c}" stroke-width="${cat?12:14}" stroke-linecap="round"/>`;
    s+=legX.map((x,i)=>`<rect x="${x-9}" y="${by+ry-22}" width="18" height="${-by-ry+22}" rx="3" fill="${i===1||i===3?c:dk}"/>`+(mk==='socks'?`<rect x="${x-9}" y="-16" width="18" height="16" rx="3" fill="${lt}"/>`:'')).join('');
    s+=`<path d="${torso}" fill="${c}"/>`+misprint(torso,INK.mustard);
    if(mk==='spots') s+=[[-36,-8,14],[4,6,10],[-4,-20,8],[30,-6,11]].map(([x,y,r])=>`<circle cx="${bx+x}" cy="${by+y}" r="${r}" fill="${dk}"/>`).join('');
    if(mk==='stripes') s+=[-34,-12,10,32].map(x=>`<path d="M${bx+x} ${by-ry+2} l6 14 l-6 14" fill="none" stroke="${dk}" stroke-width="7" stroke-linejoin="round"/>`).join('');
    s+=`<ellipse cx="${n(bx+rx*.45)}" cy="${n(by+ry*.35)}" rx="${n(rx*.3)}" ry="${n(ry*.45)}" fill="${lt}" opacity=".75"/>`;
    const ears=pointy?`<path d="M${hx-26} ${hy-18} l-6 -38 l30 20 z M${hx+8} ${hy-26} l14 -36 l14 32 z" fill="${c}"/><path d="M${hx-22} ${hy-22} l-3 -20 l14 10 z M${hx+14} ${hy-28} l8 -20 l7 18 z" fill="${INK.coral}" opacity=".7"/>`
      :`<path d="M${hx-30} ${hy-24} q-24 6 -18 52 q16 6 24 -14 z" fill="${dk}"/>`;
    s+=`<circle cx="${hx+5}" cy="${hy+5}" r="${hr}" fill="${P}" opacity=".16"/><circle cx="${hx}" cy="${hy}" r="${hr}" fill="${c}"/>`+ears;
    if(mk==='patch') s+=`<ellipse cx="${hx+10}" cy="${hy-6}" rx="15" ry="13" fill="${dk}"/>`;
    if(mk==='stripes') s+=`<path d="M${hx-8} ${hy-hr+4} v12 M${hx+4} ${hy-hr+2} v14 M${hx+16} ${hy-hr+6} v10" stroke="${dk}" stroke-width="5" stroke-linecap="round"/>`;
    const fc=dkc?INK.cream:P;
    if(cat) s+=`<path d="M${hx+24} ${hy+4} l8 -6 l8 6 z" fill="${INK.coral}"/><path d="M${hx+32} ${hy+4} q0 10 -10 10 M${hx+32} ${hy+4} q0 10 10 10" fill="none" stroke="${fc}" stroke-width="3.5" stroke-linecap="round"/>`
      +`<path d="M${hx+44} ${hy+2} h24 M${hx+44} ${hy+10} l22 6 M${hx+16} ${hy+2} h-22 M${hx+16} ${hy+10} l-20 6" stroke="${fc}" stroke-width="2.5" stroke-linecap="round"/>`;
    else s+=`<ellipse cx="${hx+30}" cy="${hy+12}" rx="24" ry="17" fill="${lt}"/><ellipse cx="${hx+50}" cy="${hy+4}" rx="9" ry="7" fill="${P}"/>`
      +`<path d="M${hx+28} ${hy+22} q10 10 22 2" fill="none" stroke="${P}" stroke-width="4" stroke-linecap="round"/><path d="M${hx+34} ${hy+26} q2 14 10 10 q4 -4 0 -10" fill="${INK.coral}"/>`;
    const eye=(x)=>rim(x,hy-6,9,dkc)+`<ellipse cx="${x}" cy="${hy-6}" rx="5.5" ry="7" fill="${P}"/><circle cx="${x+2}" cy="${hy-9}" r="2" fill="${INK.cream}"/>`;
    s+=eye(hx+(cat?10:12))+(cat?eye(hx-10):'');
    s+=`<circle cx="${hx-14}" cy="${hy+12}" r="7" fill="${INK.coral}" opacity=".4"/>`;
    s+=`<path d="M${hx-hr+6} ${hy+hr-10} q${hr} 20 ${2*hr-14} -4" fill="none" stroke="${m.collar||SWATCH.cloth[0]}" stroke-width="9" stroke-linecap="round"/><circle cx="${hx+4}" cy="${hy+hr+4}" r="7" fill="${INK.mustard}"/><circle cx="${hx+4}" cy="${hy+hr+4}" r="2.5" fill="${P}" opacity=".5"/>`;
    return s;
  }

  function lovey(m){
    const c=m.fur||SWATCH.lovey[1], lt=tint(c,.45), dk=tint(c,-.25), t=m.type||'bear', hy=-104, P=INK.plum;
    let s='';
    if(t==='bunny') s+=`<ellipse cx="-16" cy="${hy-50}" rx="13" ry="36" fill="${c}"/><ellipse cx="-16" cy="${hy-48}" rx="6" ry="24" fill="${lt}"/>`
      +`<path d="M10 ${hy-26} q8 -40 22 -44 q22 -2 30 14 q-14 -6 -26 4 q-12 12 -14 30 z" fill="${dk}"/>`;
    if(t==='elephant') s+=[-1,1].map(d=>`<ellipse cx="${d*38}" cy="${hy+4}" rx="22" ry="27" fill="${dk}"/><ellipse cx="${d*40}" cy="${hy+6}" rx="12" ry="16" fill="${lt}"/>`).join('');
    const tummy='M-42 -50 a42 38 0 1 0 84 0 a42 38 0 1 0 -84 0 Z';
    s+=ghost(tummy);
    s+=[-1,1].map(d=>`<ellipse cx="${d*28}" cy="-16" rx="24" ry="17" fill="${dk}"/><ellipse cx="${d*34}" cy="-16" rx="10" ry="9" fill="${lt}"/>`).join('');
    s+=`<path d="${tummy}" fill="${c}"/><ellipse cy="-46" rx="26" ry="24" fill="${lt}"/><path d="M0 -84 v62" stroke="${dk}" stroke-width="3" stroke-dasharray="6 6"/>`;
    s+=[-1,1].map(d=>`<ellipse cx="${d*42}" cy="-56" rx="13" ry="22" fill="${dk}" transform="rotate(${d*-28} ${d*42} -56)"/>`).join('');
    if(m.patch&&m.patch!=='none') s+=`<rect x="8" y="-44" width="24" height="22" rx="3" fill="${m.patch}"/><rect x="11" y="-41" width="18" height="16" rx="2" fill="none" stroke="${INK.cream}" stroke-width="2" stroke-dasharray="3 3"/>`;
    if(t==='bear') s+=[-1,1].map(d=>`<circle cx="${d*27}" cy="${hy-28}" r="14" fill="${c}"/><circle cx="${d*27}" cy="${hy-28}" r="7" fill="${lt}"/>`).join('');
    s+=`<circle cx="5" cy="${hy+5}" r="36" fill="${P}" opacity=".16"/><circle cy="${hy}" r="36" fill="${c}"/>`+misprint(`M-36 ${hy} a36 36 0 1 0 72 0 a36 36 0 1 0 -72 0 Z`,INK.mustard);
    const trunk=`M0 ${hy+6} C0 ${hy+22} 2 ${hy+34} 14 ${hy+34} q10 -1 10 -11`;
    if(t==='elephant') s+=`<path d="${trunk}" fill="none" stroke="${c}" stroke-width="14" stroke-linecap="round"/><path d="M-5 ${hy+18} h10 M-3 ${hy+26} h10" stroke="${dk}" stroke-width="2.5" stroke-linecap="round"/>`;
    else if(t==='bunny') s+=[-1,1].map(d=>`<circle cx="${d*7}" cy="${hy+16}" r="9" fill="${lt}"/>`).join('')
      +`<path d="M-6 ${hy+6} h12 l-6 7 z" fill="${INK.coral}"/><path d="M0 ${hy+13} v4 M-8 ${hy+18} q4 5 8 -1 q4 6 8 1" fill="none" stroke="${P}" stroke-width="3" stroke-linecap="round"/>`;
    else s+=`<ellipse cy="${hy+12}" rx="16" ry="12" fill="${lt}"/><ellipse cy="${hy+6}" rx="6" ry="4.5" fill="${P}"/><path d="M-6 ${hy+16} q6 6 12 0" fill="none" stroke="${P}" stroke-width="3" stroke-linecap="round"/>`;
    const eye=(x,stitch)=>stitch?`<path d="M${x-6} ${hy-14} l12 12 M${x+6} ${hy-14} l-12 12" stroke="${P}" stroke-width="4" stroke-linecap="round"/>`
      :`<circle cx="${x}" cy="${hy-8}" r="7.5" fill="${P}"/><circle cx="${x-2}" cy="${hy-10}" r="2" fill="${INK.cream}"/>`;
    s+=eye(-14,false)+eye(14,m.eyes==='one stitched');
    s+=`<circle cx="-24" cy="${hy+10}" r="6" fill="${INK.coral}" opacity=".45"/><circle cx="24" cy="${hy+10}" r="6" fill="${INK.coral}" opacity=".45"/>`;
    if(m.bow&&m.bow!=='none'){ const [bx,by,br]=t==='elephant'?[16,hy-32,18]:[0,hy+41,0];
      s+=`<g transform="translate(${bx} ${by}) rotate(${br})"><path d="M0 0 l-18 -10 v20 z M0 0 l18 -10 v20 z" fill="${m.bow}"/><circle r="5.5" fill="${tint(m.bow,-.2)}"/></g>`; }
    return `<g transform="rotate(-4)">${s}</g>`;
  }
  return {person,pet,lovey};
})();
