// ORBIS • A ilha do lado frio. Água, animais e rede em coordenadas tridimensionais.
// Cada plano usa sua própria escala de observação. A câmera olha ao longo de −Z.
'use strict';
window.criarFauna=function criarFauna(canvas,atlas){
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'});
 if(!gl)throw Error('WebGL 2 indisponível para a fauna');
 const {cos,sin,PI}=Math, tau=2*PI;
 let seed=1379;
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const rgb=k=>typeof k==='number'?[16,8,0].map(i=>((k>>>i)&255)/255):k;
 const delta=(a,b)=>a.map((e,i)=>e-b[i]),add=(a,b,s=1)=>a.map((e,i)=>e+b[i]*s);
 const unit=a=>a.map(x=>x/(Math.hypot(...a)||1)),lerp=(a,b,s)=>add(rgb(a),delta(rgb(b),rgb(a)),Math.min(1,Math.max(0,s)));
 const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
 const smooth=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
 const origin=[0,0,0], zaxis=[0,0,1], yaxis=[0,1,0];
 // O último par de atributos armazena a posição sobre a superfície e a fase da articulação.
 let vertices=[],indices=[];
 function rings(rows,paint,bone,pivot,phase){
   const count=rows.length,n=rows[0].length,base=vertices.length/16;
   for(let i=0;i<count;i++)for(let j=0;j<n;j++){
     const a=rows[i],k=(j+1)%n;
     const u=delta(a[k],a[(j+n-1)%n]);
     const v=delta(rows[Math.min(i+1,count-1)][j],rows[Math.max(i-1,0)][j]);
     const normal=unit(cross(u,v)),path=i/(count-1),angle=tau*j/n;
     const pigment=typeof paint==='function'?paint(a[j],normal,path,angle):paint;
     vertices.push(...a[j],...normal,...rgb(pigment),bone,...pivot,path,j/n,phase);
     if(i){
       const h=base+i*n+j,l=base+i*n+k;
       indices.push(h-n,l-n,l,h-n,l,h);
     }
   }
 }
 function loft(keys,paint,bone=0,pivot=origin,phase=0,n=14,steps=3,ref=zaxis){
   const path=[];
   for(let i=0;i<keys.length-1;i++){
     const a=keys[Math.max(0,i-1)],b=keys[i],c=keys[i+1],d=keys[Math.min(i+2,keys.length-1)];
     for(let j=0;j<steps;j++){
       const t=j/steps;
       path.push(b.map((x,k)=>x+.5*t*(c[k]-a[k]+t*(2*a[k]-5*x+4*c[k]-d[k]+t*(3*x-3*c[k]+d[k]-a[k])))));
     }
   }
   path.push(keys.at(-1));
   let guide=ref;
   const rows=path.map((key,i)=>{
     const tangent=unit(delta(path[Math.min(i+1,path.length-1)].slice(0,3),path[Math.max(i-1,0)]));
     let axis=cross(guide,tangent);
     if(Math.hypot(...axis)<.001)axis=cross(yaxis,tangent);
     const u=unit(axis),v=guide=unit(cross(tangent,u));
     return Array.from({length:n},(_,j)=>{
       const a=tau*j/n;
       return add(add(key.slice(0,3),u,cos(a)*Math.max(.055,key[3])),v,sin(a)*Math.max(.055,key[4]));
     });
   });
   rings(rows,paint,bone,pivot,phase);
 }
 function tube(path,r,paint,bone=0,pivot=origin,phase=0,n=6,steps=3){
   const keys=path.map((p,i)=>{const w=typeof r==='number'?r:r[i];return [...p,w,w]});
   loft(keys,paint,bone,pivot,phase,n,steps);
 }
 function oval(center,radii,k,bone=0,pivot=origin,phase=0,n=12,m=9){
   const rows=Array.from({length:m+1},(_,i)=>{
     const a=PI*(i/m-.5)*.999;
     return Array.from({length:n},(_,j)=>add(center,[radii[0]*sin(a),radii[1]*cos(a)*cos(tau*j/n),radii[2]*cos(a)*sin(tau*j/n)]));
   });
   rings(rows,k,bone,pivot,phase);
 }
 function mesh(build){
   build();
   const vao=gl.createVertexArray();gl.bindVertexArray(vao);
   const data=new Float32Array(vertices);
   if(!data.every(Number.isFinite))throw Error('Geometria inválida na fauna');
   gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(indices),gl.STATIC_DRAW);
   let offset=0;
   [3,3,3,1,3,3].forEach((size,i)=>{
     gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,size,gl.FLOAT,false,64,offset);offset+=4*size;
   });
   const count=indices.length;
   vertices=[];indices=[];
   return {vao,count};
 }
 // Euphausia • segmentos sobrepostos, olhos pedunculados, cesta de filtração
 // e cinco pares de apêndices abdominais com batimento em onda.
 const coral=0xf55b36, peach=0xffb778, pearl=0xffedd1, rust=0xde5135;
 const spine=x=>53-.00047*(x-8)*(x-8);
 function krill(){
   // Tecidos vistos através dos segmentos do exoesqueleto.
   tube([[-523,-82,0],[-342,-13,0],[-177,23,0],[68,48,0],[230,48,0],[297,66,0]],
        [2,7,10,13,13,4],0x933637);
   oval([183,20,0],[128,43,30],0xac3522);
   oval([223,39,5],[73,29,20],0x852628);
   const gut=[[-425,-46,6],[-306,-4,15],[-191,16,18],[-61,35,20],[45,38,26],
              [126,46,37],[219,63,38],[275,64,25],[295,47,13]];
   tube(gut,[1,2.5,3,4,5,6,8,4,1],0x9d2f24);
   tube(gut.map(([x,y,z])=>[x,y+6,z]),[.6,1,1.2,2,2,3,3,1.8,.3],pearl);
   for(let j=0;j<9;j++){
     const x=70+j*23;
     tube([[x-20,41,20],[x+1,21,40],[x-17,-13,39],[x-27,-36,33]],
          [1,2,2.3,.4],j%2?0xd14224:0xe27247);
   }
   for(let i=0;i<6;i++){
     const x=-12-i*76,y=spine(x),h=61-6*i;
     oval([x,y-h*.54,0],[54,h*.64,h*.49],lerp(0xe8815b,pearl,.32+i*.068));
   }
   for(const d of [-1,1]){
     const z=d*34;
     tube([[263,35,z],[302,45,z*1.34],[333,53,z*1.82]],[18,14,14],peach);
     oval([331,50,d*61],[32,33,24],0xcb572a);
     oval([339,57,d*67],[33,35,29],0x1b1620,1,origin,0,28,18);
     oval([349,71,d*91],[6,5.5,3],0xfff6db,9);
     oval([336,75,d*91],[2.4,2.4,2.4],0xd5f9ff,9);
     // Antênulas e flagelos afilados.
     for(let j=0;j<2;j++){
       const start=[293,32-16*j,z*.88];
       const end=[428,22+16*d-56*j,z*1.98];
       tube([start,[371,9+8*d-36*j,z*1.56],end],[9,6,2.7],j?rust:peach,4,start,j+d*.24);
       tube([end,[523,40+24*d-108*j,z*2.5],[631,53+64*d-168*j,z*3],
         [733-60*j,46+91*d-227*j,z*3.7],[812-82*j,5+108*d-258*j,z*4.2]],
         [2.9,2.1,1.35,.95,.43],(q,N,s)=>lerp(0xffc188,coral,s),4,start,j+d*.24,8,9);
     }
     for(let i=0;i<6;i++){
       const root=[28+42*i,-14+1.8*i,z*.93],phi=i*.73+.2*d;
       const joint=[root[0]+18+i*5,-128+i*3,z*1.94];
       const hand=[root[0]+85,-174+i*5,z*1.26],end=[root[0]+152-i*6,-141+i*4,z*1.01];
       tube([root,[root[0]-2,-76,z*1.75],joint,hand,end],[6,5,4,2.4,.75],
            (a,N,s)=>lerp(coral,pearl,s*.83),2,root,phi,7,3);
       oval(joint,[5,6,5],coral,2,root,phi);
       // Cerdas que se fecham para reter o alimento.
       for(let j=0;j<8;j++){
         const a=lerp(joint,hand,j*.121);
         tube([a,add(a,[25,17,-d*17]),add(a,[46,42,-d*28])],[1.12,.72,.18],peach,2,root,phi,4,2);
       }
       for(let j=0;j<4;j++){
         const x=root[0]-5+j*7;
         tube([[x,0,z*1.45],[x-7,-39,z*1.52],[x-16,-79+7*j,z*1.9]],
           [4,4,.35],lerp(rust,pearl,.08+j*.09),2,root,phi,5,2);
       }
     }
     // Cinco pares de pleópodes, cada ramo abre na fase propulsora.
     for(let i=0;i<5;i++){
       const x=-33-i*77,y=spine(x)-71+i*7,root=[x,y,z*(.95-.080*i)],phi=i*1.15+d*.075;
       const r=1-i*.055;
       for(let j=0;j<2;j++){
         const v=-(44+44*j)*r;
         loft([[...root,5,6],[x-10,y-43*r,root[2]*1.5,8,5],
               [x+v*.53,y-85*r,root[2]*1.67,14,5],[x+v,y-131*r+14*j,root[2]*1.87,6,3],
               [x+v-17,y-135*r+16*j,root[2]*2,.15,.15]],
               (q,N,s)=>lerp(0xd8442a,0xffdb9d,s),3,root,phi,8,3);
         for(let k=0;k<7;k++){
           const a=[x+v*(.53+.064*k),y-(85+6*k)*r+1.7*k*j,root[2]*(1.67+.035*k)];
           tube([a,add(a,[-23,-9,d*7]),add(a,[-37,-20,d*11])],[1.1,.73,.17],peach,3,root,phi,4,1);
         }
       }
       oval([x,y+2,root[2]],[6,5,5],0xffefbb,9);
     }
   }
   // Leque de urópodes com raios longitudinais.
   for(let l=-2;l<=2;l++){
     const a=[-443,-56,l*8],b=[-660+22*Math.abs(l),-142+33*l,l*34];
     const m=lerp(a,b,.56);m[1]+=11;
     loft([[...a,10,8],[...m,20,8],[...lerp(m,b,.77),12,5],[...b,.2,.2]],
       (q,N,s)=>lerp(s>.81?rust:coral,pearl,.68*sin(PI*s)),7,a,l,10,4);
     for(let i=-2;i<=2;i++){
       const q=add(m,[0,i*7,7]),e=add(b,[10,i*3,3]);
       tube([add(a,[0,0,5]),q,e],[1.8,1,.35],i%2?0xffd4a4:rust,7,a,l,4,5);
     }
   }
 }
 function shell(){
   // Seis tergitos e uma carapaça com coloração variável.
   const coat=(q,N,s)=>lerp(lerp(0xffddae,0xf06236,.13+.71*Math.abs(N[1])),coral,
                             .61*(1-smooth(.04,.18,s))+.26*smooth(.74,.98,s));
   for(let i=5;i>=0;i--){
     const x=-15-i*76, y=spine(x),h=62-i*6;
     const points=[[-61,.12],[-52,.86],[-34,1.0],[13,1.06],[37,.97],[55,.28],[56,.01]];
     loft(points.map(([dx,k])=>[x+dx,spine(x+dx)-h*.58,0,h*k,h*k*.83]),coat,5,origin,i,24,3);
     for(let j=0;j<10;j++){
       const a=random()*1.65+.14;
       const x1=x+random()*44-18;
       oval([x1,spine(x1)+h*(cos(a)-.57),h*.855*sin(a)],[2+4*random(),1.8,1.7],0xbb3620,5,origin,i,6,4);
     }
   }
   loft([[-11,8,0,8,7],[4,8,0,64,61],[56,21,0,86,69],[171,24,0,98,78],
          [249,32,0,79,71],[294,44,0,54,50],[317,84,0,14,16],[369,99,0,.12,.12]],
         (q,N,s)=>lerp(0xffbd77,0xe64027,.22+.43*s+.27*N[1]),6,origin,0,32,5);
   for(let i=0;i<100;i++){
     const x=38+206*random(),a=random()*2.15+.36,h=sin((x-30)/245*PI)*11+78;
     const y=h*cos(a)+24;
     oval([x,y,sin(a)*h*.887],[1+random()*2,1+random()*1.5,1],i%3?0xbb3226:pearl,6,origin,1,5,3);
   }
 }

 // Forma de um otarídeo adulto com pescoço comprido, orelhas externas,
 // vibrissas e nadadeiras anteriores que fazem a propulsão.
 function seal(){
   const fur=(q,N,s,a)=>lerp(lerp(0x273445,0x594943,smooth(250,430,q[0])),0xdbc39b,
       .77*smooth(-.13,-.79,cos(a)+.048*sin(q[0]*.016))+.17*smooth(340,500,q[0]));
   loft([[-512,-2,0,2,2],[-480,-7,0,34,46],[-401,-9,0,62,73],[-294,-10,0,95,106],
         [-163,-5,0,126,133],[-37,-11,0,147,154],[87,-6,0,152,161],[160,6,0,140,139],
         [232,23,0,115,116],[292,50,0,99,101],[338,66,0,105,107],[388,71,0,103,101],
         [431,64,0,90,88],[465,51,0,67,75],[510,45,0,55,54],[551,46,0,30,35],[566,47,0,.3,.3]],
         fur,11,origin,0,48,5);
   const dark=0x1c2636,iris=0x583a23;
   for(const d of [-1,1]){
     // Articulação e perfil hidrodinâmico das nadadeiras anteriores.
     const root=[120,12,109*d],bone=d==1?13:14;
     loft([[...root,68,28],[103,-39,d*144,78,33],[56,-85,d*185,71,26],
           [-26,-142,d*230,57,17],[-96,-197,d*260,42,10],[-147,-229,d*281,30,7],
           [-176,-245,d*290,17,5],[-185,-249,d*291,.2,.2]],(q,N,s)=>lerp(0x485263,0x181e2d,.2+s*.82),bone,root,d,24,5);
     // Compensação da virada pela abertura dos cinco dedos posteriores.
     const base=[-421,-4,d*36];
     const web=Array.from({length:23},(_,i)=>{
       const f=i/22,tip=smooth(.8,1,f),width=28+43*smooth(.18,1.12,f);
       return Array.from({length:84},(_,j)=>{
         const a=j*tau/84,y=cos(a),z=sin(a);
         const finger=.5+.5*cos(PI*4*y);
         return [-419-245*f-tip*(13*finger+16*y*y),
           -4+d*56*f*f-width*y,
           d*(37+49*f+6*sin(f*PI))+z*(29-24*f+f*finger*4)*(1-tip*.976)];
       });
     });
     rings(web,(q,N,s,a)=>lerp(0x1b2638,0x3a4450,.31+.29*s*cos(PI*4*cos(a))),15,base,d);
     // Orelha, órbita, pálpebra e brilho.
     loft([[339,84,99*d,8,7],[328,79,104*d,10,8],[309,76,109*d,7,6],[302,77,111*d,.2,.2]],
         0x664e3d,11);
     oval([324,80,110*d],[8,3,2],dark,11);
     oval([430,83,d*80],[33,25,11],0x503d33,11,origin,0,24,16);
     oval([432,85,d*83],[23,21,12],0x201f22,11,origin,0,24,16);
     oval([435,85,d*86],[20,18,11],iris,12,origin,0,24,16);
     oval([436,86,d*88],[17,16,11],0x0b131e,12,origin,0,24,16);
     oval([441,92,d*98],[4.6,3.8,2],0xe7feff,19);
     oval([433,95,d*97],[1.5,1.5,1.5],0x9cddf8,19);
     tube([[402,93,94*d],[422,107,86*d],[440,106,75*d],[456,96,62*d]],[.8,3,3.3,.6],0x736044,11);
     // Focinho e vibrissas de comprimentos diferentes.
     oval([507,42,d*42],[50,32,24],(q,N,s)=>lerp(0x8a7054,0xd5c59e,s),11,origin,0,24,14);
     tube([[469,18,59*d],[491,11,55*d],[522,12,47*d],[546,20,35*d],[556,34,13*d]],
       [.6,2,2,2.5,.3],0x322629,11);
     for(let j=0;j<14;j++){
       const f=j/13,r=[492+40*(j%3)/3,26+f*24,d*(61+3*sin(f*PI))];
       oval(r,[2,1.8,1.8],0x614e3c,11,origin,0,6,4);
       tube([r,[489+45*f,5+61*f,d*97],[454+93*f,-14+92*f,d*(121+15*f)],
         [407+121*f,-25+120*f,d*(122+26*f)]],[1.14,.94,.68,.21],0xd0c49e,16,r,f,5,4);
     }
   }
   oval([548,65,0],[27,23,39],0x21212a,12,origin,0,24,16);
   for(const d of [-1,1])oval([566,67,d*20],[7,8,6],0x060f14,11);
 }
 // Rede cônica de plâncton. Boca circular, três cabos de tração e copo coletor.
 const rim=0xc8d8ce,lead=0x456074,rope=0xe6d9ae;
 const ringPoint=(x,r,a)=>[x,r*cos(a),r*sin(a)];
 const veil=[[-648,0,0,56,56],[-554,0,0,73,73],[-415,0,0,106,106],
       [-207,0,0,165,165],[35,0,0,222,222],[254,0,0,277,277]];
 function band(x,r,w,b,k){
   const rows=Array.from({length:9},(_,i)=>{
     const h=tau*i/8;
     return Array.from({length:84},(_,j)=>ringPoint(x+w*sin(h),r+b*cos(h),tau*j/84));
   });
   rings(rows,k,21,origin,0);
 }
 function net(){
   band(251,277,12,12,rim);
   band(234,276,5,9,lead);
   band(219,273,9,7,rope);
   band(195,268,5,6,0xb66339);
   band(-647,56,9,8,rim);
   for(let j=0;j<9;j++){
     const a=tau*j/9+.43;
     tube(veil.map(k=>ringPoint(k[0],k[3]+2,a)),j%3===0?4:2.6,rope,21,origin,0,7,5);
     if(j%3!==0)continue;
     const start=ringPoint(258,280,a);
     oval(start,[18,19,18],0xeb6332,21);
     tube([start,ringPoint(438,159,a),[693,0,0]],4.1,rope,21);
     tube([start,ringPoint(303,248,a)],[7,6],rim,21);
   }
   tube([[673,0,0],[704,0,0],[740,4,0],[753,9,0]],[4,17,16,5],rim,21);
   tube([[744,5,0],[932,54,4],[1210,148,16],[1930,480,53]],6.5,rope,21);
   // Patilhas visíveis no aro e costura do pano.
   for(let j=0;j<48;j++){
     const a=tau*j/48;
     tube([ringPoint(211,277,a),ringPoint(234,285,a),ringPoint(252,289,a)],[1.7,2.2,1.7],
       j%4?rim:coral,21,origin,0,5,2);
   }
   loft([[-857,0,0,.4,.4],[-851,0,0,38,38],[-826,0,0,48,48],[-695,0,0,48,48],
         [-652,0,0,56,56],[-627,0,0,55,55]],0x82a59e,21,origin,0,32);
   for(let i=0;i<4;i++)band(-845+57*i,i===3?54:48,i===3?15:6,6,i%3?lead:0xf58c4a);
   band(-840,48,12,7,lead);
 }
 // Silhueta própria para o cardume. Não é uma cópia plana do animal em primeiro plano.
 function plankton(){
   loft([[-10,-1.9,0,.2,.2],[-6,-.4,0,1,1],[-1,.5,0,1.55,1.4],[4,.6,0,1.85,1.55],[6,1,0,.3,.3]],
     (q,N,s)=>lerp(0xf3bca1,coral,s),30,origin,0,7,1);
   for(const d of [-1,1]){
     tube([[-9,-1.8,0],[-12,-2+1.5*d,d]],[.95,.4],peach,30,origin,0,4,1);
     oval([5.4,.95,d*1.2],[.86,.9,.75],0x341525,30,origin,0,6,4);
     tube([[4,0,0],[10,.2+d,d*2],[16,-.4+2*d,d*3]],[.28,.2,.06],0xffbf80,30,origin,0,3,1);
   }
   for(let i=-3;i<4;i++)tube([[i*1.5,-.4,0],[i*1.5-1,-2.7,0],[i*1.7+(i<0?-2:0),-3,0]],
      [.47,.44,.1],peach,30,origin,0,3,1);
 }

 const common=`#version 300 es
 precision highp float;
 precision highp int;
 uniform float t;
 uniform sampler2D noiseMap;
 const float TAU=6.283185307;
 float hue(vec2 pt){return fract(52.982*fract(dot(pt,vec2(.06711056,.00583715))));}
 float value(vec2 v){return texture(noiseMap,(v+.5)/256.).r;}
 mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 vec4 project(vec3 pos){
   return vec4(pos.xy/vec2(960.,540.),-pos.z/2350.,1.-pos.z/2350.);
 }
 `;
 function program(v,f){
   const out=gl.createProgram();
   for(const [type,src] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
     const sh=gl.createShader(type);
     gl.shaderSource(sh,common+src);gl.compileShader(sh);
     if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
     gl.attachShader(out,sh);gl.deleteShader(sh);
   }
   gl.linkProgram(out);
   if(!gl.getProgramParameter(out,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(out));
   const shader={id:out};
   for(const key of ['t','at','turn','variant','resolution'])shader[key]=gl.getUniformLocation(out,key);
   return shader;
 }
 // A textura de ruído é contínua, filtrada e comum a todos os materiais.
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
 const pixels=Uint8Array.from({length:256*256},()=>random()*256);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,256,256,0,gl.RED,gl.UNSIGNED_BYTE,pixels);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.generateMipmap(gl.TEXTURE_2D);
 const water=program(`
 out vec2 v;
 void main(){
   v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
   gl_Position=vec4(v*2.-1.,0.,1.);
 }`,`
 in vec2 v;
 out vec4 color;
 uniform float variant;
 void main(){
   vec2 q=v*vec2(1.78,1.);
   float y=v.y;
   vec2 sun=vec2(1.25,1.25);
   float dist=length(q-sun);
   float radiance=exp(-dist*1.94);
   // Fachos luminosos sob uma interface água-ar em movimento.
   float a=(q.x-sun.x)/(sun.y-y);
   float shaft=.53*value(vec2(a*4.2+.07*t,.24*t))+.24*value(vec2(a*17.-.19*t,3.+.19*t))
               +.14*value(vec2(a*41.+.25*t,6.42-.22*t))+.09*value(vec2(a*103.-.41*t,2.7+.26*t));
   float cloud=value(q*vec2(4.,6.)+t*vec2(.04,-.06))-.5;
   float ray=max(0.,shaft-.37+.1*cloud);
   vec3 navy=vec3(.018,.062,.132);
   vec3 sea=mix(navy,vec3(.013,.252,.328),smoothstep(-.17,.97,y));
   sea+=vec3(.065,.405,.46)*radiance;
   sea+=vec3(.18,.44,.49)*ray*exp(-1.45*dist)*2.4;
   sea+=vec3(.015,.043,.044)*cloud;
   float surf=smoothstep(.679+.075*variant,1.055,y+cloud*.09);
   float z=1./(y-.54);
   vec2 st=vec2((q.x-1.)*3.7*z,z*9.);
   float wave=value(st+t*vec2(.46,-.32));
   vec2 uv=vec2(st.x*1.73,st.y*2.8)+wave*1.32+vec2(-.61,.55)*t;
   float c=.58*value(uv)+.28*value(uv*2.18+t*.36)+.14*value(st*6.4+t*.35);
   float glint=pow(max(0.,1.-abs(c-.52)*3.7),3.)*.29+.83*smoothstep(.43,.91,c);
   sea+=surf*(vec3(.55,.84,.8)*glint-vec3(.14,.22,.19)*wave)*(.43+.85*radiance);
   sea+=vec3(.54,.54,.37)*pow(radiance,3.0);
   // Queda no canto do letreiro e na faixa de legendas.
   sea*=1.-.54*smoothstep(.40,1.07,y)*(1.-smoothstep(.02,.56,v.x));
   sea*=1.-.32*smoothstep(.42,.87,length((v-.5)*vec2(1.22,1.)));
   sea+=.014*(hue(gl_FragCoord.xy)-.5);
   color=vec4(sea,1.);
 }`);
 const snow=program(`
 uniform float resolution;
 out float energy;
 float scramble(float x){
   x=fract(x*.1031);x*=x+33.33;x*=x+x;return fract(x);
 }
 void main(){
   float i=float(gl_VertexID)*4.;
   float r=scramble(i+3.);
   float depth=pow(r,4.);
   vec2 drift=vec2(.0024*sin(1.32*t+i)-.033*t,-.022*t+.0015*cos(t+i))*(.46+1.36*r);
   vec2 xy=(fract(vec2(scramble(i+.17),scramble(i+1.3))+drift)-.5)*2.10;
   gl_Position=vec4(xy,.64-1.50*depth,1.);
   gl_PointSize=(2.1+3.6*r+16.*pow(depth,6.))*resolution;
   energy=(.09+.39*scramble(i+2.))*(.8+.18*sin(t*1.7+i))*(1.-.79*depth);
 }`,`
 in float energy;
 out vec4 color;
 void main(){
   vec2 d=gl_PointCoord-.5;
   float u=dot(d,d);
   color=vec4(.75,.95,.98,energy*(.74*exp(-22.*u)+.20*exp(-8.*u)));
 }`);
 const object=program(`
 layout(location=0) in vec3 xyz;
 layout(location=1) in vec3 normal;
 layout(location=2) in vec3 pigment;
 layout(location=3) in float bone;
 layout(location=4) in vec3 pivot;
 layout(location=5) in vec3 detail;
 layout(location=6) in vec4 instanceAt;
 layout(location=7) in vec3 instanceTurn;
 uniform vec4 at;
 uniform vec3 turn;
 out vec3 q;
 out vec3 pos;
 out vec3 N;
 out vec3 dye;
 out vec3 uv;
 flat out int id;
 void turnPair(inout vec2 x,inout vec2 n,float a){
   mat2 r=rot(a);x=r*x;n=r*n;
 }
 void main(){
   vec3 x=xyz,n=normal;
   id=int(bone);
   vec4 place=id==30?instanceAt:at;
   vec3 tilt=id==30?instanceTurn:turn;
   float f=detail.z;
   if(id<10){
     x-=pivot;
     if(id==2)turnPair(x.xy,n.xy,.091*sin(t*5.3+f));
     if(id==3){
       float k=9.5*t+f;
       turnPair(x.xy,n.xy,.39*sin(k)+.049*sin(2.*k));
       turnPair(x.yz,n.yz,.14*cos(k)*sign(pivot.z));
     }
     if(id==4)turnPair(x.xy,n.xy,.064*sin(2.04*t+f-.004*x.x)+.046*cos(f*2.73+t));
     if(id==7)turnPair(x.xy,n.xy,.028*f*cos(t*3.36));
     x+=pivot;
     float k=max(0.,-x.x/660.);
     float s=sin(3.69*t+.004*x.x);
     x.y+=k*k*51.*s;
     x.z+=k*k*20.*cos(3.*t+.003*x.x);
     n.xy=rot(-.145*k*s)*n.xy;
   }else if(id<20){
     x-=pivot;
     if(id==13 || id==14){
       float beat=t*2.77+.11*f;
       float sweep=sin(beat)-.14*sin(2.*beat);
       turnPair(x.xy,n.xy,.41*sweep+.029);
       turnPair(x.yz,n.yz,(-.12+.48*cos(beat))*f);
       turnPair(x.xz,n.xz,f*.16*sin(beat+.9));
     }
     if(id==15)turnPair(x.xy,n.xy,.19*sin(2.77*t+f*.72));
     if(id==16)turnPair(x.xz,n.xz,.051*sin(3.*t+f*.41));
     x+=pivot;
     float k=smoothstep(55.,670.,-x.x);
     x.y+=k*55.*sin(t*2.77+.005*x.x);
     x.z+=k*57.*cos(t*1.38+.006*x.x);
     n.xy=rot(-.165*k*sin(t*2.77+.005*x.x))*n.xy;
   }else if(id<30){
     float k=clamp((254.-x.x)/904.,0.,1.);
     x.y+=k*22.*sin(t*1.66+.007*x.x);
     x.z+=k*14.*cos(t*1.16+.006*x.x);
   }else{
     x.y+=.78*sin(t*8.31+place.y*.062)*smoothstep(1.,12.,-x.x);
   }
   turnPair(x.yz,n.yz,tilt.z);
   turnPair(x.xz,n.xz,tilt.x);
   turnPair(x.xy,n.xy,tilt.y);
   q=xyz;dye=pigment;uv=detail;N=n;
   pos=x*place.w+place.xyz;
   gl_Position=project(pos);
 }`,`
 in vec3 q;
 in vec3 pos;
 in vec3 N;
 in vec3 dye;
 in vec3 uv;
 flat in int id;
 out vec4 color;
 float caustic(vec2 p){
   vec2 w=p*.008+vec2(.155,-.27)*t;
   vec2 h=w+vec2(value(w+t*.22),value(w*.89+15.-t*.16))*1.83;
   float a=value(h*.86)+value(w*2.2+.4*t)*.18;
   return .68*pow(max(0.,1.-abs(a-.65)*3.7),4.)+.32*smoothstep(.51,.91,a);
 }
 void main(){
   vec3 n=normalize(N), eye=normalize(vec3(0.,0.,2350.)-pos);
   vec3 light=normalize(vec3(.45,.92,.23));
   float facing=abs(dot(n,eye));
   float edge=pow(1.-min(1.,facing),2.55);
   float sky=max(0.,n.y),key=max(0.,dot(n,light));
   float spec=max(0.,dot(n,normalize(eye+light)));
   float a=1.;
   float ripple=caustic(pos.xz+vec2(-.65,-.45)*pos.y);
   vec3 halo=vec3(.58,.96,1.);
   vec3 c=dye*(.63+.32*key+.15*sky)+.17*edge*halo;
   if(id<10){
     c=dye*(.73+.23*key+.16*sky)+vec3(.097,.032,.01);
     if(id==2 || id==3 || id==4)c*=.80+.29*smoothstep(-42.,62.,q.z);
     c+=vec3(.95,.77,.59)*(.34*edge+.27*pow(spec,13.));
     if(id==5 || id==6){
       // Pigmentação pontilhada e difusão no exoesqueleto.
       float spot=smoothstep(.61,.92,value(q.xy*.225));
       float h=pow(max(0.,1.-abs(uv.x-.256)*13.),3.);
       c*=1.-.25*spot;
       c+=.042*sin(.73*q.x-.15*q.y)*vec3(.81,.67,.31);
       c+=vec3(.89,.82,.72)*(.24*ripple*sky+.34*h+.36*pow(spec,32.));
       c+=vec3(.28,.55,.62)*edge;
       a=clamp(.44+.58*edge+.17*sky+.26*h+.25*spot,0.,1.);
       if(id==6 && uv.z>.5)a=.95;
     }
     if(id==3 || id==7)c+=.10*halo*ripple;
   }else if(id<20){
     // Pelagem molhada, mais clara na garganta e no lado ventral.
     float hair=value(q.xy*vec2(.135,.61)+q.z*.11)-.5;
     vec3 base=dye*vec3(.77,.96,1.12);
     c=base*(.62+.24*n.y+.36*key)+vec3(.004,.027,.06);
     c+=vec3(.068,.168,.20)*sky;
     c+=halo*(sky*ripple*.21+.13*pow(spec,12.)+edge*(.18+.57*sky));
     c+=vec3(.07,.084,.078)*hair;
     if(id==13 || id==14)c*=.90+.12*uv.x;
     c*=.88+.12*smoothstep(0.,.3,uv.x);
   }else if(id==20){
     // Malha de losangos com espessura filtrada na escala final.
     float v=atan(q.z,q.y)*38./TAU;
     vec2 grid=q.xx/36.+vec2(v,-v);
     vec2 d=abs(fract(grid+.5)-.5)/max(fwidth(grid),vec2(.0001));
     float line=1.-smoothstep(.39,1.45,min(d.x,d.y));
     c=vec3(.72,.83,.74)*(.69+.29*sky+.14*ripple);
     if(!gl_FrontFacing)c*=.72;
     a=.063+line*(.47+.22*sky);
   }else if(id==21){
     c+=halo*(.26*pow(spec,14.)+.12*ripple);
   }else{
     c=dye*(.76+.23*key)+vec3(.064,.039,.031);
     c+=.081*sin(3.4*q.x+.32*q.y)*(1.-smoothstep(-3.,1.,q.x))*dye;
   }
   if(id==1 || id==12){
     c=dye*.81+halo*(.175*edge+.52*pow(spec,28.)+.096*sky*sky);
   }
   if(id==9 || id==19)c=dye*1.07;
   float fog=1.-exp(min(0.,pos.z+106.)*.00089);
   vec3 deep=mix(vec3(.009,.098,.17),vec3(.056,.36,.421),smoothstep(-750.,650.,pos.y));
   c=mix(c,deep,fog);
   c+=(hue(gl_FragCoord.xy)-.5)*.009;
   color=vec4(c,a);
 }`);

 const body=mesh(krill),exoskeleton=mesh(shell),wolf=mesh(seal),shoal=mesh(plankton),gear=mesh(net);
 const fabric=mesh(()=>loft(veil,0xfaf1d5,20,origin,0,80,6));
 const swarm=Array.from({length:365},()=>Array.from({length:8},random));
 // Um envio por cardume. Cada indivíduo usa uma transformação própria.
 const instances=new Float32Array(swarm.length*7),stream=gl.createBuffer();
 gl.bindVertexArray(shoal.vao);gl.bindBuffer(gl.ARRAY_BUFFER,stream);
 gl.bufferData(gl.ARRAY_BUFFER,instances.byteLength,gl.DYNAMIC_DRAW);
 for(const [i,n,offset] of [[6,4,0],[7,3,16]]){
   gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,28,offset);
   gl.vertexAttribDivisor(i,1);
 }
 let used=0;
 function shrimp(x,y,z,size,yaw,pitch,roll){
   instances[used++]=x;instances[used++]=y;instances[used++]=z;instances[used++]=size;
   instances[used++]=yaw;instances[used++]=pitch;instances[used++]=roll;
 }
 function flush(){
   gl.bindVertexArray(shoal.vao);gl.bindBuffer(gl.ARRAY_BUFFER,stream);
   gl.bufferSubData(gl.ARRAY_BUFFER,0,instances,0,used);
   gl.drawElementsInstanced(gl.TRIANGLES,shoal.count,gl.UNSIGNED_INT,0,used/7);
   used=0;
 }
 function put(model,x,y,z,size,yaw=0,pitch=0,roll=0){
   gl.uniform4f(object.at,x,y,z,size);
   gl.uniform3f(object.turn,yaw,pitch,roll);
   gl.bindVertexArray(model.vao);gl.drawElements(gl.TRIANGLES,model.count,gl.UNSIGNED_INT,0);
 }
 const wrap=(k,w)=>(k%w+w)%w;
 function school(t,mode){
   for(let i=0;i<swarm.length;i++){
     const [a,b,c,d,e,f,g,h]=swarm[i];
     const w=t*(2.+c)+e*tau;
     const heading=.13*sin(w)+.33*(f-.5);
     if(mode==='krill'){
       if(i>86)break;
       const z=-1050.-c*1480;
       const x=wrap(a*4180+t*(60.+d*115),4180)-2090;
       const y=(b-.5)*1250-180*sin(x*.0023+c*1.82)+34*sin(w*.66);
       shrimp(x,y,z,1.64+3.91*e,.9*(g-.5),heading+.10*cos(x*.003),h-.5);
     }else if(mode==='lobos'){
       const x=wrap(3170*a-t*(79+54*e),3170)-1585;
       const y=(b+f+h-1.5)*420-112.+178*sin(x*.0046-.3*t)+16*cos(w)-142*smooth(-60,-570,x);
       const z=-1065*c+225*(e-.5);
       shrimp(x,y,z,.71+d*.97,.31*(g-.5),heading+.42*cos(x*.0046-.3*t),h-.5);
     }else{
       const x=wrap(3550*a-t*(92.+102*e),3550)-1775;
       const y=(b-.5)*940+273*cos(x*.0036+.1*t)+(g-.5)*149+25*cos(w);
       shrimp(x,y,-1210*c-455,.78+d*1.50,.52*(e-.5),heading+.16*cos(x*.0056),h-.5);
     }
   }
 }
 function macro(t,p){
   const pos=[-128+108*p+7*sin(t*2.65),-17+26*sin(1.31*t)+22*p,32+55*sin(t*.73),
              1.017+.049*p,.075+.086*sin(.82*t),.094+.055*cos(t*1.56),.172*sin(1.24*t)];
   put(body,...pos);
   gl.enable(gl.BLEND);
   put(exoskeleton,...pos);
   gl.disable(gl.BLEND);
 }
 function seals(t,p){
   gl.uniform1f(object.t,t+.808);
   put(wolf,826+278*p,568+36*cos(t*1.29),-1160,.52,.34,-.067+.12*sin(t*1.29),.21);
   gl.uniform1f(object.t,t);
   put(wolf,-206+320*p+15*sin(2.77*t),19+54*sin(1.16*t+.14),39*cos(.77*t),
       .981,.35+.165*cos(t*.84),.03+.145*cos(1.16*t+.14),.065+.155*cos(.93*t));
 }
 function sampling(t,p){
   const pitch=.124+.041*cos(.89*t),yaw=.65+.13*sin(.84*t),roll=.135*cos(.67*t);
   const pos=[-127+212*p,27*sin(t*1.31),22*sin(t*.87),1.076,yaw,pitch,roll];
   put(gear,...pos);
   // A nuvem atravessa a boca no referencial da própria rede.
   for(let i=0;i<217;i++){
     const [a,b,c,d,e,f,g,h]=swarm[i];
     const x=wrap(1990*a-t*(144.+55*e),1990)-618;
     const r=(54+(.253*(618+x)))*Math.sqrt(b)*.89;
     const a1=c*tau+.25*sin(t*1.43+tau*f)+roll;
     const y=r*cos(a1),z=r*sin(a1),u=x*cos(yaw)-z*sin(yaw);
     shrimp(pos[0]+pos[3]*(u*cos(pitch)-y*sin(pitch)),
       pos[1]+pos[3]*(u*sin(pitch)+y*cos(pitch)),pos[2]+pos[3]*(x*sin(yaw)+z*cos(yaw)),
       .79+1.15*d,.33*g,pitch+.3*sin(2.53*t+h*tau),h-.5);
   }
   flush();
   gl.enable(gl.BLEND);gl.depthMask(false);
   gl.cullFace(gl.FRONT);put(fabric,...pos);
   gl.cullFace(gl.BACK);put(fabric,...pos);
   gl.depthMask(true);gl.disable(gl.BLEND);
 }
 return function draw(t,p,mode){
   gl.viewport(0,0,canvas.width,canvas.height);
   gl.clear(gl.DEPTH_BUFFER_BIT);
   gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);
   gl.bindVertexArray(null);
   gl.useProgram(water.id);gl.uniform1f(water.t,t);gl.uniform1f(water.variant,mode==='krill'?1:0);
   gl.drawArrays(gl.TRIANGLES,0,3);
   gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);
   gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
   gl.useProgram(object.id);gl.uniform1f(object.t,t);
   school(t,mode);flush();
   if(mode==='lobos')seals(t,p);
   else if(mode==='rede')sampling(t,p);
   else macro(t,p);
   gl.enable(gl.BLEND);gl.depthMask(false);gl.bindVertexArray(null);
   gl.useProgram(snow.id);gl.uniform1f(snow.t,t);gl.uniform1f(snow.resolution,canvas.width/1920);
   gl.drawArrays(gl.POINTS,0,1580);
   gl.depthMask(true);gl.disable(gl.BLEND);
 };
};
