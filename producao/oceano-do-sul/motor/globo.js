// Esfera ortográfica por interseção de raios. A câmera, os rótulos e as
// linhas usam a mesma base ortonormal. (0,0) da textura = 180° O, 90° N.
'use strict';
window.criarGlobo=function criarGlobo(surface,atlas){
 const gl=surface.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'})
 if(!gl) throw Error('WebGL 2 indisponível')
 const program=gl.createProgram()
 for(const [kind,source] of [[gl.VERTEX_SHADER,`#version 300 es
 void main(){
   vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
   gl_Position=vec4(p*2.-1.,0,1);
 }`],[gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;
 uniform vec3 camera;
 uniform mat3 frame;
 uniform sampler2D earth;
 uniform float time;
 uniform float limit;
 uniform float lineStrength;
 out vec4 color;
 const float pi=3.14159265359;
 float noise(vec2 p){
   vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
   q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);
 }
 float stars(vec2 p,float scale){
   vec2 g=floor(p/scale);
   float f=noise(g);
   vec2 delta=fract(p/scale)-vec2(.12+.76*noise(g+1.),.12+.76*noise(g-1.));
   float l=length(delta)*scale;
   return smoothstep(.78,.99,f)*(exp(-l*l*(3.2-2.75*f))+.08*exp(-.9*l))*.67;
 }
 void main(){
   vec2 pixel=gl_FragCoord.xy;
   vec2 q=(pixel-camera.xy)/camera.z;
   float r=length(q),dist=(r-1.)*camera.z;
   vec3 glow=vec3(.20,.53,.73);
   vec3 bg=mix(vec3(.018,.046,.086),vec3(.070,.151,.213),
     exp(-.0000015*dot(pixel-vec2(860,730),pixel-vec2(860,730))));
   float grain=noise(pixel)-.5;
   if(dist>-.9){
     vec2 starsXY=pixel+vec2(.91,-.56)*time;
     bg+=vec3(.82,.93,1.)*(stars(starsXY,23.)+.45*stars(starsXY,14.));
     bg+=glow*(.35*exp(-max(0.,dist)*.023)+.65*exp(-max(0.,dist)*.189));
   }
   if(dist>.8){color=vec4(bg+grain*.023,1);return;}
   vec3 n=normalize(vec3(q,sqrt(max(0.,1.-dot(q,q)))));
   vec3 pos=frame*n;
   float lat=asin(clamp(pos.z,-1.,1.)),lon=atan(pos.y,pos.x);
   vec2 uv=vec2(lon/(2.*pi)+.5,.5-lat/pi);
   // As derivadas da longitude são periódicas inclusive no antimeridiano.
   vec2 dx=dFdx(uv),dy=dFdy(uv);
   dx.x-=round(dx.x);dy.x-=round(dy.x);
   vec3 tx=textureGrad(earth,uv,dx,dy).rgb;
   float land=smoothstep(.28,.60,tx.r-tx.b*.24);
   float ice=land*(1.-smoothstep(-1.11,-1.06,lat));
   float deep=(1.-land);
   vec3 rock=vec3(.985,.9,.76)*(.23+.79*tx.r);
   vec3 snow=mix(vec3(.28,.54,.67),vec3(.96,.981,.983),smoothstep(.44,1.04,tx.r));
   vec3 sea=tx*vec3(.95,1.13,1.19)+vec3(.006,.0,.015);
   float wave=sin(uv.x*984.+sin(uv.y*431.)+time*1.21)*sin(uv.y*723.+cos(uv.x*302.)+time*1.48);
   sea+=vec3(.01,.03,.032)*(wave*.42+.1);
   // A cor da água e o paralelo geográfico podem ser animados separadamente.
   vec3 rgb=mix(sea,rock,land);
   rgb=mix(rgb,snow,ice);
   float aa=max(.0002,fwidth(lat));
   float polar=1.-smoothstep(limit-aa,limit+aa,lat);
   rgb=mix(rgb,vec3(.08,.55,.64),polar*lineStrength*.41*deep);
   vec3 light=normalize(vec3(-.49,.58,1.));
   float f=dot(n,light);
   rgb*=.55+.46*max(0.,f);
   vec3 halfV=normalize(light+vec3(0.,0.,1.));
   rgb+=deep*vec3(.11,.23,.28)*pow(max(0.,dot(n,halfV)),24.);
   float limb=pow(1.-n.z,3.);
   rgb+=vec3(.25,.56,.83)*limb+.10*glow*pow(1.-n.z,1.6);
   rgb=mix(rgb,min(rgb,vec3(.988,.973,.952)),land);
   rgb+=vec3(.48,.76,.84)*exp(-abs(dist)*.36);
   rgb=mix(rgb,bg,smoothstep(-.9,.8,dist));
   color=vec4(rgb+grain*.021,1.);
 }`]]){
  let shader=gl.createShader(kind);gl.shaderSource(shader,source)
  gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(program,shader);gl.deleteShader(shader)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 const loc=s=>gl.getUniformLocation(program,s)
 const u={}; for(const n of ['camera','frame','time','limit','lineStrength'])u[n]=loc(n)
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
 gl.generateMipmap(gl.TEXTURE_2D)
 const rad=Math.PI/180, {sin,cos}=Math
 return function globe(t,{x=960,y=540,r=550,lon=0,lat=-90,limit=-60,amount=0}){
   let a=lon*rad,b=lat*rad,ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b)
   gl.uniformMatrix3fv(u.frame,false,[-sa,ca,0,-ca*sb,-sa*sb,cb,ca*cb,sa*cb,sb])
   gl.uniform3f(u.camera,x,1080-y,r);gl.uniform1f(u.time,t)
   gl.uniform1f(u.limit,limit*rad);gl.uniform1f(u.lineStrength,amount)
   gl.viewport(0,0,1920,1080);gl.drawArrays(gl.TRIANGLES,0,3)
   function point(lon1,lat1){
     const h=rad*(lon1-lon),g=rad*lat1,k=cos(g)*cos(h)
     return [x+r*cos(g)*sin(h),y-r*(cb*sin(g)-sb*k),sb*sin(g)+cb*k]
   }
   function path(c,fn,color,w=3,steps=250){
     c.beginPath();let pen=false
     for(let i=0;i<=steps;i++){
       const [a,b,z]=point(...fn(i/steps))
       if(z<0){pen=false;continue}
       pen?c.lineTo(a,b):c.moveTo(a,b);pen=true
     }
     c.lineWidth=w;c.strokeStyle=color;c.stroke()
   }
   return {x,y,r,lon,lat,point,path}
 }
};
