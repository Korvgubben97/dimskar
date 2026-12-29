/* ========== PIXELKONST: allt ritas i kod, inga bildfiler ========== */
const INK='#173038';
function spr(w,h,f,line=1){
  const c=document.createElement('canvas');c.width=w+2;c.height=h+2;const g=c.getContext('2d');g.translate(1,1);
  const q={r(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);return q},p(c,...a){g.fillStyle=c;for(let i=0;i<a.length;i+=2)g.fillRect(a[i],a[i+1],1,1);return q},
    e(x,y,a,b,c){g.fillStyle=c;for(let j=-ceil(b);j<=b;j++)for(let i=-ceil(a);i<=a;i++)if((i/a)**2+(j/b)**2<=1.02)g.fillRect(round(x+i),round(y+j),1,1);return q},
    t(...a){g.fillStyle=a.pop();const[ax,ay,bx,by,cx,cy]=a,x0=floor(min(ax,bx,cx)),x1=ceil(max(ax,bx,cx)),y0=floor(min(ay,by,cy)),y1=ceil(max(ay,by,cy)),s=(x1,y1,x2,y2,x,y)=>(x2-x1)*(y-y1)-(y2-y1)*(x-x1);
      for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const A=s(ax,ay,bx,by,x+.5,y+.5),B=s(bx,by,cx,cy,x+.5,y+.5),C=s(cx,cy,ax,ay,x+.5,y+.5);if((A>=0&&B>=0&&C>=0)||(A<=0&&B<=0&&C<=0))g.fillRect(x,y,1,1)}return q},
    x(x,y,w,h){g.clearRect(x,y,w,h);return q},on(){g.globalCompositeOperation='source-atop';return q},off(){g.globalCompositeOperation='source-over';return q}};
  f(q);g.globalCompositeOperation='source-over';
  if(line){const W=w+2,H=h+2,d=g.getImageData(0,0,W,H).data,a=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&d[(y*W+x)*4+3]>100;g.setTransform(1,0,0,1,0,0);g.fillStyle=INK;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!a(x,y)&&(a(x-1,y)||a(x+1,y)||a(x,y-1)||a(x,y+1)))g.fillRect(x,y,1,1)}
  return c;
}
const tint=(s,col)=>{const c=document.createElement('canvas');c.width=s.width;c.height=s.height;const g=c.getContext('2d');g.drawImage(s,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,c.width,c.height);return c};
const rock=(a,b,c,f)=>spr(16,14,q=>{q.e(8,9,7.4,4.6,a).e(6,7,5,4.6,a).on().e(5,5,4.5,3.4,b).e(5,3.6,2.6,1.4,c).r(0,12,16,2,'#00000026');f?.(q)});
const S={
 bjork:spr(24,32,q=>q.r(10,15,4,16,'#f2efe4').r(13,15,1,16,'#c9ccc4').p(INK,10,19,11,19,12,24,13,24,10,27,11,22).e(12,10,10,8,'#4f9a52').e(7,13,6,4.5,'#4f9a52').e(17,14,6,4,'#4f9a52').on().e(9,8,8,6,'#79bd57').e(7,5,5,3,'#aada6a').p('#f0d85a',15,7,18,12,5,14,12,15,20,9)),
 tall:spr(22,36,q=>q.r(9,27,4,8,'#7a4b34').r(12,27,1,8,'#5a3526').t(11,12,0,29,22,29,'#1f5d55').t(11,5,2,21,20,21,'#287063').t(11,-1,4,12,18,12,'#33856f').on().t(8,14,1,29,8,29,'#2f7c68').t(8,6,3,21,8,21,'#3c9478').t(9,0,5,12,9,12,'#58b08a').p('#a8623c',14,18,6,25,16,26)),
 granit:rock('#8f7f8c','#b9a3a4','#e2c9c0',q=>q.p('#6d6070',10,8,11,9,4,9,12,11)),
 jarn:rock('#6b5a68','#8a7784','#aa97a0',q=>q.e(5,7,1.6,1.4,'#d4703c').e(10,9,2,1.4,'#e88a4a').e(9,5,1,1,'#d4703c').p('#ffc08a',5,6,10,8)),
 kolb:rock('#4f5563','#6d7484','#8b93a3',q=>q.e(5,7,2,1.6,'#20242f').e(11,9,2.2,1.5,'#20242f').p('#7c86a0',5,6,11,8)),
 barn:rock('#7b6a74','#9c8a8d','#c0aeab',q=>q.e(6,7,2.6,2.2,'#e8921d').e(11,10,1.8,1.5,'#e8921d').p('#ffe08a',5,6,6,6,10,9)),
 /* kantareller i mossan på Trollö */
 svamp:spr(14,12,q=>{q.e(7,9,6.4,2.6,'#4f8a3f').p('#6aa04e',2,9,11,10);for(const[x,y,s]of[[4,6,1],[9,5,1.2],[7,8,.8]]){q.r(x,y+1,1+(s>1?1:0),3,'#e8a838').e(x+.5,y,2.6*s,1.4*s,'#f0b840').p('#ffd870',x-1,y-1,x,y-1).p('#c88420',x-2+round(s),y+1)}q.p('#e8e0d0',12,8,12,7).r(11,6,3,1,'#c8452f')}),
 lingon:spr(14,12,q=>q.e(7,7,6.4,4.4,'#2f7a4c').on().e(5,5,4.5,2.5,'#4f9f5c').p('#e23b3b',4,6,7,8,10,6,11,9,3,9,7,4).p('#ffb0a6',4,5,10,5)),
 vass:spr(14,20,q=>{for(const[x,h]of[[2,11],[5,16],[8,13],[11,17]])q.r(x,20-h,1,h,'#8fa04a').r(x-1,20-h-1,2,5,'#8a5a34');q.r(3,12,1,8,'#b7c267').r(9,10,1,10,'#b7c267')}),
 sand:spr(16,10,q=>q.t(8,0,-1,10,17,10,'#d3a95c').on().t(6,1,0,10,7,10,'#eccb85').p('#a87f3c',9,6,11,8,12,7)),
 ljung:spr(8,6,q=>q.p('#b05c9c',1,1,3,0,5,1,6,3,2,3,4,2).p('#4a7d56',1,3,3,3,4,4,5,4,2,5,6,5),0),
 vedbod:spr(30,24,q=>{q.r(2,8,3,16,'#7a4b34').r(25,8,3,16,'#7a4b34').r(0,5,30,5,'#5f8a45').r(0,5,30,1,'#86ad5c').r(0,9,30,1,'#3f6332');for(const[x,y]of[[8,20],[14,20],[20,20],[11,15],[17,15],[14,11]])q.e(x,y,3,3,'#c98a52').p('#8f5a36',x,y).p('#e6b075',x-1,y-2)}),
 stenbod:spr(30,24,q=>q.e(15,17,13,7,'#9a9496').on().e(11,14,8,4,'#b3adae').r(0,22,30,2,'#7d7779').off().t(0,13,15,2,30,13,'#7a5a46').t(4,13,15,5,26,13,'#94705a').r(12,16,6,8,'#4a3030').r(21,15,1,6,'#8f5a36').r(19,14,5,2,'#a9b7bd').p('#c9d3d8',6,18,9,20,23,19)),
 /* runverkstad: stenhus med lysande runor där järnträlarna vaknar */
 runverk:spr(30,24,q=>{q.r(1,11,28,13,'#8f8a90');for(const[x,y]of[[3,14],[9,19],[20,13],[25,20],[16,21]])q.r(x,y,3,1,'#76717a');q.t(0,12,15,1,30,12,'#4a4458').t(4,12,15,4,26,12,'#5d5670').r(22,2,4,8,'#6b6570').r(22,2,4,1,'#8f8a90').r(12,15,6,9,'#2a2036').r(13,16,4,1,'#6fe0ff')
   .r(5,14,1,6,'#6fe0ff').p('#6fe0ff',6,15,4,17,6,18).r(24,14,1,6,'#6fe0ff').p('#6fe0ff',23,15,25,16,23,18).p('#d6fbff',5,14,24,14,23,0,24,1,25,0)}),
 /* bikupa: en halmkupa på en pall. Med honung droppar det guld */
 bikupa:[0,1].map(n=>spr(16,18,q=>{q.r(7,12,2,6,'#8f5a36').r(3,16,10,2,'#8f5a36');q.e(8,8,6.5,5.5,'#d9a441').r(2,8,13,5,'#d9a441').on();for(const y of[4,7,10])q.r(0,y,16,1,'#b07a2a');q.r(4,2,3,1,'#f0c870').off().r(7,10,3,3,'#4a3030');if(n)q.r(9,12,1,3,'#ffb300').p('#ffe36b',9,15,3,13).p('#ffb300',3,12);q.p('#2a2036',13,2,1,5).p('#ffe36b',14,2,2,5)})),
 /* utkikstorn: ett högt torn av trä med plattform och flagga */
 utkikstorn:spr(30,46,q=>{q.r(5,16,3,30,'#8f5a36').r(22,16,3,30,'#8f5a36');for(let y=18;y<44;y+=9)for(let i=0;i<14;i++)q.p('#a86d40',8+i,y+i*.5|0,21-i,y+i*.5|0);q.r(1,14,28,4,'#a86d40').r(1,17,28,1,'#7a4b34').r(2,9,1,5,'#8f5a36').r(27,9,1,5,'#8f5a36').r(2,9,26,1,'#8f5a36')
   .t(0,10,15,3,30,10,'#7a3b2e').t(5,10,15,5,25,10,'#94503c').r(14,0,1,4,'#5a3526').r(15,0,6,3,'#c8452f')}),
 /* förrådshus: ett härbre av timmer på stolpar med torvtak, säckar och tunnor vid dörren */
 forrad:spr(30,28,q=>{q.r(4,21,3,7,'#5a3526').r(23,21,3,7,'#5a3526').r(13,21,3,7,'#5a3526').r(3,20,24,2,'#a9a3a5');q.r(3,10,24,10,'#8f5a36');for(let y=12;y<20;y+=3)q.r(3,y,24,1,'#6b3f2a');
   q.t(0,11,15,1,30,11,'#4f6b3c').t(4,11,15,3,26,11,'#6a8a4e').r(12,13,6,7,'#3a2a2a').r(14,15,2,1,'#d9a441').r(14,22,2,6,'#7a4b34').r(13,24,4,1,'#7a4b34').r(13,26,4,1,'#7a4b34')
   .e(25,25,3,3,'#a86d40').r(22,24,6,1,'#5a3526').e(5,25,3,3,'#e6dcc0').p('#b9a37a',5,23,4,26)}),
 /* bastu: en låg timmerstuga med ånga ur skorstenen */
 bastu:spr(30,24,q=>{q.r(1,12,28,12,'#7a4b34');for(let y=14;y<24;y+=3)q.r(1,y,28,1,'#5a3526');q.t(0,13,15,3,30,13,'#4f6b3c').t(5,13,15,5,25,13,'#6a8a4e').r(21,3,3,7,'#8f8a90').r(12,16,5,8,'#3a2a2a').r(20,16,4,3,'#ffcf7a').r(20,16,4,1,'#5a3526').p('#e8eeee',21,1,23,0,22,-1)}),
 /* järnträl: en vikingarobot av stål och rostig koppar. Hornhjälm, flätat skägg, lysande blå ögon och runor.
    Bild 0 och 1 är steg, bild 2 är ett yxhugg */
 tral:[0,1,2].map(f=>spr(16,20,q=>{const hugg=f==2;
   q.r(f==1?5:4,16,3,4,'#5a646e').r(f==1?8:9,16,3,4,'#5a646e').r(f==1?5:4,19,3,1,'#3e464e').r(f==1?8:9,19,3,1,'#3e464e')
    .r(4,9,8,6,'#9a5f36').r(4,9,8,1,'#b87848').p('#7a4426',5,12,10,13,6,14).r(4,14,8,1,'#5a3526').p('#e0a93a',8,14).r(5,15,6,1,'#8f6a48').p('#6b4a30',6,15,9,15)
    .e(3,10,2,1.5,'#8a96a0').e(12,10,2,1.5,'#8a96a0').p('#6fe0ff',3,10,12,10).p('#c9d3d8',2,9,11,9)
    .r(1,11,2,4,'#6b7680').p('#6fe0ff',1,12).r(1,15,2,1,'#3e464e');
   if(hugg)q.r(13,4,2,6,'#6b7680').p('#6fe0ff',14,6).r(13,3,2,1,'#3e464e').r(14,0,1,5,'#8f5a36').r(11,0,3,4,'#c9d3d8').r(12,1,2,2,'#9aa6ae').p('#f6ffff',11,0,11,1,11,2,11,3);
   else q.r(13,11,2,4,'#6b7680').p('#6fe0ff',14,12).r(13,15,2,1,'#3e464e');
   q.r(5,1,6,4,'#9aa6ae').r(6,1,3,1,'#c9d3d8').r(4,4,8,1,'#b8864a').p('#e0a93a',8,4).r(7,0,2,1,'#9aa6ae')
    .p('#e6dcc0',3,3,2,2,2,1,1,0,12,3,13,2,13,1,14,0)
    .r(5,5,6,3,'#6b7680').p('#6fe0ff',6,6,9,6).p('#d6fbff',6,6)
    .r(5,7,6,3,'#d8b878').r(6,10,1,3,'#d8b878').r(9,10,1,3,'#d8b878').p('#b8985a',6,11,9,11,7,8,8,9).p('#8f6a48',6,13,9,13)})),
 langhus:spr(30,24,q=>{q.r(1,12,28,12,'#a86d40');for(let x=3;x<28;x+=4)q.r(x,12,1,12,'#8f5a36');q.e(15,11,15,6,'#5f8a45').r(0,11,30,1,'#3f6332').on().e(13,8,10,2.5,'#86ad5c').off().r(13,16,4,8,'#4a3030').r(13,16,4,1,'#e0a93a').p('#f6ead0',0,7,1,6,29,7,28,6).p('#ffd28a',7,17,8,17,22,17,23,17)}),
 slojd:spr(30,24,q=>q.r(2,12,4,12,'#7a4b34').r(24,12,4,12,'#7a4b34').r(0,8,30,6,'#c98a52').r(0,8,30,2,'#e6b075').r(0,13,30,1,'#8f5a36').r(4,3,9,3,'#a9b7bd').r(12,2,3,5,'#8f5a36').r(19,1,2,7,'#8f5a36').r(17,0,6,3,'#8b9aa3').r(9,16,12,6,'#a86d40')),
 assja:spr(30,32,q=>q.r(19,0,8,12,'#8f7f8c').r(19,0,8,3,'#b9a3a4').e(15,20,15,11,'#8f7f8c').r(0,20,30,12,'#8f7f8c').on().e(11,16,11,8,'#b9a3a4').r(0,26,30,1,'#6d6070').r(5,20,1,6,'#6d6070').r(25,21,1,5,'#6d6070').e(15,27,6,6,'#2b1d27').e(15,29,4.5,4,'#e8652b').e(15,30,3,2.4,'#ffd257')),
 bod:spr(32,34,q=>{q.r(3,14,26,20,'#b8402c').r(3,14,2,20,'#f2efe4').r(27,14,2,20,'#f2efe4').r(8,18,16,8,'#2c2230').r(7,26,18,3,'#f2efe4').r(11,21,4,4,'#f6bd2e').r(17,22,4,3,'#79bd57').t(16,0,-2,12,34,12,'#3c5a66');for(let i=0;i<8;i++)q.r(i*4,11,4,5,i%2?'#f2efe4':'#f6bd2e');q.r(0,15,32,1,'#c9a13a')}),
 rokeri:spr(28,34,q=>q.r(4,14,20,20,'#8f5a36').r(4,14,1,20,'#f2efe4').t(14,2,0,16,28,16,'#4b6b54').on().r(8,14,1,20,'#714427').r(13,14,1,20,'#714427').r(19,14,1,20,'#714427').off().r(10,21,8,13,'#3a2430').r(11,24,6,2,'#8fb7c4').r(11,28,6,2,'#8fb7c4').r(19,2,4,7,'#6d6070')),
 odl:[0,1,2].map(n=>spr(16,14,q=>{q.r(0,5,16,9,'#8f5a36').r(1,6,14,6,'#4a3030').r(1,8,14,1,'#5f4040');for(const x of[3,8,12]){if(n>0)q.r(x,5-n,1,3+n,'#4f9a52').r(x-1,4-n,3,2,'#79bd57');if(n>1)q.p('#fff',x,2).p('#f6bd2e',x,3)}})),
 nat:[0,1].map(n=>spr(16,16,q=>{q.r(1,2,2,14,'#8f5a36').r(13,2,2,14,'#8f5a36');for(let i=0;i<10;i++)q.p('#e6dcc0',3+i,5,3+i,12,3+i,5+i%8,12-i,5+i%8);q.e(5,4,1.5,1.5,'#c8452f').e(11,4,1.5,1.5,'#c8452f');if(n)q.e(8,9,3.5,1.8,'#9fd0dc').p('#173038',6,9)})),
 lykta:spr(10,24,q=>q.r(4,9,2,15,'#5a4a52').r(2,22,6,2,'#8f7f8c').r(1,2,8,8,'#5a4a52').r(2,3,6,6,'#ffd65c').r(3,4,3,3,'#fff3c0').r(3,0,4,2,'#c8452f')),
 skylt:spr(18,18,q=>q.r(8,9,3,9,'#7a4b34').r(0,1,18,10,'#c98a52').r(0,1,18,2,'#e6b075').r(3,5,12,1,'#7a4b34').r(3,8,8,1,'#7a4b34')),
 kista:[0,1].map(o=>spr(16,14,q=>{q.r(0,5,16,9,'#a86d40').r(0,9,16,1,'#5a3526');o?q.r(1,0,14,5,'#8f5a36').r(1,5,14,2,'#2c2230'):q.r(0,2,16,5,'#c98a52').r(1,1,14,1,'#e6b075').r(7,7,3,4,'#f6bd2e');q.r(2,o?6:2,2,o?8:12,'#f6bd2e').r(12,o?6:2,2,o?8:12,'#f6bd2e')})),
 grotta:spr(44,34,q=>q.e(22,22,22,16,'#6b5a68').e(13,14,10,11,'#6b5a68').e(30,15,11,12,'#6b5a68').on().e(13,11,9,8,'#8a7784').e(29,11,9,7,'#8a7784').e(12,7,5,3,'#aa97a0').r(0,33,44,1,'#4f4250').off().e(22,27,9,11,'#1d1424').r(13,27,19,7,'#1d1424').t(16,16,19,16,17,21,'#e2c9c0').t(25,16,28,16,27,21,'#e2c9c0')),
 runa:[0,1,2,3].map(n=>[0,1].map(l=>spr(14,20,q=>{q.r(1,4,12,16,'#8f7f8c').e(7,5,6,5,'#8f7f8c').on().r(1,0,4,20,'#b9a3a4').off();const c=l?'#ffe36b':'#463947';
   [()=>q.t(7,5,3,13,11,13,c),()=>q.e(7,9,3,3,c),()=>q.r(4,6,7,7,c),()=>q.p(c,4,6,5,7,6,8,7,9,8,10,9,11,10,12,10,6,9,7,8,8,6,10,5,11,4,12)][n]()}))),
 fyr:[0,1].map(l=>spr(40,78,q=>{q.r(2,66,36,12,'#8f7f8c').r(2,66,36,3,'#b9a3a4');for(let i=0;i<46;i++){const w=20-floor(i/46*-8);q.r(20-floor(w/2),20+i,w,1,(floor(i/10)%2)?'#f2efe4':'#c8452f')}q.on().r(26,20,14,46,'#00000022').off().r(8,17,24,4,'#3c5a66').r(12,5,16,12,l?'#fff3a0':'#2f4650').r(12,5,2,12,'#3c5a66').r(26,5,2,12,'#3c5a66').r(19,5,2,12,'#3c5a66').t(20,-3,10,6,30,6,'#3c5a66').r(16,56,8,10,'#3a2430').r(18,34,4,5,'#3a2430');if(!l)q.p('#3a2430',14,28,15,29,15,30,16,31,25,44,24,45,24,46)})),
 skal:[0,1].map(l=>spr(14,16,q=>{q.r(5,9,4,7,'#6d6070').r(1,6,12,4,'#8f7f8c').r(1,6,12,1,'#b9a3a4');if(l)q.t(7,-2,2,7,12,7,'#e8652b').t(7,1,4,7,10,7,'#ffd257')})),
 grind:spr(16,20,q=>{q.r(0,2,16,3,'#6d6070').r(0,14,16,3,'#6d6070');for(let i=1;i<16;i+=4)q.r(i,0,2,20,'#a9b7bd')}),
 ut:spr(16,16,q=>q.r(2,0,12,16,'#bfe6ef').r(4,0,8,16,'#eafaff'),0),
 krabba:[0,1].map(f=>spr(18,12,q=>q.p('#a8341f',1,9+f,2,10,4,11-f,13,11-f,15,10,16,9+f).e(9,7,6.4,3.8,'#e0603a').on().e(8,5,5,2,'#f58a5c').off().e(2,3+f,2,1.8,'#e0603a').e(15,4-f,2,1.8,'#e0603a').r(6,1,1,3,'#e0603a').r(11,1,1,3,'#e0603a').p('#fff',6,0,11,0).p(INK,7,7,10,7))),
 dimling:[0,1].map(f=>spr(16,18,q=>q.e(8,7,6.5,6.5,'#cfe4ea').r(2,7,13,8,'#cfe4ea').t(2,15,5,15,3,18,'#cfe4ea').t(6+f,15,10+f,15,8,18,'#cfe4ea').t(11,15,15,15,13,18,'#cfe4ea').on().e(6,5,4,4,'#f4fcff').r(11,5,5,12,'#a5c4d4').off().e(5,8,1.2,1.8,'#3b2a6b').e(10,8,1.2,1.8,'#3b2a6b').r(7,11+f,2,2,'#3b2a6b'))),
 fladdra:[0,1].map(f=>spr(20,12,q=>(f?q.t(8,6,0,0,2,8,'#5b4480').t(12,6,20,0,18,8,'#5b4480'):q.t(8,5,0,11,4,4,'#5b4480').t(12,5,20,11,16,4,'#5b4480')).e(10,6,3.4,3.6,'#7a5ea8').p('#5b4480',8,2,12,2,8,1,12,1).p('#ffe36b',9,5,11,5))),
 boss:[0,1].map(f=>spr(52,36,q=>q.r(8,30+f,3,5,'#7d2a3e').r(15,32-f,3,4,'#7d2a3e').r(34,32-f,3,4,'#7d2a3e').r(41,30+f,3,5,'#7d2a3e').e(26,23,17,11,'#b0405a').on().e(24,18,14,7,'#d4637a').off().e(26,14,12,9,'#6b5a68').on().e(24,11,9,5,'#8a7784').off().t(18,8,22,6,18,1,'#e2c9c0').t(30,6,34,9,35,1,'#e2c9c0').e(6,12+f*2,6,6,'#b0405a').e(46,14-f*2,6,6,'#b0405a').r(5,7+f*2,3,6,INK).r(45,9-f*2,3,6,INK).e(20,23,2.5,2.5,'#fff').e(32,23,2.5,2.5,'#fff').p(INK,20,23,21,23,32,23,33,23,20,24,32,24).r(21,28,11,2,INK))),
 bubbla:spr(7,7,q=>q.e(3,3,3,3,'#8fd3e6').p('#fff',2,1,1,2)),
 moln:[0,1].map(l=>spr(26,15,q=>{const a=l?'#e8fbff':'#8fa2b8',b=l?'#ffffff':'#b9c8d6',c=l?'#8fd3e6':'#66788f';q.e(8,9,7,5,a).e(17,9,8,5,a).e(13,6,7,5.5,a).on().r(0,11,26,4,c).e(11,4,5,2.6,b).e(19,7,3,1.6,b).off();if(l)q.p('#ffd65c',10,12,15,12)}))
};
/* Vikingen: hornhjälm, rött skägg, blå kolt och rund sköld på ryggen.
   dir 0 = mot spelaren, 1 = bortåt, 2 = i profil. f = steg i gången (0 till 3) */
const viking=(dir,f,kolt='#2f74ad',skugga='#22547f',u={})=>spr(16,20,q=>{
  const jarn=u.hjalm||'#9fb0ba',ljus=u.hjalm?'#ffffff99':'#dbe5ea',guld='#e0a93a',horn='#f6ead0',hud='#f0c096',skagg='#c9542a',glans='#ea8440',balte='#5a3526',byxa='#75624c',sko='#4a3030',pals='#e3d2b2',o=[0,1,0,-1][f];
  /* utrustning som syns: u.hjalm, u.kropp (brynja över kolten), u.mantel och u.off (skölden) är färger */
  const brynja=(x,w)=>{if(!u.kropp)return;q.r(x,12,w,3,u.kropp);for(let i=x+1;i<x+w;i+=2)q.p('#0003',i,13)},mantel=u.mantel||0,skold=u.off||'#c8452f';
  const ben=(a,b)=>q.r(a,16,3,3-max(0,o),byxa).r(b,16,3,3-max(0,-o),byxa).r(a,18-max(0,o),3,2,sko).r(b,18-max(0,-o),3,2,sko);
  if(dir==2){
    ben(5,9);if(mantel)q.r(2,10,3,8,mantel).r(2,17,2,1,'#0003');q.r(4,11,9,6,kolt).r(4,11,2,6,skugga).r(4,15,9,1,balte).r(10,15,2,1,guld).r(4,10,9,2,pals);brynja(4,9);
    q.r(4,5,4,5,skagg).r(7,5,6,4,hud).r(13,7,1,2,hud).r(6,8,7,3,skagg).r(8,11,5,2,skagg).r(10,13,2,1,skagg).r(9,9,3,1,glans).p(INK,11,6,11,7);
    q.r(4,2,9,4,jarn).r(6,1,5,1,jarn).r(8,2,3,1,ljus).r(4,5,9,1,guld).r(6,2,2,2,horn).r(5,0,2,2,horn).r(4,-1,1,2,horn);
    q.r(7+o,12,3,3,skugga).r(8+o,14,2,2,hud)}
  else{
    ben(4,9);if(mantel&&dir==0)q.r(1,11,1,7,mantel).r(14,11,1,7,mantel);q.r(3,11,10,6,kolt).r(3,15,10,1,balte).r(2,11,2,4-max(0,o),skugga).r(12,11,2,4-max(0,-o),skugga).r(2,15-max(0,o),2,1,hud).r(12,15-max(0,-o),2,1,hud).r(3,10,10,2,pals);brynja(3,10);if(mantel&&dir==1)q.r(2,10,12,8,mantel).r(2,10,12,1,'#ffffff33').r(7,11,1,7,'#0002');
    if(dir==0){q.r(7,15,2,1,guld).r(3,5,10,5,hud).r(3,8,10,3,skagg).r(4,11,8,1,skagg).r(5,12,6,1,skagg).r(7,13,2,1,skagg).r(5,9,2,1,glans).r(9,9,2,1,glans).r(7,8,2,1,hud).p(INK,5,6,5,7,10,6,10,7);if(u.off)q.e(13,14,2.6,3,skold).p(guld,13,14)}
    else{q.r(3,5,10,5,skagg).r(5,7,1,3,glans).r(10,7,1,3,glans).e(8,13,4.4,4,guld).e(8,13,3.4,3,skold).r(7,10,2,6,pals).r(5,12,6,2,pals).r(7,12,2,2,jarn)}
    q.r(3,2,10,4,jarn).r(5,1,6,1,jarn).r(5,2,3,1,ljus).r(3,5,10,1,guld);if(dir==0)q.r(7,3,2,4,guld);
    q.r(1,2,2,2,horn).r(0,0,2,2,horn).r(13,2,2,2,horn).r(14,0,2,2,horn)}});
/* figurer[riktning][steg] i grundfärg. Klassernas färger görs i klassfigur() i paneler.js */
const figurer=(kolt,skugga,u)=>[0,1,2].map(d=>[0,1,2,3].map(f=>viking(d,f,kolt,skugga,u||{})));
const HJALTE=figurer();
const tool=c=>spr(12,12,q=>{for(let i=0;i<9;i++)q.r(1+i,10-i,2,1,'#8f5a36');q.t(4,0,12,0,12,8,c).on().t(6,0,12,0,9,3,'#ffffff66')}),TOOL=[tool('#a59aa6'),tool('#8fb0c4'),tool('#f0981f')];
const ic=f=>spr(12,12,f),I={
 ved:ic(q=>q.r(0,4,10,5,'#a86d40').r(0,4,10,1,'#c98a52').e(10,6,1.6,2.4,'#ecc48c').p('#a86d40',10,6)),granit:ic(q=>q.e(6,7,5.6,4,'#8f7f8c').on().e(5,5,4,2.4,'#c9b2b0')),
 svamp:ic(q=>{for(const[x,y]of[[3,5],[8,4]]){q.r(x,y+1,2,6,'#e8a838').e(x+1,y,3.6,2,'#f0b840').p('#ffd870',x,y-1,x+1,y-1).p('#c88420',x-2,y+1,x+4,y+1)}}),lingon:ic(q=>q.e(4,7,3,3,'#e23b3b').e(8,8,3,3,'#c62b36').p('#fff',3,6,7,7).t(4,0,10,1,6,4,'#4f9f5c')),vass:ic(q=>q.r(2,2,1,10,'#8fa04a').r(6,3,1,9,'#8fa04a').r(9,1,1,11,'#8fa04a').r(1,0,3,4,'#8a5a34').r(5,1,3,4,'#8a5a34').r(8,0,3,4,'#8a5a34').r(1,8,10,1,'#e6dcc0')),
 malm:ic(q=>q.e(6,7,5.4,4.4,'#6b5a68').on().e(4,6,2,1.6,'#e88a4a').e(8,8,2,1.6,'#d4703c')),kol:ic(q=>q.e(6,7,5,4.4,'#2b303d').on().e(4,5,2.4,1.4,'#5d6679')),
 sand:ic(q=>q.t(6,1,0,11,12,11,'#ecd69c').on().t(5,2,0,11,5,11,'#fbeec4')),barnsten:ic(q=>q.e(6,6,4.4,5.4,'#e8921d').on().e(5,4,2.6,3,'#ffc04a').p('#fff',4,3,4,4).p('#7a3d10',7,8,8,8)),
 potatis:ic(q=>q.e(6,6.5,5.4,4,'#c99a58').on().e(5,5,3.5,2,'#e2bb7c').p('#8f6434',8,7,5,8,9,5)),fisk:ic(q=>q.e(5,6,4.6,2.8,'#8fb7c4').t(8,6,12,2,12,10,'#6d97a8').p(INK,2,5).on().r(0,4,9,1,'#d8eef2')),
 tackjarn:ic(q=>q.t(3,3,0,10,3,10,'#7f97a6').r(3,3,6,7,'#9db4c2').t(9,3,12,10,9,10,'#7f97a6').r(3,3,6,2,'#dbe8ee')),glas:ic(q=>q.r(1,1,10,10,'#a8e0e6').p('#fff',2,4,3,3,4,2,3,6,4,5,5,4,6,3)),
 rep:ic(q=>q.e(6,6,5,5,'#d9b878').e(6,6,2,2,INK).p('#a88246',2,4,4,2,8,2,10,5,9,9,5,10,2,8)),rokt:ic(q=>q.e(5,6,4.6,2.8,'#c9803c').t(8,6,12,2,12,10,'#a35f26').p(INK,2,5).on().r(0,4,9,1,'#f2b56b')),
 /* gnista: en blå runblixt (batteri), tral: en järnträls huvud med hornhjälm */
 gnista:ic(q=>q.t(7,0,2,7,6,7,'#6fe0ff').t(6,5,10,5,5,12,'#6fe0ff').p('#d6fbff',6,3,7,6,6,8)),
 tral:ic(q=>q.p('#e6dcc0',1,0,1,1,2,2,10,0,10,1,9,2).r(3,1,6,4,'#9aa6ae').r(4,1,3,1,'#c9d3d8').r(2,4,8,1,'#b8864a').r(3,5,6,3,'#6b7680').p('#6fe0ff',4,6,7,6).r(3,8,6,3,'#d8b878').p('#b8985a',4,10,7,10)),
 honung:ic(q=>q.r(2,3,8,8,'#e8a52a').r(3,4,6,6,'#f6c64a').r(2,2,8,2,'#c8452f').r(3,1,6,1,'#e6dcc0').p('#fff3c0',4,5,4,6)),
 mjod:ic(q=>q.r(1,3,7,8,'#8f5a36').r(2,4,5,6,'#a86d40').r(1,1,7,3,'#f6ead0').r(8,5,3,1,'#8f5a36').r(10,5,1,4,'#8f5a36').r(8,8,3,1,'#8f5a36').p('#e0a93a',3,6,5,8)),
 paj:ic(q=>q.e(6,6,5.6,3.4,'#e6b075').e(6,5,4.2,2,'#b52a36').r(1,7,10,4,'#b9c9cf').p('#e6b075',4,4,6,6,8,4)),lins:ic(q=>q.e(6,6,5.4,5.4,'#8fe0e6').e(6,6,3.4,3.4,'#d6fbff').p('#fff',4,4,5,3).p('#f6bd2e',0,6,11,6,6,0,6,11)),
 flamma:ic(q=>q.e(6,7.5,4,4,'#d8432a').t(6,-1,2,7,10,7,'#d8432a').t(3,2,2,7,5,7,'#d8432a').e(6,8.5,2.4,2.6,'#f6a02e').t(6,4,4,9,8,9,'#f6a02e').r(5,9,2,2,'#ffe58a')),skold:ic(q=>q.e(6,6,5.5,5.5,'#e0a93a').e(6,6,4.4,4.4,'#c8452f').on().r(5,0,2,12,'#e3d2b2').r(0,5,12,2,'#e3d2b2').e(6,6,1.5,1.5,'#9fb0ba')),
 magnet:ic(q=>q.r(1,1,3,8,'#d8432a').r(8,1,3,8,'#d8432a').r(2,8,8,3,'#d8432a').r(4,7,4,2,'#d8432a').r(1,1,3,2,'#e8eef0').r(8,1,3,2,'#e8eef0')),stovel:ic(q=>q.r(3,0,5,9,'#8f5a36').r(3,7,8,4,'#8f5a36').r(3,0,5,2,'#e3d2b2').r(3,10,9,2,'#4a3030')),
 blixt:ic(q=>q.t(8,-1,1,7,7,7,'#ffd65c').t(5,5,11,5,3,13,'#ffd65c').p('#fff',6,2,5,3,4,4,6,7,5,8)),vag:ic(q=>q.e(6,8,6,3.6,'#8fd3e6').e(6,8,4,2.2,'#2f5f7d').e(6,8,2.4,1.2,'#e8fbff').r(5,0,2,7,'#ffd65c').r(3,0,6,3,'#9fb0ba')),rytm:ic(q=>q.t(0,1,0,11,5,6,'#79bd57').t(4,1,4,11,9,6,'#b9e07a').t(8,1,8,11,13,6,'#f6f3b0')),
 tvilling:ic(q=>q.e(4,5,3.6,4.4,'#e8921d').e(8,7,3.6,4.4,'#ffc04a').p('#fff',7,5,7,6,3,3)),guld:ic(q=>q.e(3.5,3.5,3,3,'#ffd65c').e(8.5,5,3,3,'#f2b632').e(5,9,3,2.6,'#ffd65c').p('#b57c10',3,3,3,4,8,5,8,6,5,9)),
 klover:ic(q=>q.r(6,6,1,6,'#2f7a4c').e(3.5,3.5,2.6,2.6,'#4f9f5c').e(8.5,3.5,2.6,2.6,'#4f9f5c').e(3.5,7.5,2.4,2.2,'#4f9f5c').e(8.5,7.5,2.4,2.2,'#4f9f5c').p('#aada6a',3,3,8,3,3,7,8,7)),hammare:ic(q=>q.r(5,4,2,8,'#8f5a36').r(1,0,10,5,'#8fa2ad').r(1,0,10,1,'#dbe5ea').r(1,4,10,1,'#5f717c')),krona:ic(q=>q.r(1,6,10,5,'#e0a93a').t(1,1,1,7,5,7,'#e0a93a').t(6,0,3,7,9,7,'#e0a93a').t(11,1,7,7,11,7,'#e0a93a').r(1,9,10,1,'#b57c10').p('#c8452f',3,7,9,7).p('#8fd3e6',6,7)),
 skarv:ic(q=>q.e(6,6,5,5,'#d2921a').e(5.6,5.6,4,4,'#ffd65c').r(5,3,2,6,'#b57c10')),hj:ic(q=>q.e(3.4,4,3,3,'#e2463a').e(8.4,4,3,3,'#e2463a').t(0,5,12,5,6,12,'#e2463a').p('#ffb5a8',3,3,2,4)),hjt:ic(q=>q.e(3.4,4,3,3,'#4b6066').e(8.4,4,3,3,'#4b6066').t(0,5,12,5,6,12,'#4b6066')),
 /* ikoner för kunskaperna som kom till med det större trädet */
 horn:ic(q=>q.r(0,1,4,3,'#f6ead0').r(3,3,3,3,'#f6ead0').r(5,5,3,3,'#f6ead0').r(7,7,3,2,'#f6ead0').r(9,8,2,2,'#e3d2b2').r(0,1,4,1,'#e0a93a').r(3,3,1,3,'#c98a2a').r(7,7,1,2,'#c98a2a').p('#fff',1,2,4,4)),
 vinge:ic(q=>q.t(0,11,11,0,11,6,'#e8f1fb').t(0,11,11,6,8,11,'#c8d8ea').p('#9fb3c8',3,8,5,6,7,4,9,2,6,9,8,8)),
 vind:ic(q=>q.r(0,2,7,1,'#d9f1ff').r(7,1,2,1,'#d9f1ff').r(9,2,1,2,'#d9f1ff').r(1,5,9,1,'#ffffff').r(10,4,1,1,'#ffffff').r(0,8,6,1,'#d9f1ff').r(6,9,2,1,'#d9f1ff').r(8,8,1,1,'#d9f1ff')),
 skepp:ic(q=>q.r(5,0,1,8,'#5a3526').r(2,1,7,5,'#e2463a').r(2,3,7,1,'#f6ead0').t(0,7,12,7,9,11,'#8f5a36').t(0,7,3,11,9,11,'#8f5a36').p('#8f5a36',0,6,11,6).r(2,8,8,1,'#b07a4a')),
 runa:ic(q=>q.e(6,6.5,4.6,5.6,'#a8b4bc').on().e(4.5,4,3,3,'#c3ccd2').off().r(6,2,1,9,'#2f8fb8').p('#2f8fb8',4,3,5,4,8,5,9,4,4,8,5,7))};
/* Utrustning: en bild per plats i färgen f. Vapnen ritas som verktygen, med skaftet nere till vänster */
const utrBild=(p,f,yxa)=>spr(12,12,q=>{const m='#5a3526',l='#ffffff88';
  if(p=='hand'){for(let i=0;i<3;i++)q.r(1+i,10-i,2,1,m);if(yxa){for(let i=3;i<10;i++)q.r(1+i,10-i,2,1,'#8f5a36');q.t(6,1,11,0,11,7,f).t(6,1,9,4,11,7,f).p(l,10,1,10,2)}else{q.p(m,3,6,4,7,5,8,2,5);for(let i=3;i<10;i++)q.r(1+i,10-i,2,1,f);q.p(l,5,6,7,4,9,2)}}
  else if(p=='off')q.e(6,6,5,5,f).on().e(6,6,5,5,f).e(4,4,2,2,l).off().e(6,6,1.6,1.6,'#e0a93a');
  else if(p=='hjalm')q.e(6,7,4.5,4,f).x(0,8,12,4).r(1,7,10,1,'#e0a93a').r(0,3,2,2,'#f6ead0').r(10,3,2,2,'#f6ead0').r(5,7,2,3,f).p(l,4,4,5,4);
  else if(p=='kropp'){q.r(2,1,8,10,f).r(0,2,2,5,f).r(10,2,2,5,f).r(4,1,4,1,'#e3d2b2');for(let y=3;y<11;y+=2)for(let x=3+(y%4?1:0);x<10;x+=2)q.p('#0003',x,y)}
  else if(p=='mantel')q.t(3,0,9,0,11,11,f).t(3,0,1,11,11,11,f).r(3,0,6,2,'#e0a93a').r(5,3,1,8,'#0002');
  else if(p=='balte')q.r(0,4,12,4,f).r(0,4,12,1,'#ffffff44').r(4,3,4,6,'#e0a93a').r(5,4,2,4,f);
  else if(p=='skor')q.r(1,2,3,7,f).r(1,8,5,3,f).r(7,1,3,7,f).r(7,7,5,3,f).r(1,10,5,1,'#0004').r(7,9,5,1,'#0004');
  else if(p=='ring')q.e(6,7,4,4,'#e0a93a').x(4,5,4,5).e(6,2.5,2.2,2.2,f).p(l,5,2);
  else q.t(1,0,6,7,3,0,'#b48a5a').t(11,0,6,7,9,0,'#b48a5a').e(6,8,3,3,f).p(l,5,7)});
I.trollved=ic(q=>q.r(0,4,10,5,'#4e3422').r(0,4,10,1,'#6b4a30').e(10,6,1.6,2.4,'#a8865e').p('#6b4a30',10,6).p('#8fa28a',2,5,5,7,7,5,3,8).p('#5f8f4a',1,3,2,3,6,3));
I.yxa=TOOL[0];I.yxa1=TOOL[1];I.yxa2=TOOL[2];
const URL_={};for(const k in I)URL_[k]=I[k].toDataURL();const img=k=>`<img class="i" alt="" src="${URL_[k]}">`;
const sprURL={};

/* Ankor på Kvackholmen. ANKA[sort][läge]: sort 0 = hane (grönt huvud), 1 = hona (brun).
   Lägen: 0 sitter, 1 och 2 springer (benen växlar), 3 simmar. Alla tittar åt höger. */
const ANKA=[['#2f8a4c','#7a6a5a','#c9c0b0'],['#8a6440','#9a7550','#d8c3a0'],['#ffd65c','#f0b43a','#fff0b0']].map(([hu,kr,bu])=>{
  const kropp=(q,y)=>{q.e(6,y,5,2.6,kr).e(10,y-3.4,2.3,2.2,hu).r(12,y-3.6,2,1,'#f2a33a').p(INK,11,y-4.4).on().e(5,y+.6,4,1.4,bu).e(4,y-.6,2.6,1.2,'#5b4a3e').off();if(hu=='#2f8a4c')q.p('#f4f1e8',9,y-1.6,10,y-1.6)};
  return[spr(14,10,q=>kropp(q,7)),
    spr(14,10,q=>{q.r(4,6,1,3,'#f2a33a').r(8,7,1,2,'#f2a33a').r(3,8,2,1,'#f2a33a').r(8,8,2,1,'#f2a33a');kropp(q,4.5)}),
    spr(14,10,q=>{q.r(5,7,1,2,'#f2a33a').r(7,6,1,3,'#f2a33a').r(5,8,2,1,'#f2a33a').r(7,8,2,1,'#f2a33a');kropp(q,4.5)}),
    spr(14,10,q=>{kropp(q,6.5);q.r(0,8,14,1,'#bfe6e0').r(2,9,10,1,'#7fd0c8')})]});

/* Långhuset på Hemskär: väggar av stående plank, torvtak som går nästan ner i marken,
   drakhuvuden på gavlarna och ett rökhål i stället för skorsten. [dag, natt med tända gluggar]
   Gluggarnas mitt i bilden: STUGFONSTER (används för ljuset i ritning.js). */
const STUGFONSTER=[[11,38],[37,38]];
const STUGA=[0,1].map(natt=>spr(48,50,q=>{
  const glas=natt?'#ffd66b':'#24201c',tra='#6b4a30',mork='#4e3422',ljus='#8a5f3c';
  /* väggar */q.r(3,30,42,17,tra);for(let x=4;x<45;x+=3)q.r(x,31,1,16,mork);q.r(3,30,42,1,mork);
  /* stengrund */q.r(2,46,44,4,'#8d8790').p('#6e6870',6,47,13,48,21,47,29,48,36,47,42,48).p('#a8a2aa',9,46,25,46,39,46);
  /* gluggar med luckor */for(const x of[8,34]){q.r(x,35,7,6,mork).r(x+1,36,5,4,glas).r(x-2,35,2,6,ljus).r(x+7,35,2,6,ljus).p(mork,x-2,37,x+7,37);if(natt)q.p('#fff2b0',x+2,37,x+3,37)}
  /* dörr med järnband */q.r(19,33,10,14,mork).r(20,34,8,13,ljus).r(20,34,8,1,mork);for(let x=22;x<28;x+=2)q.r(x,35,1,12,tra);q.r(20,37,8,1,'#3a3838').r(20,43,8,1,'#3a3838').p('#c9a24a',26,40,26,41);
  if(natt)q.r(20,46,8,1,'#ffd66b');
  /* sköldar */q.e(5,41,2.6,2.6,'#c8452f').p('#f1ebe0',5,39,5,40,5,42,5,43,3,41,7,41).p('#c9a24a',5,41);q.e(43,41,2.6,2.6,'#2f5f9d').p('#ffd65c',43,39,43,40,43,42,43,43,41,41,45,41).p('#c9a24a',43,41);
  /* torvtak */q.r(9,11,30,22,'#5f8c42').t(9,11,-1,33,9,33,'#5f8c42').t(39,11,49,33,39,33,'#5f8c42').e(24,12,15,3,'#6f9e4a');
  q.on().r(-1,30,50,3,'#4a7234').e(24,13,13,2.4,'#7fb058');for(let i=0;i<14;i++)q.r(4+i*3,17+((i*5)%11),2,1,'#6f9e4a');q.off();
  q.r(-1,32,50,1,'#5a3520');for(let i=0;i<16;i++)q.p(i%3?'#8cc060':'#4a7234',1+i*3,30-(i%2));q.p('#e85a7a',14,20,31,24).p('#ffd65c',20,16,36,21).p('#f1ebe0',27,27,11,26);
  /* rökhål */q.r(22,9,4,3,'#3a2a20').p('#9a9aa0',24,6,23,4,25,2).p('#c0c0c6',24,5,24,3);
  /* gavelbräden längs takkanten, korsade vid nocken och med drakhuvuden som tittar utåt */
  for(const d of[-1,1]){const fx=x=>24+d*(x-24);for(let y=33;y>=5;y--){const x=y>=11?9-(y-11)*10/22:9+(11-y)*.6;q.r(round(fx(x))-(d<0?1:0),y,2,1,'#8a5a34')}
    const hx=round(fx(11));q.r(hx-2,3,4,3,'#8a5a34').r(d<0?hx-4:hx+1,4,3,2,'#8a5a34').p(INK,hx+(d<0?-2:1),4).p('#c8452f',d<0?hx-4:hx+3,5).p('#6b4228',d<0?hx+1:hx-2,1,d<0?hx+1:hx-2,2)}
}));
/* Brunnen bredvid stigen */
const BRUNN=spr(18,26,q=>{q.r(3,8,2,13,'#7a5236').r(13,8,2,13,'#7a5236').t(-1,10,9,1,19,10,'#a33b2e').r(3,10,12,1,'#5a3520').r(9,11,1,5,'#d8c3a0').r(7,15,5,4,'#8a6a48').r(7,15,5,1,'#a8865e');
  q.e(9,21,8,4,'#9a929c').e(9,19.6,6,2,'#22384a').on().e(9,23,8,2.4,'#7a7480').off().p('#b8b0ba',3,20,8,22,13,21,15,19)});
/* Trollet på Trollö: ett helt troll som somnat på mage med huvudet på händerna,
   så gammalt att mossa, lav och en liten tall växer på det. [blundar, andas in och snarkar] */
const TROLL=[0,1].map(in_=>spr(52,40,q=>{const b=in_?.8:0,st='#7d8a7a',sk='#5f6a5e',lj='#97a392',sp='#4c564b';
  /* svans med en grästofs och fötter med tår */q.r(44,18,2,8,sk).r(45,16,2,3,sk).e(46,14,2.6,2,'#4f8a3f').p('#6fac72',45,12,47,12);
  q.e(46,31,4,5,sp).e(46,31,3,4,sk);for(const y of[27,29,31,33,35])q.p(lj,49,y);
  /* kropp och puckel */q.e(31,26+b*.3,17+b,10+b,st).e(33,18-b*.4,12+b*.6,9+b,st).on().e(31,34,17,4,sk).e(38,20,5,4,lj).e(28,23,4,3,lj).off();q.r(22,28,14,1,sp).r(31,17,1,6,sp);
  /* huvud med en skåra mot kroppen */q.e(14,25,11,9,sp).e(14,25,10,8,st).on().e(12,20,8,3,lj).off();
  /* stort öra */q.e(23,21,3,4,sp).e(23,21,2,3,sk).p(lj,23,19);
  /* buskiga ögonbryn av mossa och slutna ögon */q.r(6,19,7,2,'#4f8a3f').r(15,19,7,2,'#4f8a3f').p('#6aa04e',7,19,10,19,16,19,19,19);
  q.r(7,23,5,1,INK).p(INK,6,22,12,22).r(16,23,5,1,INK).p(INK,15,22,21,22).p(sp,8,24,10,24,17,24,19,24);
  /* stor potatisnäsa med en vårta */q.e(5,28,5.6,4.6,sp).e(5,28,4.8,3.8,lj).p('#b8c2b2',3,26,4,26).e(2,30,1,1,sp).p('#7a8676',8,27);
  /* mun och en huggtand */in_?q.e(12,32,2.4,1.6,'#2e3430'):q.r(10,32,6,1,sp);q.p('#e8e0d0',14,31,14,30);
  /* stora stenhänder framför huvudet */q.e(14,36,12,3.4,sp);for(const x of[5,10,15,20,24])q.e(x,36,2.6,2.4,sk).p(lj,x-1,35);
  /* mossa, gräs och lav */q.on().e(33,10,10,3.4,'#5f8f4a').e(24,16,7,3,'#6aa04e').e(14,17,7,2.4,'#5f8f4a').e(42,15,4,2,'#79b25a').e(33,9,6,1.4,'#79b25a').off();
  q.p('#4f8a3f',25,12,27,11,30,8,38,8,42,11,44,14).p('#c8c28a',22,29,36,26,41,24,30,31,26,21).p('#a8b26a',23,30,37,27,30,33);
  /* en liten tall och en svamp på ryggen */q.r(38,1,1,8,'#7a5236').t(38,-1,35,4,41,4,'#2f7c68').t(38,2,34,7,42,7,'#287063').r(28,7,3,1,'#c8452f').p('#e8e0d0',29,7).r(29,8,1,1,'#e8e0d0');
  /* gräs som växer upp runt kanten, så att trollet ser ut att vara en del av marken */
  for(let x=1;x<52;x+=2){const h=1+((x*7)%3);q.r(x,39-h,1,h,x%4?'#4f8a5c':'#6fac72')}q.p('#e85a7a',13,38,35,38).p('#ffd65c',26,38)}));
/* Trollet när det står upp. trollFigur(vän, ben, lyft): vän bär en stor gren och ler, det arga trollet har gula ögon och huggtänder.
   ben växlar när det går, lyft = armarna uppe inför ett slag. */
const trollFigur=(van,ben,lyft)=>spr(46,54,q=>{const st='#7d8a7a',sk='#5f6a5e',lj='#97a392',sp='#4c564b',mo='#5f8f4a',gr='#7a5236';
  q.r(35,3,1,10,gr).t(35,1,32,7,38,7,'#2f7c68').t(35,4,31,10,39,10,'#287063');
  const a=ben?2:0,b=ben?0:2;q.r(13,40-a,8,10+a,sk).r(25,40-b,8,10+b,sk).e(16,51-a,6,2.6,sp).e(30,51-b,6,2.6,sp);
  lyft?q.e(9,17,4,10,sk).e(9,7,4.4,3.6,sp):q.e(8,32,4.4,10,sk).e(8,42,4.6,3.6,sp);
  q.e(23,32,15,13,st).on().e(23,35,9,8,lj).e(23,44,15,3,sk).e(30,28,4,3,lj).off().p('#c8c28a',17,29,29,37,26,26).p('#a8b26a',18,30,30,38);
  q.on().e(23,20,15,4,mo).e(31,21,5,2,'#79b25a').off().p('#4f8a3f',12,20,16,18,30,18,34,20);
  q.e(13,14,3,4,sk).e(33,14,3,4,sk).e(23,15,10,8.5,sp).e(23,15,9,8,st).on().e(21,10,7,3,lj).off();
  q.r(16,11,6,2,mo).r(25,11,6,2,mo).p('#79b25a',17,11,26,11);
  van?q.r(18,14,2,2,INK).r(27,14,2,2,INK).p('#fff',18,14,27,14):q.r(17,14,3,2,'#ffd65c').r(26,14,3,2,'#ffd65c').p(INK,18,14,27,14);
  q.e(23,19,4,3.6,sp).e(23,19,3.4,3,lj).p('#b8c2b2',22,17).p('#7a8676',25,20);
  van?q.p(sp,18,23,19,24,27,24,28,23).r(20,25,7,1,sp):q.r(18,24,10,1,'#2e3430').p('#e8e0d0',19,23,19,22,27,23,27,22);
  lyft?q.e(37,17,4,10,sk).e(37,7,4.4,3.6,sp):q.e(38,32,4.4,10,sk).e(38,42,4.6,3.6,sp);
  if(van){if(lyft){q.r(1,4,44,3,gr).r(1,4,44,1,'#8f5a36').e(3,3,3,3,'#4f8a3f').e(43,3,3,3,'#4f8a3f').p('#6aa04e',2,2,44,2);q.e(9,7,4.4,3.6,sp).e(37,7,4.4,3.6,sp)}
    else{for(let i=0;i<30;i++)q.r(37+round(i*.2),44-i,3,1,gr);q.e(43,14,3,3.4,'#4f8a3f').e(41,17,2,2,'#6aa04e');q.e(38,42,4.6,3.6,sp)}}});
const TROLLV={arg:[0,1].map(b=>trollFigur(0,b,0)),argLyft:trollFigur(0,0,1),van:[0,1].map(b=>trollFigur(1,b,0)),vanLyft:trollFigur(1,0,1)};
/* trollet som besegrats blir sten på riktigt: samma bild som det sovande trollet, utan färg */
const TROLLSTEN=(()=>{const c=document.createElement('canvas');c.width=TROLL[0].width;c.height=TROLL[0].height;const x=c.getContext('2d');x.filter='grayscale(1) brightness(.92)';x.drawImage(TROLL[0],0,0);return c})();
/* Spindlar i trollskogen. [benen åt ena hållet, åt andra] */
S.spindel=[0,1].map(f=>spr(22,14,q=>{const b='#2a2230';for(let i=0;i<4;i++){const y=5+i*2,o=(i+f)%2;
    for(const m of[-1,1]){const X=x=>11+m*x;q.p(b,X(4),y,X(5),y-1,X(6),y-2,X(7),y-2,X(8),y-1,X(9),y-o,X(9),y+1-o,X(10),y+2-o)}}
  q.e(11,8,4.6,3.8,'#3a2f44').e(11,4.4,3.2,2.6,'#4a3d56').on().e(10,7,2,1.4,'#5a4d66').off().p('#ff5a4a',10,4,12,4).p('#ffd65c',11,9,10,10,12,10)},0));
/* Trolltallar: täta, mörka och knotiga, med skägglav på grenarna. Svåra att fälla. Bara på Trollö. */
S.trolltall=spr(30,46,q=>{q.r(12,34,6,10,'#5a3a2a').r(16,34,2,10,'#46301f').r(9,42,12,2,'#5a3a2a').r(8,43,3,1,'#5a3a2a').r(19,43,3,1,'#5a3a2a').p('#46301f',13,37,14,40,12,41).p('#7a5236',13,35);
  const T=[[17,21,15,'#153a35','#1e4c44'],[10,16,12,'#1a4540','#255a50'],[3,13,9,'#20504a','#2d6a5c'],[-3,10,6,'#27604f','#3a7d66']];
  for(const[y,h,w,c,l]of T){const by=y+h;q.t(15,y,15-w,by,15+w,by,c);
    /* hängande grenspetsar */for(let x=15-w;x<=15+w;x+=3)q.r(x,by,2,1+(x%2),c);
    q.on().t(12,y+2,15-w+2,by,12,by,l).off();
    /* en mörk skugga under nivån ovanför */q.on().r(0,by+1,30,1,'#0f2b27').off()}
  for(const[x,y]of[[2,39],[8,40],[24,40],[27,38],[5,31],[23,31],[9,23],[21,24],[12,16],[18,17]])q.p('#9aae94',x,y).p('#7d907a',x,y+1)});

/* Långskeppet som fyrvaktaren kommer med i introt. Fören med drakhuvudet pekar åt höger. */
const LANGSKEPP=spr(78,38,q=>{const tra='#8f5a36',mork='#6b4228',ljus='#a8703f';
  /* drakhals och huvud i fören, svans i aktern */for(let k=0;k<12;k++){q.r(64+round(k*.7),24-round(k*1.5),3,2,tra);q.r(11-round(k*.7),24-round(k*1.4),3,2,tra)}
  q.r(70,5,6,3,tra).r(74,7,3,2,tra).p(INK,72,6).p('#c8452f',76,8).p(ljus,71,5,73,5).r(3,6,3,3,tra).p(tra,6,9,2,9);
  /* mast, rå och randigt segel */q.r(38,1,2,23,'#5a3526').r(25,3,28,2,'#5a3526');q.r(26,5,26,15,'#f1ebe0');for(let y=6;y<20;y+=4)q.r(26,y,26,2,'#c8452f');q.on().e(39,13,12,6,'#ffffff22').off();q.r(26,19,26,1,'#d8c3a0');
  /* skrov av överlappande plankor */q.r(10,24,58,5,tra).e(39,28,30,6,mork).r(10,24,58,1,ljus);for(const y of[26,29,31])q.r(13,y,52,1,'#5a3520');q.on().e(39,33,30,3,'#4e3422').off();
  /* sköldar längs relingen */const f=['#c8452f','#e0a93a','#2f5f9d','#f1ebe0'];for(let i=0;i<9;i++){const x=15+i*6;q.e(x,24,2.6,2.6,f[i%4]).p('#d8c3a0',x,24)}});
/* Den gamle fyrvaktaren på Varärjag: ett skelett i fyrvaktarkläder som sitter mot en sten,
   med en släckt lykta i knät. Stilla och varsamt, inget som ska skrämmas. */
S.vaktare=spr(32,26,q=>{
  // stenen han lutar sig mot
  q.e(17,11,13,10,'#8d8f96').e(15,8,10,6,'#a4a6ac').e(22,14,6,4,'#7a7c84').p('#c3c5ca',10,4,11,4,14,3,19,5).p('#6d8a4e',6,18,7,18,27,19,28,18,29,19);
  // marken framför, lite mossa
  q.r(2,22,28,3,'#5f7f45').r(4,24,24,1,'#4c6a38');
  // rocken (blågrå fyrvaktarrock) och axlarna
  q.r(9,10,12,11,'#3e5677').r(10,10,10,2,'#4c6a8e').r(9,13,1,7,'#334a68').r(20,13,1,7,'#334a68');
  // armarna ner mot knät
  q.r(7,12,3,8,'#3e5677').r(20,12,3,8,'#3e5677');
  // benen utsträckta, byxor och stövlar
  q.r(8,19,6,3,'#2f3f57').r(16,19,6,3,'#2f3f57').r(7,21,5,3,'#3a2a22').r(18,21,5,3,'#3a2a22').r(7,23,5,1,'#241a15').r(18,23,5,1,'#241a15');
  // skallen, lite nedböjd, med mössa
  q.e(15,6,4,4,'#e9e2cf').r(11,1,9,3,'#2f3f57').r(10,3,11,1,'#22324a').p('#c9c0aa',12,8,18,8).r(12,5,2,2,'#2a2430').r(16,5,2,2,'#2a2430').p('#2a2430',14,8,15,8).r(13,9,4,1,'#bdb39a').p('#e9e2cf',13,10,15,10);
  // händerna, benvita, runt lyktan
  q.r(9,18,2,2,'#e9e2cf').r(19,18,2,2,'#e9e2cf');
  // lyktan i knät: mörk järnram och mörkt glas, inget sken
  q.r(12,13,6,1,'#2b2b30').r(14,11,2,2,'#2b2b30').r(12,14,6,6,'#3b3b42').r(13,15,4,4,'#4a5258').p('#5c666c',13,15).r(12,20,6,1,'#2b2b30').r(14,15,1,4,'#2b2b30');
});

/* ========== MENYERNAS KONST ==========
   Menyerna ser ut som snidat trä med järnbeslag och pergament. Bilderna ritas här och läggs i CSS-variabler:
   --tra (ljust trä), --tram (mörkt trä), --knut (knutband), --horn (järnhörn), --drake och --draker (drakhuvud åt vänster och höger) */
(()=>{
  const duk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f((col,a,b,cw=1,ch=1)=>{x.fillStyle=col;x.fillRect(a,b,cw,ch)},x);return c};
  let fro=7;const slump=()=>(fro=(fro*16807)%2147483647)/2147483647;
  /* trä: en planka med ådring, kvistar och en mörk fog längst ned */
  const tra=(bas,ljus,mork,fog)=>duk(64,20,p=>{p(bas,0,0,64,20);for(let y=0;y<19;y++)for(let x=0;x<64;){const l=10+floor(slump()*24),r=slump();if(r<.14)p(mork,x,y,l,1);else if(r<.24)p(ljus,x,y,l,1);x+=l}
    for(const[kx,ky]of[[14,8],[47,12]]){p(mork,kx-2,ky-1,5,3);p(fog,kx-1,ky,3,1);p(ljus,kx-3,ky-2,7,1)}p(fog,0,19,64,1);p(ljus,0,0,64,1)});
  /* knutband: två flätade band som går över och under varandra */
  const knut=duk(16,12,p=>{const yv=(x,s)=>round(5.5+s*3.2*sin(x/16*PI*2)),dra=(s,f)=>{for(let x=0;x<16;x++){const a=yv(x,s),b=yv(x+1,s),lo=min(a,b),hi=max(a,b);p('#2a170c',x,lo-2,1,hi-lo+4);p(f,x,lo-1,1,hi-lo+2)}};
    const A='#e3b467',B='#c8913f';dra(-1,B);dra(1,A);
    /* vid andra korsningen går det andra bandet över */
    for(let x=6;x<11;x++){const a=yv(x,-1),b=yv(x+1,-1),lo=min(a,b),hi=max(a,b);p('#2a170c',x,lo-2,1,hi-lo+4);p(B,x,lo-1,1,hi-lo+2)}});
  /* järnhörn: ett vinkelbeslag med nitar */
  const horn=duk(14,14,p=>{p('#25272c',0,0,14,5);p('#25272c',0,0,5,14);p('#666c76',1,1,12,3);p('#666c76',1,1,3,12);p('#9aa1ab',1,1,12,1);p('#9aa1ab',1,1,1,12);
    for(const[x,y]of[[2,2],[10,2],[2,10]]){p('#25272c',x-1,y-1,3,3);p('#c9ced6',x,y)}p('#25272c',13,0,1,5);p('#25272c',0,13,5,1)});
  /* drakhuvud som på en långskeppsstäv, snidat i trä. o kontur, l ljus, m mellan, d mörk, e öga, t tand */
  const DR=['......oo..oo............','.....olo.olo............','.....ollooloo...........','....olllllllloo.........','...ollmmmmmmmmoooo......','...olmmmoeommmmmmmoo....',
    '..ollmmmoooommmmmmmmoo..','..olmmmmmmmmmmmdddddddo.','..olmmmmmmmddoooootototo','.ollmmmmmmdo............','.olmmmmmmmdo.ototototo..','.olmmmmmmmmoooooooooo...',
    '.olmmmmmmmmmmmmmmmmmo...','ollmmmmmdddddddooooo....','olmmmmmdo...............','olmmmmmdo...............','.olmmmmmdo..............','.ollmmmmdo..............',
    '..olmmmmmdo.............','..ollmmmmdo.............','...olmmmmmdo............','...ollmmmmdo............','..oolllmmmddoo..........','.oooooooooooooo.........'];
  const FG={o:'#2a170c',l:'#e3b467',m:'#b97a3e',d:'#7a4824',e:'#ffd65c',t:'#f3ead2'};
  const drake=v=>duk(24,24,p=>DR.forEach((r,y)=>[...r].forEach((c,x)=>{if(FG[c])p(FG[c],v?23-x:x,y)})));
  /* runrad: nio runor ur den äldre futharken, ristade i trä (ljus ristning med mörk skugga) */
  const RUN=[['#...#','#..#.','#.#.#','##.#.','#.#..','##...','#....'],['###..','#..#.','#...#','#...#','#...#','#...#','#...#'],['#....','##...','#.#..','#..#.','#.#..','##...','#....'],
    ['###..','#..#.','#..#.','###..','#.#..','#..#.','#...#'],['...#.','..#..','.#...','#....','.#...','..#..','...#.'],['.....','#...#','.#.#.','..#..','.#.#.','#...#','.....'],
    ['#.#.#','.###.','..#..','..#..','..#..','..#..','..#..'],['..#..','.###.','#.#.#','..#..','..#..','..#..','..#..'],['..#..','.#.#.','#...#','.#.#.','..#..','.#.#.','#...#']];
  const runor=duk(RUN.length*8,9,p=>RUN.forEach((r,i)=>r.forEach((rad,y)=>[...rad].forEach((c,x)=>{if(c=='#'){p('#2a170c',i*8+x+2,y+2);p('#e3b467',i*8+x+1,y+1)}}))));
  const s=document.documentElement.style,u=(k,c)=>s.setProperty(k,`url(${c.toDataURL()})`);
  u('--tra',tra('#8a5832','#956139','#7c4e2c','#3b2414'));u('--tram',tra('#5c3921','#654027','#52331d','#24150b'));u('--knut',knut);u('--runor',runor);u('--horn',horn);u('--drake',drake(1));u('--draker',drake(0));
  const hv=(k,c)=>{const m=duk(c.width,c.height,(p,x)=>{x.translate(c.width,0);x.scale(-1,1);x.drawImage(c,0,0)});u(k,m)};
  hv('--hornh',horn);u('--hornv',horn);
  const ned=(k,c,flip)=>{const m=duk(c.width,c.height,(p,x)=>{x.translate(flip?c.width:0,c.height);x.scale(flip?-1:1,-1);x.drawImage(c,0,0)});u(k,m)};
  ned('--hornnv',horn,0);ned('--hornnh',horn,1);
})();
/* Gammelkrabbans bo i övre salen: en ring av gamla skal. Med linsen kvar glimmar den blå i mitten. */
S.bo=[1,0].map(lins=>spr(24,12,q=>{
  q.e(12,7,11,4.5,'#4e4060').e(12,7,8,3,'#3a2f4a');
  for(const[x,y,c]of[[3,6,'#e7c7c9'],[6,9,'#d9a5b5'],[10,10,'#f0dcd2'],[15,10,'#e7c7c9'],[19,8,'#d9a5b5'],[20,5,'#f0dcd2'],[16,3,'#e7c7c9'],[7,3,'#d9a5b5'],[12,2,'#f0dcd2']])q.e(x,y,1.6,1.2,c).p('#a8788a',x,y+1);
  if(lins)q.e(12,6.5,3,2.2,'#7fd8ff').e(11,6,1.4,1,'#d8f6ff').p('#ffffff',10,5).p('#3f8fb8',14,8,13,8)}));
/* klorepor i golvet vid skalen, ritade som små solar */
S.klor=spr(16,14,q=>{const c='#b8aed2',d='#4a3f5e';
  for(const[x,y]of[[4,4],[12,9]]){q.e(x,y,1.5,1.5,c);for(const[a,b]of[[0,-3],[0,3],[-3,0],[3,0],[-2,-2],[2,2],[-2,2],[2,-2]])q.p(c,x+a,y+b);q.p(d,x,y)}
  q.p(c,8,2,9,3,10,4,1,11,2,12,3,13)},0);
/* Gammelkrabban vid fyrens fot: samma krabba, stilla, med blicken uppåt */
S.gkrabba=spr(34,22,q=>{const sk='#b5485e',lj='#d06c80',mk='#7d2a3e';
  // benen, vilande
  for(const x of[6,9,25,28])q.r(x,17,2,4,mk);
  // klorna vilar mot marken
  q.e(4,15,3.5,3,sk).e(30,15,3.5,3,sk).p(lj,3,13,29,13).r(2,16,3,1,mk).r(29,16,3,1,mk);
  // skalet, runt och lugnt
  q.e(17,13,10,6,sk).e(17,11,8,3.5,lj).p('#e89aa8',13,9,14,9,20,9);
  // ögonstjälkar och ögon som tittar uppåt mot ljuset
  q.r(13,4,2,5,mk).r(19,4,2,5,mk).e(14,3,2.2,2.2,'#fff6ea').e(20,3,2.2,2.2,'#fff6ea').p('#2a2230',14,2,20,2).p('#2a2230',13,2,21,2);
  // en liten mun
  q.r(16,15,3,1,mk)});
/* tjädern på Sylttoppen: stor och svart, med ett ögonbryn lika rött som lingonen och ett solfjäderformat stjärtparti */
S.tjader=[0,1].map(f=>spr(22,20,q=>{const sv='#1f1d26',gr='#3a3846',br='#5b4a3a';
  q.e(5,9,4.5,5.5,sv).p(gr,3,6,4,8,5,11,6,7).p('#f2f0ea',4,13,6,12);// stjärten, lite utfälld
  q.e(12,12,7,5,sv).e(13,11,4,2.5,gr).p('#2f5d4a',11,14,13,15,15,14);// kroppen med grönaktig glans på bröstet
  q.r(16,4,4,8,sv).e(18,4,3,3,sv);// hals och huvud
  q.r(17,2,3,1,'#e23b3b').p('#e23b3b',20,3);// det röda ögonbrynet
  q.p('#f2f0ea',18,4).p('#e8dcc0',21,5,22,5,21,6);// öga och ljus näbb
  q.r(10,16,1,3+f,br).r(14,16,1,4-f,br).r(9,19+f,3,1,br).r(13,20-f,3,1,br)}));
S.gtjader=S.tjader;
/* burken med lingonsylt på sin flata sten. Märket på locket är inte bestämt, så locket är bara knutet. */
S.syltburk=spr(28,20,q=>{
  q.e(14,15,13,4.5,'#8d8f96').e(13,13.5,11,3,'#a4a6ac').p('#c3c5ca',6,12,9,11,18,11).p('#6d8a4e',2,17,3,18,24,18,25,17);
  q.r(10,4,8,9,'#cfe3e6').r(11,5,6,7,'#b3283a').r(11,5,2,6,'#d1495b').p('#7c1525',15,10,16,8,13,9).p('#f6fbfb',16,5,16,6);
  q.r(9,2,10,3,'#e8dcc0').r(9,4,10,1,'#c9b896').r(13,1,2,1,'#c9b896').p('#9a8a6a',10,3,17,3)});
/* muspekaren: en vanlig muspil, snidad i trä, med ett litet drakhuvud längst ut på skaftet.
   Formen ritas som en mask, och sedan får varje bit trä sin färg: ljus kant uppåt, skugga nedåt,
   ådring och inskurna linjer. Pilspetsen uppe till vänster är klickpunkten. */
const MUSDRAKE=(()=>{const W=15,H=23,
  spets=(x,y)=>x>=0&&x<=floor(y*.75)&&y<=15-x*.5,
  skaft=(x,y)=>y>=11&&y<=19&&abs(x-4-(y-11)*.55)<=1.5,
  drake=(x,y)=>((x-10)**2/5+(y-20)**2/3.2<=1)||(y==20&&x>=12&&x<=13)||(y==21&&x==13)||(x==9&&y==17)||(x==8&&y==18),
  inne=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&(spets(x,y)||skaft(x,y)||drake(x,y)),
  ristat=(x,y)=>(y>=4&&y<=11&&x==floor(y*.75)-2&&x>=2)||(x==2&&y>=4&&y<=12)||(x==10&&y==19);
  return spr(W,H,q=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(!inne(x,y))continue;
    let c=!inne(x,y-1)||!inne(x-1,y)?'#dca36b':(!inne(x,y+1)||!inne(x+1,y))?'#7f4a26':((x*2+y*3)%7==0?'#a0652f':'#b5763f');
    if(ristat(x,y))c='#5e3418';q.p(c,x,y)}
    q.p('#f0c47a',10,19).p('#e6c493',13,21)})})();
function musPekare(){const s=document.createElement('style');s.textContent=`html,body,canvas,button,a,label,[data-a],[data-tab]{cursor:url(${MUSDRAKE.toDataURL()}) 1 1,auto!important}`;document.head.append(s)}
musPekare();
/* bilden av vägen i Bygg-menyn: en grusruta */
S.vag=spr(16,16,q=>{q.r(1,1,14,14,'#cdb07c').r(1,1,14,1,'#e6d2a6').r(1,14,14,1,'#a8895a');for(const[x,y]of[[4,4],[10,6],[6,10],[12,11],[3,12],[9,2]])q.p('#a8895a',x,y).p('#e6d2a6',x+1,y)});
/* Dimvargen: en grå varg av dimma med gula ögon. Bild 0 och 1 springer, bild 2 kryper ihop inför språnget. */
S.dimvarg=[0,1,2].map(f=>spr(28,18,q=>{const ner=f==2?2:0,m='#5d6b78',k='#8c9ca8',l='#c5d2da',fot=(x,o)=>q.r(x,11+ner,2,(f==2?3:5)-o,m).p(l,x,15-(f==2?1:o));
  q.t(6,6+ner,0,2+ner,1,8+ner,k).p(l,1,3+ner,2,4+ner);// svansen, fluffig och lite uppåt
  q.e(12,8+ner,8,3.8,k).on().e(12,6+ner,7,1.6,m).e(12,10+ner,6,1.4,l).off();// kroppen, mörk rygg och ljus buk
  fot(6,f==1?1:0);fot(9,f==0?1:0);fot(15,f==0?1:0);fot(18,f==1?1:0);
  q.e(21,6+ner,3.6,3.2,k).r(23,6+ner,4,3,k).p(INK,26,6+ner).p(m,24,8+ner,25,8+ner);// huvud och nos
  q.t(18,4+ner,19,0+ner,21,3+ner,m).t(21,3+ner,22,0+ner,23,4+ner,m);// öronen
  q.p('#ffe36b',22,5+ner).p('#fff7c2',23,5+ner);// ögat lyser i mörkret
  if(f==2)q.p('#f2f0ea',25,9,26,9)}));
