// https://p-town.dmm.com/shops/fukui/13273。位置は初期地図の建物輪郭。外観と設備、一部の奥行きは推定。
import {hall} from './hall-kit.js'
export const info={名前:'マルハン福井大和田店',枚:'0_0',原点:[2369,-3626],消す:[],木:[],札:[],遠く:1750}
export function keidai(T,H){
 const q=hall(T,H),{frame,sign,glass,win2,tile,sand,logo,mark,name,enter,warm,portal,plant,hvac}=q
 // エルパ南棟の外装のみ。映画館の案内を上階に残し、元の本体と出入口を維持。
 const F=frame(-24.7,-1,.9991,.0425,H(0,1)),{box,block}=F
 const cinema=sign(950,615,1068,144,'コロナシネマ','#ece8de','#20645b',104,.67,'Arial')
 const sub=sign(950,783,1068,144,'CINEMA','#ece8de','#b9213d',99)
 const b=block(0,-3.3,49.4,3.46)
 box(0,49.4,-3.3,.05,5.42,16.95,tile,'al')
 box(-.14,49.56,-3.62,.02,16.78,17.13,'wh')
 for(let x of [1.1,46.5]){
  box(x,x+1.74,-3.74,0,-.7,17.12,'br')
  for(let k=0;k<7;k++)box(x,x+1.76,-3.81,-3.7,5+k*1.55,5.13+k*1.55,'rd')
 }
 b.face(0,4,10.7,8.77,15.33,.072,mark,1)
 b.face(0,10.8,30.2,9.97,14.12,.092,name,1)
 b.face(0,30.3,45.4,11.5,14.14,.082,cinema,1)
 b.face(0,31.2,44.8,8.48,10.87,.082,sub,1)
 b.face(0,14,25,7.53,9.56,.084,sign(1365,535,650,55,'福井大和田店','#f2eee5','#211f1f',51,.4),1)
 for(let j=0;j<9;j++){
  const x=3+j*4.84
  box(x,x+.15,-3.05,-1,.12,5.46,'co')
  b.face(0,x+.17,x+4.77,.18,5.35,-.43,win2,1)
 }
 portal(F,21,-3.14,11,4.75,'co')
 box(29,45,-3.69,-3.4,5.59,6.52,'rd')
 for(let j=0;j<19;j++){
  const x=29.6+j*.85,y=.32+j*.275
  box(x,x+.86,-4.85,-3.42,-.66,y,'gr','rf')
  box(x,x+.86,-4.96,-4.84,y,y+.84,'iv')
 }
 return q.finish()
}