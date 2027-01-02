window.sequencia=({t,e,globe,subject,title,mark,tag,big,fade,pin,text,ease,mix,R,W,C,Y,B,line,tinted,dot})=>{
 function perfil(c,u,sul){
   const h=sul?441:81,offset=sul?0:13*Math.sin(u)
   c.save()
   c.beginPath();c.roundRect(91,284,723,538,18);c.clip()
   let agua=c.createLinearGradient(0,310,0,826)
   agua.addColorStop(0,'#10a8c8');agua.addColorStop(1,'#042344')
   c.fillStyle=agua;c.fillRect(91,284,723,538)
   function faixa(y,altura,fase,col){
     c.beginPath();c.moveTo(80,837)
     for(let x=80;x<825;x+=4)c.lineTo(x,y+altura*(.48*Math.sin(x*.016+fase)+.27*Math.cos(x*.072+fase*.65)+.2*Math.sin(x*.17-3*fase)+.05*Math.cos(x*.45)))
     c.lineTo(825,837);c.closePath();c.fillStyle=col;c.fill()
   }
   if(!sul)for(let i=0;i<18;i++)faixa(366+26*i,14,.21*u+.41*i,'#092f5815')
   const gelo=c.createLinearGradient(0,284,0,284+h)
   gelo.addColorStop(0,'#fcfffd');gelo.addColorStop(.28,'#cce9f4');gelo.addColorStop(1,'#6cb4d4')
   c.fillStyle=gelo;c.fillRect(91,284,723,h+offset)
   for(let i=0;i<(sul?31:5);i++)faixa(293+i*13.9+offset,4+i*.49,2.61+i*.05-u*.07,'#fbffff0d')
   if(sul)for(let i=0;i<7;i++)faixa(707+i*18,29,.35+i*.04,['#a99e8e','#735e51','#64534a','#554942','#443c39','#403b39','#343032'][i])
   c.restore()
   const y0=286+offset,y1=(sul?686:641)+offset,y=mix(y0,y1,ease(.13,3.13,u))
   line(c,[[225,y0],[225,y]],'#06253e',10)
   line(c,[[225,y0],[225,y]],R,4);dot(c,225,y,12,R)
   if(sul){
     text(c,'GELO',478,399,27,B,'Plex',500,'center',3)
     text(c,'2.700 m',482,510,79,B,'Inter',690)
     text(c,'Rocha',482,768,40,W,'Inter',640)
   }else{
     text(c,'GELO',478,329+offset,27,B,'Plex',500,'center',3)
     text(c,'Água do mar',484,578,63,W,'Inter',630)
   }
   text(c,'Corte esquemático',99,860,26,W,'Inter',530,'left')
 }
 return [
 globe(1,({p})=>({x:1163,y:484,r:723+330*p,lon:-35-25*p,lat:-90}),(c,{u},g)=>{
   title(c,'Antártida   /   90° S','Polo Sul',u)
   mark(c,g,0,-90,'Continente',u,0,-89)
 }),
 globe(2,({p})=>({x:1170,y:482,r:1030-175*p,lon:33-29*p,lat:90}),(c,{u},g)=>{
   title(c,'Ártico   /   90° N','Polo Norte',u)
   mark(c,g,0,90,'Oceano',u,0,-89)
 }),
 ...[false,true].map(sul=>globe(sul?4:3,({p})=>({x:1382,y:521,r:548+102*p,lon:40-27*p,lat:sul?-90:90}),(c,{u},g)=>{
    title(c,'Debaixo do gelo',sul?'Polo Sul':'Polo Norte',u)
    pin(c,g.x,g.y,u,1.15);perfil(c,u,sul)
 })),
 subject(5,'estacao','polo','Polo Sul   /   Antártida','Amundsen–Scott'),
 subject(6,'estacao','marco','Polo Sul geográfico','O gelo se move',(c,{p,u,t:s},g)=>{
   const [x,y]=g.fixo,[a,b]=g.baseAntiga
   fade(c,ease(.16,.3,p),()=>{
     line(c,[[x,y],[a,b]],B,6)
     for(let i=0;i<=Math.floor(g.metros);i++){
       let X=mix(x,a,i/Math.max(.01,g.metros))
       line(c,[[X,y-9],[X,y+9]],B,4)
     }
     dot(c,x,y,10,R)
   })
   fade(c,ease(.48,.59,p),()=>tag(c,'≈ 10 m',...g.distancia,Y,39,Y))
   fade(c,ease(t(9)-.14,t(9)+.6,s),()=>tag(c,'1º de janeiro',311,292,W,37))
 })]
}
