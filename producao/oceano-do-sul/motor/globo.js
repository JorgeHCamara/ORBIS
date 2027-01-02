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
 uniform sampler2D fibres;
 uniform float limit;
 uniform float lineStrength;
 uniform vec2 sectors;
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
   return smoothstep(.865,.995,f)*(exp(-l*l*(3.2-2.75*f))+.105*exp(-.63*l))*.60;
 }
 // Grão do papel em coordenadas do planeta. Os níveis de detalhe filtram
 // as fibras finas durante a aproximação e no horizonte.
 vec2 paper(vec2 p){return texture(fibres,p/256.).rg-.5;}
 const mat2 turn=mat2(.8,.6,-.6,.8);
 const vec2 sun=vec2(-.80,.60);
 float ridge(vec2 p,vec2 warp){
   vec2 a=paper(p+warp),b=paper(turn*(p*2.41+warp*1.13));
   vec2 c=paper((p*5.47+warp*2.87)*turn),d=paper(p*12.9+warp*5.7);
   return abs(a.x+.47*b.x+.18*c.x)+.50*abs(b.y+.38*c.y)+.20*abs(c.x)+.056*d.x;
 }
 vec3 calota(vec3 pos,vec3 n,vec3 tx,float light){
   // O relevo do atlas é preservado. A textura de gravura usa a projeção
   // polar local; ela não se concentra nos meridianos nem cria uma costura.
   vec2 p=pos.xy*28.;
   vec2 warp=paper(p*.53)*1.73+paper(turn*p*1.29)*.69;
   // Diferença central na direção da luz evita blocos de 2×2 na neve.
   vec2 dir=(frame*vec3(sun,0.)).xy*.055;
   float facet=clamp((ridge(p+dir,warp)-ridge(p-dir,warp))*2.9,-1.,1.)*smoothstep(.13,.65,n.z);
   float body=smoothstep(.046,.32,length(pos.xy));
   float cut=(.28+.72*body)*(.85+.30*warp.x);
   float relief=clamp(.54+1.02*(tx.r-.90)+cut*(.35*facet+.10*warp.y),0.,1.);
   vec3 ice=mix(vec3(.43,.68,.80),vec3(.91,.966,.982),smoothstep(.08,.67,relief));
   ice=mix(ice,vec3(1.,.994,.946),smoothstep(.55,.92,relief));
   return ice*mix(vec3(.59,.73,.82),vec3(1.025,1.018,1.),light);
 }
 void main(){
   vec2 pixel=gl_FragCoord.xy*${(1920/surface.width).toFixed(4)};
   vec2 q=(pixel-camera.xy)/camera.z;
   float r=length(q),dist=(r-1.)*camera.z;
   float incidence=dot(q/max(r,.001),sun);
   float skyLight=.36+.64*smoothstep(-.86,1.,incidence);
   float sunrise=pow(max(0.,incidence),24.);
   vec3 glow=mix(vec3(.096,.44,.86),vec3(.35,.76,.97),skyLight);
   vec3 bg=vec3(.011,.029,.062);
   float grain=noise(pixel)-.5;
   if(dist>-.9){
     float d=max(0.,dist);
     vec2 dust=paper(pixel*.0048);
     float scatter=.74+.22*dust.x+.09*dust.y;
     bg+=vec3(.64,.83,.97)*(stars(pixel,25.)+.56*stars(pixel,17.));
     bg+=glow*skyLight*(.21*scatter*exp(-d*.0048)+.23*exp(-d*.027)+.51*exp(-d*.154));
     bg+=vec3(.35,.26,.128)*sunrise*(.7*exp(-d*.031)+.25*exp(-d*.007));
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
   vec3 key=normalize(vec3(sun,.82));
   float light=smoothstep(-.42,1.06,dot(n,key));
   vec3 rock=mix(vec3(.65,.48,.32),vec3(.988,.91,.765),clamp((tx.r-.4)*1.65,0.,1.));
   rock+=clamp(tx.r-.88,-.16,.14)*vec3(.28,.38,.49);
   rock*=mix(vec3(.57,.60,.67),vec3(1.04,1.01,.98),light);
   vec3 snow=calota(pos,n,tx,light);
   // O azul do atlas contém o sombreado do fundo submarino. Reservar as
   // cores mais claras para a margem continental e a reflexão do sol.
   vec2 water=pos.xy*6.8+pos.z*vec2(1.74,-1.73);
   vec2 eddy=paper(water)+.46*paper(turn*water*2.41);
   vec2 pool=paper(water*2.95+eddy*1.85);
   float shelf=smoothstep(.257,.557,tx.b);
   float tone=clamp((tx.b-.246)*1.33,-.079,.156);
   vec3 sea=vec3(.026,.156,.279)+vec3(.16,.88,1.06)*tone;
   sea+=vec3(.026,.095,.128)*(eddy.x+.43*pool.x);
   sea+=vec3(.045,.185,.16)*shelf;
   sea*=mix(vec3(.52,.49,.59),vec3(1.20,1.35,1.38),light);
   float aa=max(.0002,fwidth(lat));
   float polar=1.-smoothstep(limit-aa,limit+aa,lat);
   sea+=vec3(.011,.123,.089)*polar*lineStrength*(.64+.36*light)*(1.-shelf*.68);
   float spec=max(0.,dot(n,normalize(key+vec3(0.,0.,1.))));
   float detail=paper((turn*water)*vec2(32.,107.)+eddy*27.).x;
   sea+=vec3(.091,.16,.16)*pow(spec,19.)*(.94+.52*pool.y)*(1.-shelf*.54);
   sea+=vec3(.125,.135,.124)*pow(spec,93.)*(.72+.59*detail+.32*eddy.y)*(1.-shelf*.74);
   vec3 rgb=mix(mix(sea,rock,land),snow,ice);
   // Reivindicações no continente. O mar continua com a cor da água.
   if(sectors.x>0. && ice>.001 && lat< -pi/3.){
     float x=degrees(lon);
     bool ar=x>=-74.&&x<=-25.,cl=x>=-90.&&x<=-53.,uk=x>=-80.&&x<=-20.;
     bool freeArea=x< -90. && x> -150.;
     vec3 dye;
     if(freeArea)dye=mix(vec3(.68,.83,.86),vec3(1.,.67,.17),sectors.y);
     else if(cl||ar||uk)dye=cl&&ar&&uk?vec3(.75,.12,.12):ar?vec3(.27,.51,.65):cl?vec3(.91,.41,.22):vec3(.52,.34,.66);
     else if(x< -150.||x>=160.)dye=vec3(.36,.55,.83);
     else if(x<45.)dye=vec3(.16,.45,.47);
     else if(x>=136.&&x<142.)dye=vec3(.71,.32,.5);
     else dye=vec3(.89,.61,.23);
     float h=sin((pixel.x+pixel.y)*.53);
     float stripe=smoothstep(-.18,.54,h);
     if(ar&&cl&&uk)stripe=max(stripe,smoothstep(-.18,.54,sin((pixel.x-pixel.y)*.54)));
     vec3 paint=dye*(.86+.18*light);
     rgb=mix(rgb,paint,ice*sectors.x*(.55+.37*stripe));
   }
   // Atmosfera no limbo. A luz rasante é mais quente na face iluminada.
   float limb=max(0.,1.-n.z);
   float haze=skyLight*(.17*limb*limb+.83*pow(limb,4.6));
   rgb=mix(rgb,glow,haze*.59);
   rgb+=(glow*haze*.62+vec3(.43,.296,.121)*sunrise*pow(limb,2.93))*(1.-.59*land);
   rgb+=vec3(.73,.92,1.)*(.32+.46*skyLight)*exp(-abs(dist)*.395);
   rgb=mix(rgb,bg,smoothstep(-.9,.8,dist));
   color=vec4(rgb+grain*.019,1.);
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
 const u={}; for(const n of ['camera','frame','limit','lineStrength','sectors'])u[n]=loc(n)
 gl.activeTexture(gl.TEXTURE0)
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
 gl.generateMipmap(gl.TEXTURE_2D)
 const af=gl.getExtension('EXT_texture_filter_anisotropic')
 if(af)gl.texParameterf(gl.TEXTURE_2D,af.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,gl.getParameter(af.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))
 // Uma única textura de ruído, reproduzível e filtrada em todas as escalas.
 const grain=new Uint8Array(256*256*2)
 let seed=1937
 for(let i=0;i<grain.length;i++){
   seed=(Math.imul(1664525,seed)+1013904223)>>>0
   grain[i]=seed>>>24
 }
 gl.activeTexture(gl.TEXTURE1)
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RG8,256,256,0,gl.RG,gl.UNSIGNED_BYTE,grain)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
 gl.generateMipmap(gl.TEXTURE_2D)
 gl.uniform1i(loc('fibres'),1)
 const rad=Math.PI/180, {sin,cos}=Math
 return function globe(t,{x=960,y=540,r=550,lon=0,lat=-90,limit=-60,amount=0,claims=0,unclaimed=0}){
   let a=lon*rad,b=lat*rad,ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b)
   gl.uniformMatrix3fv(u.frame,false,[-sa,ca,0,-ca*sb,-sa*sb,cb,ca*cb,sa*cb,sb])
   gl.uniform3f(u.camera,x,1080-y,r)
   gl.uniform1f(u.limit,limit*rad);gl.uniform1f(u.lineStrength,amount);gl.uniform2f(u.sectors,claims,unclaimed)
   gl.viewport(0,0,surface.width,surface.height);gl.drawArrays(gl.TRIANGLES,0,3)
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
