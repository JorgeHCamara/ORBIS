'use strict'
// A vila é uma ilustração. Todas as cópias usam a mesma semente entre quadros.
window.margemORBIS=function(g){
  const {tri,quad,box,rod,place,p}=g, {sin,cos,PI}=Math
  let seed=60527
  const R=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
  const pick=a=>a[Math.floor(a.length*R())]
  const color=(str,s)=>'#'+str.slice(1).match(/../g).map(v=>Math.min(255,Math.round(parseInt(v,16)*s)).toString(16).padStart(2,'0')).join('')
  // Feixes de folíolos nas duas faces de cada raque.
  function palm(x,z,H,lean,detail=1,near=false){
    const trunk=near?'#14282c':pick(['#5b4934','#67563a','#665235','#524335'])
    const y=near?-1:.22
    let a=[x,y,z],dz=H*(R()-.5)*.22
    for(let i=1;i<=10;i++){
      let t=i/10,q=[x+lean*t*(1.56-.56*t),y+H*t,z+dz*t*t]
      rod(a,q,(.018-.008*t)*H,color(trunk,.88+R()*.27),5,(.017-.008*t)*H)
      a=q
    }
    let angle=6*R(),n=detail?13:9
    for(let f=0;f<n;f++){
      let th=f*2.4+angle,dx=cos(th),dz=sin(th),k=f/(n-1)
      let len=H*(.24+R()*.09)*(.54+.54*(1-k*k)),rise=(k-.61)*H*.32
      const base=near?pick(['#0b202a','#102e33','#162e2f']):pick(['#27493b','#2b5648','#41613e','#527044','#1d473e','#536839'])
      const pt=(t,w=0,h=0)=>[a[0]+dx*len*t-dz*w,a[1]+rise*t+H*.112*sin(PI*t*.94)+h,a[2]+dz*len*t+dx*w]
      const N=detail?17:7,w=H*.045
      let A=pt(0),B=A
      for(let j=0;j<N;j++){
        let v=j/N,t=(j+1)/N
        let C=pt(t,-H*.002),D=pt(t,H*.002)
        quad(A,C,D,B,base);A=C;B=D
        for(let s of [-1,1]){
          let size=w*(.22+.96*sin(PI*(v+.07)*.94))*(.62+.48*R())
          let end=pt(Math.min(1.08,t+.06+R()*.09),s*size,-size*(.5+.58*R()))
          let edge=pt(v+.74/N,s*size*.48,-size*.15)
          let c=color(base,.79+R()*.43)
          tri(pt(v),edge,end,c);tri(pt(v),pt(t+.01),edge,c)
          tri(pt(t+.01),end,edge,color(c,.89))
        }
      }
    }
  }
  function clump(x,y,z,r,hue,big=false){
    let n=big?9:6
    let top=[x+.18*r,y+.89*r,z],bottom=[x,y-r*.7,z]
    let v=[],b=[]
    for(let j=0;j<n;j++){
      const angle=2*PI*j/n,k=r*(.81+.34*R())
      v.push([x+cos(angle)*k*.8,y+r*(.25+.35*R()),z+sin(angle)*k*.8])
      b.push([x+cos(angle)*k,y-r*R()*.42,z+sin(angle)*k])
    }
    for(let j=0;j<n;j++){
      let k=(j+1)%n
      tri(v[j],v[k],top,color(hue,.97+R()*.27))
      quad(v[j],b[j],b[k],v[k],color(hue,.8+R()*.22))
      tri(b[k],b[j],bottom,color(hue,.67))
    }
  }
  // Montículos de mata, com copas distantes mais claras pela névoa.
  for(let row=0;row<4;row++){
    let z=-48-14*row
    box(0,-1.6,z-7,210,4,20,'#4e442a')
    for(let x=-98;x<99;x+=2.9+3*R()){
      let r=3.8+R()*4.2,y=.4+row*1.5+1.3*sin(x*.16+row)+R()*2.5
      let col=pick(['#3e6447','#254936','#365d3c','#5e7439','#294840','#305141'])
      clump(x,y,z,r,col,true)
      for(let n=0;n<9;n++){
        let k=R()*6.28,rr=r*(.42+.44*R())
        clump(x+cos(k)*rr,y+(R()*.93-.11)*r,z+sin(k)*rr,r*(.25+.29*R()),color(col,.83+.35*R()))
      }
    }
  }
  for(let i=0;i<38;i++){
    const x=-76+4*i+R()*2
    palm(x,-49-R()*23,10+R()*10,R()*8-4,0)
  }
  for(let [x,z,h,d] of [[-43,-37,15,-2.3],[-30,-34,17,4.8],[-26,-36,18,-2.8],[-12,-39,12,3],[1,-38,18,3.6],[8,-43,14,-2],[27,-36,17,-3.5],[39,-33,20,-3],[52,-34,16,4]])palm(x,z,h,d)
  // A margem continua atrás das palafitas.
  for(let i=0;i<105;i++){
    const x=-72+R()*144,z=-40+R()*4.2
    clump(x,1+R(),z,1+R()*2.4,pick(['#253f2b','#1a4134','#3c5c3d','#576835','#708039']))
  }
  for(let i=0;i<200;i++){
    let x=-76+152*R(),z=-37+R()*3.3
    if(i%5===0)clump(x,.34,z,1.1+R(),pick(['#625034','#766042','#343c30']))
    for(let n=0;n<4;n++){
      let a=x+R(),h=R()*1.2
      tri([a-.07,0,z],[a+.12,0,z],[a+.63*R()-.3,.24+h,z+.15],pick(['#566a30','#71883e','#3f5624']))
    }
  }
  // Pontilhão da margem
  box(0,1.13,-32,130,.25,2.8,'#614731')
  for(let i=-32;i<33;i++){
    rod([i*2,-.32,-30.8],[i*2,1.42+R()*.22,-30.8],.105,'#463327',6)
    if(i%3===0)rod([i*2,1,-30.8],[i*2+1.9,.09,-30.8],.068,'#57402f',5)
  }
  const lots=[[-62,-29,.98,.12],[-51,-30,.95,-.05],[-40,-31,1.08,-.32],[-32.3,-32,.66,-.12],[-4.3,-32,.79,-.12],[9,-31,1.08,-.23],[21,-32,.93,.1],[34,-31,1.15,.15],[47,-31,.95,-.24],[59,-32,1,.1]]
  for(let [i,[x,z,size,r]] of lots.entries()){
    place(x,0,z,size,r);casaORBIS(g,1+i%3)
  }
  place(-20.55,0,-26.5,1.33,-.27);casaORBIS(g,0)
  place()
  // Canoa leve, amarrada em frente à varanda.
  function canoe(x,z,f){
    place(x,0,z,f,.20)
    for(let j=0;j<16;j++){
      let point=(i,l,r)=>{const u=i/8-1;return [u*3.37,.22*u**4+.39*l-.045,r*(1-u*u)*(.33+.24*l)]}
      for(let side of [-1,1]){
        const A=point(j,0,side),B=point(j+1,0,side),C=point(j+1,1,side),D=point(j,1,side)
        quad(A,B,C,D,'#77382a');rod(C,D,.043,'#e6b66b',4)
      }
    }
    for(let x of [-1.8,0,1.77])box(x,.285,0,.27,.045,1.01*(1-x*x/12),'#ae7941')
    rod([-1.6,.3,.49],[1.4,.4,-.22],.039,'#eed598',5)
    place()
  }
  canoe(-17.5,-11.7,1.25);canoe(-34,-23,.84)
  // Frondes próximas da lente. A base fica fora do quadro.
  palm(-23,21,16,4.2,1,true)
  palm(22,24,17,-4,1,true)
  function banana(x,y,z,size,sign){
    for(let i=0;i<14;i++){
      let th=i*.156-.18,k=size*(.55+.55*R()),d=(.36-R())*k
      function q(t,j){let w=j*k*(.081+.014*sin(9.*t+i)+.008*cos(26*t))*Math.sin(Math.PI*t)
        return [x+sign*(k*t*cos(th)-w*sin(th)),y+k*t*sin(th)+w*cos(th)+.27*k*sin(2.8*t),z+d*t-Math.abs(w)]}
      let hue=pick(['#0d222b','#0e2c2c','#112e2d','#153632'])
      for(let j=0;j<19;j++)for(let s of [-1,1]){
        let a=j/19,b=(j+1)/19
        quad(q(a,0),q(b,0),q(b,s),q(a,s),color(hue,s>0?1.1:.85))
      }
    }
  }
  banana(-13.75,4.3,32,5.58,1)
  banana(14.6,5.1,30,5.67,-1)
}