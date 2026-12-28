const assert=require('node:assert/strict')
const {createCanvas,Path2D}=require('@napi-rs/canvas')
globalThis.Path2D=Path2D
require('../src/fox.js')
const canvas=createCanvas(450,280)
const c=canvas.getContext('2d')
const moods='neutral happy smug surprised annoyed sleep'.split(' ')
const X=212, Y=235
const bounds=moods.map(()=>[1000,-1000,1000,-1000])
function pose(t,o){
  c.clearRect(0,0,canvas.width,canvas.height)
  c.lineWidth=7
  c.lineJoin='miter'
  // @napi-rs transforms the existing path on nested scale + rotate.
  // The actual browser path contract is asserted in fox-check.cjs.
  const pts=drawFox(c,X,Y,1,t,o)
  const mirrored=drawFox(null,X,Y,1,t,{...o,measure:true,dir:-o.dir})
  assert.deepEqual(pts,drawFox(null,X,Y,1,t,{...o,measure:true}))
  for(const key in pts){
    assert.ok(Math.abs(pts[key][0]+mirrored[key][0]-2*X)<1e-6)
    assert.equal(pts[key][1],mirrored[key][1])
  }
  assert.ok(c.getTransform().isIdentity)
  assert.equal(c.lineWidth,7)
  assert.equal(c.lineJoin,'miter')
  const px=c.getImageData(0,0,canvas.width,canvas.height).data
  for(const key of ['head','nose','mouth']){
    const [x,y]=pts[key].map(Math.round)
    assert.equal(px[4*(y*canvas.width+x)+3],255)
  }
  const b=bounds[moods.indexOf(o.mood)]
  for(let i=3;i<px.length;i+=4){
    if(px[i]<40)continue
    const p=(i-3)/4
    const x=(p%canvas.width-X)*o.dir, y=Math.floor(p/canvas.width)-Y
    b[0]=Math.min(b[0],x);b[1]=Math.max(b[1],x)
    b[2]=Math.min(b[2],y);b[3]=Math.max(b[3],y)
  }
}
const firstPose={dir:1,mood:'neutral',shadow:false}
pose(3.14,firstPose)
const initial=canvas.toBuffer('image/png')
for(let k=0;k<288;k++){
  const phase=k*.157
  pose(phase,{dir:k%7<3?1:-1,wind:0,walk:(k%13)/12,step:phase*2.7,mood:moods[k%6],tilt:.3*Math.sin(phase),shadow:false})
}
pose(3.14,firstPose)
assert.ok(initial.equals(canvas.toBuffer('image/png')))
for(const i in bounds){
  console.log(moods[i],bounds[i])
  const [l,r,t,b]=bounds[i]
  assert.ok(l>=-208&&r<=142&&t>=-220&&b<=2)
}
console.log('288 fox poses passed anchor, mirror, state and opacity checks. Repeated pose is pixel-identical.')
