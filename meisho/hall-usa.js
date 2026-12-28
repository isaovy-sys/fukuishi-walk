// https://p-town.dmm.com/shops/fukui/9004。位置は初期地図の建物輪郭。外観と設備、一部の奥行きは推定。
import {garage} from './usa-parking.js'
import {hall} from './hall-kit.js'
export const info={名前:'スーパーUSA開発店',枚:'0_0',原点:[1701.9,-2639.8],消す:[[-5.4,-33.1]],木:[],札:[],遠く:1750}
export function keidai(T,H){
 const q=hall(T,H),{frame,sign,glass,win2,tile,sand,logo,mark,name,enter,warm,portal,plant,hvac}=q
 // 駐車場・歩行帯・既存棟をそのまま利用。既存西面前に外装を重ねる。
 const l=Math.hypot(3.5,51.4),a=3.5/l,b=51.4/l,F=frame(0,0,a,b,H(23*a,23*b)),{box,block,quad}=F
 const U=sign(950,610,1068,232,'USA','#eeeae3','#bc1832',216,.74,'Arial Black,Arial')
 const wall=block(0,0,l,1)
 for(let x of [0,l-6.7]){
  box(x,x+6.7,-1.37,.05,8.94,19.97,tile)
  wall.face(0,x+.14,x+6.59,17.25,19.51,1.4,U,1)
 }
 box(0,l,-3.68,.06,19.61,20.05,'iv')
 box(0,l,-3.72,.04,20.03,20.15,'gr')
 // 格子とフィン、弧を描く青いカーテンウォール
 for(let j=0;j<5;j++){
  const u=6.68+(l-13.36)*j/5,w=(l-13.36)/5
  box(u,u+w,-.39,0,13,19.61,sand)
  box(u-.23,u+.23,-3.56,.01,13.2,19.61,'st')
  box(u-.08,u+.08,-3.61,-3.56,13.17,19.61,'rf')
 }
 for(let j=0;j<24;j++){
  const pt=i=>[6.6+(l-13.2)*i/24,-1.26-2.08*Math.sin(Math.PI*i/24)]
  const [x,z]=pt(j),[X,Z]=pt(j+1)
  for(let k=0;k<3;k++){
   const c=9.38+k*1.34
   quad([[x,c,z],[X,c,Z],[X,c+1.34,Z],[x,c+1.34,z]],[(Z-z)/1.6,0,-1],[j%8*117+2,328+k*70,j%8*117+115,395+k*70],1)
   box(x,X,z-.095,z+.095,c,c+.068,'rf')
  }
  box(x-.041,x+.041,z-.13,z+.14,9.36,13.5,'al')
 }
 box(0,l,-3.31,-3.08,6.3,9.22,'dk')
 for(let i=0;i<16;i++){
  const x=(i+.5)*l/16
  box(x-1.4,x+1.4,-3.42,-3.3,6.61,8.84,'st')
  box(x-1.28,x+1.28,-3.46,-3.4,6.71,8.72,'dk')
  box(x-1.18,x+1.18,-3.49,-3.45,6.8,8.66,'br')
  box(x-.16,x+.16,-3.76,-3.49,7.4,7.78,'bk')
  box(x-.106,x+.106,-3.79,-3.76,7.45,7.67,'be')
 }
 for(let j=-2;j<=2;j++){
  const x=l/2+j*2.33
  box(x-.71,x+.71,-4.18,-3.4,6.06,10.1,'bk')
  for(let k=0;k<13;k++)box(x-.65,x+.65,-4.235,-4.18,6.22+k*.296,6.3+k*.296,'co')
 }
 for(let j=0;j<12;j++){
  const u=j*l/12
  box(u,u+.82,-3.32,.01,-.23,6.39,sand)
  if(j===2||j===3||j===8||j===9)continue
  box(u+.85,u+l/12,-2.98,-1.43,-.2,6.36,'dk')
  box(u+.99,u+l/12-.18,-3.09,-2.98,.1,6.07,tile)
  box(u+1.08,u+l/12-.27,-3.12,-3.06,.24,5.97,'be')
 }
 for(let x of [l*.25,l*.75]){
  portal(F,x,-3.6,7.74,4.72,'bk')
  box(x-4.33,x+4.33,-5.29,-3.34,4.64,4.89,'co')
  box(x-4.31,x+4.31,-5.32,-5.27,4.78,4.86,'al')
  for(let i=-3;i<=3;i++){
   const m=x+i*1.15
   box(m-.39,m+.39,-5.08,-4.93,4.585,4.65,'wh')
  }
  for(let s of [-1,1]){
   const m=x+s*3.94
   box(m-.14,m+.14,-4.66,-4.36,-.3,4.65,'al')
   box(m-.2,m+.2,-4.73,-4.28,-.28,.52,'co')
   box(m-.08,m+.08,-4.7,-4.63,1.2,3.93,'wh')
  }
  box(x-3.65,x+3.65,-5.2,-4.16,.025,.052,'co')
  box(x-4.07,x+4.07,-4.7,-3.32,4.86,6.34,'bk')
  wall.face(0,x-3.76,x+3.76,5.02,6.16,4.73,sign(950,857,1060,89,'スーパーUSA　開発店','#282523','#fff4d4',69,.69),1)
 }
 for(let x of [1.7,6,19.5,22.1,24.7,27.3,30,32.7,45,49])plant(F,x,-4.36)
 garage(q,H)
 return q.finish()
}