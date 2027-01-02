// Planisfério em malha. A última linha de vértices converge para o Polo Sul.
'use strict'
window.criarCarta=(canvas,atlas)=>{
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'})
 const pr=gl.createProgram()
 for(const [type,src] of [[gl.VERTEX_SHADER,`
 uniform vec4 frame;
 uniform vec3 rot;
 out vec2 st;
 out vec3 surface;
 out float curve;
 void main(){
   int i=gl_VertexID/6,j=gl_VertexID%6;
   vec2 corner=vec2(j==1||j==3||j==4?1.:0.,j==2||j==4||j==5?1.:0.);
   st=(vec2(float(i%240),float(i/240))+corner)/vec2(240.,120.);
   float l=(st.x-.5)*6.28318530718;
   float a=(.5-st.y)*3.14159265359;
   float k=rot.x,b=rot.y;
   float X=cos(a)*sin(l);
   float Y=sin(a)*cos(b)-cos(a)*cos(l)*sin(b);
   float Z=sin(a)*sin(b)+cos(a)*cos(l)*cos(b);
   surface=vec3(X,Y,Z);
   float bend=sin(3.14159265*k);
   vec2 plano=vec2(st.x-.5,(.5-st.y)*.5);
   vec2 xy=mix(plano,vec2(X,Y)*.272,k);
   xy.y+=.09*bend*sin(st.x*3.14159265);
   curve=bend;
   vec2 px=frame.xy+vec2(1.,-1.)*frame.z*xy;
   gl_Position=vec4(px/vec2(960.,-540.)+vec2(-1.,1.),-.8*k*Z,1.);
 }`],[gl.FRAGMENT_SHADER,`
 uniform sampler2D earth;
 uniform vec3 rot;
 in vec2 st;
 in vec3 surface;
 in float curve;
 out vec4 color;
 void main(){
   vec3 tx=texture(earth,st).rgb;
   float land=smoothstep(.28,.6,tx.r-tx.b*.24);
   vec3 tissue=mix(vec3(.676,.523,.326),vec3(1.,.951,.801),smoothstep(.34,.99,tx.r));
   tissue=mix(tissue,vec3(.808,.902,.931),smoothstep(.83,.87,st.y));
   vec3 sea=vec3(.018,.119,.218)+vec3(.034,.284,.359)*smoothstep(.11,.56,tx.g);
   vec3 p=mix(sea,tissue,land);
   vec2 a=st*vec2(24.,12.);
   vec2 gap=abs(fract(a+.5)-.5)/max(vec2(.0001),fwidth(a));
   float line=1.-smoothstep(.3,1.28,min(gap.x,gap.y));
   p=mix(p,vec3(.86,.89,.81),.16*line);
   float glow=max(0.,dot(normalize(surface),normalize(vec3(-.8,.51,.62))));
   p*=mix(1.01,.52+.81*glow,rot.x);
   p+=.035*sin(st.x*16.+rot.z*.57)+.09*curve;
   p+=vec3(.065,.19,.24)*pow(1.-max(0.,surface.z),2.)*rot.x;
   color=vec4(p,1.);
 }`]]){
    let sh=gl.createShader(type);gl.shaderSource(sh,'#version 300 es\nprecision highp float;\n'+src)
    gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
    gl.attachShader(pr,sh)
 }
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr))
 gl.useProgram(pr);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas)
 gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
 const fr=gl.getUniformLocation(pr,'frame'),rot=gl.getUniformLocation(pr,'rot')
 gl.clearColor(.022,.065,.116,1);gl.enable(gl.DEPTH_TEST)
 gl.viewport(0,0,canvas.width,canvas.height)
 return (t,{x=966,y=493,w=1450,k=0,b=-Math.PI/2})=>{
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform4f(fr,x,y,w,0);gl.uniform3f(rot,k,b,t)
   gl.drawArrays(gl.TRIANGLES,0,240*120*6)
   const rad=Math.PI/180,{cos,sin,PI}=Math
   function point(l,a){
     const u=l/360,v=a/360,X=cos(a*rad)*sin(l*rad),Y=sin(a*rad)*cos(b)-cos(a*rad)*cos(l*rad)*sin(b)
     return [x+w*((1-k)*u+k*.272*X),y-w*((1-k)*v+k*.272*Y+.09*sin(PI*k)*cos(u*PI)),1]
   }
   return {x,y,w,k,point}
 }
}
