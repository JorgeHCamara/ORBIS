'use strict'
// Palafita ribeirinha. Eixo y vertical, água em y=0 e entrada voltada para +z.
// Todos os detalhes, incluindo telhas, venezianas e tábuas, são geometria local.
window.casaORBIS=function casaORBIS(g,variation=0){
  const n=variation&3, hero=n===0, s=[1,.83,.78,.87][n]
  let seed=84723+n*293
  const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  function tint(k,f){
    const value=parseInt(k.slice(1),16)
    return '#'+[16,8,0].map(b=>Math.max(0,Math.min(255,Math.round(((value>>b)&255)*f))).toString(16).padStart(2,'0')).join('')
  }
  const oak='#794326',honey='#cd8a50',cream='#ffe4aa',pine='#a66336'
  const iron='#203038',wet='#162937'
  const wall=['#f2c481','#e5ae73','#d7965a','#f2cc8e'][n]
  const jade=['#27726a','#265968','#4c7362','#735143'][n]
  const red=['#cc3334','#b3593f','#a13e31','#8f473d'][n]
  const roofH=[9.4,9.04,9.67,9.25][n],slope=(roofH-6.39)/4.84
  const cp=([x,y,z])=>[s*x,s*y,s*z]
  const tri=(a,b,c,k)=>g.tri(cp(a),cp(b),cp(c),k)
  const quad=(a,b,c,d,k)=>g.quad(cp(a),cp(b),cp(c),cp(d),k)
  const box=(x,y,z,w,h,d,k)=>g.box(x*s,y*s,z*s,w*s,h*s,d*s,k)
  const rod=(a,b,r,k,l=6,end=r)=>g.rod(cp(a),cp(b),r*s,k,l,end*s)
  const rise=d=>roofH-slope*d
  const top=2.60, front=2.35, back=-3.95, half=5.72, porch=4.14
  const door=[0,-.4,.52,0][n]
  const porchPosts=[-5.58,door-1.45,door+1.45,5.58]
  const ratios=(num,f)=>{for(let i=0;i<num;i++)f(i/num,(i+1)/num,i)}

  // Vigas principais, barrotes e estacas com base escurecida pela água.
  function piles(){
    const xs=hero?[-5.51,-2.83,-.07,2.83,5.51]:[-5.53,-1.85,1.85,5.53]
    const zs=hero?[-3.79,-.94,2.22,4.01]:[-3.75,1.9,4.01]
    for(const z of zs){
      box(0,2.26,z,11.63,.28,.26,'#67422e')
      xs.forEach((x,i)=>{
        if(!hero){box(x,.95,z,.28,2.49,.28,'#4e3730');return}
        const lean=rnd()*.08-.04
        rod([x+lean,-.51,z],[x+lean,.38,z],.194,wet,7,.175)
        rod([x+lean,.38,z],[x,2.32,z],.175,tint('#60402e',.85+.28*rnd()),7,.144)
        if(i<xs.length-1&&z>2){
          const r=xs[i+1]
          rod([x,.42,z-.075],[r,2.23,z-.075],.105,'#70422a',4)
          rod([r,.42,z+.075],[x,2.23,z+.075],.094,'#935934',4)
        }
      })
    }
    if(!hero){
      for(let i of [0,2]){
        let a=xs[i],b=xs[i+1]
        rod([a,.30,4.02],[b,2.22,4.02],.101,oak,4)
        rod([a,2.22,4.12],[b,.30,4.12],.092,'#87512e',4)
      }
    }else{
      for(let x=-5.46;x<5.7;x+=.91)box(x,2.394,0,.149,.18,8.36,'#7f4b31')
      for(let side of [-1,1])for(let i=1;i<zs.length;i++)
        rod([5.5*side,.40,zs[i-1]],[5.5*side,2.27,zs[i]],.117,oak,4)
      for(let z=2.44;z<4.14;z+=.213)
        box(0,2.545,z,11.59,.11,.201,tint('#b6733f',.88+rnd()*.24))
    }
    box(0,2.464,.065,11.61,hero?.08:.26,8.17,'#784329')
    box(0,2.443,4.155,11.74,.29,.171,'#733a20')
    if(hero){
      box(0,2.56,4.208,11.82,.076,.135,honey)
      for(const x of [-5.79,5.79])box(x,2.442,.02,.17,.28,8.28,oak)
    }
  }

  // Tábuas estreitas sobre fundo escuro e fibras irregulares na madeira.
  function cladding(){
    const join=hero?'#a26642':wall
    const r=half, f=front,b=back,y=top,edge=6.37
    quad([-r,y,f],[r,y,f],[r,edge,f],[-r,edge,f],join)
    quad([r,y,b],[-r,y,b],[-r,rise(-b),b],[r,rise(-b),b],wall)
    quad([-r,edge,f],[r,edge,f],[r,rise(f),f],[-r,rise(f),f],tint(wall,.67))
    for(let side of [-1,1]){
      const base=[[side*r,y,f],[side*r,y,b],[side*r,rise(-b),b],[side*r,rise(f),f]]
      const peak=[[side*r,rise(f),f],[side*r,rise(-b),b],[side*r,roofH,0]]
      if(side<0){base.reverse();peak.reverse()}
      quad(...base,hero?join:wall);tri(...peak,hero?join:wall)
    }
    if(!hero){
      box(0,6.01,f,2*r,.50,.066,tint(wall,.72))
      for(const x of [-r,r]){
        box(x,4.484,f,.155,3.85,.147,cream)
        box(x,6.291,(b+f)/2,.135,.149,f-b,'#aa6a3d')
        box(x,7.403,0,.113,.439,.894,'#684933')
      }
      for(let x=-5.49;x<5.64;x+=.41)
        quad([x,y,f+.01],[x+.037,y,f+.01],[x+.037,5.761,f+.01],[x,5.761,f+.01],tint(wall,.79))
      return
    }
    function boards(start,end,amount,side){
      const map=(x,y,z)=>side?[side*(r+z),y,-side*x]:[x,y,f+z]
      ratios(amount,(a,b)=>{
        const l=start+a*(end-start)+.005,h=start+b*(end-start)-.005
        const y0=side?rise(Math.abs(l))-.08:edge
        const y1=side?rise(Math.abs(h))-.08:edge
        const k=tint(wall,(side?.93:.86)+.127*rnd())
        quad(map(l,y,.014),map(h,y,.014),map(h,y1,.014),map(l,y0,.014),k)
        // Fio no lado iluminado da ripa, e lascas ocasionais.
        quad(map(l,y,.019),map(l+.02,y,.019),map(l+.02,y0,.019),map(l,y0,.019),tint(k,1.105))
        if(!side||side===1)for(let i=0;i<3;i++){
          let X=l+.044+rnd()*(h-l-.072),Y=y+.11+rnd()*(Math.min(y0,y1)-y-.73)
          tri(map(X,Y,.022),map(X+.012,Y+.04,.022),map(X+rnd()*.029,Y+.13+rnd()*.45,.022),tint(k,.78+.13*rnd()))
        }
      })
    }
    boards(-r,r,50,0);boards(-f,-b,28,1);boards(b,f,28,-1)
    for(let x of [-r,r]){
      box(x,4.50,f,.177,3.84,.157,cream)
      box(x,4.765,b,.155,4.36,.166,cream)
      box(x,2.76,(f+b)/2,.134,.272,f-b,'#b77746')
      box(x,6.3,(f+b)/2,.142,.183,f-b,'#aa6539')
      box(x,5.98,(f+b)/2,.131,.065,f-b,cream)
    }
    box(0,2.742,f,2*r,.24,.102,'#a86538')
    box(0,6.18,f,2*r,.31,.128,'#b97742')
    box(0,5.998,f,2*r,.073,.137,honey)
    // Ventilação do desvão.
    for(let side of [-1,1]){
      box(side*5.777,7.44,0,.059,.6,.95,'#4b3730')
      for(let i=0;i<5;i++)box(side*5.83,7.19+i*.125,0,.108,.06,1.03,'#b48053')
      for(let z of [-.535,.535])box(side*5.82,7.453,z,.13,.77,.09,cream)
      for(let h of [7.091,7.809])box(side*5.82,h,0,.17,.085,1.2,cream)
    }
  }

  function opening(at,side=0,isDoor=false){
    // u horizontal na parede, d distância para fora.
    const panel=(u,h,d,w,H,D,col)=>{
      if(side)box(side*(half+d),h,-side*(at+u),D,H,w,col)
      else box(at+u,h,front+d,w,H,D,col)
    }
    const w=isDoor?1.90:1.72,low=isDoor?2.62:3.49,high=5.236,h=high-low,y=(low+high)*.5
    panel(0,y,.062,w+.25,h+.22,.084,'#613624')
    panel(0,y,.116,w+.195,h+.186,.053,cream)
    panel(0,y,.17,w,h,.062,isDoor?'#0d2027':'#153636')
    if(!isDoor){
      for(let sign of [-1,1]){
        let u=(w*.718)*sign
        panel(u,y,.143,w*.416,h-.01,.118,jade)
        if(hero){
          for(let i=0;i<5;i++)
            panel(u-.283+i*.142,y,.209,.127,h-.07,.028,tint(jade,.84+.34*rnd()))
          for(let o of [-.62,.62]){
            panel(u,y+o,.246,w*.413,.112,.059,tint(jade,.6))
            panel(u-sign*.228,y+o,.292,.154,.056,.03,iron)
          }
          panel(u-sign*.344,y,.26,.072,h,.061,tint(jade,.74))
        }
      }
    }
    if(!hero){
      panel(0,high+.073,.196,w+.39,.141,.223,cream)
      if(!isDoor){
        panel(0,low-.033,.178,w+.305,.118,.252,honey)
        panel(0,y,.22,.078,h,.093,jade)
        panel(0,y+.207,.227,w,.066,.085,jade)
        panel(0,low+.127,.216,w,.202,.101,jade)
      }else panel(.72,y,.22,.23,h,.093,jade)
    }else{
      for(let side of [-1,1])panel(side*(w*.5+.04),y,.226,.093,h+.18,.089,'#ffde9f')
      panel(0,high+.142,.21,w+.47,.125,.26,'#b97a40')
      panel(0,high+.205,.22,w+.513,.068,.312,cream)
      panel(0,low-.06,.225,w+.362,.123,.354,'#874f2d')
      panel(0,low+.022,.221,w+.42,.061,.39,cream)
      if(isDoor){
        // Uma folha aberta contra a parede e luz nas ombreiras.
        panel(-1.46,3.907,.164,.84,2.54,.102,jade)
        for(let i=0;i<6;i++)
          panel(-1.816+i*.142,3.907,.221,.124,2.49,.034,tint(jade,.77+.24*rnd()))
        for(let Y of [2.943,4.844])panel(-1.46,Y,.244,.84,.138,.044,tint(jade,.59))
        panel(.753,y,.239,.265,h,.10,'#274644')
        panel(.609,y,.269,.063,h,.087,'#8c5936')
        panel(.67,3.754,.332,.059,.082,.072,'#f5b656')
        panel(0,4.962,.253,w,.11,.124,'#9c6337')
        for(let U of [-.48,0,.48])panel(U,5.092,.252,.036,.237,.074,'#a66b3a')
      }else{
        panel(0,low+.168,.223,w,.263,.12,tint(jade,.93))
        panel(0,y,.223,.072,h,.078,tint(jade,.85))
        panel(0,4.646,.224,w,.056,.085,tint(jade,.83))
        panel(-.74,y+.072,.213,.116,h-.26,.061,'#245158')
        panel(0,high-.062,.245,w,.115,.068,'#482d23')
      }
    }
  }

  function veranda(){
    box(0,6.245,3.997,11.86,.253,.293,oak)
    if(hero){
      box(0,6.097,4.043,11.93,.077,.235,honey)
      for(let x of [-5.595,5.595])
        box(x,6.247,(front+4)/2,.24,.253,1.81,oak)
    }
    for(let x of porchPosts){
      box(x,4.397,4,.198,3.659,.224,'#94562c')
      if(hero){
        for(let y of [2.752,5.964])box(x,y,4,.288,.278,.306,'#a3663a')
        for(let y of [2.928,5.801,6.073])box(x,y,4,.317,.086,.334,honey)
        for(let dx of [-1,1])if(Math.abs(x+.60*dx)<5.74)
          rod([x,5.492,4],[x+.689*dx,6.164,4],.089,pine,4)
        rod([x,5.45,4],[x,6.145,3.303],.088,pine,4)
        box(x+.064,4.386,4.116,.049,2.82,.02,honey)
      }
    }
    // Balaustradas com remate e espaçamento uniforme nos dois lados da escada.
    for(let i of n===2?[0,1,2]:[0,2]){
      let x0=porchPosts[i],x1=porchPosts[i+1],L=x1-x0,m=(x0+x1)/2
      box(m,3.558,4,L,.128,.16,'#7a452c')
      box(m,2.763,4,L,.125,.122,oak)
      if(!hero){
        for(let j=1;j<=7;j++)box(x0+L*j/8,3.147,4,.102,.81,.091,pine)
      }else{
        box(m,3.64,4,L,.056,.186,honey)
        let bars=Math.round(L/.28)
        for(let j=1;j<bars;j++){
          let x=x0+L*j/bars
          box(x,3.14,4,.083,.778,.087,tint('#a76537',.81+.26*rnd()))
          box(x,3.386,4,.108,.108,.111,'#c57c44')
        }
      }
    }
    if(hero)for(let x of [-5.58,5.58]){
      box(x,3.556,3.17,.16,.14,1.65,pine)
      box(x,2.762,3.17,.121,.125,1.65,oak)
      for(let z=2.597;z<3.937;z+=.271)box(x,3.143,z,.084,.778,.085,pine)
    }
  }

  function roof(){
    const w=6.45,E=4.84
    for(let sign of [1,-1]){
      const P=(x,d,h)=>[x,rise(d)+h,sign*d]
      const q=(a,b,c,d,k)=>sign>0?quad(a,b,c,d,k):quad(d,c,b,a,k)
      q(P(-w,0,-.015),P(-w,E,-.015),P(w,E,-.015),P(w,0,-.015),hero?'#6f2820':red)
      q(P(-w,E,-.235),P(w,E,-.235),P(w,E,-.015),P(-w,E,-.015),'#713122')
      q(P(-w,0,-.235),P(w,0,-.235),P(w,E,-.235),P(-w,E,-.235),'#69392a')
      for(let side of [-1,1]){
        let x=w*side
        let end=[P(x,0,-.235),P(x,E,-.235),P(x,E,-.015),P(x,0,-.015)]
        if(side>0)end.reverse()
        q(...end,'#af6438')
        rod(P(x+.025*side,0,-.026),P(x+.025*side,E,-.026),hero?.082:.094,hero?'#efad61':'#d69655',4)
        if(hero){
          rod(P(x+.025*side,0,-.199),P(x+.025*side,E,-.199),.061,'#693023',4)
          rod(P(x-.59*side,0,-.248),P(x-.59*side,E,-.248),.096,'#643c2c',4)
        }
      }
      box(0,rise(E)-.199,sign*(E+.007),13.03,.104,.119,'#643325')
      box(0,rise(E)-.105,sign*(E+.038),13.06,.069,.126,'#d37945')
      if(hero){
        for(let x=-6.11;x<6.25;x+=.582)
          rod(P(x,E-.876,-.241),P(x,E+.033,-.241),.106,'#8d5736',4)
        // Canaletas de barro em fiadas sobrepostas. As bordas têm volume próprio.
        const cols=40,rows=sign===1?14:8,dx=2*w/cols,dz=E/rows
        for(let i=0;i<cols;i++){
          const x=i*dx-w,patina=.875+.209*rnd()
          for(let j=0;j<rows;j++){
            let a=j*dz,b=a+dz+.017,k=tint(red,patina*(.86+.287*rnd()))
            let profile=(d,h)=>[
              P(x,d,h+.066),P(x+dx*.248,d,h+.007),
              P(x+dx*.78,d,h+.006),P(x+dx,d,h+.066)
            ]
            let A=profile(a,.008),B=profile(b,.047)
            q(A[0],B[0],B[1],A[1],tint(k,.91))
            q(A[1],B[1],B[2],A[2],k)
            q(A[2],B[2],B[3],A[3],tint(k,1.136))
            let lip=tint(k,.695)
            if(j===rows-1){
              for(let m=0;m<3;m++){
                let l=B[m],r=B[m+1]
                q(P(l[0],b,-.032),P(r[0],b,-.032),r,l,lip)
              }
            }else{
              q(P(x,b,.038),P(x+dx,b,.038),B[2],B[1],lip)
            }
          }
        }
      }else{
        ratios(9,(a,b,i)=>{
          let y=a*E,z=b*E-.024
          q(P(-w,y,.004),P(-w,z,.004),P(w,z,.004),P(w,y,.004),tint(red,.83+.211*rnd()))
        })
        if(sign===1)for(let x=-6.24;x<6.41;x+=.38)
          q(P(x,0,.019),P(x,E,.019),P(x+.058,E,.019),P(x+.058,0,.019),tint(red,1.109))
      }
    }
    if(hero){
      ratios(28,(a,b,i)=>{
        let x=a*2*w-w,X=b*2*w-w
        let arc=(x,j,h)=>[x,roofH+.044+(.173+h)*Math.sin(j*Math.PI/5),.183*Math.cos(j*Math.PI/5)]
        let k=tint('#d65337',.91+.162*rnd())
        for(let j=0;j<5;j++){
          quad(arc(x,j,0),arc(X,j,.018),arc(X,j+1,.018),arc(x,j+1,0),k)
          if(i===27)tri([X,roofH,0],arc(X,j+1,.018),arc(X,j,.018),k)
        }
      })
    }else rod([-6.5,roofH,0],[6.5,roofH,0],.155,'#ef9357',6)
  }

  function crate(x,y,z,size){
    const b=size/2,m=y+b
    box(x,m,z,size,size,size,'#88502b')
    for(let i=-2;i<=2;i++){
      box(x+i*size*.18,m,z+b,size*.166,size*.88,.026,tint('#bd7840',.76+.32*rnd()))
      box(x+b,m,z+i*size*.18,.024,size*.88,size*.164,tint('#a76e41',.78+.32*rnd()))
      box(x+i*size*.18,m+b,z,size*.166,.026,size*.87,'#bf8853')
    }
    for(let j of [-1,1]){
      box(x,m+b*j,z,size+.044,.081,size+.044,'#cf9450')
      box(x+b*j,m,z+b,.083,size,.085,'#c28145')
      box(x+b*j,m,z-b,.083,size,.085,'#af7446')
    }
    rod([x-b+.05,y+.04,z+b+.027],[x+b-.05,y+size-.04,z+b+.027],.052,'#e0a55c',4)
  }
  function stairs(){
    const width=2.62,count=10,run=.295,z0=4.213
    const end=z0+run*count,u=i=>top-.17*i
    // A plataforma do cais já é o último piso da descida.
    for(let i=1;i<count;i++){
      let z=z0+(i-.5)*run
      box(door,u(i)-.082,z,width,.154,.314,i%2?'#8c5231':'#a16239')
      if(hero)box(door,u(i)-.015,z+.125,width+.086,.049,.102,tint('#db9750',.91+.124*rnd()))
    }
    for(let sign of [-1,1]){
      let x=door+sign*1.292
      rod([x,top-.147,z0-.123],[x,u(count)-.147,end],.142,oak,4)
      box(x,1.398,end,.142,1.16,.153,oak)
      rod([x,top+.972,z0-.204],[x,u(count)+.978,end],.089,honey,4)
      if(hero){
        box(x,3.102,z0-.201,.128,1.086,.142,oak)
        box(x,1.986,end,.183,.086,.192,'#db9051')
        for(let i of [2,4,6,8])box(x,u(i)+.424,z0+run*(i-.72),.089,1.188,.088,pine)
      }
    }
  }

  function dock(){
    const center=door-.43,L=7.44,back=6.724,end=8.956
    for(const z of [back+.136,end-.136]){
      box(center,.605,z,L+.134,.241,.183,'#663a28')
      for(let x of [center-3.48,center+3.48]){
        if(hero){
          rod([x,-.43,z],[x,1.552,z],.183,'#563726',8,.139)
          rod([x,1.552,z],[x,1.575,z],.139,'#e4af6c',8)
          rod([x,-.46,z],[x,.248,z],.191,wet,8,.183)
          for(let j=0;j<4;j++)rod([x,1.135+j*.052,z],[x,1.178+j*.052,z],.176,j%2?'#bf8b50':'#d5a76a',8)
        }else box(x,.524,z,.303,1.822,.31,oak)
      }
    }
    if(hero){
      for(let x of [center-2,center,center+2])box(x,.321,8.786,.187,.993,.218,'#352520')
      ratios(11,(l,r)=>{
        const z=back+(end-back)*(l+r)/2
        box(center,.81,z,L,.18,(end-back)/11-.012,tint('#bb7741',.81+.28*rnd()))
      })
      box(center,.839,end,L+.039,.101,.047,'#dc9451')
      for(let sign of [-1,1]){
        let x=center+3.48*sign
        let h=t=>1.233-.942*t*(1-t),pos=t=>[x,h(t),back+.136+t*(end-back-.272)]
        ratios(8,(a,b)=>rod(pos(a),pos(b),.029,'#dbac71',5))
      }
      crate(center-2.767,.9,7.448,.797)
      crate(center-1.861,.9,7.594,.689)
      // Taquetes baixos destinados à amarração de uma canoa.
      for(let x of [center-2.321,center+2.526]){
        box(x,1.007,8.816,.144,.32,.143,'#603b25')
        box(x,1.184,8.816,.44,.112,.166,'#b17441')
      }
    }else box(center,.805,(back+end)*.5,L,.189,end-back,pine)
  }
  piles()
  cladding()
  opening(door,0,true)
  opening(-3.606)
  opening(3.606)
  opening(.78,1)
  if(hero)opening(-.78,-1)
  veranda()
  roof()
  if(n!==2){
    stairs()
    dock()
  }
}
