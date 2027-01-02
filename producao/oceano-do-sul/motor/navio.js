// ORBIS • Passagem de Drake. Construção naval ilustrativa, sem recursos externos.
// Todas as peças seguem o referencial do casco. Proa em -X, Y vertical, água em Y=0.
// Uma dimensão comum de enquadramento é usada para os três tipos de embarcação.
window.criarNavio=function criarNavio(canvas,atlas){
  'use strict';
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,depth:true,powerPreference:'high-performance'});
  if(!gl)throw Error('Os navios requerem WebGL 2');
  const {sin,cos,PI,hypot}=Math,tau=PI*2;
  const mix=(a,b,k)=>a+(b-a)*k,add=(a,b,f=1)=>a.map((x,i)=>x+f*b[i]),sub=(a,b)=>add(a,b,-1);
  const unit=a=>{const l=hypot(...a)||1;return a.map(x=>x/l)},lerp=(a,b,f)=>add(a,sub(b,a),f);
  const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
  const sides=[-1,1],rgb=k=>[16,8,0].map(i=>(k>>i&255)/255);
  const ink=0x091829,navy=0x152c41,iron=0x3d5564,oak=0x814427,tar=0x391f1c,wood=0xb76c34,
    gold=0xe4ac57,brass=0xffd585,bone=0xffedd0,red=0xca3121,orange=0xff6726,
    white=0xf0f3f0,blue=0x366883,rope=0x272024,rope2=0x604334,black=0x09121c;
  // A malha estática é reutilizada. Os dois últimos atributos parametrizam tecidos e articulações.
  function vessel(mode){
    const old=mode<3,gale=mode===1,br=mode===4;
    const v=[],ids=[];
    function vertex(p,n,k,m=0,u=0,w=0){
      const i=v.length/12;
      v.push(...p,...n,...rgb(k),m,u,w);return i;
    }
    function tri(a,b,c,k,m=0){
      const n=unit(cross(sub(b,a),sub(c,a)));
      ids.push(vertex(a,n,k,m),vertex(b,n,k,m),vertex(c,n,k,m));
    }
    function quad(a,b,c,d,k,m=0){
      const n=unit(cross(sub(b,a),sub(d,a)));
      const i=vertex(a,n,k,m);
      vertex(b,n,k,m);vertex(c,n,k,m);vertex(d,n,k,m);
      ids.push(i,i+1,i+2,i,i+2,i+3);
    }
    function sheet(A,B,point,k,m){
      const start=v.length/12;
      for(let j=0;j<=B;j++)for(let i=0;i<=A;i++){
        const a=i/A,b=j/B,e=.001;
        const n=unit(cross(sub(point(a+e,b),point(a-e,b)),sub(point(a,b+e),point(a,b-e))));
        const l=vertex(point(a,b),n,k,m,a,b);
        if(i*j)ids.push(l-A-2,l-1,l,l-A-2,l,l-A-1);
      }
    }
    function box(x,y,z,w,h,d,k,m=0){
      const q=(i,j,t)=>[x+i*w*.5,y+j*h*.5,z+t*d*.5];
      for(const s of sides){
        quad(q(s,-1,-1),q(s,1,-1),q(s,1,1),q(s,-1,1),k,m);
        quad(q(-1,s,-1),q(1,s,-1),q(1,s,1),q(-1,s,1),k,m);
        quad(q(-1,-1,s),q(1,-1,s),q(1,1,s),q(-1,1,s),k,m);
      }
    }
    function rod(a,b,r,k=rope,N=7,r2=r,m=0){
      const z=unit(sub(b,a)),u=unit(cross(z,Math.abs(z[1])<.9?[0,1,0]:[1,0,0])),w=cross(z,u);
      let pa,pb;
      for(let j=0;j<=N;j++){
        const t=tau*j/N,q=u.map((x,i)=>x*cos(t)+w[i]*sin(t)),A=add(a,q,r),B=add(b,q,r2);
        if(j){
          quad(pa,pb,B,A,k,m);
          if(N>4){tri(a,pa,A,k,m);tri(b,pb,B,k,m)}
        }
        pa=A;pb=B;
      }
    }
    const pole=(x,y,z,h,r,k,r2=r,m=0)=>rod([x,y,z],[x,y+h,z],r,k,10,r2,m);
    function line(a,b,r=.021,k=rope,sag=0){
      let p=a;
      const n=sag?9:1;
      for(let i=1;i<=n;i++){
        const t=i/n,q=lerp(a,b,t);q[1]-=4*sag*t*(1-t);
        rod(p,q,r,k,3);p=q;
      }
    }
    function rail(points,h=.61,k=old?gold:white){
      let prev;
      for(const p of points){
        const h1=[0,h*.48,0],h2=[0,h,0];
        rod(p,add(p,h2),old?.057:.032,k,5);
        if(prev){
          for(const l of [h1,h2])rod(add(p,l),add(prev,l),l===h2&&old?.073:.032,l===h2&&old?oak:k,5);
          if(old)line(add(p,h2,1.12),add(prev,h2,1.12),.026,brass);
        }
        prev=p;
      }
    }
    function ring(p,r,d,k,life=false){
      const q=(a,f)=>[p[0]+r*cos(a)*f,p[1]+r*sin(a)*f,p[2]];
      for(let i=0;i<16;i++){
        const a=tau*i/16,b=tau*(i+1)/16;
        quad(q(a,1),q(b,1),q(b,d),q(a,d),life&&i%4===1?bone:k);
        if(!life)tri(q(a,d),q(b,d),p,ink);
      }
    }
    // Casco à boca cheia, costado com pré-cintas, espelho de popa, conveses.
    const widths=old?[.02,1.81,2.66,3.18,3.52,3.72,3.82,3.87,3.89,3.86,3.82,3.75,3.63,3.45,3.19,2.91,2.6]:
      [.02,.96,1.68,2.24,2.65,2.93,3.09,3.18,3.19,3.20,3.20,3.20,3.18,3.13,3.07,2.99,2.84];
    const beam=x=>{const v=Math.min(15.999,Math.max(0,(x+14)/1.75));return mix(widths[Math.floor(v)],widths[Math.floor(v)+1],v%1)};
    const deck=x=>old?2.53+.0048*x*x+.019*x:2.31+1.25*Math.max(0,(-x-2)/12)**1.35;
    function skin(x,y,d,off=0){
      const q=Math.max(0,1-y/deck(x)),keel=Math.max(0,-y/3.5);
      const bow=Math.max(0,-x/14)**6,stern=Math.max(0,x/14)**5;
      return [x+(bow*(old?.93:1.46)-stern*(old?1.15:.38))*q**1.5,y,
        d*(beam(x)*(1+(old?.045*Math.sin(q*3.3):0)-.75*keel**2-.17*q*bow-.13*stern*q)+off)];
    }
    const layers=old?[[.0,oak],[.09,brass],[.16,navy],[.31,gold],[.38,0xd6924a],
      [.96,0x97512e],[1.03,ink],[1.34,gold],[1.39,0x7a3925]]:
      [[.0,br?white:bone],[.08,navy],[.18,br?0xd73831:0x194b75]];
    const ys=x=>[...layers.map(a=>deck(x)-a[0]),.52,.36,.21,-.34,-1.1,-2.1,-3.27];
    const paints=[...layers.map(a=>a[1]),old?ink:br?0xb42224:navy,old?wood:white,old?0xc58347:0xa62126,old?0x975335:0x962028,old?0x784032:0x66212a,tar];
    for(const s of sides){
      for(let i=0;i<32;i++){
        const a=i*.875-14,b=a+.875,A=ys(a),B=ys(b);
        for(let j=0;j<A.length-1;j++){
          quad(skin(a,A[j],s),skin(b,B[j],s),skin(b,B[j+1],s),skin(a,A[j+1],s),paints[j],1);
        }
        const f=(x,t)=>[x,deck(x)-.04,beam(x)*s*t];
        for(let j=0;j<6;j++)quad(f(a,j/6),f(b,j/6),f(b,(j+1)/6),f(a,(j+1)/6),old?[0xad683d,0xcd8b49,wood][j%3]:iron,1);
        for(const [h,d,r,k] of old?[[.03,.02,.105,tar],[.095,.04,.043,brass],[-.27,.055,.06,gold],[-1.12,.074,.092,ink],[-1.32,.04,.055,gold]]:[[.04,0,.065,white],[-.17,0,.052,ink]]){
          rod(skin(a,deck(a)+h,s,d),skin(b,deck(b)+h,s,d),r,k,5);
        }
      }
      rail(Array.from({length:37},(_,i)=>{const x=i*.75-13.5;return [x,deck(x)+.04,(beam(x)-.09)*s]}),old?.65:.5);
      for(let i=0;i<16;i++){
        const x=i*1.39-10.68;
        const pos=(u,h,d)=>skin(x+u,deck(x)+h,s,d);
        if(old){
          const face=(x,y,w,h,d,k,m)=>quad(pos(x,y,d),pos(x+w,y,d),pos(x+w,y+h,d),pos(x,y+h,d),k,m);
          if(i%3===1&&i<12){
            face(-.32,-.97,.64,.63,.105,tar);
            face(-.26,-.91,.52,.51,.125,ink);
            rod(pos(0,-.65,.06),pos(0,-.65,.56),.16,iron,9,.12);
            rod(pos(0,-.65,.54),pos(0,-.65,.59),.138,ink,9);
          }else if(i>=13){
            face(-.41,-1,.82,.72,.14,navy);
            face(-.34,-.94,.68,.59,.148,0xffcf76,4);
            for(const j of [-.34,0,.34])face(j-.03,-.96,.06,.59,.17,oak);
            face(-.37,-.66,.74,.055,.18,oak);
          }else face(-.05,-1,.1,.62,.08,wood);
        }else if(i<=10)ring(pos(0,-.66,.13),.19,.72,brass);
      }
      const anchor=(x,h)=>skin(x,deck(x)+h,s,old?.33:.4);
      const a=anchor(-11.78,-.36),b=anchor(-11.12,-1.83);
      rod(a,b,.101,ink,7);rod(anchor(-12.18,-.86),anchor(-11.15,-.32),.092,tar,6);
      for(const d of sides){
        const e=anchor(-11.12+.42*d,-1.69);
        rod(b,e,.09,ink,6);
        tri(e,anchor(-11.12+d*.22,-1.43),anchor(-11.12+d*.55,-1.15),navy);
      }
      line(a,[-12.31,deck(-12.31)+.19,s*(beam(-12.31)-.13)],.055,ink,.12);
      if(!old){
        for(const x of [-8,1,7,10])ring(skin(x,deck(x)+.18,s,.14),.29,.57,orange,true);
        for(let i=0;i<14;i++){
          const x=-11.35+i*1.75;
          const a=skin(x-.16,deck(x)-.29,s,.067),b=skin(x+.16,deck(x)-.29,s,.067);
          rod(a,b,.063,ink,6);
          if(i%2===1)rod(skin(x-.12,deck(x)-1.25,s,.04),skin(x+.12,deck(x)-1.25,s,.04),.052,navy,6);
        }
        for(let j=0;j<6;j++){
          const y=.51+j*.138;rod(skin(12.09,y,s,.073),skin(j%2?12.26:12.36,y,s,.073),.023,white,5);
        }
      }
    }
    for(const x of [-14,14]){
      const levels=ys(x);
      for(let j=0;j<levels.length-1;j++){
        const a=levels[j],b=levels[j+1];
        quad(skin(x,a,-1),skin(x,b,-1),skin(x,b,1),skin(x,a,1),paints[j],1);
      }
      rail(Array.from({length:8},(_,i)=>[x,deck(x),beam(x)*(2*i/7-1)]));
    }
    function sailor(x,z,coat,angle=1){
      const y=deck(x),p=(a,b,c)=>[x+a*angle,y+b,z+c];
      const top=old?1.54:1.01,sc=top/1.54;
      for(const d of sides){
        rod(p(d*.125,.02,.056*d),p(d*.085,.75*sc,0),.062*sc,old?bone:navy,6,.103*sc);
        rod(p(.03,1.17*sc,.17*d*sc),p(-.09,.93*sc,.24*d*sc),.08*sc,coat,5);
        rod(p(-.09,.93*sc,.24*d*sc),p(-.26,1*sc,.18*d*sc),.066*sc,coat,5);
      }
      rod(p(0,.65*sc,0),p(0,1.21*sc,0),.18*sc,coat,7,.21*sc);
      rod(p(-.035,1.18*sc,0),p(-.05,1.47*sc,0),.113*sc,0xb9794a,8,.14*sc);
      rod(p(-.05,1.426*sc,0),p(-.05,top,0),.19*sc,old?ink:gold,8,.139*sc);
      if(old)rod(p(0,.8,0),p(0,.885,0),.2,red);
    }
    function flag(x,y,z,w,h,mat){
      const q=(u,v)=>[x+w*u,y-v*h-.08*w*u,z+.15*w*u*sin(8*u+v)];
      sheet(24,8,q,red,mat);
    }
    function sailship(){
      // Beauprés, delfineira, bujarrona e giba.
      const bow=[-22.2,7.64,0];
      rod([-10.8,2.95,0],bow,.31,wood,10,.101);
      for(let j=0;j<10;j++){
        const p=lerp([-10.8,2.95,0],bow,.23+j*.08);
        rod(p,add(p,[-.14,.054,0]),.285-.016*j,j%2?tar:brass,7);
      }
      rod([-16.73,5.41,0],[-16.69,3.26,0],.094,oak,7);
      for(const d of sides){
        const q=[-17.1,5.32,1.77*d];
        rod([-16.94,5.39,0],q,.09,oak);
        line([-13.4,3.02,1.24*d],q,.035);line(q,bow,.038);
        line([-13.7,2.,.46*d],[-16.69,3.26,0],.041);
        line([-16.69,3.26,0],bow,.035);
        for(let j=0;j<5;j++)line([-13.43,2.22+j*.18,1.22*d],[-15.4,4.64,.21*d],.037,j%2?wood:gold);
      }
      function jib(a,b,c,k){
        line(a,b,.036);line(c,b,.029,rope2,.1);
        sheet(16,19,(u,v)=>{
          const p=lerp(lerp(a,c,u),b,v),f=sin(PI*u)*(1-v);
          p[2]+=f*(1.34+.55*sin(3*v));
          p[1]+=.27*f;
          return p;
        },k,2);
      }
      const masts=[[-7.65,23.36,11.5,13.05],[1.23,26.29,13.37,14.8],[9.28,20.17,7.84,11.7]];
      const center=(i,y)=>[masts[i][0]+(y-3)*(i===0?.012:i===1?.037:.068),y,0];
      line(bow,center(0,22.73),.04);
      line([-17.94,5.91,0],center(0,17.42),.035);
      if(!gale)jib([-21.59,7.83,0],center(0,21.85),[-14.72,6.75,0],0xffebc4);
      jib([-17.72,6.14,0],center(0,gale?12.57:17.05),[-10.81,4.72,0],0xf1c98e);
      for(let i=0;i<3;i++){
        const [x,H,W,T]=masts[i],p=y=>center(i,y);
        const color=i===1?0xffeec6:i===0?0xffe5ae:0xffdea1;
        for(const [h1,h2,r,r2,c] of [[deck(x),T+.51,.302,.204,wood],[T,H-4.12,.205,.142,0xcd8244],[H-4.36,H,.14,.081,wood]]){
          rod(p(h1),p(h2),r,c,11,r2);
          for(let j=h1+.42;j<h2;j+=1.44){
            const R=mix(r,r2,(j-h1)/(h2-h1))+.029;
            rod(p(j),p(j+.137),R,tar,9);
          }
        }
        for(const [y,r] of [[T,1.006],[H-4.58,.49],[H-.13,.14]]){
          rod(p(y-.47),p(y-.13),r*.56,oak,12,r);
          rod(p(y-.13),p(y+.035),r,tar,12);
          rod(p(y+.035),p(y+.117),1.04*r,gold,12);
        }
        for(const d of sides){
          const foot=f=>{const xx=x-.8+f*(i===2?2.48:3.48);return [xx,deck(xx)+.03,d*(beam(xx)+.24)]};
          const top=f=>add(p(T-.26),[(f-.5)*.7,0,d*.36]);
          rod(foot(0),foot(1),.133,tar,7);
          for(let j=0;j<=5;j++){
            const f=j/5,q=foot(f),r=top(f);
            line(q,r,.031);
            line([q[0],q[1]-.86,q[2]-.29*d],q,.034);
            for(const w of [.013,.051])rod(lerp(q,r,w),lerp(q,r,w+.021),.126,oak,8);
          }
          for(let y=1;y<T-4.28;y+=.431){
            const f=y/(T-3.22);
            line(lerp(foot(0),top(0),f),lerp(foot(1),top(1),f),.017,rope2);
          }
          const dead=add(p(T),[0,0,1*d]),high=p(H-4.68);
          for(const s of sides)line(add(dead,[s*.46,0,0]),high,.028);
          for(let j=1;j<10;j++){
            const q=lerp(dead,high,.075*j);
            line(add(q,[-.46*(1-j*.075),0,0]),add(q,[.46*(1-j*.075),0,0]),.018);
          }
          line(foot(1),p(H-.69),.024);
        }
        if(i>0)for(const [a,b] of [[H-.32,masts[i-1][1]-1],[H-3.31,masts[i-1][3]+1],[T,6.23]])line(p(a),center(i-1,b),.028,rope,.41);
        const yards=[[T-.65,T-6.1,1],[H-5.54,T+.31,.78],[H-1.41,H-5.22,.572]];
        for(let j=0;j<3;j++){
          let [y,base,f]=yards[j];
          const furled=(gale&&j!==1)||(i===2&&j===0);
          if(gale&&j===1)y-=1.9;
          const span=W*f,dir=i===2?.45:.559;
          const end=(u,h=y,scale=1)=>{
            const w=(u-.5)*span*scale;
            return add(p(h),[w*dir-.334,0,w*Math.sqrt(1-dir*dir)]);
          };
          for(const d of sides){
            const tip=end((d+1)/2,y,1.077);
            rod(end(.5),tip,.152*f,tar,9,.072*f);
            rod(end((d+1)/2,y,1.025),tip,.103*f,gold,7,.078*f);
            line(tip,p(Math.min(H-.09,y+3.7)),.026);
            const x1=Math.min(13,x+6.85);
            line(tip,[x1,deck(x1)+.69,Math.min(beam(x1),3)*d],.023,rope,.19);
            if(furled)rod(add(end(.5),[0,-.16,0]),add(tip,[0,-.14,0]),.276*f,0xd3ad7f,8,.145*f);
          }
          if(furled){
            for(let u=.03;u<1;u+=.079)rod(add(end(u),[0,-.115,0]),add(end(u+.009),[0,-.115,0]),(.28-.16*Math.abs(u-.5))*f,rope2,6);
            continue;
          }
          // Painos curvos sob pressão, punhos esticados, esteira em arco entre as escotas.
          const reef=gale?.85:1;
          const cloth=(u,v)=>{
            const arc=sin(PI*u),round=sin(PI*v*.876);
            const h=mix(y,base,v)+arc*.73*v*v*f;
            const q=end(u,h,.98+(j===0?.08:.28)*v-.082*round);
            const billow=span*(.022+.132*arc)*round*reef;
            q[0]-=.06+billow;q[2]+=.72*billow;q[1]-=.12*arc*(1-v);
            return q;
          };
          sheet(26,16,cloth,color,2);
          for(const u of [0,1]){
            const q=cloth(u,1),xx=x+.4;
            line(q,j?end(u,base-.78,1.32):[xx,deck(xx),beam(xx)*(2*u-1)],.035);
          }
        }
      }
      const miz=(y)=>center(2,y),end=[16.71,6.04,0],peak=[15.78,13.25,0];
      rod(miz(5.3),end,.126,wood,8,.094);
      rod(miz(11.04),peak,.125,oak,8,.096);
      line(peak,miz(18.27),.03);line(end,miz(15.61),.027);
      for(const s of sides)line(end,[13.6,4,2.44*s],.034,rope2);
      if(!gale)sheet(19,14,(u,v)=>{
        const q=lerp(lerp(miz(10.96),peak,u),lerp(miz(5.51),end,u),v);
        q[2]+=sin(u*PI)*(.51+.94*sin(v*PI));q[0]+=.133*(1-u);
        return q;
      },0xf9cf96,2);
      // Pavilhão britânico anterior a 1801, içado na carangueja da mezena.
      line(peak,[13.75,4,0],.02);
      if(mode===2)flag(10.42,20.01,0,-3.57,1.75,3);
      else flag(15.77,13.21,0,3.75,1.94,3);
      // Roue, cabestan et colliers des mâts.
      box(10.67,3.8,0,.27,1.23,1.2,oak);
      for(let j=0;j<12;j++){
        const q=(i,r)=>[10.38,4.44+r*sin(i*PI/6),r*cos(i*PI/6)];
        rod(q(j,0),q(j,.79),.044,wood,5);rod(q(j,.63),q(j+1,.63),.063,gold,6);
      }
      for(const x of [-3.64,3.98,-11.02])for(const d of sides){
        const y=deck(x),z=1.9*d;
        pole(x,y,z,.96,.366,wood,.37);
        for(const b of [.11,.54,.84])pole(x,y+b,z,.072,.39,tar);
      }
      for(const [x,z,k,d] of [[-10.63,1.16,navy,1],[-4.74,2.72,bone,1],[3.89,2.89,red,-1],[5,2.79,navy,1],[10.48,1.33,navy,1],[11.64,-2,bone,1],[-4,-2.5,red,1]])sailor(x,z,k,d);
    }
    function expedition(){
      // Passadiço adiantado, vigias, turcos com balsa, pau de carga e guincho oceanográfico.
      const center=br?-5.23:-3.62,crane=br?0xe7a239:0xf9bb43;
      function room(x,y,w,d,h,n,bridge=false){
        box(x,y+h*.5,0,w,h,d,white);
        box(x,y+.12,0,w+.08,.2,d+.08,bridge?navy:0x93abaf);
        box(x,y+h,0,w+.64,.16,d+.64,iron);
        box(x,y+h+.087,0,w+.69,.12,d+.69,white);
        for(const s of sides){
          for(const axis of [0,1]){
            const face=(u,v,l)=>axis?[x+u,y+v,s*(d*.5+l)]:[x+s*(w*.5+l),y+v,u];
            const panel=(u,v,W,H,k,l=.024,m=0)=>quad(face(u,v,l),face(u+W,v,l),face(u+W,v+H,l),face(u,v+H,l),k,m);
            const N=axis?n:7,S=(axis?w:d)/N;
            for(let j=0;j<N;j++){
              const t=(j+.5-.5*N)*S,U=S*(bridge?.87:.57),H=h*(bridge?.53:.39);
              panel(t-U/2-.042,.388*h-.042,U+.084,H+.084,iron,.026);
              panel(t-U/2,.388*h,U,H,ink,.034);
              panel(t-U/2,.388*h+.46*H,U,.5*H,blue,.04,6);
              if(bridge)panel(t-U/2,.911*h,U,.056,navy,.046);
            }
          }
          rail(Array.from({length:n+1},(_,j)=>[x+w*(j/n-.5),y+h+.12,(d*.5+.27)*s]),.42,white);
          rail(Array.from({length:7},(_,j)=>[x+(w*.5+.27)*s,y+h+.12,d*(j/6-.5)]),.42,white);
        }
      }
      room(-1.14,2.26,14.35,4.46,1.48,16);
      room(center+1.5,3.89,9.85,4.29,1.47,12);
      room(center,5.47,5.13,5.46,1.77,7,true);
      for(const s of sides){
        for(let j=0;j<2;j++){
          const a=[center+5.4-j*3.1,3.87+j*1.54,2.28*s],b=add(a,[1.49,-1.48,.023*s]);
          for(const z of [-.23,.23])rod(add(a,[0,.13,z]),add(b,[0,.13,z]),.045,white,5);
          for(let k=0;k<9;k++){
            const q=lerp(a,b,k/9);box(...q,.2,.055,.53,iron);
          }
        }
        const x=br?.29:2.7,z=2.75*s;
        for(const d of sides){
          const a=[x+d*1.07,3.61,s*2.01],b=[x+d*1.07,5.75,z];
          rod(a,b,.077,white);rod(b,add(b,[0,-.57,0]),.038,ink);
        }
        rod([x-1.62,4.68,z],[x+1.61,4.68,z],.49,orange,12);
        for(const d of sides)rod([x+1.59*d,4.68,z],[x+1.96*d,4.68,z],.49,orange,12,.15);
        box(x,4.86,z+s*.465,2.26,.185,.054,navy);
        for(const d of sides)box(x+d*1.2,4.67,z+s*.492,.066,.71,.04,bone);
      }
      const f=br?1.96:3.28;
      box(f,5.45,0,1.86,3.4,2.14,br?0x16534e:navy);
      box(f,6.14,0,1.93,.39,2.2,br?0xffc228:white);
      box(f,6.81,0,1.94,.77,2.21,ink);
      for(const s of sides)pole(f,6.84,.62*s,.81,.295,iron);
      pole(center,7.21,0,5.59,.171,white,.066);
      for(const s of sides){
        const a=[center+.73,7.3,1.19*s],b=[center,10.74,0];
        rod(a,b,.094,white,8,.051);line(b,[center+3.21,5.51,2.22*s],.023);
        pole(center-.63,7.36,1.83*s,1,.105,white);
        const p=[center-.63,8.54,1.83*s];
        sheet(18,12,(u,v)=>add(p,[.5*cos(tau*u)*sin(PI*v),.53*cos(PI*v),.5*sin(tau*u)*sin(PI*v)]),white,0);
        for(let j=0;j<3;j++)pole(center-.64+j*.61,7.3,2.47*s,1.37+j*.42,.027,ink);
      }
      for(let j=0;j<3;j++){
        const y=9.17+j*1.09;
        box(center,y,0,.29,.113,3.8-j*.71,white);
        pole(center,y,1.73-j*.35,.33,.079,red);
        pole(center,y,-1.73+j*.35,.33,.079,white);
      }
      box(center,11.77,0,.217,.14,2.33,bone,7);
      pole(center,12.79,0,.27,.112,red);
      if(br)flag(center,10.78,0,2.45,1.59,5);
      pole(-12.92,3.31,0,2.82,.073,white,.038);
      line([-12.92,6.13,0],[center,11.38,0],.022,ink,.52);
      for(const s of sides){
        // Pórtico de popa articulado e travessas do guincho.
        const A=[11.42,2.32,2.47*s],B=[13.89,7.02,2.47*s],C=[13.34,2.32,2.47*s];
        rod(A,B,.174,crane);rod(C,B,.128,crane);
        rod(C,lerp(A,B,.64),.084,iron);
        pole(11.39,2.28,2.45*s,.67,.36,navy);
        for(let j=1;j<8;j++)rod(lerp(A,B,j/8),lerp(C,B,j/8),.052,crane,5);
        box(8.43,2.98,s*1.17,2.97,1.34,1.98,s>0?0xd96730:blue);
        for(let i=0;i<12;i++)box(7.19+.222*i,3.01,s*2.18,.082,1.24,.076,s>0?wood:navy);
      }
      box(13.89,7.02,0,.4,.34,5.27,crane);
      line([13.89,7.02,0],[10.77,3.11,0],.04);
      rod([10.76,3.07,-1],[10.76,3.07,1],.47,iron,14);
      for(let j=-5;j<6;j++)rod([10.76,3.07,.172*j],[10.76,3.07,.172*j+.096],.54,j%5?navy:crane,12);
      const a=[5.19,5.83,-1.42],b=br?[10.54,8.71,-1.36]:[9.69,10.41,-1.36];
      pole(a[0],2.25,a[2],2.44,.44,white);pole(a[0],4.69,a[2],1.32,.38,crane);
      for(const d of sides)rod(add(a,[.32*d,-.3*d,0]),add(b,[.15*d,-.13*d,0]),.118,crane);
      for(let j=0;j<11;j++){
        const d=j%2?1:-1;rod(add(lerp(a,b,j/11),[d*.32,-d*.24,0]),add(lerp(a,b,(j+1)/11),[-d*.32,d*.24,0]),.047,crane,5);
      }
      line(b,add(b,[0,-3.6,0]),.032,ink);rod(b,add(b,[-.44,-.31,0]),.178,ink);
      pole(b[0],b[1]-3.68,b[2],.29,.182,orange);
      line(b,[3.62,7.51,-.71],.029,ink);
      for(const x of [9.52,11.72,-10.33,-9.34])sailor(x,2.19,orange);
    }
    if(old)sailship();else expedition();
    // Blocos de gelo no entorno da ilha Rei George. A massa maior fica à distância.
    if(br){
      const ice=(x,z,r,h,seed)=>{
        const j0=v.length;
        const n=17,point=(i,l)=>{
          const a=tau*i/n,b=a+seed;
          const R=r*(.946+.131*cos(3*b)+.115*sin(5*b)+.044*cos(7*b)+.056*sin(8*b+l));
          const y=h*(.81+.15*cos(b)+.153*cos(b*3.)+.112*sin(7*b+l)+.093*sin(6*b));
          return [x+cos(a)*R*[1.04,.926,.787,.561][l],[-2,y*.52,y,y*1.16][l],z+sin(a)*R*.56*[1.21,.906,.847,.52][l]];
        };
        for(let i=0;i<n;i++){
          for(let j=0;j<3;j++)quad(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),[0x67b8cd,0xb2e2ed,0xe6f6fc][j],8);
          tri(point(i,3),point(i+1,3),[x,h*1.36,z],white,8);
        }
        for(let j=j0;j<v.length;j+=12){v[j+10]=x;v[j+11]=z}
      };
      ice(-32,-27,7,4.13,1);ice(-22,-21,2.36,.88,1.4);
      ice(48,-27,12,5.38,.1);ice(37,-20,3,1.45,1.84);
      ice(7,-48,9.7,2.42,.32);
      for(let i=0;i<19;i++)ice(-31+i*4.94,-11.5-6*sin(i*2.81),.84+.53*cos(i),.37+.17*cos(i),i);
      ice(35,11,1.78,.67,.3);ice(-13,8,1.57,.54,1.62);
    }
    if(!gale){
      // Asas de albatrozes distantes. Cada ave alterna batidas e planeios.
      for(let i=0;i<4;i++){
        const a=v.length;
        for(const s of sides){
          const p=(d,h,x)=>[s*d,h,x];
          quad(p(0,0,-.126),p(.573,.113,-.086),p(.533,.041,.136),p(0,-.062,.084),navy,9);
          tri(p(.573,.113,-.086),p(.533,.041,.136),p(1.224,.023,.218),ink,9);
        }
        rod([0,-.032,.322],[0,-.037,-.317],.068,navy,5,.041,9);
        for(let j=a;j<v.length;j+=12){
          v[j+10]=i;v[j+11]=v[j];
        }
      }
    }
    const vao=gl.createVertexArray();
    gl.bindVertexArray(vao);
    function upload(target,data){
      gl.bindBuffer(target,gl.createBuffer());gl.bufferData(target,data,gl.STATIC_DRAW);
    }
    upload(gl.ARRAY_BUFFER,new Float32Array(v));upload(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(ids));
    for(let i=0;i<4;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,48,i*12)}
    gl.bindVertexArray(null);
    return {vao,n:ids.length};
  }
  const common=`#version 300 es
  precision highp float;
  precision highp int;
  precision highp sampler2DShadow;
  uniform float T,P,flipX,gale,speed,scale;
  uniform int mode,pass;
  uniform vec2 lens,size;
  uniform vec3 eye,F,R,U,sun,light,haze,zenith,sea;
  uniform sampler2D noiseTex,mirror;
  uniform sampler2DShadow shadows;
  float sat(float f){return clamp(f,0.,1.);}
  float noise2(vec2 q){return textureLod(noiseTex,q/256.,0.).r;}
  float fb(vec2 q){
    mat2 r=mat2(1.67,1.31,-1.31,1.67);
    return .52*noise2(q)+.263*noise2(r*q)+.14*noise2(r*r*q)+.077*noise2(r*r*r*q);
  }
  vec4 proj(vec3 q){
    vec3 v=q-eye;float z=dot(v,F);
    return vec4(vec2(dot(v,R),dot(v,U))*lens,1.00016*z-.63,z);
  }
  vec3 lightUV(vec3 q){
    vec3 a=normalize(cross(vec3(0,1,0),sun));
    vec3 b=cross(sun,a),x=q-vec3(0,10.,0);
    return vec3(dot(a,x)/27.,dot(b,x)/23.,-dot(sun,x)/42.);
  }
  #ifdef FRAGMENT
  vec3 finish(vec3 x){
    vec2 uv=gl_FragCoord.xy/size;
    float vignette=dot(uv-.5,uv-.5);
    return x*(1.047-.282*vignette)+.014*(noise2(gl_FragCoord.xy+.5)-.5);
  }
  #endif
  // Ondas superpostas com comprimentos e velocidades distintos. A câmera acompanha o navio.
  vec3 swell(vec2 z){
    vec2 q=z+vec2(speed*T,0.);
    float wind=mode==0?-1.:1.;
    vec4 f=vec4(.148*wind*q.x+.062*q.y-.972*T+2.3,.306*wind*q.x-.193*q.y-1.46*T,
      .457*q.y+.217*q.x-1.92*T+1.3,.85*wind*q.x+.514*q.y-2.73*T);
    vec4 s=sin(f),c=cos(f);
    return vec3(-dot(c,vec4(.431,.184,.04,.044))*wind,dot(s,vec4(.947,.48,.242,.132)),
       -dot(c,vec4(.132,-.121,.158,.038)))*scale;
  }
  float seaY(vec2 q){return swell(q).y;}
  mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
  vec3 move(vec3 v,bool n){
    float a=seaY(vec2(-10.,0)),b=seaY(vec2(10.,0));
    float roll=scale*(.041*sin(1.45*T+.91)+.035*cos(1.07*T))+.074*gale;
    float slope=(b-a)*.04+.041*gale*sin(T*1.91);
    v.x*=flipX;
    v.yz=turn(roll)*v.yz;
    v.xy=turn(slope)*v.xy;
    if(!n)v.y+=.27*(a+b)+.41*seaY(vec2(0));
    return v;
  }
  `;
  const shipVS=`
    layout(location=0)in vec3 pos;
    layout(location=1)in vec3 normal;
    layout(location=2)in vec3 pigment;
    layout(location=3)in vec3 attr;
    out vec3 q,N,color,local;
    flat out int kind;
    out vec2 uv;
    void main(){
      vec3 v=pos,n=normal;
      kind=int(attr.x+.1);uv=attr.yz;
      float u=uv.x,w=uv.y;
      if(kind==2){
        float f=sin(19.*u+3.*w-3.45*T+pos.y*.4),d=sin(3.14159265*u)*w;
        v.x+=d*(.164+.17*gale)*sin(1.87*T+pos.y*.433+w*3.)+.039*d*f;
        v.y+=.064*d*f*w;
        n.z+=.08*f*d;
      }else if(kind==3||kind==5){
        float a=T*(5.4+4.2*gale)-10.*u+w;
        v.z+=u*(.44*sin(a)+.14*sin(1.71*a)+.14);
        v.y+=u*(.194*sin(T*3.31+w*4.-7.*u)+.08*sin(a)+.12*gale);
        n.x+=1.3*cos(a)*u;
      }else if(kind==7){
        v.xz=turn(2.*T)*(v.xz-vec2(mode==4?-5.23:-3.62,0))+vec2(mode==4?-5.23:-3.62,0);
        n.xz=turn(2.*T)*n.xz;
      }
      local=v;color=pigment;
      q=move(v,false);N=move(n,true);
      if(kind==8){
        q=v-vec3(speed*T,0,0);N=n;
        q.y+=seaY(uv-vec2(speed*T,0));
      }
      if(kind==9){
        float j=uv.x,arm=uv.y;
        float glide=.5+.5*sin(T*1.68+4.4*j);
        v.y+=arm*.25*sin(.86*T+j)+abs(arm)*(.07+.31*glide*sin(T*5.71+j*3.2));
        v.xz=turn(.3*sin(T*.57+j))*v.xz;
        vec3 anchor=mode==0?vec3(35.,17.5,-36.):mode==2?vec3(17.,16.4,-38.):vec3(13.,9.3,-24.);
        q=anchor+v+vec3(.83*T+3.41*j,1.34*sin(j*3.76)+.47*cos(T*1.06+j),-1.44*T-2.*j);
        N=n;
      }
      if(pass==2){q.y=-q.y;N.y=-N.y;}
      gl_Position=pass==1?vec4(lightUV(q),1):proj(q);
    }
  `;
  const shipFS=`
    in vec3 q,N,color,local;
    flat in int kind;in vec2 uv;
    out vec4 pixel;
    float thread(float u,float n){
      float gap=abs(fract(u*n+.5)-.5);
      return 1.-smoothstep(.018,.031+fwidth(u)*n*.67,gap);
    }
    void main(){
      if(pass==2&&q.y>0.)discard;
      vec3 A=normalize(N),V=normalize(eye-q);
      if(dot(A,V)<0.)A=-A;
      vec3 M=q;if(pass==2)M.y=-M.y;
      vec3 k=color;
      if(kind==3){
        if(uv.x<.5&&uv.y<.51){
          vec2 xy=abs(uv*2.-.5);k=vec3(.035,.123,.21);
          if(abs(xy.x-xy.y)<.082||xy.x<.102||xy.y<.145)k=vec3(1.,.94,.79);
          if(xy.x<.051||xy.y<.088)k=vec3(.82,.11,.075);
        }
      }else if(kind==5){
        vec2 b=abs(uv-.5);
        k=vec3(.021,.51,.236);
        if(b.x+.71*b.y<.34)k=vec3(1.,.79,.07);
        if(length(b*vec2(1.53,1.))<.162){
          k=vec3(.028,.154,.418);
          if(abs(uv.y-.476-.57*(uv.x-.5)-2.*b.x*b.x)<.013)k=vec3(.93,.97,.96);
        }
      }
      float nl=dot(sun,A);
      vec3 st=lightUV(M)*.5+.5;st.z-=.00039+.00062*(1.-abs(nl));
      float visibility=0.;
      for(int i=0;i<4;i++)visibility+=.25*texture(shadows,st+vec3((vec2(i%2,i/2)-.5)*.00073,0));
      float spec=pow(max(0.,dot(reflect(-sun,A),V)),22.);
      float rim=pow(max(0.,1.-dot(V,A)),3.)*sat(nl+.43);
      float ambient=.619+.173*A.y;
      vec3 sky=mode==0?vec3(.934,.91,1.04):vec3(.914,.992,1.119);
      vec3 rgb=k*(ambient*sky+light*visibility*(.154+.66*max(0.,nl)));
      rgb+=light*visibility*(.21*spec+.19*rim);
      if(kind==2){
        float hem=max(thread(uv.x,1.),thread(uv.y,1.));
        float line=thread(uv.x,10.);
        float rope=thread(uv.y+.37,3.)*smoothstep(.08,.9,uv.y);
        float folds=cos(62.83*uv.x+.89*sin(8.*uv.y+T+q.y))*.05;
        float weave=noise2(uv*vec2(108,42))*.061;
        float occlusion=.79+.21*smoothstep(0.,.24,uv.y);
        k*=occlusion*(.967+folds+weave-.183*hem-.132*line-.058*rope);
        vec3 silk=mix(sky*vec3(.525,.491,.465),light*vec3(.717,.828,.871),.63*visibility);
        rgb=k*(silk+.299*abs(nl)*light+.154*visibility)+light*.089*rim;
        rgb+=light*vec3(.086,.059,.043)*visibility*max(0.,-nl);
        rgb*=1.-.16*gale;
      }else if(kind==1){
        float fiber=fb(vec2(local.x*1.58,local.y*31.));
        float grain=thread(local.y-.0048*local.x*local.x,4.7);
        float panel=thread(local.x+.07*local.y,.719);
        float salt=fb(local.xy*vec2(9.,1.11)+local.z);
        rgb*=mode<3?.961+.19*(fiber-.5)-.138*grain:1.02+.166*(fiber-.5)+.091*(salt-.5)-.062*panel;
        if(mode>=3)rgb+=sky*(.082*pow(abs(A.y),.56)+.112*max(0.,-A.x)*salt);
        rgb*=.747+.253*smoothstep(-.39,1.66,q.y);
      }else if(kind==4)rgb=vec3(1.,.68,.246);
      else if(kind==6)rgb+=vec3(.181,.231,.29)*(.27+.73*smoothstep(.02,.28,abs(reflect(-V,A).y)));
      else if(kind==8){
        float fissure=fb(local.xz*vec2(4.3,1.6)+local.y*.57);
        float ridge=fb(vec2(1.72*local.x-local.y*.41+fissure*.59,.64*local.y-local.z*.43));
        float ice=smoothstep(.36,.66,ridge);
        rgb=mix(k*(.565+nl*.295+fissure*.27+.296*ice),vec3(.94,.984,1),.78*smoothstep(.35,.94,A.y));
        rgb=mix(vec3(.095,.558,.656),rgb,smoothstep(-.34,.76,q.y+.15*fissure));
        rgb=mix(rgb,haze,.31*smoothstep(34.,73.,distance(q,eye)));
      }else if(kind==9)rgb=mix(vec3(.055,.094,.134),haze,.39);
      rgb=mix(rgb,haze,.024+gale*.039);
      pixel=vec4(pass==2?rgb:finish(rgb),1);
    }
  `;
  const screen=`out vec2 uv;
    void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0.,1.);}`;
  const skyFS=`
    in vec2 uv;
    out vec4 pixel;
    float ridge(float a){
      return fb(vec2(a*11.,1.87))+ .33*fb(vec2(a*49.,2.53));
    }
    void main(){
      vec2 st=(uv*2.-1.)/lens;
      vec3 d=normalize(F+st.x*R+st.y*U);
      float h=max(.0,d.y),r=distance(d,sun);
      vec2 w=d.xz/(h+.098)*1.58+vec2(.055*T*(1.+gale),7.28+float(mode));
      float cirrus=fb(w*vec2(.78,1.67)+1.84*fb(w*.98));
      float cloud=fb(w*1.7+1.62*cirrus+.047*T);
      float density=smoothstep(.413-.17*gale,.73-.105*gale,.57*cirrus+.43*cloud);
      float aureole=exp(-r*6.);
      vec3 sky=mix(haze,zenith,smoothstep(-.04,.6,h));
      vec3 mist=mix(haze,vec3(1.,.94,.84)*light,smoothstep(.32,.69,cloud));
      mist=mix(mist,zenith,.66*smoothstep(.5,.74,cirrus)*(1.-.75*aureole));
      if(mode==1)mist=mix(vec3(.37,.51,.602),vec3(.027,.061,.118),smoothstep(.28,.72,.66*cloud+.34*cirrus));
      sky=mix(sky,mist,density*smoothstep(-.021,.094,h));
      sky+=light*(aureole*.43+.076*exp(-2.77*r))*(1.-gale*.56);
      if(mode!=1)sky=mix(sky,vec3(1.,1.,.862),.93*(1.-smoothstep(.024,.026,r))*(1.-.21*density));
      // Costas distantes do cabo. No Drake, horizonte de mar aberto.
      if((mode==0||mode==4)&&h<.257){
        float a=st.x+.09*P+float(mode);
        h=d.y;
        for(int i=0;i<3;i++){
          float s=float(i),x=a+1.79*s;
          float b=ridge(x*.56);
          float range=.17+.83*smoothstep(.04,.51,abs(st.x-.081));
          if(mode==0)range*=1.-smoothstep(-.16,.16,st.x);
          float top=(.018+(b-.497)*.212)*range*(1.-.22*s);
          if(mode==4)top=top*1.23+.033;
          else top-=.04*smoothstep(-.25,.16,st.x);
          if(h<top){
            vec2 f=vec2(x*38.+h*26.,h*19.);
            float veins=fb(f+3.2*fb(f*.41));
            float crag=fb(vec2(x*126.+h*85.,h*72.)+1.7*veins);
            float fold=fb(f*.72+1.16*veins+crag*.54);
            float slope=sat(.53+2.43*(fold-.5)+.68*(crag-.5));
            vec3 rock=mix(vec3(.044,.116,.185),vec3(.295,.385,.428),slope);
            float snow=smoothstep(.04,.063,h+crag*.048+.057*(veins-.5)+(mode==4?.007:-.044));
            rock=mix(rock,mix(vec3(.369,.548,.683),vec3(.97,.989,1.),slope),snow);
            vec3 mistColor=mode==0?mix(haze,vec3(.52,.432,.42),.5):haze;
            sky=mix(rock,mistColor,clamp(.53-.159*s+.369*exp(-26.*max(0.,h+.015)),.13,.893));
          }
        }
      }
      pixel=vec4(finish(sky),1.);
    }
  `;
  const waterVS=`
    out vec3 q,waterN;
    out float peak;
    void main(){
      int i=gl_VertexID/2,j=gl_InstanceID+gl_VertexID%2;
      float u=float(i)/318.-.5,v=float(j)/258.;
      float range=4.+65.*v*v+370.*pow(v,16.);
      vec2 plane=eye.xz+range*(normalize(F.xz)+u*R.xz*2.87/lens.x);
      vec3 w=swell(plane);
      vec3 dx=vec3(.14,0,0)+swell(plane+vec2(.14,0))-w;
      vec3 dz=vec3(0,0,.14)+swell(plane+vec2(0,.14))-w;
      q=vec3(plane.x,0,plane.y)+w;
      waterN=normalize(cross(dz,dx));peak=w.y/scale;
      gl_Position=proj(q);
    }
  `;
  const waterFS=`
    in vec3 q,waterN;
    in float peak;
    out vec4 pixel;
    void main(){
      vec3 V=normalize(eye-q);
      float range=length(eye-q),near=1.-smoothstep(46.,156.,range);
      vec2 world=q.xz+vec2(speed*T,0);
      vec2 wind=vec2(mode==0?1.:-1.,.4);
      vec2 a=world*vec2(.79,1.3)+T*.72*wind;
      float swellNoise=fb(a*.51);
      vec2 chop=a*1.91+1.66*swellNoise;
      float curl=fb(chop);
      float speckle=fb(chop*vec2(1.92,4.3)+T*.61+curl*3.);
      float spark=noise2(a*vec2(8.,32.)+swellNoise);
      float wave=(curl-.5)+(.29+.29*near)*(speckle-.5)+.178*near*(spark-.5);
      vec3 N=normalize(waterN+vec3((swellNoise-.5)*.288+wave*.39,.08,wave*.72)*(.61+.45*near));
      vec3 ray=reflect(-V,N);
      float sunPath=pow(sat(dot(ray,sun)),19.);
      float glitter=pow(sat(dot(ray,sun)),463.);
      float foamTop=smoothstep(1.01-.42*gale,1.67-.17*gale,peak+.92*wave+.81*(swellNoise-.5));
      float fresnel=pow(1.-abs(dot(V,N)),3.);
      vec3 col=sea*(.73+.39*peak+.59*wave+.34*swellNoise)+vec3(.0,.081,.087)*smoothstep(.14,1.41,peak);
      col=mix(col,mix(haze,zenith,smoothstep(.03,.63,ray.y)),.49*fresnel);
      vec2 uv=gl_FragCoord.xy/size;
      vec2 warp=vec2(.089,.194)*(N.xz+wave*.142);
      vec4 refl=texture(mirror,uv+warp);
      float shade=exp(-.129*abs(q.z))*exp(-.104*max(0.,abs(q.x)-13.));
      col*=1.-.63*shade;
      col=col*(1.-.66*refl.a)+.58*refl.rgb;
      col+=light*(.23*sunPath+glitter*1.83+.038*sat(wave*2.))*(1.-.8*refl.a)*(1.-.81*gale);
      // A espuma de proa se abre ao longo do costado e perde força a ré.
      float x=q.x*flipX+13.36,z=abs(q.z);
      float edge=min(3.93,sqrt(max(0.,x))*(mode<3?1.35:1.08))+.124*x;
      float track=abs(z-edge+.64*wave+.53*sin(x*.66-T*2.92));
      float bow=exp(-track*(.87+.49*abs(wave)))*smoothstep(-1.74,.92,x+wave)*(1.-smoothstep(15.,61.,x));
      float under=exp(-.71*max(0.,z-3.88))*smoothstep(-2.,4.,x)*(1.-smoothstep(18.,62.,x));
      float turbulent=fb(vec2(world.x*1.28,world.y*3.11)+vec2(2.57*wave,T*.62));
      float foam=foamTop*smoothstep(.17,.65,turbulent+.91*wave+.18);
      foam+=smoothstep(.324,.866,bow+.71*under+.98*wave+.31*(turbulent-.5))*sat(bow*1.73+under*1.13);
      vec3 white=mix(vec3(.524,.758,.797),vec3(.98,.989,.95),sat(.72+1.19*wave+.22*peak));
      white*=mix(vec3(1.),light,.38);
      col=mix(col,white,sat(foam));
      col=mix(col,haze,.74*smoothstep(81.,410.,range));
      pixel=vec4(finish(col),1.);
    }
  `;
  const sprayVS=`
    out float alpha;
    float hash(float i){return fract(sin(i*54.32+78.64)*1391.464);}
    void main(){
      float i=float(gl_VertexID),s=hash(i+.93)>.5?1.:-1.;
      float life=.55+hash(i)*.54,age=fract(T/life+hash(i+113.));
      float event=floor(T/life+hash(i+113.));
      float seed=i+event*.497,spin=hash(seed+1.92);
      float base=-13.7+pow(spin,2.)*13.;
      float lift=1.-smoothstep(-13.,-.5,base);
      float burst=pow(.5+.5*sin((T-age*life)*2.36+1.),3.);
      float rise=(.36+.84*hash(seed+7.32))*(.44+lift+gale*(.7+4.21*burst));
      float z=s*(.52+sqrt(max(0.,base+13.6))*1.26);
      float x=base*flipX;
      vec3 v=vec3(x,seaY(vec2(x,z)),z);
      v.x+=age*flipX*(hash(seed+4.)*3.76-1.18+gale*4.3);
      v.z+=age*s*(.82+2.62*hash(seed+5.))/1.25;
      v.y+=4.*age*(1.-age)*rise-.36;
      gl_Position=proj(v);
      alpha=.83*(1.-age)*(.61+.39*lift);
      gl_PointSize=(2.1+7.*pow(hash(i+3.8),3.)+gale*2.5)*size.y/1080.*(1.-.56*age);
    }
  `;
  const sprayFS=`
    in float alpha;out vec4 pixel;
    void main(){
      float d=length(gl_PointCoord-.5);
      pixel=vec4(mix(vec3(.845,.972,1.),light,.22),alpha*(1.-smoothstep(.0,.5,d)));
    }
  `;
  const rainFS=`
    in vec2 uv;out vec4 pixel;
    void main(){
      vec2 a=vec2(uv.x+.65*uv.y,uv.y);
      float streak=noise2(a*vec2(716.,24.)+vec2(.02,26.*T));
      float fog=fb(uv*vec2(7.,3.1)-T*vec2(.62,.073));
      pixel=vec4(.689,.793,.86,.14*smoothstep(.836,.972,streak)+.122*fog);
    }
  `;
  function program(vs,fs){
    const id=gl.createProgram(),u={};
    for(const [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
      const base=type===gl.FRAGMENT_SHADER?common.replace('#ifdef FRAGMENT','#if 1'):common;
      const sh=gl.createShader(type);gl.shaderSource(sh,base+src);gl.compileShader(sh);
      if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
      gl.attachShader(id,sh);gl.deleteShader(sh);
    }
    gl.linkProgram(id);
    if(!gl.getProgramParameter(id,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(id));
    for(let i=0;i<gl.getProgramParameter(id,gl.ACTIVE_UNIFORMS);i++){
      const k=gl.getActiveUniform(id,i).name;u[k]=gl.getUniformLocation(id,k);
    }
    return {id,u};
  }
  const ship=program(shipVS,shipFS),depth=program(shipVS,'void main(){}'),waves=program(waterVS,waterFS),
    sky=program(screen,skyFS),spray=program(sprayVS,sprayFS),rain=program(screen,rainFS);
  const W=canvas.width,H=canvas.height,S=W>2000?3072:2048,M=Math.floor(W/2),N=Math.floor(H/2);
  const target=gl.TEXTURE_2D,fb=gl.FRAMEBUFFER;
  function texture(i,w,h,storage,format,type,data=null){
    gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(target,gl.createTexture());
    gl.texImage2D(target,0,storage,w,h,0,format,type,data);
    for(const p of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(target,p,gl.LINEAR);
    if(i!==0)for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(target,p,gl.CLAMP_TO_EDGE);
    return gl.getParameter(gl.TEXTURE_BINDING_2D);
  }
  let seed=93711;
  texture(0,256,256,gl.R8,gl.RED,gl.UNSIGNED_BYTE,Uint8Array.from({length:65536},()=>((seed=Math.imul(seed,1664525)+1013904223)>>>24)));
  function buffer(shadow){
    const f=gl.createFramebuffer();gl.bindFramebuffer(fb,f);
    if(shadow){
      const z=texture(1,S,S,gl.DEPTH_COMPONENT24,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT);
      gl.texParameteri(target,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);
      gl.framebufferTexture2D(fb,gl.DEPTH_ATTACHMENT,target,z,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
    }else{
      const c=texture(2,M,N,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE);
      gl.framebufferTexture2D(fb,gl.COLOR_ATTACHMENT0,target,c,0);
      const z=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,z);
      gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,M,N);
      gl.framebufferRenderbuffer(fb,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,z);
    }
    if(gl.checkFramebufferStatus(fb)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Falha no mapa de luz do navio');
    gl.bindFramebuffer(fb,null);return f;
  }
  const shadow=buffer(true),mirror=buffer(false),fleet=[];
  const shots={
    bounty:[0,0xffcc7e,0xfcd19b,0x305371,0x085064],
    tormenta:[1,0xb2c4d9,0x829ba8,0x0d2237,0x092e40],
    leste:[2,0xffe1ad,0xffe2b1,0x0c5e99,0x056374],
    pesquisa:[3,0xdbeafa,0xc3dae4,0x204471,0x06475f],
    brasil:[4,0xffefd8,0xd1e2e8,0x2b719d,0x086176]
  };
  return function draw(t,p,mode='bounty'){
    const [m,light,haze,zenith,sea]=shots[mode];
    const hull=fleet[m]||(fleet[m]=vessel(m));
    const modern=m>=3,gale=m===1,flipX=m<2?1:-1;
    const speed=[-3.36,1.42,4.41,4.16,3.52][m],scale=[.56,1.94,.68,.86,.44][m];
    const dist=modern?44-3*p:gale?64-3*p:62-5*p;
    const angle=flipX*(modern?-.57+.49*p:gale?-.29+.186*p:-.48+.29*p);
    const aimX=m===0?-6.11+8.38*p:gale?4.65-10.33*p:5.31-8.44*p;
    const Y=modern?5.61:gale?10.43:11.91;
    const aim=[aimX,Y+.124*sin(.89*t),0];
    const eye=[aimX+dist*sin(angle),modern?8.6+2.62*p:gale?5.34+.66*sin(1.54*t):7.81+4.21*p,dist*cos(angle)];
    const F=unit(sub(aim,eye)),R=unit(cross(F,[0,1,0])),U=cross(R,F);
    const sun=unit(add([F[0],[.203,.37,.18,.282,.416][m],F[2]],R,[.367,-.247,-.423,.354,.38][m]));
    const lens=modern?1.742:1.57;
    function use({id,u},pass=0){
      gl.useProgram(id);
      const params={T:t,P:p,gale:+gale,speed,scale,flipX};
      for(const k in params)if(u[k])gl.uniform1f(u[k],params[k]);
      for(const [k,a] of Object.entries({mode:m,pass,noiseTex:0,shadows:1,mirror:2}))if(u[k])gl.uniform1i(u[k],a);
      for(const [k,v] of Object.entries({eye,F,R,U,sun,light:rgb(light),haze:rgb(haze),zenith:rgb(zenith),sea:rgb(sea)}))
        if(u[k])gl.uniform3fv(u[k],v);
      if(u.lens)gl.uniform2f(u.lens,lens,lens*W/H);
      if(u.size)gl.uniform2f(u.size,W,H);
    }
    function stage(f,w,h){
      gl.bindFramebuffer(fb,f);gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    }
    function model(shader,pass){
      use(shader,pass);gl.bindVertexArray(hull.vao);gl.drawElements(gl.TRIANGLES,hull.n,gl.UNSIGNED_INT,0);gl.bindVertexArray(null);
    }
    gl.enable(gl.DEPTH_TEST);
    stage(shadow,S,S);model(depth,1);
    stage(mirror,M,N);model(ship,2);
    stage(null,W,H);gl.disable(gl.DEPTH_TEST);
    use(sky);gl.drawArrays(gl.TRIANGLES,0,3);
    gl.enable(gl.DEPTH_TEST);model(ship,0);
    use(waves);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,638,258);
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
    use(spray);gl.drawArrays(gl.POINTS,0,gale?14109:4118);
    gl.disable(gl.DEPTH_TEST);
    if(gale){use(rain);gl.drawArrays(gl.TRIANGLES,0,3)}
    gl.depthMask(true);gl.disable(gl.BLEND);
  };
};

