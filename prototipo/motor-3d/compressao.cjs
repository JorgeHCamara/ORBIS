'use strict'
// node compressao.cjs
// Local x264 stress test on two already encoded browser exports. No upload.
// Re-encode every frame before selecting a crop. The intermediate H.264
// elementary streams live in memory and never replace either input.
const {execFileSync}=require('node:child_process')
const {createCanvas,ImageData,GlobalFonts}=require('../../lima/previa/node_modules/@napi-rs/canvas')
const fs=require('node:fs'), path=require('node:path')
const out=path.join(__dirname,'saida')
const FPS=30, N=210, FRAME=Math.round(3.95*FPS)
const PW=750, PH=500
const options={windowsHide:true,maxBuffer:48*1024*1024}
const run=(args,input)=>execFileSync('ffmpeg',['-nostdin','-v','error','-xerror',
  '-filter_threads','1',...args],{...options,input})
const decimal=(n,d=2)=>n.toFixed(d).replace('.',',')

function compress(scale,rate){
  const file=path.join(out,'orbis-'+(1920*scale)+'-30.mp4')
  const {streams:[v]}=JSON.parse(execFileSync('ffprobe',['-v','error','-select_streams','v:0',
    '-show_streams','-of','json',file],options))
  if(v.width!==1920*scale || v.height!==1080*scale || +v.nb_frames!==N ||
      Math.abs(+v.duration-N/FPS)>.001 || v.avg_frame_rate!=='30/1')
    throw Error('Formato ou duração inesperada em '+file)
  console.log('H.264',v.width,'×',v.height,rate,'Mb/s')
  const bitstream=run(['-threads','1','-i',file,'-map','0:v:0','-an','-frames:v',String(N),
    '-c:v','libx264','-threads','2','-preset','veryfast','-pix_fmt','yuv420p',
    '-b:v',rate+'M','-maxrate',rate+'M','-bufsize',rate*2+'M',
    '-g',String(N),'-sc_threshold','0','-x264-params','sync-lookahead=0:aud=1',
    '-colorspace','bt709','-color_range','tv','-f','h264','pipe:1'])
  // AUD NAL units identify encoded pictures independently of the selected crop.
  const aud=Buffer.from([0,0,1,9])
  let i=-1,count=0
  while((i=bitstream.indexOf(aud,i+1))!==-1)count++
  if(count!==N)throw Error('Quantidade de quadros inesperada '+count)
  const crop=[600,400,862,96].map(x=>x*scale).join(':')
  const filters=['select=eq(n\\,'+FRAME+')','setpts=PTS-STARTPTS','crop='+crop,
    'scale='+PW+':'+PH+':flags=lanczos:in_color_matrix=bt709:in_range=tv:out_range=full',
    'format=rgba'].join(',')
  const raw=run(['-threads','2','-f','h264','-r',String(FPS),'-i','pipe:0','-an','-vf',filters,
    '-fps_mode','passthrough','-threads','1','-f','rawvideo','pipe:1'],bitstream)
  if(raw.length!==PW*PH*4)throw Error('Recorte incompleto')
  const measured=bitstream.length*8*FPS/(N*1e6)
  console.log(count,'quadros, média de',decimal(measured),'Mb/s')
  return {raw,scale,rate,measured}
}

function poster(panels){
  for(const [name,font] of [['Plex','IBMPlexMono-Medium.ttf'],['Inter','Inter-Variable.ttf'],
    ['Cormorant','CormorantGaramond.ttf']]){
    const file=path.resolve(__dirname,'../../010-orbis-video/assets/fontes',font)
    if(!GlobalFonts.registerFromPath(file,name))throw Error(file)
  }
  const canvas=createCanvas(1600,900), c=canvas.getContext('2d')
  const cream='#fff0ce',ice='#bad5e2',red='#f05c47',line='#435b6c'
  const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
  const text=(s,x,y,z,col=cream,font='Plex',weight=500,right=false)=>{
    c.font=weight+' '+z+'px "'+font+'"'
    c.fillStyle=col
    c.textAlign=right?'right':'left'
    c.fillText(s,x,y)
  }
  const bg=c.createLinearGradient(0,0,0,900)
  bg.addColorStop(0,'#0c2236');bg.addColorStop(1,'#071525')
  rect(0,0,1600,900,bg)
  text('O R B I S',40,58,28,cream,'Inter',700)
  text('·',190,58,32,red)
  text('A M A P Á',226,58,25,ice)
  text('H.264   /   30 fps   /   7 s',1560,58,23,ice,'Plex',500,true)
  rect(40,83,1520,2,line);rect(40,82,75,4,red)
  text('Teste local de compressão',40,158,68,cream,'Cormorant',700)
  text('Rio Oiapoque   ·   '+decimal(FRAME/FPS)+' s',1560,150,27,ice,'Inter',500,true)
  panels.forEach(({raw,scale,rate,measured},i)=>{
    const x=40+i*(PW+20)
    text(i?'4K':'1080p',x,224,35,cream,'Inter',600)
    text('Alvo de '+rate+' Mb/s',x+PW,221,26,ice,'Plex',500,true)
    rect(x-1,246,PW+2,PH+2,line)
    c.putImageData(new ImageData(new Uint8ClampedArray(raw.buffer,raw.byteOffset,raw.byteLength),PW,PH),x,247)
    text('Recorte de '+600*scale+' × '+400*scale,x,791,22,ice)
    text('Média de '+decimal(measured)+' Mb/s',x+PW,791,22,ice,'Plex',500,true)
  })
  rect(40,821,1520,2,line)
  text('Mesmo trecho do mapa, na mesma escala. Cada vídeo foi recomprimido em uma passagem.',40,873,25,cream,'Inter')
  const file=path.join(out,'compressao.jpg')
  fs.writeFileSync(file,canvas.toBuffer('image/jpeg',96))
  console.log(file,fs.statSync(file).size,'bytes')
}

if(require.main===module)poster([compress(1,5),compress(2,18)])
