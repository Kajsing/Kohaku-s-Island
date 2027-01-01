// Feet at (x, y). The two claws close on (x ± 29*s, y - 87*s) at full lift.
var drawCrab = (() => {
  const { sin, cos, PI, max, min, abs } = Math;
  const clamp = n => min(1, max(0, n || 0));
  const mix = (a, b, q) => a + q * (b - a);
  const edge = '#8a3026', deep = '#542731', red = '#f64a23', gold = '#ffae56';
  const shapes = new Map();
  function path(d) {
    if (typeof d !== 'string') return d;
    if (!shapes.has(d)) shapes.set(d, new Path2D(d));
    return shapes.get(d);
  }
  function paint(c, d, fill, outline, weight = 2) {
    const p = path(d);
    if (fill) { c.fillStyle = fill; c.fill(p); }
    if (outline) { c.lineWidth = weight; c.strokeStyle = outline; c.stroke(p); }
  }
  function oval(c, x, y, rx, ry, fill, stroke, weight, angle = 0) {
    const p = new Path2D();
    p.ellipse(x, y, rx, ry, angle, 0, PI * 2);
    paint(c, p, fill, stroke, weight);
    return p;
  }
  function shade(c, y1, y2, a, b) {
    const g = c.createLinearGradient(0, y1, 0, y2);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    return g;
  }

  function leaf(c, angle) {
    c.save();
    c.translate(-1, -56);
    c.rotate(angle);
    paint(c, 'M0 4 Q3 -9 -6 -15', null, '#265735', 3.3);
    paint(c, 'M0 3 Q3 -9 -6 -15', null, '#98c645', 1.1);
    paint(c, 'M-1 -11 Q-3 -26 18 -25 Q16 -9 -1 -11Z', '#82bd39', '#285837', 2);
    paint(c, 'M0 -12 Q9 -13 16 -23 Q13 -11 0 -12', '#429438');
    paint(c, 'M2 -17 Q5 -23 14 -23 Q6 -20 2 -17', '#d2e955');
    paint(c, 'M0 -11 Q5 -17 11 -19', null, '#386836', 1.35);
    paint(c, 'M-2 -12 Q-12 -10 -15 -19 Q-4 -21 -2 -12Z', '#92ce3d', '#285837', 1.8);
    paint(c, 'M-2 -12 L-10 -16', null, '#51802f', 1.35);
    c.restore();
  }

  function eye(c, side, dir, mood, blink, glance) {
    const sly = mood === 'sly', angry = mood === 'angry', sad = mood === 'sad';
    const surprise = mood === 'surprised', sleepy = mood === 'sleep';
    const near = side === dir;
    c.save();
    c.translate(side * 10.6, -52 + (sly && near ? -2 : 0) - (surprise ? 2 : 0));
    c.rotate(side * 0.045);
    const lid = sleepy ? 1 : blink;
    const tall = surprise ? 1.09 : sleepy ? 0.68 : 1;
    c.scale(1, tall * (1 - 0.21 * blink));
    paint(c, 'M-10 7 C-15 -4 -9 -15 0 -15 C10 -15 14 -3 10 7', '#ff652d', edge, 2.2);
    const slope = side * (angry ? -4.8 : sad ? 4.7 : sly ? -1.6 : 0) * (1 - lid);
    const resting = angry ? -3.2 : sly ? near ? -5.2 : -1.8 : sad ? -5.7 : -13.1;
    const top = mix(resting, 0, lid);
    const arch = mix(angry ? 1 : sad ? 4 : 0, sleepy ? 6 : 3, lid);
    const opening = new Path2D();
    opening.moveTo(-11, top - slope);
    opening.quadraticCurveTo(0, top + arch, 11, top + slope);
    const bottom = 13 * (1 - lid);
    opening.lineTo(11, bottom);
    opening.quadraticCurveTo(0, bottom + lid * arch, -11, bottom);
    opening.closePath();
    c.save();
    c.clip(opening);
    const white = oval(c, 0, 0, 9.5, 12, '#fffce7', deep, 1.9);
    c.clip(white);
    paint(c, 'M-11 0 Q0 16 11 2 L11 14 L-11 14Z', '#f4d8b8');
    const px = dir * (surprise ? 1.4 : 2.65) - side * 0.9 + glance;
    const py = sad ? 3 : surprise ? -2.2 : sly ? 2 : -0.5;
    const r = surprise ? 3.1 : 5.2;
    oval(c, px, py, r, r * 1.42, '#292336');
    oval(c, px - 1.4, py - r * 0.63, r * 0.36, r * 0.43, '#fff');
    if (!surprise) oval(c, px + 1.6, py + 2.6, 0.9, 1.15, '#92d5db');
    c.restore();
    if (top > -11) {
      c.save();
      const mask = new Path2D();
      mask.ellipse(0, 0, 10.4, 12.9, 0, 0, PI * 2);
      c.clip(mask);
      const crease = new Path2D();
      crease.moveTo(-11, top - slope);
      crease.quadraticCurveTo(0, top + arch, 11, top + slope);
      paint(c, crease, null, deep, sleepy ? 3.2 : 2.45);
      c.restore();
    }
    if (angry || sad || sly || surprise) {
      c.save();
      c.scale(side, 1);
      c.translate(0, angry ? -8 : sad ? -10 : sly ? near ? -15 : -7 : -17);
      c.rotate(angry ? -0.51 : sad ? 0.52 : sly ? near ? 0.27 : -0.25 : 0);
      paint(c, 'M-6 0 Q-1 -3 6 -1', null, deep, angry ? 3.6 : 2.3);
      c.restore();
    }
    c.restore();
  }

  function mouth(c, mood, breath) {
    switch (mood) {
      case 'happy':
        paint(c, 'M-10 -2 Q0 2 10 -2 C8 11 -7 11 -10 -2Z', '#602236', deep, 1.8);
        paint(c, 'M-6 3 Q0 -1 6 3 Q0 10 -6 3', '#ff8b7b');
        break;
      case 'surprised':
        oval(c, 0, 1, 4.6, 5.8, '#672337', deep, 1.8);
        oval(c, 0, 4, 2.6, 1.5, '#ff8177');
        break;
      case 'sly':
        paint(c, 'M-7 1 Q4 5 10 -4 M8 -5 L12 -3', null, deep, 2.75);
        break;
      case 'angry':
        paint(c, 'M-9 2 Q-6 -5 5 -2 L10 3 Q0 1 -9 2Z', '#fff2cd', deep, 2.3);
        break;
      case 'sad':
        paint(c, 'M-6 3 Q-1 -4 6 2', null, deep, 2.8);
        break;
      case 'sleep':
        oval(c, 0, 0, 2.7 + breath, 3.6 + breath, '#672337', deep, 1.6);
        break;
      default:
        paint(c, 'M-7 -1 Q0 6 8 -2', null, deep, 2.7);
    }
  }

  function shell(c, dir, mood, t, bob, swing, walk, dance, opt) {
    const asleep = mood === 'sleep';
    const breath = sin(t * (asleep ? 1.9 : 2.75));
    const pulse = n => max(0, 1 - abs(n) * 8) ** 0.65;
    const blink = asleep ? 0 : max(opt.lids || 0, pulse(t % 4.8 - 3.23) + pulse(t % 14.4 - 8.32));
    const glance = 1.2 * sin(t * 3) * max(0, sin(t * 1.67)) ** 6 + (opt.glance || 0);
    c.save();
    c.translate(swing, bob);
    c.rotate(swing * 0.018 + (mood === 'sly' ? -0.055 * dir : 0));
    c.scale(1 + 0.011 * breath, 1 - 0.007 * breath);
    paint(c, 'M-31 -28 C-36 -41 -23 -51 -3 -51 C18 -52 35 -42 31 -28 Q28 -10 1 -10 Q-26 -10 -31 -28Z',
      shade(c, -45, -14, '#ff7b32', '#ef3426'), edge, 2.4);
    paint(c, 'M-30 -30 C-26 -19 -8 -15 3 -16 Q23 -16 30 -32 Q26 -11 0 -11 Q-25 -11 -30 -30', '#c62927');
    paint(c, 'M-17 -17 Q-1 -24 17 -17 Q3 -8 -17 -17', '#ff9950');
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      paint(c, 'M22 -43 Q29 -40 29 -34 Q25 -37 22 -43', gold);
      oval(c, 19.7, -29, 6.5, 3.45, '#e32a30', null, 0, -0.18);
      oval(c, 18.5, -31, 1.5, 1, '#ffa15d');
      oval(c, 23, -32, 1.05, 0.85, '#ffc477');
      c.restore();
    }
    globalThis.IslandSeasons?.scarf(c,'kani',t);
    c.translate(dir * 1.5, asleep ? 3 : 0);
    leaf(c, 0.075 * sin(t * 2.9) + 0.11 * walk * sin(t * 15) + 0.23 * dance * sin(t * 7) + (asleep ? 0.47 : 0));
    if(opt.back){
      for(const side of [-1,1]){
        oval(c,side*10,-54,10,12,shade(c,-65,-43,'#ff9943','#ed4727'),edge,2);
        oval(c,side*10-2,-61,4,1.8,'#ffcd76');
      }
      oval(c,0,-36,31,17,shade(c,-53,-23,'#ff9137','#f1311b'),edge,2);
      paint(c,'M-27 -35 Q0 -55 25 -35 Q0 -47 -27 -35','#ffcd73');
      for(const a of [-1,0,1]) oval(c,a*10,-32+3*Math.abs(a),3,2,'#d33a2b');
      c.restore();
      return;
    }
    eye(c, -1, dir, mood, blink, glance);
    eye(c, 1, dir, mood, blink, glance);
    c.translate(dir * 1.6, -30);
    c.scale(dir, 1);
    mouth(c, mood, breath);
    c.restore();
  }

  function legs(c, side, walk, dir, stride, bob, swing, beat, dance) {
    c.save();
    c.scale(side, 1);
    for (let i = 0; i < 4; i++) {
      const phase = stride + i * 2.9 + (side < 0 ? PI : 0);
      const step = walk * max(0, sin(phase));
      const hop = dance * max(0, side * sin(beat));
      const dx = 4.8 * cos(phase) * dir * side * walk + 3 * hop;
      const x = 20 - i * 3.5 + swing * side, y = -24 + bob;
      const kx = 35 - i * 6 + dx * 0.5, ky = -18 + i * 1.1 + bob * 0.55 - 3 * step;
      const tx = 42 - i * 8 + dx, ty = -7 + i * 2 - step * 6 - hop * 6;
      const p = new Path2D();
      p.moveTo(x, y);
      p.quadraticCurveTo(kx + 4, ky - 7, kx + 4, ky);
      p.quadraticCurveTo(tx + 2, ty + 1, tx, ty);
      p.quadraticCurveTo(kx - 3, ky + 8, kx - 3, ky + 3);
      p.lineTo(x, y + 9);
      p.closePath();
      paint(c, p, i < 2 ? '#cb3222' : '#f55325', edge, 2);
      oval(c, kx + 0.8, ky + 0.6, 1.8, 1.15, i < 2 ? red : gold, null, 0, 0.9);
    }
    c.restore();
  }

  function arm(c, hand, bob, swing) {
    c.save();
    c.scale(hand.side, 1);
    const p = new Path2D();
    p.moveTo(23 + swing * hand.side, -25 + bob);
    p.quadraticCurveTo(52, -13 + bob, hand.x, hand.y + 2);
    paint(c, p, null, edge, 11);
    paint(c, p, null, '#db3821', 7);
    paint(c, p, null, '#ff7129', 3);
    c.restore();
  }

  function claw(c, h) {
    c.save();
    c.scale(h.side, 1);
    c.translate(h.x, h.y);
    c.rotate(h.angle);
    c.save();
    c.rotate(-h.open);
    paint(c, 'M-4 5 C-14 3 -14 -11 -6 -16 Q-4 -17 -5 -12 Q-6 -6 3 -4 L3 3Z', '#eb3924', edge, 2.1);
    paint(c, 'M-10 -5 Q-11 -10 -7 -13', null, '#ff9a4f', 1.9);
    c.restore();
    paint(c, 'M-9 -1 C-5 -2 1 -1 1 -11 C2 -19 -6 -22 3 -19 C16 -15 17 4 7 9 C-1 14 -12 8 -9 -1Z',
      shade(c, -17, 7, '#ff7929', '#ef3424'), edge, 2.25);
    paint(c, 'M-8 0 Q-1 13 11 0 C8 13 -9 13 -8 0', '#cf2426');
    paint(c, 'M3 -16 Q10 -12 10 -5 Q6 -6 3 -16', '#ffb55c');
    oval(c, 9.3, -2.1, 1.35, 1.35, '#ffd685');
    c.restore();
  }

  return function drawCrab(ctx, x, y, s, t, opt = {}) {
    const dir = opt.direction < 0 ? -1 : 1;
    const mood = opt.mood || 'normal';
    const walk = clamp(opt.walk), lift = clamp(opt.lift);
    const dance = clamp(opt.dance) * (1 - lift), wave = clamp(opt.wave) * (1 - lift);
    const beat = t * 7.6, stride = t * 17;
    const breath = sin(t * (mood === 'sleep' ? 1.9 : 2.75));
    const bob = (mood === 'sleep' ? 4 : mood === 'sad' ? 2 : mood === 'surprised' ? -2 : 0)
      + 0.85 * breath - 2.2 * walk * abs(sin(stride)) - 5 * dance * abs(sin(beat));
    const swing = 3.5 * dance * sin(beat) + 0.7 * walk * sin(stride);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.lineJoin = ctx.lineCap = 'round';
    if (opt.shadow !== false) {
      oval(ctx, 3, -1.5, 43, 6.2, 'rgba(122,63,46,.13)');
      oval(ctx, 1, -2, 32, 4.3, 'rgba(107,52,45,.18)');
    }
    const hands = [];
    for (const side of [-1, 1]) {
      legs(ctx, side, walk, dir, stride, bob, swing, beat, dance);
      const salute = side === dir ? wave : 0;
      const beatSide = sin(beat) * side;
      const restY = mood === 'sleep' ? -19 : mood === 'sad' ? -25 : mood === 'surprised' ? -43 : -34;
      const hand = {
        side,
        x: mix(43 + side * swing + 4 * salute * sin(t * 10), 36, lift),
        y: mix(restY + bob + 1.4 * sin(t * 3.3 + side) - 25 * salute - (11 + beatSide * 10) * dance, -70, lift),
        angle: mix(0.13 + 0.075 * side * cos(t * 3.3) + 0.45 * salute * sin(t * 10) + 0.38 * dance * beatSide, -0.34, lift),
        open: (0.18 + 0.12 * sin(t * 3.3 + side) + 0.23 * dance + 0.15 * salute) * (1 - lift)
      };
      if(opt.grip){
        const {x,y,amount}=opt.grip;
        hand.x=mix(hand.x,x,amount);
        hand.y=mix(hand.y,y,amount);
      }
      // Pinching wet sand or reaching for a shell with just one claw.
      const pinch = opt.pinch?.[side] || 0;
      hand.y += 14 * pinch;
      hand.x += 8 * pinch;
      hand.angle += 1.83 * pinch;
      hand.open += .36 * pinch;
      if (!lift && !opt.grip && mood !== 'sleep') {
        const click = max(0,cos(t*1.6+side*.3))**22;
        hand.open += .23*click;
        hand.angle -= .12*click;
      }
      if(opt.balance&&side===1){
        const {x,y,f}=opt.balance;
        hand.x=mix(hand.x,x,f);hand.y=mix(hand.y,y,f);
        hand.angle=mix(hand.angle,.72,f)
      }
      if(opt.scoop&&side===1){
        const [x,y]=opt.swingClaw;
        hand.x=mix(hand.x,x,opt.scoop);hand.y=mix(hand.y,y,opt.scoop);
        hand.angle=mix(hand.angle,y<0?.65+y*.01:.8,opt.scoop);
        hand.open=mix(hand.open,.16,opt.scoop)
      }
      if(opt.pat&&side===-1){
        const {x,y,amount}=opt.pat;
        hand.x=mix(hand.x,x,amount);hand.y=mix(hand.y,y,amount);
        hand.angle=mix(hand.angle,1.93,amount);
        hand.open=mix(hand.open,.04,amount)
      }
      hands.push(hand);
      arm(ctx, hand, bob, swing);
    }
    shell(ctx, dir, mood, t, bob, swing, walk, dance, opt);
    if(opt.rim>0){
      ctx.save();ctx.globalAlpha*=opt.rim;
      for(const h of hands)oval(ctx,h.x*h.side,h.y-6,16,19,'#fff7dd');
      ctx.restore()
    }
    for (const hand of hands) claw(ctx, hand);
    ctx.restore();
  };
})();
