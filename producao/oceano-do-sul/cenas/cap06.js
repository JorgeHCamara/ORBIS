window.sequencia=({t,e,globe,title,mark,big,tag,lat,fade,pin,text,trace,way,geo,ease,mix,R,W,C,Y,B,PI,beacon,ruler,line,tinted})=>{
 function fluxo(c,g,u,local=false){
   for(let i=0;i<(local?38:55);i++){
      const a=local?-75+(u*3.5+i*8.56)%24:-180+(u*13+i*51.98)%360
      const L=local?4:14
      const fn=q=>{
         const l=a+q*L
         const drake=Math.exp(-Math.pow((l+66)/14,2))
         const base=-56-2.9*Math.sin((l-25)*PI/90)-1.3*Math.cos(l*.093)
         const band=((i*19%37)/36-.5)
         const f=mix(base+band*5.8,-59.12+band*3.5,local?1:drake)
         return [l,f+.46*Math.cos(l*.47+band)+(local?.14*(l+66):0)]
      }
      const k=local?ease(-74,-71,a)*(1-ease(-59,-55,a)):1
      fade(c,k*(.57+.4*(i%3===2)),()=>trace(c,g,fn,.97,i%3?C:W,local?3:2.8,i%4===0))
   }
 }
 return [
 globe(1,({p})=>({x:1153,y:510,r:630+92*p,lat:-89.99,lon:28-70*p}),(c,{t:s,u},g)=>{
    title(c,'Corrente circumpolar','Em torno do gelo',u)
    text(c,'ANTÁRTIDA',g.x,g.y,29,B,'Inter',730,'center',4)
    fluxo(c,g,u)
    fade(c,ease(t(2)-.6,t(2)+.6,s),()=>{
       mark(c,g,20,-34.83,'África',s,142,29)
       mark(c,g,-67.27,-56,'América do Sul',s,-149,14)
    })
 }),
 globe(4,({p})=>({x:1151,y:494,r:1720+1170*p,lat:-61+1.45*p,lon:-66.5+2.7*p}),(c,{u,t:s},g)=>{
    title(c,'América do Sul e Antártida','Passagem de Drake',u,890,63)
    fluxo(c,g,u,true)
    const a=g.point(-67.27,-56),b=g.point(-62.2,-63.35)
    mark(c,g,-67.27,-56,'Cabo Horn',u,-151,-54)
    mark(c,g,-62.2,-63.35,'Península Antártica',u,219,95)
    const k=ease(t(6)-.26,t(6)+1.69,s)
    ruler(c,a[0],a[1],b[0],b[1],k,Y)
    big(c,'Largura aproximada','800 km',95,523,k,Y)
 }),
 globe(8,({p})=>({x:1425,y:493,r:520+p*60,lon:-55-p*24,lat:-76}),(c,{u,t:s},g)=>{
    fluxo(c,g,u)
    title(c,'Volume por segundo','A força da corrente',u)
    tinted(c,'#061526d9',67,281,793,531,21)
    text(c,'Todos os rios juntos',113,355,36,W,'Inter',620,'left')
    const k=ease(.42,1.48,u)
    tinted(c,Y,113,407,k*25,30,4)
    fade(c,k,()=>text(c,'1×',186,422,38,Y,'Inter',690,'left'))
    const f=ease(t(9)-.4,e(9)-1.13,s)
    fade(c,ease(t(9)-.59,t(9)+.08,s),()=>{
      text(c,'Passagem de Drake',113,518,36,W,'Inter',620,'left')
      for(let i=0;i<100;i++) {
        const k=ease(i-.5,i+2,f*102)
        fade(c,k,()=>tinted(c,i%5===4?'#b4eff7':C,113+i%20*33,571+Math.floor(i/20)*39,25,30,4))
      }
      fade(c,ease(.88,1,f),()=>tag(c,'Mais de 100×',640,520,C,34,C))
    })
    mark(c,g,-64,-59,'Drake',s,151,-102)
 })]
}
