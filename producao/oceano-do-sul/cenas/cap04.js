window.sequencia=({t,e,globe,title,tag,lat,fade,text,trace,ease,mix,R,W,C,Y,B,oceans,tinted,pin,line,mark,geo})=>[
 globe(1,({p})=>({x:1268,y:483,r:580+101*p,lon:35-45*p,lat:-89.8}),(c,{u,t:s},g)=>{
   title(c,'Projeto de 2002','Uma nova edição',u)
   text(c,'ANTÁRTIDA',g.x,g.y,30,B,'Inter',740,'center',4)
   fade(c,ease(1.75,3.93,u),()=>tag(c,'Oceano do Sul',g.x,g.y-262,W,44))
   fade(c,ease(.56,1.15,u),()=>tag(c,'Rascunho',220,354,Y,36,Y))
 }),
 globe(2,({p})=>({x:1145,y:509,r:3250+633*p,lon:133+p,lat:39.5-1.3*p}),(c,{u,t:s},g)=>{
   title(c,'A edição de 2002','Duas páginas',u)
   mark(c,g,127.6,36.1,'Coreia do Sul',s,-137,117)
   mark(c,g,138.5,36.8,'Japão',s,104,117)
   const [x,y]=g.point(133.8,40.2)
   pin(c,x,y,s,1.48)
   fade(c,ease(1,2.3,u),()=>tag(c,'Mesmo mar',x,y-108,C,34,C))
   fade(c,ease(t(3)-.32,t(3)+.53,s),()=>{
      tag(c,'Dois nomes',250,377,Y,39,Y)
      line(c,[[250,424],[250,537]],W,2)
   })
   fade(c,ease(t(4)-.18,t(4)+.61,s),()=>tag(c,'Publicação suspensa',278,560,W,33))
 }),
 globe(5,({p})=>({x:1148,y:490,r:675-66*p,lon:12-24*p,lat:-90,amount:ease(.19,.54,p)}),(c,{u,t:s},g)=>{
   title(c,'Revisão de 2023','O nome voltou',u)
   let q=ease(t(5)+1.63,t(6)+.08,s)
   oceans(c,g,[1,1,1],q)
   fade(c,q,()=>{
     lat(c,g,-60,R,1,5)
     text(c,'ANTÁRTIDA',g.x,g.y+4,26,B,'Inter',720,'center',4)
     tag(c,'60° S',g.x-.41*g.r,g.y+.287*g.r,W,32)
     tag(c,'Oceano do Sul',g.x,g.y-.4*g.r,W,33)
   })
 }),
 globe(7,({p})=>({x:1210,y:481,r:880+97*p,lon:-50,lat:-44-1.5*p,amount:1}),(c,{t:s,u},g)=>{
   const cross=t(8)+1.55,ship=s<=cross?.914*ease(t(7),cross,s):.914+.086*ease(cross,e(8)-.31,s)
   const pt=v=>[-43.17-14.15*v,-22.91-40.57*v]
   title(c,'Do Rio à Antártida','Dois oceanos',u)
   lat(c,g,-60,R)
   mark(c,g,-43.17,-22.91,'Rio de Janeiro',s,169,3)
   trace(c,g,pt,ship,W,7)
   tag(c,'Atlântico',g.x+194,396)
   const [x,y]=g.point(-56,-60)
   tag(c,'60° S',x-300,y+8)
   fade(c,ease(cross-.4,cross+.27,s),()=>tag(c,'Oceano do Sul',x+212,y+84,C,35,C))
 })]
