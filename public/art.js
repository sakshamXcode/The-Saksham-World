/* The comic cast and the radio, drawn in code (from the Outsider README design). */
window.COMIC=(()=>{const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,E={in2:t=>t*t,io:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,back:(t,s=1.7)=>1+(s+1)*Math.pow(t-1,3)+s*Math.pow(t-1,2)};
const K='#1b1714',W='#fbf5e6',RD='#d83a24';
/* A little newsroom cast. Every figure is drawn from the feet up at 0,0 and faces right (+x); d flips it. */
const L=(d,w=6,c=K)=>`<path d="${d}" fill=none stroke="${c}" stroke-width=${w} stroke-linecap=round stroke-linejoin=round />`;
const S=(d,f=W,w=4)=>`<path d="${d}" fill="${f}" stroke="${K}" stroke-width=${w} stroke-linejoin=round stroke-linecap=round />`;
const hand=(x,y,r=8)=>`<circle cx=${x} cy=${y} r=${r} fill="${W}" stroke="${K}" stroke-width=3.4 />`;
const shoe=(x,s=1)=>`<path d="M${x-8*s},0 q${-1*s},-13 ${10*s},-12 q${20*s},1 ${23*s},12z" fill="${K}" stroke="${K}" stroke-width=2 stroke-linejoin=round />`;
const eyes=(x,y,m,r=1)=>{const e=(ex)=>m==='shut'?L(`M${ex-6},${y+1} q6,6 12,0`,3.2):m==='flat'?`<ellipse cx=${ex} cy=${y} rx=6 ry=8 fill="#fff" stroke="${K}" stroke-width=2.6 /><circle cx=${ex+2.4*r} cy=${y+1.5} r=3 fill="${K}"/><path d="M${ex-8},${y-3} h16" stroke="${K}" stroke-width=3.4 stroke-linecap=round />`:`<ellipse cx=${ex} cy=${y} rx=6.4 ry=9 fill="#fff" stroke="${K}" stroke-width=2.6 /><circle cx=${ex+2.4*r} cy=${y+1} r=3.4 fill="${K}"/>`;return e(x-8)+e(x+8)};
const mouth=(x,y,m)=>m==='grin'?S(`M${x-13},${y-3} Q${x},${y+15} ${x+13},${y-3}Z`,K,3):m==='o'?`<ellipse cx=${x} cy=${y+3} rx=5.5 ry=7.5 fill="${K}"/>`:m==='flat'?L(`M${x-9},${y+2} H${x+9}`,3.6):m==='frown'?L(`M${x-10},${y+6} Q${x},${y-5} ${x+10},${y+6}`,3.6):m==='smirk'?L(`M${x-8},${y+3} Q${x+4},${y+7} ${x+11},${y-3}`,3.6):L(`M${x-10},${y} Q${x},${y+10} ${x+10},${y}`,3.6);
const legs=(h=34,sp=13)=>L(`M${-sp},${-h} V-8`,6)+L(`M${sp},${-h} V-8`,6)+shoe(-sp)+shoe(sp);
const torso=(h,w,f)=>S(`M${-w},${-34} C${-w-3},${-34-h*.5} ${-w+4},${-34-h} ${-w*.55},${-34-h} H${w*.55} C${w-4},${-34-h} ${w+3},${-34-h*.5} ${w},${-34} Q0,${-28} ${-w},${-34}Z`,f);
const headc=(y,r=27)=>`<circle cx=2 cy=${y} r=${r} fill="${W}" stroke="${K}" stroke-width=4 /><path d="M${2+r-3},${y+2} q12,-1 11,6 q-1,6 -11,4" fill="${W}" stroke="${K}" stroke-width=3.4 stroke-linejoin=round />`;
// the cast ------------------------------------------------------------------
const CAST={
 builder:(m={})=>legs()+torso(56,27,RD)+L('M-14,-88 V-62 M14,-88 V-62',4.5)+S('M-17,-64 h34 v26 h-34z',RD,3.4)+headc(-114)+eyes(8,-116,m.eye)+mouth(11,-101,m.mouth||'grin')+S('M-27,-124 C-28,-152 32,-152 31,-124Z','#f3c33c')+L('M-33,-123 H41',6)+L('M2,-145 V-128',4)+(m.arm||''),
 tester:(m={})=>legs()+torso(60,24,'#fff')+L('M0,-92 V-40',2.6)+L('M-12,-52 h8 M6,-52 h8',2.6)+headc(-118)+`<path d="M-20,-140 q-10,-18 2,-20 q4,-14 16,-6 q14,-8 18,6 q14,4 6,20" fill="${K}"/>`+`<circle cx=3 cy=-120 r=11 fill="#fff" stroke="${K}" stroke-width=4 /><circle cx=25 cy=-120 r=11 fill="#fff" stroke="${K}" stroke-width=4 /><path d="M-8,-122 L-24,-126" stroke="${K}" stroke-width=4 />`+`<circle cx=6 cy=-119 r=3.6 fill="${K}"/><circle cx=28 cy=-119 r=3.6 fill="${K}"/>`+mouth(14,-100,m.mouth||'flat')+(m.arm||''),
 reviewer:(m={})=>legs()+torso(58,29,K)+S('M-9,-91 L2,-66 L13,-91Z','#fff',2.5)+S('M2,-84 l5,7 -5,16 -5,-16z',RD,2)+headc(-117)+eyes(9,-119,m.eye||'flat')+`<path d="M-6,-104 q9,-8 17,-1 q9,-7 18,1 q-8,7 -18,3 q-9,4 -17,-3z" fill="${K}"/>`+mouth(12,-95,m.mouth||'flat')+`<path d="M-25,-133 C-24,-168 30,-168 29,-133Z" fill="${K}"/><path d="M-36,-133 H40" stroke="${K}" stroke-width=7 stroke-linecap=round /><path d="M-25,-139 H29" stroke="${RD}" stroke-width=5 />`+(m.arm||''),
 scout:(m={})=>legs(26)+`<g transform="translate(0,8)">`+torso(48,22,'#d9c79c')+S('M-10,-84 q12,14 24,0 l-4,12 -8,-2 -8,3z',RD,2.6)+headc(-106,24)+eyes(8,-107,m.eye)+mouth(11,-94,m.mouth)+S('M-24,-116 C-20,-146 28,-146 27,-116Z','#d9c79c')+L('M-38,-115 H44',6)+(m.arm||'')+`</g>`,
 planner:(m={})=>legs(40,11)+`<g transform="translate(0,-6)">`+torso(66,21,'#8a8172')+headc(-124,25)+eyes(9,-126,m.eye)+mouth(12,-110,m.mouth)+`<path d="M-24,-132 C-24,-158 6,-160 22,-148 C10,-146 -8,-146 -14,-128 C-16,-120 -20,-120 -24,-132Z" fill="${K}"/>`+L('M24,-140 L36,-152',5,RD)+(m.arm||'')+`</g>`};
const put=(n,x,y,s,d,m)=>`<g transform="translate(${x},${y}) scale(${s*d},${s})">${CAST[n](m)}</g>`;
// the contraption: it has a lever, a boiler and rather too much confidence
const machine=(x,y,s,fall)=>{const f=fall||0,g=(a,b,c,inner)=>`<g transform="translate(${a*f},${b*f*f}) rotate(${c*f})">${inner}</g>`;
 const pc=(x0,y0,x1,y1,rot,inner)=>`<g transform="translate(${lerp(x0,x1,f)},${lerp(y0,y1,f)-Math.sin(f*Math.PI)*30}) rotate(${rot*f})">${inner}</g>`;
 return `<g transform="translate(${x},${y}) scale(${s})"><g transform="rotate(${-5*f})">${S('M-44,0 V-62 Q-44,-70 -36,-70 H36 Q44,-70 44,-62 V0Z','#cfc3a6')+L('M-44,-20 H44',2.6)+`<circle cx=-18 cy=-44 r=14 fill="#fff" stroke="${K}" stroke-width=4 />`+L(`M-18,-44 L${f>.05?-26:-10},-52`,3.4,RD)+S('M8,-56 h24 v20 h-24z',K,2)}</g>
 ${f>.5?[[-30,-84,13],[-8,-96,18],[18,-86,14]].map(([a,b,r])=>`<circle cx=${a} cy=${b} r=${r*f} fill="#fff" stroke="${K}" stroke-width=3 />`).join(''):''}
 ${pc(-22,-88,-62,6,-74,S('M-10,17 V-17 H10 V17Z','#fbf5e6')+L('M-15,-17 H15',6))}${pc(22,-88,60,4,130,`<circle r=20 fill="${f>.05?'#fccb40':RD}" stroke="${K}" stroke-width=4 /><circle r=6 fill="${W}" stroke="${K}" stroke-width=3 />${[0,60,120,180,240,300].map(a=>`<path d="M0,-20 v-8" stroke="${K}" stroke-width=8 transform="rotate(${a})"/>`).join('')}`)}
 ${pc(56,-48,20,22,60,L('M-10,13 L11,-13',6)+`<circle cx=12 cy=-15 r=8 fill="${f>.05?W:RD}" stroke="${K}" stroke-width=3.4 />`)}</g>`};
// speech ---------------------------------------------------------------------
const say=(x,y,w,h,lines,tx,ty,fs=31,bang)=>{const r=Math.min(h/2,30);const bx=Math.max(x+22,Math.min(x+w-46,tx-8));const dn=ty>y+h/2;const yb=dn?y+h:y;
 const p=dn?`M${x+r},${y} H${x+w-r} Q${x+w},${y} ${x+w},${y+r} V${y+h-r} Q${x+w},${y+h} ${x+w-r},${y+h} H${bx+24} L${tx},${ty} L${bx},${y+h} H${x+r} Q${x},${y+h} ${x},${y+h-r} V${y+r} Q${x},${y} ${x+r},${y}Z`:'';
 return S(p,'#fff',3.6)+lines.map((l,i)=>`<text x=${x+w/2} y=${y+h/2+fs*.34+(i-(lines.length-1)/2)*fs*.96} text-anchor=middle font-family="${bang?'Boog':'HandSC'}" font-weight=400 font-size=${fs} fill="${bang?RD:K}" stroke="${bang?RD:K}" stroke-width=${bang?0:.9}>${l}</text>`).join('')};
const PX=[50,356,662],PW=288,PY=84,PH=328;
const floor=`<path d="M0,268 H${PW}" stroke="${K}" stroke-width=3 />`;
const hatch=(x,y,w,h,n=9)=>[...Array(n)].map((_,i)=>L(`M${x+i*w/n},${y+h} l${h*.55},${-h}`,2)).join('');
const arm=(d,x,y)=>L(d,6)+hand(x,y);
const mag=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})">${L('M8,10 L22,28',7)}<circle r=14 fill="rgba(255,255,255,.75)" stroke="${K}" stroke-width=4.5 /></g>`;
const clip=(x,y,r=0)=>`<g transform="translate(${x},${y}) rotate(${r})">${S('M-15,-20 h30 v40 h-30z','#fff',3.2)}${L('M-8,-8 h16 M-8,1 h16 M-8,10 h9',2.6)}<path d="M-7,-24 h14 v7 h-14z" fill="${RD}" stroke="${K}" stroke-width=2.4 /></g>`;
const P=[
 // 1. the claim
 t=>`<rect width=${PW} height=${PH} fill="#f6df9b"/>${floor}<rect y=269.5 width=${PW} height=60 fill="#e9c765"/>
  ${machine(208,268,1.12,0)}<g>${[0,1,2].map(i=>{const q=((t*.9+i/3)%1);return `<circle cx=${184-q*10} cy=${142-q*46} r=${5+q*10} fill="#fff" stroke="${K}" stroke-width=2.6 opacity=${1-q} />`}).join('')}</g>
  ${put('builder',76,286,1.12,1,{mouth:'grin',arm:arm('M24,-80 C44,-84 52,-92 58,-104',60,-108)+arm('M-24,-78 C-42,-66 -40,-50 -26,-48',-24,-47)})}
  ${say(16,14,206,78,['IT WORKS!'],92,118,52,1)}`,
 // 2. the recheck
 t=>`<rect width=${PW} height=${PH} fill="${W}"/>${floor}<rect y=269.5 width=${PW} height=60 fill="#ddd0b2"/>
  ${put('builder',52,284,1.0,1,{mouth:'o',eye:'',arm:arm('M22,-78 C32,-60 34,-54 32,-46',32,-42)})}
  ${put('reviewer',150,292,1.12,-1,{arm:arm('M-26,-78 C-44,-70 -46,-58 -38,-50',-34,-50)+clip(-32,-62,-8)+arm('M26,-80 C40,-74 46,-72 52,-78',54,-80)})}
  ${put('tester',240,284,1.0,-1,{arm:arm('M20,-80 C34,-76 38,-60 34,-46',34,-42)+mag(52,-64,1.05)})}
  ${say(12,12,264,82,['THAT IS A CLAIM.','WHO CHECKED IT?'],136,118,33)}`,
 // 3. the evidence
 t=>{const f=E.in2(clamp(t*2.4));return `<rect width=${PW} height=${PH} fill="${RD}"/><g opacity=.9>${[...Array(18)].map((_,i)=>{const a=i/18*Math.PI*2,b=a+.16;return `<path d="M104,206 L${104+Math.cos(a)*420},${206+Math.sin(a)*420} L${104+Math.cos(b)*420},${206+Math.sin(b)*420}Z" fill="#e8694f"/>`}).join('')}</g><rect y=268 width=${PW} height=61 fill="#b52c19"/>${floor}
  ${machine(98,270,1.0,f)}
  ${put('scout',206,300,.98,-1,{mouth:'o',arm:arm('M20,-70 C32,-74 34,-84 32,-92',31,-95)+arm('M-20,-70 C-32,-60 -32,-52 -26,-44',-25,-42)})}
  ${put('planner',260,296,1.0,-1,{eye:'flat',mouth:'smirk',arm:arm('M18,-84 C30,-70 34,-66 28,-52',27,-50)+arm('M-16,-84 C-26,-66 -10,-54 8,-56',12,-56)})}
  ${say(14,12,258,82,['BACK TO THE PLAN,','THEN. AGAIN.'],248,122,33)}
  <text x=112 y=180 text-anchor=middle font-family=Boog font-size=55 fill="#fccb40" stroke="${K}" stroke-width=9 paint-order=stroke stroke-linejoin=round transform="rotate(-9 112 166) translate(112 166) scale(${Math.max(0,E.back(clamp(t*3.2-.55),2.4)).toFixed(3)}) translate(-112 -166)" opacity=${t*3.2>.55?1:0}>SPROING!</text>`}
];

return {P,PW,PH,put,say,arm,hand,clip,mag,machine,floor,hatch,L,S,E,K,W,RD}})();
window.RADIO=(()=>{const K='#1b1714',W='#fdf6e4',RD='#d83a24',Y='#fccb40';const TAU=Math.PI*2;
return (t,voice)=>{t%=3;const p=t/3*TAU,talk=voice?1:.12+.1*Math.sin(p-1.2);let s=`<rect width=412 height=540 fill="${RD}"/>`;
 // sunburst floor to ceiling, still, so that only the radio is alive
 for(let i=0;i<24;i++){const a=i/24*TAU,b=a+TAU/48;s+=`<path d="M206,268 L${206+Math.cos(a)*520},${268+Math.sin(a)*520} L${206+Math.cos(b)*520},${268+Math.sin(b)*520}Z" fill="#e56048"/>`}
 // voice
 for(let i=0;i<3;i++){const q=((t/3*2+i/3)%1),r=150+q*92,o=voice?Math.sin(q*Math.PI):0;for(const d of [1,-1])s+=`<path d="M${206+d*r*Math.cos(.62)},${250-r*Math.sin(.62)} A${r},${r} 0 0 ${d>0?1:0} ${206+d*r*Math.cos(.62)},${250+r*Math.sin(.62)}" fill=none stroke="${W}" stroke-width=${8*o+1} stroke-linecap=round opacity=${o.toFixed(3)} />`}
 s+=`<ellipse cx=206 cy=498 rx=176 ry=14 fill="#a32715"/>`;
 // cabinet
 s+=`<g transform="translate(0,${(-1.6*Math.abs(Math.sin(p*2))).toFixed(2)})"><path d="M66,470 V206 A140,150 0 0 1 346,206 V470Z" fill="${K}"/><path d="M79,470 V208 A127,137 0 0 1 333,208 V470" fill=none stroke="${W}" stroke-width=3 /><rect x=48 y=462 width=316 height=32 rx=5 fill="${K}"/><path d="M58,470 H354" stroke="${W}" stroke-width=2.5 />`;
 for(let i=0;i<7;i++)s+=`<path d="M86,${330+i*18} V${340+i*18} M326,${330+i*18} V${340+i*18}" stroke="${W}" stroke-width=3 />`;
 s+=`<path d="M188,60 h36 l-6,-12 h-24z" fill="${Y}" stroke="${K}" stroke-width=4 />`;
 // eyes: two dials
 const bl=(t>1.02&&t<1.2)||(t>2.3&&t<2.46)?1:0,gx=7*Math.sin(p)+4,gy=2*Math.cos(p*2);
 for(const x of [148,264]){s+=`<circle cx=${x} cy=170 r=47 fill="${W}"/><circle cx=${x} cy=170 r=40 fill="${Y}" stroke="${K}" stroke-width=4 />`;for(let i=0;i<12;i++)s+=`<path d="M${x},135 v6" stroke="${K}" stroke-width=2.6 transform="rotate(${i*30} ${x} 170)"/>`;
  s+=bl?`<path d="M${x-22},172 q22,13 44,0" fill=none stroke="${K}" stroke-width=7 stroke-linecap=round />`:`<circle cx=${x+gx} cy=${171+gy} r=17 fill="${K}"/><circle cx=${x+gx+6} cy=${164+gy} r=5 fill="${W}"/>`}
 // mouth: the loudspeaker
 s+=`<rect x=108 y=234 width=196 height=112 rx=50 fill="${W}"/><clipPath id=mc><rect x=115 y=241 width=182 height=98 rx=44 /></clipPath><g clip-path="url(#mc)"><rect x=108 y=234 width=196 height=112 fill="${K}"/>`;
 for(let i=0;i<9;i++){const e=1-Math.pow(Math.abs(i-4)/5.2,2),v=e*(.30+.70*Math.abs(Math.sin(p*3+i*1.7)*Math.sin(p*2+i*.6)))*(.35+.65*talk),h=10+v*78;s+=`<rect x=${126+i*18.4} y=${290-h/2} width=11 height=${h} rx=5.5 fill="${i%2?Y:W}"/>`}
 s+=`</g>`;
 // bow tie and knobs
 const kn=(x,a)=>`<circle cx=${x} cy=418 r=21 fill="${W}"/><circle cx=${x} cy=418 r=15 fill="${K}"/><path d="M${x},418 v-13" stroke="${W}" stroke-width=4 stroke-linecap=round transform="rotate(${a} ${x} 418)"/>`;
 s+=`<path d="M206,392 L156,366 Q148,392 156,420Z M206,392 L256,366 Q264,392 256,420Z" fill="${RD}" stroke="${W}" stroke-width=4 stroke-linejoin=round /><rect x=194 y=379 width=24 height=26 rx=7 fill="${RD}" stroke="${W}" stroke-width=4 />`+kn(118,40*Math.sin(p))+kn(294,-60+30*Math.cos(p));
 s+=`<rect x=150 y=432 width=112 height=18 rx=4 fill="${Y}" stroke="${W}" stroke-width=3 /><path d="M${206+44*Math.sin(p)},430 v22" stroke="${RD}" stroke-width=5 /></g>`;
 return s};
})();
