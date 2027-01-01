'use strict'
// Chrome isolated from the user profile. No sockets, no dependencies.
const {spawn}=require('node:child_process'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
const {once}=require('node:events')
const vila=process.argv[2]==='vila'
const root=vila?path.join(__dirname,'vila'):__dirname
if(vila)process.argv.splice(2,1)
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const mode=process.argv[2]||'gpu'
async function main(){
 const exe=process.env.CHROME_BIN||['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/usr/bin/google-chrome','/usr/bin/chromium','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(x=>fs.existsSync(x))
 if(!exe)throw Error('Defina CHROME_BIN')
 const base=path.join(root,'saida')
 fs.mkdirSync(base,{recursive:true})
 const profile=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'orbis-webgl-'))
 const args=['--headless=new','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-background-networking','--disable-sync','--disable-component-update','--disable-default-apps','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows','--remote-debugging-pipe','--enable-gpu','--window-size=1920,1080','--user-data-dir='+profile]
 if(process.platform==='win32')args.push('--use-angle=d3d11')
 if(process.env.ORBIS_LIMIT==='off')args.push('--disable-frame-rate-limit','--disable-gpu-vsync')
 const p=spawn(exe,[...args,'about:blank'],{stdio:['ignore','ignore','pipe','pipe','pipe'],windowsHide:true})
 const pending=new Map()
 let seq=0,buf='',sessionId,err=''
 p.stderr.on('data',d=>err=(err+d).slice(-2000))
 const closed=once(p,'exit')
 p.on('exit',(code)=>{for(let v of pending.values())v.reject(Error('Chrome '+code+' '+err));pending.clear()})
 p.stdio[4].setEncoding('utf8')
 p.stdio[4].on('data',d=>{
  buf+=d;let j
  while((j=buf.indexOf('\0'))>=0){
   let m=JSON.parse(buf.slice(0,j));buf=buf.slice(j+1)
   if(m.method==='Runtime.exceptionThrown')console.error(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text)
   let v=pending.get(m.id)
   if(v){pending.delete(m.id);m.error?v.reject(Error(m.error.message)):v.resolve(m.result)}
  }
 })
 const send=(method,params={},session=true)=>new Promise((resolve,reject)=>{
  let id=++seq
  pending.set(id,{resolve,reject})
  p.stdio[3].write(JSON.stringify({id,method,params,sessionId:session?sessionId:undefined})+'\0')
 })
 async function ev(expression){
  const m=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true,userGesture:true})
  if(m.exceptionDetails)throw Error(m.exceptionDetails.exception?.description||m.exceptionDetails.text)
  return m.result.value
 }
 try{
  const page=(await send('Target.getTargets')).targetInfos.find(x=>x.type==='page')
  sessionId=(await send('Target.attachToTarget',{targetId:page.targetId,flatten:true})).sessionId
  await send('Runtime.enable')
  const gpu=await ev(`(()=>{const c=document.createElement("canvas"),g=c.getContext('webgl2'),e=g?.getExtension('WEBGL_debug_renderer_info');return {renderer:g&&e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):String(g),browser:navigator.userAgent}})()`)
  console.log(JSON.stringify(gpu))
  if(mode==='gpu')return
  await send('Page.navigate',{url:pathToFileURL(path.join(root,mode==='comparar'?'comparar.html':'index.html')).href+'?ensaio'})
  for(let i=0;i<250;i++){
   await sleep(100)
   const state=await ev(mode==='comparar'?"window.comparador?.frame===119?'ok':document.querySelector('#notice')?.textContent||''":"window.orbisReady?'ok':window.orbisError||''")
   if(state==='ok')break
   if(state||i===249)throw Error(state||'Inicialização excedeu 25s')
  }
  if(mode==='comparar'){
    const test=await ev(`(async()=>{
      const p=window.comparador
      const split=document.querySelector("section").style
      const before=p.frame
      p.split(33)
      const done=new Promise(r=>p.v.addEventListener("seeked",r,{once:true}))
      p.seek(32)
      await done
      const frame=p.frame, position=split.getPropertyValue('--pos')
      p.split(100)
      const button=document.querySelector('button[data-n="100"]').getAttribute('aria-pressed')
      const gl=p.scene.gl.getError()
      return {before,frame,position,button,gl}
    })()`)
    console.log(JSON.stringify(test))
    if(test.before!==119||test.frame!==32||test.position!=='33%'||test.button!=='true'||test.gl)throw Error('Comparador fora de sincronia')
    return
  }
  gpu.renderer=await ev('orbis.renderer')
  async function frame(t,tag){
    const url=await ev(`(orbis.draw(${Number(t)}),orbis.canvas.toDataURL('image/png'))`)
    fs.writeFileSync(path.join(base,tag+'.png'),Buffer.from(url.split(',')[1],'base64'))
  }
  if(mode==='provas'){
    for(const arg of process.argv.slice(3))await frame(+arg,'quadro'+Number(arg))
  }else if(mode==='bench'){
    let r=await ev('orbis.measure()')
    Object.assign(r,gpu)
    console.log(JSON.stringify(r))
    fs.writeFileSync(path.join(base,'webgl.json'),JSON.stringify(r,null,2))
  }else if(mode==='export'||mode==='formatos'){
   async function save(w,fps){
    const result=await ev(`orbis.export(${w},${fps}).then(blob=>{window.movie=blob;return {bytes:blob.size,ms:orbis.exportTime}})`)
    let out=path.join(base,'orbis-'+w+'-'+fps)
    console.log(JSON.stringify(result))
    const stream=fs.createWriteStream(out+'.mp4')
    for(let start=0;start<result.bytes;start+=2097152){
      let data=await ev(`new Promise((res,rej)=>{let f=new FileReader();f.onload=()=>res(f.result.split(',')[1]);f.onerror=rej;f.readAsDataURL(movie.slice(${start},${start+2097152}))})`)
      if(!stream.write(Buffer.from(data,'base64')))await once(stream,'drain')
    }
    stream.end();await once(stream,'finish')
    fs.writeFileSync(out+'.json',JSON.stringify({...result,...gpu,width:w,fps},null,2))
   }
   if(mode==='formatos'){
    await save(3840,30)
    await save(1920,60)
   }else await save(Number(process.argv[3]||1920),Number(process.argv[4]||30))
  }else throw Error('gpu | provas [s...] | bench | export [1920|3840] [fps] | formatos | vila comparar')
 }finally{
  if(p.exitCode===null){try{await send('Browser.close',{},false)}catch{};await closed}
  if(path.dirname(profile)===path.resolve(require('node:os').tmpdir())&&/^orbis-webgl-[a-z0-9]{6}$/i.test(path.basename(profile))){
    try{fs.rmSync(profile,{recursive:true,maxRetries:3,retryDelay:120})}catch{console.warn('Perfil de teste temporário em '+profile)}
  }
 }
}
main().catch(e=>{console.error(e);process.exitCode=1})