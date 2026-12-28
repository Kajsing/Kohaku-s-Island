const { chromium } = require('playwright-core')
const fs = require('node:fs')
const path = require('node:path')

;(async () => {
  const browser = await chromium.launch({executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless:true})
  try {
    const page = await browser.newPage()
    await page.setContent('<canvas id="canvas"></canvas>')
    await page.addScriptTag({path:path.resolve(__dirname,'../src/head.js')})
    for (const [prefix,mode,cols,scale] of [['face','portrait',1,5],['display','moods',5,1.1],['moods','moods',4,1.8],['motion','motion',4,1.6],['tilt','tilt',4,1.7]]) {
      const {url, stats} = await page.evaluate(({mode,cols,scale}) => {
        const c = document.querySelector('#canvas')
        const ctx = c.getContext('2d')
        const dim = mode==='tilt' ? [252,330] : mode === 'portrait' || mode === 'motion' ? [205,300] : [190,222]
        const moods = 'neutral happy laugh surprised annoyed sleep wink curious smug sad'.split(' ')
        const scenes = mode === 'portrait' ? [{mood:'neutral', wind:.6, t:3.14}]
          : mode === 'moods' ? moods.map((mood,k) => ({t:k*3.1+.4, mood, wind:.35, blink:0,lookX:k%2?-.4:.5, lookY:k%3?.3:-.2}))
          : mode === 'tilt' ? Array.from({length:8},(_,k)=>({t:5.2+k*.35, mood:moods[k], tilt:[-.55,-.25,.25,.6][k%4], wind:k<4?0:1, blink:0}))
          : Array.from({length:8},(_,k)=>({t:k*.5+3, mood:'neutral', wind:k/7, blink:k<4?k/4:0, lookX:k%2?1:-1,lookY:k%4<2?-1:1}))
        c.width = cols*dim[0]*scale
        c.height = Math.ceil(scenes.length/cols)*dim[1]*scale
        ctx.scale(scale,scale)
        const stats=[]
        scenes.forEach((s,i) => {
           ctx.save()
           const [w,h]=dim
           ctx.translate(w*(i%cols),h*Math.floor(i/cols))
           const grad=ctx.createLinearGradient(0,0,0,h)
           grad.addColorStop(0,(i%3===0?'#62b9ce':i%3===1?'#39234e':'#f6bb95'))
           grad.addColorStop(1,(i%3===0?'#fdf7d4':i%3===1?'#d07892':'#ffe6c4'))
           ctx.fillStyle=grad
           ctx.fillRect(0,0,w,h)
           ctx.clip(new Path2D('M0 0H'+w+'V'+h+'H0Z'))
           ctx.translate(w*.57,mode==='tilt'?125:110)
           if (s.tilt) ctx.rotate(s.tilt)
           const start = performance.now()
           drawHairBack(ctx,s.t,s)
           if(mode!=='tilt'){
           ctx.lineWidth=1.8
           ctx.fillStyle='#ffdbbe'
           ctx.strokeStyle='#46233b'
           const neck=new Path2D('M-16 30 L-16 61 C-21 72-52 57-58 88 L-60 200 H 59 Q 73 66 27 66 Q 9 63 12 40 Z')
           ctx.fill(neck)
           ctx.stroke(neck)
           ctx.fillStyle='#ed9b86'
           ctx.fill(new Path2D('M-15 33 L-15 61 L11 48 L11 36Z'))
           ctx.fillStyle='#ef3c35'
           const robe=new Path2D('M-68 100 L-40 67 L 23 98 L 30 65 L 56 78 L72 200 H-70Z')
           ctx.fill(robe)
           ctx.stroke(robe)}
           drawHead(ctx,s.t,s)
           stats.push(performance.now()-start)
           ctx.restore()
        })
        return {url:c.toDataURL(),stats}
      },{mode,cols,scale})
      fs.writeFileSync(path.resolve(__dirname,'head-'+prefix+'.png'),Buffer.from(url.split(',')[1],'base64'))
      console.log(prefix,stats)
    }
  } finally { await browser.close() }
})().catch(err=>{console.error(err);process.exit(1)})
