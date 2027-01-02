'use strict'
// Capa comum às duas versões de título. Executar com node capa.cjs.
// As duas metades vêm do mesmo desenho polar, copiado pixel a pixel.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const {spawn}=require('node:child_process'),{once}=require('node:events')

async function arte(src,inter){
  const font=await new FontFace('Inter', 'url('+inter+')',{weight:'100 900'}).load()
  document.fonts.add(font)
  const atlas=new Image();atlas.src=src;await atlas.decode()
  const W=1920,H=1080
  const canvas=(width,height)=>Object.assign(document.createElement('canvas'),{width,height})
  const scene=canvas(3840,2160),out=canvas(W,H),c=out.getContext('2d',{alpha:false})
  // O atlas preparado traz uma quadrícula gravada a cada 10°. Suavizar os
  // traços com as duas amostras vizinhas para eliminar também a linha de 60° S.
  const map=canvas(atlas.width,atlas.height),g=map.getContext('2d')
  g.drawImage(atlas,0,0)
  const pixels=g.getImageData(0,0,map.width,map.height),data=pixels.data
  const pitch=map.width/36
  function interpolate(pos,step){
    for(let d=-1;d<=1;d++)for(let i=0;i<3;i++)
      data[pos+d*step+i]=(data[pos-2*step+i]*(2-d)+data[pos+2*step+i]*(2+d))*.25
  }
  for(let y=pitch;y<map.height;y+=pitch)
    for(let x=0;x<map.width;x++)interpolate(4*(x+y*map.width),4*map.width)
  for(let x=pitch;x<map.width;x+=pitch)
    for(let y=0;y<map.height;y++)interpolate(4*(x+y*map.width),4)
  g.putImageData(pixels,0,0)
  const half=canvas(960,H),a=half.getContext('2d')
  const globe=window.criarGlobo(scene,map)
  const radius=633,cy=660,cx=480
  globe(0,{x:960,y:cy,r:radius,lon:34,lat:-90,amount:0})
  a.imageSmoothingEnabled=true;a.imageSmoothingQuality='high'
  a.filter='saturate(124%) contrast(104%) brightness(99%)'
  a.drawImage(scene,960,0,1920,2160,0,0,960,H)
  const navy='#041224',cream='#ffefd2',gold='#ffbd39'
  function grad(x,y,u,v,...stops){
    const g=c.createLinearGradient(x,y,u,v)
    stops.forEach((k,i)=>g.addColorStop(i/(stops.length-1),k))
    return g
  }
  for(const x of [0,960]){
    c.drawImage(half,x,0)
    c.fillStyle=grad(x,0,x,402,'#020d1dfe','#031328e8','#05162994','#05152600')
    c.fillRect(x,0,960,402)
    c.fillStyle=grad(0,794,0,1080,'#020d2000','#010c22ad','#010918fa')
    c.fillRect(x,794,960,286)
    c.fillStyle=grad(x,0,x+960,0,'#021329a9','#02132900','#02132900','#02132900','#021329a9')
    c.fillRect(x,0,960,H)
  }
  c.fillStyle=grad(0,199,0,1080,'#ffedd100','#ffedd1bd','#ffedd1cc','#ffedd166')
  c.fillRect(957,208,6,872)
  function shadow(color,blur,x,y){
    c.shadowColor=color;c.shadowBlur=blur;c.shadowOffsetX=x;c.shadowOffsetY=y
  }
  function type(txt,x,y,height,width,paint,stroke,weight,thickness,tracking){
    c.save()
    c.translate(x,y)
    c.font=weight+' 240px Inter';c.letterSpacing=tracking+'px'
    c.lineJoin='round';c.textAlign='center';c.textBaseline='alphabetic'
    const b=c.measureText(txt)
    c.scale(width/b.width,height/b.actualBoundingBoxAscent)
    c.strokeStyle=stroke;c.lineWidth=thickness
    shadow('#000715de',21,1,11);c.strokeText(txt,0,0)
    shadow('transparent',0,0,0);c.fillStyle=paint;c.fillText(txt,0,0)
    c.restore()
  }
  // O nome acompanha o espaço no mar. A composição dispensa linhas de latitude.
  const name='OCEANO DO SUL',r=304
  c.save()
  c.font='900 84px Inter';c.textAlign='center';c.lineJoin='round'
  const widths=[...name].map(ch=>c.measureText(ch).width+(ch===' '?17:2))
  let offset=-.5*widths.reduce((s,d)=>s+d,0)
  const tscale=2.35*r/(-2*offset)
  for(let pass=0;pass<2;pass++){
    let s=offset
    for(let i=0;i<name.length;i++){
      c.save();c.translate(cx,cy)
      c.rotate(tscale*(s+.5*widths[i])/r)
      c.translate(0,-r);c.scale(tscale,1.147)
      if(!pass){
        shadow('#010913ef',20,0,5)
        c.lineWidth=13;c.strokeStyle='#05172b';c.strokeText(name[i],0,0)
      }else{
        c.fillStyle=cream;c.fillText(name[i],0,0)
      }
      c.restore()
      s+=widths[i]
    }
  }
  c.restore()
  // Uma seta editorial liga o nome à posição em que ele deixa de aparecer.
  c.save()
  c.translate(0,-29)
  const arrow=new Path2D('M 819 438 Q 1018 272 1263 354 L 1251 295 L 1400 409 L 1202 460 L 1239 404 Q 1038 321 819 438 Z')
  c.lineJoin='round';c.lineWidth=17;c.strokeStyle=navy
  shadow('#020816',22,0,9);c.stroke(arrow)
  shadow('transparent',0,0,0);c.fillStyle=grad(0,316,0,450,'#ff6b35','#ff351b','#c51921')
  c.fill(arrow);c.restore()
  type('SUMIU',872,229,196,902,cream,navy,900,14,-6)
  type('?',1413,229,196,158,gold,navy,900,14,-6)
  for(const [x,year] of [[480,'1937'],[1440,'1953']]){
    type(year,x,1025,124,402,year==='1937'?gold:cream,navy,900,18,-3)
  }
  const jpeg=out.toDataURL('image/jpeg',.964)
  return jpeg.split(',')[1]
}

// Chrome isolado. Atlas, código e fonte são transferidos pelo pipe local e a aba fica em branco.
async function main(){
  const exe=[process.env.CHROME_BIN,'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/usr/bin/google-chrome',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(x=>x&&fs.existsSync(x))
  if(!exe)throw Error('Defina CHROME_BIN')
  const read=file=>fs.readFileSync(path.resolve(__dirname,file))
  const atlas='data:image/png;base64,'+read('previa/atlas.png').toString('base64')
  const inter='data:font/ttf;base64,'+read('../../010-orbis-video/assets/fontes/Inter-Variable.ttf').toString('base64')
  const globe=read('motor/globo.js').toString('utf8')
  const profile=fs.mkdtempSync(path.join(os.tmpdir(),'orbis-capa-'))
  const args=['--headless=new','--no-first-run','--disable-extensions','--disable-background-networking',
    '--disable-default-apps','--disable-sync','--disable-component-update','--remote-debugging-pipe','--enable-gpu',
    '--user-data-dir='+profile]
  if(process.platform==='win32')args.push('--use-angle=d3d11')
  const child=spawn(exe,[...args,'about:blank'],{stdio:['ignore','ignore','ignore','pipe','pipe'],windowsHide:true})
  let sessionId,seq=0,buf=''
  const pending=new Map(),closed=once(child,'exit')
  child.on('exit',code=>{for(const v of pending.values())v.reject(Error('Chrome encerrado ('+code+')'))})
  child.stdio[4].setEncoding('utf8')
  child.stdio[4].on('data',d=>{
    buf+=d;let i
    while((i=buf.indexOf('\0'))>=0){
      const msg=JSON.parse(buf.slice(0,i));buf=buf.slice(i+1)
      const v=pending.get(msg.id)
      if(v){pending.delete(msg.id);msg.error?v.reject(Error(msg.error.message)):v.resolve(msg.result)}
    }
  })
  const send=(method,params={},attach=true)=>new Promise((resolve,reject)=>{
    const id=++seq;pending.set(id,{resolve,reject})
    child.stdio[3].write(JSON.stringify({id,method,params,sessionId:attach?sessionId:undefined})+'\0')
  })
  try{
    const page=(await send('Target.getTargets')).targetInfos.find(a=>a.type==='page')
    sessionId=(await send('Target.attachToTarget',{targetId:page.targetId,flatten:true})).sessionId
    const expression=globe+'\n;('+arte.toString()+')('+JSON.stringify(atlas)+','+JSON.stringify(inter)+')'
    const result=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true})
    if(result.exceptionDetails)throw Error(result.exceptionDetails.exception?.description||result.exceptionDetails.text)
    const jpeg=Buffer.from(result.result.value,'base64')
    if(jpeg.length>=2000000||jpeg.length<50000||jpeg.readUInt16BE(0)!==0xffd8)throw Error('JPEG inválido ou fora do tamanho')
    const file=path.join(__dirname,'filme','capa.jpg')
    fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,jpeg)
    console.log(file,jpeg.length,'bytes')
  }finally{
    if(child.exitCode===null){try{await send('Browser.close',{},false)}catch{};await closed}
    if(path.dirname(profile)===path.resolve(os.tmpdir())&&/^orbis-capa-[a-z0-9]{6}$/i.test(path.basename(profile)))
      fs.rmSync(profile,{force:true,recursive:true,maxRetries:3,retryDelay:100})
  }
}
main().catch(err=>{console.error(err);process.exitCode=1})

