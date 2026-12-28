// Original vector props. Each object has a local origin at its centre.
// The parasol's origin is the centre of its canopy, with the pole extending below.
var drawProp = (() => {
  const { PI, sin, cos, abs } = Math;
  const navy = '#24324c', wine = '#762236', plum = '#551d34';
  const gold = '#ffd36e', amber = '#b56529', ivory = '#fff6dc';
  const cache = new Map();
  function shape(d) {
    if (typeof d !== 'string') return d;
    if (!cache.has(d)) cache.set(d, new Path2D(d));
    return cache.get(d);
  }
  function p(c, d, fill, line, w = 2.4) {
    d = shape(d);
    if (fill) { c.fillStyle = fill; c.fill(d); }
    if (line) { c.strokeStyle = line; c.lineWidth = w; c.stroke(d); }
    return d;
  }
  function stroke(c, d, col, w = 2) { p(c, d, null, col, w); }
  function oval(c, x, y, rx, ry, fill, line, w, angle = 0) {
    const d = new Path2D();
    d.ellipse(x, y, rx, ry, angle, 0, PI * 2);
    return p(c, d, fill, line, w);
  }
  function bar(c, x, y, w, h, r, fill, line, width) {
    const d = new Path2D();
    d.roundRect(x, y, w, h, r);
    return p(c, d, fill, line, width);
  }
  function colors(g, a) {
    a.forEach((v, i) => g.addColorStop(i / (a.length - 1), v));
    return g;
  }
  function vertical(c, top, bottom, ...stops) {
    return colors(c.createLinearGradient(0, top, 0, bottom), stops);
  }
  function place(c, x, y, scale = 1, angle = 0) {
    c.save(); c.translate(x, y); c.rotate(angle); c.scale(scale, scale);
  }
  function blossom(c, x, y, r, angle, color = ivory, heart = '#ef603b') {
    place(c, x, y, r / 10, angle);
    for (let i = 0; i < 5; i++) {
      p(c, 'M0 0 C-4 -1 -6 -7 -1.5 -10 L0 -8.6 L1.5 -10 C6 -7 4 -1 0 0Z', color);
      stroke(c, 'M0 0 L0 -4', heart, 0.75);
      c.rotate(PI * 0.4);
    }
    oval(c, 0, 0, 2.3, 2.3, heart);
    oval(c, 0, 0, 1, 1, gold);
    c.restore();
  }
  function tassel(c, x, y, size, t) {
    place(c, x, y, size, 0.11 * sin(t * 3.1) - 0.08);
    stroke(c, 'M0 0 L0 16', plum, 3.6);
    stroke(c, 'M0 0 L0 16', gold, 1.8);
    p(c, 'M-2 16 Q-3 27 -8 36 Q-1 40 7 37 Q4 27 3 16Z', '#efa535', '#853128', 1.6);
    stroke(c, 'M-2 21 L-4 35 M0 20 L0 37', '#fff184', 1.55);
    oval(c, 0, 15, 5.2, 5.4, gold, plum, 1.5);
    oval(c, -1.2, 13.5, 2, 1.6, ivory);
    bar(c, -4.4, 18, 8.8, 3.5, 1.6, '#af2441', plum, 1.2);
    c.restore();
  }

  function onigiri(c) {
    const rice = 'M-42 12 Q-35 -7 -14 -31 C-5 -42 6 -42 15 -31 Q37 -5 43 15 C47 29 38 37 25 38 Q0 40 -27 38 C-41 37 -48 27 -42 12Z';
    const rim = '#825043';
    p(c, rice, vertical(c, -32, 35, '#fffefa', '#fff7de', '#f4d0a6'), rim, 3);
    p(c, 'M-42 16 Q-39 33 -20 31 Q42 32 41 11 Q50 36 24 37 Q-8 39 -30 36 Q-45 33 -42 16', '#dda575');
    p(c, 'M-34 2 Q-19 -28 -6 -34 Q-2 -36 2 -35 Q-18 -26 -34 2', '#fff');
    for (const [x, y, a] of [[-18,-11,.5],[-5,-22,-.4],[5,-14,.6],[15,-21,-.6],[-8,-5,1.3],[16,-6,.3],[0,-30,.2]]) {
      oval(c, x, y, 1.62, 3.45, '#3c2b31', null, 0, a);
    }
    for (const [x, y, a] of [[-26,1,-.65],[-29,11,.38],[-34,21,.9],[28,6,.45],[24,18,-.3],[34,14,-.6],[-12,-17,.4],[9,-25,.8]]) {
      oval(c, x, y, 1.45, 3, '#eabf85', null, 0, a);
    }
    p(c, 'M-18 37 L-19 6 Q-19 3 -16 3 L14 3 Q18 3 18 7 L18 37 Q0 41 -18 37Z',
      vertical(c, 3, 38, '#31494c', '#192c39'), '#192536', 2.4);
    p(c, 'M-15 6 L3 6 L-16 21Z M9 6 L14 6 L-15 30 L-15 25Z', '#426161');
    stroke(c, 'M-15 6 L3 6 M10 7 L14 7', '#698a79', 1.5);
  }

  function fish(c, t) {
    const fin = vertical(c, -36, 32, '#ffb339', '#f45220', '#db262b');
    place(c, -28, 1, 1, sin(t * 8) * 0.24);
    c.scale(0.94 + 0.06 * cos(t * 8), 1);
    p(c, 'M3 -6 Q-12 -22 -31 -23 Q-36 -16 -25 0 Q-36 15 -30 23 Q-11 20 3 6Z', fin, wine, 2.7);
    stroke(c, 'M-27 -17 Q-17 -12 -10 -3 M-28 17 Q-18 13 -10 3', '#ffbc4c', 2.5);
    stroke(c, 'M-22 -8 L-13 -2 M-22 8 L-13 2', '#c63125', 1.6);
    c.restore();
    p(c, 'M-21 -12 Q-20 -21 -7 -29 L-6 -23 L5 -35 L7 -29 L22 -39 L21 -31 L33 -32 L30 -19Z', fin, wine, 2.3);
    stroke(c, 'M-10 -17 L-7 -22 M3 -19 L5 -27 M15 -22 L19 -32', '#d03a23', 1.7);
    p(c, 'M-20 12 Q-19 30 -6 33 L2 27 Q14 39 22 38 L26 25Z', '#f45721', wine, 2.4);
    const body = 'M-31 -5 C-9 -16 -3 -29 20 -29 Q44 -28 54 -6 Q57 0 51 9 Q37 31 12 30 Q-2 30 -15 17 L-31 6Z';
    p(c, body, vertical(c, -25, 30, '#f83b2d', '#ff9427', '#ffdf64'), wine, 2.8);
    c.save(); c.clip(shape(body));
    p(c, 'M-30 3 Q3 27 50 10 L58 30 L-22 37Z', '#fff0b0');
    p(c, 'M-23 -7 Q14 -38 37 -22 C4 -23 2 -4 -23 -7', '#ff8754');
    for (let row = -1; row < 2; row++) {
      for (let col = 0; col < 3; col++) {
        place(c, -11 + col * 11 - (row === 0 ? 6 : 0), row * 9, 0.95);
        stroke(c, 'M0 -4 Q8 0 0 4', row < 0 ? '#ffac50' : '#ffe07c', 1.9);
        c.restore();
      }
    }
    stroke(c, 'M17 -14 Q11 -1 22 8', '#bc3428', 2.2);
    stroke(c, 'M22 -13 Q17 -3 25 4', '#ffb444', 2.2);
    oval(c, 5, -19, 7, 2.5, '#ffc073', null, 0, -0.3);
    oval(c, -6, -14, 2.2, 1.8, '#ffd88d');
    c.restore();
    place(c, 16, 5, 1, 0.15 * sin(7 * t));
    p(c, 'M3 -2 Q-4 -6 -19 3 Q-19 15 -6 14 Q0 11 3 3', '#ff6121', '#b93326', 2.2);
    stroke(c, 'M-14 6 Q-9 3 -4 3 M-11 10 L-3 6', '#ffba3f', 2);
    c.restore();
    oval(c, 34, -6, 11.6, 12.6, '#fffbe3', plum, 2.1);
    oval(c, 37, -5, 7.4, 8.9, '#32263a');
    oval(c, 34.8, -8.8, 2.7, 3.1, '#fff');
    oval(c, 40.2, -2.2, 1.25, 1.25, '#a2e8e2');
    oval(c, 33, 11, 6, 2.9, '#f95434', null, 0, -0.22);
    stroke(c, 'M21 -18 Q25 -24 32 -23', '#82242d', 2.5);
    place(c, 53, 3, 1, -.25);
    oval(c, 0, 0, 5.6, 4.9 + sin(t * 9), '#ff6a41', wine, 2);
    oval(c, 1, 0, 2.6, 2.25 + sin(t * 9), wine);
    c.restore();
  }

  function boot(c, t) {
    const trim = '#18243f';
    p(c, 'M-34 31 Q-39 17 -33 6 L-36 -31 Q-29 -43 4 -36 L9 -4 Q11 1 32 6 Q43 11 38 29 Q36 35 -34 31Z',
      vertical(c, -35, 29, '#47658f', '#304872', '#253756'), trim, 3);
    p(c, 'M-34 -26 L-12 -27 L-10 -1 Q-9 7 3 10 L-31 18 Q-28 2 -34 -26', '#45638e');
    p(c, 'M-26 -21 L-19 -22 L-19 -1 L-25 8Z', '#7292b4');
    stroke(c, 'M-29 -24 L-28 -5 L-32 15 M-7 -22 L-4 -3 Q-2 7 10 11', trim, 1.9);
    p(c, 'M-36 29 Q-38 12 -23 11 L-12 22 L-15 33Z', '#57738d', trim, 2);
    p(c, 'M9 29 C4 13 14 2 22 4 Q43 7 39 27Z', '#476384', trim);
    stroke(c, 'M18 10 Q28 6 35 15', '#86a8b7', 3.1);
    stroke(c, 'M23 20 L28 15 M30 19 L32 17 M-31 21 L-26 24', '#b3babc', 1.75);
    p(c, 'M-37 28 Q-16 25 -4 29 Q23 32 39 24 L39 35 Q34 41 24 41 L22 38 L16 39 L15 43 L7 43 L6 40 L0 39 L-3 42 L-11 40 L-12 35 L-19 35 L-20 42 L-36 41Z',
      '#633c35', '#301f2c', 2.7);
    stroke(c, 'M-34 31 Q-16 29 -6 32 Q24 36 37 29', '#c88345', 3);
    p(c, 'M-38 -36 L6 -36 L8 -26 Q-8 -21 -37 -24Z', '#9c6036', trim, 2.6);
    stroke(c, 'M-34 -32 L4 -32', '#f2b563', 2.5);
    oval(c, -16, -36, 22.4, 6, '#302338', trim, 2.3);
    for (let i = 0; i < 3; i++) {
      place(c, i * 2.5, -19 + i * 9);
      oval(c, -7, 0, 3.1, 3.2, gold, trim, 1.6);
      oval(c, 5, 0, 2.9, 3.1, gold, trim, 1.6);
      if (i < 2) {
        stroke(c, 'M-7 0 L7 9 M5 0 L-4.5 9', '#251e32', 5);
        stroke(c, 'M-7 0 L7 9 M5 0 L-4.5 9', '#ffe6ad', 2.6);
      }
      c.restore();
    }
    place(c, -20, -35, 1, 0.09 * sin(t * 3.1));
    p(c, 'M4 -2 Q-2 -15 -10 -7 C-20 0 -7 8 -19 16 Q-26 23 -16 31 C-23 21 -3 18 -8 8 Q-9 -6 4 -2Z',
      '#76ad42', '#254a36', 2.15);
    p(c, 'M-6 -4 C8 -16 16 -1 9 10 Q5 17 10 23 Q-2 21 3 7 Q6 0 -6 -4Z',
      '#689438', '#224c38', 1.95);
    stroke(c, 'M-12 0 Q-9 -7 -4 -6 M7 1 Q10 6 6 11', '#bde154', 1.9);
    c.restore();
  }

  function boat(c) {
    const ink = '#314b69', blue = '#627fa0';
    p(c, 'M-73 -9 L-1 -17 L73 -8 L32 31 L-44 27Z', '#7c9db1', ink, 2.7);
    p(c, 'M-49 14 L-6 -38 L49 15Z', '#fffdf0', ink, 2.7);
    p(c, 'M-6 -36 L6 14 L44 13Z', '#c9e6ef');
    stroke(c, 'M-5 -35 L5 12', '#92b7cc', 2);
    place(c, -11, -23, 1, -0.88);
    bar(c, -14, -2, 21, 4, 0, '#5883ac');
    stroke(c, 'M-15 5 L3 5 M-11 9 L-2 9', '#739abd', 1.6);
    c.restore();
    p(c, 'M-72 -7 L59 15 L43 35 L-44 35Z', '#b0d7e8', '#142849', 5.7);
    p(c, 'M-73 -9 L13 9 L-44 36Z', vertical(c, -9, 36, '#fffef3', '#d8edf8'), ink, 2.7);
    p(c, 'M74 -9 L-17 10 L44 36Z', vertical(c, -9, 36, '#fffef3', '#c1e3f2'), ink, 2.7);
    place(c, -42, 4, 1, 0.21);
    bar(c, -18, -2, 28, 4, 0, blue);
    stroke(c, 'M-12 6 L20 6 M-8 10 L17 10 M-5 14 L2 14', '#7fa7c5', 1.7);
    c.restore();
    place(c, 39, 8, 1, -0.22);
    bar(c, -8, -6, 15, 12, 0, blue);
    p(c, 'M-8 5 L-3 -2 L0 1 L2 -2 L7 5Z', '#bcdbe6');
    stroke(c, 'M11 -5 L24 -5 M11 -1 L21 -1 M11 3 L17 3 M-30 -5 L-12 -5 M-24 -1 L-12 -1 M-16 3 L-12 3 M-8 10 L13 10 M-4 14 L9 14', '#7b9fbb', 1.8);
    c.restore();
    stroke(c, 'M-55 12 L-42 29 M52 16 L44 28', '#92bace', 1.9);
  }

  function fan(c) {
    place(c, 0, 40);
    for (let i = -5; i <= 5; i++) {
      place(c, 0, 0, 1, i * .166);
      stroke(c, 'M0 0 L0 -47', '#38233e', i % 5 === 0 ? 8.5 : 4.5);
      stroke(c, 'M0 0 L0 -47', '#f3a448', i % 5 === 0 ? 3.5 : 1.8);
      c.restore();
    }
    const paper = new Path2D();
    paper.arc(0, 0, 83, -PI / 2 - .83, -PI / 2 + .83);
    paper.arc(0, 0, 29, -PI / 2 + .83, -PI / 2 - .83, true);
    paper.closePath();
    p(c, paper, vertical(c, -81, -20, '#fffde2', '#4adad5', '#217486'), '#472447', 3.8);
    for (let i = -5; i < 5; i++) {
      place(c, 0, 0, 1, i * .166);
      p(c, 'M0 -82 L6.8 -82 L2.4 -29 L0 -29Z', '#ffbc602f');
      p(c, 'M6.8 -82 L13.6 -81 L4.8 -28 L2.4 -29Z', '#430f4225');
      c.restore();
    }
    stroke(c, 'M-50 -43 C-24 -45 -15 -73 8 -67 Q26 -62 43 -46 M-26 -51 Q-25 -65 -18 -70 M12 -66 Q26 -58 36 -63', '#ffd176', 1.9);
    for (const [x,y,r] of [[-39,-53,7],[-24,-60,10],[-15,-47,5],[-5,-64,6],[9,-57,10],[25,-62,6],[36,-52,8],[27,-40,4]]) {
      blossom(c, x, y, r, x, x % 2 === 0 ? '#ffeeae' : ivory);
    }
    for (const r of [33, 37, 76, 80]) {
      const arc = new Path2D();
      arc.arc(0, 0, r, -PI/2-.83, -PI/2+.83);
      stroke(c, arc, r<70?gold:'#fff5cc', r<70?2.3:4.2);
    }
    for (const side of [-1, 1]) {
      place(c, 0, 0, 1, side * .83);
      stroke(c, 'M0 0 L0 -84', plum, 5);
      stroke(c, 'M0 0 L0 -84', '#e89939', 2.4);
      c.restore();
    }
    oval(c, 0, 0, 5, 5, gold, plum, 2.3);
    oval(c, 0, 0, 1.8, 1.8, amber);
    c.restore();
  }

  function parasol(c, t) {
    const rim = '#692639';
    bar(c, -5, -12, 10, 196, 4, '#af642f', '#582833', 2.8);
    stroke(c, 'M-2 82 L-2 155', '#eca952', 2.4);
    bar(c, -7, 147, 14, 37, 4, '#36273a', '#441d2a', 2);
    for (const y of [146,152,176]) bar(c, -7, y, 14, 5, 2, gold, amber, 1.4);
    tassel(c, 142, 46, 1.27, t);
    const crown = 'M0 -82 Q-91 -58 -169 33 Q-84 85 0 85 Q84 85 169 33 Q91 -58 0 -82Z';
    p(c, crown, vertical(c, -81, 80, '#ff7042', '#f6362a', '#c0102e', '#800f34'), rim, 3.8);
    c.save(); c.clip(shape(crown));
    const rib = i => {
      const u = sin(i * PI / 24);
      return [169 * u, 85 - 52 * u * u];
    };
    for (let i = -12; i < 12; i++) {
      const [x,y] = rib(i), [a,b] = rib(i+1);
      const sector = new Path2D();
      sector.moveTo(0, -82);
      sector.quadraticCurveTo(x * .54, -44 - abs(x) * .082, x, y);
      sector.lineTo(a,b);
      sector.quadraticCurveTo(a * .54, -44 - abs(a) * .082, 0, -82);
      p(c, sector, i % 2 ? '#5d053225' : '#ffba7022');
    }
    p(c, 'M-180 13 Q0 125 180 13 L180 95 L-180 95Z', '#6b1431');
    stroke(c, 'M-180 12 Q0 124 180 12', '#ffcb62', 5);
    stroke(c, 'M-180 5 Q0 116 180 5 M-180 21 Q0 131 180 21', '#ffde8a', 1.9);
    stroke(c, 'M-133 -33 Q0 -2 133 -33', gold, 3.4);
    stroke(c, 'M-133 -39 Q0 -8 133 -39', '#ffdb8d', 1.5);
    p(c, 'M-166 15 Q-130 21 -94 13 Q-56 4 -39 7 Q-56 12 -92 20 Q-122 28 -166 25', '#ffc069');
    stroke(c, 'M-112 17 Q-83 12 -72 -17 M-91 17 Q-60 12 -31 35 Q-21 41 -1 33 M-43 26 Q-29 17 -17 22 M68 42 Q118 16 151 19 M107 26 Q99 10 69 5 M91 11 Q93 1 77 -10', '#ffe28a', 2.5);
    for (const [x,y,r] of [[-141,11,8],[-115,21,13],[-102,-2,7],[-82,3,15],[-61,20,10],[-86,34,8],[-43,7,9],[-36,30,15],[-11,35,8],[10,25,5],[49,29,8],[75,35,14],[69,6,9],[95,15,12],[113,27,8],[130,8,11],[149,17,5]]) {
      blossom(c, x, y, r, x, r < 8 ? gold : ivory, '#e95c39');
    }
    for (let i = -10; i <= 10; i++) {
      const [x,y] = rib(i);
      const seam = new Path2D();
      seam.moveTo(0, -82); seam.quadraticCurveTo(x*.54, -44 - abs(x)*.082, x, y);
      stroke(c, seam, '#77113465', 1.45);
      oval(c, x * .982, y - 5, 2.05, 2.05, '#ffc45c');
    }
    c.restore();
    p(c, 'M-53 -59 Q-26 -76 0 -82 Q26 -76 53 -59 Q29 -52 0 -54 Q-32 -52 -53 -59Z', '#982233', rim, 2.5);
    stroke(c, 'M-47 -59 Q0 -51 47 -59 M-37 -65 Q0 -59 37 -65', '#ffba5e', 2.3);
    bar(c, -11, -90, 22, 16, 5, '#37273a', plum, 2.4);
    oval(c, 0, -89, 11, 3.8, gold, '#8e3924', 2);
    stroke(c, 'M-9 -79 L9 -79', '#ffc751', 2.5);
  }

  function teacup(c, t) {
    for (let i = 0; i < 2; i++) {
      place(c, -7 + i * 13, -17, .9, .18 * sin(t*2+i));
      const steam = new Path2D();
      const drift = 5 * sin(t * 3+i);
      steam.moveTo(0,0);
      steam.bezierCurveTo(-10+drift,-11,11+drift,-17,drift,-30-i*6);
      stroke(c, steam, '#fffdf487', 3.3);
      c.restore();
    }
    bar(c, -13, 14, 26, 6, 2, '#c0d7df', navy, 2);
    p(c, 'M-23 -13 Q-21 16 -12 16 Q0 20 12 16 Q21 16 23 -13Z',
      colors(c.createLinearGradient(-22,0,21,0), ['#90b8d2','#fffef2','#d4e5e9','#87acc7']), navy, 2.4);
    stroke(c, 'M-20 1 Q0 7 20 1 M-17 9 Q0 15 17 9', '#245183', 2.4);
    for (let i=-1;i<=1;i++) blossom(c, i*12, 7.5 - i*i*1.6, 4.5, 0, '#2c5a94', ivory);
    oval(c, 0, -13, 22.8, 6.8, ivory, navy, 2.1);
    oval(c, 0, -12, 19.7, 4.4, '#799b33', '#4b732e', 1.5);
    oval(c, -6, -13, 8, 1.45, '#c2da58');
  }

  function lantern(c, t) {
    const glow = .94+.04*sin(t*4.4)+.02*sin(t*8);
    c.save();
    c.globalAlpha *= glow;
    oval(c, 0, 0, 87, 87, colors(c.createRadialGradient(0,0,16,0,0,87), ['#ffcc6c6d','#ff811526','#ff8a0000']));
    c.restore();
    tassel(c,0,52,.73,t);
    const silk = 'M-21 -48 C-50 -39 -46 37 -21 48 Q0 54 21 48 C46 37 50 -39 21 -48 Q0 -52 -21 -48Z';
    p(c, silk, colors(c.createRadialGradient(-5,-4,4,0,0,49), ['#fff6a4','#ffcb47','#ff741c','#bf1c29']), '#71283a', 3);
    c.save(); c.clip(shape(silk));
    for (let i=-5; i<=5; i++) {
      place(c,0,i*8.6);
      stroke(c, 'M-46 -3 Q0 5 46 -3', '#81172a85', 1.55);
      stroke(c, 'M-42 -1 Q0 7 42 -1', '#fff88e99', 1.25);
      c.restore();
    }
    oval(c,0,1,25,25,'#9b1b2b', '#ffea86', 2.4);
    oval(c,0,1,21.5,21.5,null, '#ffcb4b', 1.35);
    blossom(c,0,1,17,0,'#fff09a','#e44925');
    c.restore();
    for (const sign of [-1,1]) {
      bar(c,-23,sign*49-6,46,12,4,'#352136','#551627',2.4);
      bar(c,-19,sign*49-2,38,3,1,gold);
    }
  }

  function melon(c) {
    const green = '#184f38';
    stroke(c,'M-3 -38 Q-7 -50 3 -48 Q15 -45 6 -39',green,4.2);
    stroke(c,'M-3 -38 Q-7 -50 3 -48 Q15 -45 6 -39','#9cb633',1.8);
    p(c, 'M-5 -43 Q-8 -54 -23 -48 Q-18 -38 -5 -43Z', '#6aae34',green, 2);
    const rind = oval(c,0,3,52,45.7,colors(c.createRadialGradient(-18,-16,3,1,2,52),['#d5e653','#9dd139','#56aa42','#208348']),green,2.9);
    c.save(); c.clip(rind);
    for (const side of [-1,1]) {
      c.save(); c.scale(side,1);
      p(c,'M3 -43 Q28 -29 25 -9 L28 0 L24 9 Q27 30 5 49 L1 49 Q17 31 16 13 L13 3 L16 -4 Q16 -30 3 -43Z', '#1d7843');
      p(c,'M8 -43 Q37 -36 43 -8 L47 -4 L45 7 Q44 34 19 47 L10 48 Q36 26 35 13 L32 9 L35 0 Q38 -26 8 -43Z','#18663e');
      c.restore();
    }
    p(c,'M-2 -43 Q5 -33 4 -11 L7 -4 L4 1 L5 17 Q3 40 -1 48 L-4 18 L-7 11 L-5 3Z','#247b3d');
    p(c, 'M-53 9 Q0 63 53 -5 L53 52 L-53 52Z','#00263836');
    oval(c,-24,-23,13,5.5,'#ffffb385',null,0,-.55);
    oval(c,-35,-11,4,2.9,'#ffffaf91',null,0,-.7);
    c.restore();
  }

  function slice(c) {
    p(c,'M-44 -22 L44 -22 C44 37 -44 37 -44 -22Z', '#61b542', '#1e623d', 2.6);
    p(c,'M-39 -22 L39 -22 C39 29 -39 29 -39 -22Z', '#fff6b8');
    p(c,'M-35 -22 L35 -22 C34 22 -34 22 -35 -22Z', vertical(c,-22,13,'#ff4248','#f02a41','#ff8b67'));
    stroke(c,'M-34 -21 L34 -21', '#ac2338', 2.2);
    stroke(c,'M-28 -18 L-16 -18 M-10 -18 L-6 -18', '#ff9d87', 2.4);
    for(let i=-2; i<=2; i++) {
      const a=i*.49;
      oval(c,sin(a)*24,cos(a)*24-23,1.9,3.8,'#492135',null,0,-a);
    }
    oval(c,-6,-12,1.55,3,'#552337',null,0,.4);
    oval(c,8,-12,1.55,3,'#552337',null,0,-.5);
  }

  const props = { onigiri, fish, boot, boat, fan, parasol, teacup, lantern, melon, slice };
  return function drawProp(ctx, kind, x, y, s = 1, angle = 0, t = 0, opt = {}) {
    if (!Object.hasOwn(props, kind)) return;
    place(ctx, x, y, s, angle);
    ctx.lineJoin = ctx.lineCap = 'round';
    props[kind](ctx, t, opt);
    ctx.restore();
  };
})();
