'use strict'
// node prototipo/motor-3d/referencia.cjs
// Two independent passes: the actual encoder pipeline and a render-only pass
// with pixel readback. Only the two benchmark files in saida/ are published.
const {performance} = require('node:perf_hooks')
const now = () => performance.now()
const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const {spawn,execFileSync} = require('node:child_process')
const {once} = require('node:events')
const {createHash} = require('node:crypto')
const root = path.resolve(__dirname,'../..')
const source = path.join(root,'amapa/previa_v2')
const out = path.join(__dirname,'saida')
const W=1920, H=1080, FPS=30, FIRST=111, END=321, N=END-FIRST
const encoder = ['-v','error','-nostdin','-y','-f','rawvideo','-pix_fmt','rgba',
  '-s','1920x1080','-r','30','-i','pipe:0','-an','-vf',
  'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264',
  '-preset','veryfast','-threads','3','-crf','15','-colorspace','bt709',
  '-color_primaries','bt709','-color_trc','bt709','-video_track_timescale','30000']

function loadMap() {
  const {createCanvas,GlobalFonts}=require(path.join(root,'lima/previa/node_modules/@napi-rs/canvas'))
  const fonts=[['Inter','Inter-Variable.ttf'],['Cormorant','CormorantGaramond.ttf'],
    ['Plex','IBMPlexMono-Medium.ttf']]
  for(const [family,file] of fonts){
    const location=path.join(root,'010-orbis-video/assets/fontes',file)
    if(!GlobalFonts.registerFromPath(location,family))throw Error('Missing font: '+file)
  }
  const T=require(path.join(source,'tempo.json'))
  if(T.fps!==FPS || FIRST/FPS<T.mapa+.17-1e-9 || (END-1)/FPS>=T.mina-.32)
    throw Error('The selected range must contain only the approved map.')
  // mapa.cjs loads tmp/atlas.rgb relative to the working directory on import.
  // Restore cwd before invoking any subprocess or writing any benchmark files.
  const before=process.cwd()
  let mapa
  try{
    process.chdir(source)
    mapa=require(path.join(source,'mapa.cjs'))
  }finally{
    process.chdir(before)
  }
  return function makeRenderer(){
    const canvas=createCanvas(W,H)
    const c=canvas.getContext('2d')
    return function frame(index){
      c.save()
      mapa(c,index/FPS)
      c.restore()
      // Same final vignette as montar.cjs. No caption or editorial layers.
      c.save()
      const vign=c.createRadialGradient(960,494,394,960,494,1200)
      vign.addColorStop(0,'#07142200')
      vign.addColorStop(1,'#07142250')
      c.fillStyle=vign
      c.fillRect(0,0,W,H)
      c.restore()
      return canvas.data()
    }
  }
}

const round = x => +x.toFixed(4)
function stats(ms){
  const sorted=[...ms].sort((a,b)=>a-b)
  const q = f => round(sorted[Math.ceil(f*ms.length)-1])
  const total=ms.reduce((a,b)=>a+b,0)
  return {total_ms:round(total), fps:round(ms.length*1000/total),mean_ms:round(total/ms.length),
    median_ms:q(.5), p95_ms:q(.95),max_ms:q(1),frames_ms:ms.map(round)}
}

async function encode(makeRenderer,filename) {
  const start=now()
  const draw=makeRenderer()
  const ff=spawn('ffmpeg',[...encoder,filename],{cwd:out,windowsHide:true,stdio:['pipe','ignore','inherit']})
  const complete=once(ff,'close')
  let pipeError
  ff.stdin.on('error',e=>{pipeError=e})
  const samples=[]
  let wait=0
  try {
    for(let i=FIRST; i<END; ++i){
      const t0=now()
      const rgba=draw(i)
      samples.push(now()-t0)
      if(rgba.byteLength!==W*H*4)throw Error('Invalid pixel buffer')
      // Keep an independent copy in flight, matching the approved renderer.
      if(!ff.stdin.write(Buffer.from(rgba))){
        const blocked=now()
        await once(ff.stdin,'drain')
        wait+=now()-blocked
      }
      if(pipeError)throw pipeError
    }
    const last=now()
    ff.stdin.end()
    const [code]=await complete
    const wall=now()-start
    if(code!==0 || pipeError)throw pipeError || Error('FFmpeg exited '+code)
    return {wall_ms:round(wall),fps:round(N*1000/wall),drain_ms:round(wait),
      flush_ms:round(wall-(last-start)),draw_and_readback:stats(samples)}
  }catch(e){
    ff.stdin.destroy()
    ff.kill()
    await complete.catch(()=>{})
    throw e
  }
}

function renderOnly(makeRenderer){
  const draw=makeRenderer()
  const samples=[]
  const start=now()
  for(let i=FIRST;i<END;++i){
    const t0=now()
    const pixels=draw(i)
    samples.push(now()-t0)
    if(pixels.byteLength!==W*H*4)throw Error('Invalid pixel buffer')
  }
  return {...stats(samples),wall_ms:round(now()-start)}
}

function command(bin,args){
  return execFileSync(bin,args,{encoding:'utf8',windowsHide:true}).trim()
}
function machine(){
  let gpu=null
  try{
    gpu=command('nvidia-smi',['--query-gpu=name,driver_version,memory.total','--format=csv,noheader'])
  }catch{ /* No GPU is required for the reference renderer. */ }
  return {cpu:os.cpus()[0]?.model,logical_cpus:os.cpus().length,gpu,
    node:process.version,platform:os.platform()+' '+os.release(),ram_GiB:round(os.totalmem()/2**30),
    ffmpeg:command('ffmpeg',['-version']).split(/\r?\n/)[0],
    canvas:require(path.join(root,'lima/previa/node_modules/@napi-rs/canvas/package.json')).version}
}
function verify(file){
  const result=JSON.parse(command('ffprobe',['-v','error','-count_frames','-show_streams',
    '-show_format','-of','json',file]))
  const [v]=result.streams
  if(result.streams.length!==1||v.codec_name!=='h264'||v.width!==W||v.height!==H||
    +v.nb_frames!==N||+v.nb_read_frames!==N||v.avg_frame_rate!=='30/1'||v.start_pts!==0||
    v.duration_ts!==N*1000||v.time_base!=='1/30000'||v.pix_fmt!=='yuv420p'||
    v.color_space!=='bt709'||v.color_range!=='tv'||
    // FFmpeg 9 can omit the optional VUI primaries/transfer fields, matching
    // the approved preview. Reject conflicting fields rather than absent ones.
    (v.color_primaries && v.color_primaries!=='bt709')||
    (v.color_transfer && v.color_transfer!=='bt709'))
    throw Error('Unexpected export '+JSON.stringify(v))
  return {decoded_frames:+v.nb_read_frames,seconds:+v.duration,bytes:+result.format.size,
    codec:v.codec_name,pixel_format:v.pix_fmt,color_space:v.color_space,color_range:v.color_range,
    color_primaries:v.color_primaries??null,color_transfer:v.color_transfer??null,
    fps:v.avg_frame_rate,bit_rate:+v.bit_rate,sha256:createHash('sha256').update(fs.readFileSync(file)).digest('hex')}
}

async function main(){
  const started_at=new Date().toISOString()
  fs.mkdirSync(out,{recursive:true})
  const init=now()
  const makeRenderer=loadMap()
  const setup_ms=round(now()-init)
  const temporary=path.join(out,'atual.pending.mp4')
  const encoded=await encode(makeRenderer,temporary)
  const cold_wall_ms=round(now()-init)
  console.log('Canvas + libx264:',encoded.wall_ms,'ms,',encoded.fps,'fps')
  const render_only=renderOnly(makeRenderer)
  console.log('Canvas + readback:',render_only.total_ms,'ms,',render_only.fps,'fps')
  const output=verify(temporary)
  const report={started_at,engine:'@napi-rs/canvas',source:'amapa/previa_v2/mapa.cjs',
    first_frame:FIRST,last_frame:END-1,frames:N,width:W,height:H,fps:FPS,
    captions:false,audio:false,vignette:true,ffmpeg_args:encoder,
    setup_ms,cold_wall_ms,encoded,render_only,output,machine:machine()}
  fs.renameSync(temporary,path.join(out,'atual.mp4'))
  fs.writeFileSync(path.join(out,'atual.json'),JSON.stringify(report,null,2)+'\n')
  console.log('Verified',output,report.machine)
}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})
