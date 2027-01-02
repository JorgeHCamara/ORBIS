'use strict';
(async()=>{
 const shots=window.sequencia(ORBIS.cine)
 shots.at(-1).holdAt=TEMPOS.cues.at(-1).end
 const api=await ORBIS.engine(document.querySelector('canvas'),TEMPOS,TEXTURA,ORBIS.objetos,shots)
 window.orbis=api;window.orbisReady=true
 if(!location.search.includes('ensaio')){
   const start=performance.now()
   function loop(ms){api.draw(((ms-start)/1000)%api.duration);requestAnimationFrame(loop)}
   requestAnimationFrame(loop)
 }
})()
