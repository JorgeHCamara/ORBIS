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
    const young=id===20, first=idx.length;
    const tawny=color(young?0xc48c56:0xad7956), back=color(young?0x936449:0x80604f);
    const sand=color(0xedc892), white=color(0xffedcb), tip=color(0x4b332f);
    const soot=color(0x30232a), eye=color(0x130f18);
    const fur=(a,b,r)=>lerp(a,b,Math.max(0,Math.min(1,r)));
    const spot=(x,y)=>Math.exp(-x*x-y*y);

    // Continuidade da cauda com a garupa. A faixa clara passa por baixo.
    loft([[-1.568,.017,-.23,.001,.001],[-1.52,.022,-.22,.023,.027],
      [-1.34,.033,-.19,.035,.043],[-1.10,.048,-.144,.046,.059],
      [-.86,.074,-.105,.062,.076],[-.642,.149,-.063,.086,.086],
      [-.471,.308,-.032,.118,.118],[-.347,.454,-.011,.146,.146],
      [-.227,.588,0,.18,.174],[-.09,.67,0,.146,.166],[.013,.68,0,.024,.041]],
      (p,c,s,t)=>fur(fur(fur(tawny,back,smooth(-.6,.69,c)),sand,
       .54*(1-smooth(-.89,-.46,c))),tip,.91*(1-smooth(.02,.225,t))),id,22,4);

    // Peito cor de palha e dorso mais escuro. Contorno contínuo da nuca ao quadril.
    loft([[-.068,.351,0,.019,.027],[-.052,.428,0,.185,.166],
      [-.069,.568,0,.272,.216],[-.054,.734,0,.27,.201],
      [.032,.902,0,.215,.173],[.108,1.034,0,.173,.151],
      [.154,1.141,0,.144,.133],[.175,1.24,0,.112,.107],
      [.188,1.326,0,.094,.089],[.206,1.412,0,.097,.094],
      [.217,1.478,0,.073,.071],[.226,1.487,0,.009,.009]],
      (p,c,s,t)=>{
        const bib=smooth(.035,.535,-c+.265*spot((p[1]-1.18)/.25,0));
        const k=fur(tawny,back,smooth(-.13,.87,c));
        return fur(k,fur(sand,white,.29+.64*t),bib*.95);
      },id+1,36,5);

    for(const d of [-1,1]) {
      const z=.144*d,dx=d===1?-.032:.066;
      // Tíbia arqueada, tendão e volume do músculo até o joelho.
      loft([[-.109+dx,.046,z*1.12,.026,.027],[-.116+dx,.079,z*1.10,.046,.049],
        [-.056+dx,.174,z*1.07,.039,.042],[.029+dx,.282,z*1.03,.051,.049],
        [.103+dx,.357,z,.072,.063],[.166+dx,.424,z,.094,.078],
        [.192+dx,.473,z,.047,.051]],
        (p,c,s,t)=>fur(fur(tawny,sand,.33-.285*c),tip,(1-smooth(.02,.36,t))*.56),id+7,19);
      loft([[-.127,.814,z*.74,.009,.012],[-.119,.767,z*.86,.114,.089],
        [-.073+dx*.24,.682,z*.98,.181,.136],[.015+dx*.51,.563,z,.185,.147],
        [.117+dx*.79,.476,z,.134,.116],[.187+dx,.432,z,.083,.078],
        [.233+dx,.419,z,.027,.027],[.244+dx,.411,z,.002,.004]],
        (p,c,s,t)=>fur(fur(back,tawny,.72+.27*c),sand,
          .37*smooth(.24,.91,c)+.18*spot((t-.59)/.21,s*.85)),id+8,26,4);
      loft([[-.15+dx,.063,z*1.1,.002,.001],[-.114+dx,.062,z*1.1,.05,.053],
        [.013+dx,.047,z*1.15,.042,.043],[.161+dx,.043,z*1.2,.037,.042],
        [.287+dx,.035,z*1.21,.033,.049],[.35+dx,.027,z*1.22,.008,.019]],
        (p,c,s,t)=>fur(fur(tawny,sand,.21+.16*c),tip,smooth(.37,.84,t)),id+9,18);
      for(const r of [-1,0,1]) {
        const x=.33+dx-(r===0?0:.041),zz=z*1.22+.032*r;
        oval([x,.024,zz],[.052,.021,.018],tip,id+9,-.09,8,5);
        oval([x+.045,.014,zz],[.022,.009,.011],soot,id+9,-.24,8,4);
      }

      // Ombros arredondados, cotovelos erguidos e dedos com pontas recurvas.
      const dz=.109*d, x=d===1?0:.051,off=d===1?0:-.026;
      loft([[.135,1.163,dz*.67,.018,.027],[.143,1.111,dz*.87,.076,.049],
        [.154+x*.18,1.047,dz*1.15,.066,.058],[.156+x*.43,.986,dz*1.33,.047,.046],
        [.151+x*.69,.939,dz*1.38,.038,.041],[.181+x*.84,.91+off*.24,dz*1.37,.043,.04],
        [.242+x,.893+off*.45,dz*1.32,.043,.036],[.302+x,.859+off*.72,dz*1.25,.031,.029],
        [.344+x,.818+off,dz*1.12,.023,.027],[.358+x,.787+off,dz,.028,.029],
        [.354+x,.75+off,dz*.94,.022,.023],[.342+x,.738+off,dz*.92,.011,.018]],
        (p,c,s,t)=>fur(fur(fur(tawny,sand,.206+.27*c),back,
          .33*smooth(.977,1.134,p[1])),soot,smooth(.59,.83,t)),id+2,21,4);
      for(let j=-2;j<=2;j++){
        const h=.751+off+.003*j*j, zz=dz*.92+j*.011;
        loft([[.357+x+j*.005,h+.015,zz,.009,.008],
          [.355+x+j*.004,h-.017,zz,.009,.006],
          [.343+x+j*.004,h-.035,zz,.005,.004],
          [.333+x+j*.004,h-.036,zz,.001,.001]],
          (p,c,s,t)=>fur(soot,tip,.61*t),id+2,7,2);
      }
    }

    // Perfil da face. O focinho dos jovens é ligeiramente mais curto.
    const snout=young?-.022:0;
    loft([[.083,1.467,0,.002,.002],[.115,1.481,0,.084,.081],
      [.168,1.49,0,.117,.105],[.224,1.49,0,.123,.112],
      [.268,1.48,0,.117,.104],[.309,1.468,0,.092,.09],
      [.347+snout*.38,1.454,0,.069,.067],[.385+snout*.78,1.436,0,.057,.058],
      [.424+snout,1.426,0,.046,.05],[.455+snout,1.431,0,.025,.041]],
      (p,c,s,t)=>{
        const x=p[0],y=p[1],jaw=1-smooth(-.76,-.39,c);
        let k=fur(fur(tawny,back,smooth(.15,1,c)),tip,.59*smooth(.53,.99,t));
        k=fur(k,color(0x613c2a),.9*spot((x-.276)/.073,(y-1.512)/.038));
        k=fur(k,sand,.92*spot((x-.279)/.064,(y-1.553+.13*(x-.279))/.021));
        k=fur(k,white,.70*spot((x-.246)/.085,(y-1.465-.17*(x-.255))/.022));
        return fur(k,white,.88*jaw);
      },id+3,40,6);
    const nx=.439+snout;
    oval([nx,1.439,0],[.031,.034,.055],v=>fur(soot,color(0x695052),
      .71*smooth(.17,.92,v[1])),id+3,-.24,21,13);
    oval([nx-.035,1.392,0],[.043,.018,.046],white,id+3,-.06,15,9);
    for(const d of [-1,1]){
      // Fina aba externa e concha de orelha côncava, em vez de um tubo fechado.
      const z=.057*d, side=d===1?-.067:.112,bone=id+(d===1?4:5);
      const shell=[],layers=22,segments=26;
      for(let i=0;i<=layers;i++){
        let t=i/layers,a=.178-.088*t+side*t*t-.018*sin(t*PI),b=1.539+t*(young?.318:.301),
          depth=z*(1+1.57*t),radius=.05*Math.pow(Math.max(0,sin(t*PI)),.71)+.013*(1-t)+.0006;
        let row=[];
        for(let j=0;j<segments;j++){
          const angle=tau*j/segments,u=cos(angle),v=sin(angle);
          const concave=smooth(.25,.93,v)*smooth(0,.33,t)*(1-smooth(.78,1,t));
          const fold=.533*v-.695*concave;
          const point=[a+radius*(.82*u+.57*fold),b+radius*(.39*u+.11*fold),depth+d*radius*(.82*fold-.57*u)];
          let k=fur(tawny,sand,.25+.66*smooth(-.44,.41,v));
          const canal=fur(color(0x753933),color(0xe18b65),.16+.84*t);
          k=fur(k,canal,smooth(.33,.63,v)*smooth(.055,.33,t)*(1-smooth(.74,.93,t)));
          k=fur(k,tip,smooth(.8,1,t));
          row.push({point,k});
        }
        shell.push(row);
      }
      grid(shell.map((row,i)=>row.map(({point,k},j)=>{
        const tangent=sub(row[(j+1)%segments].point,row[(j+segments-1)%segments].point);
        const axis=sub(shell[Math.min(layers,i+1)][j].point,shell[Math.max(0,i-1)][j].point);
        return vertex(point,unit(cross(tangent,axis)),k,bone);
      })));
      // Avelã sob o reflexo azul do céu, mais uma faísca na córnea.
      const scale=young?1.105:1;
      const begin=vert.length;
      oval([.274,1.513,d*.092],[.041*scale,.029*scale,.014],color(0x542c22),id+6,.11,18,10);
      oval([.277,1.515,d*.098],[.033*scale,.023*scale,.012],eye,id+6,.14,19,10);
      oval([.283,1.514,d*.105],[.022*scale,.020*scale,.009],v=>fur(color(0xa35930),tip,.63+.58*v[1]),id+6,.1,19,11);
      oval([.285,1.517,d*.109],[.017*scale,.016*scale,.006],color(0x110f17),id+6,.09,16,9);
      oval([.292,1.523,d*.115],[.0061,.0058,.0027],white,id+6,0,8,6);
      oval([.277,1.509,d*.114],[.0027,.0027,.0019],color(0xf4bf7d),id+6,0,7,5);
      // O olho acompanha a curvatura da testa em três quartos.
      for(let i=begin;i<vert.length;i+=10){
        const x=vert[i]-.278,z=vert[i+2]*d-.096;
        vert[i]=.278+.94*x+.341*z;
        vert[i+2]=d*(.096+.94*z-.341*x);
        const nx=vert[i+3],nz=vert[i+5]*d;
        vert[i+3]=.94*nx+.341*nz;vert[i+5]=d*(.94*nz-.341*nx);
      }
      oval([nx+.013,1.445,d*.043],[.014,.008,.008],eye,id+3,.35,11,7);
      loft([[nx-.074,1.411,d*.055,.0005,.001],[nx-.051,1.405,d*.055,.0028,.003],
            [nx-.022,1.402,d*.046,.0026,.004],[nx+.007,1.409,d*.029,.001,.003]],
           tip,id+3,8,3);
    }

    // Fibras afiladas acompanham a direção da pelagem inclusive na silhueta.
    // Usam seu próprio gerador para não deslocar a vegetação da praia.
    let lcg=101+id,last=idx.length;
    const choice=()=>((lcg=(Math.imul(lcg,1664525)+1013904223)>>>0)/4294967296);
    for(let j=first;j<last;j+=3){
      let h=idx[j]*10,part=vert[h+9],bone=part-id;
      if(bone===6||bone===9)continue;
      const A=vert.slice(h,h+3),B=vert.slice(idx[j+1]*10,idx[j+1]*10+3),
        C=vert.slice(idx[j+2]*10,idx[j+2]*10+3),u=sub(B,A),v=sub(C,A);
      const area=hypot(...cross(u,v)),size=bone===3?.008:bone===4||bone===5?.009:bone===2||bone===7?.016:.029;
      let count=Math.floor(area*(bone>=3&&bone<=5?2140:418)+choice());
      const normal=vert.slice(h+3,h+6);
      if(bone===4)normal.forEach((a,i)=>normal[i]=-a);
      let axis=bone===0?[-1,-.39,0]:bone===8?[.52,-1,0]:bone===3?[-1,-.44,0]:
          bone===4||bone===5?[-.32,1,0]:[-.26,-1,0];
      let width=unit(cross(normal,axis)),flow=unit(cross(width,normal));
      for(let k=0;k<count;k++){
        let x=choice(),y=choice();if(x+y>1){x=1-x;y=1-y}
        const root=add(add(add(A,u,x),v,y),normal,-.001),L=size*(.58+.76*choice()),
          dst=add(add(add(root,flow,L),normal,L*(.175+.22*choice())),width,L*(choice()-.5)*.31);
        const col=mul(vert.slice(h+6,h+9),.84+choice()*.26),w=L*.096;
        idx.push(vertex(add(root,width,w),normal,col,part),vertex(add(root,width,-w),normal,col,part),
          vertex(dst,normal,mul(col,1.09),part));
      }
    }
  }
  kangaroo(10);
  kangaroo(20);

  // Sequência independente da quantidade de vértices dos animais.
  seed=315782;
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
  cap(-1,-5.7,-20,15,3.78,15);
  cap(1,13.4,-33,24,3.64,17);
  // As cristas de granito têm cotas diferentes, mais claras com a distância.
  for(const [x,z,w,h] of [[6,-85,14.9,2.49],[-25,-94,10,1.76],[30,-126,19,1.86]]){
    for(let i=0;i<37;i++){
      const s=i/36,alt=h*sin(PI*s)*(.42+.55*sin(s*4.81+.45)**2+.29*rand());
      stone(x+w*s,z-3.4*rand(),w*(.028+.12*rand()),.06+alt,1.3,0,true);
    }
  }
  for(const args of [[-3.18,-3.1,.72,.42,.53],[-3.88,-3.69,.85,.69,.78],
                     [-2.94,-3.46,.35,.29,.36],[-2.51,-2.97,.21,.12,.26],
                     [5.94,-5.87,.67,.42,.51],[5.35,-5.9,.24,.15,.27],[6.55,-5.76,.32,.21,.28]])
    stone(...args,0,true);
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
  // Arbustos baixos no granito, folhas recurvas e espigas à beira da duna.
  for(const [side,X,Z,w,h,depth] of [[-1,-5.7,-20,15,3.78,15],[1,13.4,-33,24,3.64,17]]){
    for(let i=0;i<132;i++){
      const s=.17+.64*rand(),x=X+side*s*w,z=Z+depth*s;
      const y=h*(.08+.66*smooth(0,.66,s)+.34*sin(s*PI)**2+.11*sin(s*13));
      const r=(.09+.36*rand())*(.61+s);
      const pos=[x,y*(.81+.17*rand()),z+rand()*.35*y];
      const c=lerp(color(0x233f38),color(0x848441),rand());
      for(let j=0;j<5;j++){
        const a=j*2.4,v=add(pos,[cos(a),.8*rand(),sin(a)],r*.76);
        oval(v,[r*.83,r*.61,r*.77],c,1,.3*sin(a),7,4,.53);
      }
    }
  }
  function grass(x,z,r,count){
    for(let i=0;i<count;i++){
      const a=i*2.39996,b=[x+cos(a)*r*rand()*.3,0,z+sin(a)*r*rand()*.21];
      const bend=.19+.95*rand(),h=r*(.94+.39*rand()-.57*bend);
      const width=.016+.04*rand(),d=[cos(a),0,sin(a)],side=[-sin(a),0,cos(a)];
      const k=lerp(color(0x427168),color(0xd3ab51),rand());
      const blade=[0,.33,.64,.88,1].map(s=>{
        const v=add(b,d,r*bend*s*(s+.09)*.75);
        v[1]=h*s*(1.+bend*(1.-s));
        return [add(v,side,r*width*(1.001-s*s)),add(v,d,.019*r),add(v,side,-r*width*(1.001-s*s))];
      });
      for(let j=1;j<blade.length;j++){
        const [l,m,n]=blade[j-1],[L,M,N]=blade[j],c=mul(k,.61+.12*j);
        triangle(l,m,L,c,2);triangle(m,M,L,c,2);
        triangle(m,n,M,mul(c,.7),2);triangle(n,N,M,mul(c,.7),2);
      }
      if(i%7===0) {
        const p=blade[3][1],tip=add(p,[.16*cos(a),.32,.08*sin(a)],r);
        const base=add(p,[.006,0,0]),top=add(tip,[.004,0,0]);
        triangle(p,base,tip,color(0xb89957),2);
        triangle(base,top,tip,color(0xb89957),2);
        for(let j=0;j<11;j++){
          const center=add(tip,[.009*cos(j*2.4)+.003*cos(a)*j,.012*j,.009*sin(j*2.4)]);
          oval(center,[.013,.026,.014],lerp(color(0x975331),color(0xffce6c),rand()),2,-.3,5,3);
        }
      }
    }
  }
  for(const args of [[-2.1,1,.6],[-1.66,1.61,.52],[-2.36,.23,.46],[2.26,1.53,.51],
                     [2.02,1.87,.54],[1.91,2.07,.34],[-1.42,2.02,.31],[-2.27,-.55,.42]])
    grass(...args,58);
  for(const [x,z,r] of [[-2.51,-.13,.36],[-2.91,-.78,.43],[2.34,1.56,.29],[2.54,.93,.24]])bush(x,z,r);
  for(let i=0;i<90;i++){
    const side=i%2?1:-1,x=side*(2.09+rand()*.67)+.27,z=1.47-.91*rand();
    const r=.019+.105*rand();
    stone(x,z,r,.6*r,.9*r);
  }
  // Três aves distantes. Cada asa descreve um arco em torno do peito.
  for(let i=0;i<3;i++){
    const id=4+i,c=color(0x2d353c);
    for(const d of [-1,1]){
      const a=[0,0,.067],b=[0,0,-.096],e=[.22*d,.115,0],f=[.195*d,.095,.081],g=[.472*d,.024,.068];
      triangle(a,b,e,c,id);triangle(a,f,e,c,id);triangle(e,f,g,c,id);
    }
  }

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
    const vec3 light=vec3(1.05,1.,-1.70);
    vec3 shadowPos(vec3 w){
      vec2 xz=w.xz-w.y*light.xz;
      return vec3(xz.x*.191,xz.y*.227,.93-w.y*.83);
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
        if(kind==1&&abs(world.z)>5.)w*=.19;
        world.x+=w*(sin(3.*t+5.*world.z+1.9*world.x)+.31*sin(5.6*t+5.*world.x));
        world.z+=w*.55*sin(2.*t+3.*world.x+world.z);
      }
      if(kind>=4&&kind<=6){
        float i=float(kind-4);
        float flap=sin(t*(4.1+i*.42)+i*2.8)*.35;
        world.y+=abs(world.x)*flap;
        world+=vec3(2.5+i*1.03+.79*t,3.32-.25*i+.19*sin(.9*t+i*2.),-24.-i*1.94);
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
        if(bone==6){
          float blinkAt=young?.79:.325;
          float blink=1.-smoothstep(.001,.012,abs(p-blinkAt));
          world.y=mix(world.y,1.515,.96*blink);
        }
        if(bone>=4&&bone<=5){
          float at=young?.245:.175;
          float beat=p-.023*float(bone-4);
          float twitch=(exp(-1400.*pow(abs(beat-at),2.))+
                        exp(-1600.*pow(abs(beat-.652),2.)))*sin(104.*beat);
          float b=float(bone==4?1:-1);
          mat2 lift=turn(.42*twitch+b*.089*breath+b*.107+.16*watch-.12*look+(young?.36*liftOff:0.));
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
      // A câmera refletida usa a mesma projeção da passagem principal.
      vec3 v=(shadowPass==2?world*vec3(1.,-1.,1.):world)-eye;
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
      vec2 v=gl_FragCoord.xy/vec2(${canvas.width}.,${canvas.height}.)-.5;
      float grain=.019*(n(gl_FragCoord.xy)-.5);
      return rgb*(1.027-.235*dot(v,v))+grain;
    }
    // Luz de fim de tarde, com penumbra mais larga longe do obstáculo.
    float sandShadow(vec2 q){
      vec3 a=shadowPos(vec3(q.x,.003,q.y))*.5+.5;
      float bound=max(abs(a.x-.5),abs(a.y-.5));
      if(bound>.495)return 1.;
      vec2 r=q-calf.xz-stepOfCalf(flight()).xz;
      float sep=min(length(q-adult.xz),length(r)+stepOfCalf(flight()).y);
      vec2 penumbra=vec2(.0955,.1135)*(.008+.039*smoothstep(.16,1.54,sep));
      vec2 u=vec2(.982,.189);
      float vis=0.;
      for(int i=0;i<16;i++){
        vec2 d=u*penumbra*sqrt((float(i)+.5)/16.);
        vis+=texture(shadows,a+vec3(d,0.));
        u=mat2(-.73737,.67549,-.67549,-.73737)*u;
      }
      return mix(vis/16.,1.,smoothstep(.451,.495,bound));
    }
    const vec3 haze=vec3(1.,.804,.561);
    const vec3 sunDir=vec3(.338,.098,-.936);
    float aureole(vec3 d){return exp(-5.6*length(d-sunDir));}
  `;
  const material=surfaces+`
    in vec3 world,N,tint,local;
    flat in int kind;
    // Pelagem alinhada com cada osso, em coordenadas locais para não deslizar.
    float pelo(vec3 q,int bone){
      vec2 flow=vec2(.34,1.);
      if(bone==0)flow=normalize(vec2(1.,.09+.77*smoothstep(-1.,-.23,q.x)+1.6*smoothstep(-.59,-.29,q.x)));
      if(bone==3)flow=normalize(vec2(1.,.16+.28*sin(13.*q.y+4.*q.x)));
      if(bone==4||bone==5)flow=vec2(-.30,.96);
      if(bone==2||bone==8)flow=vec2(-.63,.78);
      if(bone==9)flow=vec2(.995,-.064);
      vec2 xy=vec2(q.x+.58*q.z,q.y-.32*q.z);
      vec2 uv=vec2(dot(xy,vec2(flow.y,-flow.x)),dot(xy,flow));
      float coarser=fb(uv*vec2(47.,24.))-.5;
      uv.x+=.0035*coarser+.0009*sin(uv.y*89.+q.z*14.);
      float strands=n(uv*vec2(306.,54.))-.5;
      float shortHair=n(uv*vec2(422.,128.))-.5;
      return .218*strands+.154*shortHair+.17*coarser;
    }
    vec3 pelagem(vec3 base,vec3 a,vec3 V,vec3 L,float lit,int bone){
      float ndl=dot(a,L),side=clamp(dot(a,V),.0,1.);
      vec3 q=local;
      float halo=pow(1.-side,2.15);
      if(bone==6){
        float spec=pow(max(.0,dot(a,normalize(L+V))),43.);
        vec3 sky=vec3(.156,.218,.29)*smoothstep(.24,.97,a.y);
        return base*(.8+.23*lit)+sky+vec3(.69,.75,.88)*spec+halo*.077;
      }
      float hair=pelo(q,bone);
      float muzzle=bone==3?smoothstep(.39,.429,q.x):.0;
      float tips=(bone==9?smoothstep(.16,.28,q.x):bone==2?1.-smoothstep(.756,.84,q.y):.0);
      float dark=max(muzzle,tips);
      float facing=smoothstep(-.86,.87,ndl);
      float ao=.80+.20*smoothstep(.014,.165,world.y);
      if(bone==1){
        float chin=1.-smoothstep(1.18,1.408,q.y);
        float hip=smoothstep(.42,.81,q.y-.31*q.x);
        float chest=smoothstep(.15,.27,q.x);
        ao*=mix(.76,1.,chin)*mix(.72,1.,max(hip,chest));
        float shoulder=length((vec3(q.xy,abs(q.z))-vec3(.158,1.046,.156))*vec3(1.,.62,1.));
        ao*=.81+.19*smoothstep(.046,.161,shoulder);
      }
      if(bone==2||bone==7||bone==8)
        ao*=mix(.77,1.,smoothstep(-.1,.075,q.z));
      if(bone==7)ao*=1.-.29*smoothstep(.21,.40,q.y);
      if(bone==0)ao*=.94+.06*smoothstep(.28,.54,-q.x);
      if(bone==3)ao*=.87+.13*smoothstep(1.396,1.47,q.y);
      float curl=pow(max(.0,dot(a,normalize(L+V*1.23))),6.);
      float sheen=pow(max(0.,dot(reflect(-V,a),L)),23.);
      vec3 sky=vec3(.46,.48,.55)*(.94+.18*a.y);
      vec3 fill=vec3(.275,.149,.058)*(.93-.67*a.y);
      vec3 sun=vec3(.73,.58,.36)*(facing*.46+.67*max(0.,ndl))*(.37+.63*lit);
      vec3 k=base*(sky+fill+sun)*ao*(1.+hair*(1.-.8*dark));
      if(bone==2)k*=.91+.09*(1.-smoothstep(.95,1.11,q.y));
      k+=vec3(1.,.74,.49)*curl*lit*(.041+.12*hair);
      k+=vec3(.28,.36,.42)*dark*sheen;
      float rim=halo*(.18+.73*smoothstep(-.51,.37,ndl))*(.48+.52*lit);
      k+=vec3(1.,.71,.37)*rim*(.87+hair)*(1.-.7*dark);
      if(bone==4||bone==5){
        float thin=smoothstep(1.58,1.72,q.y)*(1.-smoothstep(1.76,1.843,q.y));
        k+=vec3(.295,.084,.028)*thin*(.46+.54*lit);
      }
      return k;
    }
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
        pixel=vec4(finishColor(pelagem(k,a,V,L,lit,kind%10)),1.);
        return;
      }else if(kind==0||kind==3) {
        vec2 v=local.xy+local.z*vec2(.56,.33);
        float grain=fb(v*5.8);
        float seams=abs(sin(9.8*local.y+1.7*local.x+3.7*grain+2.9*fb(v*.81)));
        k*=.83+.30*grain+.17*(n(v*126.)-.5);
        k*=.74+.26*smoothstep(.0,.11,seams);
        k=mix(k,k*vec3(.63,.71,.82),1.-smoothstep(.05,.34,world.y));
        k+=vec3(.18,.113,.051)*smoothstep(.64,.81,grain)*max(0.,a.y);
      }
      vec3 ambient=vec3(.61,.63,.67)+.095*a.y+vec3(.16,.087,.028)*max(0.,-a.y);
      vec3 rgb=k*(ambient+vec3(.64,.55,.436)*direct*lit);
      rgb+=vec3(1.,.77,.49)*rim*(.035+.25*max(0.,dot(a,L)))*lit;
      if(kind<10){
        float soft=clamp(.17+.84*dot(a,L),0.,1.)*lit;
        float sky=.49+.42*a.y;
        rgb=k*(vec3(.31,.35,.388)+vec3(.30,.353,.476)*sky+soft*vec3(1.02,.732,.386));
        if(kind==1||kind==2){
          float back=max(0.,-dot(a,L));
          rgb+=k*vec3(.9,.64,.18)*back*lit*smoothstep(.03,.46,world.y);
          rgb*=.58+.42*smoothstep(.01,.37,world.y);
        }
        rgb+=vec3(.98,.66,.28)*rim*lit*(.045+.39*direct);
      }
      float distanceFog=1.-exp(-.014*max(0.,length(world-eye)-7.));
      float glow=aureole(-V);
      rgb=mix(rgb,mix(vec3(.483,.59,.61),haze,.35+glow),distanceFog);
      rgb+=vec3(.54,.286,.09)*glow*(.12+.87*distanceFog);
      if(kind==3&&.9*world.x-world.z>4.5)
        rgb=mix(vec3(.83,.88,.8),rgb,smoothstep(0.,.048+.035*sin(t*3.+world.x*5.),world.y));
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
    uniform sampler2D reflection;
    float gaussian(vec2 delta,vec2 radii){
      vec2 d=delta/radii;
      return exp(-dot(d,d));
    }
    float shade(vec2 q) {
      q=turn(-heading)*q;
      return .18*gaussian(q,vec2(.61,.29))
            +.52*(gaussian(q-vec2(.085,.17),vec2(.224,.056))
            +gaussian(q-vec2(.183,-.17),vec2(.223,.054)));
    }
    vec3 sand(vec2 q,float shore){
      float coast=fb(q*1.54);
      float wind=fb(q*vec2(4.,18.)+coast*2.);
      float grain=n(q*311.);
      float ripple=sin(46.*q.y+14.*q.x+7.*coast+2.*wind);
      vec3 k=mix(vec3(.824,.583,.38),vec3(1.07,.924,.676),.21+.59*coast+.24*wind);
      k+=.105*(grain-.5)+.033*ripple*smoothstep(.39,.73,coast);
      k+=.084*smoothstep(.48,.93,wind)*smoothstep(.69,.86,grain);
      // As marcas anteriores ao salto permanecem na areia.
      for(int i=0;i<6;i++) {
        vec2 d=q-vec2(-1.44-.57*float(i),.18+.15*float(i));
        d.y-=.18*d.x;
        float s=gaussian(d+vec2(.0,.127),vec2(.163,.047))+gaussian(d-vec2(.095,.146),vec2(.122,.041));
        k+=vec3(.123,.102,.069)*(smoothstep(.035,.10,s)-2.13*smoothstep(.09,.51,s));
      }
      k*=mix(vec3(.573,.495,.51),vec3(1.),smoothstep(.58,1.96,shore+.29*coast+.13*wind));
      vec3 leap=stepOfCalf(flight());
      vec2 a=q-adult.xz, j=(q-calf.xz-leap.xz)/.713;
      float track=smoothstep(.01,.15,flight())*shade((q-calf.xz)/.713);
      float contact=shade(a)+shade(j)*exp(-13.*leap.y)+.19*track;
      contact+=.34*gaussian(a+vec2(1.24,-.127),vec2(.328,.064))
              +.29*gaussian(j+vec2(1.24,-.127),vec2(.328,.064))*exp(-17.*leap.y);
      k*=1.-min(.83,contact);
      return k*mix(vec3(.392,.484,.625),vec3(1.),sandShadow(q));
    }
    // Nuvens douradas, véus finos sobre o disco solar e névoa no horizonte.
    vec3 sky(vec3 d){
      float h=d.y;
      vec3 k=mix(vec3(1.,.746,.494),vec3(.298,.575,.693),smoothstep(-.03,.201,h));
      vec2 q=d.xy*vec2(7.4,28.)-vec2(.071*t,.015*t);
      float wisps=fb(q*vec2(.68,1.62)+fb(q*1.65));
      float cloud=fb(q+vec2(.7,.88)*fb(q*2.86)+.64*wisps);
      float lightPatch=smoothstep(.38,.65,cloud);
      float halo=aureole(d);
      vec3 c=mix(vec3(.776,.582,.479),vec3(1.,.869,.652),smoothstep(.38,.64,wisps)+halo*.37);
      c=mix(c,vec3(.36,.48,.54),.77*smoothstep(.54,.79,cloud)*(1.-halo));
      k=mix(k,c,.92*lightPatch*smoothstep(.012,.085,h));
      k+=vec3(.192,.108,.066)*smoothstep(.53,.76,wisps);
      float r=distance(d,sunDir);
      k=mix(k,vec3(1.,.788,.423),.91*halo);
      k+=vec3(.324,.172,.084)*exp(-13.*r);
      float disc=1.-smoothstep(.034,.036,r+.0012*(wisps-.5));
      k=mix(k,vec3(1.,.976,.793),disc*(1.-.3*smoothstep(.56,.73,cloud)));
      return k;
    }
    vec3 water(vec2 q,float shore,float range,vec3 dir){
      float lateral=q.x+.59*q.y;
      float swell=fb(vec2(lateral*.74,shore*1.62-t*1.92));
      float d=-shore;
      float b=fb(q*.31+t*.032);
      float sea=smoothstep(.02,3.74,d+1.9*(b-.5));
      float deep=smoothstep(3.,17.,d+5.2*(b-.5));
      vec3 base=mix(vec3(.589,.795,.659),vec3(.025,.597,.584),sea);
      base=mix(base,vec3(.016,.308,.418),deep);
      base=mix(base,vec3(.053,.215,.319),smoothstep(19.,50.,range));
      base+=vec3(.121,.115,.073)*(b-.46)+.131*(swell-.47);
      float wave=.071*sin(t*1.91+q.x*1.63)+.089*sin(lateral*.85+t*.87);
      float phase=t*2.371+.28*lateral-.63*swell;
      float swash=.695*sin(phase-.31*sin(phase))+.33*(swell-.5)+.106+wave;
      float u=d+swash;
      vec2 f=vec2(lateral-.19*t,shore-t*.58-.25*swash);
      float net=fb(f*12.+3.*swell);
      float detail=fb(f*28.+t*.81);
      float edge=u+.23*(net-.5);
      float froth=1.-smoothstep(.027,.111+.18*net,abs(edge));
      froth+=smoothstep(.42,.615,net+.29*(detail-.48))*(1.-smoothstep(.09,1.14,u))*smoothstep(-.018,.04,u);
      float crest=d-.39*swell-.24*sin(lateral*.84)-.49*b+.119*lateral+1.32*t;
      float front=mod(crest+.35,3.5);
      float breakers=smoothstep(.29,1.23,d)*(1.-smoothstep(5.,15.4,d));
      float ridge=smoothstep(.014,.17,front)*(1.-smoothstep(.22,.76+.71*net,front))*breakers;
      float foam=ridge*smoothstep(.26,.62,net+.18*b-.18*front+.17*detail);
      float trough=smoothstep(2.38,3.37,front)+1.-smoothstep(0.,.21,front);
      base*=1.-.29*trough*breakers;
      base+=vec3(.05,.21,.18)*breakers*exp(-3.5*abs(front-3.12));
      float nearWave=1.-smoothstep(18.,53.,range);
      vec2 w=vec2(q.x*2.49-.58*t,16.*q.y-2.78*t)+2.1*swell;
      float ripple=mix(fb(uv*vec2(72.,520.)+vec2(t*.1,t*.92)),n(w),nearWave);
      float speckle=fb(uv*vec2(166.,954.)+2.1*vec2(swell+t*.36,.54*t));
      float normal=(ripple-.5)+.48*(swell-.5)+.22*(speckle-.5);
      base+=vec3(.153,.225,.212)*normal;
      float band=dir.x-sunDir.x+.097*normal;
      float streak=exp(-abs(band)*10.2);
      vec4 mirror=textureLod(reflection,uv+vec2(.013,.052)*normal,0.);
      base=base*(1.-.58*mirror.a)+.54*mirror.rgb;
      base=mix(base,vec3(.883,.683,.468),(.087+.243*streak)*smoothstep(9.,30.,range));
      base=mix(base,vec3(.813,.699,.551),.81*smoothstep(45.,164.,range));
      float glint=smoothstep(.285,.465,normal+.24*streak+.139*(speckle-.41));
      base+=vec3(1.,.77,.407)*(.14*streak+glint*(.18+1.34*streak))*(1.-mirror.a*.91);
      vec3 foamColor=mix(vec3(.762,.862,.798),vec3(1.,.936,.769),swell+.42*streak);
      base=mix(base,foamColor,clamp(foam+froth,0.,1.));
      if(shore< -1.3)return base;
      vec3 ground=sand(q,shore);
      vec3 bounced=sky(vec3(dir.x,-dir.y*.58,dir.z)+vec3(.0,.021*normal,0.));
      bounced=bounced*(1.-mirror.a)+mirror.rgb;
      float gloss=1.-smoothstep(.05,1.46,shore-.21*swash+.17*normal+.21*b);
      ground=mix(ground,bounced,.71*gloss);
      ground+=vec3(1.,.709,.323)*gloss*streak*(.26+.6*speckle);
      return mix(ground,base,smoothstep(-.061,.014,edge));
    }
    void main(){
      vec2 st=(uv*2.-1.)/focal;
      vec3 d=normalize(view+st.x*right+st.y*up);
      vec3 rgb;
      if(d.y>=-.00001)rgb=sky(d);
      else {
        float range=min(570.,-eye.y/d.y);
        vec2 q=eye.xz+d.xz*range;
        float shore=q.y+4.4-.9*q.x+.085*sin(1.56*q.x);
        if(shore>1.73)rgb=sand(q,shore);
        else rgb=water(q,shore,range,d);
        if(d.y>-.006)rgb=mix(sky(d),rgb,smoothstep(0.,.006,-d.y));
      }
      pixel=vec4(finishColor(rgb),1.);
    }
  `;
  const depth=program(model,'void main(){}'),paint=program(model,material),bay=program(screen,beach);
  const noise=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,noise);
  seed=15974;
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
  // Reflexos planares. A textura conserva transparência onde só há céu.
  const mirror=gl.createFramebuffer(),reflection=gl.createTexture(),zbuf=gl.createRenderbuffer();
  const rw=960,rh=540;
  gl.activeTexture(gl.TEXTURE2);
  gl.bindTexture(gl.TEXTURE_2D,reflection);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,rw,rh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  for(const a of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,a,gl.LINEAR);
  for(const a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,gl.CLAMP_TO_EDGE);
  gl.bindFramebuffer(gl.FRAMEBUFFER,mirror);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,reflection,0);
  gl.bindRenderbuffer(gl.RENDERBUFFER,zbuf);
  gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,rw,rh);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,zbuf);
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)
    throw Error('Não foi possível criar os reflexos da baía.');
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
      if(u.reflection)gl.uniform1i(u.reflection,2);
    }
    gl.bindVertexArray(vao);
    gl.enable(gl.DEPTH_TEST);
    gl.bindFramebuffer(gl.FRAMEBUFFER,light);
    gl.viewport(0,0,size,size);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    use(depth,1);
    gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_INT,0);
    gl.bindFramebuffer(gl.FRAMEBUFFER,mirror);
    gl.viewport(0,0,rw,rh);
    gl.clearColor(0,0,0,0);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    use(paint,2);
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
