const assert=require('node:assert/strict')
const {createCanvas,Path2D}=require('@napi-rs/canvas')
globalThis.Path2D=Path2D
require('../src/gull.js')
const canvas=createCanvas(450,285),c=canvas.getContext('2d')
const X=215,Y=228
const moods='smug happy sleep surprised annoyed'.split(' ')
const bounds=Array.from({length:5},()=>[1000,-1000,1000,-1000])
function pose(t,o,type){
  c.clearRect(0,0,canvas.width,canvas.height)
  c.lineWidth=7
  c.lineJoin='miter'
  const pts=drawGull(c,X,Y,1,t,o)
  const mirrored=drawGull(null,X,Y,1,t,{...o,measure:true,dir:-o.dir})
  assert.deepEqual(pts,drawGull(null,X,Y,1,t,{...o,measure:true}))
  for(const key in pts){
    assert.ok(Math.abs(pts[key][0]+mirrored[key][0]-2*X)<1e-6)
    assert.equal(pts[key][1],mirrored[key][1])
  }
  assert.ok(c.getTransform().isIdentity)
  assert.equal(c.lineWidth,7)
  assert.equal(c.lineJoin,'miter')
  const px=c.getImageData(0,0,canvas.width,canvas.height).data
  const [hx,hy]=pts.head.map(Math.round)
  assert.equal(px[4*(hy*canvas.width+hx)+3],255)
  const b=bounds[type]
  for(let i=3;i<px.length;i+=4){
    if(px[i]<40)continue
    const p=(i-3)/4
    const x=(p%canvas.width-X)*o.dir, y=Math.floor(p/canvas.width)-Y
    b[0]=Math.min(b[0],x);b[1]=Math.max(b[1],x)
    b[2]=Math.min(b[2],y);b[3]=Math.max(b[3],y)
  }
}
const firstPose={dir:1,mood:'smug',shadow:false}
pose(3.14,firstPose,0)
const initial=canvas.toBuffer('image/png')
for(let k=0;k<132;k++){
  const t=k*.137
  const p={dir:k%2?1:-1,mood:moods[k%5],shadow:false}
  pose(t,p,0)
  pose(t,{...p,tilt:k%2 ? .23 : -.23},1)
  pose(t,{...p,fly:1},2)
  pose(t,{...p,fly:1,tilt:k%2 ? .23 : -.23},3)
  pose(t,{...p,fly:(k%50)/49,tilt:.23*Math.sin(t*7)},4)
}
pose(3.14,firstPose,0)
assert.ok(initial.equals(canvas.toBuffer('image/png')))
for(const i in bounds){
  console.log(['idle','idle + tilt','fly','fly + tilt','blended'][i],bounds[i])
  const [l,r,t,b]=bounds[i]
  assert.ok(l>=-150&&r<=140&&t>=-185&&b<=7)
}
console.log('660 gull poses passed anchors, symmetry, state and opacity checks. Repeated pose is pixel-identical.')
