'use strict'
window.motorORBIS=async function motorORBIS(canvas,d){
 const gl=canvas.getContext('webgl2',{antialias:false,alpha:false,depth:true,preserveDrawingBuffer:false,powerPreference:'high-performance'})
 if(!gl)throw Error('WebGL 2 indisponível. Ative a aceleração gráfica do navegador.')
 const lerp=(a,b,k)=>a+(b-a)*k
 const sat=x=>Math.min(1,Math.max(0,x))
 const S=(a,b,t)=>{const k=sat((t-a)/(b-a));return k*k*(3-2*k)}
 const prog=(v,f,keys)=>{
   const pr=gl.createProgram()
   for(const [type,src] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
     const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh)
     if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
     gl.attachShader(pr,sh);gl.deleteShader(sh)
   }
   gl.linkProgram(pr)
   if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr))
   return Object.fromEntries([['id',pr],...keys.split(' ').map(k=>[k,gl.getUniformLocation(pr,k)])])
 }
 const sh=window.shadersORBIS
 const terrain=prog(sh.landVS,sh.landFS,'geo view orbit amplitude grain screen time claim')
 const line=prog(sh.lineVS,sh.lineFS,'geo view orbit amplitude ink cut radius')
 const labels=prog(sh.textVS,sh.textFS,'atlas')
 const atlas=await prepararAtlas(d),glyphs=legendasORBIS()
 function texture(index,image,repeat=false,premult=false){
   gl.activeTexture(gl.TEXTURE0+index)
   gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
   gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,premult)
   let format=gl.RGBA
   if(image.rgba)gl.texImage2D(gl.TEXTURE_2D,0,format,image.width,image.height,0,format,gl.UNSIGNED_BYTE,image.rgba)
   else gl.texImage2D(gl.TEXTURE_2D,0,format,format,gl.UNSIGNED_BYTE,image)
   for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,repeat?gl.REPEAT:gl.CLAMP_TO_EDGE)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,premult?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR)
   if(premult)gl.generateMipmap(gl.TEXTURE_2D)
 }
 const grain=new Uint8Array(256*256*4)
 for(let i=0,seed=605;i<grain.length;i+=4){seed=Math.imul(seed,1664525)+1013904223|0;grain[i]=seed>>>24}
 texture(0,atlas);texture(1,{width:256,height:256,rgba:grain},true);texture(2,glyphs.sheet,false,true)
 function array(data,layout,dynamic=false){
   const vao=gl.createVertexArray(),buf=gl.createBuffer()
   gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf)
   gl.bufferData(gl.ARRAY_BUFFER,data,dynamic?gl.DYNAMIC_DRAW:gl.STATIC_DRAW)
   let stride=layout.reduce((a,b)=>a+b,0)*4,off=0
   layout.forEach((n,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,stride,off);off+=n*4})
   return {vao,buf}
 }
 // Uma grade estática. A altura é lida na GPU e desloca cada vértice.
 const nx=500,ny=375,grid=new Float32Array((nx+1)*(ny+1)*2)
 const strip=new Uint32Array(ny*(2*(nx+1)+1))
 for(let i=0,y=0;y<=ny;y++)for(let x=0;x<=nx;x++){grid[i++]=-62+x*20/nx;grid[i++]=10-y*15/ny}
 for(let n=0,y=0;y<ny;y++){
   for(let x=0;x<=nx;x++){let i=x+(nx+1)*y;strip[n++]=i;strip[n++]=i+nx+1}
   strip[n++]=0xffffffff
 }
 const mesh=array(grid,[2])
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,strip,gl.STATIC_DRAW)
 function route(path,dash=false){
   let s=[0],a=[]
   for(let i=1;i<path.length;i++)s.push(s[i-1]+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]))
   const total=s.at(-1)
   s=s.map(v=>v/total)
   function point(k){
     let i=Math.max(1,s.findIndex(v=>v>=k))
     const f=sat((k-s[i-1])/(s[i]-s[i-1]||1))
     return path[i-1].map((v,n)=>lerp(v,path[i][n],f))
   }
   function seg(A,B,x,y){for(let j=0;j<6;j++)a.push(...A,...B,x,y)}
   if(dash){
     for(let x=0;x<.997;x+=.045)seg(point(x),point(Math.min(1,x+.023)),x,x+.025)
   }else for(let i=1;i<path.length;i++)seg(path[i-1],path[i],s[i-1],s[i])
   return {...array(new Float32Array(a),[2,2,2]),count:a.length/6,point}
 }
 const oi=route(d.oiapoque),ar=route(d.araguari)
 const border=route(d.fronteira.slice(d.oiapoque.length-1),true)
 const sprites=new Float32Array(1024*5),batch=array(sprites,[2,2,1],true)
 let sc=0
 function quad(key,X,Y,alpha=1,scale=1,rot=0,width=0,height=0){
   if(alpha<.003)return
   const [w,h,u,v,U,V]=glyphs.items[key],cw=(width||w)*scale*.5,ch=(height||h)*scale*.5
   const cos=Math.cos(rot),sin=Math.sin(rot)
   function pt(a,b,tx,ty){
     sprites[sc++]=X+a*cos-b*sin;sprites[sc++]=Y+a*sin+b*cos
     sprites[sc++]=tx;sprites[sc++]=ty;sprites[sc++]=alpha
   }
   pt(-cw,-ch,u,v);pt(cw,-ch,U,v);pt(cw,ch,U,V)
   pt(-cw,-ch,u,v);pt(cw,ch,U,V);pt(-cw,ch,u,V)
 }
 const amplitude=d.relevo ? .83 : 0
 function draw(t){
   const W=canvas.width,H=canvas.height
   // Relógio da prévia em segundos. A inclinação e a órbita são independentes do zoom.
   t=Math.max(0,Math.min(7,t)) + 3.7
   const north=S(3.26,6.1,t),south=S(6.55,9.12,t)
   const pan=(a,b,c)=>lerp(lerp(a,b,north),c,south)
   const lon=pan(-52.36,-52.18,-51.36),lat=pan(3.14,3.0,2.38)
   const zoom=pan(158,249,205)-3*S(10,11.6,t)
   const turn=pan(.042,.074,-.045), tilt=pan(.65,.54,.45)
   const cs=Math.cos(turn),sn=Math.sin(turn),ct=Math.cos(tilt),st=Math.sin(tilt),focus=12.8
   const claim=S(6.96,8.38,t)
   function pixel([a,b]){
     const dx=a-lon,dy=b-lat,x=dx*cs-dy*sn,y=dx*sn+dy*cs
     const z=atlas.sample(a,b)*amplitude+.017-(dx*dx+dy*dy)*.008
     const scale=zoom/(1+(y*st-z*ct)/focus)
     return [960+scale*x,540-scale*(y*ct+z*st)]
   }
   function camera(p){
     gl.useProgram(p.id)
     gl.uniform4f(p.view,lon,lat,zoom,focus);gl.uniform4f(p.orbit,cs,sn,ct,st)
     gl.uniform1f(p.amplitude,amplitude)
     gl.uniform1i(p.geo,0)
   }
   gl.viewport(0,0,W,H)
   gl.clearColor(.027,.085,.147,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
   gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND)
   camera(terrain);gl.uniform2f(terrain.screen,W,H)
   gl.uniform1i(terrain.grain,1);gl.uniform1f(terrain.time,t);gl.uniform1f(terrain.claim,claim)
   gl.bindVertexArray(mesh.vao);gl.drawElements(gl.TRIANGLE_STRIP,strip.length,gl.UNSIGNED_INT,0)
   gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
   camera(line)
   const northEnd=S(3.66,5.57,t),southEnd=S(8.05,9.90,t)
   const current=1-S(6.52,7.2,t)
   const pen=(route,cut,radius,r,g,b,a=1)=>{
     gl.bindVertexArray(route.vao)
     gl.uniform1f(line.cut,cut);gl.uniform1f(line.radius,radius)
     gl.uniform4f(line.ink,r,g,b,a)
     gl.drawArrays(gl.TRIANGLES,0,route.count)
   }
   pen(border,1,1.7,.073,.16,.20,.71*current)
   function trace(r,k,f){
     if(k<=0)return
     pen(r,k,10+2*f,.066,.137,.168,.54)
     pen(r,k,8.5+2*f,1,.948,.786)
     pen(r,k,5.3+1.4*f,lerp(.05,.796,f),lerp(.335,.143,f),lerp(.465,.111,f))
     if(k<.988)quad('tip',...pixel(r.point(k)))
   }
   sc=0
   trace(oi,northEnd,current);trace(ar,southEnd,1)
   const rise=S(3.47,4.04,t)
   quad('gf',...pixel([-53.25,3.98]),rise,.90)
   quad('br',...pixel([-53.44,1.69]),rise)
   quad('ap',...pixel([-51.75,2.06]),S(4.21,4.86,t))
   quad('ocean',1582,449,S(3.8,4.68,t)*.78)
   function tag(q,key,f,loc,accent,clock){
     const [x,y]=pixel(q)
     const endY=Math.max(133,Math.min(810,y+loc))
     const X=Math.min(1697,x+267+19*(1-f))
     function leader(ax,ay,bx,by){
       let len=Math.hypot(bx-ax,by-ay),angle=Math.atan2(by-ay,bx-ax)
       quad('dark',(ax+bx)/2,(ay+by)/2,f*.72,1,angle,len,5)
       quad('paper',(ax+bx)/2,(ay+by)/2,f,1,angle,len,2.5)
     }
     leader(x,y,x+60,endY);leader(x+60,endY,X-155,endY)
     quad(key,X,endY,f)
     const w=(clock%1.4)/1.4
     quad('ring',x,y,(1-w)*accent,.35+.88*w)
     quad('pin',x,y,Math.max(accent,f),.66+.34*accent)
   }
   tag(d.oiapoque[0],'oi',S(4.05,4.89,t),-52,current,t-3.4)
   if(t>8.06)tag(d.araguari[0],'ar',S(8.1,8.85,t),41,S(8.05,8.35,t),t-8)
   quad('hoje',155,87,current);quad('proposta',271,87,S(6.96,7.56,t))
   quad('north',1807,125,1,1,-turn)
   gl.useProgram(labels.id);gl.uniform1i(labels.atlas,2)
   gl.bindVertexArray(batch.vao);gl.bindBuffer(gl.ARRAY_BUFFER,batch.buf)
   gl.bufferSubData(gl.ARRAY_BUFFER,0,sprites,0,sc)
   gl.drawArrays(gl.TRIANGLES,0,sc/5)
 }
 return {canvas,draw,gl}
}