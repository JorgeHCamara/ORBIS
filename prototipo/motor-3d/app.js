'use strict'
;(async()=>{
 const $=s=>document.querySelector(s)
 const canvas=$('canvas'),msg=$('#status'),play=$('#play'),slider=$('input')
 const next=()=>new Promise(r=>requestAnimationFrame(r))
 const auto=new URLSearchParams(location.search).has('ensaio')
 const start=performance.now()
 const scene=await motorORBIS(canvas,window.ORBIS_GEO)
 const {gl,draw}=scene
 const debug=gl.getExtension('WEBGL_debug_renderer_info')
 scene.renderer=debug?gl.getParameter(debug.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)
 const frame=()=>{const b=new Uint8Array(4);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,b)}
 let t=0,active=!auto,busy=false,last=0
 function status(s){msg.textContent=s}
 function show(){
   draw(t);slider.value=t;$('output').textContent=t.toFixed(2).replace('.',',')+' s'
   play.textContent=active?'Pausar':t>=7?'Rever':'Assistir'
 }
 function tick(now){
   if(active&&!busy){
     t=last?Math.min(7,t+(now-last)*.001):t
     if(t>=7)active=false
     show()
   }
   last=now
   if(!auto)requestAnimationFrame(tick)
 }
 function toggle(){if(busy)return;if(t>=7)t=0;active=!active;last=0;show()}
 function seek(v){if(busy)return;active=false;t=Math.max(0,Math.min(7,v));show()}
 function lock(value){busy=value;document.querySelectorAll('button,input,select').forEach(c=>c.disabled=value)}
 play.onclick=canvas.onclick=toggle
 slider.oninput=()=>seek(Number(slider.value))
 $('#wide').onclick=()=>canvas.requestFullscreen()
 document.addEventListener('keydown',e=>{
   if(busy||e.target.matches('select,button,input'))return
   if(e.key===' '){e.preventDefault();toggle()}
   if(e.key==='ArrowRight'||e.key==='ArrowLeft')seek(t+(e.key==='ArrowRight'?1:-1)/30)
 })
 async function measure(){
   lock(true);const old=active;active=false
   try{
     status('Medindo quadros em 1080p…')
     for(let i=0;i<20;i++){draw(i/20);await next()}
     frame()
     let prev=await next(),times=[]
     const first=prev
     for(let j=0;j<420;j++){draw(j/60);const now=await next();times.push(now-prev);prev=now}
     frame()
     const realtime=420000/(prev-first)
     const duration=performance.now()
     // Barreira a cada quadro para medir trabalho concluído na GPU.
     for(let i=0;i<210;i++){draw(i/30);frame()}
     const ms=performance.now()-duration
     times.sort((a,b)=>a-b)
     if(gl.getError()!==gl.NO_ERROR || gl.isContextLost())throw Error('Falha no teste WebGL')
     const data={width:canvas.width,height:canvas.height,initMs:readyMs,frames:210,renderMs:ms,renderFps:210000/ms,rafFps:realtime,p50:times[210],p95:times[398],intervalsOver25:times.filter(v=>v>25).length}
     status(realtime.toFixed(1)+' fps na tela · '+(210000/ms).toFixed(1)+' fps na renderização')
     return data
   }finally{lock(false);active=old;last=0;show()}
 }
 async function exportMovie(width=1920,fps=30){
   const prev=active;active=false;lock(true)
   try{
     const begin=performance.now()
     canvas.width=width;canvas.height=width*9/16
     const movie=await exportarMP4({canvas,render:draw,width,height:canvas.height,fps,frames:7*fps,progress:f=>status('Exportando '+Math.round(f*100)+'%')})
     scene.exportTime=performance.now()-begin
     status('MP4 pronto em '+(scene.exportTime/1000).toFixed(1)+' s')
     return movie
   }finally{canvas.width=1920;canvas.height=1080;lock(false);active=prev;last=0;show()}
 }
 $('#save').onclick=async()=>{
   try{
     const [width,fps]=$('#format').value.split('/').map(Number)
     const blob=await exportMovie(width,fps)
     const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=(canvas.dataset.file||'orbis-amapa')+'-'+width+'-'+fps+'.mp4';a.click()
     setTimeout(()=>URL.revokeObjectURL(a.href),30000)
   }catch(e){status('Falha ao exportar. '+e.message)}
 }
 $('#test').onclick=()=>measure().catch(e=>status(e.message))
 canvas.addEventListener('webglcontextlost',()=>{active=false;status('Contexto gráfico perdido. Recarregue a página.')})
 window.orbis=Object.assign(scene,{measure,export:exportMovie})
 show();frame()
 if(gl.getError()!==gl.NO_ERROR)throw Error('Erro no primeiro quadro WebGL')
 const readyMs=performance.now()-start
 status('WebGL 2   ·   1920 × 1080   ·   7 segundos')
 window.orbisReady=true
 if(!auto)requestAnimationFrame(tick)
})().catch(e=>{window.orbisError=e.message;document.querySelector('#status').textContent=e.message;console.error(e)})