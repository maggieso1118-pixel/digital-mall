const chalk='eadfcd',oak='wac7346',brass='baf874d',steel='mc6c4c0',dark='302c29',light='lfff4ce',white='f3ece3';
const obstacles=[];
function plant(x,y,z,size,count=45,flower=false){
 let leaves=flower?['hffc1c1','hf793a7','hffe6da','hf78792']:['h365027','h566a2c','h233d22','h728443','h98a055'];
 for(let i=0;i<count;i++){
 let a=rnd()*tau,r=size*(.18+rnd()*.88),h=size*(.26+rnd()*.82);
 let u=x+r*sin(a),v=z+r*cos(a),b=y+h;
 rod([x,y,z],[u,b,v],.006*size,'h526033',4);
 if(flower){ball(u,b,v,size*.13,size*.12,size*.15,leaves[i%4],6);continue}
 for(let j=0;j<4;j++){
 let A=a+(j%2?1:-1)*(.4+rnd()),l=size*(.2+rnd()*.38),w=l*.21;
 let m=u-sin(a)*r*j*.15,n=v-cos(a)*r*j*.15,k=b-h*j*.13;
 let X=m+l*sin(A)*.58,Z=n+l*cos(A)*.58,Y=k+l*.34;
 let tip=k+l*(rnd()*.65-.19),c=leaves[Math.floor(rnd()*5)];
 function leaf(t,s){
 let b=t*t,span=w*sin(t*PI)*s;
 return [m+l*t*sin(A)+span*cos(A),k+(tip-k)*b+l*(.22-.065*abs(s))*sin(t*PI),n+l*t*cos(A)-span*sin(A)]
 }
 for(let h=0;h<4;h++)for(let s of [-1,1])quad(leaf(h/4,0),leaf(h/4,s),leaf((h+1)/4,s),leaf((h+1)/4,0),c,[sin(A)*.67+s*.3,.68-h*.1,cos(A)*.67])
 }}
}
function tree(x,z,r=1.38){
 obstacles.push([x,z,r+.19]);shade(x,z,r*3.6,r*3.6,.009,'ceeeeee');
 cyl(x,.185,z,r*.89,.37,'978578',64);
 cyl(x,.397,z,r,.11,'w9a6034',72);
 cyl(x,.449,z,r*.76,.09,'dfd3be',64);
 cyl(x,.497,z,r*.72,.015,'352921',64);
 for(let j=0;j<14;j++){let a=tau*j/14;plant(x+.66*sin(a),.5,z+.66*cos(a),.31,17)}
 function fork(p,q,w,level){
 rod(p,q,w,'w654934',9,w*.63);
 if(!level){
 for(let i=0;i<82;i++){
 let a=tau*rnd(),b=rnd()*2-1,k=.63*Math.cbrt(rnd()),u=q[0]+sin(a)*k*sqrt(1-b*b),v=q[2]+cos(a)*k*sqrt(1-b*b),y=q[1]+b*k*.79;
 let A=tau*rnd(),l=.095+rnd()*.16,h=l*(rnd()-.5),W=l*.27;
 quad([u,y,v],[u+sin(A)*l*.5+W*cos(A),y+h*.6+.04,v+cos(A)*l*.5-W*sin(A)],[u+sin(A)*l,y+h,v+cos(A)*l],[u+sin(A)*l*.5-W*cos(A),y+h*.6+.04,v+cos(A)*l*.5+W*sin(A)],['h405326','h6c792c','h2e4622','h879541','h95a34b','h435f26'][i%6],[sin(A)*.8,rnd(),cos(A)*.8])
 }return}
 let start=rnd()*tau;
 for(let j=0;j<(level===3?5:3);j++){
 let a=start+j*2.39,l=(.29+rnd()*.68)*(level*.32+.28);
 fork(q,[q[0]+sin(a)*l,q[1]+(.25+rnd()*.58)*(.51+level*.26),q[2]+cos(a)*l],w*.52,level-1)}
 }
 fork([x,.48,z],[x+.16,1.91,z-.06],.155,3)
}
function arcade(){
 plane(0,0,0,13.04,54.2,'fd1c6b8');
 plane(0,10.86,9,30,119,'sffffff');
 for(let s of [-1,1]){
 frame(s*hall,0,0,-s*PI/2,()=>{
 box(0,4.86,.14,54,.35,1.24,'d2c0a8');
 box(0,4.69,.69,54,.049,.17,brass);
 box(0,5.04,.59,54,.044,.15,light);
 box(0,5.85,-.16,54,1.58,.45,'e6d8bf');
 box(0,6.46,.97,54,.38,2.68,chalk);
 box(0,6.25,1.05,54,.058,2.45,oak);
 for(let j=0;j<16;j++)box(0,6.18,.11+j*.14,54,.14,.07,'wc58c55');
 box(0,6.32,2.35,54,.62,.17,white);
 box(0,6.06,2.245,54,.042,.036,light);
 for(let j=-27;j<=27;j+=9){
 box(j,2.34,.07,.39,4.68,.55,'d6c6ae');box(j,.125,.1,.415,.25,.57,brass);
 for(let k=-2;k<=2;k++)box(j+k*.067,2.48,.354,.021,4.39,.032,'efe3ce');
 }
 for(let j=-26.5;j<27;j+=1.5){
 box(j,5.61,.14,.034,1.13,.24,oak);
 if(j%3<1)plant(j,5.05,.46,.3,12)
 }
 for(let j=-25.5;j<27;j+=3){
 cyl(j,4.667,.515,.076,.035,dark);cyl(j,4.647,.515,.052,.013,light);
 }
 });
 }
 for(let i=-4;i<=4;i++){
 let a=i*PI/8;
 box(4.15*sin(a),6.42+2.55*cos(a),9,.075,.095,72.3,'e4e1d8')
 }
 for(let j=-27;j<=45;j+=2.25){
 for(let i=0;i<28;i++){
 let a=i*PI/28,b=(i+1)*PI/28;
 let p=(a,d,z)=>[(4.19-d)*cos(a),6.42+(2.56-d)*sin(a),z];
 let w=j%9===0?.146:.049,h=j%9===0?.32:.125;
 for(let t of [-w,w])quad(p(a,0,j+t),p(b,0,j+t),p(b,h,j+t),p(a,h,j+t),'f6f1e7',[0,0,Math.sign(t)]);
 quad(p(a,h,j+w),p(b,h,j+w),p(b,h,j-w),p(a,h,j-w),'f3ebdc',[-cos(a),-sin(a),0]);
 }}
 for(let s of [-1,1])frame(0,0,s>0?45:-27,s>0?PI:0,()=>{
 panel(0,4,-2.2,20,10,'affffff',[.002,.002,.498,.248]);
 for(let j=-4;j<=4;j++){
 let h=2.56*sqrt(1-sqJS(j*.225));
 box(j*.934,6.17+h/2,.02,.054,h,.102,'f6f0df');
 }
 box(0,6.12,.03,13.15,.16,.26,white);
 for(let t of [-1,1])box(t*5.43,6.42,.02,2.62,.55,.27,chalk);
 box(0,5.96,.07,13.3,.25,.5,oak);
 for(let i=-3;i<=3;i++)box(i*1.85,2.93,.01,.07,5.86,.15,brass);
 box(0,3.9,0,13,.08,.16,brass);
 box(0,.12,0,13,.24,.12,brass);
 box(0,.025,-1.5,16,.05,3,'d6c9b4');
 });
 tree(-.85,5.4);tree(1.1,-8.5);tree(0,24.4,1.18);
 for(let [x,z] of [[-1.75,-.3],[1.85,10.75]]){
 obstacles.push([x,z,.65,1.66]);shade(x,z,2.2,4.7);
 roundBox(x,.19,z,.72,.38,2.85,.35,'958474');roundBox(x,.419,z,.98,.105,3.14,.48,oak);
 for(let j=-5;j<=5;j++)box(x,.471,z+j*.19,.946,.004,.006,'745038')
 }
}
function build(){
 section(null,()=>{arcade();cafe()});
 for(let p of places.filter(a=>a.s))section(p.id,()=>frame(p.s*hall,0,p.z,-p.s*PI/2,()=>boutique(p)))
 section('court',forecourt);
 for(let p of personal)section(p.id,()=>frame(p.x,0,p.z,p.angle,()=>atelier(p)))
}
