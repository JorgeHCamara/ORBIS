'use strict'
// Decodifica todos os quadros em ordem de apresentação. Exige uma pista e PTS uniformes.
const path=require('node:path'), {execFileSync}=require('node:child_process')
const vila=process.argv[2]==='vila'
if(vila)process.argv.splice(2,1)
const files={'atual':[1920,30],'orbis-1920-30':[1920,30],'orbis-1920-60':[1920,60],'orbis-3840-30':[3840,30],'comparacao':[1920,30]}
for(const name of process.argv.length>2?process.argv.slice(2):vila?['atual','orbis-1920-30','comparacao']:Object.keys(files)){
 const [width,fps]=files[name]
 const pathMP4=path.join(__dirname,vila?'vila/saida':'saida',name+'.mp4')
 const lines=execFileSync('ffprobe',['-v','error','-threads','3','-show_entries',
  'stream=codec_name,width,height,avg_frame_rate,time_base,duration,pix_fmt:frame=pts',
  '-of','json',pathMP4],{encoding:'utf8',windowsHide:true})
 const {streams,frames}=JSON.parse(lines),v=streams[0]
 if(streams.length!==1 || v.codec_name!=='h264' || v.width!==width || v.height!==width*9/16 ||
    v.avg_frame_rate!==fps+'/1' || Number(v.duration)!==7 || !['yuv420p','yuvj420p'].includes(v.pix_fmt) || frames.length!==fps*7)
    throw Error('Trilha inesperada em '+name+' '+JSON.stringify(v)+' quadros '+frames.length)
 const [a,b]=v.time_base.split('/').map(Number)
 for(const [i,f] of frames.entries())if(f.pts*a*fps!==i*b)throw Error('PTS irregular em '+name+' no quadro '+i)
 console.log(name,frames.length,'quadros',fps,'fps',v.duration,'s',v.pix_fmt,'PTS regulares')
}