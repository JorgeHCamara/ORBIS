'use strict'
// Coordenadas em graus. Os quatro canais guardam relevo, distância da costa,
// limites de áreas e drenagem. Só a preparação desta textura usa Canvas 2D.
window.prepararAtlas = async function prepararAtlas(d) {
  const width=3200, height=2400, scale=width/20, N=width*height
  const canvas=document.createElement('canvas')
  canvas.width=width;canvas.height=height
  const c=canvas.getContext('2d',{willReadFrequently:true})
  const pts=(ll)=>{
    for(let i=0;i<ll.length;i++){
      const xy=ll[i],x=(xy[0]+62)*scale,y=(10-xy[1])*scale
      if(!i)c.moveTo(x,y);else c.lineTo(x,y)
    }
  }
  function mask(rings){
    c.clearRect(0,0,width,height)
    c.beginPath()
    for(const a of rings){pts(a);c.closePath()}
    c.fillStyle='#fff';c.fill('nonzero')
    return c.getImageData(0,0,width,height).data
  }
  const rgba=new Uint8Array(N*4)
  const sea=mask(d.terra), dist=new Int16Array(N)
  const step=width*4
  for(let y=0,i=0;y<height;y++){
    for(let x=0;x<width;x++,i++){
      let j=i*4+3,v=sea[j]>=128
      dist[i]=((x>0&&v!==(sea[j-4]>=128))||(y>0&&v!==(sea[j-step]>=128)))?0:1000
    }
  }
  // Transformada de distância simétrica 3–4, com um degrau extra no litoral.
  for(let i=width+1;i<N-1;i++){
    dist[i]=Math.min(dist[i],dist[i-width]+3,dist[i-1]+3,dist[i-width-1]+4,dist[i-width+1]+4)
  }
  for(let i=N-width-2;i>0;i--){
    dist[i]=Math.min(dist[i],dist[i+width]+3,dist[i+1]+3,dist[i+width+1]+4,dist[i+width-1]+4)
  }
  for(let i=0;i<N;i++){
    const a=sea[i*4+3]/255
    rgba[i*4+1]=Math.round(127.5+(a*2-1)*Math.min(127.5,4+Math.sqrt(42*dist[i])))
  }
  const gf=mask([d.guiana]), belt=mask([d.faixa])
  for(let i=0;i<N;i++){
    const j=i*4
    rgba[j+2]=Math.max(0,Math.min(255,128+Math.round(gf[j+3]*.498-belt[j+3]*.5)))
  }
  c.clearRect(0,0,width,height)
  c.strokeStyle='#fff';c.lineJoin=c.lineCap='round'
  function drain(lines,w){
    c.lineWidth=w;c.beginPath();for(const a of lines)pts(a);c.stroke()
  }
  drain(d.rios||[],1.18);drain([d.araguari,d.oiapoque],2.1)
  const rivers=c.getImageData(0,0,width,height).data
  for(let i=3;i<N*4;i+=4)rgba[i]=rivers[i]
  if(d.relevo){
    const img=new Image();img.src=d.relevo
    await img.decode()
    c.clearRect(0,0,width,height);c.imageSmoothingQuality='high'
    c.drawImage(img,0,0,width,height)
    const h=c.getImageData(0,0,width,height).data
    for(let i=0;i<N;i++)rgba[4*i]=h[4*i]
  }
  const sample=(x,y)=>{
    const idx=Math.max(0,Math.min(N-1,Math.floor((x+62)*scale)+width*Math.floor((10-y)*scale)))
    return rgba[4*idx]/255
  }
  return {width,height,rgba,sample}
}