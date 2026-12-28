// https://p-town.dmm.com/shops/fukui/12722。位置は初期地図の建物輪郭。外観と設備、一部の奥行きは推定。
import {hall} from './hall-kit.js'
export const info={名前:'マルハン福井店',枚:'0_0',原点:[1825,-1160],消す:[[0,0]],木:[],札:[[0,0,27]],遠く:1750}
export function keidai(T,H){
 const q=hall(T,H),{frame,sign,glass,win2,tile,sand,logo,mark,name,enter,warm,portal,plant,hvac}=q
 const F=frame(-20.94,30.33,.9861,.166,H(0,0)),{box,block}=F
 // 航空写真で東半分まで連続している屋根。南の既存建物を避ける。
 box(0,45,0,57,-2,12.1,tile,'rf')
 box(7,24,57,64,-2,10.15,'iv','gr')
 const B=block(0,0,45,57)
 B.ring(11.84,12.71,.83,'iv')
 B.ring(12.7,12.89,1.1,'al')
 for(let side=0;side<4;side++){
  const w=side%2?57:45
  B.slab(side,0,w,4.85,5.41,.67,'be')
  B.slab(side,1,w-1,9.76,10.55,.24,'st')
  B.face(side,1,w-1,.22,4.83,.06,glass,1)
  for(let i=1;i<w-1;i+=3.1)B.slab(side,i,i+.12,.21,4.9,.26,'dk')
  for(let j=0;j<6;j++){
   const x=.91+(w-1.82)*j/5
   B.slab(side,x-.74,x+.74,-.8,12.08,1.22,'iv')
   B.slab(side,x-.44,x+.44,.2,4.78,1.35,'be')
   for(let k=0;k<3;k++)B.slab(side,x-.67-k*.28,x+.67+k*.28,10.32+.48*k,10.81+.48*k,1.33,'iv')
  }
  // 正面と側面の庇下の連続照明、窓を区切る金属の縦枠
  B.slab(side,.1,w-.1,4.92,5.06,1.84,'al')
  B.face(side,.15,w-.15,4.93,5.04,1.87,warm,1)
  for(let j=1;j<5;j++){
   const x=.91+(w-1.82)*j/5
   B.slab(side,x-.26,x+.26,5.38,10.39,1.28,'iv')
   B.slab(side,x-.16,x+.16,5.4,10.15,1.31,'rf')
  }
  if(side!==2){
   B.slab(side,w*.29,w*.71,5.61,11.45,1.51,'iv')
   B.face(side,w*.31,w*.69,6.41,10.85,1.55,logo,1)
  }
  for(let j of [0,w-6.3]){
   B.slab(side,j,j+6.3,0,13.04,1.71,tile)
   B.face(side,j+.63,j+5.67,6.16,11.47,1.76,mark,1)
   B.face(side,j+.33,j+5.97,5.21,6.22,1.78,name,1)
  }
 }
 portal(F,22.5,-.95,8.2,4.32,'dk')
 for(let [u,v,a]of [[0,57,1],[45,0,-1]]){
  let [x,z]=F.P(u,v)
  const sideDoor=frame(x,z,-.166*a,.9861*a,F.y)
  portal(sideDoor,28.5,-.95,8.2,4.32,'dk')
  sideDoor.box(23.8,33.2,-2.58,.02,4.52,4.86,'al')
  for(let u of [24.1,32.9])sideDoor.box(u-.13,u+.13,-2.43,-2.17,-.2,4.54,'iv')
 }
 hvac(F,8,12.1,8)
 for(let j=0;j<8;j++)box(8+j*4.5,11+j*4.5,21,41,12.1,12.38,'al','gr')
 return q.finish()
}