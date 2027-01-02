window.sequencia=({t,e,globe,subject,title,mark,tag,big,fade,pin,text,lat,beacon,dot,line,tinted,ease,mix,ruler,front,mean,oceans,R,W,C,Y,B})=>{
 function key(c,x,y,col,txt){
   line(c,[[x,y],[x+52,y]],col,7)
   text(c,txt,x+81,y+1,37,W,'Inter',590,'left')
 }
 function water(c,g,k){
   if(k<=0)return
   fade(c,k,()=>{
     c.beginPath()
     for(let i=-82;i<=6;i+=.5){
        let [x,y]=g.point(i,mean(i));c.lineTo(x,y)
     }
     c.lineTo(2460,1380);c.lineTo(-460,1380);c.closePath()
     c.fillStyle='#1daee64a';c.fill()
     front(c,g,1,0,6)
   })
 }
 return [
 globe(1,({p})=>({x:1257,y:493,r:559+49*p,lon:-29+53*p,lat:-90,amount:.78}),(c,{u,t:s},g)=>{
    const k=ease(t(2)-.25,t(3)-1,s)
    title(c,'Em torno da Antártida','Dois limites',u)
    lat(c,g,-60,R);front(c,g,k)
    key(c,96,335,R,'Paralelo de 60° S')
    fade(c,ease(t(2)-.12,t(2)+.93,s),()=>{
       key(c,96,425,C,'Frente Polar')
       text(c,'Média de 2002 a 2014',179,489,32,C,'Inter',530,'left')
       text(c,'Freeman e Lovenduski (2016)',95,830,26,W,'Inter',510,'left')
    })
    fade(c,ease(t(3)-.2,t(3)+.9,s),()=>{
       mark(c,g,50,mean(50),'44° S',s,105,-39,C)
       mark(c,g,-88,mean(-88),'64° S',s,-96,73,C)
    })
    big(c,'Diferença em latitude','2.220 km',96,689,ease(t(3)+2.5,t(3)+4.53,s),Y,85)
 }),
 globe(4,({p})=>({x:1156,y:489,r:2250+1050*p,lat:-55.1,lon:-32-7*p}),(c,{t:s,u},g)=>{
    const lon=-36.5,a=-54-17/60,h=g.point(lon,a),j=g.point(lon,-60)
    const k=ease(t(5)-.17,t(5)+2.9,s)
    water(c,g,k)
    lat(c,g,-60,R)
    title(c,'Atlântico Sul','Geórgia do Sul',u)
    ruler(c,h[0],h[1],j[0],j[1],ease(.32,3.78,u),Y)
    fade(c,ease(.77,1.94,u),()=>tag(c,'635 km',h[0]+141,(h[1]+j[1])*.5,Y,35,Y))
    mark(c,g,lon,a,'Geórgia do Sul',s,-192,-36,W)
    tag(c,'60° S',j[0]-214,j[1]+42,W,35)
    fade(c,k,()=>{
       const [x,y]=g.point(-24,mean(-24))
       tag(c,'Frente Polar',x,y-42,C,32,C)
    })
    fade(c,ease(t(6),t(6)+1.46,s),()=>tag(c,'Água antártica',1572,491,C,36,C))
 }),
 subject(8,'fauna','krill','Águas antárticas','Krill'),
 subject(9,'fauna','lobos','Geórgia do Sul','Lobos-marinhos'),
 subject(10,'fauna','krill','Dois lados da frente','Espécies diferentes'),
 subject(11,'fauna','rede','A bordo dos navios','Redes de pesquisa'),
 globe(12,({p,t:s})=>({x:1286,y:501,r:592-36*p,lat:-90,lon:-5+27*p,amount:ease(t(13),t(13)+1.7,s)}),(c,{u,t:s},g)=>{
   const k=ease(t(13)-.16,t(13)+1.39,s),v=ease(t(13)+2.42,t(14)+.45,s)
   fade(c,1-k,()=>{title(c,'1953','Três oceanos',u);oceans(c,g)})
   fade(c,k,()=>{
      title(c,'Oceano do Sul','E no seu mapa?',u)
      lat(c,g,-60,R)
      key(c,98,374,R,'Círculo de 60° S')
      front(c,g,v)
      fade(c,ease(.08,.44,v),()=>key(c,98,477,C,'Borda da água gelada'))
      text(c,'ANTÁRTIDA',g.x,g.y,25,B,'Inter',710,'center',4)
   })
 })]
}
