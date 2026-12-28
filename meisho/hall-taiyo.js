// https://p-town.dmm.com/shops/fukui/9014。位置は初期地図の建物輪郭。外観と設備、一部の奥行きは推定。
import {hall} from './hall-kit.js'
export const info={名前:'タイヨーネオ福井店',枚:'0_0',原点:[1160,-1707],消す:[[0,0]],木:[],札:[[0,0,27]],遠く:1750}
export function keidai(T,H){
 const q=hall(T,H),{frame,sign,glass,win2,tile,sand,logo,mark,name,enter,warm,portal,plant,hvac}=q
 const F=frame(-28.2,16,1,0,H(0,16)),{box,block,quad,tri}=F
 const board=sign(950,610,1060,258,'TAIYO NEO','#212124','#f5f4ec',150,.76,'Georgia,serif')
 const sub=sign(950,880,1050,75,'PACHINKO    &    SLOT','#28282c','#fef6d9',53)
 box(.4,55.6,1,32,-1.6,14.5,'iv','al')
 box(6,49,4,30,14.5,16.18,'rf','gr')
 hvac(F,12,16.18,5)
 const B=block(.4,1,55.2,31)
 for(let s of [1,3]){
  B.face(s,1,30,.3,12.51,.08,glass,1)
  for(let j=0;j<10;j++)B.slab(s,.5+j*3.22,.66+j*3.22,0,13,.21,'al')
  B.slab(s,0,31,6.46,6.74,.23,'wh')
  B.slab(s,0,31,13,14.7,1.55,'gr')
 }
 for(let j=0;j<2;j++){
  const x=j?40:0
  B.face(0,x+.52,x+15,.2,11.92,.1,glass,1)
  for(let k=0;k<6;k++)box(x+.5+k*2.91,x+.67+k*2.91,-.14,1.1,0,12.8,'rf')
  box(x,x+16,-.28,1.1,5.4,5.72,'iv')
  for(let k=0;k<4;k++){
   const u=x+k*4
   tri([u,14.93,-1.4],[u+2,12.11,-1.4],[u+4,14.93,-1.4],[0,0,-1],'al')
   tri([u,14.93,-1.43],[u+2,12.11,-1.43],[u+2,14.93,-1.43],[0,0,-1],'rf')
  }
 }
 box(15.9,40.1,-.36,1.1,-1,13.19,'wh')
 for(let j=0;j<6;j++){
  const a=17.7+j*3.62
  box(a,a+2.08,-.42,-.3,7.55,10.6,'co')
  box(a+.1,a+1.98,-.444,-.41,7.65,10.38,'bl')
 }
 portal(F,28,-.51,17.54,5.35,'al')
 for(let j=0;j<10;j++){
  const x=18+j*2
  tri([x,6.7,-2.12],[x+1,5.4,-2.12],[x+2,6.7,-2.12],[0,0,-1],'dk')
  tri([x,5.39,-2.14],[x+1,5.39,-2.14],[x,6.7,-2.14],[0,0,-1],'br')
 }
 for(let x of [14,40]){
  box(x,x+2,-1.7,2,-1,15.6,'rf')
  for(let i=0;i<10;i++)box(x+i*.2,x+.14+i*.2,-1.76,-1.69,.15,15.42,'wh')
 }
 box(18,38,0,2.4,12.15,17.98,'co')
 const p=block(18,0,20,2.4)
 p.face(0,.2,19.8,13.74,17.82,.1,board,1);p.face(0,1,19,12.32,13.56,.1,sub,1)
 B.face(2,9,45,7,12,.1,board,1)
 for(let j of [3,10,45,52])plant(F,j,-.81)
 return q.finish()
}