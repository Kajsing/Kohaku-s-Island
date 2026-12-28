'use strict';

const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const {spawn} = require('node:child_process');
const {once} = require('node:events');
const {createInterface} = require('node:readline');
const {setTimeout: sleep} = require('node:timers/promises');
const {performance: clock} = require('node:perf_hooks');

const [action, name, who, clip, at, opinion, viewed] = process.argv.slice(2);
const teams = {first: ['art', 'motion'], second: ['audience', 'long']};
const movie = path.resolve(__dirname, '../visning.mp4');
const root = path.join(__dirname, name || '');
const file = (...parts) => path.join(root, ...parts);
const json = src => JSON.parse(fs.readFileSync(src, 'utf8').replace(/^\uFEFF/, ''));
const lines = src => fs.readFileSync(src, 'utf8').trim().split(/\r?\n/).map(x => JSON.parse(x));
const append = (dest, data) => fs.appendFileSync(dest, JSON.stringify(data) + '\n');
const now = () => new Date().toISOString();
const hash = data => createHash('sha256').update(data).digest('hex');
const pad = n => String(n).padStart(2, '0');
const fps = 30;

function atomic(dest, data) {
    assert(!fs.existsSync(dest), 'Already exists ' + dest);
    const tmp = dest + '.part';
    fs.writeFileSync(tmp, Buffer.isBuffer(data) ? data : JSON.stringify(data, null, 2), {flag: 'wx'});
    fs.renameSync(tmp, dest);
}
async function sourceHash() {
    const h = createHash('sha256');
    for await (const chunk of fs.createReadStream(movie)) h.update(chunk);
    return h.digest('hex');
}
async function waitFor(test, errorFile) {
    const deadline = clock.now() + 600000;
    while (!test()) {
        if (errorFile && fs.existsSync(errorFile)) throw Error('Playback failed. See ' + errorFile);
        assert(clock.now() < deadline, 'Timed out waiting for the screening. Retry the same clip.');
        await sleep(120);
    }
}

function plan() {
    const pg = require('../program.json');
    assert(pg.fps === fps && pg.w === 1280 && pg.h === 720);
    const input = json(root + '.json');
    assert(Array.isArray(input) && input.length, 'Expected a non-empty list of clips');
    const clips = input.map(({n, start, seconds}, index) => {
        const scene = pg.segments.find(s => s.n === n && !s.route);
        const walk = pg.segments.find(s => s.n === n && s.route);
        assert(scene && scene.frames % fps === 0, 'Unknown chapter ' + n);
        if (walk) assert.equal(walk.first, scene.first + scene.frames);
        const available = Math.floor((scene.frames + (walk?.frames || 0)) / fps);
        assert(Number.isInteger(start) && start >= 0 && start < available &&
            Number.isInteger(seconds) && seconds >= 1 && start + seconds <= available,
            'Clip ' + (index + 1) + ', chapter ' + n + ' needs whole seconds within [0,' + available + ') including walk');
        return {k: index + 1, n, title: scene.title, start, seconds, walkAt: scene.frames / fps,
            first: scene.first + start * fps, count: seconds * fps, sheets: []};
    });
    const total = clips.reduce((sum, c) => sum + c.count, 0);
    return {sha: pg.sha, fps, total, seconds: total / fps, clips};
}

// Keep absolute timestamps, so even a one-frame seek error fails immediately.
// In preparation mode pipe 3 carries the three samples per second. During a
// screening every frame is decoded again at 1x and checked before any release.
async function decode(c, realtime, onFrame, onPixels) {
    const args = ['-hide_banner', '-nostdin', '-v', 'error', '-nostats', '-xerror', '-copyts'];
    if (realtime) args.push('-re', '-readrate_initial_burst', '0.001', '-readrate_catchup', '1');
    args.push('-ss', (Math.floor(c.first * 1e6 / fps) / 1e6).toFixed(6), '-threads', '2', '-i', movie,
        '-map', '0:v:0', '-frames:v', String(c.count), '-fps_mode', 'passthrough',
        '-threads', '1', '-flush_packets', '1', '-f', 'framehash', '-hash', 'sha256', 'pipe:1');
    if (!realtime) args.push('-map', '0:v:0', '-vf',
        'select=eq(mod(n\\,10)\\,5),scale=in_color_matrix=bt709:flags=accurate_rnd+full_chroma_int,format=rgba',
        '-frames:v', String(c.seconds * 3), '-fps_mode', 'passthrough', '-threads', '1', '-f', 'rawvideo', 'pipe:3');
    const ff = spawn('ffmpeg', args, {windowsHide: true,
        stdio: ['ignore', 'pipe', 'inherit', realtime ? 'ignore' : 'pipe']});
    const ended = once(ff, 'close');
    async function readFrames() {
        let count = 0;
        const reader = createInterface({input: ff.stdout, crlfDelay: Infinity});
        for await (const line of reader) {
            if (line.startsWith('#')) continue;
            const [, , pts, duration, size, digest] = line.split(',').map(s => s.trim());
            assert.equal(+pts, c.first + count);
            assert.equal(+duration, 1);
            assert.equal(+size, 1280 * 720 * 1.5);
            assert.match(digest, /^[a-f0-9]{64}$/);
            await onFrame(++count, digest);
        }
        assert.equal(count, c.count);
    }
    try {
        const [[code]] = await Promise.all([ended, readFrames(), realtime ? null : onPixels(ff.stdio[3])]);
        assert.equal(code, 0, 'ffmpeg failed');
    } catch (e) {
        ff.kill();
        throw e;
    }
}

async function prepare() {
    const p = plan();
    const sheets = require('./sheets.cjs');
    const boxes = new Map(require('../frames/boxes.json').map(b => [b.frame, b]));
    assert(!fs.existsSync(root), 'Choose a new screening name. Existing files are preserved.');
    fs.mkdirSync(root);
    fs.mkdirSync(file('cache'));
    p.movieSha256 = await sourceHash();
    for (const c of p.clips) {
        const digests = [];
        await decode(c, false, (index, digest) => digests.push(digest),
            pixels => sheets(pixels, c, p.clips.length, boxes, (sheet, data) => {
                sheet.sha256 = hash(data);
                c.sheets.push(sheet);
                atomic(file('cache', sheet.file), data);
            }));
        assert.equal(c.sheets.length, Math.ceil(c.seconds / 2));
        c.framesSha256 = hash(digests.join(''));
        atomic(file('cache', pad(c.k) + '.json'), digests);
        console.log('Prepared clip', c.k, 'chapter', c.n, 'frames', c.count, 'sheets', c.sheets.length);
    }
    for (const [group, roles] of Object.entries(teams)) {
        fs.mkdirSync(file(group));
        for (const role of roles) fs.mkdirSync(file(group, role));
    }
    atomic(file('program.json'), p);
    console.log('Prepared', name, p.clips.length, 'clips', p.total, 'frames', p.seconds, 'seconds');
}

async function play(p) {
    assert(Object.hasOwn(teams, who), 'Use first or second');
    const out = filename => file(who, filename);
    assert(!fs.existsSync(out('start.json')), 'Screening already started');
    assert.equal(await sourceHash(), p.movieSha256, 'Movie changed since preparation');
    console.log('Waiting for', ...teams[who]);
    await waitFor(() => teams[who].every(r => fs.existsSync(file(who, r, 'ready.json'))));
    const stamp = {name, group: who, started: now(), total: p.total, fps, movieSha256: p.movieSha256, sha: p.sha};
    atomic(out('start.json'), stamp);
    const begin = clock.now();
    let index = 0;
    try {
        for (const c of p.clips) {
            const digests = json(file('cache', pad(c.k) + '.json'));
            assert.equal(hash(digests.join('')), c.framesSha256);
            const zero = clock.now();
            let j = 0;
            await decode(c, true, async (local, digest) => {
                assert.equal(digest, digests[local - 1], 'Frame mismatch in clip ' + c.k);
                index++;
                if (local !== c.sheets[j].through * fps) return;
                const sheet = c.sheets[j++];
                const data = fs.readFileSync(file('cache', sheet.file));
                assert.equal(hash(data), sheet.sha256);
                const targetMs = sheet.through * 1000;
                while (clock.now() - zero < targetMs) await sleep(Math.max(1, targetMs - (clock.now() - zero)));
                atomic(out(sheet.file), data);
                const ms = Math.floor(clock.now() - begin), localMs = Math.floor(clock.now() - zero);
                const delta = ms - Math.round(index * 1000 / fps);
                append(out('events.jsonl'), {k: c.k, n: c.n, file: sheet.file, sha256: sheet.sha256,
                    local, frame: c.first + local - 1, index, ms, delta, localMs, targetMs, utc: now()});
                console.log(who, sheet.file, 'verified', index, 'ms', ms, 'delta', delta);
            });
            assert.equal(j, c.sheets.length);
        }
        assert.equal(index, p.total);
        const elapsed = (clock.now() - begin) / 1000;
        atomic(out('end.json'), {...stamp, code: 0, verifiedFrames: index, elapsed, finished: now()});
        console.log('Completed', who, index, 'frames in', elapsed.toFixed(3), 'seconds');
    } catch (e) {
        atomic(out('failed.json'), {utc: now(), index, error: e.message});
        throw e;
    }
}

async function judge(p) {
    const team = Object.keys(teams).find(g => teams[g].includes(who));
    const c = p.clips[Number(clip) - 1];
    assert(team && c, 'Expected a valid role and a clip number starting with 1');
    const own = filename => file(team, who, filename);
    const stream = own('stream.jsonl');
    const note = own(pad(c.k) + '.json');
    assert(!fs.existsSync(note), 'Observation already saved');
    if (c.k > 1) assert(fs.existsSync(own(pad(c.k - 1) + '.json')), 'Save the previous observation first');
    if (action === 'read') {
        const page = at === undefined ? null : Number(at);
        assert(page === null || (Number.isInteger(page) && page >= 1 && page <= c.sheets.length), 'Unknown sheet');
        if (!fs.existsSync(own('ready.json'))) atomic(own('ready.json'), {who, utc: now()});
        for (const sheet of page ? [c.sheets[page - 1]] : c.sheets) {
            const src = file(team, sheet.file);
            await waitFor(() => fs.existsSync(src), file(team, 'failed.json'));
            assert.equal(hash(fs.readFileSync(src)), sheet.sha256);
            const event = {k: c.k, n: c.n, file: sheet.file, sha256: sheet.sha256, utc: now()};
            append(stream, event);
            console.log(JSON.stringify({file: src, sheets: c.sheets.length, k: c.k, count: p.clips.length, n: c.n,
                start: c.start, end: c.start + c.seconds, walkAt: c.walkAt}));
        }
        return;
    }
    const t = Number(String(at).replace(',', '.'));
    assert(Number.isFinite(t) && t >= c.start && t < c.start + c.seconds,
        'Use a chapter time in [' + c.start + ',' + (c.start + c.seconds) + ')');
    assert(opinion?.trim() && process.argv.length <= 9, 'Expected one quoted observation');
    const read = lines(stream).slice(-c.sheets.length);
    assert.deepEqual(read.map(r => r.sha256), c.sheets.map(s => s.sha256), 'Read the entire clip first');
    if (viewed) {
        const times = viewed.split(',');
        assert.equal(times.length, read.length);
        for (const utc of times) assert(Number.isFinite(Date.parse(utc)), 'Invalid receipt time');
        read.forEach((r, i) => append(own('viewed.jsonl'), {k: c.k, file: r.file, utc: times[i]}));
    }
    atomic(note, {k: c.k, n: c.n, at: t, opinion: opinion.trim(), utc: now()});
    console.log('Saved', who, c.k, 'of', p.clips.length);
}

function check(p) {
    assert(Object.hasOwn(teams, who), 'Use first or second');
    const end = json(file(who, 'end.json'));
    assert.equal(end.code, 0);
    assert.equal(end.verifiedFrames, p.total);
    assert.equal(end.movieSha256, p.movieSha256);
    assert(end.elapsed >= p.seconds);
    const events = lines(file(who, 'events.jsonl'));
    let j = 0, count = 0;
    for (const c of p.clips) {
        for (const s of c.sheets) {
            const event = events[j++];
            assert.equal(event.file, s.file);
            assert.equal(event.index, count + s.through * fps);
            assert(event.localMs >= s.through * 1000 && event.ms >= event.index * 1000 / fps);
            assert.equal(event.sha256, s.sha256);
            assert.equal(hash(fs.readFileSync(file(who, s.file))), s.sha256);
        }
        count += c.count;
    }
    assert.equal(j, events.length);
    for (const role of teams[who]) {
        const stream = lines(file(who, role, 'stream.jsonl'));
        let pos = 0;
        for (const e of stream) if (e.file === events[pos]?.file && e.sha256 === events[pos].sha256) pos++;
        assert.equal(pos, events.length, 'Missing sheets for ' + role);
        const receipts = file(who, role, 'viewed.jsonl');
        const views = fs.existsSync(receipts) ? lines(receipts) : [];
        if (views.length) assert.deepEqual(views.map(v => v.file), events.map(e => e.file));
        // Check presence only. The observations remain separate and private.
        for (const c of p.clips) assert(fs.existsSync(file(who, role, pad(c.k) + '.json')), 'Missing note ' + role + ' ' + c.k);
        console.log(role, pos, 'sheets delivered,', views.length, 'image receipts,', p.clips.length, 'observation files present');
    }
    console.log('OK', who, p.total, 'frames', end.elapsed.toFixed(3), 's. Maximum delay',
        Math.max(...events.map(e => e.delta)), 'ms');
}

async function main() {
    assert(/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(name || ''), 'Use a simple run name');
    if (action === 'prep') return prepare();
    const p = json(file('program.json'));
    if (action === 'play') return play(p);
    if (action === 'check') return check(p);
    if (action === 'read' || action === 'note') return judge(p);
    throw Error('Usage: node live06/detail/detail.cjs prep|play|read|note|check NAME [group|role] [clip] [time] [text]');
}
main().catch(e => { console.error(e.message); process.exitCode = 1; });
