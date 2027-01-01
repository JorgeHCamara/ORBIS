'use strict'
window.motorORBIS=async function(canvas){
  const gl=canvas.getContext('webgl2',{antialias:true,depth:true,alpha:false,preserveDrawingBuffer:false,powerPreference:'high-performance'})
  if(!gl)throw Error('É preciso um navegador com WebGL 2.')
  const {cos,sin}=Math
  const clamp=x=>Math.min(1,Math.max(0,x))
  const smooth=(a,b,t)=>{let f=clamp((t-a)/(b-a));return f*f*(3-2*f)}
  function program(v,f){
    let p=gl.createProgram(),u={}
    for(let [type,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
      let h=gl.createShader(type)
      gl.shaderSource(h,s);gl.compileShader(h)
      if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h))
      gl.attachShader(p,h);gl.deleteShader(h)
    }
    gl.linkProgram(p)
    if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
    const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)
    for(let i=0;i<n;i++){const k=gl.getActiveUniform(p,i).name;u[k]=gl.getUniformLocation(p,k)}
    return {p,u}
  }
  const s=luzORBIS
  const sky=program(s.full,s.sky),paint=program(s.model,s.paint),river=program(s.full,s.water)
  const smoke=program(s.smoke,s.haze),depth=program(s.model,s.depth)
  function mesh(fn){
    const g=geometriaORBIS()
    fn(g)
    const data=g.finish()
    if(!data.length||!data.every(Number.isFinite))throw Error('Geometria inválida em '+fn.name)
    const vao=gl.createVertexArray()
    gl.bindVertexArray(vao)
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW)
    for(let i=0;i<3;i++){
      gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,i*12)
    }
    return {vao,count:data.length/9}
  }
  const village=mesh(margemORBIS)
  const hull=mesh(g=>{g.place(0,0,0,.025);navioORBIS(g)})
  const flag=mesh(g=>{
    const N=54,M=10
    for(let i=0;i<N;i++)for(let j=0;j<M;j++){
      let a=i/N,b=(i+1)/N,c=j/M,d=(j+1)/M
      g.quad([a,c,0],[a,d,0],[b,d,0],[b,c,0],['#123d96','#fff5d8','#e12930'][Math.floor(i/18)])
    }
  })
  function texture(unit,w,h,mode,data){
    gl.activeTexture(gl.TEXTURE0+unit)
    const tex=gl.createTexture(),target=gl.TEXTURE_2D
    gl.bindTexture(target,tex)
    const shadow=mode==='depth',wrap=mode==='noise'?gl.REPEAT:gl.CLAMP_TO_EDGE
    for(let k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(target,k,wrap)
    for(let k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(target,k,gl.LINEAR)
    if(shadow){
      gl.texParameteri(target,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE)
      gl.texParameteri(target,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL)
    }
    gl.texImage2D(target,0,shadow?gl.DEPTH_COMPONENT24:gl.RGBA8,w,h,0,shadow?gl.DEPTH_COMPONENT:gl.RGBA,shadow?gl.UNSIGNED_INT:gl.UNSIGNED_BYTE,data||null)
    return tex
  }
  function target(n,w,h,shadow=false){
    let tex=texture(n,w,h,shadow?'depth':'rgba'),fbo=gl.createFramebuffer()
    gl.bindFramebuffer(gl.FRAMEBUFFER,fbo)
    if(shadow){
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,tex,0)
      gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE)
    }else{
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0)
      gl.bindRenderbuffer(gl.RENDERBUFFER,gl.createRenderbuffer())
      gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h)
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,gl.getParameter(gl.RENDERBUFFER_BINDING))
    }
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Falha ao preparar as texturas do rio.')
    return {w,h,fbo}
  }
  let noise=new Uint8Array(256*256*4)
  for(let i=0,seed=327;i<noise.length;i++){seed=Math.imul(1664525,seed)+1013904223|0;noise[i]=seed>>>24}
  texture(0,256,256,'noise',noise)
  const shadow=target(1,2048,2048,true),reflection=target(2,1280,720)
  function render(m){gl.bindVertexArray(m.vao);gl.drawArrays(gl.TRIANGLES,0,m.count)}
  function begin({fbo,w,h}){
    gl.bindFramebuffer(gl.FRAMEBUFFER,fbo)
    gl.viewport(0,0,w,h);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND)
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  }
  // A margem é estática. O relevo das sombras é calculado uma só vez.
  begin(shadow)
  gl.useProgram(depth.p);gl.uniform1i(depth.u.kind,3);render(village)
  function draw(time){
    const t=Math.min(7,Math.max(0,time))
    const sec=t+.42,a=.62*smooth(-1,3.8,sec)+.38*smooth(3.8,10.38,sec)
    const r=clamp(a/.603),k=1-r
    const pan=smooth(-1,8,t)
    const eye=[-6+11*pan,12.6-1.4*pan,47-6.8*pan]
    const pitch=.114-.016*pan,yaw=.085-.193*pan
    const cy=cos(yaw),sy=sin(yaw),cp=cos(pitch),sp=sin(pitch)
    const R=[cy,0,sy],U=[sy*sp,cp,-cy*sp],D=[sy*cp,-sp,-cy*cp]
    let f=1460+92*pan
    let angle=.38-.136*pan+.041*sin(t*.83)
    let roll=.006*sin(t*1.87),b=cos(angle),d=sin(angle),cr=cos(roll),sr=sin(roll)
    let turn=[b*cr,sr,-d*cr,-b*sr,cr,d*sr,d,0,b]
    let ship=[4.02+33.3*k*k*(1+.31*r)+1.125*(1-a),.052*sin(t*2.42),-6.95*k*k+.18*pan]
    function scene(dst,mirror){
      const use=({p,u})=>{
        gl.useProgram(p)
        for(const [name,value] of Object.entries({eye,R,U,D,ship}))if(u[name])gl.uniform3fv(u[name],value)
        if(u.focal)gl.uniform2f(u.focal,f/960,f/540)
        if(u.resolution)gl.uniform2f(u.resolution,dst.w,dst.h)
        if(u.mirror)gl.uniform1f(u.mirror,mirror)
        if(u.clock)gl.uniform1f(u.clock,t)
        if(u.turn)gl.uniformMatrix3fv(u.turn,false,turn)
        if(u.travel)gl.uniform1f(u.travel,.195+.805*k)
        if(u.grain)gl.uniform1i(u.grain,0)
        if(u.shadow)gl.uniform1i(u.shadow,1)
        if(u.reflection)gl.uniform1i(u.reflection,2)
      }
      begin(dst)
      gl.bindVertexArray(null);gl.disable(gl.DEPTH_TEST)
      use(sky);gl.drawArrays(gl.TRIANGLES,0,3)
      gl.enable(gl.DEPTH_TEST)
      use(paint);gl.uniform1i(paint.u.kind,0);render(village)
      gl.uniform1i(paint.u.kind,1);render(hull)
      gl.uniform1i(paint.u.kind,2);render(flag)
      gl.bindVertexArray(null)
      if(mirror>0){use(river);gl.drawArrays(gl.TRIANGLES,0,3)}
      gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)
      gl.depthMask(false);use(smoke);gl.drawArrays(gl.TRIANGLES,0,6*46)
      gl.depthMask(true);gl.disable(gl.BLEND)
    }
    scene(reflection,-1)
    scene({w:canvas.width,h:canvas.height,fbo:null},1)
  }
  return {canvas,gl,draw,triangles:(village.count+hull.count+flag.count)/3}
}