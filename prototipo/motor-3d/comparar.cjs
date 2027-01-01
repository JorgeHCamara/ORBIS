'use strict'
// node comparar.cjs — run after referencia.cjs and ensaio.cjs export 1920 30.
// This offline composition step is separate from the browser demo.
const fs = require('node:fs')
const path = require('node:path')
const {execFileSync} = require('node:child_process')
const {createCanvas,GlobalFonts} = require('../../lima/previa/node_modules/@napi-rs/canvas')

const vila=process.argv[2]==='vila'
const out = path.join(__dirname,vila?'vila/saida':'saida')
const local = name => path.join(out,name)
const W=1920, H=1080, FPS=30, COUNT=210, POSTER=vila?119:186
const panels=[48,976], top=268, pw=896, ph=504
const opts={windowsHide:true, maxBuffer:4*1024*1024}
const read = name => JSON.parse(fs.readFileSync(local(name),'utf8'))
const seconds = ms => (ms/1000).toFixed(2).replace('.',',')+' s'
const navy='#071525', cream='#fff0ce', red='#f05c47', ice='#bad5e2', rule='#42596a'

function board(cpuMs,webMs){
  for(const [family,file] of [['Inter','Inter-Variable.ttf'],['Cormorant','CormorantGaramond.ttf'],
    ['Plex','IBMPlexMono-Medium.ttf']]){
    const location=path.resolve(__dirname,'../../010-orbis-video/assets/fontes',file)
    if(!GlobalFonts.registerFromPath(location,family))throw Error(file)
  }
  const canvas=createCanvas(W,H), c=canvas.getContext('2d')
  function text(str,x,y,size,color=cream,font='Inter',weight=500,align='left'){
    c.font=weight+' '+size+'px "'+font+'"'
    c.textBaseline='alphabetic'
    c.textAlign=align
    c.fillStyle=color
    c.fillText(str,x,y)
  }
  function line(x,y,toX,toY,stroke,width=2){
    c.beginPath(); c.moveTo(x,y); c.lineTo(toX,toY)
    c.strokeStyle=stroke; c.lineWidth=width; c.stroke()
  }
  const bg=c.createLinearGradient(0,0,0,H)
  bg.addColorStop(0,'#0c2236'); bg.addColorStop(.61,navy); bg.addColorStop(1,'#08192a')
  c.fillStyle=bg; c.fillRect(0,0,W,H)

  // A small globe drawn as latitude and longitude arcs.
  c.save(); c.translate(73,66); c.rotate(-.31)
  c.lineWidth=2; c.strokeStyle=cream
  for(const r of [24,11]){
    c.beginPath(); c.ellipse(0,0,r,24,0,0,Math.PI*2); c.stroke()
  }
  line(-24,0,24,0,cream)
  c.beginPath(); c.arc(17,-17,6,0,Math.PI*2); c.fillStyle=red; c.fill()
  c.restore()
  text('O R B I S',117,78,33,cream,'Inter',700)
  text('·',292,78,34,red,'Plex')
  text('A M A P Á',335,77,29,ice,'Plex')
  if(vila)text('Vila do Amapá    /    Maio de 1895',1872,77,32,cream,'Inter',500,'right')
  else {
  text('Oiapoque',1625,77,32,cream,'Inter',500,'right')
  line(1648,66,1700,66,red,3)
  line(1688,54,1700,66,red,3); line(1688,78,1700,66,red,3)
  text('Araguari',1721,77,32)
  }
  line(48,126,W-48,126,rule); line(48,126,131,126,red,5)

  for(let i=0;i<2;i++){
    const x=panels[i]
    text([vila?'Cena atual':'Mapa atual','Protótipo 3D'][i],x,222,80,cream,'Cormorant',700)
    text(['CPU · Canvas + x264','WebGL 2 + WebCodecs'][i],x+pw,215,26,ice,'Plex',500,'right')
    c.save(); c.shadowColor='#01091199'; c.shadowBlur=19; c.shadowOffsetY=10
    c.fillStyle='#5c7181'; c.fillRect(x-2,top-2,pw+4,ph+4); c.restore()
    line(x,865,x+58,865,red,5)
    text('TEMPO DE EXPORTAÇÃO',x+79,875,27,ice,'Plex')
    text(seconds([cpuMs,webMs][i]),x+pw,888,68,cream,'Inter',600,'right')
  }
  line(48,955,W-48,955,rule)
  text('Intel Core i5-11400H  /  GeForce GTX 1650',48,1029,26,ice,'Plex')
  text('1920 × 1080   ·   30 fps   ·   7 s',W-48,1029,26,ice,'Plex',500,'right')
  return canvas.toBuffer('image/png')
}

function probe(file){
  return JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-of','json',file],opts)).streams
}

function check(file,silent=false){
  const streams=probe(file),v=streams.find(s=>s.codec_type==='video')
  if(!v || v.width!==W || v.height!==H || +v.nb_frames!==COUNT ||
     Math.abs(+v.duration-COUNT/FPS)>.001 || (silent && (streams.length!==1 || v.codec_name!=='h264' ||
     v.pix_fmt!=='yuv420p' || v.avg_frame_rate!=='30/1'))) throw Error('Vídeo incompatível — '+file)
}

function compose(left,right,background,dest,poster=false){
  // Match by frame index, including MP4s with different clock time bases.
  const n=poster ? 1 : COUNT
  const normalize='setsar=1,settb=1/30,setpts=N,format=yuv420p'
  const panel='scale='+pw+':'+ph+':flags=lanczos:out_color_matrix=bt709:out_range=tv,'+normalize
  const filter=[
    '[0:v]'+panel+'[a]', '[1:v]'+panel+'[b]',
    '[2:v]scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,'+
      'loop=loop='+(n-1)+':size=1:start=0,'+normalize+'[base]',
    '[base][a]overlay='+panels[0]+':'+top+':shortest=1[first]',
    '[first][b]overlay='+panels[1]+':'+top+':shortest=1[v]'
  ].join(';')
  const seek=poster?['-ss',String(POSTER/FPS)]:[]
  const codec=poster
    ? ['-c:v','mjpeg','-threads','1','-q:v','2','-update','1']
    : ['-c:v','libx264','-threads','3','-preset','medium','-crf','17','-maxrate',vila?(process.env.ORBIS_ALTA?'12M':'2650k'):'2360k',
       '-bufsize',vila?(process.env.ORBIS_ALTA?'14M':'2900k'):'2400k','-pix_fmt','yuv420p','-color_range','tv','-colorspace','bt709',
       '-color_trc','bt709','-color_primaries','bt709','-video_track_timescale','30000',
       '-movflags','+faststart']
  execFileSync('ffmpeg',['-hide_banner','-v','error','-nostdin','-xerror','-y',
    '-filter_complex_threads',poster?'1':'2',
    '-threads','2',...seek,'-i',left,'-threads','2',...seek,'-i',right,
    '-framerate','30','-f','image2pipe','-c:v','png','-i','pipe:0',
    '-filter_complex',filter,'-map','[v]','-an','-r','30','-frames:v',String(n),
    ...codec,dest],{...opts,input:background})
}

function main(){
  const left=local('atual.mp4'), right=local('orbis-1920-30.mp4')
  const cpu=read('atual.json').encoded.wall_ms, web=read('orbis-1920-30.json').ms
  if(![cpu,web].every(v=>Number.isFinite(v)&&v>0))throw Error('Tempos de exportação inválidos')
  check(left); check(right)
  const background=board(cpu,web)
  const poster=local('comparacao.jpg'), clip=local(vila&&process.env.ORBIS_ALTA?'comparacao-hq.mp4':'comparacao.mp4')
  compose(left,right,background,poster,true)
  compose(left,right,background,clip)
  check(clip,true)
  console.log({poster,clip,frames:COUNT,fps:FPS,bytes:fs.statSync(clip).size,
    atual:seconds(cpu),prototipo:seconds(web)})
}

module.exports={board,compose}
if(require.main===module)main()