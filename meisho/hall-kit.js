// 写真は外観の参照のみ。各店の階高・裏面・設備は推定。店ごとに絵をまとめて描画。
import {shop} from './tsuruga-shopkit.js'
export function hall(T,H){
 const q=shop(T,H),{win,sign,R,g,word}=q
 const glass=win(0,0,936,320,{nx:10,ny:3,fr:'#262930',cur:.13,on:.58,t:5,b:4})
 const win2=win(0,326,936,213,{nx:8,ny:2,fr:'#88949e',cur:.03,on:.38,t:3,b:3})
 const stone=(x,y,w,h,n,m,c,b)=>{
  R(x,y,w,h,b)
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)R(x+i*w/n+1,y+j*h/m+1,w/n-2,h/m-2,c[Math.floor(q.rnd()*c.length)])
  return [x+1,y+1,x+w-1,y+h-1]
 }
 const tile=stone(0,549,512,392,9,7,['#eee9dc','#f2eee4','#ebe8dc'],'#aca79e')
 const sand=stone(520,550,412,392,6,8,['#967663','#866957','#806452'],'#635044')
 const logo=sign(950,0,1080,240,'MARUHAN','#f1ede5','#c42121',193,.6,'Arial Black,Arial')
 const mark=[952,252,1292,583]
 // 丸い二つの山と斜めの切り込み
 R(950,250,344,335,'#f3efe6')
 g.fillStyle='#c61822';g.beginPath();g.moveTo(970,548);g.lineTo(988,340);g.bezierCurveTo(993,258,1094,249,1118,334);g.bezierCurveTo(1151,247,1248,258,1254,340);g.lineTo(1277,548);g.lineTo(1174,548);g.lineTo(1156,454);g.lineTo(1123,541);g.lineTo(1086,454);g.lineTo(1073,548);g.fill()
 q.e.drawImage(g.canvas,950,250,344,335,950,250,344,335)
 const name=sign(1310,250,712,114,'MARUHAN','#f2eee5','#211f1f',103,.5,'Arial Black,Arial')
 const enter=sign(1310,380,710,85,'E N T R A N C E','#242525','#fff6d6',59,.85)
 const warm=sign(1310,475,710,52,'','#fff5d7','#ffe4b7',12,1)
 function portal(f,c,d,w,h=4.35,trim='co'){
  const {box,block}=f,l=c-w/2
  box(l,l+w,d,d+.42,-.28,h,trim)
  const B=block(l,d,w,.42)
  B.face(0,.16,w-.16,.04,h-.21,.031,glass,1)
  B.face(0,w*.24,w*.76,h-.67,h-.21,.11,enter,1)
  for(let j=0;j<=8;j++)box(l+j*w/8-.05,l+j*w/8+.05,d-.095,d,0,h,trim)
  for(let k of [1.05,1.22,h-.72])box(l,l+w,d-.13,d,k,k+.045,'rf')
  // 風除室の両引き戸。暗い反射は既存の窓の絵を再利用し、動的反射は増やさない。
  const half=Math.min(w*.245,2.32),dh=Math.min(2.8,h-.84)
  box(c-half-.09,c+half+.09,d-.32,d-.12,dh-.14,dh+.08,'al')
  box(c-.18,c+.18,d-.365,d-.32,dh-.1,dh+.014,'bk')
  box(c-half,c+half,d-.89,d-.13,.012,.033,'co')
  for(const s of [-1,1]){
   const u=c+s*half
   const m=w/2+s*half*.5
   B.face(0,m-half*.5,m+half*.5,.04,dh-.14,.18,win2,1)
   box(u-.058,u+.058,d-.28,d-.13,.02,dh,'al')
   B.face(0,m-half*.48,m+half*.48,1.04,1.14,.216,'iv')
   B.face(0,m-.12,m+.12,1.24,1.34,.221,'bl')
   const edge=w/2+s*(half+.52)
   B.face(0,edge-.32,edge+.32,.94,1.93,.152,'al')
   B.face(0,edge-.27,edge+.27,1,1.87,.158,'iv')
   B.face(0,edge-.27,edge+.27,1.71,1.87,.163,s===1?'rd':'bl')
   for(let j=0;j<4;j++)B.face(0,edge-.19,edge+.19,1.16+j*.113,1.192+j*.113,.166,'gr')
  }
  box(c-.032,c+.032,d-.24,d-.18,.02,dh-.14,'al')
  box(l-.52,l+w+.52,d-1.42,d+.1,h-.04,h+.28,trim,'gr')
  B.face(0,.16,w-.16,h+.03,h+.12,1.43,warm,1)
  for(let s of [-1,1]){
   const u=c+s*(w/2+.26)
   box(u-.1,u+.1,d-1.33,d-1.1,-.6,h,trim)
   box(u-.18,u+.18,d-1.42,d-1.02,-.6,.44,'gr')
  }
 }
 function plant(f,u,v,h=0){
  f.round(u,v,[[.42,h-.4],[.61,h+.52],[.02,h+.54]],10,'gr')
  f.round(u,v,[[.3,h+.45],[.74,h+.72],[.72,h+1.24],[.49,h+1.64],[0,h+1.78]],12,[2035,6,2045,27])
 }
 R(2032,2,16,32,'#41563a')
 function hvac(f,x,z,n){
  for(let j=0;j<n;j++){
   let a=x+j*2.8
   f.box(a,a+2.45,6,9,z,z+1.16,'al','rf')
   for(let t of [.69,1.74])f.round(a+t,7.5,[[.46,z+1.15],[.46,z+1.25],[0,z+1.25]],10,'co')
   for(let i=0;i<4;i++)f.box(a+.1,a+2.35,5.94,6,z+.17+i*.22,z+.26+i*.22,'gr')
  }
 }
 return {...q,glass,win2,tile,sand,logo,mark,name,enter,warm,portal,plant,hvac}
}