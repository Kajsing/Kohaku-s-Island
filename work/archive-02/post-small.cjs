// Render the whole 16:9 island and the original eight-second postcard act.
// node post-small.cjs test  -> test/mini-small.jpg and a loop seam check
// node post-small.cjs       -> test/post-small.webp, 1280x720 at 20 fps
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const { createCanvas, Path2D, loadImage } = require('@napi-rs/canvas');
process.chdir(__dirname);
globalThis.Path2D = Path2D;
globalThis.OffscreenCanvas = class { constructor(w, h) { return createCanvas(w, h); } };
const scripts = ['head', 'kohaku', 'crab', 'props', 'fox', 'gull', 'sea', 'stories', 'moments', 'post-akt', 'end-stories'];
new Function(scripts.map(name => fs.readFileSync((name === 'post-akt' ? '' : 'src/') + name + '.js', 'utf8')).join('\n'))();
const postcard = reel.findIndex(act => act.name === 'Et vink fra øen');
if (postcard === -1) throw new Error('Missing postcard act');
const width = 1920, height = 1080, fps = 20, count = 8 * fps;
const options = { day: 1, sunset: 0, night: 0, wind: .4, actorScale: .4 };

(async () => {
  const stage = await loadImage(path.resolve('assets/day.png'));
  const output = createCanvas(width, height), transition = createCanvas(width, height);
  const c = output.getContext('2d', { alpha: false });
  const b = transition.getContext('2d', { alpha: false });
  function sea(ctx, time) {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(stage, 0, 0, width, height);
    drawSea(ctx, time, options);
    drawBreeze(ctx, time, options);
    ctx.restore();
  }
  function shot(t) {
    const phase = t / 8 * Math.PI * 2;
    options.wind = .31 + .23 * Math.sin(phase * 2) - .08 * Math.sin(phase * 4 + .64);
    sea(c, t + 9);
    if (t > 6) {
      const d = (t - 6) / 2;
      sea(b, t + 1);
      c.globalAlpha = d * d * (3 - 2 * d);
      c.drawImage(transition, 0, 0);
      c.globalAlpha = 1;
    }
    playAct(c, postcard, t, t + 9, options);
  }
  if (process.argv[2] === 'test') {
    const sheet = createCanvas(3 * 480, 4 * 270), s = sheet.getContext('2d');
    let index = 0;
    for (const t of [.72, 1.26, 1.86, 2.38, 2.71, 3.16, 3.92, 4.7, 5.74, 6.45, 7.08, 7.87]) {
      shot(t);
      s.drawImage(output, (index % 3) * 480, Math.floor(index / 3) * 270, 480, 270);
      index++;
    }
    fs.writeFileSync('test/mini-small.jpg', sheet.toBuffer('image/jpeg', 96));
    shot(0);
    const start = Buffer.from(output.data());
    shot(8);
    const end = output.data();
    const diff = end.reduce((sum, value, i) => sum + Math.abs(value - start[i]), 0);
    console.log('Mean anchor jump', diff / start.length);
    return;
  }
  const ff = spawn('ffmpeg', ['-hide_banner', '-y', '-loglevel', 'error', '-f', 'rawvideo',
    '-pix_fmt', 'rgba', '-s', width + 'x' + height, '-r', String(fps), '-i', 'pipe:0', '-an',
    '-vf', 'scale=1280:720:flags=lanczos', '-vcodec', 'libwebp_anim', '-lossless', '0',
    '-quality', '81', '-compression_level', '4',
    '-loop', '0', 'test/post-small.webp'], { stdio: ['pipe', 'ignore', 'inherit'], windowsHide: true });
  const exit = once(ff, 'close'), start = performance.now();
  for (let i = 0; i < count; i++) {
    shot(((i + Math.round(.76 * fps)) % count) / fps);
    if (!ff.stdin.write(output.data())) await once(ff.stdin, 'drain');
  }
  ff.stdin.end();
  const [status] = await exit;
  console.log('Exit', status, Math.round(performance.now() - start) / 1000 + 's');
  process.exitCode = status;
})().catch(err => { console.error(err); process.exitCode = 1; });
