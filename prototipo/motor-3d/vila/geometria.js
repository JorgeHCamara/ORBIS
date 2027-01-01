'use strict'
// Posição, normal plana e pigmento por vértice. +Y para cima, +Z para a câmera.
window.geometriaORBIS=function(){
  let raw=new Float32Array(27*32768),used=0
  const cache=new Map(),p=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
  const sub=(a,b)=>a.map((x,i)=>x-b[i])
  const unit=v=>{let l=Math.hypot(...v)||1;return v.map(x=>x/l)}
  const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x]
  let tr=[0,0,0,1,1,0]
  function place(x=0,y=0,z=0,scale=1,yaw=0){tr=[x,y,z,scale,Math.cos(yaw),Math.sin(yaw)]}
  function emit(v,n,c){
    const [x,y,z,s,C,S]=tr
    raw[used++]=x+s*(C*v[0]+S*v[2]);raw[used++]=y+s*v[1];raw[used++]=z+s*(C*v[2]-S*v[0])
    raw[used++]=C*n[0]+S*n[2];raw[used++]=n[1];raw[used++]=C*n[2]-S*n[0]
    raw[used++]=c[0];raw[used++]=c[1];raw[used++]=c[2]
  }
  function tri(a,b,c,color){
    if(used+27>raw.length){let a2=new Float32Array(raw.length*2);a2.set(raw);raw=a2}
    let rgb=cache.get(color)
    if(!rgb){
      const s=parseInt(color.slice(1),16)
      rgb=[(s>>16&255)/255,(s>>8&255)/255,(s&255)/255]
      cache.set(color,rgb)
    }
    const n=unit(cross(sub(b,a),sub(c,a)))
    emit(a,n,rgb);emit(b,n,rgb);emit(c,n,rgb)
  }
  function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col)}
  function box(x,y,z,w,h,d,col){
    let a=x-w/2,b=x+w/2,c=y-h/2,e=y+h/2,i=z-d/2,j=z+d/2
    let A=[a,c,i],B=[b,c,i],C=[b,e,i],D=[a,e,i],E=[a,c,j],F=[b,c,j],G=[b,e,j],H=[a,e,j]
    quad(D,C,B,A,col);quad(E,F,G,H,col);quad(A,E,H,D,col)
    quad(B,C,G,F,col);quad(A,B,F,E,col);quad(D,H,G,C,col)
  }
  function rod(a,b,r,col,n=8,r2=r){
    const t=unit(sub(b,a)),u=unit(cross(t,Math.abs(t[1])<.9?[0,1,0]:[1,0,0])),v=cross(t,u)
    let s,e
    for(let j=0;j<=n;j++){
      const k=(j%n)*6.28318530718/n,C=Math.cos(k),S=Math.sin(k)
      const off=u.map((x,i)=>x*C+v[i]*S),q=a.map((x,i)=>x+off[i]*r),h=b.map((x,i)=>x+off[i]*r2)
      if(j){quad(s,q,h,e,col);tri(a,q,s,col);if(r2)tri(b,e,h,col)}
      s=q;e=h
    }
  }
  function finish(){return raw.subarray(0,used)}
  return {place,tri,quad,box,rod,finish,p}
}