/* Print look: kit pieces, scenes and flaps redrawn in inks (engine/looks/print-inks.js), same footprints:
   same translate origin, height, tap wrapper and perch spots as the default piece each one replaces. */
LOOKS.print={name:'Print',field:'#e9a83b',make:()=>{
  const I=INK, hill2='#2b7a6f', hill2n='#153f44', F=LOOKS.print.field, FD='#d38f28', H1='#5ea59b', H1N='#1d4f56';
  const COLORS={'#f6e08a':I.mustard};
  /* a second ink printed slightly off register: an offset copy of a shape, under it */
  const mp=(d,c=I.teal,o=.5,dx=8,dy=8)=>`<path transform="translate(${dx} ${dy})" d="${d}" fill="${c}" opacity="${o}"/>`;
  const defs=`<defs>
    <pattern id="prDots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2.6" fill="${FD}"/><circle cx="13" cy="13" r="2.6" fill="${FD}"/></pattern>
    <pattern id="prDotsN" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2.4" fill="${I.plum}"/><circle cx="16" cy="16" r="2.4" fill="${I.plum}"/></pattern>
    <pattern id="prDotsSm" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.7" fill="${I.plum}" opacity=".35"/><circle cx="9" cy="9" r="1.7" fill="${I.plum}" opacity=".35"/></pattern>
    <pattern id="prStripes" width="26" height="10" patternUnits="userSpaceOnUse"><rect width="13" height="10" fill="${I.coral}"/><rect x="13" width="13" height="10" fill="${I.coralD}"/></pattern>
    <pattern id="prStripesN" width="26" height="10" patternUnits="userSpaceOnUse"><rect width="13" height="10" fill="${I.nCoral}"/><rect x="13" width="13" height="10" fill="#8f3a33"/></pattern>
    <pattern id="prWaves" width="40" height="22" patternUnits="userSpaceOnUse"><path d="M0 14 q10 -10 20 0 t20 0" stroke="${I.paper}" stroke-width="3" fill="none" opacity=".55"/></pattern>
    <pattern id="prScales" width="44" height="30" patternUnits="userSpaceOnUse"><path d="M0 30 a22 22 0 0 1 44 0" fill="none" stroke="${I.paper}" stroke-width="3" opacity=".5"/><path d="M-22 15 a22 22 0 0 1 44 0 M22 15 a22 22 0 0 1 44 0" fill="none" stroke="${I.paper}" stroke-width="3" opacity=".5"/></pattern>
    <pattern id="prHay" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><rect width="16" height="16" fill="${I.mustard}"/><rect width="16" height="4" fill="${I.mustardD}"/></pattern>
    <pattern id="prCheck" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="${I.coral}"/><rect width="30" height="30" fill="${I.paper}"/><rect x="30" y="30" width="30" height="30" fill="${I.paper}"/><circle cx="15" cy="15" r="6" fill="${I.coral}"/><circle cx="45" cy="45" r="6" fill="${I.coral}"/></pattern>
    <pattern id="prPlanks" width="60" height="40" patternUnits="userSpaceOnUse"><rect width="60" height="40" fill="${I.coral}"/><rect width="6" height="40" fill="${I.coralD}"/></pattern>
  </defs>`;

  /* pieces the look only re-inks: the default drawing's shapes, outlines dropped, colors moved onto the five inks */
  const INKMAP={};
  const put=(ink,list)=>list.split(' ').forEach(c=>INKMAP[c]=ink);
  put(I.cream,'#f7f0de #efe5cc #ebe0c6 #f4ead2 #fffaf0 #fff #ffffff #fffdf4 #fbf6ea #f5e3c0 #f6edd6 #e9f4f2 #fff8e7');
  put(I.paperD,'#e2d6ba #ddd2b8 #c9b58e #e6c9a0 #d3b98a');
  put(I.coralL,'#eaa28c #f0b7a3 #e9a6a0 #ffb3c1 #ff8fa6 #e58a8a #ff9a8a #e7a7b6 #f9d18f');
  put(I.coral,'#d98a78 #d9826f #d0452f #c4462f #b8402b #e8382f #e2412f #d9534a #c0503a #b5552e #a83b28 #d6402f #ef9a4f');
  put(I.coralD,'#7e2f22 #6e2f1f #5e2318 #9c3a24 #b8492f');
  put(I.mustard,'#e9874a #f2a03d #f2903d #f2a24e #e09a45 #d8843f #e08a3c #f5d35f #efc350 #f2c94c #ffe14d #ffd23f #f0c055 #ecb85a #f6bb6a #f0c34f #ecca7c #e0b070 #e2b860 #d9a066');
  put(I.mustardD,'#d9802f #d0703a #f2a56a #e5b94a #c7a63e #c99a3e #c8962a #d9b26a #e3c38f #c99a5e');
  put(I.mustardL,'#f6d08a #fff3b0 #f4e3a6 #f6e3a8');
  put(I.plumL,'#8a5e3c #a8774b #9b6a3c #7a5233 #8a5a33 #c4935e #c99b5f #a97c4c #c9a27e #b98a3c #9a7444 #7a5530 #a9a596 #918d7f #b8b2a7 #9a948a #a7a3a0 #8d8a78 #7c8f98 #8d86c6 #9b7cff');
  put(I.plum,'#1d1a17 #6e4a2f #4a3b30 #3b3a36 #3b2a1a #8a6533 #8f6a1e #5e3f28 #3a4a46 #2a3533 #4b5552');
  put(I.teal,'#7fa35a #8fb35a #5f8048 #6f914e #7a9c54 #86a85c #5f7f48 #7f9e4f #6b8a45 #4fae46 #5fa832 #6cc04a #7cc242 #8fd14f #3f6b36 #4f7d60 #3f6b55 #2f8f4e #5d9c9a #5ab4e0 #5a8fd6 #3d7f86');
  put(I.tealL,'#c3d58f #a3bf72 #86a95a #a9c27a #a5d86b #8cc0b5 #9fd0c6 #8fd3f4 #a9dcf0 #bfe6ff #a9cbb6 #9ad1c4');
  const reink=(s,extra={})=>s.replace(/<(path|circle|ellipse|rect|polygon)\b([^>]*?)(\/?)>/g,(m,tag,a,close)=>{
      if(!/stroke="#1d1a17"/.test(a)) return m;
      const f=/fill="([^"]*)"/.exec(a);
      if(f&&f[1]!=='none'&&f[1]!=='transparent') a=a.replace(/\s*stroke(-width|-linejoin|-linecap)?="[^"]*"/g,'');
      return `<${tag}${a}${close}>`; })
    .replace(/url\(#dots\)/g,'url(#prDotsSm)')
    .replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g,c=>{ const k=c.toLowerCase(); return extra[k]||INKMAP[k]||c; });
  const inked=(fn,extra)=>(...a)=>reink(fn(...a),extra);

  /* ---- sky, hills, ground ---- */
  P.sky=c=>c==='night'
    ?`${defs}<rect x="-2000" y="-2000" width="5600" height="2800" fill="${I.nSky}"/><rect x="-2000" y="380" width="5600" height="340" fill="${I.nSky2}" opacity=".8"/><rect x="-2000" y="520" width="5600" height="200" fill="${I.nTeal}" opacity=".45"/>`
    :`${defs}<rect x="-2000" y="-2000" width="5600" height="2800" fill="${I.paper}"/>
      <rect x="-2000" y="300" width="5600" height="420" fill="${I.mustard}" opacity=".16"/><rect x="-2000" y="430" width="5600" height="290" fill="${I.mustard}" opacity=".18"/><rect x="-2000" y="540" width="5600" height="180" fill="${I.coral}" opacity=".16"/>
      <g fill="none" stroke="${I.plum}" stroke-width="7" stroke-linecap="round"><path d="M640 380 q14 -14 28 0 q14 -14 28 0"/><path d="M720 430 q10 -10 20 0 q10 -10 20 0"/><path d="M1060 350 q12 -12 24 0 q12 -12 24 0"/></g>`;
  P.hills=(y,night)=>{
    const back=`M-2000 ${y-40} Q 200 ${y-230} 620 ${y-80} Q 1000 ${y-250} 1420 ${y-90} Q 1700 ${y-190} 3600 ${y-60} V ${y+500} H -2000 Z`;
    const front=`M-2000 ${y+20} Q 320 ${y-120} 820 ${y} Q 1250 ${y-150} 3600 ${y+10} V ${y+500} H -2000 Z`;
    return `<g class="nohit"><path d="${back}" fill="${night?H1N:H1}"/><path d="${back}" fill="url(#prWaves)" opacity="${night?.4:1}"/>
      ${mp(front,night?I.plum:I.plum,.25,0,-10)}<path d="${front}" fill="${night?hill2n:hill2}"/><path d="${front}" fill="url(#prScales)" opacity="${night?.45:1}"/></g>`; };
  const tuft=(x,y,s,c)=>`<path transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})" d="M-4 0 C-10 -20 -26 -34 -40 -38 C-28 -26 -18 -12 -14 0z M-4 0 C-4 -26 2 -50 12 -64 C10 -44 8 -20 8 0z M6 0 C14 -16 28 -26 44 -28 C30 -18 20 -8 18 0z" fill="${c}"/>`;
  P.ground=(y,night)=>{ _seed=11;
    const top=`M-2000 ${y} Q 400 ${y-50} 800 ${y} T 3600 ${y} V 4000 H -2000 Z`, low=`M-2000 ${y+150} Q 600 ${y+90} 1100 ${y+160} T 3600 ${y+140} V 4000 H -2000 Z`;
    let t=`<path d="${top}" fill="${night?I.nField:F}"/><path d="${top}" fill="url(${night?'#prDotsN':'#prDots'})" opacity=".55"/>
      <path d="${low}" fill="${night?I.nHill:FD}" opacity="${night?.5:.35}"/>`;
    for(let i=0;i<22;i++){ const gx=-200+sr()*2000, gy=y+30+sr()*320; t+=tuft(gx,gy,.45+(gy-y)/500,night?hill2n:(i%3?I.teal:I.plum)); }
    return `<g class="nohit">${t}</g>`; };

  /* ---- sun, clouds, moon, stars ---- */
  P.sun=(x,y)=>`<g class="tap" data-react="spin" data-say="Hello sun!" transform="translate(${x} ${y})"><g class="anim" style="transform-origin:50% 50%">
    <path d="${Array.from({length:12},(_,i)=>{ const a=i*Math.PI/6, b=.13; const p=(r,t)=>`${(Math.cos(t)*r).toFixed(1)} ${(Math.sin(t)*r).toFixed(1)}`;
      return `M${p(70,a-b)} L${p(150,a)} L${p(70,a+b)}z`; }).join(' ')}" fill="${I.mustard}" opacity=".85"/>
    <circle r="84" fill="${I.mustard}"/><circle r="64" fill="${I.coral}" opacity=".8"/><circle cx="6" cy="5" r="64" fill="none" stroke="${I.mustard}" stroke-width="5"/>
    <path d="M-34 -8 q11 -13 22 0 M12 -8 q11 -13 22 0" stroke="${I.plum}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M-18 18 q18 18 36 0" stroke="${I.plum}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="-44" cy="14" r="10" fill="${I.coralL}" opacity=".8"/><circle cx="44" cy="14" r="10" fill="${I.coralL}" opacity=".8"/></g></g>`;
  const CLOUD='M-120 30 a42 42 0 0 1 30 -64 a58 58 0 0 1 104 -18 a48 48 0 0 1 82 30 a36 36 0 0 1 24 52 z';
  P.cloud=(x,y,s=1)=>`<g class="tap" data-react="boing" transform="translate(${x} ${y}) scale(${s})"><g class="anim">
    ${mp(CLOUD,I.teal,.5,12,14)}<path d="${CLOUD}" fill="${I.cream}"/>
    <path d="M-80 14 h150 M-56 -2 h90" stroke="${I.teal}" stroke-width="4" stroke-linecap="round" opacity=".45"/></g></g>`;
  const CRES='M14 -79 A80 80 0 1 0 79 14 A72 72 0 1 1 14 -79 Z';
  P.moon=(x,y)=>`<g class="nohit" transform="translate(${x} ${y})"><circle r="150" fill="${I.mustard}" opacity=".07"/>${mp(CRES,I.coral,.55,10,10)}<path d="${CRES}" fill="${I.paper}"/>
    <path d="M-52 -4 q8 8 16 0" stroke="${I.plum}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-50 26 q10 9 20 0" stroke="${I.plum}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="-62" cy="12" r="8" fill="${I.coral}" opacity=".5"/></g>`;
  const STAR='M0 -26 C4 -6 6 -4 26 0 C6 4 4 6 0 26 C-4 6 -6 4 -26 0 C-6 -4 -4 -6 0 -26z';
  P.stars=()=>Array.from({length:44},(_,i)=>{ const x=(Math.random()*1600)|0, y=(170+Math.random()*480)|0, s=i%5?(.12+Math.random()*.16):(.45+Math.random()*.3);
    const star=`<path class="blink nohit" style="animation-delay:${(Math.random()*2).toFixed(2)}s" transform="translate(${x} ${y}) scale(${s.toFixed(2)})" d="${STAR}" fill="${i%5?I.paper:I.mustard}"/>`;
    return i%5?star:`<g class="tap post" data-n="${Math.min(9,(x/160)|0)}" data-x="${x}" data-y="${y-30}"><g class="anim"><circle cx="${x}" cy="${y}" r="60" fill="transparent"/>${star}</g></g>`; }).join('');   /* the big stars are notes too, low on the left */

  /* ---- trees and flowers ---- */
  P.tree=(x,y,s=1,fruit='',season='')=>autumn(season,`<g class="tap" data-react="shake" transform="translate(${x} ${y}) scale(${s})"><g class="anim">
    <rect x="-18" y="-190" width="36" height="190" fill="${I.plum}"/><path d="M0 -100 L-56 -150 M0 -130 L48 -176" stroke="${I.plum}" stroke-width="13" stroke-linecap="square"/>
    <circle cx="-4" cy="-272" r="160" fill="${I.leafD}"/><circle cx="0" cy="-280" r="150" fill="${I.leaf}"/><circle cx="0" cy="-280" r="150" fill="url(#prScales)"/>
    <circle cx="12" cy="-268" r="150" fill="none" stroke="${I.mustard}" stroke-width="7" opacity=".8"/>
    ${fruit?[[-80,-300],[40,-350],[80,-240],[-30,-200],[-100,-380],[100,-320]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="17" fill="${I.coral}"/><circle cx="${a-5}" cy="${b-6}" r="4" fill="${I.cream}" opacity=".7"/>`).join(''):''}</g></g>`);
  P.pine=(x,y,s=1)=>`<g class="tap" data-react="shake" transform="translate(${x} ${y}) scale(${s})"><g class="anim">
    <rect x="-15" y="-50" width="30" height="50" fill="${I.plum}"/>
    ${mp('M0 -360 L-80 -230 H-40 L-110 -120 H-60 L-130 -40 H130 L60 -120 H110 L40 -230 H80 Z',I.mustard,.55,10,6)}
    <path d="M0 -360 L-80 -230 H-40 L-110 -120 H-60 L-130 -40 H130 L60 -120 H110 L40 -230 H80 Z" fill="${I.tealD}"/>
    <path d="M0 -360 L-80 -230 H-40 L-110 -120 H-60 L-130 -40 H0 Z" fill="${I.teal}"/>
    <path d="M-60 -170 l20 -12 l20 12 M10 -100 l20 -12 l20 12 M-40 -80 l20 -12 l20 12" stroke="${I.paper}" stroke-width="4" fill="none" opacity=".5"/></g></g>`;
  const PETAL={'#e58a8a':I.coralL,'#ff7eb6':I.coralL,'#f0c055':I.mustard,'#ffd23f':I.mustard,'#f4ead2':I.cream,'#fff':I.cream,'#e9874a':I.coral,'#8d86c6':I.plumL,'#9b7cff':I.plumL};
  P.flower=(x,y,c='#e58a8a',s=1)=>{ const pc=PETAL[(c||'').toLowerCase()]||c;
    return `<g class="tap" data-react="boing" transform="translate(${x} ${y}) scale(${s})"><g class="anim">
    <rect x="-3" y="-66" width="6" height="66" fill="${I.plum}"/><path d="M2 -26 q26 -4 30 -26 q-24 2 -30 26z" fill="${I.teal}"/>
    ${Array.from({length:8},(_,k)=>`<ellipse cx="0" cy="-99" rx="9" ry="20" transform="rotate(${k*45} 0 -78)" fill="${pc}"/>`).join('')}
    <circle cx="0" cy="-78" r="11" fill="${I.plum}"/></g></g>`; };
  P.leaf=(x,y,r=0,s=1,c='#5fa832')=>`<path class="nohit" transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0 q40 -70 120 -40 q-30 70 -120 40 z" fill="${INKMAP[(c||'').toLowerCase()]||c}"/>`;

  /* ---- farm buildings and things ---- */
  P.fence=(x0,x1,y,night)=>{ const post=night?I.nPaper:I.paper;
    let t=`<rect x="${x0-10}" y="${y-80}" width="${x1-x0+20}" height="15" fill="${I.plum}"/><rect x="${x0-10}" y="${y-42}" width="${x1-x0+20}" height="15" fill="${I.plum}"/>`;
    let p='';
    for(let x=x0,n=0;x<=x1;x+=100,n++) p+=`<g class="tap post" data-n="${n}" data-x="${x}" data-y="${y-110}"><g class="anim"><rect x="${x-34}" y="${y-130}" width="68" height="140" fill="transparent"/><rect x="${x-9}" y="${y-106}" width="30" height="104" fill="${I.teal}" opacity=".5"/>
      <path d="M${x-15} ${y} V${y-104} a15 15 0 0 1 30 0 V${y} Z" fill="${post}"/><rect x="${x-15}" y="${y-58}" width="30" height="6" fill="${I.coral}" opacity=".7"/>
      <g transform="translate(${x} ${y-30})" fill="${I.teal}" opacity=".55"><ellipse cx="-4" cy="0" rx="6" ry="4.5" transform="rotate(-20 -4 0)"/><path d="M1 -1 V-20 q6 3 8 9" fill="none" stroke="${I.teal}" stroke-width="2.5" stroke-linecap="round"/></g></g></g>`;   /* a little note painted on each post says: I play */
    return `<g class="nohit">${t}</g>${p}`; };
  const BARNW='M-160 0 V-200 L-118 -290 L0 -340 L118 -290 L160 -200 V0z';
  P.barn=(x,y)=>`<g class="tap" data-react="boing" data-say="Barn!" transform="translate(${x} ${y})"><g class="anim">
    ${mp(BARNW,I.plum,.3,10,8)}<path d="${BARNW}" fill="url(#prStripes)"/>
    <path d="M-184 -196 L-124 -300 L0 -356 L124 -300 L184 -196 L156 -190 L110 -276 L0 -326 L-110 -276 L-156 -190z" fill="${I.plum}"/>
    <path d="M-184 -196 L-124 -300 L0 -356 L124 -300 L184 -196" fill="none" stroke="${I.paper}" stroke-width="10" stroke-linejoin="round"/>
    <circle cx="0" cy="-251" r="44" fill="${I.plum}"/><circle cx="0" cy="-251" r="44" fill="none" stroke="${I.paper}" stroke-width="12"/><circle cx="5" cy="-246" r="44" fill="none" stroke="${I.teal}" stroke-width="4" opacity=".6"/>
    <circle cx="0" cy="-251" r="16" fill="${I.mustard}"/>
    <rect x="-80" y="-160" width="160" height="164" fill="${I.paper}"/>
    <rect x="-70" y="-150" width="140" height="150" fill="${I.coral}"/><rect x="-62" y="-142" width="124" height="134" fill="none" stroke="${I.paper}" stroke-width="8"/>
    <path d="M-62 -142 L62 -8 M62 -142 L-62 -8" stroke="${I.paper}" stroke-width="10"/><path d="M0 -150 V0" stroke="${I.paper}" stroke-width="6"/>
    <rect x="-56" y="-136" width="124" height="134" fill="none" stroke="${I.teal}" stroke-width="4" opacity=".6"/></g></g>`;
  P.barnNight=(x,y)=>`<g transform="translate(${x} ${y})"><path d="${BARNW}" fill="url(#prStripesN)"/><path d="${BARNW}" fill="${I.plum}" opacity=".35"/>
    <path d="M-184 -196 L-124 -300 L0 -356 L124 -300 L184 -196 L156 -190 L110 -276 L0 -326 L-110 -276 L-156 -190z" fill="${I.plum}"/>
    <path d="M-184 -196 L-124 -300 L0 -356 L124 -300 L184 -196" fill="none" stroke="${I.nPaper}" stroke-width="8" stroke-linejoin="round" opacity=".7"/>
    <circle cx="0" cy="-251" r="110" fill="${I.mustard}" opacity=".12"/><circle cx="0" cy="-251" r="44" fill="${I.nPaper}"/><circle cx="0" cy="-251" r="34" fill="${I.mustard}"/>
    <circle cx="0" cy="-251" r="34" fill="${I.mustardL}" opacity=".45" class="blink"/>
    <rect x="-70" y="-150" width="140" height="150" fill="${I.plum}"/><path d="M-62 -142 L62 -8 M62 -142 L-62 -8" stroke="${I.nCoral}" stroke-width="8" opacity=".6"/></g>`;
  P.barnInside=()=>{ let t=`${defs}<rect x="-2000" y="-2000" width="5600" height="2720" fill="url(#prPlanks)"/><rect x="-2000" y="-2000" width="5600" height="2720" fill="${I.plum}" opacity=".12"/>
      <rect x="-2000" y="316" width="5600" height="28" fill="${I.plum}"/><rect x="285" y="-100" width="30" height="820" fill="${I.plum}"/><rect x="1285" y="-100" width="30" height="820" fill="${I.plum}"/>
      <path d="M1120 550 L880 1000 H1720 L1340 550 Z" fill="${I.mustard}" opacity=".22"/>
      <rect x="1108" y="368" width="244" height="194" fill="${I.paper}"/><rect x="1120" y="380" width="220" height="170" fill="${I.tealL}"/>
      <path d="M1120 500 Q 1180 470 1230 500 T 1340 490 V550 H1120z" fill="${I.teal}"/><circle cx="1290" cy="420" r="18" fill="${I.mustard}"/>
      <path d="M1230 380 V550 M1120 465 H1340" stroke="${I.paper}" stroke-width="9"/>
      <path d="M520 330 l-40 400 M600 330 l-40 400" stroke="${I.plumL}" stroke-width="11"/>${[400,480,560,640].map(v=>`<path d="M${520-(v-330)/10} ${v} h80" stroke="${I.plumL}" stroke-width="10"/>`).join('')}
      <path d="M-2000 720 H3600 V4000 H-2000 Z" fill="${I.mustard}"/><path d="M-2000 720 H3600 V4000 H-2000 Z" fill="url(#prDots)" opacity=".5"/>`; _seed=5;
    for(let i=0;i<50;i++){ const sx=-200+sr()*2000, sy=740+sr()*300; t+=`<path d="M${sx|0} ${sy|0} l${(20+sr()*20)|0} ${(-4+sr()*8)|0}" stroke="${I.mustardD}" stroke-width="4" stroke-linecap="round"/>`; }
    return t; };
  P.hay=(x,y)=>`<g class="tap" data-react="boing" transform="translate(${x} ${y})"><g class="anim">
    <rect x="-76" y="-86" width="164" height="92" rx="14" fill="${I.coral}" opacity=".55"/>
    <rect x="-82" y="-92" width="164" height="92" rx="14" fill="url(#prHay)"/><path d="M-40 -92 V0 M40 -92 V0" stroke="${I.plum}" stroke-width="8"/>
    <path d="M-80 -92 l10 -12 l8 10 l10 -14 l8 12 l12 -10 l6 12 M40 -92 l10 -12 l8 10 l12 -12 l8 14" stroke="${I.mustardD}" stroke-width="5" fill="none"/></g></g>`;
  P.pond=(x,y)=>`<g class="tap" data-react="boing" data-say="Splash!" transform="translate(${x} ${y})"><g class="anim">
    <ellipse cx="10" cy="10" rx="250" ry="78" fill="${I.plum}" opacity=".3"/><ellipse rx="250" ry="78" fill="${I.teal}"/><ellipse cy="8" rx="226" ry="60" fill="url(#prWaves)"/>
    <path d="M-150 0 a38 16 0 1 0 60 0 l-30 4 z" fill="${I.tealL}"/><path d="M70 18 a42 17 0 1 0 70 0 l-34 4 z" fill="${I.tealL}"/><circle cx="96" cy="12" r="10" fill="${I.coral}"/>
    ${[[-250,0],[-226,10],[236,-4],[256,8]].map(([a,b])=>`<rect x="${a-3}" y="${b-110}" width="6" height="110" fill="${I.plum}"/><rect x="${a-7}" y="${b-112}" width="14" height="36" rx="7" fill="${I.mustardD}"/>`).join('')}</g></g>`;
  P.gardenRows=ys=>`<g class="nohit">${ys.map(y=>`<rect x="-2000" y="${y-15}" width="5600" height="30" fill="${I.plumL}"/><path d="M-2000 ${y-4} H3600" stroke="${I.plum}" stroke-width="4" stroke-dasharray="14 18"/>`).join('')}</g>`;

  /* ---- animals ---- */
  const eye=(x,y,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${I.plum}"/><circle cx="${x+r*.35}" cy="${y-r*.4}" r="${r*.35}" fill="${I.paper}"/>`;
  P.cow=(x,y)=>`<g class="tap" data-react="boing" data-say="Moooo!" transform="translate(${x} ${y})"><g class="anim">
    <rect x="-90" y="-58" width="20" height="58" fill="${I.plum}"/><rect x="-56" y="-58" width="20" height="58" fill="${I.plum}"/><rect x="28" y="-58" width="20" height="58" fill="${I.plum}"/><rect x="62" y="-58" width="20" height="58" fill="${I.plum}"/>
    <path d="M-112 -110 q-30 10 -26 56" fill="none" stroke="${I.plum}" stroke-width="7" stroke-linecap="round"/><path d="M-142 -60 q4 16 12 0z" fill="${I.plum}"/>
    <rect x="-108" y="-152" width="210" height="112" rx="48" fill="${I.teal}" opacity=".5"/>
    <rect x="-116" y="-160" width="210" height="112" rx="48" fill="${I.cream}"/>
    <path d="M-80 -158 q34 26 4 62 q-34 -18 -30 -62 z M20 -126 q34 -10 34 28 q-34 10 -34 -28 z" fill="${I.plum}"/>
    <ellipse cx="-10" cy="-52" rx="20" ry="10" fill="${I.coralL}"/>
    <path d="M78 -196 q-14 -22 2 -30 M150 -196 q14 -22 -2 -30" fill="none" stroke="${I.mustard}" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="62" cy="-176" rx="22" ry="12" fill="${I.plum}" transform="rotate(-25 62 -176)"/><ellipse cx="168" cy="-176" rx="22" ry="12" fill="${I.plum}" transform="rotate(25 168 -176)"/>
    <ellipse cx="114" cy="-150" rx="48" ry="54" fill="${I.cream}"/><path d="M86 -196 q28 18 54 0 q-10 30 -28 30 q-18 0 -26 -30z" fill="${I.plum}"/>
    <ellipse cx="120" cy="-114" rx="40" ry="26" fill="${I.coral}" opacity=".85"/><circle cx="106" cy="-114" r="5" fill="${I.plum}"/><circle cx="134" cy="-114" r="5" fill="${I.plum}"/>
    ${eye(98,-160,6)}${eye(130,-160,6)}</g></g>`;
  P.hen=(x,y)=>`<g class="tap" data-react="boing" data-say="Bawk bawk!" transform="translate(${x} ${y})"><g class="anim">
    <path d="M-12 0 v-26 M12 0 v-26 M-20 0 h16 M4 0 h16" stroke="${I.mustardD}" stroke-width="6" stroke-linecap="round"/>
    <path d="M-48 -66 q-44 -6 -50 -48 q22 -2 32 12 q-10 -32 8 -50 q18 14 18 38 q8 -22 30 -26 q6 34 -14 66 z" fill="${I.coral}"/>
    <path d="M-54 -54 q0 -50 60 -54 q50 -2 68 26 q16 30 -4 58 q-26 26 -66 22 q-58 -6 -58 -52 z" fill="${I.teal}" opacity=".45"/>
    <path d="M-62 -60 q0 -50 60 -54 q50 -2 68 26 q16 30 -4 58 q-26 26 -66 22 q-58 -6 -58 -52 z" fill="${I.cream}"/>
    <path d="M-22 -74 q30 -10 46 10 q-20 24 -46 -10 z" fill="${I.paperD}"/><path d="M-40 -50 q30 26 60 4" stroke="${I.mustard}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="48" cy="-112" r="30" fill="${I.cream}"/>
    <path d="M30 -136 q4 -18 14 -6 q6 -16 14 -2 q8 -12 12 6 z" fill="${I.coral}"/>
    <path d="M74 -114 l22 6 l-22 8 z" fill="${I.mustard}"/><path d="M72 -98 q6 16 -4 18 q-8 -4 -2 -16" fill="${I.coral}"/>
    ${eye(56,-118,5)}<circle cx="44" cy="-102" r="6" fill="${I.coralL}" opacity=".8"/></g></g>`;
  P.chick=(x,y,s=1)=>`<g class="tap" data-react="boing" data-sfx="chime" data-bubble="Peep! Peep!" transform="translate(${x} ${y}) scale(${s})"><g class="anim">
    <path d="M-10 0 v-16 M10 0 v-16" stroke="${I.coral}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="6" cy="-42" r="36" fill="${I.coral}" opacity=".45"/><circle cy="-48" r="36" fill="${I.mustard}"/>
    <path d="M-30 -52 q-18 4 -16 20 q12 -2 18 -12z" fill="${I.mustardD}"/><path d="M-4 -84 q2 -16 10 -6 q4 -10 10 0" fill="none" stroke="${I.mustardD}" stroke-width="6" stroke-linecap="round"/>
    ${eye(-11,-56,5)}${eye(13,-56,5)}<path d="M-7 -46 l7 9 l7 -9 z" fill="${I.coral}"/><circle cx="-22" cy="-40" r="6" fill="${I.coral}" opacity=".5"/><circle cx="24" cy="-40" r="6" fill="${I.coral}" opacity=".5"/></g></g>`;
  P.bunny=(x,y)=>`<g class="tap" data-react="boing" data-say="Hop hop!" data-pitch="1.6" transform="translate(${x} ${y})"><g class="anim">
    <ellipse cx="6" cy="-34" rx="44" ry="38" fill="${I.teal}" opacity=".4"/>
    <ellipse cx="22" cy="-130" rx="11" ry="32" fill="${I.cream}"/><ellipse cx="44" cy="-128" rx="11" ry="32" fill="${I.cream}"/>
    <ellipse cx="22" cy="-128" rx="5" ry="22" fill="${I.coral}" opacity=".7"/><ellipse cx="44" cy="-126" rx="5" ry="22" fill="${I.coral}" opacity=".7"/>
    <ellipse cx="0" cy="-40" rx="44" ry="38" fill="${I.cream}"/><circle cx="34" cy="-80" r="28" fill="${I.cream}"/><circle cx="-44" cy="-40" r="12" fill="${I.cream}"/>
    ${eye(42,-86,4.5)}<path d="M54 -76 l6 0 l-3 5z" fill="${I.coral}"/><circle cx="50" cy="-68" r="5" fill="${I.coral}" opacity=".45"/></g></g>`;
  /* the rest of the animals and food keep their default drawings in inks */
  for(const n of ['frog','owl','mouse','egg','nest','crackedEgg','rock','rockS','potato','cabbage','carrot','mushroom','scarecrow','turkey','pie','table','beeBig','hive','butterfly','log']) if(P[n]) P[n]=inked(P[n]);
  P.pumpkin=inked(P.pumpkin,{'#e9874a':I.coral,'#d0703a':I.coralD,'#f2a56a':I.coralL,'#7a9c54':I.teal});
  P.pig=inked(P.pig,{'#eaa28c':I.coralL,'#d98a78':I.coral,'#f0b7a3':'#f7c4b5','#d9826f':I.coral});
  P.duck=inked(P.duck,{'#e9874a':I.mustard});


  /* ---- Christmas: same footprints as the base pieces ---- */
  const TREE='M0 -400 L-110 -230 H-60 L-140 -110 H-80 L-160 -40 H160 L80 -110 H140 L60 -230 H110 Z';
  const STAR5='M0 -448 l12 26 28 3 -21 19 6 28 -25 -14 -25 14 6 -28 -21 -19 28 -3z';
  if(P.xmasTree) P.xmasTree=(x,y,s=1)=>{ const b=[[-60,-120,I.coral],[52,-150,I.mustard],[-20,-200,I.cream],[30,-250,I.coral],[-34,-300,I.mustard],[8,-90,I.cream],[70,-80,I.coral]];
    return `<g class="tap" data-react="boing" data-say="Twinkle twinkle!" transform="translate(${x} ${y}) scale(${s})"><g class="anim">
    <rect x="-18" y="-50" width="36" height="50" fill="${I.plum}"/>${mp(TREE,I.mustard,.55,10,6)}<path d="${TREE}" fill="${I.tealD}"/>
    <path d="M0 -400 L-110 -230 H-60 L-140 -110 H-80 L-160 -40 H0 Z" fill="${I.teal}"/>
    <path d="M-120 -96 Q0 -60 120 -110 M-90 -190 Q0 -160 90 -205 M-60 -290 Q0 -270 55 -300" fill="none" stroke="${I.mustard}" stroke-width="7" stroke-dasharray="2 14" stroke-linecap="round"/>
    ${b.map(([bx,by,c],i)=>`<circle class="blink" style="animation-delay:${(i*.17).toFixed(2)}s" cx="${bx}" cy="${by}" r="15" fill="${c}"/>`).join('')}
    ${mp(STAR5,I.coral,.6,5,5)}<path d="${STAR5}" fill="${I.mustard}"/></g></g>`; };
  if(P.snowman) P.snowman=(x,y,s=1)=>`<g class="tap" data-react="boing" data-say="Hello, snowman!" transform="translate(${x} ${y}) scale(${s})"><g class="anim">
    <circle cx="8" cy="-64" r="72" fill="${I.teal}" opacity=".4"/><circle cx="8" cy="-174" r="54" fill="${I.teal}" opacity=".4"/><circle cx="8" cy="-258" r="40" fill="${I.teal}" opacity=".4"/>
    <circle cx="0" cy="-70" r="72" fill="${I.cream}"/><circle cx="0" cy="-180" r="54" fill="${I.cream}"/><circle cx="0" cy="-264" r="40" fill="${I.cream}"/>
    <path d="M-40 -226 Q0 -206 40 -226 L44 -212 Q0 -192 -44 -212 Z M24 -214 l10 46 h-20 z" fill="${I.coral}"/>
    ${eye(-14,-272,5)}${eye(14,-272,5)}<path d="M0 -262 l34 8 -34 6z" fill="${I.mustard}"/>
    <path d="M-10 -246 q10 8 20 0" fill="none" stroke="${I.plum}" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="-180" r="7" fill="${I.plum}"/><circle cx="0" cy="-150" r="7" fill="${I.plum}"/>
    <path d="M-50 -180 L-110 -214 M-90 -203 l-6 -22 M50 -180 L108 -220 M90 -208 l12 -18" fill="none" stroke="${I.plum}" stroke-width="7" stroke-linecap="round"/>
    <rect x="-34" y="-334" width="68" height="40" rx="4" fill="${I.plum}"/><rect x="-34" y="-306" width="68" height="8" fill="${I.coral}"/><rect x="-50" y="-300" width="100" height="12" rx="6" fill="${I.plum}"/></g></g>`;
  if(P.lights) P.lights=(x,y,s=1)=>{ const c=[I.coral,I.mustard,I.cream,I.tealL,I.coralL];
    return `<g class="tap" data-react="boing" data-say="Blink blink!" transform="translate(${x} ${y}) scale(${s})"><g class="anim">
    <path d="M-150 -40 Q-75 0 0 -40 Q75 0 150 -40" fill="none" stroke="${I.plum}" stroke-width="5"/>
    ${[-130,-95,-58,-20,20,58,95,130].map((bx,i)=>{ const by=-40+28*Math.sin(Math.PI*((bx+150)%150)/150); return `<rect x="${bx-5}" y="${by-4}" width="10" height="9" fill="${I.plum}"/><ellipse cx="${bx+3}" cy="${by+17}" rx="9" ry="13" fill="${I.plum}" opacity=".3"/><ellipse class="blink" style="animation-delay:${(i*.15).toFixed(2)}s" cx="${bx}" cy="${by+14}" rx="9" ry="13" fill="${c[i%5]}"/>`; }).join('')}</g></g>`; };
  const COOK='M0 -80 l12 24 27 4 -19 19 4 27 -24 -12 -24 12 4 -27 -19 -19 27 -4z';
  if(P.cookie) P.cookie=(x,y,s=1)=>`<g class="tap" data-react="boing" data-say="Yum!" transform="translate(${x} ${y}) scale(${s})"><g class="anim">
    <path d="${COOK}" transform="translate(6 10) scale(1.15)" fill="${I.coral}" opacity=".45"/><path d="${COOK}" transform="translate(0 4) scale(1.15)" fill="${I.mustardD}"/>
    <path d="M0 -62 l7 14 16 2 -11 11 3 16 -15 -8 -15 8 3 -16 -11 -11 16 -2z" transform="translate(0 4) scale(1.15)" fill="none" stroke="${I.cream}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="0" cy="-34" r="6" fill="${I.coral}"/></g></g>`;
  if(P.wreath) P.wreath=(x,y,s=1)=>`<g class="tap" data-react="boing" data-say="A wreath!" transform="translate(${x} ${y}) scale(${s})"><g class="anim">
    <circle cx="8" cy="-72" r="66" fill="none" stroke="${I.mustard}" stroke-width="32" opacity=".5"/><circle cx="0" cy="-80" r="66" fill="none" stroke="${I.tealD}" stroke-width="34"/><circle cx="0" cy="-80" r="66" fill="none" stroke="url(#prScales)" stroke-width="34"/>
    ${Array.from({length:10},(_,i)=>{ const a=i*Math.PI/5; return `<circle cx="${(66*Math.cos(a)).toFixed(1)}" cy="${(-80+66*Math.sin(a)).toFixed(1)}" r="8" fill="${I.coral}"/>`; }).join('')}
    <path d="M0 -14 l-34 -16 v34z M0 -14 l34 -16 v34z" fill="${I.coral}"/><path d="M0 -14 l-14 34 M0 -14 l14 34" stroke="${I.coral}" stroke-width="9" stroke-linecap="round"/><circle cx="0" cy="-14" r="10" fill="${I.coralD}"/></g></g>`;
  const SOCK='M-30 -130 H30 V-50 L44 -30 Q50 0 20 0 H-34 Q-60 0 -56 -26 Q-52 -44 -30 -50 Z';
  if(P.stocking) P.stocking=(x,y,s=1)=>`<g class="tap" data-react="boing" data-say="A stocking!" transform="translate(${x} ${y}) scale(${s})"><g class="anim">
    ${mp(SOCK,I.teal,.5,8,6)}<path d="${SOCK}" fill="${I.coral}"/><path d="M-30 -100 H30 M-30 -76 H30" stroke="${I.cream}" stroke-width="8"/>
    <rect x="-38" y="-150" width="76" height="34" rx="12" fill="${I.cream}"/><path d="M-56 -26 Q-52 -44 -30 -50 L-24 -30 Q-40 -20 -38 0 H-34 Q-60 0 -56 -26z" fill="${I.mustard}"/></g></g>`;
  if(P.candle) P.candle=(x,y,s=1)=>`<g class="tap" data-react="boing" data-say="A little light!" transform="translate(${x} ${y}) scale(${s})"><g class="anim">
    <circle cx="0" cy="-106" r="40" fill="${I.mustard}" opacity=".18"/><ellipse cx="0" cy="-6" rx="34" ry="10" fill="${I.plumL}"/>
    <rect x="-10" y="-78" width="32" height="78" rx="6" fill="${I.teal}" opacity=".45"/><rect x="-16" y="-84" width="32" height="78" rx="6" fill="${I.cream}"/><rect x="-16" y="-60" width="32" height="10" fill="${I.coral}"/>
    <path d="M0 -84 v-10" stroke="${I.plum}" stroke-width="3"/><path class="blink" d="M0 -120 q14 16 0 28 q-14 -12 0 -28z" fill="${I.mustard}"/><path d="M0 -110 q6 8 0 14 q-6 -6 0 -14z" fill="${I.coral}"/></g></g>`;

  /* ---- flaps: same boxes and hinges ---- */
  const wave=(w,h)=>`M0 0 H${w} V${h-20} q-${w/8} 22 -${w/4} 0 q-${w/8} 22 -${w/4} 0 q-${w/8} 22 -${w/4} 0 q-${w/8} 22 -${w/4} 0 Z`;
  FLAP.door={...FLAP.door,front:(w,h)=>`<rect x="6" y="6" width="${w}" height="${h}" fill="${I.teal}" opacity=".5"/><rect width="${w}" height="${h}" fill="${I.coral}"/>
      <rect x="8" y="8" width="${w-16}" height="${h-16}" fill="none" stroke="${I.paper}" stroke-width="9"/><path d="M8 8 L${w-8} ${h-8} M${w-8} 8 L8 ${h-8}" stroke="${I.paper}" stroke-width="10"/>
      <circle cx="${w-24}" cy="${h/2}" r="8" fill="${I.mustard}"/>`,
    back:(w,h)=>`<rect width="${w}" height="${h}" fill="${I.coralD}"/><path d="M0 ${h*.33} H${w} M0 ${h*.66} H${w}" stroke="${I.plum}" stroke-width="5" opacity=".5"/>`};
  const bushD=(w,h)=>`M0 ${h} V${h*.45} q0 -${h*.45} ${w*.22} -${h*.4} q${w*.08} -${h*.12} ${w*.28} -${h*.05} q${w*.2} -${h*.1} ${w*.3} ${h*.05} q${w*.22} 0 ${w*.2} ${h*.4} V${h} Z`;
  FLAP.bush={...FLAP.bush,front:(w,h)=>`${mp(bushD(w,h),I.mustard,.6,8,-6)}<path d="${bushD(w,h)}" fill="${I.teal}"/><path d="${bushD(w,h)}" fill="url(#prScales)"/>
      <circle cx="${w*.3}" cy="${h*.45}" r="10" fill="${I.coral}"/><circle cx="${w*.72}" cy="${h*.55}" r="10" fill="${I.mustard}"/><circle cx="${w*.55}" cy="${h*.3}" r="8" fill="${I.cream}"/>`,
    back:(w,h)=>`<path d="M0 ${h} V${h*.45} q0 -${h*.45} ${w*.5} -${h*.45} q${w*.5} 0 ${w*.5} ${h*.45} V${h} Z" fill="${I.tealD}"/>`};
  FLAP.blanket={...FLAP.blanket,front:(w,h)=>`${mp(wave(w,h),I.teal,.55,8,8)}<path d="${wave(w,h)}" fill="url(#prCheck)"/><path d="M0 16 H${w}" stroke="${I.mustard}" stroke-width="14" stroke-linecap="round"/>`,
    back:(w,h)=>`<path d="M0 0 H${w} V${h-20} q-${w/2} 30 -${w} 0 Z" fill="${I.teal}"/><path d="M0 0 H${w} V${h-20} q-${w/2} 30 -${w} 0 Z" fill="url(#prDotsN)" opacity=".4"/>`};
  FLAP.box={...FLAP.box,front:(w,h)=>`<rect x="7" y="7" width="${w}" height="${h}" rx="6" fill="${I.coral}" opacity=".55"/><rect width="${w}" height="${h}" rx="6" fill="${I.mustard}"/>
      <rect x="${w/2-18}" width="36" height="${h}" fill="${I.teal}"/><text x="${w*.25}" y="${h*.5}" font-family="Baloo 2,sans-serif" font-weight="800" font-size="${h*.32}" fill="${I.plum}" text-anchor="middle">?</text>`,
    back:(w,h)=>`<rect width="${w}" height="${h}" rx="6" fill="${I.mustardD}"/>`};
  FLAP.hay={...FLAP.hay,front:(w,h)=>`<rect x="7" y="7" width="${w}" height="${h}" rx="16" fill="${I.coral}" opacity=".55"/><rect width="${w}" height="${h}" rx="16" fill="url(#prHay)"/>
      <path d="M${w*.3} 0 v${h} M${w*.7} 0 v${h}" stroke="${I.plum}" stroke-width="9"/>
      <path d="M2 0 l10 -12 l8 10 l10 -14 l8 12 l12 -10 l6 12 M${w*.62} 0 l10 -12 l8 10 l12 -12 l8 14" stroke="${I.mustardD}" stroke-width="5" fill="none"/>`,
    back:(w,h)=>`<rect width="${w}" height="${h}" rx="16" fill="${I.mustardD}"/>`};
  FLAP.reeds={...FLAP.reeds,front:(w,h)=>Array.from({length:9},(_,i)=>{ const x=w*(i+.5)/9;
      return `<path d="M${x} ${h} q${i%2?14:-14} -${h*.5} ${i%2?-6:6} -${h*(.75+(i%3)*.08)}" fill="none" stroke="${i%2?I.teal:I.tealD}" stroke-width="13" stroke-linecap="round"/>`
        +(i%3===1?`<rect x="${x-8}" y="${h*.12}" width="16" height="44" rx="8" fill="${I.mustardD}"/>`:''); }).join(''),
    back:(w,h)=>`<rect y="${h*.3}" width="${w}" height="${h*.7}" rx="20" fill="${I.tealD}"/>`};

  /* ---- scenes: the fence and the night barn take the look's night inks ---- */
  SCENE.night=()=>P.sky('night')+P.stars()+P.moon(1300,330)+P.hills(660,true)+P.ground(720,true)+P.barnNight(330,730)
     +Array.from({length:14},(_,i)=>`<circle class="blink nohit" style="animation-delay:${(i*.37%2).toFixed(2)}s" cx="${(i*151)%1600}" cy="${760+(i*67)%180}" r="7" fill="${I.mustard}"/>`).join('');

  /* ---- the people, pets and loveys come from print-cast.js when it has them ---- */
  if(typeof PRINT_CAST!=='undefined'){
    if(PRINT_CAST.person) P.person=(x,y,m={})=>castWrap(x,y,1,'chime',esc(m.name||'Hello')+'!',PRINT_CAST.person(m));
    if(PRINT_CAST.pet) P.pet=(x,y,m={})=>castWrap(x,y,1,m.type==='cat'?'meow':'woof',SAYS[m.type]||SAYS.dog,PRINT_CAST.pet(m));
    if(PRINT_CAST.lovey) P.lovey=(x,y,m={})=>castWrap(x,y,1,'squish',esc(m.name||'Lovey')+'!',PRINT_CAST.lovey(m));
  }
  return COLORS;
}};

/* winter recolors the scene's own field and hills to snow: day fields cream, night fields blue-plum */
LOOKS.print.winter={'#e9a83b':'#fbf3df','#d38f28':'#d9d2c4','#5ea59b':'#dce6e2','#2b7a6f':'#b7cdc8','#463455':'#6b5a78','#2f1c3a':'#5a4c72','#1d4f56':'#7d6f93','#153f44':'#5f5278'};

/* the finds (ladybug, caterpillar, snail) are drawn by kit.js functions, not P; in the Print look they ink too */
{
  const I=INK, lb0=ladybug, cat0=caterpillar, sn0=snail;
  ladybug=()=>LOOK!=='print'?lb0():`<path d="M-30 20 l-14 12 M30 20 l14 12 M-34 0 l-16 0 M34 0 l16 0 M-28 -18 l-12 -10 M28 -18 l12 -10" stroke="${I.plum}" stroke-width="5" stroke-linecap="round"/>
    <path d="M-8 -50 q-8 -14 -16 -14 M8 -50 q8 -14 16 -14" fill="none" stroke="${I.plum}" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="-34" r="18" fill="${I.plum}"/>
    <circle cx="-7" cy="-38" r="4" fill="${I.paper}"/><circle cx="7" cy="-38" r="4" fill="${I.paper}"/>
    <g class="wingL"><path d="M4 -22 A38 40 0 0 0 4 44 Z" fill="${I.teal}" opacity=".5"/><path d="M0 -26 A38 40 0 0 0 0 40 Z" fill="${I.coral}"/><circle cx="-16" cy="-6" r="7" fill="${I.plum}"/><circle cx="-20" cy="18" r="6" fill="${I.plum}"/><circle cx="-6" cy="28" r="5" fill="${I.plum}"/></g>
    <g class="wingR"><path d="M4 -22 A38 40 0 0 1 4 44 Z" fill="${I.teal}" opacity=".5"/><path d="M0 -26 A38 40 0 0 1 0 40 Z" fill="${I.coral}"/><circle cx="16" cy="-6" r="7" fill="${I.plum}"/><circle cx="20" cy="18" r="6" fill="${I.plum}"/><circle cx="6" cy="28" r="5" fill="${I.plum}"/></g>`;
  caterpillar=()=>LOOK!=='print'?cat0():[-60,-32,-4,24].map((x,i)=>`<path d="M${x-6} 18 v10 M${x+6} 18 v10" stroke="${I.plum}" stroke-width="4" stroke-linecap="round"/><circle class="seg" style="animation-delay:${i*.08}s" cx="${x}" cy="0" r="20" fill="${i%2?I.teal:I.tealL}"/>`).join('')
    +`<g class="seg" style="animation-delay:.34s"><path d="M52 -18 q-4 -26 -14 -34 M60 -16 q10 -26 22 -30" fill="none" stroke="${I.plum}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="38" cy="-52" r="5" fill="${I.plum}"/><circle cx="82" cy="-46" r="5" fill="${I.plum}"/><circle cx="56" cy="-4" r="25" fill="${I.coral}"/>
      <circle cx="52" cy="-9" r="4" fill="${I.plum}"/><circle cx="68" cy="-9" r="4" fill="${I.plum}"/><path d="M50 6 q8 8 16 0" fill="none" stroke="${I.plum}" stroke-width="4" stroke-linecap="round"/></g>`;
  snail=()=>LOOK!=='print'?sn0():`<g class="sbody"><path d="M-10 24 q40 6 80 -2 q14 -4 12 -24 q-2 -14 -16 -14 q-10 0 -14 10 q-20 20 -62 22 z" fill="${I.tealL}"/>
      <path d="M62 -12 l-6 -30 M74 -10 l6 -30" stroke="${I.plum}" stroke-width="4" stroke-linecap="round"/><circle cx="56" cy="-45" r="5" fill="${I.plum}"/><circle cx="82" cy="-43" r="5" fill="${I.plum}"/>
      <path d="M66 6 q6 5 12 0" fill="none" stroke="${I.plum}" stroke-width="3"/></g>
    <circle cx="-8" cy="-4" r="40" fill="${I.coral}" opacity=".45"/><circle cx="-14" cy="-10" r="40" fill="${I.mustard}"/>
    <path d="M-14 -10 m0 -4 a6 6 0 1 1 -2 10 a12 12 0 1 1 14 -18 a20 20 0 1 1 -28 28 a28 28 0 1 1 40 -38" fill="none" stroke="${I.plum}" stroke-width="5"/>`;
}
