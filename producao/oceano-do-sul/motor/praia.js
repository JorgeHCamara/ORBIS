// ORBIS • Lucky Bay, Austrália Ocidental. Ilustração original em escala métrica.
// A geometria, o ruído e os materiais são locais. A pose depende só do tempo solicitado.
window.criarPraia = function criarPraia(canvas) {
  'use strict';
  const gl=canvas.getContext('webgl2',{antialias:true,depth:true,alpha:false,
    preserveDrawingBuffer:false,powerPreference:'high-performance'});
  if(!gl) throw Error('Lucky Bay requer WebGL 2');
  const {sin,cos,PI,hypot}=Math, tau=2*PI;
  const mix=(a,b,t)=>a+(b-a)*t, add=(a,b,s=1)=>a.map((x,i)=>x+s*b[i]);
  const sub=(a,b)=>add(a,b,-1), mul=(a,s)=>a.map(x=>x*s);
  const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
  const unit=a=>mul(a,1/(hypot(...a)||1)), lerp=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t));
  function smooth(a,b,x){const f=Math.min(1,Math.max(0,(x-a)/(b-a)));return f*f*(3-2*f)}
  let seed=123456;
  function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  const color=hex=>[16,8,0].map(n=>((hex>>n)&255)/255);
  const vert=[],idx=[];
  function vertex(p,n,k,id){
    const i=vert.length/10;vert.push(...p,...n,...k,id);return i;
  }
  function triangle(a,b,c,k,id=0) {
    const n=unit(cross(sub(b,a),sub(c,a)));
    idx.push(vertex(a,n,k,id),vertex(b,n,k,id),vertex(c,n,k,id));
  }
  function grid(rows,closed=true){
    const n=rows[0].length;
    for(let i=1;i<rows.length;i++)for(let j=0;j<n-(closed?0:1);j++){
      const l=(j+1)%n,a=rows[i-1],b=rows[i];
      idx.push(a[j],a[l],b[j],a[l],b[l],b[j]);
    }
  }
  // Seções elípticas interpoladas, com normais contínuas entre os anéis.
  function loft(keys,paint,id,n=16,steps=3) {
    const path=[];
    for(let j=0;j<keys.length-1;j++) {
      const a=keys[Math.max(0,j-1)],b=keys[j],c=keys[j+1],d=keys[Math.min(j+2,keys.length-1)];
      for(let k=0;k<steps;k++) {
        const t=k/steps;
        path.push(b.map((x,i)=>x+.5*t*(c[i]-a[i]+t*(2*a[i]-5*x+4*c[i]-d[i]+t*(3*x-3*c[i]+d[i]-a[i])))));
      }
    }
    path.push(keys[keys.length-1]);
    const around=path.map(([x,y,z,r,w],i)=>{
      const [dx,dy]=sub(path[Math.min(i+1,path.length-1)],path[Math.max(i-1,0)]);
      const h=hypot(dx,dy)||1;
      return Array.from({length:n},(_,j)=>{
        const c=cos(tau*j/n)*Math.max(.0001,r);
        return [x-c*dy/h,y+c*dx/h,z+Math.max(.0001,w)*sin(tau*j/n)];
      });
    });
    grid(around.map((ring,i)=>ring.map((p,j)=>{
      const a=sub(around[Math.min(i+1,path.length-1)][j],around[Math.max(0,i-1)][j]);
      const b=sub(ring[(j+1)%n],ring[(j+n-1)%n]);
      const normal=unit(cross(b,a));
      const pigment=typeof paint==='function'?paint(p,cos(tau*j/n),sin(tau*j/n),i/(path.length-1)):paint;
      return vertex(p,normal,pigment,id);
    })));
  }
  function oval(center,radii,k,id=0,tilt=0,n=10,m=7,rough=0) {
    const turn=([x,y,z])=>[x*cos(tilt)-y*sin(tilt),y*cos(tilt)+x*sin(tilt),z];
    const rows=[];
    for(let j=0;j<=m;j++){
      const a=PI*(j/m-.5)*.9999, ring=[];
      for(let i=0;i<n;i++){
        const b=tau*i/n, dir=[cos(b)*cos(a),sin(a),sin(b)*cos(a)];
        const norm=unit(turn(dir.map((x,q)=>x/radii[q])));
        const scale=rough&&j&&j<m?1+rough*(rand()-.5):1;
        const point=add(center,turn(dir.map((x,q)=>x*radii[q]*scale)));
        ring.push(vertex(point,norm,typeof k==='function'?k(dir,point):k,id));
      }
      rows.push(ring);
    }
    grid(rows);
  }

  // As coxas se prolongam até os joelhos. O calcanhar se projeta para trás
  // e o quarto dedo de cada pata traseira é mais comprido que os demais.
  function kangaroo(id) {
    const tawny=color(id===10?0xab7852:0xc28b58), back=color(id===10?0x80604c:0x95674b);
    const sand=color(0xe7bc89), white=color(0xffebc1), tip=color(0x432e29);
    const soot=color(0x2f2425), eye=color(0x16151c), ear=color(0x994f42);
    const fur=(a,b,r)=>lerp(a,b,Math.max(0,Math.min(1,r)));

    // Cauda musculosa na base, com a ponta apoiada na areia.
    loft([[-1.568,.017,-.23,.001,.001],[-1.52,.022,-.22,.023,.027],
      [-1.34,.033,-.19,.035,.043],[-1.10,.048,-.144,.046,.059],
      [-.86,.074,-.105,.062,.076],[-.642,.149,-.063,.083,.083],
      [-.461,.30,-.032,.108,.108],[-.324,.465,-.011,.145,.14],
      [-.206,.611,0,.186,.178],[.014,.67,0,.111,.125]],
      (p,c,s,t)=>fur(fur(back,tawny,.56-.48*c),tip,1-smooth(.02,.25,t)),id);

    // Tronco afunilado, garupa larga, ventre e peito claros.
    loft([[-.064,.357,0,.004,.01],[-.075,.444,0,.173,.158],
      [-.080,.604,0,.273,.208],[-.045,.744,0,.263,.201],
      [.039,.904,0,.203,.163],[.110,1.036,0,.163,.138],
      [.154,1.143,0,.145,.125],[.178,1.25,0,.109,.099],
      [.196,1.354,0,.084,.078],[.204,1.425,0,.092,.089],
      [.219,1.484,0,.066,.068],[.233,1.499,0,.006,.008]],
      (p,c,s,t)=>fur(fur(tawny,back,smooth(-.1,1,c)),fur(sand,white,t),
        1-smooth(-.82,-.33+.13*t,c)),id+1,24,4);

    for(const d of [-1,1]) {
      const z=.144*d,dx=d===1?-.032:.066,thigh=(p,c,s,t)=>
        fur(fur(back,tawny,.85-.30*c),sand,smooth(.15,.96,c)*.8);
      // Calcanhar e tíbia.
      loft([[-.109+dx,.046,z*1.12,.026,.027],[-.116+dx,.079,z*1.10,.047,.048],
        [-.054+dx,.184,z*1.07,.043,.044],[.066+dx,.321,z*1.03,.062,.054],
        [.16+dx,.418,z,.094,.076],[.202+dx,.493,z,.049,.055]],
        (p,c,s,t)=>fur(fur(tawny,sand,.32+.29*c),tip,(1-smooth(.02,.36,t))*.52),id+7,14);
      loft([[-.112,.835,z*.74,.004,.001],[-.116,.773,z*.82,.121,.099],
        [-.074+dx*.2,.682,z,.179,.145],[.018+dx*.48,.576,z,.19,.144],
        [.114+dx*.83,.48,z,.146,.112],[.186+dx,.426,z,.089,.071],
        [.227+dx,.409,z,.008,.01]],thigh,id+8,20);
      loft([[-.15+dx,.063,z*1.1,.002,.001],[-.114+dx,.062,z*1.1,.05,.053],
        [.013+dx,.047,z*1.15,.042,.043],[.161+dx,.043,z*1.2,.037,.042],
        [.287+dx,.035,z*1.21,.033,.049],[.35+dx,.027,z*1.22,.008,.019]],
        (p,c,s,t)=>fur(fur(tawny,sand,.39),tip,smooth(.37,.84,t)),id+9,14);
      for(const r of [-1,0,1]) {
        const x=.33+dx-(r===0?0:.041),zz=z*1.22+.032*r;
        oval([x,.024,zz],[.052,.021,.018],tip,id+9,-.09,8,5);
        oval([x+.045,.014,zz],[.022,.009,.011],soot,id+9,-.24,8,4);
      }

      // Braços curtos, com dedos recolhidos.
      const dz=.105*d, x=d===1?0:.047;
      loft([[.144,1.159,dz*.68,.015,.018],[.147,1.116,dz,.066,.049],
        [.169+x*.36,1.020,dz*1.34,.049,.046],[.177+x,.949,dz*1.38,.04,.037],
        [.212+x,.922,dz*1.37,.043,.038],[.304+x,.862,dz*1.26,.031,.029],
        [.36+x,.81,dz*1.08,.023,.025],[.367+x,.776,dz,.029,.028],
        [.360+x,.727,dz*.89,.020,.023],[.346+x,.704,dz*.82,.005,.005]],
        (p,c,s,t)=>fur(fur(tawny,sand,.17+.2*c),soot,smooth(.55,.784,t)),id+2,13);
      for(let j=-1;j<=1;j++)
        oval([.353+x+j*.011,.732-j*.002,dz*.86+j*.012],[.009,.032,.009],tip,id+2,-.21,7,4);
    }

    // Testa, bochecha e focinho formam uma única superfície.
    loft([[.09,1.473,0,.002,.003],[.126,1.486,0,.085,.080],
      [.193,1.494,0,.119,.105],[.259,1.49,0,.11,.104],
      [.307,1.476,0,.084,.085],[.365,1.45,0,.064,.061],
      [.425,1.431,0,.049,.052],[.451,1.432,0,.016,.037]],
      (p,c,s,t)=>fur(fur(fur(tawny,back,smooth(.10,.94,c)),white,1-smooth(-.80,-.29,c)),
        tip,smooth(.63,.97,t)*.79),id+3,22);
    oval([.437,1.445,0],[.029,.032,.055],soot,id+3,-.1,14,9);
    oval([.406,1.395,0],[.039,.015,.039],sand,id+3,-.11);
    for(const d of [-1,1]){
      const z=d*.057;
      // Orelhas inclinadas para fora e para trás.
      const side=d===1?-.042:.099;
      loft([[.176,1.543,z,.014,.018],[.166,1.593,z*1.30,.025,.032],
        [.150+side*.29,1.658,z*1.68,.046,.032],[.114+side*.6,1.742,z*2,.051,.029],
        [.079+side*.85,1.814,z*2.23,.028,.016],[.051+side,1.851,z*2.37,.002,.002]],
        (p,c,s,t)=>fur(fur(fur(tawny,sand,.2+.42*s*d),ear,
             smooth(.26,.53,s*d-.54*c)*smooth(.1,.42,t)*(1-smooth(.73,.91,t))),
          tip,smooth(.78,1,t)*.95),id+(d===1?4:5),16,4);
      // Sobrancelhas, pálpebras, pupilas e reflexo do céu.
      oval([.279,1.54,d*.082],[.060,.023,.018],sand,id+3,-.12,12,6);
      oval([.279,1.511,d*.089],[.042,.032,.022],tip,id+3,.13,12,8);
      oval([.287,1.515,d*.104],[.026,.022,.012],eye,id+6,.16,12,7);
      oval([.295,1.523,d*.114],[.006,.006,.003],white,id+6,0,7,5);
      oval([.446,1.455,d*.046],[.013,.008,.007],eye,id+6,.37);
      oval([.402,1.410,d*.047],[.041,.004,.004],soot,id+3,-.145);
    }
  }
  kangaroo(10);
  kangaroo(20);

  // Granito arredondado da baía. Dois promontórios e as ilhotas ao fundo.
  function stone(x,z,r,h,w,base=0,far=false) {
    const k=lerp(color(0x8a817c),color(0xd3ad95),rand());
    oval([x,base,z],[r,h,w],(n,p)=>lerp(mul(k,.71),k,smooth(.06,.73,n[1])),
      far?3:0,(rand()-.5)*.4,far?10:14,far?6:9,far?.18:.095);
  }
  function cap(side,x,z,width,height,depth) {
    const curve=u=>height*(.08+.66*smooth(0,.66,u)+.34*sin(u*PI)**2+.11*sin(u*13));
    const crown=[0x5a6542,0x687345,0x848245,0x3e5943,0x41503a].map(color);
    for(let i=0;i<42;i++) {
      const u=i/41,h=curve(u),X=x+side*u*width,Z=z+depth*u;
      stone(X,Z,h*.91,h,h*.76,0,true);
      for(let j=0;j<4;j++) {
        const y=h*(.29+.72*rand()),r=.15+rand()*.28*h;
        if(u>.13)
          oval([X+(rand()-.5)*h,y,Z+.12+Math.sqrt(Math.max(0,h*h-y*y))*.63],
            [r*1.48,r*.68,r],crown[(rand()*5)|0],1,0,7,4,.39);
        const d=.045+(rand()**1.7)*(.16+.33*h);
        stone(X+rand()*h*.76,Z+.53*h+rand()*.80*h+.1,d*1.3,d,d,0,true);
      }
    }
  }
  cap(-1,-5.7,-20,15,3.36,15);
  cap(1,13.4,-33,24,2.86,17);
  for(let i=0;i<25;i++)
    stone(12.1+rand()*5.2,-68-rand()*4,.81+rand()*.93,.28+rand()*.68,1,0,true);
  for(let i=0;i<25;i++) {
    const x=-3.7-rand()*3;
    const r=.075+rand()**2*.72;
    stone(x,-4+rand()*2.4,r,.78*r,.81*r);
  }
  for(let i=0;i<240;i++){
    const x=rand()*11-5,z=rand()*7-4;
    if(z+4.4-x*.9<.55)continue;
    const r=.003+rand()**4*.023;
    oval([x,.002,z],[r,r*.45,r*.62],color(rand()<.5?0xc69e6e:0xf5e3c9),0,rand()*.3,6,3,.19);
  }
  function bush(x,z,r) {
    const sage=[0x4d6142,0x839453,0xabb160,0x556b4c,0x778f69,0x999d53].map(color);
    for(let i=0;i<21;i++){
      const a=i*2.4,h=r*(.3+.7*rand()),p=[x+r*cos(a)*.64,h*.25,z+r*sin(a)*.63];
      oval(p,[r*.49,h*.49,r*.44],sage[(6*rand())|0],1,0,7,4,.28);
      for(let j=0;j<10;j++){
        const t=rand()*tau,L=h*(.33+.8*rand()),u=[cos(t),0,sin(t)];
        const l=mul([sin(t),0,-cos(t)],r*.07);
        const b=add(p,u,.38*r),v=add(b,[0,.34*L,0]),e=add(add(v,u,L*.38),[0,L*.51,0]);
        const pigment=sage[(6*rand())|0];
        triangle(p,add(v,l),e,pigment,1);
        triangle(p,add(v,l,-1),e,mul(pigment,.8),1);
        if(rand()<.05)oval(e,[.015,.023,.015],color(0xffd865),1,0,5,3);
      }
    }
  }
  function tussock(x,z,r){
    for(let i=0;i<52;i++) {
      const a=i*2.39996,p=[x+.12*r*cos(a),0,z+.12*r*sin(a)];
      const w=r*.028, e=rand()*.68+.4,h=r*(1.31-e*.79);
      const P=[x+cos(a)*e*r*.32,h*.62,z+sin(a)*e*r*.32];
      const q=[x+cos(a)*e*r*.82,h,z+sin(a)*e*r*.82];
      const b=add(P,[-w*sin(a),0,w*cos(a)]);
      const k=lerp(color(0x77833a),color(0xecd67b),rand());
      triangle(p,b,q,k,2);triangle(p,add(P,[w*sin(a),0,-w*cos(a)]),q,mul(k,.72),2);
    }
  }
  for(let i=0;i<14;i++){
    const z=rand()*3.45-2.1,x=-2.92-rand()*1.7+.31*z;
    bush(x,z,.25+.57*rand());
    tussock(x+.42,z,.21+rand()*.29);
  }
  for(const args of [[-2.01,1,.55],[-1.58,1.62,.5],[-2.19,.76,.33],[3.03,2.19,.52],[3.19,1.9,.63],[2.77,1.68,.34]])
    tussock(...args);

  const vao=gl.createVertexArray();
  gl.bindVertexArray(vao);
  const coords=new Float32Array(vert);
  if(!coords.every(Number.isFinite))throw Error('Vértices inválidos na praia.');
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,coords,gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(idx),gl.STATIC_DRAW);
  [3,3,3,1].forEach((n,i)=>{
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i,n,gl.FLOAT,false,40,12*i);
  });
  const count=idx.length;
  idx.length=vert.length=0;
  function program(v,f) {
    const pr=gl.createProgram();
    for(const [kind,source] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
      const shader=gl.createShader(kind);
      gl.shaderSource(shader,'#version 300 es\nprecision highp float;\nprecision highp int;\n'+source);
      gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(pr,shader);gl.deleteShader(shader);
    }
    gl.linkProgram(pr);
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));
    const u={};
    for(let i=0;i<gl.getProgramParameter(pr,gl.ACTIVE_UNIFORMS);i++){
      const k=gl.getActiveUniform(pr,i).name;u[k]=gl.getUniformLocation(pr,k);
    }
    return {pr,u};
  }
  const common=`
    uniform vec3 eye,view,right,up;
    uniform vec2 focal;
    uniform float t,p;
    const vec3 light=vec3(.76,1.,-.42);
    vec3 shadowPos(vec3 w){
      vec2 xz=w.xz-w.y*light.xz;
      return vec3(xz.x*.212,xz.y*.275,.9-w.y*.86);
    }
    const vec3 adult=vec3(-.58,0.,.18);
    const vec3 calf=vec3(1.26,0.,-.46);
    // Focinho, pés, trajetória e sombras usam o mesmo rumo no plano da areia.
    const float heading=-.105;
    mat2 turn(float a) {float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
    const float launch=3.68, airTime=.5, land=launch+airTime;
    float flight(){return clamp((t-launch)/airTime,0.,1.);}
    float arc(float s){return 4.*s*(1.-s);}
    vec3 stepOfCalf(float s){
      vec2 advance=turn(heading)*vec2(.84*s,0.);
      float height=.5*9.81*airTime*airTime*s*(1.-s);
      return vec3(advance.x,height,advance.y);
    }
  `;
  const model=common+`
    layout(location=0) in vec3 position;
    layout(location=1) in vec3 normal;
    layout(location=2) in vec3 color;
    layout(location=3) in float part;
    out vec3 world,N,tint,local;
    flat out int kind;
    uniform int shadowPass;
    void main(){
      N=normal;world=position;local=position;tint=color;
      kind=int(part+.5);
      if(kind==1||kind==2){
        float w=min(world.y,.8)*(.047+.035*float(kind-1));
        world.x+=w*(sin(3.*t+5.*world.z+1.9*world.x)+.31*sin(5.6*t+5.*world.x));
        world.z+=w*.55*sin(2.*t+3.*world.x+world.z);
      }
      if(kind>=10){
        bool young=kind>=20;
        int bone=kind%10;
        float breath=sin(3.2*t+(young?3.7:0.));
        float look=smoothstep(.03,.16,p)-smoothstep(.275,.38,p);
        float watch=smoothstep(.39,.485,p)-smoothstep(.61,.745,p);
        float scan=smoothstep(.69,.84,p)-smoothstep(.89,1.,p);
        float perk=smoothstep(.12,.24,p)-smoothstep(.32,.405,p)
                  +smoothstep(.52,.63,p)-smoothstep(.79,.935,p);
        float s=flight(),liftOff=arc(s);
        float dip=smoothstep(launch-.70,launch-.15,t)-smoothstep(launch-.15,launch,t)
                 +.79*(smoothstep(land,land+.16,t)-smoothstep(land+.16,land+.82,t));
        float bow=young?-.27+.24*perk-.32*dip-.32*liftOff:
                        -.11+.21*look-.19*watch+.15*scan;
        if(bone>=4&&bone<=5){
          float at=young?.245:.175;
          float beat=p-.023*float(bone-4);
          float twitch=(exp(-1400.*pow(abs(beat-at),2.))+
                        exp(-1600.*pow(abs(beat-.652),2.)))*sin(104.*beat);
          float b=float(bone==4?1:-1);
          mat2 lift=turn(.54*twitch+b*.11*breath+.23*watch-.18*look+(young?.58*liftOff:0.));
          world.xy=vec2(.169,1.56)+lift*(world.xy-vec2(.169,1.56));
          N.xy=lift*N.xy;
        }
        if(bone>=3&&bone<=6) {
          vec3 hinge=vec3(.196,1.428,0.);
          mat2 tilt=turn((young?-.12+.25*perk+.32*liftOff+.23*dip:
                         .01+.125*look-.24*watch+.175*scan)+breath*.043);
          mat2 glance=turn((young?.04+.62*perk-.11*liftOff:
                           .06+1.05*look-.24*watch+.76*scan)+.08*sin(1.82*t));
          world-=hinge; world.xy=tilt*world.xy;world.xz=glance*world.xz;world+=hinge;
          N.xy=tilt*N.xy;N.xz=glance*N.xz;
        }
        if(bone==2){
          mat2 flex=turn(.077*breath+.12*bow+(young?.31*dip+.48*liftOff:0.));
          world.xy=vec2(.139,1.106)+flex*(world.xy-vec2(.139,1.106));N.xy=flex*N.xy;
        }
        if(bone>=1&&bone<=6) {
          float weight=bone==1?smoothstep(.65,1.03,world.y):1.;
          mat2 lean=turn((bow+breath*.024)*weight);
          world.y+=.022*breath*weight;
          if(bone==1) world.z*=1.+.055*breath*weight*(1.-smoothstep(1.1,1.4,world.y));
          world.xy=vec2(-.025,.746)+lean*(world.xy-vec2(-.025,.746));
          N.xy=lean*N.xy;
        } else if(bone==0){
          float tip=smoothstep(.24,1.54,-world.x);
          world.z+=.078*tip*sin(1.72*t);
          if(young) world.y+=tip*(.085*dip+liftOff*(.56-.41*s));
        }
        if(young){
          // Pés firmes na areia durante a flexão. A perna só gira ao redor
          // do quadril durante o voo, até os dedos tocarem o chão.
          if(bone>=7){
            if(bone==9){
              vec2 heel=vec2(world.z>0.?-.146:-.048,.062);
              mat2 toe=turn(liftOff*(-.20+.30*s));
              world.xy=heel+toe*(world.xy-heel);N.xy=toe*N.xy;
            }
            mat2 leg=turn(liftOff*(-.22+.40*smoothstep(.06,.84,s)));
            vec2 hip=vec2(-.076,.69);
            world.xy=hip+leg*(world.xy-hip); N.xy=leg*N.xy;
            if(bone!=9)world.x+=.116*dip*smoothstep(.13,.38,world.y)*(1.-smoothstep(.47,.72,world.y));
          }
          if(bone!=9)world.y-=.151*dip*smoothstep(.13,.68,world.y);
        }
        // A planta afunda ligeiramente na areia quando recebe o peso.
        if(bone>=7)world.y-=.011*(young?1.-liftOff:1.);
        mat2 az=turn(heading);
        world.xz=az*world.xz;N.xz=az*N.xz;
        world=world*(young?.713:1.)+(young?calf:adult);
        if(young)world+=stepOfCalf(s);
      }
      vec3 v=world-eye;
      float z=dot(v,view);
      gl_Position=shadowPass==1?vec4(shadowPos(world),1.):vec4(focal*vec2(dot(v,right),dot(v,up)),1.00035*z-.078,z);
    }
  `;
  const surfaces=common+`
    uniform highp sampler2DShadow shadows;
    uniform sampler2D paper;
    out vec4 pixel;
    float n(vec2 a){return textureLod(paper,a/256.,0.).r;}
    float fb(vec2 q){return .56*n(q)+.26*n(q*2.11)+.13*n(q*4.33)+.05*n(q*8.9);}
    float shadow(vec3 w){
      vec3 a=shadowPos(w)*.5+.5;
      if(max(abs(a.x-.5),abs(a.y-.5))>.497||a.z<0.||a.z>1.)return 1.;
      a.z-=.002;
      vec2 d=vec2(.00074,.00027);
      return .25*(texture(shadows,a+vec3(d,0.))+texture(shadows,a-vec3(d,0.))+
                  texture(shadows,a+vec3(-d.y,d.x,0.))+texture(shadows,a+vec3(d.y,-d.x,0.)));
    }
    vec3 finishColor(vec3 rgb){
      vec2 v=gl_FragCoord.xy/vec2(1920.,1080.)-.5;
      float grain=.019*(n(gl_FragCoord.xy)-.5);
      return rgb*(1.027-.235*dot(v,v))+grain;
    }
    const vec3 haze=vec3(.925,.897,.766);
  `;
  const material=surfaces+`
    in vec3 world,N,tint,local;
    flat in int kind;
    void main(){
      if(world.y<-.002)discard;
      vec3 V=normalize(eye-world),L=normalize(light),a=normalize(N);
      if(dot(V,a)<0.)a=-a;
      vec3 face=normalize(cross(dFdx(world),dFdy(world)));
      if(kind==3||kind==0)a=normalize(mix(a,face,.31));
      float direct=max(0.,dot(a,L));
      float lit=shadow(world+.005*a);
      float rim=pow(1.-clamp(dot(a,V),0.,1.),3.);
      vec3 k=tint;
      if(kind>=10){
        // Pelagem fina, clara na contraluz, com sombra sob o ventre.
        vec2 fur=vec2(local.x+local.z*.72-.27*local.y,local.y+local.x*.36);
        float hair=n(fur*vec2(415.,108.))-.5;
        k*=1.+.115*hair+.11*(fb(fur*32.)-.5);
        k*=.83+.17*smoothstep(.015,.147,world.y);
      }else if(kind==0||kind==3) {
        float grain=fb(world.xy*7.+world.zx*3.);
        k*=.87+.23*grain;
        k*=.67+.33*smoothstep(.0,.23,world.y);
      }
      vec3 ambient=vec3(.61,.63,.67)+.095*a.y+vec3(.16,.087,.028)*max(0.,-a.y);
      vec3 rgb=k*(ambient+vec3(.64,.55,.436)*direct*lit);
      rgb+=vec3(1.,.77,.49)*rim*(.035+.25*max(0.,dot(a,L)))*lit;
      if(kind==16||kind==26){
        rgb=tint+vec3(.45,.53,.57)*pow(max(dot(a,normalize(L+V)),0.),32.);
      }
      float distanceFog=1.-exp(-.013*max(0.,length(world-eye)-6.));
      rgb=mix(rgb,vec3(.665,.82,.807),distanceFog);
      if(kind==3)rgb=mix(vec3(.86,.97,.91),rgb,smoothstep(0.,.054+.047*sin(t*3.+world.x*5.),world.y));
      pixel=vec4(finishColor(rgb),1.);
    }
  `;
  const screen=`
    out vec2 uv;
    void main(){
      uv=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
      gl_Position=vec4(uv*2.-1.,.99999,1.);
    }
  `;
  const beach=surfaces+`
    in vec2 uv;
    float footprint(vec2 q){
      q=vec2(q.x,q.y-.18*q.x);
      return exp(-dot(q*vec2(6.5,19.),q*vec2(6.5,19.)));
    }
    float shade(vec2 q) {
      q=turn(-heading)*q;
      float a=length(q*vec2(1.51,3.6));
      vec2 nearFoot=(q-vec2(.085,.17))*vec2(4.6,17.);
      vec2 farFoot=(q-vec2(.183,-.17))*vec2(4.6,17.);
      return .15*exp(-a*a)+.35*(exp(-dot(nearFoot,nearFoot))+exp(-dot(farFoot,farFoot)));
    }
    vec3 sand(vec2 q,float shore,vec2 grain){
      vec3 k=mix(vec3(.955,.845,.695),vec3(1.,.975,.86),fb(q*1.61));
      k+=.045*(fb(q*vec2(8.,32.))-.5)+.086*(n(grain)-.5);
      float ripple=sin(46.*q.y+14.*q.x+4.*fb(q*2.1));
      k+=.014*ripple*smoothstep(.32,.71,fb(1.8*q));
      for(int i=0;i<5;i++) {
        vec2 d=q-vec2(-1.44-.57*float(i),.18+.15*float(i));
        k-=vec3(.13,.135,.13)*(footprint(d+vec2(.0,.127))+footprint(d-vec2(.095,.146)));
      }
      k*=mix(vec3(.766,.798,.83),vec3(1.),smoothstep(.76,1.46,shore+.22*fb(q*5.)));
      vec3 leap=stepOfCalf(flight());
      float contact=shade(q-adult.xz)+shade((q-calf.xz-leap.xz)/.713)*exp(-11.*leap.y);
      k*=1.-contact;
      return k*mix(vec3(.49,.535,.605),vec3(1.),shadow(vec3(q.x,0.,q.y)));
    }
    vec3 water(vec2 q,float shore,float range){
      float lateral=q.x+.59*q.y;
      float swell=fb(vec2(lateral*.74,shore*1.62-t*1.92));
      float d=-shore;
      float sea=smoothstep(.1,4.8,d);
      float deep=smoothstep(4.,18.,d)+.04*(swell-.5);
      float b=fb(q*.37+t*.04);
      vec3 base=mix(vec3(.61,.89,.827),vec3(.024,.74,.739),sea);
      base=mix(base,vec3(.04,.425,.548),deep);
      base=mix(base,vec3(.065,.286,.436),smoothstep(19.,50.,range));
      base+=vec3(.16,.11,.078)*(b-.46)+.095*(swell-.47);
      // Cristas oblíquas, borda de espuma e pequenos reflexos nas ondulações.
      float wave=.071*sin(t*1.91+q.x*1.63)+.089*sin(lateral*.85+t*.87);
      // Um novo rolo chega a cada 2,65 s. A água avança e depois recua
      // sobre a areia úmida, com o mesmo período das cristas no mar.
      float phase=t*2.371+.28*lateral-.63*swell;
      float swash=.695*sin(phase-.31*sin(phase))+.33*(swell-.5)+.106+wave;
      float u=d+swash;
      vec2 f=vec2(lateral-.19*t,shore-t*.58-.25*swash);
      float net=fb(f*14.+6.*swell);
      float detail=fb(f*32.+t*.81);
      float edge=u+.13*(net-.5);
      float froth=1.-smoothstep(.038,.24+.21*net,abs(edge));
      froth+=smoothstep(.34,.61,net+.18*(detail-.55))*(1.-smoothstep(.19,1.15,u))*smoothstep(-.037,.05,u);
      float crest=d-.29*swell-.17*sin(lateral*.84)-.29*b+.15*lateral+1.32*t;
      float front=mod(crest+.35,3.5);
      float foam=smoothstep(.036,.19,front)*(1.-smoothstep(.31,.95+.71*net,front));
      foam*=smoothstep(.14,.49,net+.22*b-.1*front+.12*detail);
      float breakers=smoothstep(.29,1.23,d)*(1.-smoothstep(5.,15.4,d));
      foam*=breakers;
      float trough=smoothstep(2.38,3.37,front)+1.-smoothstep(0.,.21,front);
      base*=1.-.23*trough*breakers;
      float ripple=n(vec2(q.x*2.8-.57*t,18.*q.y-3.08*t)+2.3*swell);
      float glint=smoothstep(.61,.89,ripple)*smoothstep(.26,.67,swell+.15*b);
      float nearWave=1.-smoothstep(12.,38.,range);
      base+=smoothstep(.12,.83,u)*vec3(.092,.17,.18)*(ripple-.37)*nearWave;
      base+=glint*vec3(1.,.94,.8)*(1.04-.62*deep)*smoothstep(0.,1.,d)*nearWave;
      base=mix(base,vec3(.928,.99,.955),clamp(foam+froth,0.,1.));
      base=mix(base,vec3(.457,.696,.743),smoothstep(24.,160.,range));
      if(shore< -1.3)return base;
      vec3 beachColor=sand(q,shore,q*417.);
      float wet=smoothstep(-.075,.035,edge);
      return mix(beachColor,base,wet);
    }
    vec3 sky(vec3 d){
      float h=d.y;
      vec3 k=mix(vec3(.862,.93,.893),vec3(.199,.624,.786),smoothstep(-.02,.213,h));
      k=mix(k,vec3(.064,.335,.559),smoothstep(.12,.45,h));
      float sun=pow(max(0.,dot(d,normalize(vec3(.79,.24,-.84)))),7.);
      vec2 q=d.xy*vec2(6.,23.)-vec2(.044*t,0.);
      float hazeCloud=smoothstep(.41,.699,fb(q+vec2(.14,.47)*fb(q*2.86)));
      k=mix(k,vec3(1.,.966,.869),.67*hazeCloud*smoothstep(.027,.118,h));
      return mix(k,vec3(1.,.895,.666),sun*.43);
    }
    void main(){
      vec2 st=(uv*2.-1.)/focal;
      vec3 d=normalize(view+st.x*right+st.y*up);
      vec3 rgb=sky(d);
      if(d.y<-.00001) {
        float range=min(570.,-eye.y/d.y);
        vec2 q=eye.xz+d.xz*range;
        float shore=q.y+4.4-.9*q.x+.085*sin(1.56*q.x);
        vec3 k;
        if(shore>1.17)k=sand(q,shore,q*417.);
        else k=water(q,shore,range);
        rgb=mix(rgb,k,smoothstep(0.,.00185,-d.y));
      }
      pixel=vec4(finishColor(rgb),1.);
    }
  `;
  const depth=program(model,'void main(){}'),paint=program(model,material),bay=program(screen,beach);
  const noise=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,noise);
  const data=Uint8Array.from({length:256*256},()=>Math.floor(256*rand()));
  gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,256,256,0,gl.RED,gl.UNSIGNED_BYTE,data);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  const size=1536, map=gl.createTexture(),light=gl.createFramebuffer();
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D,map);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,size,size,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
  for(const [key,value] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],
    [gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])
      gl.texParameteri(gl.TEXTURE_2D,key,value);
  gl.bindFramebuffer(gl.FRAMEBUFFER,light);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,map,0);
  gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)
    throw Error('Não foi possível criar as sombras da praia.');
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  return function draw(t,p) {
    // Câmera fixa. O apoio das patas fica visível em relação aos grãos de areia.
    const eye=[.05,1.61,5.3],aim=[.33,.891,-.2];
    const view=unit(sub(aim,eye)),right=unit(cross(view,[0,1,0])),up=cross(right,view);
    function use({pr,u},cast=0){
      gl.useProgram(pr);
      if(u.eye)gl.uniform3fv(u.eye,eye);
      if(u.view)gl.uniform3fv(u.view,view);
      if(u.up)gl.uniform3fv(u.up,up);
      if(u.right)gl.uniform3fv(u.right,right);
      if(u.focal)gl.uniform2f(u.focal,1.769,1.769*canvas.width/canvas.height);
      if(u.t)gl.uniform1f(u.t,t);
      if(u.p)gl.uniform1f(u.p,p);
      if(u.shadowPass)gl.uniform1i(u.shadowPass,cast);
      if(u.paper)gl.uniform1i(u.paper,0);
      if(u.shadows)gl.uniform1i(u.shadows,1);
    }
    gl.bindVertexArray(vao);
    gl.enable(gl.DEPTH_TEST);
    gl.bindFramebuffer(gl.FRAMEBUFFER,light);
    gl.viewport(0,0,size,size);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    use(depth,1);
    gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_INT,0);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST);
    use(bay);
    gl.drawArrays(gl.TRIANGLES,0,3);
    gl.enable(gl.DEPTH_TEST);
    use(paint);
    gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_INT,0);
  };
};
