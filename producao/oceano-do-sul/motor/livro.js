'use strict'
// Duas folhas de uma reconstituição editorial. A carta, a encadernação e as
// gravuras são originais. A base geográfica é o atlas já carregado na cena.
window.criarLivro=function criarLivro(canvas,atlas){
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,preserveDrawingBuffer:true})
  if(!gl)throw Error('O livro requer WebGL 2')
  const {PI,cos,sin,sqrt,abs,atan2,floor}=Math, TAU=2*PI
  const ivory='#f7e3b6',ink='#142d3c',red='#a22e2b',gilt='#ab7b38',brown='#603923'
  let seed=193705
  const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
  const width=1600,height=1880
  function surface(w,h){
    const v=document.createElement('canvas')
    v.width=w;v.height=h
    const c=v.getContext('2d',{willReadFrequently:true})
    c.lineCap=c.lineJoin='round'
    return c
  }
  function grad(c,x,y,X,Y,...colors){
    let g=c.createLinearGradient(x,y,X,Y)
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
    return g
  }
  function soft(c,x,y,r,k){
    let g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,k);g.addColorStop(1,k.slice(0,7)+'00')
    rect(c,g,x-r,y-r,2*r,2*r)
  }
  function rect(c,k,x,y,w,h){c.fillStyle=k;c.fillRect(x,y,w,h)}
  function line(c,k,w,...p){
    c.beginPath();c.moveTo(p[0],p[1])
    for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
    c.strokeStyle=k;c.lineWidth=w;c.stroke()
  }
  function polygon(c,k,...p){
    c.beginPath();c.moveTo(p[0],p[1])
    for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
    c.closePath();c.fillStyle=k;c.fill()
  }
  function circle(c,k,x,y,r,w=0){
    c.beginPath();c.arc(x,y,r,0,TAU)
    if(w){c.strokeStyle=k;c.lineWidth=w;c.stroke()}
    else{c.fillStyle=k;c.fill()}
  }
  function text(c,str,x,y,size,k,style='600',max=1470,font='Serif'){
    c.textAlign='center';c.textBaseline='middle'
    c.fillStyle=k;c.font=style+' '+size+'px "'+font+'",serif'
    c.fillText(str,x,y,max)
  }
  function fer(c,k,w,x,y,a,b){c.strokeStyle=k;c.lineWidth=w;c.strokeRect(x,y,a,b)}
  function speckle(c,w,h,strength){
    const data=c.getImageData(0,0,w,h),a=data.data
    for(let i=0;i<a.length;i+=4){
      let v=(rnd()-.5)*strength
      a[i]+=v;a[i+1]+=v;a[i+2]+=v
    }
    c.putImageData(data,0,0)
  }
  function diamond(c,x,y,r,k){polygon(c,k,x-r,y,x,y-r,x+r,y,x,y+r)}
  function curlicue(c,x,y,s,k){
    c.save();c.translate(x,y);c.scale(s,s)
    for(let d of [1,-1]){
      c.scale(d,1)
      line(c,k,2,19,0,260,0)
      line(c,k,4,39,5,97,5)
      c.beginPath();c.moveTo(10,0)
      c.bezierCurveTo(61,-49,108,-4,68,-10)
      c.bezierCurveTo(35,-19,59,-32,116,-9)
      c.bezierCurveTo(143,3,173,-14,175,-14)
      c.lineWidth=2.3;c.strokeStyle=k;c.stroke()
      polygon(c,k,101,0,151,-6,165,0,151,6)
      diamond(c,274,0,6,k)
    }
    diamond(c,0,0,11,k);diamond(c,0,0,4,ivory);c.restore()
  }
  function rose(c,x,y,r){
    c.save();c.translate(x,y);c.scale(r/180,r/180)
    for(let angle=0;angle<PI;angle+=PI/16){
      line(c,'#875d3360',1.5,-200*cos(angle),-200*sin(angle),200*cos(angle),200*sin(angle))
    }
    for(let radius of [81,120,126,140,150,154,169,172])
      circle(c,radius===140?red:ink,0,0,radius,radius===150?3.4:1.5)
    for(let i=0;i<120;i++){
      c.rotate(TAU/120)
      line(c,ink,i%5?1:2,0,i%5?160:153,0,169)
      if(i%15===0)diamond(c,0,132,5,red)
    }
    for(let group of [8,4,0]){
      let n=group||4,r=group===0?182:(n===4?119:88),angle=group?PI/n:0
      c.save();c.rotate(angle)
      for(let i=0;i<n;i++){
        const d=r*.128,k=i===0&&group===0?red:ink
        polygon(c,k,0,-r,d,-d,0,0,-d,-d)
        polygon(c,ivory,1,-r+10,d-2,-d,1,-3)
        c.rotate(TAU/n)
      }
      c.restore()
    }
    for(let i=0;i<4;i++){
      let a=PI*.5*i
      text(c,'NLSO'[i],212*sin(a),-212*cos(a)+3,38,i?ink:red,'bold')
    }
    circle(c,gilt,0,0,18);circle(c,ink,0,0,13,3);circle(c,ink,0,0,5)
    c.restore()
  }
  function vellum(){
    let c=surface(width,height)
    rect(c,grad(c,67,0,1411,height,'#d4a464','#f1d8a6','#f9e8bd','#f0d7a7','#deb272'),0,0,width,height)
    for(let j=0;j<145;j++){
      let x=rnd()*width,y=rnd()*height
      soft(c,x,y,rnd()*272+34,j%5?'#fff4d21c':'#ad674913')
    }
    for(let i=0;i<9500;i++){
      let x=rnd()*width,y=rnd()*height
      if(i%3){
        let d=rnd()**4*208
        if(i%2)x=rnd()<.5?d:width-d
        else y=rnd()<.5?d:height-d
      }
      if(i%5)line(c,i%3?'#a06b351c':'#fff8e34b',rnd()*1.8,x,y,x+2+rnd()*12,y+rnd()*3)
      else circle(c,'#9b531927',x,y,.2+5*rnd()**3)
    }
    for(let i of [25,37,72,81])fer(c,i===37?'#82512bae':gilt,i===37?4:1.7,i,i,width-i*2,height-i*2)
    for(let sx of [-1,1])for(let sy of [-1,1]){
      c.save();c.translate(sx===1?56:width-56,sy===1?56:height-56);c.scale(sx,sy)
      for(let d of [0,7,21])line(c,brown,d===7?4:1.3,d,132,d,d,132,d)
      diamond(c,25,25,18,gilt);diamond(c,25,25,11,ivory);diamond(c,25,25,7,red)
      for(let j=0;j<2;j++){
        polygon(c,gilt,43,41,112,43,131,48,111,52)
        circle(c,gilt,148,48,4);c.transform(0,1,1,0,0,0)
      }
      c.restore()
    }
    speckle(c,width,height,20)
    return c.canvas
  }

  // Projeção azimutal equidistante centrada no Polo Sul. O mesmo desenho
  // serve para as duas edições. A grade não marca uma fronteira em 60° S.
  function atlasPolar(){
    let w=atlas.width,h=atlas.height,src=surface(w,h)
    src.drawImage(atlas,0,0)
    const a=src.getImageData(0,0,w,h).data
    src.canvas.width=1
    const D=1400,r=D/2,c=surface(D,D),im=c.createImageData(D,D),pix=im.data
    for(let y=0;y<D;y++)for(let x=0;x<D;x++){
      const X=x+.5-r,Y=y+.5-r,R=sqrt(X*X+Y*Y)
      if(R>r)continue
      const lon=atan2(X,-Y)/TAU+35/360,lat=-90+R/r*73
      let u=((lon+1.5)%1)*w-.5,v=Math.min(h-1.001,(90-lat)/180*h-.5)
      let i=floor(u),j=floor(v),du=u-i,dv=v-j
      let m=(j*w+(i+w)%w)*4,n=(j*w+(i+1)%w)*4
      const val=b=>(a[m+b]*(1-du)+a[n+b]*du)*(1-dv)+(a[m+b+4*w]*(1-du)+a[n+b+4*w]*du)*dv
      let R0=val(0),G=val(1),B=val(2),p=(y*D+x)*4
      const k=Math.min(1,Math.max(0,(R0-B+24)/60)),L=R0*.27+G*.62+B*.11
      let d=(rnd()-.5)*13+(y%4===1?-7:1)+6*(R/r-.5)
      let sea=.58*(L-53),land=.69*(L-203)
      pix[p]=(36+sea)*(1-k)+(232+land)*k+d
      pix[p+1]=(74+sea)*(1-k)+(195+land)*k+d
      pix[p+2]=(88+sea)*(1-k)+(132+land)*k+d
      pix[p+3]=255
    }
    c.putImageData(im,0,0)
    c.translate(r,r)
    for(let i=0;i<24;i++){
      let a=(15*i-35)*PI/180
      line(c,'#f9edc567',i%3?1.1:1.9,0,0,r*sin(a),-r*cos(a))
    }
    for(let i=10;i<73;i+=10)circle(c,'#ffecc053',0,0,r*i/73,1.6)
    return c.canvas
  }
  function arcText(c,str,angle,rad,sz,alpha){
    const dir=abs(angle)>PI/2?-1:1
    c.save();c.rotate(dir===1?angle:angle+PI);c.font='600 '+sz+'px "Serif",serif'
    c.textBaseline='middle';c.textAlign='center'
    const distances=Array.from(str,ch=>c.measureText(ch).width+sz*.012)
    let a=distances.reduce((x,y)=>x+y,0)/2/rad
    c.save();c.rotate(a*dir)
    c.shadowColor='#041525aa';c.shadowOffsetY=5;c.shadowBlur=11
    for(let i=0;i<str.length;i++){
      let half=distances[i]/(2*rad)
      c.rotate(-half*dir);c.strokeStyle='#193344';c.lineWidth=sz*.076;c.strokeText(str[i],0,rad*dir)
      c.fillStyle=alpha;c.fillText(str[i],0,rad*dir);c.rotate(-half*dir)
    }
    c.restore();c.restore()
  }
  function sheet(paper,chart,left,edition){
    const c=surface(width,height)
    c.drawImage(paper,0,0)
    c.translate(800,0)
    if(left){
      curlicue(c,0,245,1.48,brown)
      text(c,'Limites dos',0,458,180,ink,'600',1280)
      text(c,'oceanos e mares',0,643,180,ink,'600',1280)
      curlicue(c,0,801,1.23,gilt)
      text(c,String(edition),0,1024,305,red,'600',1106)
      for(let d of [-1,1]){
        line(c,gilt,2,d*381,1003,d*585,1003)
        line(c,gilt,2,d*398,1013,d*566,1013)
        diamond(c,d*593,1003,8,gilt)
      }
      rose(c,0,1435,204)
    }else{
      curlicue(c,0,159,1.29,brown)
      c.save();c.translate(0,926)
      const r=645
      circle(c,ink,0,0,r+44)
      circle(c,'#eac98d',0,0,r+41)
      for(let i=0;i<360;i++){
        c.rotate(PI/180)
        line(c,ink,i%5?1.32:2.8,0,r+5,0,r+(i%5?18:i%10?25:37))
      }
      for(let v of [r+2,r+6,r+31,r+38,r+52])circle(c,ink,0,0,v,v===r+2?5:1.7)
      c.drawImage(chart,-r,-r,2*r,2*r)
      circle(c,ink,0,0,r,4)
      for(let j=0;j<4;j++){
        let q=[0,90,180,-90][j],a=(q-35)*PI/180
        text(c,abs(q)+'°'+(q===90?' L':q===-90?' O':''),736*sin(a),-736*cos(a),33,ink,'bold',110,'Arial')
      }
      circle(c,red,0,0,8);circle(c,ivory,0,0,11,2.5)
      if(edition===1937)arcText(c,'Oceano do Sul',-.065,351,106,'#fff2cc')
      else{
        arcText(c,'Pacífico',-.13,351,98,'#fff2cc')
        arcText(c,'Atlântico',2.12,355,78,'#fff2cc')
        arcText(c,'Índico',-2.26,348,82,'#fff2cc')
      }
      c.restore();curlicue(c,0,1717,1.32,gilt)
    }
    return c.canvas
  }

  function desk(){
    let w=2450,h=1680,c=surface(w,h)
    rect(c,grad(c,0,0,w,h,'#2b1716','#603525','#834827','#2c1715'),0,0,w,h)
    const im=c.getImageData(0,0,w,h),d=im.data
    let knots=[[181,570],[2340,857],[2030,231],[428,1410]]
    for(let y=0;y<h;y++){
      const grain=.89+.16*rnd()
      for(let x=0;x<w;x++){
        let i=(y*w+x)*4,Y=y+x*.019+4*sin(.008*x+.02*y)+6*sin(.005*x-.012*y)
        for(const k of knots){
          let dy=y-k[1],dx=(x-k[0])*.34,ds=dx*dx+dy*dy
          if(ds<19000)Y+=dy*5200/(ds+880)
        }
        const f=grain+.061*sin(Y*.5)+.12*sin(Y*.178)+.061*sin(Y*1.08+cos(Y*.141)*2)+.28*(rnd()-.5)
        d[i]*=f;d[i+1]*=f;d[i+2]*=f
      }
    }
    c.putImageData(im,0,0)
    for(let i=0;i<10;i++){
      const Y=31+i*195
      line(c,'#0c090da6',6,0,Y,w,Y-w*.019)
      line(c,'#ffd5a432',2,0,Y+5,w,Y+5-w*.019)
    }
    // Marcas de mesa, esquadro e régua gravada, fora da mancha de leitura.
    for(let i=0;i<2200;i++){
      let x=rnd()*w,y=rnd()*h
      line(c,'#f5b07227',.85,x,y,x+7+rnd()*55,y-1-rnd()**4*20)
    }
    c.save();c.translate(345,1308);c.rotate(-1.69)
    c.shadowColor='#0e080dd8';c.shadowBlur=23;c.shadowOffsetX=-8;c.shadowOffsetY=15
    rect(c,grad(c,0,0,1190,158,'#825c31','#ecd08a','#bf955c','#79502c'),0,0,1220,155)
    c.shadowColor='transparent'
    for(let i=0;i<120;i++){
      let x=13+10*i
      line(c,'#462817',1.8,x,2,x,i%5?16:i%10?28:42)
      line(c,'#462817',1.4,x,151,x,i%4?140:127)
    }
    line(c,brown,2,7,51,1212,51);line(c,brown,2,7,118,1212,118)
    for(let x of [51,1166]){circle(c,'#e7cc93',x,85,17);circle(c,'#3b211e',x,85,13)}
    c.restore()
    c.save();c.translate(2137,641);c.rotate(-.215)
    c.shadowColor='#100811cc';c.shadowOffsetX=-17;c.shadowOffsetY=18;c.shadowBlur=21
    rect(c,grad(c,-35,0,35,0,'#110f15','#503529','#251d19','#0b1217'),-35,113,70,740)
    c.shadowColor='transparent'
    let brass=grad(c,-37,0,38,0,'#754125','#e5ab52','#ffe79a','#bc8144','#4f2514')
    polygon(c,brass,0,0,28,76,23,117,-23,117,-28,76)
    line(c,ink,2,0,0,0,63);circle(c,ink,0,67,5)
    for(let y of [109,127,203,211,807,838])rect(c,brass,-36,y,72,y===109?13:5)
    c.restore()
    return c.canvas
  }
  function cover(){
    const c=surface(2420,1540)
    rect(c,grad(c,0,380,2420,1528,'#122737','#284554','#0c1e2e','#102634','#07121e'),0,0,2420,1540)
    for(let i of [11,20,36,43,54,77])fer(c,i%2?gilt:'#c3934b',i===20?5:2,i,i,2420-i*2,1540-i*2)
    for(let i=0;i<235;i++){
      for(let y of [27,1513])diamond(c,44+i*10,y,3,gilt)
    }
    for(let i=0;i<146;i++){
      for(let x of [29,2391])diamond(c,x,44+i*10,3,gilt)
    }
    speckle(c,2420,1540,21)
    return c.canvas
  }

  // A passagem de sombra projeta a folha móvel sobre as páginas abertas.
  function shader(type,source){
    const sh=gl.createShader(type)
    gl.shaderSource(sh,source);gl.compileShader(sh)
    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
    return sh
  }
  const prog=gl.createProgram()
  gl.attachShader(prog,shader(gl.VERTEX_SHADER,`#version 300 es
  precision highp float;
  layout(location=0) in vec3 position;
  layout(location=1) in vec2 tex;
  uniform vec4 eye;
  uniform vec2 drift;
  uniform highp int pass;
  out vec3 pos;
  out vec2 uv;
  void main(){
    pos=position;
    uv=tex;
    if(pass==1){
      gl_Position=vec4((pos.xy+vec2(.47,-.31)*(pos.z-.32))/vec2(10.,6.),0.,1.);
    }else{
      vec2 point=vec2(dot(pos.xy,eye.xy),dot(pos.xy,vec2(-eye.y,eye.x)))+drift;
      float cy=cos(eye.z),sy=sin(eye.z);
      float depth=1.-(pos.z*cy-point.y*sy)/30.;
      gl_Position=vec4(vec2(point.x,(point.y*cy+pos.z*sy))*eye.w/vec2(960.,540.),(depth-1.)*1.85,depth);
    }
  }`))
  gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,`#version 300 es
  precision highp float;
  in vec2 uv;
  in vec3 pos;
  out vec4 color;
  uniform sampler2D face;
  uniform sampler2D verso;
  uniform sampler2D mask;
  uniform float t;
  uniform float flip;
  uniform vec2 dims;
  uniform int kind;
  uniform highp int pass;
  float shadow(vec2 xy){
    vec2 tc=.5+xy/vec2(20.,12.);
    float h=texture(mask,tc).r;
    float acc=h;
    for(int i=0;i<10;i++){
      float a=float(i)*2.4;
      float r=.21+.13*float(i);
      acc+=texture(mask,tc+vec2(cos(a),sin(a))*r*vec2(.008,.013)).r;
    }
    return acc/11.;
  }
  void main(){
    if(pass==1){
      color=vec4(vec3(smoothstep(.34,1.07,pos.z)),1.);
      return;
    }
    vec3 norm=normalize(cross(dFdx(pos),dFdy(pos)));
    vec2 screen=gl_FragCoord.xy/dims-.5;
    vec2 q=pos.xy;
    float angle=sin(6.283185*flip*.5);
    vec3 base=texture(face,uv).rgb;
    if(kind==1)base=texture(face,vec2(1.-uv.x,uv.y)).rgb;
    if(kind==3&&!gl_FrontFacing)base=texture(verso,vec2(1.-uv.x,uv.y)).rgb;
    vec3 glow=vec3(1.0,.96,.88);
    float noon=dot(norm,normalize(vec3(-.44,.41,.86)));
    float lux=.70+.40*max(0.,noon);
    if(kind==0){
      vec2 dc=abs(q-vec2(.18,-.22))-vec2(7.38,4.49);
      float d=length(max(dc,vec2(0.)));
      base*=.27+.73*smoothstep(0.,.61,d);
    }else if(kind==4){
      float gleam=pow(abs(sin(pos.z*268.)),4.);
      base=mix(vec3(.55,.25,.077),vec3(.995,.79,.33),.26+gleam*.44+.22*cos(q.x*1.58+q.y*.91-.32*t));
    }else if(kind==6){
      base=vec3(.58,.079,.086)*(.93+.1*sin(q.x*63.));
    }else if(kind==5){
      lux+=.065*cos(q.y*3.);
    }else{
      float crease=1.-.39*exp(-16.*abs(q.x))-.23*exp(-2.95*abs(q.x));
      float edges=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
      if(kind==3){
        crease=mix(crease,1.-.37*exp(-24.*uv.x),angle);
        base+=.036*pow(1.-abs(norm.z),1.9);
      }else if(flip>.0001&&flip<.9999){
        lux*=1.-shadow(q)*.45;
      }
      lux*=crease*(.846+.154*smoothstep(.0,.026,edges));
      glow=vec3(1.,.987,.959);
    }
    float w=q.x*.78+q.y*.46-2.23*sin(.29*t);
    float gleam=exp(-.026*w*w);
    float blind=smoothstep(-.86,.25,cos(w*.82+.24*sin(.22*t)));
    lux*=.947+.055*gleam+.035*blind;
    lux*=1.-.52*dot(screen,screen);
    color=vec4(base*glow*lux+vec3(.044,.026,.009)*gleam*(.34+.66*blind),1.);
  }`))
  gl.linkProgram(prog)
  if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog))
  gl.useProgram(prog)
  const uniform=k=>gl.getUniformLocation(prog,k)
  const U=Object.fromEntries(['eye','drift','pass','dims','kind','t','flip'].map(k=>[k,uniform(k)]))
  for(const [i,k] of ['face','verso','mask'].entries())gl.uniform1i(uniform(k),i)
  function texture(img){
    const tex=gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D,tex)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,img?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR)
    if(img){
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)
      gl.generateMipmap(gl.TEXTURE_2D)
      img.width=1
    }else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,640,384,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
    return tex
  }
  const paper=vellum(),chart=atlasPolar()
  const page=(left,year)=>texture(sheet(paper,chart,left,year))
  const title37=page(true,1937),title53=page(true,1953),map37=page(false,1937),map53=page(false,1953)
  paper.width=chart.width=1
  const leather=texture(cover()),wood=texture(desk()),mask=texture()
  const target=gl.createFramebuffer()
  gl.bindFramebuffer(gl.FRAMEBUFFER,target)
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,mask,0)
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Sombra do livro')
  gl.bindFramebuffer(gl.FRAMEBUFFER,null)
  function use(i,tex){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tex)}
  use(1,title53)

  // Malhas indexadas, com textura orientada do alto para baixo na folha.
  function mesh(n,m,fn){
    const vao=gl.createVertexArray(),vertex=gl.createBuffer(),index=gl.createBuffer()
    const xy=new Float32Array((n+1)*(m+1)*5),ix=new Uint16Array(n*m*6)
    gl.bindVertexArray(vao)
    gl.bindBuffer(gl.ARRAY_BUFFER,vertex)
    for(let k=0;k<2;k++){
      gl.enableVertexAttribArray(k)
      gl.vertexAttribPointer(k,3-k,gl.FLOAT,false,20,k*12)
    }
    for(let j=0;j<m;j++)for(let i=0;i<n;i++){
      const a=j*(n+1)+i,b=a+n+1
      ix.set([a,b,a+1,a+1,b,b+1],(j*n+i)*6)
    }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,index)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW)
    function update(point){
      let k=0
      for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
        const u=i/n,v=j/m,[x,y,z]=point(u,v)
        xy[k++]=x;xy[k++]=y;xy[k++]=z;xy[k++]=u;xy[k++]=v
      }
      gl.bindBuffer(gl.ARRAY_BUFFER,vertex)
      gl.bufferData(gl.ARRAY_BUFFER,xy,fn?gl.STATIC_DRAW:gl.DYNAMIC_DRAW)
    }
    if(fn)update(fn)
    return {
      update,
      draw(tex,kind){
        gl.uniform1i(U.kind,kind)
        use(0,tex)
        gl.bindVertexArray(vao)
        gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0)
      }
    }
  }

  const W=6.91,H=4.055,coverW=7.255,coverH=4.36
  const block=(w,h,z)=>mesh(1,1,(u,v)=>[(2*u-1)*w,(1-2*v)*h,z])
  const edge=(a,b,base,height)=>mesh(1,1,(u,v)=>[
    a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,base+(1-v)*height])
  const deskPlane=block(12.46,8.56,-.49),binding=block(coverW,coverH,-.198)
  const edging=[],gild=[]
  for(const d of [-1,1]){
    edging.push(edge([-coverW,d*coverH],[coverW,d*coverH],-.46,.27))
    edging.push(edge([d*coverW,-coverH],[d*coverW,coverH],-.46,.27))
    gild.push(mesh(1,42,(u,v)=>[d*(W+.049+.028*cos(6*v)),(2*u-1)*H,.34-.525*v]))
  }
  function shape(u,v){
    const bow=.237*sin(PI*powU(u))
    return .357+bow-.305*Math.exp(-25*u)+u*.014*sin(TAU*v+.41)
  }
  function powU(u){return Math.pow(u,.57)}
  for(let d of [-1,1])for(let sign of [-1,1]){
    gild.push(mesh(90,4,(u,v)=>[
      d*(.022+u*(W+.024)),sign*(H+.026+.006*sin(v*13.)),
      -.194+(1-v)*(.177+shape(u,0))]))
  }
  const sheets=[-1,1].map(dir=>mesh(96,28,(u,v)=>[dir*W*u,(1-2*v)*H,shape(u,v)]))
  const marker=mesh(10,12,(u,v)=>[
    .36+(u-.5)*.341+.186*v+.089*sin(v*PI),
    -4.11-1.204*v+.165*(1-abs(2*u-1))*Math.pow(v,8),
    -.14-.312*v+.068*sin(2.4*PI*v)])
  const leaf=mesh(104,32)
  // Integra a inclinação ao longo de cada faixa da folha. Assim o papel dobra
  // sem encolher ao ficar de perfil. A ponta superior parte um pouco antes.
  function leafShape(f){
    const lift=sin(PI*f)
    let x=0,z=0
    leaf.update((u,v)=>{
      if(u===0){x=0;z=0}
      else{
        const a=u-.5/104
        const curl=1.38*(a-.5)+.73*(.5-v)+.21*sin(PI*a)
        const theta=PI*f+lift*curl
        x+=W/104*cos(theta)
        z+=W/104*sin(theta)
      }
      const side=cos(PI*f)
      return [
        x,(1-2*v)*H+lift*u*u*.13*(v-.66),
        z+.046+(1-lift)*shape(u,v)+lift*(.059+.10*sin(PI*u))+.007*side*u]
    })
  }
  gl.disable(gl.CULL_FACE)
  gl.disable(gl.BLEND)
  gl.depthFunc(gl.LEQUAL)
  return function draw(t=0,p=0,flip=0,detail=0){
    const f=Math.min(1,Math.max(0,flip)),progress=Math.min(1,Math.max(p,0))
    const w=canvas.width,h=canvas.height,turn=sin(PI*f)
    gl.useProgram(prog)
    gl.uniform2f(U.dims,w,h)
    gl.uniform1f(U.t,t)
    gl.uniform1f(U.flip,f)
    const angle=.047-.075*progress+.009*sin(.353*t)
    const tilt=.378-.177*progress+.023*cos(.43*t)+.128*turn
    const scale=111+9.6*progress+1.24*sin(.51*t)-10*turn+75*detail
    gl.uniform4f(U.eye,cos(angle),sin(angle),tilt,scale)
    gl.uniform2f(U.drift,.372-.728*progress+.045*sin(.41*t)-4.74*detail,.106+.04*sin(.57*t)-.286*turn+.06*detail)
    leafShape(f)
    if(f>.0001&&f<.9999){
      use(2,wood)
      gl.bindFramebuffer(gl.FRAMEBUFFER,target)
      gl.viewport(0,0,640,384)
      gl.disable(gl.DEPTH_TEST)
      gl.clearColor(0,0,0,1)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform1i(U.pass,1)
      leaf.draw(map37,3)
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER,null)
    gl.viewport(0,0,w,h)
    gl.enable(gl.DEPTH_TEST)
    gl.clearColor(.052,.027,.018,1)
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
    gl.uniform1i(U.pass,0)
    use(2,mask)
    deskPlane.draw(wood,0)
    binding.draw(leather,5)
    for(let e of edging)e.draw(leather,5)
    for(let e of gild)e.draw(wood,4)
    marker.draw(leather,6)
    if(f<1)sheets[0].draw(title37,1)
    if(f>0)sheets[1].draw(map53,2)
    leaf.draw(map37,3)
    gl.bindVertexArray(null)
  }
}
