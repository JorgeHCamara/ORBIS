window.sequencia=({t,e,globe,title,mark,tag,lat,fade,text,trace,geo,ease,mix,R,W,C,Y,B,PI,front,oceans,tinted,pin,line})=>[
 globe(1,({p})=>({x:1140,y:513,r:613+185*p,lat:-89.95,lon:-2-28*p}),(c,{u,t:s},g)=>{
   title(c,'Edição de 1953','Onde começa?',u)
   text(c,'ANTÁRTIDA',g.x,g.y+4,32,B,'Inter',700,'center',5)
   fade(c,1-ease(t(2)-.66,t(2)+.18,s),()=>oceans(c,g,[0,0,0]))
   fade(c,ease(t(2)-.2,t(2)+1,s),()=>{
     const d=s-t(2)
     front(c,g,ease(t(2)-.3,t(2)+4,s),.72*Math.sin(d*1.43),7)
     for(let i=0;i<34;i++){
       const l=i*360/34
       const cold=(i%2===0),h=(d*.32+i*.41)%1
       fade(c,.7*Math.sin(h*PI),()=>geo(c,g,q=>[l+q*4,(cold?-64:-39)+(cold?1:-1)*(h*6+q*3)],cold?C:Y,4))
     }
     tag(c,'Água mais quente',316,357,Y,34,Y)
     tag(c,'Água fria',239,449,C,34,C)
     fade(c,ease(t(3)-.19,t(3)+.65,s),()=>tag(c,'Borda da água gelada',321,692,W,34,C))
     fade(c,ease(t(4),t(4)+.62,s),()=>text(c,'Movimento esquemático',98,767,26,W,'Inter',540,'left'))
   })
 }),
 globe(5,({p})=>({x:1147,y:497,r:521+46*p,lon:7-22*p,lat:-89.98}),(c,{u,t:s},g)=>{
    title(c,'Limites de 1953','Três oceanos',u)
    const f=[ease(t(6)-.25,t(6)+2.8,s),ease(t(7)-.32,t(7)+1.33,s),ease(t(7)+1.33,e(7),s)]
    oceans(c,g,f)
    const pts=[[-67.27,-56,'Cabo Horn'],[20,-34.83,'África'],[146.92,-43.65,'Tasmânia']]
    for(let [i,[l,a,name]] of pts.entries())fade(c,f[i],()=>mark(c,g,l,a,name,u,i===0?-94:i===1?133:149,i===0?75:i===1?45:-42))
    text(c,'ANTÁRTIDA',g.x,g.y,28,B,'Inter',710,'center',4)
    fade(c,ease(t(8)-.25,t(8)+.54,s),()=>{
      trace(c,g,v=>[20+127*v,-59],ease(t(8),e(8),s),Y,6)
      tag(c,'Índico até a Antártida',311,538,Y,32,Y)
    })
 }),
 globe(9,({p})=>({x:1247,y:500,r:805+110*p,lon:-39-6*p,lat:-47-3*p}),(c,{t:s,u},g)=>{
    title(c,'O mapa de 1953','Um só oceano',u)
    oceans(c,g,[1,1,1],0,false)
    const f=ease(t(9)+.2,e(9),s)
    trace(c,g,v=>[-43.17-14.15*v,-22.91-40.57*v],f,W,7)
    mark(c,g,-43.17,-22.91,'Rio de Janeiro',s,189,-3)
    tag(c,'Atlântico',g.x+135,468,W,34)
    fade(c,f,()=>tag(c,'Antártida',g.x-70,810,W,34))
    // A faixa de inscrição cobre só a área externa à esfera.
    const a=ease(e(10)-1.6,e(10)-1.01,s)*(1-ease(e(11)-.44,e(11),s))
    fade(c,a,()=>{
      c.translate(-40*(1-a),0)
      tinted(c,'#061324',0,624,351,173,8)
      text(c,'O R B I S',215,670,29,W,'Plex',500)
      tinted(c,'#af2927',83,709,265,70,12)
      text(c,'Inscreva-se',216,742,37,W,'Inter',710)
    })
 })]
