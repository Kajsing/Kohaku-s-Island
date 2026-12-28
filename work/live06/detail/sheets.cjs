'use strict';

// Finished movie pixels only. The boxes from show.cjs are in 640 × 360 space.
const {createCanvas, ImageData} = require('@napi-rs/canvas');
const assert = require('node:assert/strict');
const W = 1280, H = 720, BYTES = W * H * 4;
const CW = 352, CH = 198;
const clamp = (x, a, b) => Math.max(a, Math.min(x, b));
const pad = n => String(n).padStart(2, '0');
const time = frame => (frame / 30).toFixed(2).replace('.', ',') + ' s';

function details(box, samples) {
    const x0 = 2 * box.x, y0 = 2 * box.y, w = 2 * box.width, h = 2 * box.height;
    const cx = x0 + w / 2, cy = y0 + h / 2;
    const rect = (x, y) => ({
        x: clamp(Math.round(x - CW / 2), 0, W - CW),
        y: clamp(Math.round(y - CH / 2), 0, H - CH),
        width: CW, height: CH,
    });
    // Keep a steady view if the padded bounds fit. When the box is very large,
    // find two spatially distinct concentrations of moving detail inside it.
    // Looking for both edges and change helps avoid following the waves.
    if (w <= CW + 32) return [rect(cx, cy), rect(cx, cy)];
    const cells = new Float64Array(160 * 90);
    for (let y = y0 + 1; y < y0 + h; y += 3) {
        for (let x = x0 + 2; x < x0 + w - 2; x += 3) {
            const i = 4 * (y * W + x);
            let change = 0, edge = 0;
            for (let j = i; j < i + 3; j++) {
                change += Math.max(samples[0][j], samples[1][j], samples[2][j])
                        - Math.min(samples[0][j], samples[1][j], samples[2][j]);
                edge += Math.max(Math.abs(samples[1][j + 8] - samples[1][j - 8]),
                                 Math.abs(samples[2][j + 8] - samples[2][j - 8]));
            }
            const detail = Math.max(0, edge - 118);
            const motion = clamp(change - 75, 0, 210);
            // The reflective foreground sea occupies the bottom of this film.
            const weight = y >= H * 0.81 ? 0.08 : 1;
            cells[(y >> 3) * 160 + (x >> 3)] += weight * (detail * (motion + 15) + 8 * motion);
        }
    }
    const points = [];
    for (let i = 0; i < cells.length; i++) {
        if (cells[i]) points.push({x: i % 160 * 8 + 4, y: Math.floor(i / 160) * 8 + 4, weight: cells[i]});
    }
    function peak(points, previous) {
        let best = {x: cx, y: cy, score: 0};
        for (let y = y0 + 48; y <= y0 + h - 48; y += 8) {
            for (let x = x0 + 48; x <= x0 + w - 48; x += 8) {
                if (previous && (previous.x < cx) === (x < cx)) continue;
                let score = 0;
                for (const p of points) {
                    if (Math.abs(x - p.x) >= 148 || Math.abs(y - p.y) >= 92) continue;
                    score += p.weight * (1 - ((x - p.x) / 148) ** 2) * (1 - ((y - p.y) / 92) ** 2);
                }
                if (previous) score *= 0.15 + 0.85 * Math.min(1, ((x - previous.x) / (0.55 * w)) ** 2);
                if (score > best.score) best = {x, y, score};
            }
        }
        return best;
    }
    const a = peak(points);
    if (w <= 480) {
        const x = clamp(a.x, cx - 40, cx + 40);
        const y = clamp(a.y * 0.6 + cy * 0.4, y0 + CH / 2, y0 + h - CH / 2);
        return [rect(x, y), rect(x, y)];
    }
    const b = peak(points.filter(p => Math.abs(a.x - p.x) > 133 || Math.abs(a.y - p.y) > 87), a);
    const pair = b.score < a.score * 0.015 ? [a, a] : [a, b];
    return pair.sort((l, r) => l.x - r.x).map(p => rect(p.x, p.y));
}

function label(ctx, text, x, y, color, size, align = 'left') {
    ctx.fillStyle = color;
    ctx.font = '600 ' + size + 'px Segoe UI';
    ctx.textAlign = align;
    ctx.fillText(text, x, y);
}

async function sheets(stream, segment, total, boxes, save) {
    const camera = createCanvas(W, H).getContext('2d');
    const frames = [Buffer.alloc(BYTES), Buffer.alloc(BYTES), Buffer.alloc(BYTES)];
    let bytes = 0, sample = 0, d, sheet;
    function drawRow() {
        const i = sample / 3 - 1, row = i % 2, top = row * 572;
        if (!row) {
            const count = Math.min(2, segment.seconds - i);
            sheet = {file: pad(segment.k) + '-' + pad(1 + i / 2) + '.jpg', through: i + count, rows: []};
            d = createCanvas(1360, count * 572).getContext('2d');
            d.fillStyle = '#101a26';
            d.fillRect(0, 0, 1360, count * 572);
            d.imageSmoothingEnabled = true;
            d.imageSmoothingQuality = 'high';
        }
        const sec = segment.start + i, frame = segment.first + 30 * i;
        const box = boxes.get(frame);
        assert(box && box.num === 30, 'Missing whole second at frame ' + frame);
        const crops = details(box, frames);
        const walk = sec >= segment.walkAt;
        const times = [5, 15, 25].map(t => sec * 30 + t);
        sheet.rows.push({sec, walk, frame, samples: [frame + 5, frame + 15, frame + 25], crops});
        const accent = walk ? '#ffc990' : '#9fe5dc';
        label(d, 'Kapitel ' + pad(segment.n) + '     ' + segment.title, 14, top + 21, '#f4f7fc', 17);
        label(d, (walk ? 'Gåtur' : 'Scene') + '      ' + time(times[0]), 974, top + 21, accent, 17, 'right');
        label(d, 'Klip ' + segment.k + ' af ' + total, 992, top + 21, accent, 17);
        label(d, 'Ark ' + (1 + Math.floor(i / 2)) + ' af ' + Math.ceil(segment.seconds / 2),
            1344, top + 21, '#c3cfdc', 16, 'right');
        for (let j = 0; j < 3; j++) {
            const data = frames[j];
            camera.putImageData(new ImageData(new Uint8ClampedArray(data.buffer, data.byteOffset, BYTES), W, H), 0, 0);
            if (!j) {
                d.drawImage(camera.canvas, 14, top + 28, 960, 540);
            } else {
                const y = top + 72 + (j - 1) * 274, crop = crops[j - 1];
                label(d, 'Udsnit ' + j, 992, y - 10, '#c3cfdc', 16);
                label(d, time(times[j]), 1344, y - 10, '#f4f7fc', 18, 'right');
                d.drawImage(camera.canvas, crop.x, crop.y, CW, CH, 992, y, CW, CH);
            }
        }
        if (row || i + 1 === segment.seconds) save(sheet, d.canvas.toBuffer('image/jpeg', 96));
    }
    for await (const chunk of stream) {
        let p = 0;
        while (p < chunk.length) {
            const n = Math.min(BYTES - bytes, chunk.length - p);
            chunk.copy(frames[sample % 3], bytes, p, p + n);
            bytes += n;
            p += n;
            if (bytes === BYTES) {
                bytes = 0;
                if (++sample % 3 === 0) drawRow();
            }
        }
    }
    assert.equal(bytes, 0);
    assert.equal(sample, segment.seconds * 3);
}

module.exports = sheets;
