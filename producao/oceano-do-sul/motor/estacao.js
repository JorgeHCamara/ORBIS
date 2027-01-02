// ORBIS — duas estações polares. Cenografia ilustrativa, sem escala cadastral.
// Metros, Y para cima. Em "marco" o referencial é o eixo geográfico.
// Toda a superfície, até as pegadas e os prédios, acompanha a camada de gelo.
window.criarEstacao=function criarEstacao(canvas,atlas){
  'use strict';
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,depth:true,powerPreference:'high-performance'});
  if(!gl)throw Error('Estação requer WebGL 2');
  const {sin,cos,PI,min,max,hypot,abs,floor,exp,sqrt}=Math, tau=PI*2;
  const sub=(a,b)=>a.map((q,i)=>q-b[i]),add=(a,b,k=1)=>a.map((q,i)=>q+k*b[i]);
  const mix=(a,b,t)=>a+(b-a)*t,clamp=x=>min(1,max(0,x)),ease=(a,b,x)=>{const f=clamp((x-a)/(b-a));return f*f*(3-2*f)};
  const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
  const unit=a=>a.map(x=>x/(hypot(...a)||1)), rgb=h=>[h>>16,(h>>8)&255,h&255].map(x=>x/255);
  let seed=147931;
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const span=(a,b)=>mix(a,b,random()), choose=arr=>arr[floor(arr.length*random())];
  const IRON=0x253646,STEEL=0x8c9dab,PALE=0xdbe3df,RED=0xd64c32,GOLD=0xf0ab46,INK=0x142434;
  // Atributos: posição, normal, refletância, material, coordenadas de superfície.
  let data=[],tag=0;
  function tri(a,b,c,color,type=tag,uv=null,norm=null){
    const n=norm||unit(cross(sub(b,a),sub(c,a))),k=rgb(color);
    data.push(...a,...n,...k,type,...(uv?uv[0]:[0,0]),
              ...b,...n,...k,type,...(uv?uv[1]:[0,0]),
              ...c,...n,...k,type,...(uv?uv[2]:[0,0]));
  }
  function quad(a,b,c,d,color,type=tag){
    tri(a,b,c,color,type);tri(a,c,d,color,type);
  }
  function box(x,y,z,w,h,d,color,type=tag){
    const a=x-w/2,b=x+w/2,l=y-h/2,r=y+h/2,u=z-d/2,v=z+d/2;
    const pts=[[a,l,u],[b,l,u],[b,l,v],[a,l,v],[a,r,u],[b,r,u],[b,r,v],[a,r,v]];
    for(let i=0;i<4;i++){let j=(i+1)%4;quad(pts[i],pts[i+4],pts[j+4],pts[j],color,type)}
    quad(pts[0],pts[1],pts[2],pts[3],color,type);
    quad(pts[7],pts[6],pts[5],pts[4],color,type);
  }
  function rod(a,b,r,k,n=7,r2=r,type=tag){
    const t=unit(sub(b,a)),s=unit(cross(t,abs(t[1])>.9?[1,0,0]:[0,1,0])),q=cross(t,s);
    const point=i=>s.map((v,j)=>v*cos(tau*i/n)+q[j]*sin(tau*i/n));
    for(let i=0;i<n;i++){
      const p=point(i),l=point(i+1),A=add(a,p,r),B=add(a,l,r),C=add(b,l,r2),D=add(b,p,r2);
      quad(A,B,C,D,k,type);
      if(n>=7){tri(a,A,B,k,type);tri(b,C,D,k,type)}
    }
  }
  const post=(x,z,y,h,r,k,n=7,type=tag)=>rod([x,y,z],[x,h,z],r,k,n,r,type);
  function oval(x,y,z,rx,ry,rz,k,rough=0,n=9,m=5,type=tag){
    let prev;
    for(let i=0;i<=m;i++){
      const a=PI*(i/m-.5),row=[];
      for(let j=0;j<n;j++){
        const b=tau*j/n,sc=i&&i<m?1+rough*span(-.5,.5):1;
        row.push([x+rx*cos(a)*cos(b)*sc,y+ry*sin(a)*sc,z+rz*cos(a)*sin(b)*sc]);
      }
      if(prev)for(let j=0;j<n;j++){
        let o=(j+1)%n;
        quad(prev[j],row[j],row[o],prev[o],k,type);
      }
      prev=row;
    }
  }
  function rail(x,X,y,z,h=1){
    for(let b of [.36,h])rod([x,y+b,z],[X,y+b,z],.036,PALE,5);
    let n=Math.ceil(abs(x-X)/1.5);
    for(let i=0;i<=n;i++)post(mix(x,X,i/n),z,y,y+h,.042,STEEL,5);
  }
  function stair(x,z,y,height,dir){
    let count=Math.ceil(height/.19),run=count*.275*dir;
    for(let j=0;j<count;j++)
      box(x+run*(j+.5)/count,y+height*(j+1)/count,z,.28,.096,1.58,STEEL);
    for(let d of [-.76,.76]){
      let side=z+d;
      for(let h of [-.13,.48,1.02])rod([x,y+h,side],[x+run,y+height+h,side],h<0?.12:.037,h<0?IRON:GOLD,5);
      for(let i=0;i<=count;i+=4)post(x+run*i/count,side,y+height*i/count-.12,y+height*i/count+1.03,.035,STEEL,5);
    }
    box(x+run+dir*.84,y+height-.06,z,1.68,.12,1.68,STEEL);
    rail(x+run,x+run+dir*1.68,y+height,z+.8);
    for(let d of [-.65,.65])post(x+run+dir*1.45,z+d,-.25,y+height,.074,IRON,6);
  }
  function tower(x,y,z,h){
    post(x,z,y,y+h,.082,STEEL);
    for(let d of [-1,1]){
      rod([x,y+h*.74,z],[x+d*h*.41,y,z+.5],.018,IRON,4);
      rod([x,y+h*.86,z],[x+1.18*d,y+h*.86,z],.04,IRON);
      post(x+d*1.18,z,y+h*.86-.28,y+h*.86+.32,.04,STEEL);
    }
    post(x,z,y+h,y+h+.29,.115,RED,8,4);
  }
  function boxes(x,y,z,k){
    box(x,y+1.1,z,4.82,2.2,2.48,k);
    for(let j=-11;j<=11;j++)box(x+j*.206,y+1.1,z+1.25,.05,2.1,.043,k);
    box(x,y+2.21,z,4.91,.13,2.55,PALE);
    for(let dx of [-2.3,2.3])box(x+dx,y+1.1,z+1.26,.092,2.2,.11,STEEL);
  }
  function pane(x,y,z,w,h,glow=false){
    box(x,y,z,w+.18,h+.18,.15,INK);
    box(x,y-.5*h-.085,z+.042,w+.28,.092,.29,STEEL);
    const a=[x-w/2,y-h/2,z+.121],b=[x+w/2,y-h/2,z+.121],c=[x+w/2,y+h/2,z+.121],d=[x-w/2,y+h/2,z+.121];
    const k=glow?choose([0xffac61,0xffd286,0xe09a52]):choose([0x2c4958,0x334658,0x1c3547]);
    tri(a,b,c,k,glow?12:3,[[0,0],[1,0],[1,1]]);
    tri(a,c,d,k,glow?12:3,[[0,0],[1,1],[0,1]]);
    if(w>2)box(x,y,z+.156,.071,h,.098,IRON);
    if(glow)box(x,y+.22*h,z+.144,w,.035,.044,0x714639);
    else box(x,y+.35*h,z+.144,w,.19,.044,0x425263);
  }
  function door(x,y,z){
    box(x,y+1.13,z,1.59,2.29,.22,INK);
    box(x,y+1.1,z+.08,1.35,2.19,.18,RED);
    pane(x,y+1.52,z+.21,.78,.61,true);
    box(x+.43,y+.92,z+.2,.29,.05,.17,PALE);
    box(x,y+2.48,z+.39,2.15,.147,1.02,IRON);
    box(x,y+2.352,z+.74,.72,.073,.12,0xffd79c,4);
  }
  function legs(left,right,z,w,y,polar){
    let count=Math.ceil((right-left)/7);
    for(let j=0;j<=count;j++){
      let X=mix(left,right,j/count);
      for(let d of [-1,1]){
        let Z=z+w*.39*d, bottom=polar?-.45:-1;
        box(X,bottom+.43,Z,1.26,1.45,1.2,0x757886);
        rod([X,bottom,Z],[X,y,Z],.32,polar?STEEL:IRON,9,.236);
        post(X,Z,y-.36,y,.41,IRON,8);
        box(X,y-.036,Z,1.08,.19,1.12,IRON);
        if(!polar||j%3===1)rod([X,.41,Z],[X,y,Z-d*w*.63],.123,IRON,5);
        if(j<count&&j%3===1)for(let t of [0,1])
          rod([X+t*(right-left)/count,.25,Z],[X+(1-t)*(right-left)/count,y,Z],.073,STEEL,5);
      }
      box(X,y,z,.46,.39,w*.96,IRON);
    }
    for(let d of [-1,1])box((left+right)/2,y,z+w*.42*d,right-left+.81,.54,.29,IRON);
  }
  // Módulos facetados, acima da encosta pedregosa de Keller.
  function brazil(){
    function wing(a,b,y,z,w,h,c){
      legs(a+1.4,b-1.4,z,w,y,false);
      const ring=x=>[[-w/2+1.35,y], [w/2-1.1,y],[w/2,y+1.03],[w/2,y+h-1.05],
                     [w/2-1.16,y+h],[-w/2+1.25,y+h],[-w/2,y+h-1.16],[-w/2,y+1.28]].map(([Z,Y])=>[x,Y,z+Z]);
      const left=ring(a),right=ring(b);
      for(let i=0;i<8;i++){
        const j=(i+1)%8;
        quad(left[i],left[j],right[j],right[i],i===4?0xcedcdb:c,1);
        for(let end of [left,right])tri([end[i][0],y+h/2,z],end[i],end[j],c,1);
        if(i===2||i===3)rod(left[i],right[i],.063,0x88a5ab,5);
      }
      let front=z+w*.5;
      for(let j=a+1.1;j<b-.9;j+=1.19)box(j,y+h/2,front+.012,.033,h-2.1,.025,0x162c33);
      box((a+b)/2,y+1.03,front+.019,b-a,.22,.13,0x1c343c);
      for(let i=0;i<3;i++)box(b+.012,y+h/2,z-2.43+i*1.8,.11,2.27,1.27,0x192c38);
    }
    wing(-34,23,6.73,-9.2,12.1,5.52,0x365355);
    wing(-24,34,2.13,3.5,12,5.4,0x345158);
    wing(-12,-1.1,4.1,-1.51,15,5.05,0x32616a);
    for(let j=0;j<17;j++){
      let x=-32.1+j*3.25;
      pane(x,9.44,-3.12,j<10?1.05:2.97,j<10?2.55:2.84,random()<.54);
    }
    for(let j=0;j<19;j++){
      let x=-22.6+j*3.;
      if(j===4||j===5)continue;
      pane(x,4.86,9.54,j<11?1.12:2.78,j<11?2.48:2.93,random()<.46);
    }
    box(-9.54,4.13,9.39,5.35,4.29,3.25,0x8c482e);
    door(-9.55,2.29,11.06);
    stair(-14,11.96,.12,2.17,1);
    for(let x of [20,24,28])box(x,7.66,2,1.37,.56,2.44,STEEL);
    for(let x of [-25,-20,-16,16])post(x,-9.25,12.26,13.73,.21,STEEL);
    tower(1.5,12.24,-9.43,4.53);
    tower(27.44,7.52,2.43,4.17);
    oval(-6.1,12.56,-9.1,1.46,1.42,1.46,0xe9eddf,0,16,9);
    boxes(-31,.33,3,0x9f3927);boxes(-38,.19,2.94,0xd37b31);
    for(let x of [-20,1.3,10.11]){
      post(x,13,.021,3.96,.08,IRON);
      box(x,3.9,13,.52,.3,.32,0xffd07c,4);
    }
    // Marquise, descarga da ventilação e passarela de serviço.
    box(-9.54,6.21,10.87,5.47,.24,1.27,0x567377);
    for(let x of [14,18.4,19.2]){
      post(x,4,7.53,9.22,.23,STEEL,12);
      post(x,4,9.17,9.41,.31,IRON,12);
    }
    for(let x of [5.73,6.17]){
      post(x,9.82,.17,6.69,.106,STEEL,10);
      for(let y of [1.2,2.6,4,5.4])post(x,9.82,y,y+.153,.151,IRON,10);
    }
    box(-16,1.77,10.7,6.66,.31,2.22,IRON);
    rail(-19.45,-12.67,1.93,11.75);
    for(let X of [-19.08,-16,-13.3])post(X,11.45,-.1,1.75,.11,STEEL);
    // Armários de segurança e corrimãos junto à entrada.
    for(let dx of [-1.86,1.86]){
      box(-9.54+dx,3.34,11.11,.62,1.51,.23,0x943726);
      for(let y of [2.73,3.88])box(-9.54+dx,y,11.237,.6,.108,.041,0xd88540);
      box(-9.54+dx,3.22,11.252,.28,.047,.058,STEEL);
    }
    for(let X of [-24,-18.1,8,12.7]){
      box(X,.62,19,1.1,.43,1.12,0x807e79);
      post(X,19,.77,1.63,.184,0xaf5936);
      post(X,19,1.56,1.74,.246,GOLD);
    }
    const x=17.5,z=21;
    box(x,.67,z,1.47,1.54,1.47,0x7c7873);
    post(x,z,.87,16.62,.113,PALE,10);
    post(x,z,16.56,16.83,.14,GOLD);
    for(let dx of [-1,1])rod([x,9,z],[x+dx*3.56,.44,z+1.82],.018,0x7b858a,4);
    const point=(u,v)=>[x+u*5.61,16.44-4.61*v,z+3.85*u];
    for(let j=0;j<30;j++)for(let i=0;i<13;i++){
      let u=j/30,v=i/13,U=(j+1)/30,V=(i+1)/13;
      let a=point(u,v),b=point(U,v),c=point(U,V),d=point(u,V);
      tri(a,b,c,PALE,6,[[u,v],[U,v],[U,V]]);tri(a,c,d,PALE,6,[[u,v],[U,V],[u,V]]);
    }
  }
  // Amundsen–Scott. Duas alas, escada externa e torre cilíndrica de acesso.
  function plateau(){
    function module(a,b,z){
      const w=b-a,x=(a+b)/2;
      legs(a+1.6,b-1.6,z,22,4.75,true);
      box(x,9.26,z,w,8.72,22,0x465363,1);
      box(x,13.75,z,w+.21,.24,22.31,PALE);
      box(x,9.18,z+11.03,w,.24,.17,STEEL);
      box(x,5,z+11.02,w,.45,.3,IRON);
      for(let i=a+1;i<b;i+=1.53)box(i,9.41,z+11.02,.056,8.42,.094,IRON);
      for(let i=a+2.31;i<b-1;i+=3.04){
        for(let y of [7.18,11.45]){
          if(random()<.77)pane(i,y,z+11.11,1.42,1.67,random()<.41);
        }
      }
      for(let X of [a+.08,b-.08])box(X,9.34,z+11.12,.26,8.54,.27,STEEL);
      for(let i=a+3;i<b-3;i+=12){
        box(i,14.11,z,3.1,1.11,3.3,STEEL);
        box(i,14.54,z,3.23,.18,3.35,PALE);
      }
      tower(x+10,13.82,z+5.2,6);
      tower(a+3,13.82,z+3.21,4.65);
      const X=a+10;
      box(X,8.45,z+12.1,5.16,6.03,2.1,0x526d7c,1);
      door(X,5.46,z+13.22);
      stair(X-9.1,z+14.23,0,5.46,1);
    }
    module(-60,-14,-100);module(-8,34,-95);
    box(-11,9.14,-98,6.26,8.09,10,0x82949b);
    // Fechamento do vão técnico, venezianas e passarelas entre as alas.
    for(let j=0;j<11;j++)box(-11.2,6+j*.6,-92.94,5.37,.26,.33,IRON);
    for(let X of [-58,-37,-6,17]){
      const z=X<-13?-88.49:-83.49;
      box(X,5.49,z,4.92,.31,1.16,IRON);
      rail(X-2.41,X+2.41,5.69,z+.63);
      box(X,13.56,z-.1,5.02,.26,.71,STEEL);
      for(let j=0;j<7;j++)box(X,6.59+.24*j,z-.19,1.91,.129,.24,STEEL);
    }
    for(let X of [-43,-4]){
      let Z=X<-14?-100:-95;
      box(X,14.33,Z-1,6.31,1.47,4.2,IRON);
      for(let j=0;j<8;j++)box(X-2.31+j*.65,14.46,Z+1.12,.19,1.26,.34,STEEL);
      rail(X-3.21,X+3.21,15.06,Z+1.1);
      post(X+2,Z-1,14.9,17.82,.22,STEEL,10);
    }
    const x=36,z=-97;
    post(x,z,-1,16,5.6,0xabb6bc,32,1);
    for(let i=0;i<=8;i++)post(x,z,1.85*i,1.85*i+.117,5.71,STEEL,32);
    post(x,z,15.85,16.31,5.73,PALE,32);
    box(x,16.74,z,4.86,1.03,5,STEEL);
    tower(x,17.21,z,5);
    for(let i=0;i<3;i++){
      let X=-6+1.61*i;
      post(X,-93,13.65,16.22,.32,IRON);
      post(X,-93,16,16.41,.43,PALE);
    }
    for(let X of [-57,-31,13,27]){
      let r=X===-31?2.4:1.5;
      post(X,-94,13.52,14.81,r*.82,IRON);
      oval(X,14.92,-94,r,r,r,0xf1f1e6,0,16,10);
    }
    for(let X of [-83,-78,-70,56,62,70,91])boxes(X,0,-89+span(-3,3),choose([RED,GOLD,STEEL]));
    for(let j=0;j<6;j++){
      let x=-175+span(0,70),z=-147+span(-25,15);
      box(x,2,z,8,5,7,0x5a6b7f);
      if(j%2)oval(x,6,z,3,3,3,PALE,0,12,6);
      else tower(x,4.61,z,11);
    }
    // Trator de esteiras e trenó.
    box(-25,1.04,-64,4.3,1.43,2.51,RED);
    box(-25,2.11,-64,2.31,2.3,2.47,0xd55428);
    for(let dx of [-.51,.51])pane(-25+dx,2.51,-62.68,.77,.84,false);
    box(-25,3.24,-64,2.52,.15,2.66,IRON);
    box(-25,.49,-64,5.42,.76,2.84,INK);
    for(let i=0;i<6;i++)rod([-27+i*.8,.46,-62.56],[-27+i*.8,.46,-62.42],.31,STEEL);
    box(-21,.49,-64,2.1,.27,2.1,RED);
    for(let i=0;i<2;i++)box(-21+i*.5,.91,-64,.55,.72,1.3,GOLD);
    for(let j=0;j<17;j++){
      const x=-43+j*5.7,z=-48+.22*x;
      if(abs(x)<9||x>14)continue;
      post(x,z,0,2.28,.04,IRON,5);
      tri([x,2.24,z],[x+.71,2.06,z],[x,1.83,z],RED);
    }
  }
  function angleStation(){
    const a=.391;
    for(let i=0;i<data.length;i+=12){
      const x=data[i]+12,z=data[i+2]+97,n=data[i+3],l=data[i+5];
      data[i]=-16+x*cos(a)-z*sin(a);data[i+2]=-107+x*sin(a)+z*cos(a);
      data[i+3]=n*cos(a)-l*sin(a);data[i+5]=n*sin(a)+l*cos(a);
    }
  }
  // Marco geográfico estilizado. Disco gravado de latão sobre pedestal metálico.
  function marker(type){
    tag=type;
    const ring=(y,h,r,k)=>post(0,0,y,y+h,r,k,36);
    ring(-.23,2.26,.072,0x8d9db0);ring(.022,.26,.095,IRON);
    ring(.211,.033,.1,0xbf8543);ring(.305,.088,.078,STEEL);
    ring(1.401,.165,.081,0xb5492c);ring(1.572,.042,.084,0xffb256);
    for(let a of [.0,1.5,3.14,4.6])oval(.116*sin(a),1.84,.116*cos(a),.019,.019,.019,STEEL,0,8,4);
    ring(1.65,.11,.111,IRON);ring(1.76,.028,.11,GOLD);
    ring(1.79,.125,.115,0xcb8434);
    rod([0,1.91,0],[0,2.03,0],.109,GOLD,32,.221);
    ring(2.023,.041,.302,0x82512a);ring(2.064,.063,.317,0xf8c15a);
    ring(2.127,.012,.292,0x4f4438);ring(2.139,.011,.268,0xf2ad53);
    ring(2.15,.012,.224,0x285572);ring(2.162,.013,.158,0xbad0cb);
    for(let j=0;j<36;j++){
      let a=tau*j/36,x=cos(a),z=sin(a);
      rod([.306*x,2.122,.306*z],[.306*x,2.07,.306*z],.009,0x965e2a,4);
      if(j%3===0)tri([.227*x,2.17,.227*z],[.094*x+.04*z,2.17,.094*z-.04*x],[.094*x-.04*z,2.17,.094*z+.04*x],GOLD);
    }
    ring(2.175,.045,.069,0xd38631);ring(2.22,.012,.047,0xffde89);
    tag=0;
  }
  function shore(){
    const ground=(x,z)=>{
      let slope=1-ease(-18,-8,z),beach=1-ease(15,36,z+.9*sin(.36*x)+.87*sin(.78*x));
      return beach*(1.35+3.52*slope+.29*sin(.19*x+.16*z)+.17*cos(.82*x)+.19*random())-.97;
    };
    function field(a,b,c,d,n,m,h,k,type){
      let prev;
      for(let i=0;i<=m;i++){
        const row=[];
        for(let j=0;j<=n;j++){
          let x=mix(a,b,j/n)+span(-.32,.32)*(b-a)/n,z=mix(c,d,i/m)+span(-.32,.32)*(d-c)/m;
          row.push([x,h(x,z),z]);
        }
        if(i)for(let j=0;j<n;j++)quad(prev[j],row[j],row[j+1],prev[j+1],k,type);
        prev=row;
      }
    }
    field(-89,95,-64,38,126,76,ground,0x6c6461,5);
    const rocks=[0x584943,0x475157,0x6a5c56,0x8c7367,0x444347,0x445059];
    for(let i=0;i<740;i++){
      let x=span(-61,56),z=span(-11,35),r=.084+random()**3*(z>24?1.15:.54),y=ground(x,z);
      oval(x,y-.14,z,r,r*span(.46,1),r*.85,choose(rocks),.56,6,3,5);
    }
    // Face distante da baía. Relevos de alturas e inclinações irregulares.
    for(let i=0;i<3;i++){
      const h=(x,z)=>{
        let a=.013*x+1.1*i,b=Math.PI*(z+335+200*i)/224;
        let ridge=.55+.24*cos(a*1.24)+.12*cos(a*3.67)+.15*cos(a*5.3+.029*z)+.057*sin(a*10);
        return -4+max(0,sin(b+.29*sin(a)*sin(b)))*((i+1)*33+18)*(ridge+span(-.048,.048));
      };
      field(-1130,964,-335-200*i,-111-200*i,250,22,h,0x657280,7);
    }
    for(let i=0;i<43;i++){
      let x=span(-33,57),z=span(32,56),r=.14+random()**4*1.17;
      oval(x,0,z,1.43*r,.52*r,r,0xbaedf3,.61,7,4,8);
    }
  }
  // Asperezas de gelo e pequenas cornijas na direção do vento.
  function ridges(){
    for(let i=0;i<1100;i++){
      let x=span(-50,47),z=span(-60,9),r=span(.12,2.42);
      if(z>-5&&abs(x)<16)continue;
      let a=[x-r,-.04,z+.11*r],b=[x,.042*r,z],c=[x+.21*r,-.04,z-.19*r],d=[x+r,-.03,z-.1*r];
      tri(a,b,c,PALE,9);tri(c,b,d,PALE,9);tri(d,b,a,PALE,9);
    }
  }
  function upload(build){
    data=[];build();
    const vao=gl.createVertexArray(),buf=gl.createBuffer(),count=data.length/12;
    gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);data=[];
    [3,3,3,1,2].forEach((n,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,48,[0,12,24,36,40][i])});
    return {vao,count};
  }
  const bases=[upload(()=>{brazil();shore()}),upload(()=>{plateau();angleStation();ridges();marker(10);marker(11)})];
  const uniforms=`
    uniform vec3 eye,fw,rt,up;
    uniform vec2 viewport;
    uniform float focus,clock,slide,install;
    uniform int mode,pass;
    uniform highp sampler2D grain,mirror;
    uniform highp sampler2DShadow depthMap;
    const vec3 peach=vec3(1.,.771,.508);
    vec3 light(){return normalize(mode==0?vec3(.56,.177,-.82):vec3(.466,.141,-.89));}
    vec3 shadowPoint(vec3 w){
      vec3 l=light();
      vec2 xz=w.xz-w.y*l.xz/l.y;
      return vec3(mode==0?xz/vec2(68.,72.):(xz+vec2(9.,38.))/vec2(117.,101.),.94-.059*w.y);
    }
    vec4 project(vec3 w){
      vec3 d=w-eye;
      float z=dot(fw,d);
      return vec4(focus*vec2(dot(rt,d),1.77777778*dot(up,d)),z*1.00042-.934,z);
    }
  `;
  const finish=`
    float noise1(vec2 x){return textureLod(grain,x/256.,0.).r;}
    float fb(vec2 x){
      mat2 r=mat2(1.87,1.17,-1.17,1.87);
      float a=.52*noise1(x);x=r*x;a+=.261*noise1(x);x=r*x;a+=.137*noise1(x);
      return a+.082*noise1(r*x);
    }
    float shadow(vec3 w){
      vec3 s=shadowPoint(w)*.5+.5;
      if(min(s.x,s.y)<.003||max(s.x,s.y)>.997||s.z>1.||s.z<0.)return 1.;
      s.z-=.0017;
      vec2 d=vec2(.00031,.0001);
      return .25*(texture(depthMap,s+vec3(d,0.))+texture(depthMap,s-vec3(d,0.))+
        texture(depthMap,s+vec3(-d.y,d.x,0.))+texture(depthMap,s-vec3(-d.y,d.x,0.)));
    }
    vec3 finish(vec3 c){
      vec2 xy=gl_FragCoord.xy/viewport-.5;
      float film=noise1(gl_FragCoord.xy)-.5;
      return c*(1.023-.203*dot(xy,xy))+.021*film;
    }
    vec3 fog(vec3 base,float dist,vec3 d){
      float warmth=pow(max(dot(light(),d),0.),7.);
      vec3 tint=mix(vec3(.609,.766,.881),vec3(1.,.838,.692),warmth);
      float start=mode==0?42.:26.;
      return mix(base,tint,1.-exp(-max(0.,dist-start)*(mode==0?.00307:.00194)));
    }
    vec3 air(vec3 d){
      float h=max(.0,d.y);
      vec3 sun=light();
      float r=length(sun-d);
      float corona=exp(-3.14*r),blue=smoothstep(.0,.539,h);
      vec3 sky=mix(vec3(.863,.887,.902),vec3(.098,.313,.501),pow(blue,.55));
      sky+=vec3(.036,.084,.097)*smoothstep(.0,.14,h);
      vec2 c=d.xy/(.32+h);
      vec2 f=vec2(c.x*4.2+clock*.018,c.y*22.+1.34*c.x+.104*clock);
      float plume=fb(f+fb(f*.67)*2.3);
      float stratus=smoothstep(.265,.72,plume+.055*sin(f.x*2.+f.y*1.2));
      vec3 tint=mix(vec3(.966,.952,.899),vec3(.91,.628,.476),clamp(corona*1.77,0.,1.));
      sky=mix(sky,tint,.74*stratus*exp(-h*3.3));
      sky=mix(sky,vec3(1.,.689,.472),min(.78,corona*1.5));
      sky+=vec3(1.,.684,.356)*(.54*exp(-7.0*r)+.55*exp(-24.*r));
      sky+=vec3(.48,.48,.63)*(1.-smoothstep(.030,.032,r));
      if(mode!=0)sky+=.092*exp(-abs(r-.378)*72.)*vec3(.91,.86,1.);
      return sky;
    }
  `;
  const objectVS=uniforms+`
    layout(location=0) in vec3 pos;
    layout(location=1) in vec3 normal;
    layout(location=2) in vec3 paint;
    layout(location=3) in float code;
    layout(location=4) in vec2 tex;
    out vec3 world,N,col;
    out vec2 uv;
    flat out int kind;
    void main(){
      kind=int(code+.5);uv=tex;col=paint;N=normal;world=pos;
      if(mode>0){
        if(kind==11){
          if(mode!=2||install<=.0001||pass==2){gl_Position=vec4(3.,3.,3.,1.);return;}
        }else world.x+=slide;
      }
      if(kind==6){
        float f=11.*tex.x-5.7*clock+1.18*tex.y;
        float f2=4.*tex.x-3.61*clock;
        world.y+=tex.x*(-.24+.16*sin(f)+.31*cos(f2));
        world.x-=tex.x*(.44-.19*sin(f2));
        world.z+=tex.x*(.23*sin(f)+.43*sin(f2));
        N=normalize(vec3(-.32*tex.x*cos(f)-.19*cos(f2)-.31,-.11*cos(f),1.));
      }
      if(kind==8)world.y+=.087*sin(1.6*clock+.34*pos.x+.91*pos.z);
      gl_Position=pass==2?vec4(shadowPoint(world),1.):project(world);
    }
  `;
  const modelFS=uniforms+finish+`
    in vec3 world,N,col;
    in vec2 uv;
    flat in int kind;
    out vec4 pixel;
    vec3 banner(vec2 st){
      vec2 q=st-.5;
      vec3 k=mix(vec3(.021,.56,.258),vec3(1.,.845,.11),1.-smoothstep(.993,1.009,dot(abs(q),vec2(2.42,2.65))));
      q.x*=1.42857;
      float arc=q.y+.043-.24*q.x-.67*q.x*q.x;
      float line=1.-smoothstep(.009,.018,abs(arc));
      float star=step(.83,noise1(floor(q*24.)))*step(.043,arc)*(1.-smoothstep(.12,.226,length(fract(q*24.)-.5)));
      vec3 blue=mix(vec3(.022,.143,.391),vec3(.992),max(line,star));
      return mix(k,blue,1.-smoothstep(.172,.18,length(q)));
    }
    void main(){
      if(world.y<-.005&&kind!=7)discard;
      if(kind==11&&world.y>2.24*install)discard;
      vec3 d=world-eye;
      float dist=length(d);
      vec3 v=normalize(-d),l=light(),n=normalize(N);
      if(dot(n,v)<0.)n=-n;
      float lit=shadow(world+n*.069);
      vec3 k=col;
      vec3 local=world-vec3(slide,0,0);
      float rough=.0;
      if(kind==1){
        vec2 st=vec2(local.x+local.z,local.y);
        float lines=sin(st.x*37.3)*.5+.5;
        k*=.91+.15*lines+.07*noise1(st*3.);
        k+=.048*step(.91,fract(st.y*.75))*smoothstep(.8,.99,abs(n.z));
      }
      if(kind==5||kind==7){
        float slope=n.y;
        vec2 q=local.xz+.41*local.xy+.29*local.yz;
        float detail=fb(q*.41);
        rough=fb(q*4.1);
        if(kind==7){
          float snow=smoothstep(.601,.784,slope+(detail-.43)*.81+.003*world.y);
          k=mix(vec3(.29,.32,.411)*(.49+rough),vec3(.892,.928,.968),snow);
          lit=1.;
        }else{
          float snow=smoothstep(.41,.54,fb(q*.2)+.11*rough-.12)+.14;
          snow*=smoothstep(.528,.96,slope)*smoothstep(.21,.67,world.y);
          k=mix(k*(.59+.84*rough),vec3(.905,.947,1.),snow);
          k*=.42+.58*smoothstep(.0,.52,world.y);
          k*=1.-.26*(1.-smoothstep(8.,13.,abs(local.z-3.)))*(1.-smoothstep(25.,33.,abs(local.x)));
        }
      }
      if(kind==6)k=banner(uv);
      float angle=max(0.,dot(l,n));
      float gloss=pow(max(0.,dot(normalize(v+l),n)),kind>=10?22.:40.);
      float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
      vec3 ambient=vec3(.527,.663,.829)+.13*n.y;
      vec3 c=k*(ambient+vec3(.827,.547,.277)*angle*lit);
      if(kind==1){
        c*=1.+.13*sign(sin(local.x*1.4+.62*local.z))*.61;
        c+=vec3(.049,.035,.019)*clamp(dot(n,vec3(.69,.54,.12)),0.,1.);
      }
      c+=vec3(1.,.782,.579)*lit*(gloss*(kind>=10?.69:.077)+rim*.117);
      if(kind==3){
        c=mix(c,vec3(.56,.742,.802),.45*smoothstep(-.29,.13,reflect(-v,n).y)+.19*rim);
        c+=.28*peach*gloss;
        c*=.69+.31*smoothstep(.0,.71,uv.y);
        c+=.086*vec3(.66,.77,.83)*smoothstep(.35,.67,uv.x+uv.y*.44);
      }
      if(kind==4)c=col*(.86+.057*noise1(local.xy*2.2)+.09*sin(local.x*1.6))+.092*peach;
      if(kind==12){
        float edge=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
        float sun=1.-smoothstep(.02,.88,length((uv-vec2(.5,.68))*vec2(.59,.93)));
        float sill=mix(.46,1.,smoothstep(.015,.39,uv.y));
        c=col*(.56+.61*sun)*(.58+.42*smoothstep(.0,.12,edge))*sill;
        c+=vec3(.047,.041,.032)*smoothstep(.1,.91,uv.y);
        c+=vec3(.18,.13,.074)*(1.-smoothstep(.02,.042,abs(uv.y-.889)))*smoothstep(.08,.28,uv.x)*(1.-smoothstep(.72,.92,uv.x));
      }
      if(kind==6)c=k*(.93+.22*n.x+.10*dot(n,l));
      if(kind==8)c=mix(vec3(.069,.447,.584),vec3(.89,.978,.961),smoothstep(-.08,.74,n.y+.68*world.y));
      if(kind==9)c=mix(vec3(.551,.704,.878),vec3(.993,.87,.707),clamp(.43+1.47*(angle-.11),.0,1.));
      if(kind==10||kind==11){
        c+=.16*col*max(0.,.61+n.x);
        c+=vec3(.76,.808,.834)*pow(max(0.,dot(n,normalize(vec3(.54,.17,.83)))),15.)*.46;
        c*=.61+.39*smoothstep(.0,.155,world.y);
        if(kind==11&&install<.99)c+=peach*.73*(1.-smoothstep(.0,.089,2.24*install-world.y));
      }
      c=fog(c,dist,-v);
      pixel=vec4(finish(c),1.);
    }
  `;
  const screenVS=`
    out vec2 uv;
    void main(){
      uv=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
      gl_Position=vec4(2.*uv-1.,.99999,1.);
    }
  `;
  const screenFS=uniforms+finish+`
    in vec2 uv;
    out vec4 pixel;
    float sq(float a){return a*a;}
    vec3 water(vec2 q,vec3 d,float range){
      vec2 a=q*vec2(.91,4.72);
      float swell=fb(a*.16+vec2(clock*.075,-clock*.36));
      float crest=noise1(a*1.82+vec2(-clock*.61,clock*.75)+3.9*swell);
      float ripple=noise1(a*.69+vec2(clock*.63,-clock*.79)+1.4*swell);
      float amp=.5*(ripple-.5)+.5*(crest-.5);
      vec2 h=vec2((swell-.5)*.041,amp*.091+.021*(swell-.4));
      vec3 reflection=textureLod(mirror,clamp(uv+h,.003,.997),0.).rgb;
      vec3 pool=mix(vec3(.036,.185,.258),vec3(.084,.413,.469),.29+.49*swell+.42*amp);
      vec3 c=mix(pool,reflection,.52+.126*ripple);
      float streak=exp(-sq((d.x-light().x)*6.));
      c+=peach*(streak*.21+.22)*smoothstep(.47,.8,ripple)*(.55+crest);
      c+=vec3(1.,.917,.827)*(.45+streak)*smoothstep(.71,.91,crest*.63+.48*ripple);
      return fog(c,range,d);
    }
    float markerShade(vec2 q,float progress){
      vec2 l=-light().xz/light().y;
      float h=clamp(dot(q,l)/dot(l,l),0.,2.17*progress);
      float pen=.064+.119*h;
      float width=.075+.225*smoothstep(1.89,2.06,h);
      return smoothstep(width-pen,width+pen,length(q-h*l));
    }
    float track(vec2 q){
      q.x+=.042*sin(q.y*3.41);
      q.y=mod(q.y,.78)-.39;
      q*=vec2(1./.088,1./.172);
      return 1.-smoothstep(.52,1.24,length(q));
    }
    vec3 ice(vec2 q,vec3 d,float range){
      vec2 st=q-vec2(slide,0.);
      vec2 a=vec2(st.x,st.y+.154*st.x);
      float b=fb(a*vec2(.52,3.38));
      float field=fb(a*vec2(.218,.68)+1.1*b);
      float grit=noise1(a*vec2(5.5,31.)+2.35*field);
      float ridges=sin(a.y*9.4+field*12.+b*2.);
      float nearby=1.-smoothstep(13.,67.,range);
      float lightness=.48+.31*(b-.47)+.24*(field-.53)+.09*nearby*ridges+.11*nearby*(grit-.5);
      vec3 sun=light();
      float glint=exp(-sq((d.x-sun.x)*3.34));
      float tracks=abs(st.x+.44*st.y+21.);
      float tread=smoothstep(.24,.0+1.,cos(st.y*21.));
      lightness-=(1.-smoothstep(.16,.29,abs(tracks-.93)))*(.084+.135*tread);
      vec2 walk=vec2(st.x-.47*st.y+1.46,st.y);
      float boots=track(walk)+track(walk+vec2(.239,.39));
      float marks=1.-smoothstep(.0,1.7,st.y);
      float rim=track(walk+vec2(.039,-.045))+track(walk+vec2(.269,.345));
      lightness+=(-boots*.47+rim*.27)*marks;
      float lit=.28*shadow(vec3(q.x,0.,q.y));
      for(int i=0;i<6;i++){
        float a=1.0472*float(i);
        float r=.71+.72*float(i%2);
        lit+=.12*shadow(vec3(q.x+r*sin(a),0.,q.y+r*cos(a)));
      }
      lit=mix(lit,1.,.23*(1.-smoothstep(10.,67.,range)));
      float shade=markerShade(st,1.);
      float occlusion=exp(-length(st)*5.2);
      if(install>.001){
        shade*=mix(1.,markerShade(q,install),smoothstep(.0,.15,install));
        occlusion+=exp(-length(q)*5.2)*smoothstep(.0,.15,install);
      }
      vec3 c=mix(vec3(.526,.712,.906),vec3(1.,.91,.849),lightness+.27*glint);
      c+=vec3(.38,.319,.247)*nearby*smoothstep(.92,.993,grit);
      c=mix(c*vec3(.503,.679,.874),c,min(lit,shade));
      c*=1.-.46*occlusion;
      if(mode==2){
        // O traço plano é uma régua didática. Só a marca geográfica fica imóvel.
        float lw=max(.013,range*.00081);
        float ring=1.-smoothstep(.014,.014+lw,abs(length(q)-.73));
        float ticks=1.-smoothstep(.026,.026+lw,abs(fract(q.x+.5)-.5));
        float span=smoothstep(-lw,lw,q.x)*(1.-smoothstep(slide-lw,slide+lw,q.x));
        float dy=abs(q.y-.86);
        float line=1.-smoothstep(.04,.04+lw,dy);
        float marks=ticks*(1.-smoothstep(.26,.31,dy));
        c=mix(c,vec3(.73,.103,.065),.95*max(ring,max(line,marks)*span));
      }
      // Filets de poudrerie à ras du sol.
      float gust=fb(a*vec2(.56,6.4)-vec2(3.54,.09)*clock);
      c=mix(c,vec3(.982,.994,1.),.44*smoothstep(.49,.86,gust+.21*(field-.5)));
      float wind=fb(vec2(st.x*.29-clock*1.2,st.y*2.5+sin(st.x*.36)*.92));
      float plume=smoothstep(.51,.86,wind)*(.08+.29*smoothstep(7.,56.,range));
      c+=plume*vec3(.562,.581,.579);
      return fog(c,range,d);
    }
    void main(){
      vec2 a=(uv*2.-1.)/vec2(focus,focus*1.77777778);
      vec3 d=normalize(fw+rt*a.x+up*a.y);
      vec3 rgb;
      if(pass==1||d.y>-.00001)rgb=air(d);
      else {
        float range=min(1750.,-eye.y/d.y);
        vec2 q=eye.xz+d.xz*range;
        rgb=mode==0?water(q,d,range):ice(q,d,range);
        rgb=mix(air(d),rgb,smoothstep(.0,.0051,-d.y));
      }
      pixel=vec4(finish(rgb),1.);
    }
  `;
  function program(vs,fs){
    const pr=gl.createProgram(),u={};
    for(const [k,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
      const s=gl.createShader(k);
      gl.shaderSource(s,'#version 300 es\nprecision highp float;\nprecision highp int;\n'+src);
      gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error('Estação: '+gl.getShaderInfoLog(s));
      gl.attachShader(pr,s);gl.deleteShader(s);
    }
    gl.linkProgram(pr);
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));
    for(let i=0;i<gl.getProgramParameter(pr,gl.ACTIVE_UNIFORMS);i++){
      const name=gl.getActiveUniform(pr,i).name;
      u[name]=gl.getUniformLocation(pr,name);
    }
    return {pr,u};
  }
  const shadowProgram=program(objectVS,'void main(){}'),model=program(objectVS,modelFS),land=program(screenVS,screenFS);
  const width=canvas.width,height=canvas.height,sw=width>=3200?3072:2048,rw=width/2,rh=height/2;
  function texture(unit,fmt,w,h,kind,type,bytes=null){
    const tex=gl.createTexture();
    gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.texImage2D(gl.TEXTURE_2D,0,fmt,w,h,0,kind,type,bytes);
    for(const key of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,key,gl.LINEAR);
    if(!bytes)for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
    return tex;
  }
  texture(0,gl.R8,256,256,gl.RED,gl.UNSIGNED_BYTE,Uint8Array.from({length:65536},()=>floor(random()*256)));
  const dep=texture(1,gl.DEPTH_COMPONENT24,sw,sw,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
  const reflected=texture(2,gl.RGBA8,rw,rh,gl.RGBA,gl.UNSIGNED_BYTE);
  const light=gl.createFramebuffer(),reflection=gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER,light);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,dep,0);
  gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Sombra da estação');
  gl.bindFramebuffer(gl.FRAMEBUFFER,reflection);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,reflected,0);
  gl.bindRenderbuffer(gl.RENDERBUFFER,gl.createRenderbuffer());
  gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,rw,rh);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,gl.getParameter(gl.RENDERBUFFER_BINDING));
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Reflexo da estação');
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  const empty=gl.createVertexArray();
  return function draw(t,p,mode='ferraz'){
    const m=['ferraz','polo','marco'].indexOf(mode);
    if(m<0)throw Error('Estação desconhecida: '+mode);
    const geo=bases[m?1:0];
    const f=ease(0,1,p),step=.45*p+.55*f;
    const slide=m===2?10*ease(.14,.64,p):0,install=m===2?ease(.79,.90,p):0;
    let eye,aim,focus=1.67;
    if(!m){
      eye=[-38+24*step,10.48+1.41*step,70-1*step];
      aim=[1.51,6.64-.45*step,1.34];
    }else if(m===1){
      eye=[-1.13-2.31*step,2.31+.043*step,11.16-1.45*step];
      aim=[-3.78,1.37,-15];
    }else{
      const z=7.99+7.31*ease(0,.38,p),slope=.038;
      const a=Math.atan(slope),y=z*Math.tan(a+Math.atan(244/(960*focus)));
      eye=[.29*(z*cos(a)+y*sin(a)),y,z];
      aim=[eye[0],eye[1]-slope*z,0];
    }
    const fw=unit(sub(aim,eye)),rt=unit(cross(fw,[0,1,0])),up=cross(rt,fw);
    const project=(x,y,z)=>{
      const d=sub([x,y,z],eye),s=960*focus/dot(fw,d);
      return [960+s*dot(rt,d),540-s*dot(up,d)];
    };
    function use(program,pass,w,h){
      const {pr,u}=program;
      gl.useProgram(pr);
      for(const [name,a] of Object.entries({eye,fw,rt,up})){
        if(u[name])gl.uniform3f(u[name],a[0],pass===1?-a[1]:a[1],a[2]);
      }
      if(u.viewport)gl.uniform2f(u.viewport,w,h);
      for(const [key,v] of Object.entries({clock:t,slide,focus,install}))if(u[key])gl.uniform1f(u[key],v);
      for(const [key,v] of Object.entries({pass,mode:m,grain:0,depthMap:1,mirror:2}))if(u[key])gl.uniform1i(u[key],v);
    }
    function scene(target,w,h,pass){
      gl.bindFramebuffer(gl.FRAMEBUFFER,target);
      gl.viewport(0,0,w,h);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      if(pass!==2){
        gl.disable(gl.DEPTH_TEST);
        gl.bindVertexArray(empty);use(land,pass,w,h);gl.drawArrays(gl.TRIANGLES,0,3);
      }
      gl.enable(gl.DEPTH_TEST);
      gl.bindVertexArray(geo.vao);use(pass===2?shadowProgram:model,pass,w,h);
      gl.drawArrays(gl.TRIANGLES,0,geo.count);
    }
    scene(light,sw,sw,2);
    gl.activeTexture(gl.TEXTURE2);
    if(m===0){
      gl.bindTexture(gl.TEXTURE_2D,null);
      scene(reflection,rw,rh,1);
      gl.bindTexture(gl.TEXTURE_2D,reflected);
    }
    scene(null,width,height,0);
    return {
      fixo:project(0,0,0),antigo:project(slide,2.24,0),novo:project(0,2.24*install,0),
      distancia:project(slide*.5,.71,0),metros:slide,instalado:install,
      baseAntiga:project(slide,0,0),estacao:m?project(-11+slide,13.75,-92):project(-5,12.4,-2)
    };
  };
};
