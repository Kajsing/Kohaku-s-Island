// Standalone QA for head.js. Neither dependency is used by the final demo.
const assert = require('node:assert/strict')
const {createCanvas,Path2D}=require('@napi-rs/canvas')
globalThis.Path2D=Path2D
require('../src/head.js')
const canvas=createCanvas(384,384)
const ctx=canvas.getContext('2d')
const moods='neutral happy laugh surprised annoyed sleep wink curious smug sad'.split(' ')
const stage=()=>{
  ctx.clearRect(0,0,384,384)
  ctx.save()
  ctx.translate(190,132)
  ctx.rotate(-.08)
  ctx.lineWidth=3.1
  ctx.lineJoin='bevel'
  ctx.lineCap='square'
  ctx.fillStyle='#ff2313'
  ctx.strokeStyle='#abbfed'
  ctx.beginPath()
  ctx.rect(-9,-7,11,11)
}
// Inspect the rendered paint. @napi-rs may report stale colour getters even
// though its native canvas restored the actual drawing state correctly.
function sample(){
  ctx.save()
  ctx.resetTransform()
  ctx.fillRect(1,1,16,16)
  ctx.strokeRect(1,1,16,16)
  ctx.restore()
  return {
  width:ctx.lineWidth,
  join:ctx.lineJoin,
  cap:ctx.lineCap,
  fill:[...ctx.getImageData(6,6,1,1).data],
  stroke:[...ctx.getImageData(1,6,1,1).data],
  transform:ctx.getTransform().toJSON(),
  hasInitialPath:ctx.isPointInPath(190,132)
  }
}
function frame(t,opt) {
  stage()
  const expected=sample()
  drawHairBack(ctx,t,opt)
  assert.deepEqual(sample(),expected)
  drawHead(ctx,t,opt)
  assert.deepEqual(sample(),expected)
  ctx.restore()
  // Read some pixels to flush rendering.
  const px=ctx.getImageData(168,129,50,24).data
  for(let i=3;i<px.length;i+=4) assert.equal(px[i],255)
}
frame(3.14)
const first=canvas.toBuffer('image/png')
for(let k=0;k<320;k++){
  const t=k*.094
  frame(t,{mood:moods[k%moods.length], tilt:.65*Math.sin(t*1.6), wind:(k%10)/9,
    lookX:Math.sin(t*2), lookY:Math.cos(t*2), blink:k%17===0?k%2:undefined})
}
frame(3.14)
assert.ok(first.equals(canvas.toBuffer('image/png')))
console.log('320 head poses passed state preservation, path and opacity checks. Repeated pose is pixel-identical.')
