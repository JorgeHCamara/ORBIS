window.sequencia=({t,e,globe,subject,title,mark,tag,fade,pin,text,geo,ease,mix,R,W,C,Y,B,line,tinted})=>[
 subject(1,'navio','brasil','Do sul do Chile','Ary Rongel'),
 globe(2,({p})=>({x:1240,y:511,r:2590+1460*p,lon:-58.4,lat:-62.08}),(c,{u},g)=>{
   title(c,'Península Antártica','Ilha Rei George',u)
   mark(c,g,-58.4,-62.08,'Ilha Rei George',u,189,-126)
   text(c,'REIVINDICAÇÕES',102,335,27,W,'Plex',500,'left',3)
   for(let [i,n] of ['Argentina','Chile','Reino Unido'].entries()){
      fade(c,ease(.14+i*.74,.71+i*.74,u),()=>tag(c,n,247,433+90*i,W,37,Y))
   }
 }),
 subject(3,'estacao','ferraz','Ilha Rei George','Comandante Ferraz',(c,{t:s})=>{
   fade(c,ease(t(4)-.41,t(4)+.5,s),()=>tag(c,'Pesquisa brasileira',299,284,W,34,C))
 }),
 globe(5,({p,t:s})=>({x:1241,y:491,r:1160-179*p,lon:-66-51*p,lat:-90,
      claims:ease(t(5)-.24,t(5)+1.5,s),unclaimed:ease(t(7)-.38,t(7)+1,s)}),(c,{t:s,u},g)=>{
    title(c,'Antártida','Terras reivindicadas',u)
    tinted(c,'#071526db',68,241,406,583,21)
    for(const [i,n] of ['Argentina','Austrália','Chile','França','Noruega','Nova Zelândia','Reino Unido'].entries()){
      fade(c,ease(i*.25,i*.25+.6,u),()=>{
        line(c,[[101,305+78*i],[122,305+78*i]],C,4)
        text(c,n,154,306+78*i,39,W,'Inter',590,'left')
      })
    }
    fade(c,ease(t(6),t(6)+1,s),()=>mark(c,g,0,-90,'Polo Sul',u,60,95))
    fade(c,ease(t(7),t(7)+.7,s),()=>mark(c,g,-120,-78,'Sem reivindicação',s,-158,-116,Y))
 }),
 globe(8,({p})=>({x:1346,y:500,r:900-149*p,lon:-116-42*p,lat:-90,claims:1,unclaimed:.8}),(c,{t:s,u},g)=>{
    title(c,'1959   /   Artigo IV','Tratado da Antártida',u,900)
    const lista=['Posições preservadas','Sem novas reivindicações','Sem ampliar as anteriores']
    fade(c,ease(t(9)-.83,t(9)-.16,s),()=>tinted(c,'#071526de',68,302,686,398,21))
    for(let [i,k] of [t(9)-.64,t(10)-.1,t(10)+2.58].entries()){
       fade(c,ease(k,k+.8,s),()=>{
         line(c,[[98,350+123*i],[98,403+123*i]],i?Y:C,6)
         text(c,lista[i],137,375+123*i,44,W,'Inter',610,'left')
       })
    }
    tag(c,'Áreas reivindicadas',1320,851,W,30,C)
 })]
