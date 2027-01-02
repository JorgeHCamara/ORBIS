// Projeta as trajetórias anteriores à rasterização, no relógio do filme.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path')
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8')
const report={}
function view(n,idx,test){
 const s={TEMPOS:JSON.parse(read('filme/'+String(n).padStart(2,'0')+'/tempo.json'))}
 s.window=s;vm.createContext(s)
 for(const f of ['motor/motor.js','motor/frente.js','motor/cartografia.js','cenas/cap'+String(n).padStart(2,'0')+'.js'])vm.runInContext(read(f),s)
 const api={...s.ORBIS.cine}, noop=()=>{}
 const strokes=[],points=[],labels=[]
 for(const k of ['title','mark','pin','tag','tinted','lat','big','line','text','dot','ruler','geo','oceans','front'])api[k]=noop
 api.tag=(c,str)=>labels.push(str)
 api.fade=(c,k,fn)=>{if(k>0)fn()}
 api.trace=(c,g,fn,p)=>strokes.push(fn(p))
 api.beacon=(c,x,y)=>points.push([x,y])
 const shots=s.sequencia(api),shot=shots.at(idx),j=shots.indexOf(shot)
 const stop=shots[j+1]?.start??s.TEMPOS.duration
 const rows=[]
 for(let i=Math.ceil(shot.start*30);i<Math.round(stop*30);i++){
   const t=Math.min(i/30,j===shots.length-1?s.TEMPOS.cues.at(-1).end:Infinity)
   const u=t-shot.start,p=u/(stop-shot.start),o={u,t,p}
   const g=shot.params(o)[1]
   g.point=(l,a)=>[l,a,1]
   strokes.length=points.length=labels.length=0
   shot.overlay({save:noop,restore:noop,translate:noop,setLineDash:noop,strokeRect:noop},o,g)
   rows.push({...o,g,strokes:[...strokes],points:[...points],labels:[...labels]})
 }
 const out=test(rows,api)
 report[n+'-'+j]={amostras:rows.length,...out}
}
function check(rows,inc){
  assert(rows.length>1)
  for(let i=1;i<rows.length;i++)assert((rows[i]-rows[i-1])*inc>=-1e-8)
}
view(2,0,(rows,api)=>{
 const fold=rows.filter(r=>r.t<api.t(5)).map(r=>r.g.k)
 check(fold,1);assert.equal(Math.max(...fold),1)
 return {pinos_no_polo:true}
})
view(2,1,(rows,api)=>{
 const a=rows.filter(o=>o.t>=api.t(9)).map(o=>o.strokes.at(-1))
 check(a.map(q=>q[0]),1)
 assert(a.every(q=>q[1]===-60));assert.equal(a.at(-1)[0],240)
 return {volta_para_leste:360}
})
view(2,2,rows=>{
 const h=rows.map(o=>o.strokes[0][0]);check(h,1);assert.equal(h.at(-1),-77.15)
 return {parada_quebec:h.at(-1)}
})
for(const n of [3,4])view(n,-1,rows=>{
 const a=rows.map(o=>o.strokes[0][1]);check(a,-1)
 assert.equal(a.filter((v,i)=>i&&v< -60&&a[i-1]>=-60).length,1)
 return {sentido:'sul',cruzamentos:1}
})
view(5,-1,rows=>{
 const h=rows.map(o=>o.strokes[0][0]);check(h,1)
 assert(Math.abs(h.at(-1)-210.57)<.0001)
 return {sentido:'leste',taiti:h.at(-1)-360}
})
view(9,-1,rows=>{
 const a=rows.map(o=>o.points[0][1]);check(a,-1)
 assert(a.every(v=>v> -60));assert(Math.abs(a.at(-1)+58+40/60)<1e-6)
 return {sentido:'sul',ate_o_paralelo_km:Math.round((60+a.at(-1))*111)}
})
const ctx={window:{}};vm.runInNewContext(read('motor/frente.js'),ctx)
const f=ctx.window.frenteMedia
assert.equal(f.length,360);assert((f[143]+f[144])/2> -54-17/60)
report.frente={norte:Math.max(...f),sul:Math.min(...f),georgia_entre_as_linhas:true}
console.log(JSON.stringify(report,null,2))
