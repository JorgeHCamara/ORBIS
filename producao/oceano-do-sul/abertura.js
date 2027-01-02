'use strict';
(async()=>{
 const {engine,title,text,ease,mix,sat,fade,pin,dot,line,marfim,vermelho,azul}=ORBIS
 const s=i=>TEMPOS.sentences[i-1].start,w=i=>TEMPOS.words[i].start
 const image=document.querySelector('canvas')
 const objects={livro:criarLivro,terra:criarGlobo,praia:criarPraia}
 const praia=[122.24,-33.99]
 function tag(c,str,x,y,sz=33){
   c.save();c.font=ORBIS.font(sz,'Inter',600)
   const d=c.measureText(str).width/2+22
   c.fillStyle='#081728ec';c.beginPath();c.roundRect(x-d,y-32,2*d,64,6);c.fill()
   c.fillStyle=vermelho;c.fillRect(x-d,y-29,5,58)
   text(c,str,x,y+1,sz);c.restore()
 }
 function ocean(c,word,x,y,size=50){
   c.save();c.shadowColor='#061322';c.shadowBlur=9
   text(c,word,x,y,size,marfim,'Serif',600,'center',3)
   c.restore()
 }
 function polar(c,g,atual,alpha){
   const {x,y,r}=g
   fade(c,alpha,()=>{
     text(c,'ANTÁRTIDA',x,y+6,27,'#183249','Inter',750,'center',5)
     fade(c,1-atual,()=>{
       for(const [name,l] of [['Atlântico',-28],['Índico',84],['Pacífico',-127]]){
         const [u,v]=g.point(l,-53)
         ocean(c,name,u,v,48)
       }
       for(const L of [-67.27,20,146.92]){
         c.save();c.setLineDash([9,9])
         g.path(c,f=>[L,mix(L===20?-35:L===-67.27?-56:-43.6,L===20?-70:L===-67.27?-67:-68,f)],'#f5d396b3',3)
         c.restore()
       }
     })
     fade(c,atual,()=>{
       const letters=Array.from('OCEANO DO SUL')
       c.save();c.translate(x,y);c.shadowColor='#020e1d';c.shadowBlur=10
       for(let i=0;i<letters.length;i++){
         c.save();c.rotate((i-(letters.length-1)/2)*.131)
         text(c,letters[i],0,-r*.428,46,marfim,'Serif',650);c.restore()
       }
       c.restore()
     })
   })
 }
 function vignette(c,weight){
   const shade=c.createLinearGradient(30,25,1200,430)
   shade.addColorStop(0,'rgba(3,14,25,'+weight+')');shade.addColorStop(.62,'#04132600')
   c.fillStyle=shade;c.fillRect(0,0,1920,1080)
 }
 const compare=w(69)-.55,fly=w(70)-.16,beach=s(7)-.3
 const shots=[
  {asset:'livro',start:0,params:({u,p})=>[u,p,0,ease(w(16)-.32,w(24),u)]},
  {asset:'terra',start:s(3)-.43,blend:.46,
   params:({t,p})=>[t,{x:1110,y:529,r:mix(640,730,p),lon:mix(35,6,p),lat:-89.95}],
   overlay(c,{t,u},g){
     title(c,'VISTA POLAR','1937',u)
     polar(c,g,1,ease(.17,.82,u))
   }},
  {asset:'livro',start:s(4)-.38,blend:.33,
   params:({t,u,p})=>[u,p,ease(w(48)-.15,w(54)-.05,t)]},
  {asset:'terra',start:s(5)-.47,blend:.4,
   params:({t,u,p})=>{
     const k=ease(fly,beach+.4,t)
     return [t,{x:mix(1110,960,k),y:529,r:mix(735-15*u,1480,k),lon:mix(5-2*u,praia[0],k),lat:mix(-89.95,-35,k),amount:ease(compare,compare+.68,t),limit:-60}]
   },
   overlay(c,{t,u},g){
     const k=ease(compare,compare+.52,t),a=1-ease(fly,fly+1.06,t)
     polar(c,g,k,a)
     fade(c,(1-k)*a,()=>title(c,'VISTA POLAR','1953',u))
     fade(c,k*a,()=>title(c,'VISTA POLAR','2023',t-compare))
     fade(c,k*a,()=>g.path(c,q=>[q*360,-60],'#fa7458',4))
     fade(c,ease(fly+2.5,beach-.24,t),()=>{
       const [x,y]=g.point(...praia)
       pin(c,x,y,u);tag(c,'Lucky Bay',x,y+78)
       const [xx,yy]=g.point(133,-25)
       fade(c,ease(1780,1585,xx),()=>text(c,'AUSTRÁLIA',xx,yy,39,'#14293b','Inter',740,'center',6))
     })
   }},
  {asset:'praia',start:beach,blend:.4,params:({u,p})=>[u,p],
   overlay(c,{t,u,p}){
      const a=ease(s(8)-.41,s(8)+.1,t)
      vignette(c,.62)
      fade(c,1-a,()=>title(c,'AUSTRÁLIA OCIDENTAL','Lucky Bay',u))
      fade(c,a,()=>title(c,'MAPA AUSTRALIANO','Oceano do Sul',t-s(8)+.38))
   }},
  {asset:'terra',start:s(9)-.32,blend:.38,holdAt:TEMPOS.cues.at(-1).end,
   params:({t,u,p})=>{
    const k=ease(s(9)-.07,w(119)+.85,t)
    return [t,{x:905,y:mix(516,490,k),r:mix(1940,1105,k)-p*18,lon:praia[0],lat:mix(-37,-47,k),amount:ease(w(115),w(118)+.2,t),limit:-60}]
   },
   overlay(c,{t,u,p},g){
    const [x,y]=g.point(...praia),[,z]=g.point(praia[0],-60)
    const k=ease(w(115),w(118)+.65,t)
    vignette(c,.82)
    title(c,'MAPA INTERNACIONAL','Limite de 2023',u)
    const [ax,ay]=g.point(135,-25)
    text(c,'AUSTRÁLIA',ax,ay,38,'#14293b','Inter',750,'center',5)
    fade(c,k,()=>{
      const b=ease(w(115)-.1,w(118)+.6,t)
      g.path(c,f=>[mix(35,35+174*b,f),-60],'#451e1c',9)
      g.path(c,f=>[mix(35,35+174*b,f),-60],'#f26951',5)
      const [xx,yy]=g.point(174,-60)
      tag(c,'60° S',xx-10,yy-50)
      fade(c,ease(844,769,z),()=>ocean(c,'Oceano do Sul',g.x,z+59,46))
    })
    let m=ease(w(126)-.32,w(132)-.15,t),Y=mix(y,z,m)
    fade(c,ease(w(126)-.5,w(126),t),()=>{
      line(c,[[x,y],[x,Y]],azul,12);line(c,[[x,y],[x,Y]],marfim,6)
      for(let i=0;i<=10*m;i++){
        let h=i%5===0?19:10,d=mix(y,z,i/10)
        line(c,[[x-h,d],[x+h,d]],marfim,3)
      }
      dot(c,x,Y,12,marfim);dot(c,x,Y,8,vermelho)
    })
    pin(c,x,y,t)
    tag(c,'Lucky Bay',x-164,y+24)
    fade(c,ease(w(133),w(134)+.18,t),()=>{
      const dx=x+89,dy=(z+y)/2+68
      c.save();c.shadowColor=azul;c.shadowBlur=12
      text(c,'QUASE',dx,dy-45,26,marfim,'Plex',500,'left',4)
      text(c,'2.900 km',dx,dy+28,88,marfim,'Inter',700,'left')
      c.restore()
    })
   }}
 ]
 const api=await engine(image,TEMPOS,TEXTURA,objects,shots)
 window.orbis=api
 window.orbisReady=true
 if(!location.search.includes('ensaio')){
   let now=performance.now()
   function loop(frame){api.draw(((frame-now)/1000)%api.duration);requestAnimationFrame(loop)}
   requestAnimationFrame(loop)
 }
})()
