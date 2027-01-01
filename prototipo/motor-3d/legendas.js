'use strict'
// Um único atlas de glifos e símbolos. Nenhum texto é rasterizado no laço de desenho.
window.legendasORBIS = function(){
 const sheet=document.createElement('canvas')
 sheet.width=sheet.height=2048
 const c=sheet.getContext('2d'),items={}
 const ink='#0a1c30',cream='#fff0ce',red='#d53b2c'
 let x=4,y=4,dy=0
 function icon(key,w,h,paint){
   const W=w*2,H=h*2
   if(x+W>2040){x=4;y+=dy+6;dy=0}
   if(y+H>2048)throw RangeError('Atlas de glifos')
   c.save();c.beginPath();c.rect(x,y,W,H);c.clip();c.translate(x+W/2,y+H/2);c.scale(2,2)
   c.lineJoin=c.lineCap='round';c.textBaseline='middle';c.textAlign='center'
   paint(c)
   c.restore()
   items[key]=[w,h,x/2048,y/2048,(x+W)/2048,(y+H)/2048]
   dy=Math.max(dy,H);x+=W+6
 }
 function rect(x,y,w,h,r,col){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill()}
 function dot(r,col){c.beginPath();c.arc(0,0,r,0,2*Math.PI);c.fillStyle=col;c.fill()}
 function arc(r,col,w){c.beginPath();c.arc(0,0,r,0,2*Math.PI);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
 function text(t,x,y,font,color,outline){
  c.font=font;c.fillStyle=color
  if(outline){c.strokeStyle=outline;c.lineWidth=3;c.strokeText(t,x,y)}
  c.fillText(t,x,y)
 }
 const serif='Georgia, "Times New Roman", serif',sans='Arial, sans-serif',mono='Consolas, monospace'
 for(const [id,str] of [['oi','Rio Oiapoque'],['ar','Rio Araguari']]){
  icon(id,354,94,()=>{
   c.shadowBlur=12;c.shadowColor='#07111b94';c.shadowOffsetY=6
   rect(-166,-35,332,70,8,ink)
   c.shadowBlur=0;c.shadowOffsetY=0
   rect(-165,-30,7,60,2,red)
   text(str,3,3,'bold 42px '+sans,cream)
  })
 }
 icon('br',340,102,()=>text('Brasil',0,3,'bold 78px '+serif,ink,'#f5dfbda0'))
 icon('gf',327,143,()=>{
   text('Guiana',0,-32,'bold 51px '+serif,ink,'#fae9c763')
   text('Francesa',0,21,'bold 51px '+serif,ink,'#fae9c763')
 })
 icon('ap',230,49,()=>text('A M A P Á',0,2,'bold 32px '+sans,'#482c20','#fff4dd6f'))
 icon('ocean',324,128,()=>{
   text('O C E A N O',0,-35,'23px '+mono,'#c3e2ec')
   text('Atlântico',0,20,'italic 59px '+serif,'#b5d5e1')
 })
 for(const [id,str,w] of [['hoje','HOJE',169],['proposta','PROPOSTA DA FRANÇA',398]]){
  icon(id,w,72,()=>{
   rect(-w/2+4,-30,w-8,60,6,ink)
   c.translate(-w/2+34,0);dot(11,red);dot(4,cream)
   text(str,w/2-15,2,'bold 28px '+mono,cream)
  })
 }
 icon('pin',67,67,()=>{
   c.shadowColor='#071c35';c.shadowBlur=12;c.shadowOffsetY=4;dot(21,ink)
   c.shadowBlur=0;c.shadowOffsetY=0;dot(19,cream);dot(15,red);dot(6,'#fff6ce')
 })
 icon('ring',128,128,()=>arc(58,'#ff7253',3))
 icon('tip',32,32,()=>{dot(12,cream);dot(9,red);dot(3.5,'#fff6d7')})
 icon('north',114,146,()=>{
   text('N',0,-52,'bold 25px '+mono,cream)
   c.translate(0,13)
   arc(36,'#c6dfeb97',1.5)
   for(let i=0;i<4;i++){
     c.beginPath();c.moveTo(-7,0);c.lineTo(0,-47);c.lineTo(7,0);c.fillStyle=i?cream:'#f05e4b';c.fill()
     c.beginPath();c.moveTo(0,0);c.lineTo(0,-47);c.lineTo(7,0);c.fillStyle=i?'#82aabd':'#be3022';c.fill()
     c.rotate(Math.PI/2)
   }
   dot(5,ink);dot(2.5,cream)
 })
 for(const [id,col] of [['paper',cream],['dark',ink]]){
   icon(id,12,12,()=>rect(-6,-6,12,12,1,col))
 }
 return {sheet,items}
}