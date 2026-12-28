// https://p-town.dmm.com/shops/fukui/8999。位置は初期地図の建物輪郭。外観と設備、一部の奥行きは推定。
import {hall} from './hall-kit.js'
export const info={名前:'P.A.自遊時館',枚:'0_0',原点:[314,-2747],消す:[[0,0]],木:[],札:[[0,0,27]],遠く:1750}
export function keidai(T,H){
 const q=hall(T,H),{frame,sign,glass,win2,tile,sand,logo,mark,name,enter,warm,portal,plant,hvac}=q
 const F=frame(-20,14.35,.967,.255,H(0,20)),{box,block,quad}=F
 const red=sign(950,605,84,64,'','#c11837','#c11837',12,.4)
 const letters='自遊時館',colors=['#da3042','#2c9caa','#ecaf2a','#638dd0']
 q.R(1050,600,951,212,'#66676b')
 for(let j=0;j<4;j++){
  for(let [dx,dy,c]of [[5,8,'#24252a'],[0,0,colors[j]]])q.word(letters[j],1165+j*235+dx,707+dy,182,c)
 }
 const kan=[1052,602,2000,810]
 box(0,40,4,38,-2,17.5,'iv','gr')
 box(.3,39.7,1.52,4.2,-1,14.8,'co')
 block(0,1.54,40,3).face(0,.15,9.97,.05,4.18,.07,glass,1)
 box(.6,4,3,4.14,0,19.55,'iv')
 for(let h of [4.5,9.6,14.7]){
  block(0,4,40,34).ring(h,h+1.24,.34,red)
  box(4,40.4,2,4.3,h,h+1.24,red)
 }
 // 正面を弧に沿わせ、左は赤帯の回り込み、右は吹き抜け。
 for(let j=0;j<24;j++){
  const pt=i=>[40*i/24,-.05-1.68*Math.sin(i*Math.PI/24)]
  const [x,z]=pt(j),[X,Z]=pt(j+1)
  if(j<3)continue
  const panel=(a,b,o,c)=>quad([[x,a,z-o],[X,a,Z-o],[X,b,Z-o],[x,b,z-o]],[(Z-z)/1.72,0,-.97],c)
  panel(4.2,17.8,0,j<8?'iv':'co')
  for(let h of [4.38,9.48,14.58]){
   panel(h,h+1.38,.12,j<8?red:'gr')
   panel(h+1.38,h+1.49,.17,'rf')
  }
  panel(16.5,18.3,.24,'rf')
  if(j<8)panel(18.3,19.55,0,'iv')
  if(j>13&&j%2===0)box(x-.12,x+.12,z-.4,z+.2,-1,17,'rf')
 }
 for(let j=0;j<12;j++){
  let a=(j/12-1)*1.571,b=((j+1)/12-1)*1.571
  const p=(t,h,r)=>[5+r*1.25*Math.sin(t),h,3.1-r*Math.cos(t)]
  for(let h of [4.5,9.6,14.7]){
   quad([p(a,h,4.33),p(b,h,4.33),p(b,h+1.32,4.33),p(a,h+1.32,4.33)],[Math.sin(a),0,-Math.cos(a)],red)
   quad([p(a,h+1.32,4),p(b,h+1.32,4),p(b,h+5,4),p(a,h+5,4)],[Math.sin(a),0,-Math.cos(a)],'iv')
  }
 }
 box(10,22,-2.33,1,4.1,18.72,'al')
 for(let i=0;i<65;i++)box(10+i*.185,10.08+i*.185,-2.43,-2.32,4.13,18.72,'rf')
 for(let j=0;j<7;j++)box(10,22,-2.49,-2.34,4.3+j*2.23,4.38+j*2.23,'gr')
 block(10,-2.47,12,1).face(0,.89,11.1,15.55,17.86,.06,kan,1)
 box(9,23,-2,2,-1,4.16,tile)
 block(9,-2,14,4).face(0,4,10,1.34,2.76,.07,kan,1)
 portal(F,5,-.97,6.3,3.78)
 portal(F,30,-1.1,9,4)
 block(0,4,40,34).face(1,6,19,10.96,14.3,.1,kan,1)
 hvac(F,26,17.5,4)
 return q.finish()
}