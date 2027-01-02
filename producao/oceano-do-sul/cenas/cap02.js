// Ponto único no polo, duas escalas lineares e a interrupção da rota no Canadá.
window.sequencia=({t,e,chart,globe,title,mark,big,tag,lat,line,fade,pin,text,trace,geo,ease,mix,R,W,C,Y,B,PI})=>{
 const bend=s=>ease(t(3)-.4,t(4),s)-ease(t(5)+.15,t(5)+2.4,s)
 return [
 chart(1,({t:s})=>({x:1040+50*bend(s),y:492,w:1380+49*Math.sin(.24*s),k:bend(s)}),(c,{t:s,u},g)=>{
    const k=bend(s),a=g.point(-180,-90),b=g.point(0,-90)
    if(k<.01){
      const x=g.x-g.w/2,y=g.y-g.w/4
      c.strokeStyle='#e6d7b7bb';c.lineWidth=3;c.strokeRect(x,y,g.w,g.w*.5)
      for(let j=0;j<37;j++)line(c,[[x+g.w*j/36,y],[x+g.w*j/36,y-(j%3?6:13)]],W,2)
    }
    const q=ease(t(6)-.6,t(6),s)
    fade(c,1-q,()=>{
      title(c,'Projeção retangular','Polo Sul',u)
      fade(c,ease(t(2)-.1,t(2)+.5,s),()=>pin(c,a[0],a[1],s,1.27))
      fade(c,ease(t(2)+2.35,t(2)+2.91,s),()=>pin(c,b[0],b[1],s+.3,1.27))
      fade(c,ease(t(4)-.07,t(4)+.22,s)*(1-ease(t(5),t(5)+.55,s)),()=>big(c,'Distância real','0 km',113,534,1,Y))
      if(s>t(5)+1.6)geo(c,g,j=>[-180+360*j*ease(t(5)+1.6,e(5),s),-90],R,9)
    })
    fade(c,q,()=>{
       title(c,'Mesma largura','Dois paralelos',s-t(6)+.53)
       for(const [a,at,col,name] of [[-60,t(6)+.42,R,'60° S'],[0,t(6)+2.6,W,'Equador']]){
         let p=ease(at,at+1.84,s)
         lat(c,g,a,col,p,6)
         const [x,y]=g.point(-180,a)
         fade(c,p,()=>tag(c,name,x-133,y,col,31,col))
       }
    })
 }),
 globe(8,({p})=>({x:1194,y:467,r:409+29*p,lon:-122+96*p,lat:-90}), (c,{t:s,u},g)=>{
    const f=ease(t(8),e(8)-.23,s),j=ease(t(9)-.28,t(9)+.28,s)
    fade(c,1-j,()=>{
      title(c,'Globo esférico','A mesma distância',u)
      big(c,'Equador','1 volta',98,412,ease(.32,1.8,u),W,74)
      big(c,'Paralelo de 60° S','2 voltas',98,687,ease(2.25,4.5,u),R,74)
      trace(c,g,v=>[-155+360*v,-.001],f,W,7)
      trace(c,g,v=>[-155+720*v,-60],f,R,6)
    })
    fade(c,j,()=>{
      title(c,'Rumo a leste','Volta pelo mar',s-t(9)+.28)
      tag(c,'60° S',238,350,W,38)
      lat(c,g,-60,'#e8786673',1,4)
      trace(c,g,v=>[-120+360*v,-60],ease(t(9),e(9)-.15,s),R,7)
    })
 }),
 globe(10,({p})=>({x:1095,y:466,r:mix(1160,2470,p),lat:mix(71,60,p),lon:mix(-97,-83,p)}),(c,{u,t:s},g)=>{
    title(c,'Paralelo de 60° N','Por terra firme',u)
    lat(c,g,60,'#ed7855ad',1,4)
    trace(c,g,v=>[-93+15.85*v,60],ease(t(10),e(10),s),W,7)
    fade(c,ease(t(11)-.4,t(11)+.47,s),()=>{
      mark(c,g,-77.15,60,'Quebec',s,97,-122)
      const [x,y]=g.point(-97,60)
      text(c,'CANADÁ',x,y+128,43,B,'Inter',760,'center',5)
    })
 })]
}
