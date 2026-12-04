/* art.js - all visuals are plain SVG shapes (circles, rectangles, lines).
   10 reusable backgrounds (BG-01..BG-10) + 1 protagonist (5 outfits) + simple NPCs.
   Levels with the same situation reuse the same background (see "bg" in data.js). */
(function () {
  const W = 800, H = 360;
  const r = (x, y, w, h, f, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${x2}/>`;
  const c = (x, y, rad, f, x2 = '') => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}" ${x2}/>`;
  const ln = (x1, y1, x2, y2, s, w = 3) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w}"/>`;
  const tri = (a, b, cc, f) => `<polygon points="${a} ${b} ${cc}" fill="${f}"/>`;
  const txt = (x, y, s, f = '#fff', size = 14) => `<text x="${x}" y="${y}" font-size="${size}" fill="${f}" font-family="sans-serif" font-weight="bold">${s}</text>`;

  // ---------- BACKGROUNDS ----------
  const BG = {
    // BG-01 Corner shop
    1: () => r(0,0,W,H,'#fde8c8') + r(0,270,W,90,'#c99a6b') +
      [0,1,2].map(i => r(30,60+i*60,300,8,'#8a5a2b') + [0,1,2,3,4,5].map(j => c(55+j*45,48+i*60,12,['#e4572e','#f3a712','#76b041'][(i+j)%3])).join('')).join('') +
      r(380,90,380,150,'#bfe3f2') + r(380,90,380,10,'#8a5a2b') + ln(570,100,570,240,'#8a5a2b',4) +
      r(0,235,800,50,'#a8743f') + r(60,225,200,15,'#e8f4f8') + txt(70,140,'SHOP','#8a5a2b',18),
    // BG-02 Local cafe
    2: () => r(0,0,W,H,'#6b4a3a') + r(0,280,W,80,'#b98b64') +
      [150,400,650].map(x => ln(x,0,x,60,'#222',2) + c(x,70,18,'#ffd36b')).join('') +
      r(40,120,220,110,'#3b2a21') + r(60,140,60,60,'#c0c0c0') + c(90,125,10,'#ddd') + r(140,140,100,60,'#2d4a3e') + txt(150,175,'MENU','#fff',16) +
      r(300,240,120,12,'#d9a066') + ln(330,252,330,300,'#d9a066',6) + ln(390,252,390,300,'#d9a066',6) +
      r(520,240,120,12,'#d9a066') + ln(550,252,550,300,'#d9a066',6) + ln(610,252,610,300,'#d9a066',6),
    // BG-03 Back office & audit room
    3: () => r(0,0,W,H,'#e6e9ee') + r(0,285,W,75,'#9aa3ad') +
      r(30,60,110,200,'#7b8794') + [0,1,2].map(i => r(38,70+i*62,94,54,'#a0aab4')).join('') +
      r(190,50,200,120,'#fff','stroke="#7b8794" stroke-width="4"') + ln(210,150,260,100,'#e4572e',3) + ln(260,100,310,130,'#e4572e',3) + ln(310,130,370,80,'#e4572e',3) +
      r(440,60,320,180,'#cfe7f5','opacity="0.7" stroke="#7b8794" stroke-width="4"') +
      r(470,190,90,50,'#444') + r(570,190,90,50,'#444') + r(480,200,70,30,'#6ec6ff') + r(580,200,70,30,'#6ec6ff') + r(440,240,320,14,'#8a5a2b'),
    // BG-04 Bank & investment desk
    4: () => r(0,0,W,H,'#1f3a5f') + r(0,290,W,70,'#2b2b2b') +
      r(40,40,360,70,'#0d1b2a') + txt(60,85,'▲ +1.8%  ▼ -0.6%  ▲ +0.9%','#5be37d',20) +
      r(120,215,560,18,'#8a5a2b') + r(140,233,14,57,'#6b4423') + r(646,233,14,57,'#6b4423') +
      r(520,110,40,90,'#c9d6e3') + r(570,90,40,110,'#c9d6e3') + r(620,130,40,70,'#c9d6e3'),
    // BG-05 Wholesale mandi & high street
    5: () => r(0,0,W,200,'#9fd3f0') + r(0,200,W,160,'#8e8e8e') +
      [60,300,540].map((x,i) => r(x,120,180,90,'#d9b382') + tri(`${x-10},120`,`${x+90},70`,`${x+190},120`,['#e4572e','#3a86ff','#76b041'][i]) + r(x+20,150,140,40,'#fff') + txt(x+35,178,'₹'+(40+i*15)+'/kg','#222',15)).join('') +
      [100,240,420,620,720].map((x,i) => { const col = ['#f4a261','#2a9d8f','#e76f51','#264653','#e9c46a'][i]; return c(x,270+(i%2)*10,12,col) + r(x-10,282+(i%2)*10,20,30,col); }).join(''),
    // BG-06 Brand studio & photo lab
    6: () => r(0,0,W,H,'#e8dff5') + r(0,285,W,75,'#b8a9d4') +
      r(40,50,300,160,'#d9b382','stroke="#8a5a2b" stroke-width="5"') + [0,1,2,3,4,5].map(i => r(60+(i%3)*90,70+Math.floor(i/3)*70,70,50,['#ffd6e0','#c9f0ff','#fff3b0'][i%3])).join('') +
      c(520,120,40,'#fff','stroke="#999" stroke-width="6"') + ln(520,160,520,285,'#555',5) +
      r(580,60,180,110,'#1d1d2b') + [0,1,2,3].map(i => r(600+i*38,140-i*20-10,24,i*20+20,'#5be37d')).join(''),
    // BG-07 Commercial kitchen & plant
    7: () => r(0,0,W,H,'#cfd4d9') + r(0,275,W,85,'#8a929a') +
      r(30,70,150,150,'#6c757d') + r(50,100,110,80,'#212529') + c(105,140,18,'#e4572e') +
      r(230,215,520,28,'#444') + [0,1,2,3,4,5,6,7].map(i => c(250+i*65,229,9,'#999')).join('') + [0,1,2].map(i => r(300+i*150,190,36,25,'#f3a712')).join('') +
      r(0,300,W,8,'#ffd60a') + r(520,70,230,60,'#212529') + txt(540,110,'OUTPUT 350','#5be37d',22),
    // BG-08 Logistics hub & cold store
    8: () => r(0,0,W,H,'#d8dee4') + r(0,285,W,75,'#a3a9b0') +
      [30,230,430].map(x => ln(x,50,x,285,'#e4572e',6) + ln(x+160,50,x+160,285,'#e4572e',6) + [0,1,2].map(i => r(x,90+i*70,160,8,'#e4572e') + r(x+14,60+i*70,44,30,'#c9a066') + r(x+70,60+i*70,44,30,'#c9a066')).join('')).join('') +
      r(640,80,130,205,'#9ad0ec','stroke="#555" stroke-width="5"') + txt(655,190,'COLD','#fff',24),
    // BG-09 Open-plan HQ & HR suite
    9: () => r(0,0,W,H,'#e3f0fb') + r(0,285,W,75,'#aab7c4') +
      r(30,40,260,150,'#fff','stroke="#7b8794" stroke-width="4"') + ['To Do','Doing','Done'].map((t,i) => txt(45+i*85,65,t,'#444',14) + r(45+i*85,80+(i%2)*20,50,30,['#ffd166','#06d6a0','#ef476f'][i])).join('') +
      [330,480,630].map(x => r(x,200,130,14,'#8a5a2b') + r(x+25,150,70,50,'#333') + r(x+30,155,60,38,'#6ec6ff') + ln(x+15,214,x+15,285,'#6b4423',6) + ln(x+115,214,x+115,285,'#6b4423',6)).join('') +
      r(560,40,200,80,'#cfe7f5','opacity="0.7" stroke="#7b8794" stroke-width="4"'),
    // BG-10 Corporate boardroom (dusk optional)
    10: (mood) => r(0,0,W,H, mood === 'dusk' ? '#2b1b3d' : '#2a3b55') +
      (mood === 'dusk' ? r(0,0,W,120,'#e07a3f','opacity="0.55"') + c(120,110,34,'#ffd166','opacity="0.9"') : '') +
      [0,1,2,3,4,5,6,7,8].map(i => r(20+i*86,150-(i*37%70),60,210,'#18243a') + r(30+i*86,170-(i*37%70),10,10,'#ffd166') + r(52+i*86,200-(i*37%70),10,10,'#ffd166')).join('') +
      r(0,290,W,70,'#4b3425') + r(90,240,620,22,'#a8743f') + r(120,262,16,28,'#6b4423') + r(664,262,16,28,'#6b4423') +
      r(250,40,300,110,'#0d1b2a','stroke="#aaa" stroke-width="4"') + [0,1,2,3,4].map(i => r(270+i*54,110-(i*23%60),36,(i*23%60)+20,['#ef476f','#ffd166','#06d6a0','#118ab2','#ef476f'][i])).join('')
  };

  // ---------- CHARACTER ----------
  const STAGES = [
    { max: 10, name: 'Neighbourhood Shopkeeper', body: '#e07a3f', extra: '' },
    { max: 30, name: 'Expanding Owner & Analyst', body: '#4a7fb5', extra: 'glasses' },
    { max: 60, name: 'Brand Founder & Director', body: '#2f4858', extra: 'blazer' },
    { max: 90, name: 'Operations & Startup Leader', body: '#3d5a80', extra: 'vest' },
    { max: 100, name: 'Interim Turnaround CEO', body: '#1f2a44', extra: 'suit' }
  ];
  const stageFor = n => STAGES.find(s => n <= s.max);

  function mouth(x, y, e) {
    const s = '#5b2a1a';
    if (e === 'confident') return `<path d="M${x-7} ${y} Q${x} ${y+9} ${x+7} ${y}" stroke="${s}" stroke-width="2.5" fill="none"/>`;
    if (e === 'concerned') return `<path d="M${x-6} ${y+5} Q${x} ${y-2} ${x+6} ${y+5}" stroke="${s}" stroke-width="2.5" fill="none"/>`;
    if (e === 'thinking') return `<line x1="${x-5}" y1="${y+2}" x2="${x+7}" y2="${y}" stroke="${s}" stroke-width="2.5"/>`;
    if (e === 'empathetic') return `<path d="M${x-5} ${y+1} Q${x} ${y+5} ${x+5} ${y+1}" stroke="${s}" stroke-width="2.5" fill="none"/>`;
    return `<line x1="${x-5}" y1="${y+2}" x2="${x+5}" y2="${y+2}" stroke="${s}" stroke-width="2.5"/>`;
  }

  // x = centre, y = feet line. Circle head, square body, rectangle legs/arms.
  function person(x, y, o) {
    const skin = o.skin || '#f1c27d', body = o.body, e = o.expr || 'neutral', sc = o.scale || 1;
    let g = `<g transform="translate(${x},${y}) scale(${sc})">`;
    g += r(-14,-40,12,40,'#2b2d42') + r(2,-40,12,40,'#2b2d42');
    g += r(-20,-95,40,58,body,'rx="4"');
    g += r(-32,-92,12,40,body,'rx="4"') + r(20,-92,12,40,body,'rx="4"');
    if (o.extra === 'vest') g += r(-20,-95,40,58,'#ffd60a','opacity="0.9" rx="4"') + r(-20,-70,40,6,'#ddd');
    if (o.extra === 'blazer') g += r(-6,-95,12,40,'#f4f4f4');
    if (o.extra === 'suit') g += tri('-6,-95','6,-95','0,-70','#f4f4f4');
    g += c(0,-112,18,skin);
    g += `<path d="M-18 -114 Q0 -138 18 -114 Z" fill="${o.hair || '#2b2118'}"/>`;
    g += c(-6,-112,2.5,'#222') + c(6,-112,2.5,'#222') + mouth(0,-102,e);
    if (o.extra === 'glasses') g += `<circle cx="-6" cy="-112" r="6" fill="none" stroke="#222" stroke-width="1.5"/><circle cx="6" cy="-112" r="6" fill="none" stroke="#222" stroke-width="1.5"/>`;
    return g + '</g>';
  }

  const NPC_COL = [['#e76f51', '#2a9d8f'], ['#9b5de5', '#f15bb5'], ['#00bbf9', '#fee440']];

  function scene(level, expr) {
    const mood = level.n === 100 ? 'dusk' : (level.n === 40 ? 'overcast' : '');
    const st = stageFor(level.n);
    let svg = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Scene: ${level.scene}">`;
    svg += BG[level.bg](mood);
    if (mood === 'overcast') svg += r(0,0,W,H,'#38465a','opacity="0.35"') + [80,200,340,480,620,740].map(x => ln(x,0,x-20,H,'#cfe8ff',1)).join('');
    const pal = NPC_COL[level.n % 3];
    svg += person(580, 335, { body: pal[0], skin: '#d9a066', hair: '#111', scale: 0.95 });
    if (level.boss) svg += person(690, 335, { body: pal[1], hair: '#555', scale: 0.95 });
    svg += person(220, 335, { body: st.body, extra: st.extra, expr: expr || 'neutral', scale: 1.15 });
    svg += r(0, H - 30, W, 30, '#000', 'opacity="0.55"') + txt(14, H - 10, `LVL ${String(level.n).padStart(2, '0')} · ${level.scene.replace(/&/g, '&amp;')}`, '#fff', 15);
    return svg + '</svg>';
  }

  window.Art = { scene, stageFor, STAGES };
})();
