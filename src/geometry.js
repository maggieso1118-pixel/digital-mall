// All distances in metres. Local +Z faces out of a shop, +Y is up.
const materials=['','w','m','p','g','l','t','d','f','c','r','a','h','s','b','v','o','i','k'];
// plaster, timber, metal, polished, glass, light, photo, text, limestone floor,
// contact, ribbed, garden, foliage, sky, bronze, velvet, oak floor, interior tile, neutral light
const palette=new Map();
function ink(s){
 if(palette.has(s))return palette.get(s);
 const n=parseInt(s.slice(-6),16),v=[(n>>16)/255,(n>>8&255)/255,(n&255)/255,materials.indexOf(s.slice(0,-6))];
 palette.set(s,v);return v
}
let sections=[],groups,origin=[0,0,0],ca=1,sa=0;
function frame(x,y,z,a,fn){
 let prev=[origin,ca,sa]; origin=pt(x,y,z);[ca,sa]=[ca*cos(a)-sa*sin(a),sa*cos(a)+ca*sin(a)];fn();[origin,ca,sa]=prev;
}
const pt=(x,y,z)=>[origin[0]+ca*x+sa*z,origin[1]+y,origin[2]-sa*x+ca*z];
const dir=(x,y,z)=>[ca*x+sa*z,y,-sa*x+ca*z];
function section(id,fn){
 groups=Array.from({length:5},()=>({v:[],e:[]}));
 fn();
 sections.push({id,parts:groups.map(({v,e})=>({v:new Float32Array(v),e:new Uint32Array(e)}))});groups=null
}
const unit=v=>{let l=hypot(...v)||1;return v.map(x=>x/l)};
const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
function quad(a,b,c,d,col,n=null,rect=[0,0,1,1]){
 let k=ink(col),m=k[3],g=groups[m===4?4:m===9?3:[8,16,17].includes(m)?2:[5,6,7,11,13,18].includes(m)?1:0],i=g.v.length/12;
 n=n||unit(cross(sub(b,a),sub(d,a)));
 const [u,v,U,V]=rect;
 function add(p,j,x,y){g.v.push(...pt(...p),...dir(...(n[j] instanceof Array?n[j]:n)),...k,x,y)}
 add(a,0,u,V);add(b,1,U,V);add(c,2,U,v);add(d,3,u,v);
 g.e.push(i,i+1,i+2,i,i+2,i+3)
}
function panel(x,y,z,w,h,col,uv){quad([x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z],col,[0,0,1],uv)}
function plane(x,y,z,w,d,col){quad([x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2],col,[0,1,0])}
function shade(x,z,w,d,y=.006,c='c888888'){plane(x,y,z,w,d,c)}
function box(x,y,z,w,h,d,c){
 const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,f=z+d/2,k=z-d/2;
 quad([l,b,f],[r,b,f],[r,t,f],[l,t,f],c,[0,0,1]);quad([r,b,k],[l,b,k],[l,t,k],[r,t,k],c,[0,0,-1]);
 quad([r,b,f],[r,b,k],[r,t,k],[r,t,f],c,[1,0,0]);quad([l,b,k],[l,b,f],[l,t,f],[l,t,k],c,[-1,0,0]);
 quad([l,t,f],[r,t,f],[r,t,k],[l,t,k],c,[0,1,0]);quad([l,b,k],[r,b,k],[r,b,f],[l,b,f],c,[0,-1,0])
}
function lathe(x,y,z,profile,c,N=28,rz=1){
 for(let j=1;j<profile.length;j++){
 let [a,h]=profile[j-1],[b,k]=profile[j],dy=k-h,dr=a-b;
 const point=(i,r,H)=>[x+sin(i)*r,y+H,z+cos(i)*r*rz],nm=i=>unit([sin(i)*dy,dr,cos(i)*dy/rz]);
 for(let i=0;i<N;i++){
 let u=tau*i/N,v=tau*(i+1)/N,nu=nm(u),nv=nm(v);
 quad(point(u,a,h),point(v,a,h),point(v,b,k),point(u,b,k),c,[nu,nv,nv,nu]);
 }}
}
function cyl(x,y,z,r,h,c,N=24,rz=1,r2=r){lathe(x,y-h/2,z,[[0,0],[r,0],[r2,h],[0,h]],c,N,rz)}
function ball(x,y,z,w,h,d,c,N=14){let p=[];for(let i=0;i<=N/2;i++){let a=PI*(i*2/N-.5);p.push([w*cos(a),h*sin(a)])}lathe(x,y,z,p,c,N,d/w)}
function rod(a,b,r,c,N=8,t=r){
 const axis=unit(sub(b,a)),u=unit(cross(axis,abs(axis[1])<.9?[0,1,0]:[1,0,0])),v=cross(axis,u);
 const nm=i=>u.map((x,j)=>x*cos(i)+v[j]*sin(i)),shift=(p,n,r)=>p.map((x,j)=>x+r*n[j]);
 for(let i=0;i<N;i++){let m=nm(i*tau/N),n=nm((i+1)*tau/N);quad(shift(a,m,r),shift(a,n,r),shift(b,n,t),shift(b,m,t),c,[m,n,n,m])}
}
function loop(x,y,z,r,thick,c,N=60,vertical=false,start=0,end=tau){
 let p=a=>vertical?[x+r*cos(a),y+r*sin(a),z]:[x+r*cos(a),y,z+r*sin(a)];
 for(let i=0;i<N;i++)rod(p(start+(end-start)*i/N),p(start+(end-start)*(i+1)/N),thick,c,8)
}
function roundBox(x,y,z,w,h,d,r,c){
 let pts=[];
 for(let i=0;i<4;i++)for(let j=0;j<=7;j++){
 let a=(i+j/7)*PI/2;pts.push([x+(i<2?1:-1)*(w/2-r)+r*sin(a),z+(i===0||i===3?1:-1)*(d/2-r)+r*cos(a),[sin(a),0,cos(a)]])}
 let bot=y-h/2,top=y+h/2;
 pts.forEach(([a,b,n],i)=>{let [u,v,m]=pts[(i+1)%pts.length];
 quad([a,bot,b],[u,bot,v],[u,top,v],[a,top,b],c,[n,m,m,n]);
 quad([x,top,z],[a,top,b],[u,top,v],[x,top,z],c,[0,1,0]);
 quad([x,bot,z],[u,bot,v],[a,bot,b],[x,bot,z],c,[0,-1,0])})
}
function arch(x,z,r,spring,top,d,col){
 for(let i=0;i<36;i++){
 let a=i*PI/36,b=(i+1)*PI/36,l=x-r*cos(a),m=x-r*cos(b),u=spring+r*sin(a),v=spring+r*sin(b);
 quad([l,u,z],[m,v,z],[m,top,z],[l,top,z],col,[0,0,1]);
 quad([m,v,z-d],[l,u,z-d],[l,top,z-d],[m,top,z-d],col,[0,0,-1]);
 quad([l,u,z-d],[m,v,z-d],[m,v,z],[l,u,z],col,[cos((a+b)/2),-sin((a+b)/2),0])
 }}
let atlas,ctx,labels={},labCount=0;
async function textures(){
 atlas=document.createElement('canvas');atlas.width=atlas.height=4096;ctx=atlas.getContext('2d');
 await Promise.all(Object.keys(photos).map(async key=>{let im=new Image; im.src=photos[key]; await im.decode();
 if(key==='editorial'){
 for(let j=0;j<6;j++){let [u,v]=adUV(j);ctx.drawImage(im,(j%3)*im.width/3,Math.floor(j/3)*im.height/2,im.width/3,im.height/2,u,v,512,768)}
 }else if(key==='garden')ctx.drawImage(im,0,0,2048,1024);
 else ctx.drawImage(im,key==='retail'?0:1536,1024,1536,1536)}));
}
function adUV(i){return i<4?[3072+i%2*512,1024+Math.floor(i/2)*768]:[2048+i%2*512,0]}
function ad(x,y,z,w,h,i){
 let [u,v]=adUV(i);
 panel(x,y,z,w,h,'tffffff',[u+5,v+6,u+507,v+762].map(a=>a/4096))
}
function photo(x,y,z,w,h,i,retail=false){
 let u=retail?(i%2)*768:1536+(i%3)*512,v=1024+(retail?Math.floor(i/2)*512:Math.floor(i/3)*768);
 panel(x,y,z,w,h,'tffffff',[u+6,v+7,u+(retail?762:506),v+(retail?505:761)].map(a=>a/4096))
}
function sign(x,y,z,w,h,label,col='ffffff',font='600 170px Arial',spacing=0){
 let id=label+font+spacing;
 if(!labels[id]){
 let n=labCount++,u=(n%4)*1024,v=2560+Math.floor(n/4)*218;
 if(n>=28){u=3072;v=(n-28)*218}
 if(n===32){u=2048;v=768}
 if(n>32)throw Error('Sign atlas capacity exceeded')
 let g=ctx;g.save();g.font=font;g.textBaseline='alphabetic';g.fillStyle='white';let letters=Array.from(label),width=letters.reduce((sum,c)=>sum+g.measureText(c).width,0)+spacing*(letters.length-1),m=g.measureText(label);
 g.translate(u+20,v+192);g.scale(984/width,170/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent));let left=0;
 for(let ch of letters){g.fillText(ch,left,-m.actualBoundingBoxDescent);left+=g.measureText(ch).width+spacing}g.restore();
 labels[id]=[u+9,v+11,u+1015,v+203].map(a=>a/4096)
 }
 panel(x,y,z,w,h,'d'+col,labels[id])
}
