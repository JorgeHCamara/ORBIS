// Motor de cenas ORBIS. Tempo absoluto em segundos, quadros independentes.
'use strict';
window.ORBIS=(()=>{
  const W=1920,H=1080, mix=(a,b,k)=>a+(b-a)*k, sat=k=>Math.max(0,Math.min(1,k))
  const ease=(a,b,t)=>{const k=sat((t-a)/(b-a));return k*k*(3-2*k)}
  const canvas=(w=W,h=H)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
  const marfim='#fff0d0', vermelho='#d84233', azul='#081525'
  function line(c,pts,col,w=2){
    c.beginPath(); pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y))
    c.strokeStyle=col;c.lineWidth=w;c.stroke()
  }
  function font(size,family='Inter',weight=600){return weight+' '+size+'px "'+family+'"'}
  function text(c,s,x,y,size,color=marfim,face='Inter',weight=600,align='center',tracking=0) {
    c.save();c.fillStyle=color;c.textAlign=align;c.textBaseline='middle'
    c.font=font(size,face,weight); c.letterSpacing=tracking+'px'
    c.fillText(s,x,y);c.restore()
  }
  function fade(c,a,fn){
    if(a<=0)return
    c.save();c.globalAlpha*=sat(a);fn();c.restore()
  }
  function dot(c,x,y,r,col){
    c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
  }
  function pin(c,x,y,t,scale=1){
    c.save();c.translate(x,y);c.scale(scale,scale)
    const r=(t*.65)%1
    c.strokeStyle='rgba(253,99,73,'+(.89*(1-r))+')';c.lineWidth=3
    c.beginPath();c.arc(0,0,20+44*r,0,Math.PI*2);c.stroke()
    c.shadowColor='#291612b0';c.shadowBlur=10
    dot(c,0,0,17,marfim);dot(c,0,0,13,vermelho);dot(c,0,0,5,marfim);c.restore()
  }
  function title(c,eyebrow,name,anim,x=95,y=111){
    fade(c,ease(0,.42,anim),()=>{
      const level=ease(0,.85,anim)
      c.translate(x-26*(1-level),y);c.shadowBlur=10;c.shadowColor='#040b13'
      dot(c,10,-6,10,vermelho);dot(c,10,-6,3.5,marfim)
      text(c,eyebrow,39,-4,24,marfim,'Plex',500,'left',3)
      text(c,name,0,60,75,marfim,'Serif',600,'left')
      c.font=font(75,'Serif',600)
      line(c,[[0,108],[level*c.measureText(name).width,108]],'#e9dfc495',1.3)
      line(c,[[0,108],[level*75,108]],'#ec5240',5)
    })
  }
  function subtitles(track,scale){
    let n=0
    const list=track.cues.map(cue=>{
      const words=cue.text.trim().split(/\s+/),timings=track.words.slice(n,n+=words.length)
      if(words.length!==timings.length)throw Error('Legenda fora do áudio')
      let layer=canvas(W*scale,114*scale),c=layer.getContext('2d')
      c.scale(scale,scale)
      let size=52
      c.font=font(size,'Inter',700)
      while(c.measureText(cue.text).width>1630&&size>42)c.font=font(--size,'Inter',700)
      const w=c.measureText(cue.text).width,x=(W-w)/2
      if(w>1630)throw Error('Legenda longa demais '+cue.text)
      c.fillStyle='#081423f4';c.beginPath();c.roundRect(x-32,6,w+64,94,10);c.fill()
      c.fillStyle=vermelho;c.fillRect(x-32,14,7,78)
      text(c,cue.text,x,51,size,'#fff2d7','Inter',700,'left')
      let str=''
      const spans=words.map((s,i)=>{
        const left=x+c.measureText(str).width
        str+=s;const right=x+c.measureText(str).width;str+=' '
        return {...timings[i],left,right}
      })
      return {...cue,layer,spans}
    })
    if(n!==track.words.length)throw Error('Número de palavras nas legendas')
    return (c,t)=>{
      const q=list.find(q=>t>=q.start&&t<q.end)
      if(!q)return
      c.drawImage(q.layer,0,913,W,114)
      for(const w of q.spans){
        const v=ease(w.start-.072,w.start+.004,t)*(1-ease(w.end-.05,w.end+.032,t))
        fade(c,v,()=>line(c,[[w.left,998],[w.right,998]],'#e54e3c',5))
      }
    }
  }
  async function engine(output,track,source,objects,shots){
    const pic=new Image();pic.src=source
    await Promise.all([pic.decode(),...['600 72px Serif','700 52px Inter','500 24px Plex'].map(f=>document.fonts.load(f))])
    const atlas=canvas(pic.width,pic.height);atlas.getContext('2d').drawImage(pic,0,0)
    const scale=output.width/W
    if(output.height!==scale*H||![1,2].includes(scale))throw Error('Tela incompatível')
    const cc=output.getContext('2d',{alpha:false}),captions=subtitles(track,scale)
    cc.scale(scale,scale)
    const layers=new Map()
    const duration=track.duration
    let renderer='WebGL2'
    function object(key){
      if(!layers.has(key)){
        const target=canvas(output.width,output.height),render=objects[key](target,atlas)
        if(typeof render!=='function')throw Error('Objeto inválido '+key)
        const gl=target.getContext('webgl2')
        const ext=gl?.getExtension('WEBGL_debug_renderer_info')
        if(ext) renderer=gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)
        layers.set(key,{target,render,gl})
      }
      return layers.get(key)
    }
    const stage=canvas(output.width,output.height),c=stage.getContext('2d',{alpha:false})
    c.scale(scale,scale)
    if(!shots.length||shots[0].start!==0||shots.some((s,i)=>!objects[s.asset]||(i>0&&s.start<=shots[i-1].start)))throw Error('Ordem de cenas')
    const seq=shots.map((s,i)=>({...s,stop:shots[i+1]?.start??duration}))
    function layer(s,t,opacity){
      t=Math.min(t,s.holdAt??Infinity)
      const l=object(s.asset),u=t-s.start
      const data={t,u,p:sat(u/(s.stop-s.start)),len:s.stop-s.start,track}
      const ctx=l.render(...s.params(data))
      if(l.gl&&l.gl.isContextLost())throw Error('Contexto perdido '+s.asset)
      c.save();c.drawImage(l.target,0,0,W,H);s.overlay?.(c,data,ctx);c.restore()
      fade(cc,opacity,()=>cc.drawImage(stage,0,0,W,H))
    }
    function draw(t){
      t=Math.min(Math.max(t,0),duration)
      let i=seq.findLastIndex(s=>s.start<=t),s=seq[i]
      const a=i&&s.blend?ease(s.start,s.start+s.blend,t):1
      if(a<1)layer(seq[i-1],t,1)
      layer(s,t,a)
      captions(cc,t)
      const cover=1-ease(.01,.36,t)*(1-ease(duration-.53,duration-.04,t))
      fade(cc,cover,()=>{cc.fillStyle=azul;cc.fillRect(0,0,W,H)})
    }
    draw(0)
    const api={renderer,draw,canvas:output,duration,async export(width=1920,fps=30){
      const start=performance.now()
      const file=await exportarMP4({canvas:output,width,height:width*9/16,fps,render:draw,frames:Math.round(duration*fps)})
      this.exportTime=performance.now()-start;return file
    }}
    return api
  }
  // Biblioteca comum a qualquer montagem. Cada fábrica só é chamada no
  // primeiro plano que a usa. Os letreiros e os tempos pertencem ao episódio.
  const objetos=Object.freeze({
    livro:(canvas,atlas)=>criarLivro(canvas,atlas),
    terra:(canvas,atlas)=>criarGlobo(canvas,atlas),
    praia:canvas=>criarPraia(canvas),
    carta:(canvas,atlas)=>criarCarta(canvas,atlas),
    navio:(canvas,atlas)=>criarNavio(canvas,atlas),
    estacao:(canvas,atlas)=>criarEstacao(canvas,atlas),
    fauna:(canvas,atlas)=>criarFauna(canvas,atlas)
  })
  return {engine,objetos,canvas,fade,text,line,pin,dot,title,font,mix,sat,ease,marfim,vermelho,azul}
})();
