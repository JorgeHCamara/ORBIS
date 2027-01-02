window.sequencia=({t,e,globe,subject,title,mark,tag,big,fade,pin,text,trace,lat,beacon,dot,line,tinted,ease,mix,ruler,R,W,C,Y,B})=>{
 const dest=-58-40/60,mer=-63.3
 return [
 subject(1,'navio','pesquisa','Travessia de 2011','Moana Wave'),
 globe(2,({p})=>({x:1144,y:500,r:1780+980*p,lon:-68+3*p,lat:-58.2}),(c,{u},g)=>{
   title(c,'Rumo à Antártida','Saída do Chile',u)
   mark(c,g,-70.91,-53.16,'Punta Arenas',u,-181,-15)
   trace(c,g,ORBIS.cine.way([[-70.91,-53.16],[-70.08,-53.67],[-68.6,-54.9],[-66,-55.85],[mer,-57.72]]),ease(.27,4.43,u),Y)
   tag(c,'Rota esquemática',273,799,W,30,Y)
 }),
 globe(3,({p,t:s})=>({x:1123,y:476,r:3840+11580*ease(t(3)-.1,t(4)-.3,s)+980*p,lon:mer,lat:-59}),(c,{u,t:s},g)=>{
   title(c,'Passagem de Drake','Temperatura na superfície',u,987,58)
   const a=g.point(mer,-58),b=g.point(mer,dest),d=g.point(mer,-60)
   const k=ease(t(4)+.36,e(4)-.92,s),v=ease(t(6)-.2,t(6)+2.1,s),m=ease(t(7)-.59,t(7)+1.89,s)
   const h=mix(-57.72,-58,ease(t(3),t(4),s))+(dest+58)*k
   const [x,y]=g.point(mer,h)
   fade(c,ease(t(4)-1.02,t(4)+.22,s),()=>{
     c.save();c.translate(0,-84)
     const i=93
     tinted(c,'#041527db',i,303,542,494,24)
     text(c,'TEMPERATURA',i+59,375,27,W,'Plex',500,'left',3)
     line(c,[[i+99,478],[i+99,683]],W,48)
     dot(c,i+99,695,44,W)
     const c0=k<.55?Y:C
     line(c,[[i+99,mix(490,594,k)],[i+99,695]],c0,31)
     dot(c,i+99,695,35,c0)
     for(let j=0;j<=10;j++)line(c,[[i+143,490+20*j],[i+(j%5?158:180),490+20*j]],W,3)
     text(c,'5 °C',i+207,490,63,Y,'Inter',670,'left')
     fade(c,ease(.47,.99,k),()=>text(c,'2,5 °C',i+207,594,63,C,'Inter',670,'left'))
     c.restore()
     tag(c,'58° S',x-181,a[1],Y,36,Y)
     tag(c,'5 °C',x+119,a[1],Y,34,Y)
     ruler(c,x,a[1],x,b[1],k,Y)
     fade(c,ease(.46,.95,k),()=>{
        tag(c,'58°40′ S',x-181,b[1],C,36,C)
        tag(c,'2,5 °C',x+133,b[1],C,34,C)
        tag(c,'74 km de norte a sul',x+387,(a[1]+b[1])/2,W,34,Y)
     })
   })
   fade(c,v,()=>{
     lat(c,g,-60,R)
     tag(c,'60° S',x-181,d[1],W,37)
     tag(c,'Oceano do Sul',x+298,d[1]+61,W,38)
   })
   ruler(c,x,b[1],x,d[1],m,C)
   fade(c,m,()=>tag(c,'148 km até 60° S',x+292,(b[1]+d[1])/2,W,36,C))
   beacon(c,x,y,Math.PI/2,W,1.41)
 })]
}
