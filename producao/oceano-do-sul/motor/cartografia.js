// Letreiros, trajetórias geográficas e indicações de escala na mesma projeção.
'use strict'
ORBIS.cine=(()=>{
 const {mix,ease,sat,pin,line,dot,fade,text,font,azul,marfim}=ORBIS
 const R='#fb634c',C='#7de1fa',B='#071526',W=marfim,Y='#ffcd7a'
 const {PI,sin,cos}=Math,rad=PI/180
 const t=i=>TEMPOS.sentences[i-1]?.start??TEMPOS.cues.at(-1).end
 const e=i=>TEMPOS.sentences[i-1].end
 const shot=(i,asset,params,overlay,blend=.45)=>({asset,start:i===1?0:t(i)-.29,blend,params,overlay})
 const globe=(i,f,overlay,blend)=>shot(i,'terra',o=>[o.t,f(o)],overlay,blend)
 const chart=(i,f,overlay)=>shot(i,'carta',o=>[o.t,f(o)],overlay)
 function tinted(c,color='#051321df',x=0,y=0,w=1920,h=1080,r=0){
    c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function title(c,small,big,elapsed,width=680,size=65){
    fade(c,ease(0,.46,elapsed),()=>{
      const g=c.createLinearGradient(12,16,width,330)
      g.addColorStop(0,'#041224de');g.addColorStop(.34,'#06142582');g.addColorStop(1,'#04132800')
      c.fillStyle=g;c.fillRect(0,0,1920,1080)
      c.translate(90-27*(1-ease(0,.83,elapsed)),93)
      c.shadowColor='#031328';c.shadowBlur=8
      dot(c,9,0,9,R);dot(c,9,0,3,W)
      text(c,small.toUpperCase(),35,1,25,W,'Plex',500,'left',2.5)
      text(c,big,0,61,size,W,'Serif',640,'left')
      c.font=font(size,'Serif',640)
      line(c,[[0,110],[c.measureText(big).width*ease(0,.83,elapsed),110]],'#ffe4bba6',1.5)
      line(c,[[0,110],[69,110]],R,5)
    })
 }
 function subject(i,obj,mode,small,big,more){
    return shot(i,obj,({u,p})=>[u,p,mode],(c,o,g)=>{title(c,small,big,o.u,800);more?.(c,o,g)})
 }
 function tag(c,s,x,y,col=W,sz=32,accent=R){
    c.save();c.font=font(sz,'Inter',660)
    let half=c.measureText(s).width*.5+22,h=sz*.5+14
    const cx=Math.max(half+36,Math.min(1920-half-36,x)),cy=Math.max(48,Math.min(y,868))
    tinted(c,'#071626f2',cx-half,cy-h,2*half,h*2,7)
    line(c,[[cx-half+3,cy-h+4],[cx-half+3,cy+h-4]],accent,5)
    text(c,s,cx,cy+1,sz,col,'Inter',660);c.restore()
 }
 function big(c,top,num,x,y,k=1,col=W,size=92){
    fade(c,k,()=>{
       c.shadowColor='#041224';c.shadowBlur=18
       text(c,top.toUpperCase(),x,y-66,25,col,'Plex',500,'left',2)
       text(c,num,x,y+9,size,col,'Inter',680,'left')
    })
 }
 function mark(c,g,l,a,str,u,dx=0,dy=-65,col=W){
   const [x,y,z]=g.point(l,a);if(z<0)return
   pin(c,x,y,u,.84)
   if(str){if(Math.hypot(dx,dy)>85)line(c,[[x,y],[x+dx,y+dy]],col,2)
     tag(c,str,x+dx,y+dy,col,31)}
 }
 function geo(c,g,get,color,width=4,steps=140){
   let last=false,prev=0;c.beginPath()
   for(let i=0;i<=steps;i++){
     const [x,y,z]=g.point(...get(i/steps))
     if(z<0){last=false;continue}
     if(!last||Math.abs(x-prev)>640)c.moveTo(x,y);else c.lineTo(x,y)
     last=true;prev=x
   }
   c.strokeStyle=color;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.stroke()
 }
 function lat(c,g,a,color=R,v=1,width=5){
   const get=q=>[mix(-180,180,v*q),a];geo(c,g,get,'#071728aa',width+4,300);geo(c,g,get,color,width,300)
 }
 function beacon(c,x,y,angle,col=W,s=1){
   c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s)
   c.beginPath();c.moveTo(23,0);c.lineTo(-15,-12);c.lineTo(-8,0);c.lineTo(-15,12);c.closePath()
   c.strokeStyle=B;c.lineWidth=5;c.stroke();c.fillStyle=col;c.fill();c.restore()
 }
 function trace(c,g,fn,p,col=W,w=5,arrow=true){
    if(p<=0)return
    const sub=q=>fn(q*p);geo(c,g,sub,'#001530bb',w+6,220);geo(c,g,sub,col,w,220)
    const [x,y,z]=g.point(...fn(p)),[a,b]=g.point(...fn(Math.max(0,p-.004)))
    if(arrow&&z>0)beacon(c,x,y,Math.atan2(y-b,x-a),col)
 }
 function way(points){
   return q=>{
     let f=sat(q)*(points.length-1),i=Math.min(points.length-2,Math.floor(f))
     return points[i].map((x,j)=>mix(x,points[i+1][j],f-i))
   }
 }
 function ruler(c,x,y,X,Y,v=1,col=W){
    if(v<=0)return
    const x2=mix(x,X,v),y2=mix(y,Y,v),a=Math.atan2(Y-y,X-x)
    line(c,[[x,y],[x2,y2]],B,11);line(c,[[x,y],[x2,y2]],col,5)
    for(let i=0;i<=10*v;i++){
       const h=i%5===0?16:8,k=mix(x,X,i/10),m=mix(y,Y,i/10)
       line(c,[[k-sin(a)*h,m+cos(a)*h],[k+sin(a)*h,m-cos(a)*h]],col,3)
    }
    for(let xy of [[x,y],[x2,y2]]){dot(c,...xy,10,col);dot(c,...xy,6,R)}
 }
 const mean=l=>{let i=((l+180)%360+360)%360,j=Math.floor(i);return mix(frenteMedia[j],frenteMedia[(j+1)%360],i-j)}
 function front(c,g,k=1,delta=0,width=5){
    if(!k)return
    const fn=a=>{let l=-180+360*a*k;return [l,mean(l)+delta]}
    geo(c,g,fn,'#0c466490',width+17,720)
    geo(c,g,fn,'#53d7fa62',width+11,720)
    geo(c,g,fn,C,width,720)
 }
 const divs=[[-67-16/60,-56,-66.8],[20,-34.83,-70],[146+55/60,-43.65,-67]]
 function oceans(c,g,splits=[1,1,1],trim=0,labels=true){
    for(let [i,[l,from,to]] of divs.entries()){
       if(!splits[i])continue
       let fn=q=>[l,mix(from,mix(to,-60,trim),splits[i]*q)]
       geo(c,g,fn,B,7);geo(c,g,fn,Y,3)
    }
    if(labels)for(let [word,l] of [['Atlântico',-20],['Índico',88],['Pacífico',-128]]){
       let [x,y,z]=g.point(l,-50);if(z<0)continue
       c.save();c.shadowBlur=11;c.shadowColor=B
       text(c,word,x,y,46,W,'Serif',600);c.restore()
    }
 }
 return {...ORBIS,PI,sin,cos,rad,R,C,B,W,Y,t,e,shot,globe,chart,subject,tinted,title,tag,big,mark,geo,lat,beacon,trace,way,ruler,mean,front,oceans}
})()
