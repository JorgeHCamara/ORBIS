'use strict'
window.shadersORBIS=(()=>{
const header=`#version 300 es
precision highp float;
`
const camera=`
uniform vec4 view;    // centro, escala em px/grau, distância focal
uniform vec4 orbit;   // cos e sen de rotação e inclinação
uniform sampler2D geo;
uniform float amplitude;
vec2 uvOf(vec2 p){return vec2((p.x+62.)*.05,(10.-p.y)/15.);}
vec4 project(vec2 p,float z){
  vec2 q=p-view.xy;
  vec2 xy=vec2(q.x*orbit.x-q.y*orbit.y,q.x*orbit.y+q.y*orbit.x);
  z-=dot(q,q)*.008;
  float depth=1.+(xy.y*orbit.w-z*orbit.z)/view.w;
  return vec4(vec2(xy.x,xy.y*orbit.z+z*orbit.w)*view.z/vec2(960.,540.),(depth-1.)*.72,depth);
}
float heightAt(vec2 pt) {
  vec2 h=textureLod(geo,uvOf(pt),0.).rg;
  return (h.r*amplitude+.024)*smoothstep(.47,.593,h.g);
}
`
const landVS=header+camera+`
layout(location=0) in vec2 ll;
out vec2 p;
void main(){
  p=ll;
  gl_Position=project(ll,heightAt(ll));
}`
const landFS=header+camera+`
in vec2 p;
out vec4 color;
uniform float time,claim;
uniform sampler2D grain;
uniform vec2 screen;
float noise(vec2 a){return texture(grain,a).r-.5;}
float grid(vec2 ll){
  vec2 h=abs(fract(ll-.5)-.5)/max(fwidth(ll),vec2(.0001));
  return 1.-smoothstep(.06,.8,min(h.x,h.y));
}
void main(){
  vec2 uv=uvOf(p);
  vec4 h=texture(geo,uv);
  float d=h.g-.5;
  float coast=127.*abs(d)*abs(d);
  float lines=grid(p);
  vec2 screenUV=gl_FragCoord.xy/screen;
  float grainy=noise(gl_FragCoord.xy/256.);
  float fleck=noise(p*vec2(.28,.42));
  vec3 col;
  if(d<0.){
    // Ondas no oceano e filetes de profundidade ilustrativos.
    vec2 a=p*vec2(.055,.59);
    float tip=noise(a+vec2(-.013,.012)*time);
    float wind=noise(a*vec2(.47,.52)+vec2(.005,.009)*time);
    float sea=tip*.44+wind*.48;
    float shallows=exp(-coast*.133);
    col=mix(vec3(.023,.084,.164),vec3(.027,.245,.344),.22+.75*shallows);
    col+=vec3(.021,.125,.11)*exp(-coast*.34);
    col+=vec3(.04,.157,.183)*(wind*.12+sea*.27+grainy*.058);
    float strip=coast+wind*.055+sin(time*.9+p.y*6.)*.05;
    float curve=abs(fract(strip*.38-.041*time)-.5);
    col+=vec3(.09,.21,.23)*(1.-smoothstep(.005,.044,curve))*exp(-coast*.083)*.39;
    col+=vec3(.26,.50,.45)*pow(max(0.,1.-coast*.98),4.);
    col+=vec3(.22,.39,.45)*lines*.24;
    float glint=smoothstep(.225,.365,sea)*smoothstep(-.1,.86,screenUV.y);
    col+=glint*vec3(.18,.26,.28);
    col=mix(col,vec3(.014,.069,.12),.55*exp(-coast*1.8));
  }else{
    vec2 px=vec2(.00042,.00055);
    vec2 dh=vec2(texture(geo,uv+vec2(px.x,0.)).r-texture(geo,uv-vec2(px.x,0.)).r,
                 texture(geo,uv+vec2(0.,px.y)).r-texture(geo,uv-vec2(0.,px.y)).r);
    vec3 norm=normalize(vec3(-dh.x,dh.y,0.041));
    float sun=dot(norm,vec3(-.60,.46,.655))-.655;
    float secondary=noise(p*vec2(.12,.15))*.026+fleck*.038+grainy*.044;
    float gf=smoothstep(.505,.982,h.b);
    vec3 paper=mix(vec3(.928,.814,.626),vec3(.366,.587,.643),gf*.83);
    col=paper*(1.+.41*sun+secondary)+vec3(.093,.078,.044)*h.r;
    col-=vec3(.142,.119,.094)*smoothstep(.12,.94,h.r);
    float west=smoothstep(-52.12,-51.1,p.x+.63*(p.y-1.));
    float disputed=smoothstep(.01,.49,.502-h.b)*west*claim;
    float hatch=1.-smoothstep(.015,.07,abs(fract((p.x-p.y)*6.8)-.5));
    col=mix(col,vec3(.84,.274,.16),(.273+.215*hatch)*disputed);
    col-=vec3(.049,.045,.03)*lines;
    col=mix(col,vec3(.112,.405,.525),smoothstep(0.,1.,h.a)*.60);
    col+=vec3(.105,.119,.11)*exp(-coast*.98);
  }
  // Filete claro entre a terra e o mar.
  col=mix(col,vec3(1.,.908,.704),.79*(1.-smoothstep(.004,.027,abs(d))));
  vec2 s=screenUV*2.-1.;
  col*=1.04-.102*dot(s,s);
  color=vec4(col,1.);
}`
const lineVS=header+camera+`
layout(location=0) in vec2 a;
layout(location=1) in vec2 b;
layout(location=2) in vec2 prog;
uniform float cut, radius;
out vec2 local;
out float lengthPx;
vec2 project2(vec2 q){
 vec4 a=project(q,heightAt(q)+.012);
 return a.xy*vec2(960.,540.)/a.w;
}
void main(){
  float f=clamp((cut-prog.x)/(prog.y-prog.x),0.,1.);
  vec2 A=project2(a),B=project2(mix(a,b,f));
  vec2 axis=B-A;
  lengthPx=max(.0001,length(axis));
  vec2 dir=axis/lengthPx;
  int vertex=gl_VertexID%6;
  bool right=vertex==1||vertex==2||vertex==4;
  bool top=vertex==2||vertex==4||vertex==5;
  float gap=radius+1.25;
  local=vec2(right?lengthPx+gap:-gap,top?gap:-gap);
  vec2 pixel=A+dir*local.x+vec2(-dir.y,dir.x)*local.y;
  gl_Position=f>0.?vec4(pixel/vec2(960.,540.),0.,1.):vec4(-3.,-3.,0.,1.);
}`
const lineFS=header+`
in vec2 local;
in float lengthPx;
uniform vec4 ink;
uniform float radius;
out vec4 color;
void main(){
 float dist=length(local-vec2(clamp(local.x,0.,lengthPx),0.));
 float alpha=ink.a*(1.-smoothstep(radius-.75,radius+.75,dist));
 color=vec4(ink.rgb*alpha,alpha);
}`
const textVS=header+`
layout(location=0) in vec2 pos;
layout(location=1) in vec2 uv;
layout(location=2) in float visibility;
out vec2 tc;out float alpha;
void main(){
 tc=uv;alpha=visibility;
 gl_Position=vec4(pos/vec2(960.,-540.)+vec2(-1.,1.),0.,1.);
}`
const textFS=header+`
uniform sampler2D atlas;
in vec2 tc;in float alpha;
out vec4 color;
void main(){color=texture(atlas,tc)*alpha;}`
return {landVS,landFS,lineVS,lineFS,textVS,textFS}
})()