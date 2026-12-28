// https://p-town.dmm.com/shops/fukui/9011。位置は初期地図の建物輪郭。外観と設備、一部の奥行きは推定。
import {hall} from './hall-kit.js'
export const info={名前:'The Jungle 1000',枚:'0_0',原点:[1680,433],消す:[[0,0]],木:[],札:[[0,0,27]],遠く:1750}
export function keidai(T,H){
 const q=hall(T,H),{frame,sign,glass,win2,tile,sand,logo,mark,name,enter,warm,portal,plant,hvac}=q
 const F=frame(-24.2,12.2,.9998,.02,H(-24,0)),{box,block}=F
 // 黒地に金の蔓と葉を重ねた壁面。正面の色文字も個別に描画。
 const {g,R,word}=q
 R(940,595,1096,352,'#1d1d23')
 for(let i=0;i<9;i++)for(let j=0;j<3;j++){
  g.strokeStyle='#4f4852';g.lineWidth=3
  g.beginPath();g.ellipse(1000+i*122,651+j*117,43,54,0,0,7);g.stroke()
 }
 function vine(x,y,a,r,n){
  g.save();g.translate(x,y);g.rotate(a)
  g.lineWidth=2+r*.043;g.strokeStyle=n%2?'#c9a04f':'#eddfbd'
  g.beginPath();g.moveTo(0,0);g.bezierCurveTo(r*.6,-r*.42,r*1.25,r*.5,r*.83,r*.66);g.bezierCurveTo(r*.41,r*.75,r*.59,r*.31,r*.73,r*.45);g.stroke()
  if(n){vine(r*.48,-r*.09,-1.13,r*.62,n-1);vine(r*.75,r*.65,1.8,r*.52,n-1)}
  g.restore()
 }
 g.save();g.beginPath();g.rect(940,595,1096,352);g.clip()
 for(let i=0;i<4;i++)vine(960+i*277,775,-.3,185,4)
 g.restore()
 const ornament=[943,598,2033,944]
 g.save();g.translate(978,0)
 R(0,0,934,316,'#202028')
 const gr=g.createLinearGradient(0,62,0,215)
 gr.addColorStop(0,'#9bd7f0');gr.addColorStop(.46,'#fa8c96');gr.addColorStop(1,'#d52e48')
 for(let j of [7,0]){
  word('The',329+j,55+j,86,j?'#030406':'#88c9f2')
  word('Jungle',494+j,147+j,168,j?'#08050a':gr,{font:'Arial Black,Arial'})
  word('1000',480+j,264+j,112,j?'#07070b':'#fac34a')
 }
 for(let j=0;j<8;j++){
  g.fillStyle=j%2?'#719c3b':'#a9c751'
  g.beginPath();g.ellipse(133+Math.sin(j)*33,99+Math.cos(j)*44,17,70,-j,0,7);g.fill()
 }
 g.restore()
 const jungle=[981,3,1907,313]
 // 段違いの建物輪郭
 box(0,49.45,0,24.6,-1,11.9,'bk','gr')
 box(15.3,49.45,24.6,27.54,-1,11.9,'bk','gr')
 box(27.1,49.45,-2.55,.01,-1,11.9,'bk','gr')
 const a=block(0,0,49.45,24.6),b=block(27.1,-2.55,22.35,30.1)
 for(let [B,s,l]of [[a,3,24.6],[a,0,27.1],[b,0,22.35],[b,1,30.1]]){
  B.slab(s,0,l,4.83,11.92,.42,'bk')
  B.slab(s,0,l,11.91,12.1,.54,'gd')
  B.face(s,.15,l-.15,5.04,11.82,.45,ornament)
  if(B!==b||s===1)B.face(s,l*.18,l*.82,5.17,11.7,.49,jungle,1)
  B.face(s,.24,l-.24,.28,4.72,.12,win2,1)
  for(let j of [0,l-1.83]){
   B.slab(s,j,j+1.83,-.44,5,.49,'bk')
   B.face(s,j,j+1.83,.2,5,.51,[948,597,1078,941])
  }
  for(let i=0;i<l-.5;i+=3.4)B.slab(s,i,i+.28,0,4.91,.44,'bk')
 }
 block(15.3,24.6,34.15,2.94).face(2,6,28,4.58,11,.12,jungle,1)
 portal(F,13,-.61,10.3,4.32,'bk')
 portal(F,37,-3.09,9.65,4.32,'bk')
 const west=frame(-24.69,-12.4,.02,.9998,F.y)
 portal(west,12,-.64,10.4,4.31,'bk')
 for(let x of [2,6,20,24,28.5,46,48])plant(F,x,x<26?-1:-3.63)
 hvac(F,16,11.9,6)
 return q.finish()
}