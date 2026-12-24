// The entrance court shares the original vault and opens onto the arcade at z=27.
function forecourt(){
 plane(0,0,36.025,20.12,17.95,'fd1c6b8');
 for(const s of [-1,1]){
  box(8.91*s,5.65,36,9.38,1.65,18.02,'e4d3bb');
  box(4.32*s,6.25,36,.24,.57,18.02,white);
  box(5.27*s,5.125,36,2.2,.67,18.01,'e7d6be');
  box(4.22*s,5.854,36,.042,.046,18.02,light);
  for(let j=0;j<11;j++)box(s*(4.33+.181*j),5.788,36,.094,.11,18.02,'wb68050');
  box(4.745*s,4.43,28.61,3.58,1.43,3.21,chalk);
  box(4.742*s,2.41,27.05,3.53,4.82,.14,chalk);
  box(3.02*s,2.43,28.51,.23,4.86,3.06,'wc3925d');
  for(let j=0;j<19;j++)box(2.891*s,2.414,27.102+j*.156,.056,4.80,.061,'wd7af81');
  box(3.51*s,5.18,29,.97,.93,4.1,'e7d9c4');
  box(3.55*s,4.675,29,.99,.039,4.1,light);
  box(3.07*s,2.64,30.142,.41,5.28,.32,'e5d5bf');
  box(3.07*s,.084,30.18,.44,.168,.33,brass);
  frame(10*s,0,39,-s*PI/2,()=>{
   panel(0,3.46,-1,15.6,7.85,'affffff',[.002,.002,.498,.248]);
   box(0,.085,0,12,.17,.21,brass);
   for(let j=-4;j<=4;j++)box(j*1.5,2.53,0,.057,5.05,.11,'584e3f');
   box(0,3.96,0,12,.05,.12,'584e3f')
  });
  box(s*8.09,2.46,44.93,3.4,4.94,.22,'ded1ba');
  frame(8.52*s,0,37.61,-s*.75,()=>{
   roundBox(0,.287,0,2.06,.565,1.04,.45,'d3bda0');shade(0,0,3.4,2.08);
   for(let i=-2;i<=2;i++)plant(i*.351,.54,0,.46,11)
  });
  frame(2.52*s,0,30.98,-s*.47,()=>planter(.318,.77))
 }
 // Concealed junction between the original barrel roof and its extension.
 box(0,6.145,27,12.9,.26,.28,'e8d8c5');
 box(0,6.001,27.027,8.51,.028,.066,light)
}
function planter(r,h){
 shade(0,0,r*3.81,r*3.81);
 lathe(0,0,0,[[r*.65,0],[r*.77,.07],[r,h*.7],[r*.97,h],[r*.9,h],[r*.82,h*.82]],'d6bd9e',24);
 cyl(0,h*.91,0,r*.916,.01,'574334');
 for(let i=0;i<7;i++)plant(.15*sin(i),h*.92,.15*cos(i),r*1.27,7);
}
function portal(sage){
 const finish=sage?'b6b89c':'e5c8a9';
 const R=sage?.736:.218,H=3.548,X=3.941;
 box(0,4.18,-.12,8.7,1.264,.42,finish);
 box(0,5.013,-.127,8.69,.4,.358,'cdb696');
 box(0,4.831,-.11,8.72,.061,.523,'w987048');
 box(0,4.763,-.011,8.654,.053,.296,light);
 box(0,3.544,.107,2*(X-R),.027,.029,light);
 for(let s of [-1,1]){
  box(s*4.146,1.775,-.12,.41,3.55,.42,finish);
  box(s*X,(H-R)/2,.108,.025,H-R,.029,light);
  box(s*4.156,.073,-.098,.449,.146,.461,brass);
  let path=(j,z)=>[s*(X-R+R*sin(j*PI/36)),H-R+R*cos(j*PI/36),z];
  for(let j=0;j<18;j++){
   let a=path(j,.09),b=path(j+1,.09);
   quad(a,b,[b[0],H,.09],[a[0],H,.09],finish,[0,0,1]);
   quad(a,b,path(j+1,-.33),path(j,-.33),finish,[-s*sin(j*PI/36),-cos(j*PI/36),0]);
   rod(path(j,.105),path(j+1,.105),.015,light,6)
  }
 }
 if(sage){
  sign(0,4.124,.109,5.158,.616,'Maggie’s Matcha','fff9d9','400 170px Avenir,Arial',-6)
 }else sign(0,4.12,.108,5.22,.741,'maggie’s muffins','63351e','400 170px Georgia',-5);
}
function atelier(p){
 let tea=p.id==='matcha';
 portal(tea);
 box(0,2.335,-4.451,8.63,4.67,.173,tea?'e0d4b9':'efd3b7');
 box(0,4.01,-2.26,8.64,.71,4.24,'f0dccc');
 for(let s of [-1,1]){
  box(s*4.252,2.224,-2.259,.128,4.444,4.487,tea?'wbea379':'e1b891');
  for(let i=0;i<4;i++){
   cyl(s*(.78+1.51*(i%2)),3.627,-.75-2.746*Math.floor(i/2),.064,.05,brass,12);
   cyl(s*(.78+1.51*(i%2)),3.595,-.75-2.746*Math.floor(i/2),.051,.021,light,12)
  }
 }
 plane(0,.003,-2.21,8.578,4.57,tea?'id3c9b5':'ie1c8aa');
 // The back run doubles as the preparation area behind each service counter.
 box(0,.503,-3.921,8.283,.993,.786,tea?'a49f82':'dab997');
 for(let i=-6;i<=6;i++){
  box(i*.631,.507,-3.509,.612,.893,.035,tea?'wcbad8a':'dfc4a6');
  box(i*.631+.22,.819,-3.472,.057,.027,.035,brass)
 }
 box(0,1.011,-3.909,8.345,.079,.944,'f3e5cb');
 if(tea)teaRoom();else bakery()
}
const olive='626c42',parchment='f8eed7',walnut='w835735';
function cup(x,y,z,c,lid=false,r=.061){
 shade(x,z,r*3.2,r*3.2,y+.002);
 cyl(x,y+r*1.18,z,r*.807,r*2.36,c,18,1,r);
 cyl(x,y+r*2.35,z,r*1.058,r*.122,parchment,18);
 cyl(x,y+r*2.414,z,r*.959,r*.034,lid?parchment:'7f8b3c',18);
 if(lid)cyl(x,y+r*2.471,z,r*.946,r*.159,parchment,18);
 if(c===olive)sign(x,y+r*1.228,z+r*.945,r*1.03,r*.928,'M','faf2cb','italic 170px Georgia')
}
function chasen(x,y,z,r=1){
 cyl(x,y+.063*r,z,.029*r,.126*r,'d8a766',18);
 cyl(x,y+.104*r,z,.033*r,.012*r,'4b3528',14);
 for(let i=0;i<22;i++){
  let a=i*tau/22,pt=(d,h)=>[x+d*r*sin(a),y+h*r,z+d*r*cos(a)];
  rod(pt(.028,.11),pt(.063,.205),.0029*r,'d8ad6b',4);
  rod(pt(.063,.205),pt(.052,.239),.0021*r,'e3c086',4)
 }
}
function whiskMark(x,y,z,r,c){
 for(let i=-3;i<=3;i++){
  let X=x+i*r*.077;rod([x+i*r*.022,y-r*.173,z],[X,y+r*.244,z],.009*r,c,5);
  rod([X,y+r*.244,z],[x+i*r*.055,y+r*.354,z],.009*r,c,5)
 }
 for(let s of [-1,1])rod([x+s*r*.064,y-r*.182,z],[x+s*r*.056,y-r*.454,z],.012*r,c,6);
 for(let h of [-.457,-.18,-.125,.35])rod([x-r*(h>0?.165:.075),y+h*r,z],[x+r*(h>0?.165:.075),y+h*r,z],.012*r,c,5)
}
function grinder(x,y,z,col){
 box(x,y+.225,z,.625,.46,.402,col);box(x,y+.222,z+.203,.557,.341,.017,'26251f');
 box(x,y+.395,z+.25,.63,.124,.162,col);box(x,y+.044,z+.27,.618,.035,.183,steel);
 for(let s of [-1,1]){
  cyl(x+s*.145,y+.302,z+.269,.051,.073,steel,12);
  rod([x+s*.14,y+.298,z+.281],[x+s*.236,y+.294,z+.403],.014,dark);
  cup(x+s*.143,y+.065,z+.281,parchment)
 }
 cyl(x-.425,y+.204,z-.02,.102,.409,col,16);
 cyl(x-.425,y+.533,z-.02,.073,.245,'3c3025',18,1,.135);
 cyl(x-.425,y+.659,z-.02,.145,.022,dark,18);
 for(let j=-1;j<=1;j++)for(let k=0;k<=2;k++)cup(x+j*.157,y+.461+k*.027,z,parchment,false,.051)
}
function flowers(x,y,z,h=.405){
 shade(x,z,.66,.56,y+.003);
 lathe(x,y,z,[[.10,0],[.151,.061],[.166,h*.507],[.097,h*.893],[.078,h],[0,h]],'pe2ccab');
 for(let i=0;i<11;i++){
  let u=x+.32*sin(i*2.4),v=z+.155*cos(i*2.4),Y=y+h+.247+rnd()*.39;
  rod([x,y+h,z],[u,Y,v],.005,'5e603b',4);
  for(let j=0;j<5;j++){
   let X=u+.089*sin(j),Z=v+.055*cos(j),a=Y+j*.034;
   rod([u,Y-.095,v],[X,a,Z],.003,'666a3c',4);
   ball(X,a,Z,.031,.027,.029,'fff4dc',6)
  }
 }
}
function teaRoom(){
 const moss='r919776';
 for(let i=-30;i<=30;i++)box(i*.139,1.924,-4.331,.134,3.538,.065,'dcccb1');
 for(let j=0;j<3;j++)box(0,1.066+j*.618,-4.296,8.361,.009,.019,'c6b599');
 box(.471,2.179,-4.221,2.876,.89,.124,'958967');
 box(.471,2.179,-4.154,2.806,.833,.042,parchment);
 box(.471,2.179,-4.118,.488,.837,.05,olive);whiskMark(.471,2.184,-4.08,.608,light);
 for(let [i,x] of [[0,-.336],[1,1.267]]){
  sign(x,2.43,-4.124,.715,.108,i?'Seasonal':'Matcha','4e5338','500 170px Georgia');
  for(let j=0;j<3;j++)sign(x,2.238-j*.154,-4.123,.787,.071,(i?['Strawberry cream','Yuzu sparkling','Vanilla soft serve']:['Ceremonial matcha','Oat milk latte','Matcha tonic'])[j],'57563d','400 170px Arial',4)
 }
 for(let j=0;j<2;j++){
  let y=1.762+j*.565;
  for(let [x,w] of [[-1.835,1.246],[2.956,1.68]]){
   box(x,y,-4.121,w,.058,.37,'wc79969');
   box(x,y-.039,-3.978,w-.031,.015,.031,light)
  }
  for(let k=0;k<4;k++){
   let x=-2.168+k*.223;
   cyl(x,y+.182,-4.081,.097,.296,olive,16);cyl(x,y+.329,-4.081,.099,.034,brass,16);
   whiskMark(x,y+.188,-3.975,.185,parchment);
   if(j)chasen(2.394+k*.266,y+.034,-4.073,1.44);
   else dishes(2.355+k*.347,y+.034,-4.096,'eee2ca',4)
  }
 }
 plant(3.56,2.365,-4.103,.341,17);
 // Illuminated olive soffit turns down the service side.
 for(let x of [-1.97,2.823])for(let z of [-1.58,-2.33])rod([x,3.07,z],[x,3.624,z],.011,brass);
 roundBox(.543,2.998,-1.967,5.542,.406,1.358,.362,'758054');
 roundBox(.543,2.796,-1.966,5.382,.045,1.228,.297,light);
 roundBox(.543,2.765,-1.966,5.208,.033,1.079,.242,'bba989');
 roundBox(.598,.522,-1.943,5.641,1.021,1.344,.431,'d2c4a9');
 roundBox(.598,.078,-1.943,5.585,.041,1.318,.411,light);
 roundBox(.598,1.028,-1.943,5.715,.092,1.403,.458,'efe2c8');shade(.6,-1.94,7,2.445);
 for(let i=0;i<41;i++)box(-1.752+i*.116,.533,-1.261,.044,.856,.027,'dfd3bf');
 box(1.249,.654,-1.209,1.761,.568,.154,brass);
 box(1.249,.654,-1.125,1.717,.519,.037,'f8e6bb');
 for(let y of [.413,.647]){
  box(1.249,y,-1.113,1.703,.025,.139,'fff7dd');
  for(let j=0;j<6;j++){
   let x=.58+j*.265;
   cyl(x,y+.071,-1.069,.091,.111,(j%3===0)?'92a052':'dfbd7b',14);
   ball(x,y+.128,-1.069,.081,.025,.083,'fff1d8',8)
  }
 }
 panel(1.249,.678,-.968,1.723,.532,'gffffff');
 grinder(-1.171,1.052,-3.919,'5c5a4d');grinder(1.503,1.052,-3.921,steel);
 roundBox(-1.146,1.098,-1.672,.971,.041,.421,.065,walnut);
 for(let i=0;i<4;i++)cup(-1.463+.216*i,1.119,-1.65,olive,true,.079);
 for(let j=0;j<2;j++){
  let x=-.286+j*.686;
  lathe(x,1.077,-1.782,[[.073,0],[.112,.031],[.146,.13],[.139,.133],[.127,.094],[0,.039]],'e2ca9f',24);
  cyl(x,1.168,-1.782,.132,.012,'859039');chasen(x+.244,1.079,-1.66,1.25)
 }
 for(let k=0;k<3;k++)cyl(1.052+k*.186,1.198,-1.73,.081,.236,steel,16);
 flowers(2.83,1.075,-1.878);
 box(2.124,1.258,-1.91,.446,.323,.051,dark);cyl(2.125,1.12,-1.899,.101,.12,steel);
 box(-3.26,2.197,-4.128,1.567,3.514,.361,'wbb8c58');
 ball(-3.279,2.151,-3.921,.708,.776,.04,light,40);ball(-3.279,2.151,-3.887,.673,.741,.037,'dbca9c',40);
 whiskMark(-3.279,2.151,-3.839,1.012,olive);
 teaTable(-3.179,-1.969,true);
 frame(-3.655,0,-.606,0,()=>planter(.334,.606));
 for(let j=-1;j<=1;j++)plant(-3.65+j*.149,.506,-.62,.835,11);
}
function teaTable(x,z,tea){
 shade(x,z,2,1.764);
 cyl(x,.412,z,.142,.808,'wbe905f');
 cyl(x,.826,z,.482,.068,'e7cda4',32);
 cup(x-.13,.861,z+.086,tea?olive:parchment);
 for(let j of [-1,1]){
  let X=x+j*.482,Z=z+.38;
  shade(X,Z,1.09,1.05);cyl(X,.266,Z,.26,.518,tea?'e2d7bf':'wbb8251',24);
  cyl(X,.526,Z,.266,.057,tea?'eae2d5':'dcac70',24)
 }
}
function muffin(x,y,z,k){
 const top=['c48a44','64331f','dfac55'][k],base=['cb935d','603824','e4b778'][k];
 shade(x,z,.334,.318,y+.002,'c9e9e9e');
 cyl(x,y+.052,z,.067,.101,base,20,1,.091);
 for(let j=0;j<16;j++){
  let a=j*PI/8;rod([x+.066*sin(a),y+.004,z+.066*cos(a)],[x+.092*sin(a),y+.105,z+.092*cos(a)],.004,k===1?'83533d':'dba571',4)
 }
 ball(x,y+.113,z,.106,.079,.107,top,14);
 for(let j=0;j<18;j++){
  let t=rnd()*tau,r=rnd()*.083,L=.007+rnd()*.013;
  ball(x+r*sin(t),y+.112+.074*sqrt(1-r*r/.01),z+r*cos(t),L,L*.847,L,j%3?['d6a05a','4d2b1d','edc078'][k]:['40303a','331f18','f7e6aa'][k],6)
 }
}
function loafBox(x,y,z){
 shade(x,z,.831,.65,y+.003);
 box(x,y+.106,z,.512,.209,.317,'c28d58');box(x,y+.209,z,.531,.067,.343,'dfac72');
 box(x,y+.244,z,.081,.005,.352,'f4d697');box(x,y+.132,z+.176,.081,.23,.007,'f4d697');
 sign(x-.128,y+.117,z+.164,.122,.087,'M','78462a','italic 170px Georgia')
}
function muffinMark(x,y,z,S,c){
 const outline=[[-.43,.03],[-.521,.138],[-.54,.255],[-.486,.339],[-.365,.389],[-.252,.386],[-.19,.472],[-.102,.52],[.036,.531],[.158,.481],[.213,.398],[.307,.411],[.435,.362],[.51,.256],[.523,.15],[.452,.039],[.362,.015],[.265,-.408],[-.274,-.408],[-.377,.019],[-.43,.03]];
 const line=(a,b)=>rod([x+a[0]*S,y+a[1]*S,z],[x+b[0]*S,y+b[1]*S,z],.024*S,c,6);
 outline.slice(1).forEach((b,i)=>line(outline[i],b));
 for(let j=-1;j<2;j++){line([j*.125,-.072],[j*.092,-.287]);line([j*.27-.117,.019],[j*.27,.065]);line([j*.27,.065],[j*.27+.12,.019])}
}
function bakery(){
 const sugar='fae2c4',cacao='5c351f';
 box(0,2.101,-4.301,8.36,3,.097,'f2d5b8');
 muffinMark(.492,2.835,-4.212,.409,cacao);
 sign(.492,2.386,-4.231,1.692,.426,'maggie’s','61371f','400 170px Georgia',-6);
 sign(.492,1.954,-4.231,1.562,.398,'muffins','61371f','400 170px Georgia',-6);
 box(-2.149,2.248,-4.163,1.99,1.054,.083,'ffebd1');
 for(let j=0;j<3;j++){
  sign(-2.149,2.52-j*.262,-4.112,[1.103,1.215,.917][j],.127,['Blueberry crumble','Double chocolate','Lemon poppy'][j],'79492c','400 170px Georgia')
 }
 // Folded oak ribbon, suspended over the pastry case.
 for(let i=0;i<124;i++){
  const a=-3.128+6.334*i/124,b=a+6.334/124;
  const bend=(x,z)=>3.231+.114*cos(5.07*x+2.238*z);
  let p=(x,z,h=0)=>[x,bend(x,z)+h,z];
  for(let z of [-2.86,-1.511])quad(p(a,z),p(b,z),p(b,z,.259),p(a,z,.259),'wc89665',[0,0,1]);
  quad(p(a,-1.511),p(b,-1.511),p(b,-2.86),p(a,-2.86),'lfce3b8',[0,-1,0]);
 }
 for(let i=0;i<5;i++){
  let x=i*1.483-2.968,y=[2.639,2.947,2.716,2.991,2.58][i];
  cyl(x,(3.662+y)/2,-1.133,.008,3.662-y,brass,8);
  cyl(x,y+.14,-1.133,.037,.049,brass,12);
  ball(x,y,-1.133,.144,.144,.144,'lfff3d9',22)
 }
 for(let x of [-2.5,2.5])rod([x,3.297,-1.781],[x,3.646,-1.781],.009,brass);
 roundBox(-.288,.457,-2.116,5.991,.909,1.029,.186,'e6b68b');
 for(let j=0;j<58;j++)for(let k=0;k<4;k++)box(-3.055+j*.098,.178+k*.193,-1.589,.094,.188,.037,'f0d2ad');
 roundBox(-.284,.964,-2.097,6.124,.102,1.185,.204,'f9e6ce');
 box(-.198,.89,-1.564,5.651,.023,.028,light);
 shade(-.248,-2.216,7.168,2.373);
 grinder(-2.518,1.017,-2.137,'49342b');
 let X=.419;
 for(let y of [1.043,1.394,1.737]){
  box(X,y,-1.941,3.135,.026,.724,y>1.7?'gffffff':'f6dfbc');
  box(X,y,-1.567,3.155,.024,.018,brass);
  if(y>1.7)break;
  for(let i=0;i<3;i++){
   let x=X+(i-1)*1.011;
   roundBox(x,y+.03,-1.94,.911,.034,.575,.065,parchment);
   for(let k=-1;k<=1;k++)for(let m=0;m<2;m++)muffin(x+k*.263,y+.047,-1.796-.262*m,i);
   box(x,y+.053,-1.663,.344,.115,.009,'fff0d7');
   sign(x,y+.06,-1.655,.289,.039,['Blueberry crumble','Double chocolate','Lemon poppy'][i],'734527','400 170px Georgia')
  }
 }
 for(let s of [-1,1]){
  for(let t of [-1,1])box(X+s*1.561,1.39,-1.939+t*.37,.022,.717,.021,'b9a7450');
  box(X+s*1.556,1.39,-1.939,.009,.692,.71,'gffffff');
  box(X,1.703,-1.94+s*.33,3.086,.019,.026,light)
 }
 panel(X,1.39,-1.555,3.114,.686,'gffffff');
 for(let i=0;i<2;i++)for(let k=0;k<2;k++)loafBox(1.991+i*.602,1.052+k*.247,-3.85);
 for(let i=0;i<2;i++)loafBox(2.334,1.016+i*.247,-2.133);
 flowers(3.453,1.054,-3.847,.503);
 for(let j=0;j<3;j++)dishes(-.729+j*.469,1.053,-3.762,'f2dabf',5+j);
 teaTable(3.19,-.903,false);
 frame(-3.58,0,-.936,0,()=>planter(.35,.745));flowers(-3.58,.716,-.942,.66)
}
