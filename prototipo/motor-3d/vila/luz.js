'use strict'
window.luzORBIS=(()=>{
const header=`#version 300 es
precision highp float;
precision highp int;
uniform vec3 eye,R,U,D;
uniform vec2 focal;
uniform vec3 ship;
uniform mat3 turn;
uniform float clock,travel,mirror;
uniform int kind;
const vec3 sun=vec3(.305,.126,-.944);
vec4 clip(vec3 w){
  vec3 a=w-eye;
  float z=dot(a,D);
  return vec4(focal*vec2(dot(a,R),dot(a,U)),1.004*z-1.20,z);
}
vec3 ray(vec2 uv){vec2 s=(2.*uv-1.)/focal;return D+s.x*R+s.y*U;}
vec3 lightPos(vec3 p){
  vec3 a=p-vec3(-8.,5.,-24.);
  vec3 L=normalize(vec3(.62,.85,-.54));
  vec3 right=normalize(cross(vec3(0.,1.,0.),L));
  return vec3(dot(a,right)/60.,dot(a,cross(L,right))/53.,-dot(a,L)/96.);
}
`
const noise=`
uniform sampler2D grain;
float n(vec2 uv){return texture(grain,uv/256.).r;}
float paper(vec2 pixel){return .026*(texture(grain,(pixel+.5)/256.).g-.5);}
float cloud(vec2 p){
  float a=n(p)*.54+n(p*2.09)*.26+n(p*4.3)*.13+n(p*8.8)*.07;
  return a;
}
float vignette(vec2 uv){vec2 q=uv*2.-1.;return 1.048-.163*dot(q,q);}
vec3 atmosphere(vec3 p){
  float h=max(p.y,0.);
  float dist=length(p-sun);
  vec3 col=mix(vec3(.98,.716,.469),vec3(.17,.36,.421),smoothstep(-.035,.29,h));
  col=mix(col,vec3(.035,.125,.209),smoothstep(.16,.55,h));
  float beam=exp(-3.75*dist);
  col=mix(col,vec3(1.,.86,.576),.89*beam);
  vec2 q=p.xy*vec2(6.,18.)+vec2(7.1-clock*.018,14.4);
  float mist=smoothstep(.47,.72,cloud(q))*smoothstep(.016,.098,h)*.56;
  col=mix(col,mix(vec3(.87,.62,.425),vec3(.98,.811,.562),beam),mist);
  float band=smoothstep(.53,.7,cloud(q*vec2(2.3,6.4)+1.47));
  col+=band*.066*vec3(1.,.78,.55);
  col+=vec3(.21,.165,.075)*exp(-10.*dist);
  col=mix(col,vec3(1.,.964,.771),1.-smoothstep(.043,.0447,dist));
  return col;
}
`
const full=header+`
out vec2 uv;
void main(){
  vec2 q=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
  uv=q;gl_Position=vec4(2.*q-1.,.99999,1.);
}`
const sky=header+noise+`
in vec2 uv;
out vec4 pixel;
void main(){
  vec3 d=normalize(ray(uv));d.y*=mirror;
  pixel=vec4(atmosphere(d)*vignette(uv)+paper(gl_FragCoord.xy),1.);
}`
const model=header+`
layout(location=0)in vec3 pos;
layout(location=1)in vec3 normal;
layout(location=2)in vec3 pigment;
out vec3 tint,world,norm;
vec3 flag(vec2 a){
  float f=a.x,b=a.y,w=8.5*f-5.4*clock+.64*b;
  return .025*vec3(575.26-16.5*b+186.*f,
      355.-96.*b-f*(9.+10.*sin(w)+4.*sin(14.*f-7.4*clock)) - 6.*sin(3.14*f),
      (8.+23.*f)*sin(w)*smoothstep(0.,.15,f)+5.*sin(13.*f-5.*clock)*f);
}
void main(){
  world=pos;norm=normal;tint=pigment;
  if(kind==2){
    world=flag(pos.xy);
    norm=normalize(cross(flag(pos.xy+vec2(.005,0))-world,flag(pos.xy+vec2(0,.005))-world));
  }
  if(kind==1 || kind==2){world=turn*world+ship;norm=turn*norm;}
  if(kind==0 && world.y>10. && world.z<0.){
    world.x+=.012*(world.y-10.)*sin(clock*1.42+world.z*.37+world.x*.27);
  }
  gl_Position=kind==3?vec4(lightPos(world),1.):clip(world*vec3(1.,mirror,1.));
}`
const depth=header+`
void main(){}`
const paint=header+noise+`
uniform highp sampler2DShadow shadow;
in vec3 tint,world,norm;
out vec4 pixel;
uniform vec2 resolution;
float visibility(vec3 st,float bias){
  if(max(abs(st.x),abs(st.y))>.99)return 1.;
  vec3 uv=.5+.5*st;uv.z-=bias;
  vec2 px=vec2(.000345,0.);
  return .25*(texture(shadow,uv+px.xyy)+texture(shadow,uv-px.xyy)+
             texture(shadow,uv+px.yxy)+texture(shadow,uv-px.yxy));
}
void main(){
  if(world.y<-.012)discard;
  vec3 dir=normalize(world-eye*vec3(1.,mirror,1.));
  vec3 N=normalize(norm);
  if(dot(N,dir)>0.)N=-N;
  vec3 L=normalize(vec3(.62,.85,-.54));
  float beam=max(dot(N,L),0.);
  float key=kind==0?visibility(lightPos(world),.00027+.00072*(1.-beam)):1.;
  float edge=pow(1.-abs(dot(N,dir)),3.);
  float light=.71+.17*N.y+.13*N.x+(.25+.63*beam)*key;
  light=clamp(light,.36,1.34);
  if(kind==1)light=.87+.15*N.x+.16*N.y+.29*beam;
  if(kind==2)light=.79+.39*max(dot(N,normalize(vec3(-.23,.15,1.))),0.);
  float glare=exp(-3.9*length(dir-sun));
  vec3 col=tint*light;
  col*=mix(vec3(.79,.905,1.02),vec3(1.085,1.01,.91),clamp(light-.21,.0,1.));
  col+=vec3(.14,.09,.035)*edge*(.25+key*beam);
  if(kind==0){
    float distance=length(eye-world);
    float depth=smoothstep(45.,145.,distance);
    float shore=smoothstep(56.,79.,distance);
    col=mix(col,vec3(.12,.292,.33),.13*shore);
    col*=vec3(.97,1.,.99);
    vec3 fog=mix(vec3(.267,.467,.46),vec3(1.,.805,.504),.12+.80*glare);
    col=mix(col,fog,.13*shore+.79*depth);
    col+=vec3(.28,.177,.081)*glare*glare;
    col*=.76+.24*smoothstep(0.,1.96,world.y);
  }else{
    col+=vec3(.026,.045,.056)*(1.-smoothstep(.4,3.5,world.y));
  }
  vec2 uv=gl_FragCoord.xy/resolution;
  pixel=vec4(col*vignette(uv)+paper(gl_FragCoord.xy),1.);
}`
const water=header+noise+`
in vec2 uv;
uniform sampler2D reflection;
out vec4 pixel;
void main(){
  vec3 d=ray(uv);
  if(d.y>-.025)discard;
  float z=-eye.y/d.y;
  vec3 w=eye+z*d;
  vec2 q=w.xz;
  gl_FragDepth=.5+.5*(1.004-1.20/z);
  // Ondulações menores sobre a corrente e a imagem refletida da margem.
  float t=clock;
  vec2 a=q*vec2(.54,2.81);
  float slow=n(q*vec2(.17,.54)-vec2(.12,.22)*t);
  float swell=n(a+vec2(.45,.68)*t+slow);
  float wave=n(a*vec2(2.6,3.1)-vec2(-.51,1.62)*t+2.*swell);
  float fine=n(a*vec2(6.2,7.8)+vec2(-.5,1.83)*t);
  float slope=(swell-.5)*.72+(wave-.5)*.72+(fine-.5)*.41;
  float limit=clamp(42./z,.26,1.8);
  vec2 offset=vec2(.015*slope,.054*slope+.006*(slow-.5))*limit;
  vec3 refl=texture(reflection,clamp(uv+offset,vec2(.001),vec2(.999))).rgb;
  vec3 col=mix(vec3(.017,.108,.173),vec3(.095,.365,.39),smoothstep(23.,92.,z)+.12*(slow-.5));
  col+=vec3(.067,.122,.109)*slope;
  col=mix(col,refl*vec3(.87,.99,1.),clamp(.76-limit*.31,.24,.69));
  vec3 v=normalize(d);
  float g=abs(v.x-sun.x+.02*(slow-.5)+.04*slope);
  float gold=exp(-g*(14.+18.*(1.-v.y)));
  col+=gold*vec3(.55,.321,.104)*(.24+.5*wave);
  float peak=smoothstep(.41,.56,slope);
  col+=peak*(vec3(.10,.17,.155)+gold*vec3(1.7,1.01,.55));
  // Esteira no referencial do casco. A largura cresce a partir da proa.
  vec3 b=transpose(turn)*(w-ship);
  float aft=b.x+15.65;
  float width=(1.-exp(-.31*max(0.,aft)))*3.05;
  float dist=abs(b.z);
  float behind=smoothstep(26.,34.,aft);
  float hull=abs(dist-width+.48*(swell-.5));
  float mask=smoothstep(-.3,1.,aft)*(1.-smoothstep(28.,39.,aft));
  col*=1.-.42*mask*(1.-smoothstep(width-.1,width+1.7,dist));
  float foam=exp(-2.1*hull)*mask*(.63+.72*travel);
  float crest=dist-.275*aft-.4*(slow-.5);
  float V=exp(-.11*max(0.,aft))*smoothstep(-.35,1.2,aft);
  float curl=V*exp(-1.55*abs(crest))*(.5+.5*cos(6.*crest+.65*t));
  float streak=exp(-.062*max(0.,aft-31.))*behind*(1.-smoothstep(1.,3.8+.052*aft,dist));
  float bubbles=n(vec2(.8*b.x-3.2*t,4.*b.z)+2.*swell);
  foam+=travel*(curl+.63*streak*(.4+.8*bubbles)+.79*V*exp(-.64*hull));
  float side=abs(dist-(width+.22+.092*aft+.65*(swell-.5)));
  foam+=.48*exp(-1.92*side)*mask*(.5+travel);
  col=mix(col,vec3(.91,.89,.73),clamp(foam*(.21+.93*wave+1.27*bubbles)*smoothstep(.045,.595,wave),0.,.98));
  col+=vec3(.1,.22,.21)*smoothstep(.32,.6,slope)*(.24+slow);
  pixel=vec4(col*vignette(uv)+paper(gl_FragCoord.xy),1.);
}`
const smoke=header+`
out vec2 st;
out float life;
void main(){
 int k=gl_VertexID/6;
 int i=gl_VertexID%6;
 float f=fract(float(k)/46.+clock*.305);
 float h=float(k)*77.87;
 float wind=f*11.45;
 vec3 center=ship+turn*vec3(1.083+wind+.42*f*sin(h+clock*2.),
    10.07+5.62*pow(f,.73)+.53*sin(12.*f+clock)*f+.44*f*cos(h),
    f*.52*cos(h+clock));
 st=vec2(i==1||i==2||i==4?1.:-1.,i==2||i==4||i==5?1.:-1.);
 center+=vec3(st.x,st.y*.81,0.)*(1.04+2.45*f+sin(h)*.25);
 gl_Position=clip(center*vec3(1.,mirror,1.));
 life=f;
}`
const haze=header+noise+`
in vec2 st;in float life;
out vec4 pixel;
void main(){
 float r=length(st)+.31*cloud(st*3.+life*5.+clock*.07);
 float alpha=(1.-smoothstep(.44,1.17,r))*.24*(1.-life)*smoothstep(.0,.04,life);
 vec3 c=mix(vec3(.054,.12,.154),vec3(.39,.411,.362),life+.12*st.y);
 pixel=vec4(c,alpha);
}`
return {full,sky,model,paint,depth,water,smoke,haze}
})()