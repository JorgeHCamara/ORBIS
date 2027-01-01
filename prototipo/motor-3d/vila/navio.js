// ORBIS • Vila do Amapá. Interpretação ilustrada de uma canhoneira a vapor.
// Comprimento no convés 1 281, boca 232. Superfície da água y=0, proa em -x.
// Fumaça em [43.3,405,0]. Fixação da bandeira de [575.26,355,0] a [558.76,260,0].
window.navioORBIS = function (g) {
  'use strict';
  const {sin,cos,PI,hypot} = Math, tau = 2*PI;
  const tri = (...p) => g.tri(...p), quad = (...p) => g.quad(...p);
  const box = (...p) => g.box(...p), rod = (...p) => g.rod(...p);
  const ink='#081929', black='#061321', navy='#102637', iron='#263d49';
  const brass='#deb069', light='#ffe4a1', ivory='#fff0ce', putty='#d8ba8c';
  const teak='#a85d2d', oak='#7d4226', tar='#382c2c', cord='#203037';
  const red='#d74635', aqua='#4e7883', pane='#122e3f';
  const both=[-1,1], clamp=v=>Math.max(0,Math.min(1,v));
  const mix=(a,b,t)=>a+(b-a)*t, lerp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
  const plus=(a,b,s=1)=>a.map((v,i)=>v+s*b[i]);
  const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
  const unit=a=>a.map(v=>v/hypot(...a));

  // Para tubos finos e cabos, as extremidades estão embutidas nos suportes.
  function tube(a,b,r,k,n=4,e=r) {
    const axis=unit(plus(b,a,-1));
    const u=unit(cross(axis,Math.abs(axis[1])<.95?[0,1,0]:[1,0,0])),v=cross(axis,u);
    let p=plus(a,u,r), q=plus(b,u,e);
    for(let j=1;j<=n;j++) {
      const t=j*tau/n, d=plus(u.map(x=>cos(t)*x),v,sin(t));
      const P=plus(a,d,r), Q=plus(b,d,e);
      quad(p,q,Q,P,k); p=P; q=Q;
    }
  }
  function cable(a,b,r=.95,sag=0,k=cord) {
    let p=a;
    const steps=sag?8:1;
    for(let i=1;i<=steps;i++) {
      const t=i/steps, q=lerp(a,b,t);
      q[1]-=4*sag*t*(1-t);
      tube(p,q,r,k,3); p=q;
    }
  }
  function rail(points,h=29) {
    let last;
    for(const [x,y,z] of points) {
      const p=[x,y,z], a=[x,y+h*.51,z], b=[x,y+h,z];
      tube(p,b,1.55,navy,4,1.28);
      if(last) {
        tube(last[0],a,1.12,iron);
        tube(last[1],b,1.85,navy);
        tube(plus(last[1],[0,1.22,0]),plus(b,[0,1.22,0]),1.06,light,3);
      }
      last=[a,b];
    }
  }
  function row(a,b,n) {
    return Array.from({length:n+1},(_,i)=>lerp(a,b,i/n));
  }
  function ladder(a,b,w,k=putty,n=7) {
    const xAxis=Math.abs(a[2]-b[2])>Math.abs(a[0]-b[0]);
    const off=xAxis?[w/2,0,0]:[0,0,w/2];
    for(const s of both) tube(plus(a,off,s),plus(b,off,s),2.35,k,5);
    for(let i=1;i<n;i++) {
      const p=lerp(a,b,i/n);
      tube(plus(p,off,-1),plus(p,off),1.7,brass,5);
    }
  }

  // Balizas de meia-boca na amurada. O tosamento levanta a proa e a popa.
  const offsets=[
    [-666,1.3],[-641,9],[-613,19],[-578,32],[-540,46],[-501,59],
    [-459,72],[-416,83],[-367,93],[-316,101],[-258,107.5],[-197,112],
    [-134,114.7],[-62,116],[12,116],[91,115.5],[158,114.2],[229,111.5],
    [290,107.2],[343,102.3],[391,96.5],[435,90],[476,83],[510,75],
    [540,66],[565,56],[584,46],[599,35],[608,25],[613,16],[615,5]
  ];
  const stations=offsets.map(p=>p[0]);
  function beam(x) {
    for(let i=1;i<offsets.length;i++) {
      const [a,r]=offsets[i-1],[b,R]=offsets[i];
      if(x<=b) return mix(r,R,clamp((x-a)/(b-a)));
    }
    return 5;
  }
  function sheer(x) {return 136-.018*x+.000068*x*x;}
  function skin(x,y,s,extra=0) {
    const bow=clamp((-x-331)/335), stern=clamp((x-264)/351);
    const low=clamp((24-y)/99);
    const shift=clamp(1-y/sheer(x));
    const rake=bow*bow*(32*shift+47*shift**3+77*low**2)
              -stern*stern*(24*shift+76*shift**4+59*low**2);
    const width=beam(x)*(1-(.033+.135*bow+.045*stern)*shift-.56*low**2);
    return [x+rake,y,s*(width+extra)];
  }
  const rails=Array.from({length:43},(_,i)=>mix(-658,597,i/42));
  rails.push(608,614);
  const layers=x=>[sheer(x),sheer(x)-8,sheer(x)-20,sheer(x)-23,
    101+(sheer(x)-136)*.42,65,42,25,22,0,-30,-56,-73];
  const paint=[navy,iron,brass,'#223e50','#193447','#142f43','#102638',
    '#fb7146','#a01e34','#861b30','#6a1c2a','#461a22'];
  function hull() {
    for(const s of both) {
      for(let i=1;i<stations.length;i++) {
        const a=stations[i-1],b=stations[i], A=layers(a),B=layers(b);
        const P=(j,d=0)=>skin(a,A[j],s,d),Q=(j,d=0)=>skin(b,B[j],s,d);
        for(let j=0;j<paint.length;j++) {
          const k=(j===4&&i%5===2)?'#183144':paint[j];
          quad(P(j),Q(j),Q(j+1),P(j+1),k);
        }
        // Platibanda, filete de latão, verdugo escuro e face interna.
        const top=(x,h,d)=>[x,sheer(x)+h,s*(beam(x)+d)];
        const rim=[[-10,0],[-8,3],[-5,4],[2,4],[5,3],[5,-1],[1,-1]];
        const colors=[black,ink,'#d3a466',ivory,'#ffda88',oak];
        for(let j=0;j<colors.length;j++) {
          quad(top(a,...rim[j]),top(b,...rim[j]),top(b,...rim[j+1]),top(a,...rim[j+1]),colors[j]);
        }
        // Convés abaulado, tábuas convergentes nas extremidades.
        const plank=(x,t)=>[x,sheer(x)+3.5*(1-t*t),s*beam(x)*t];
        for(let j=0;j<6;j++) {
          quad(plank(a,j/6),plank(b,j/6),plank(b,(j+1)/6),plank(a,(j+1)/6),
            ['#ac7040','#ba804b','#b47848','#bf824c','#b57744','#976038'][j]);
        }
        quad(P(12),Q(12),[Q(12)[0],-82,0],[P(12)[0],-82,0],'#461b20');
      }
      // Rebites e juntas das chapas, discretos para não cintilar à distância.
      for(let x=-555;x<524;x+=67) {
        for(const y of [31,46,61,76,91,106]) {
          const [a,b,z]=skin(x,y,s,1.25);
          tri([a-1.5,b,z],[a+1.5,b,z],[a,b+2.3,z+s*.15],'#47616a');
        }
        const p=(x,y)=>skin(x,y,s,1.05);
        quad(p(x-4,27),p(x-2.5,27),p(x-2.5,107),p(x-4,107),'#223e50');
      }
      rail(rails.map(x=>[x,sheer(x)+4,s*(beam(x)-3)]));
      for(let k=-7;k<=10;k++) {
        const x=k*49, y=82+.000075*x*x;
        bullseye((u,v,h)=>skin(x+u,y+v,s,h),10.7,12);
      }
    }
    for(const x of [-666,615]) {
      const ys=layers(x);
      const p=(j,s)=>skin(x,ys[j],s);
      for(let j=0;j<ys.length-1;j++)
        quad(p(j,-1),p(j,1),p(j+1,1),p(j+1,-1),paint[j]);
      tri(p(12,1),p(12,-1),[p(12,1)[0],-82,0],tar);
      const X=x===615?614:-658;
      rail([[X,sheer(X)+4,3-beam(X)],[X,sheer(X)+4,beam(X)-3]]);
    }
    // Roda de proa e espelho de popa.
    for(const x of [-666,615]) {
      const q=(y,r)=>{const p=skin(x,y,1);p[2]=r;return p;};
      const heights=layers(x);
      for(let i=1;i<heights.length;i++) {
        const a=heights[i-1],b=heights[i];
        tube(q(a,0),q(b,0),x<0?3:6,a>25?ink:'#881c29',6);
      }
    }
  }

  function bullseye(point,r,n) {
    const at=(j,R,d)=>point(cos(tau*j/n)*R,sin(tau*j/n)*R,d);
    for(let j=0;j<n;j++) {
      quad(at(j,r,1.9),at(j+1,r,1.9),at(j+1,.81*r,3),at(j,.81*r,3),black);
      quad(at(j,.81*r,3),at(j+1,.81*r,3),at(j+1,.56*r,3.5),at(j,.56*r,3.5),
        j<n/2?light:'#ae7940');
      tri(at(j,.56*r,3.5),at(j+1,.56*r,3.5),point(0,0,3.2),black);
    }
    tri(point(-r*.4,r*.06,4),point(-r*.14,r*.43,4),point(r*.26,r*.37,4),'#6e9ca4');
  }
  function anchor(s) {
    const pt=(a,b,h=8)=>{
      const x=-530+a*.91+b*.41,y=103+b*.91-a*.41;
      return skin(x,y,s,h);
    };
    bullseye((x,y,d)=>pt(x,y+27,d+3),10,12);
    rod(pt(0,23),pt(0,-38),3.9,black,7);
    tube(pt(1,21,11.4),pt(1,-36,11.4),1.25,'#947f5d');
    rod(pt(-28,10),pt(28,10),4.65,'#071522',7);
    for(const d of both) {
      const a=pt(0,-38),b=pt(18*d,-33),c=pt(34*d,-18);
      tube(a,b,4.7,black,7);tube(b,c,4.2,black,7);
      const t=pt(d*42,1,9),p=pt(d*42,-23,9),q=pt(d*20,-13,9),m=pt(d*33,-13,13);
      tri(t,p,m,iron);tri(t,m,q,black);tri(q,m,p,ink);
    }
    let prev=pt(0,27,9);
    for(let i=1;i<=14;i++) {
      const q=skin(-519+5.42*i,127+2.12*i,s,8.6);
      tube(prev,q,i%2?2.9:2.15,i%2?'#8d734d':brass,4);
      prev=q;
    }
  }
  function buoy(x,s) {
    const at=(j,r,h)=>[x+cos(j*PI/8)*r,sheer(x)+5+sin(j*PI/8)*r,s*(beam(x)+h)];
    for(let j=0;j<16;j++) {
      const k=j%4===0?ivory:red;
      for(const [r,d,R,D,C] of [[16,5,15,9,k],[15,9,10,10,k],[10,10,8,5,k]]) {
        quad(at(j,r,d),at(j+1,r,d),at(j+1,R,D),at(j,R,D),C);
      }
    }
  }

  // Arestas bicolores nos vidros para preservar a leitura dos caixilhos no contraluz.
  function windows(origin,along,out,n,span,h,wheelhouse=false) {
    const pt=(u,v,d)=>plus(plus(plus(origin,along,u),[0,v,0]),out,d);
    const field=(x,y,w,h,d,k)=>quad(pt(x,y,d),pt(x+w,y,d),pt(x+w,y+h,d),pt(x,y+h,d),k);
    const spacing=span/n, width=spacing*(wheelhouse?.76:.56);
    for(let j=0;j<n;j++) {
      const x=(j+.5)*spacing-width*.5;
      if(wheelhouse) field(x-4,-10,width+7,h+16,1,j%2?'#844121':'#ad5e2e');
      field(x-2,-2,width+4,h+5,2,wheelhouse?light:'#927046');
      field(x,0,width,h,3,pane);
      field(x+1,h*.58,width-2,h*.39,3.36,aqua);
      tri(pt(x+1,h*.95,3.55),pt(x+width-3,h*.95,3.55),pt(x+1,h*.63,3.55),'#98b5b2');
      field(x,h*.51,width,2.2,4,navy);
      field(x-3,-4,width+6,3,4.4,wheelhouse?oak:ivory);
    }
  }
  function deckhouse() {
    // Castelo central, com passadiços nas duas amuradas.
    box(12,168,0,622,70,139,'#e6c898');
    box(12,144,0,628,12,143,'#978061');
    box(12,198,0,628,8,147,'#977254');
    for(const s of both) {
      windows([-282,155,69.5*s],[1,0,0],[0,0,s],17,590,29);
      for(const x of [-294,-213,-39,101,240,317])
        box(x,171,71*s,4,49,5,ivory);
      windows([12+s*311,156,-61],[0,0,1],[s,0,0],4,122,28);
    }
    box(12,205.5,0,650,12,171,navy);
    box(12,210.3,0,646,3.7,173,light);
    box(12,213,0,640,3,166,'#bd8956');
    for(const s of both) {
      rail(row([-309,214,s*82],[332,214,s*82],22));
      for(let x=-290;x<=322;x+=55)
        tube([x,177,68*s],[x,200,84*s],2.3,putty,4);
      rail(row([12+s*320,214,-77],[12+s*320,214,77],5));
    }

    // Casa do leme em madeira e teto duplo sobre quatro pés.
    box(-170,250,0,161,69,115,oak);
    box(-170,219,0,169,10,121,navy);
    for(const s of both) {
      windows([-247,230,57.5*s],[1,0,0],[0,0,s],6,154,45,true);
      windows([-170+s*80.5,230,-55],[0,0,1],[s,0,0],4,110,45,true);
      for(const d of both) {
        box(-170+d*79,251,s*56,6,57,6,putty);
        rod([-170+d*74,281,54*s],[-170+d*74,298,54*s],3,brass,6);
      }
    }
    box(-170,283,0,182,10,135,navy);
    box(-170,287,0,178,4,136,ivory);
    box(-170,297,0,203,7,149,ink);
    box(-170,301,0,199,3,145,light);
    box(-170,303,0,192,2,138,'#995b33');
    rod([-190,303,0],[-190,322,0],2.55,brass,7);
    signal(-190,320,0,7,ivory);
    for(const s of both) signal(-253,290,s*67,4.35,s>0?'#e75334':'#348867');

    // Escadas de acesso e escotilha de ré.
    for(const s of both) {
      ladder([-367,153,s*48],[-311,213,s*48],26,brass);
      ladder([385,143,s*50],[336,213,s*50],23,putty);
    }
    box(424,157,0,144,36,67,oak);
    for(const s of both) {
      windows([358,149,s*33.5],[1,0,0],[0,0,s],5,132,17);
      for(let j=0;j<4;j++)box(370+j*36,180,s*16,29,2,23,'#b28956');
    }
    box(424,175.5,0,158,7,79,ivory);
  }
  function signal(x,y,z,r,k) {
    const p=h=>[x,y+h*r,z];
    rod(p(-.35),p(.25),r*1.24,ink,8);
    rod(p(.24),p(2.08),r,k,8);
    rod(p(2.05),p(2.5),r*1.27,navy,8,r*.99);
    for(const s of both)tube([x-r,y,z+s*r*.18],[x-r,y+2.1*r,z+s*r*.18],.65,brass);
  }
  function bollard(x,z) {
    const y=sheer(x)+2;
    box(x,y+3,z,20,7,18,iron);
    rod([x,y,z],[x,y+23,z],5.3,ink,7);
    rod([x,y+23,z],[x,y+27,z],8.5,iron,7);
  }
  function foredeck() {
    for(const s of both) {
      for(const [x,z] of [[-545,29],[-393,58],[-355,78],[402,72],[469,64],[533,44]])
        bollard(x,s*z);
    }
    // Peça de convés em repouso, com escudo e volante de ajuste.
    rod([-482,157,0],[-482,164,0],31,ink,12);
    rod([-482,164,0],[-482,183,0],25,iron,10,17);
    box(-479,187,0,54,22,36,'#354c52');
    rod([-471,191,0],[-552,191,0],9,navy,10,6);
    rod([-549,191,0],[-556,191,0],8.5,iron,10);
    rod([-556,191,0],[-557,191,0],5,black,10);
    for(const s of both) {
      rod([-480,190,18*s],[-480,190,21*s],5.5,brass,8);
      tube([-452,196,17*s],[-505,196,17*s],1.3,'#899891');
    }
    // Molinete e tambores do ferro.
    box(-584,173,0,40,6,45,oak);
    rod([-584,176,0],[-584,192,0],13,iron,10,9);
    rod([-584,192,0],[-584,197,0],14,brass,10);
  }

  function funnel() {
    const center=y=>27+.063*(y-147);
    const at=(j,y,r)=>[center(y)+r*cos(j*tau/20),y,r*sin(j*tau/20)];
    const ironwork=(a,b,r,R,k)=>{
      for(let j=0;j<20;j++)
        quad(at(j,a,r),at(j+1,a,r),at(j+1,b,R),at(j,b,R),k);
    };
    const band=(a,r,h,t,k)=>{
      ironwork(a,a,r,r+t,k);
      ironwork(a,a+h,r+t,r+t,k);
      ironwork(a+h,a+h,r+t,r,putty);
    };
    ironwork(213,222,52,46,iron);
    ironwork(222,329,41,41,'#ec9e39');
    ironwork(329,343,41,41,'#e1482d');
    ironwork(343,405,41.5,41.5,'#172937');
    for(const [y,r,h] of [[218,45,6],[233,41,5],[299,41,5],[342,41.5,6],[390,41.5,6]])
      band(y,r,h,3.6,navy);
    ironwork(401,405,42,46,black);
    ironwork(405,405,46,36,iron);
    ironwork(405,374,36,36,black);
    for(let j=0;j<20;j++)tri(at(j,374,36),at(j+1,374,36),[center(374),374,0],black);
    // Escada da chaminé e duas linhas de estais por bordo.
    const rung=(x,y)=>[center(y)+x,y,Math.sqrt(44*44-x*x)];
    for(const x of [-31,-16])tube(rung(x,217),rung(x,386),1.3,navy,5);
    for(let j=0;j<14;j++)tube(rung(-31,224+j*12),rung(-16,224+j*12),1.1,oak,4);
    for(const s of both) {
      cable([center(347)-19,347,s*36],[-81,216,s*73],1.1);
      cable([center(347)+19,347,s*36],[177,216,s*74],1.1);
    }
  }

  // Boca de vento recurvada, com abertura vermelha rebaixada.
  function vent(x,z,d,top=281) {
    const axis=[x,top-22,z];
    rod([x,214,z],axis,9,putty,12);
    rod([x,214,z],[x,221,z],13,navy,10,11);
    function p(j,a,r,offset=0) {
      const k=cos(j*tau/12)*r;
      return [x+d*(24+(k-24)*cos(a)+offset),axis[1]+(24-k)*sin(a),z+r*sin(j*tau/12)];
    }
    for(let j=0;j<12;j++) {
      for(let n=0;n<5;n++) {
        const a=n*PI/10,b=a+PI/10,r=9+.42*n*n,R=9+.42*(n+1)**2;
        quad(p(j,a,r),p(j+1,a,r),p(j+1,b,R),p(j,b,R),ivory);
      }
      const t=PI/2;
      quad(p(j,t,19.5),p(j+1,t,19.5),p(j+1,t,16),p(j,t,16),brass);
      quad(p(j,t,16),p(j+1,t,16),p(j+1,t,14,-5),p(j,t,14,-5),'#a6352a');
      tri(p(j,t,14,-5),p(j+1,t,14,-5),p(j,t,0,-11),'#5b2627');
    }
  }

  function tender(s) {
    // Escaler aberto, suspenso em turcos. A quilha fica acima do convés superior.
    const frame=[[-101,1,253,242],[-87,11,250,234],[-66,18,248,226],
      [-31,21,246,224],[18,21,246,224],[62,19,248,226],[86,13,250,233],[101,1,253,242]];
    const point=([x,w,y,b],t,f)=>[214+x,mix(b,y,t),s*(101+w*f)];
    for(let i=1;i<frame.length;i++) {
      const a=frame[i-1],b=frame[i];
      const surface=(d,t,f,T,F,k)=>quad(point(a,t,d*f),point(b,t,d*f),point(b,T,d*F),point(a,T,d*F),k);
      for(const d of both) {
        surface(d,0,0,.37,.67,'#875133');
        surface(d,.37,.67,.87,.98,'#e2b374');
        surface(d,.87,.98,1,1,ivory);
        surface(d,1,1,1,.81,oak);
        surface(d,1,.81,.35,.42,'#8c5638');
        surface(d,.35,.42,.31,0,tar);
        tube(point(a,1,d),point(b,1,d),1.9,tar);
      }
    }
    for(const x of [-59,-24,11,46])
      box(214+x,242,101*s,9,2.75,x===-59?32:36,brass);
    for(const d of both) {
      const x=214+60*d;
      const pts=[[x,214,65*s],[x,260,65*s],[x,275,72*s],
        [x+7*d,282,84*s],[x+13*d,282,102*s]];
      for(let i=1;i<pts.length;i++)tube(pts[i-1],pts[i],3.1,putty,6);
      const p=pts[4],b=[x+13*d,271,s*101];
      tube(p,b,1.6,oak);
      rod([b[0],b[1],b[2]-3],[b[0],b[1],b[2]+3],4,tar,6);
      for(const n of both) {
        const wrap=[x+13*d,250,s*101+n*17];
        cable(b,wrap,1.43,0,oak);
        tube(wrap,[x,226,s*101+n*7],2.2,tar);
      }
    }
  }
  function mast(x,y,s,side) {
    const p=h=>[x,y-h*s,0];
    // Mastro e mastaréu com reforços e gávea.
    rod([x,211,0],p(94),7.6*s,teak,10,4.6*s);
    rod(p(100),p(-8),4.8*s,teak,9,2.45*s);
    for(const h of [25,43,57,75,97,115,154,218])
      rod(p(h+2),p(h-2),(h>110?7.3:5.7)*s,ink,7);
    rod(p(-7),p(-12),4.9*s,brass,8,4.3*s);
    rod(p(112),p(102),19*s,ink,12,25*s);
    rod(p(102),p(99),26*s,brass,12);
    rod(p(99),p(98),21*s,tar,10);
    const yard=d=>[x+d*74*s,y-75*s,d*87*s];
    for(const d of both) {
      const end=yard(d);
      tube(p(75),end,3.8*s,oak,7,2.32*s);
      tube(plus(p(75),[0,3*s,0]),plus(end,[0,2*s,0]),1.06,brass);
      cable(p(14),end,1.03);
      const outer=x+side*212*s;
      cable(end,[outer,sheer(outer)+4,d*(beam(outer)-9)],1.03);
      // Enxárcias e enfrechates desembocam junto à amurada.
      const foot=a=>[a,sheer(a)+4,d*(beam(a)-3)];
      const a=foot(x+side*80*s),b=foot(x+side*124*s);
      const start=plus(p(53),[0,0,d*4.5]);
      for(let j=0;j<=2;j++)cable(start,lerp(a,b,j*.5),1.09);
      for(let j=3;j<22;j++) {
        const t=j/22;
        cable(lerp(start,a,t),lerp(start,b,t),.81,0,'#293538');
      }
      // Os estais internos terminam no convés alto, por fora da casa do leme e dos turcos.
      cable(p(99),side<0?[-274,215,80*d]:[221,215,74*d],1.02);
    }
  }
  function rigging() {
    mast(-295,537,1,-1);
    mast(325,447,.84,1);
    cable([-295,500,0],[325,420,0],1.27,14);
    cable([-295,475,0],[325,398,0],1.04,19);
    cable([-636,180,0],[-295,492,0],1.5);
    cable([-636,180,0],[-295,438,0],1.2);
    cable([325,406,0],[584,154,0],1.37);
    // Pau de carga, moitão e cabo de retorno.
    rod([322,240,0],[466,318,0],5.5,teak,8,3.7);
    tube([325,243,0],[466,321,0],1.32,brass);
    cable([325,408,0],[466,318,0],1.1);
    cable([466,318,0],[429,178,0],1.08);
    cable([466,318,0],[466,220,0],1.25);
    rod([466,220,-3],[466,220,3],5,ink,7);
    // Pau da bandeira. Tecido e fumaça pertencem ao renderizador.
    rod([536,129,0],[577,365,0],4.95,oak,9,3.27);
    rod([576.4,362,0],[577.8,370,0],6,brass,9,4.7);
    cable([580,356,0],[544,150,0],1.06,0,putty);
    for(const [x,y] of [[575.26,355],[558.76,260]])
      rod([x-.5,y-2.5,0],[x+.5,y+2.5,0],5.8,light,8);
  }

  hull();
  foredeck();
  deckhouse();
  funnel();
  vent(-60,0,-1);
  vent(127,0,1);
  for(const s of both) {
    anchor(s);
    for(const x of [-273,-115,343]) buoy(x,s);
    tender(s);
  }
  rigging();
};
