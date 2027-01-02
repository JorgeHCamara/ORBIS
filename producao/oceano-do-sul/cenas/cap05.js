window.sequencia=({t,e,chart,globe,subject,title,mark,big,tag,lat,fade,pin,text,trace,way,geo,ease,mix,R,W,C,Y,B,beacon,ruler,line})=>{
 function bands(c,g,s,a,col,delay){
   let k=ease(delay,delay+1.4,s)
   if(!k)return
   fade(c,k,()=>{
      lat(c,g,a,col,1,4)
      for(let i=0;i<10;i++){
         let l=-180+(360+(s*8+i*36))%360
         const [x,y]=g.point(l,a);beacon(c,x,y,0,col,.76)
      }
   })
 }
 const route=way([[-70,-58],[-38,-44],[-5,-38],[21,-36.4],[54,-37],[93,-39],[127,-42],[147,-44],[161,-47],[179,-37],[195,-27],[210.57,-17.65]])
 return [
 subject(1,'navio','bounty','Cabo Horn   /   1788','Bounty'),
 globe(3,({p})=>({x:1148,y:526,r:2100+1012*p,lon:-66-5*p,lat:-55}), (c,{t:s,u},g)=>{
   title(c,'Rumo ao Taiti','Contra o vento',u)
   mark(c,g,-67.27,-56,'Cabo Horn',s,105,-132)
   trace(c,g,way([[-57,-51],[-61,-55.7],[-68,-59.2],[-75,-59.7],[-84,-54]]),ease(t(3),e(3),s),Y)
   tag(c,'Oeste',228,622,Y,33,Y)
   fade(c,ease(t(4)-.2,t(4)+.56,s),()=>{
      for(let i=0;i<7;i++){
         const a=-56-i*.81
         for(let j=0;j<4;j++){
           let l=-103+((u*7+i*5+j*16)%64)
           trace(c,g,v=>[l+4*v,a+.23*Math.sin(v*4+u)],.96,'#a5ecffb3',3)
         }
      }
      tag(c,'Vento para leste',1567,748,C,33,C)
   })
 }),
 chart(5,({p})=>({x:1116,y:491,w:1370+112*p}), (c,{t:s,u},g)=>{
    title(c,'Ventos de oeste','Quarenta graus',u,730,58)
    bands(c,g,s,40,W,t(5)+1)
    bands(c,g,s,-40,Y,t(5)+2.3)
    fade(c,ease(t(5)+1,t(5)+2,s),()=>tag(c,'40° N',251,g.point(0,40)[1],W,33,W))
    fade(c,ease(t(5)+2.3,t(5)+3.1,s),()=>tag(c,s<t(7)?'40° S':'40° rugidores',198,g.point(0,-40)[1],Y,32,Y))
    for(let [a,tx,dt,col] of [[-50,'50° furiosos',0,C],[-60,'60° uivantes',1.48,R]]){
      bands(c,g,s,a,col,t(8)+dt)
      fade(c,ease(t(8)+dt,t(8)+dt+.55,s),()=>tag(c,tx,198,g.point(0,-40)[1]+(a===-50?76:152),col,32,col))
    }
 }),
 globe(9,({p})=>({x:1117,y:509,r:3690+p*1399,lon:-73,lat:-58}), (c,{t:s,u},g)=>{
   title(c,'7 de abril de 1788','Ao sul de 60°',u)
   lat(c,g,-60,R)
   const [x,y]=g.point(-73,-60)
   tag(c,'Limite atual',x+372,y-39,W,34)
   fade(c,ease(.5,2,u),()=>big(c,'Latitude do Bounty','60°24′ S',96,491,1,W,79))
 }),
 subject(10,'navio','tormenta','Vento e mar alto','De volta para leste'),
 globe(11,({p})=>({x:1174,y:437,r:8410+368*p,lon:-73.5,lat:-59}), (c,{t:s,u},g)=>{
    title(c,'9 a 21 de abril','Doze dias',u)
    let a=ease(.16,2.78,u),l=-76-58/60,h=-59-31/60,j=-70-7/60
    let from=g.point(l,h),to=g.point(j,h+1)
    trace(c,g,v=>[mix(l,j,v),h+v],a,W)
    tag(c,'9 abr.',from[0]-64,from[1]-73)
    fade(c,a,()=>tag(c,'21 abr.',to[0]+28,to[1]-73))
    ruler(c,from[0],683,to[0],683,a,Y)
    for(let [x,y] of [from,to]){c.setLineDash([5,8]);line(c,[[x,y+19],[x,659]],W,2);c.setLineDash([])}
    fade(c,ease(1.8,2.9,u),()=>tag(c,'393 km para leste',g.x,779,Y,39,Y))
 }),
 subject(12,'navio','tormenta','Água a bordo','A cada hora',(c,{u})=>{
   fade(c,ease(4.93,6.16,u),()=>tag(c,'Um mês de tentativas',310,350,W,34))
 }),
 subject(14,'navio','leste','Nova rota','A favor do vento'),
 globe(15,({p})=>({x:1117,y:498,r:593+p*29,lat:-76+20*p,lon:58+132*p}),(c,{t:s,u},g)=>{
   title(c,'Pelo outro lado','Rumo ao Taiti',u)
   const f=ease(0,e(16)-t(15)-.15,u)
   trace(c,g,route,f,Y,6)
   for(let [l,a,name,stage,dx,dy] of [[20,-34.83,'África',0,12,-70],[146.92,-43.65,'Tasmânia',.54,12,-80],[-149.43,-17.65,'Taiti',.91,63,-75]]){
     fade(c,ease(stage,stage+.086,f),()=>mark(c,g,l,a,name,u,dx,dy))
   }
   tag(c,'Rota esquemática',280,802,W,29,Y)
 })]
}
