let camera=arrival.slice(),keys={},drag=null,route=null,ready=false,dirty=true,vel=[0,0],current=null;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),dialog=$('dir'),act=$('act'),hint=$('hint');
const qs=new URLSearchParams(location.search);
function free(x,z){
 if(z>26.48)return z<44.3&&abs(x)<(z<32?1.85:min(6.2,1.85+(z-32)*.67));if(z< -26.48)return false;
 if(abs(x)>6.04){
 let p=doors.find(d=>d.s*x>0&&abs(d.z-z)<3.95);
 if(!p)return false;
 let d=abs(x)-hall,w=abs(z-p.z);
 if(d<1.1&&w>1.39)return false;
 if(p.id==='rhode')return d<6.57&&w<1.57;
 if(d>7.25||w>3.28||(d>2.6&&d<5.32&&w<1.99))return false;
 }
 for(let [u,v,r,h] of obstacles)if(h?abs(x-u)<r&&abs(z-v)<h:hypot(u-x,v-z)<r)return false;
 return true
}
function clear(a,b){
 let k=max(1,Math.ceil(hypot(b[0]-a[0],b[1]-a[1])/.095));for(let j=1;j<=k;j++)if(!free(a[0]+(b[0]-a[0])*j/k,a[1]+(b[1]-a[1])*j/k))return false;return true
}
function path(start,goal){
 if(!free(...goal))return null;if(clear(start,goal))return [goal];
 let queue=[start],prev=new Map([[start,null]]),seen=new Set();
 for(let i=0;i<queue.length;i++){
 let p=queue[i];
 if(hypot(p[0]-goal[0],p[1]-goal[1])<1.1&&clear(p,goal)){
 let out=[goal];while(p){out.unshift(p);p=prev.get(p)}
 let result=[];for(let j=0;j<out.length-1;){let k=out.length-1;while(k>j+1&&!clear(out[j],out[k]))k--;result.push(out[k]);j=k}return result
 }
 for(let [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){
 let x=Math.round(p[0]*3)+dx,z=Math.round(p[1]*3)+dz,id=x*1000+z;if(seen.has(id))continue;
 let next=[x/3,z/3];if(free(...next)&&clear(p,next)){queue.push(next);seen.add(id);prev.set(next,p)}
 }}
 return null
}
function stop(){route=null;keys={};vel=[0,0];drag=null;dirty=true}
function used(){hint.style.opacity=0}
function jump(pose){stop();camera=pose.slice();used()}
const delta=a=>atan2(sin(a),cos(a));
function go(target){
 stop();used();let list=path(camera,target);if(!list)return;
 let total=0,q=camera;
 for(let p of list){total+=hypot(p[0]-q[0],p[1]-q[1]);q=p}
 let end=[target[0],target[1],target[2]??camera[2],target[3]??camera[3]];
 if(reduced.matches){jump(end);return}
 route={list,start:camera.slice(),end,total,t:0,time:max(.58,total/4.55+.44,abs(delta(end[2]-camera[2]))*.57)}
}
function enter(p){go([p.s*(hall+(p.id==='our-place'?1.16:1.55)),p.z,p.s*PI/2,p.id==='our-place'?-.045:-.028])}
function leave(p){go([p.s*3.74,p.z,-p.s*PI/2,.067])}
function nearby(){
 let [x,z,a]=camera;
 return doors.find(p=>p.s*x>hall-.08&&abs(z-p.z)<4||p.s*x>-.25&&abs(z-p.z)<3.52&&p.s*sin(a)>.61)
}
let flight=null;
const tabs=['home','about','builder'];
function finish(){
 if(flight){camera=flight.end.slice();flight=null;dirty=true}
 $('skip').hidden=true
}
function visit(p){
 finish();stop();current=p;
 let reading=!!p?.story;
 document.body.classList.toggle('reading',reading);
 $('story').hidden=!reading;
 personal.forEach(d=>$(d.id).hidden=d!==p);
 let active=reading?personal.indexOf(p)+1:0;
 tabs.forEach((id,i)=>i===active?$(id).setAttribute('aria-current','page'):$(id).removeAttribute('aria-current'));
 if(reading){$('story').scrollTop=0;$(p.id).querySelector('h1').focus({preventScroll:true})}
 else $('home').focus({preventScroll:true});
 if(!ready)return;
 act.hidden=$('arcade').hidden=true;
 resize();
 let end=reading?shopPose(p,0,1.42,0,.027):p?vantage(p):arrival;
 let start=reading?shopPose(p,0,4.8,0,.068):p?[end[0]-sin(end[2])*1.2,end[1]+cos(end[2])*1.2,...end.slice(2)]:[0,40,0,.09];
 if(reading&&camera[1]>40&&abs(camera[2])<.35)start=camera.slice();
 if(reduced.matches||!canvas.clientHeight){jump(end);fy=focalLength(end[1]);return}
 camera=start.slice();flight={start,end,begin:performance.now(),duration:reading?850:570};
 $('skip').hidden=false
}
tabs.forEach((id,i)=>$(id).onclick=()=>visit(personal[i-1]));
$('skip').onclick=finish;
$('arcade').onclick=()=>{finish();jump(arcadeView);current=null};

function updateAct(){
 $('arcade').hidden=!!flight||camera[1]<39||!!current?.story;
 if(current?.story||flight){act.hidden=true;return}
 let p=nearby(),inside=p&&p.s*camera[0]>hall-.08;
 act.hidden=!p||!!route;
 if(p&& !act.hidden){act.textContent=inside?'← Concourse':'Enter '+p.name+'  →';act.onclick=()=>inside?leave(p):enter(p)}
}
function hit(X,Y){
 let [x,z,a,b]=camera,[f,r,u]=basis(a,b),j=(2*X/canvas.clientWidth-1)*aspect/fy,k=(1-2*(Y-canvas.offsetTop)/canvas.clientHeight)/fy;
 let [dx,dy,dz]=f.map((t,i)=>t+j*r[i]+k*u[i]),dist=dy<0?-1.59/dy:Infinity;
 for(let d of personal){
  let [u,w]=localShop(d,x,z),[du,dw]=localShop(d,d.x+dx,d.z+dz),q=-w/dw;
  if(w>0&&q>0&&q<dist&&abs(u+du*q)<4.34&&1.59+dy*q<4.85)return d
 }
 let s=Math.sign(dx),t=(s*hall-x)/dx,at=z+dz*t,p=places.find(p=>p.s===s&&abs(at-p.z)<4.37);
 if(abs(x)<hall){
 let m=(0-x)*dx+(-18.5-z)*dz,range=dx*dx+dz*dz;
 if(m>0&&m/range<min(abs(dx)<.00001?Infinity:t,dist)&&hypot(x+dx*m/range,z+18.5+dz*m/range)<1.65&&1.59+dy*m/range<3.55)return byId('olipop');
 if(t>0&&t<=dist&&1.59+t*dy<4.75&&p){
 for(let [u,v,r,h] of obstacles){
 let q=((u-x)*dx+(v-z)*dz)/range;
 if(q>0&&q<t&&hypot(x+q*dx-u,z+q*dz-v)<(h?.43:.87)&&1.59+q*dy<(h?.47: r>1.45?3.65:.86))return
 }
 return p
 }
 }
 if(dist<40){let u=x+dx*dist,v=z+dz*dist;for(let i=1;i>.04;i-=.025)if(free(x+(u-x)*i,z+(v-z)*i))return [x+(u-x)*i,z+(v-z)*i]}
}
function vantage(p){
 if(aspect>=.8)return p.approach;
 if(!p.s)return [0,-11.4,0,.024];
 if(p.id==='kith')return [-2.29,p.z,-PI/2,.183];
 return p.approach
}
function tap(x,z){
 let p=hit(x,z);if(!p)return;
 if(p.story)visit(p);else if(Array.isArray(p))go(p);else if(p.walk&&nearby()===p)enter(p);else visit(p)
}
function openDirectory(){
 finish();
 stop();used();
 $('list').replaceChildren();
 function choice(name,type,pose,p){
 let el=document.createElement('button');el.textContent=name;
 let s=document.createElement('small');s.textContent=type;el.append(s);
 if(p&&((hypot(camera[0]-pose[0],camera[1]-pose[1])<.52&&abs(delta(camera[2]-pose[2]))<.54)||(p.s*camera[0]>6.45&&abs(camera[1]-p.z)<4)))el.setAttribute('aria-current','true');
 el.onclick=()=>{dialog.close();visit(p)};
 $('list').append(el)
 }
 choice('The Mall','Return to arrival',arrival);
 for(let d of personal)choice(d.name,d.type,shopPose(d,0,1.42),d);
 for(let p of places){
 if(ready)choice(p.name,p.type,vantage(p),p);
 else{let article=document.createElement('p');article.textContent=p.name+' · '+p.desc;$('list').append(article)}
 }
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0
}
$('directory').onclick=openDirectory;$('close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.clientX>dialog.getBoundingClientRect().right)dialog.close()};
if(matchMedia('(pointer:coarse)').matches||innerWidth<620)hint.textContent='Drag to look  ·  Tap to walk';
canvas.onpointerdown=e=>{if(!ready||current?.story||!e.isPrimary||e.button!==0)return;finish();stop();used();canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,a:camera[2],b:camera[3],moved:false}};
canvas.onpointermove=e=>{
 if(!ready||current?.story||!e.isPrimary)return;
 if(!drag){let p=hit(e.clientX,e.clientY);canvas.style.cursor=p&&!Array.isArray(p)?'pointer':'grab';return}
 let dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(hypot(dx,dy)>5)drag.moved=true;
 if(drag.moved){camera[2]=drag.a-dx*3.08/max(540,innerWidth);camera[3]=clamp(drag.b+dy*1.87/innerHeight,-1.14,1.19);dirty=true}
};
canvas.onpointerup=e=>{if(e.isPrimary&&drag&&!drag.moved)tap(e.clientX,e.clientY);drag=null};
canvas.onpointercancel=stop;window.onblur=stop;
window.onkeydown=e=>{
 if(dialog.open||e.ctrlKey||e.metaKey||e.altKey)return;
 let k=e.key.toLowerCase();
 if(k==='escape'&&flight){finish();return}
 if(k==='escape'&&current?.story){visit();return}
 if(k==='m'){openDirectory();return}
 if(!ready||current?.story)return;
 if(k==='escape'){let p=nearby();if(route)stop();else if(p&&camera[0]*p.s>hall-.08)leave(p);return}
 if(k==='enter'&&document.activeElement===canvas&&!act.hidden){act.click();return}
 if(!['w','a','s','d','arrowleft','arrowright','arrowdown','arrowup','q','e'].includes(k))return;
 e.preventDefault();finish();route=null;keys[k]=1;used()
};
window.onkeyup=e=>{delete keys[e.key.toLowerCase()]};
function tick(dt){
 if(route){
 let r=route;r.t+=dt;let t=min(1,r.t/r.time),s=t*t*(3-2*t),left=s*r.total,a=r.start;
 for(let b of r.list){let l=hypot(b[0]-a[0],b[1]-a[1]);
 if(left<=l+.0001){let f=l>.0001?left/l:1;camera[0]=a[0]+f*(b[0]-a[0]);camera[1]=a[1]+f*(b[1]-a[1]);break}
 left-=l;a=b}
 camera[2]=r.start[2]+s*delta(r.end[2]-r.start[2]);camera[3]=r.start[3]+s*(r.end[3]-r.start[3]);
 if(t>=1){camera=r.end;route=null}
 dirty=true;return
 }
 let k=(...names)=>names.some(n=>keys[n])?1:0;
 let f=k('w','arrowup')-k('s','arrowdown'),u=k('d')-k('a'),turn=k('arrowright','e')-k('arrowleft','q');
 let a=camera[2]+=turn*dt*1.77,m=2.95/max(1,hypot(f,u));
 let v=[(sin(a)*f+cos(a)*u)*m,(-cos(a)*f+sin(a)*u)*m];
 for(let j=0;j<2;j++){
 vel[j]+=(v[j]-vel[j])*(1-Math.exp(-dt*15));if(abs(vel[j])<.004)vel[j]=0;
 let test=camera.slice();test[j]+=vel[j]*dt;if(free(...test))camera[j]=test[j]
 }
 dirty=dirty||turn!==0||abs(vel[0])+abs(vel[1])>.001
}
let last=0,count=0,startTime=0;
function animate(t){
 let dt=min(.062,(t-last)/1000);last=t;
 if(flight){
  let {start,end,begin,duration}=flight,u=clamp((performance.now()-begin)/duration,0,1);
  camera=start.map((v,i)=>v+(end[i]-v)*u*u*(3-2*u));dirty=true;
  if(u===1)finish()
 }else if(!dialog.open&&!current?.story)tick(dt);
 if(dirty||qs.has('perf')){draw(camera);updateAct();dirty=false;
 if(qs.has('perf')){if(!startTime)startTime=t;if(++count===60){$('perf').hidden=false;$('perf').textContent=[canvas.width,canvas.height,Math.round(59000/(t-startTime))+' fps',...camera.map(a=>a.toFixed(2)),gl.getError()].join(' · ');startTime=count=0}}
 }
 requestAnimationFrame(animate)
}
function fallback(error){
 ready=false;$('load').hidden=true;$('err').hidden=false;$('err').textContent=qs.has('directory')?'Directory mode':'The 3D view could not open. Reload with hardware acceleration enabled. '+error.message;
 document.body.classList.add('flat');$('plain').hidden=false;
 $('arcade').hidden=act.hidden=true;finish();$('intro').textContent='Explore the collection'
}
async function main(){
 try{if(qs.has('directory'))throw Error('Directory mode.');await textures();build();setup();
 if(qs.has('view')){let pose=qs.get('view').split(',').map(Number);if(pose.length===4&&pose.every(Number.isFinite)&&free(...pose))camera=pose}
 if(qs.has('review')&&/^[0-5]$/.test(qs.get('review'))){review();return}
 draw(camera);ready=true;$('load').hidden=true;if(current)visit(current);updateAct();
 setTimeout(used,7200);requestAnimationFrame(animate);
 window.onresize=()=>{resize();dirty=true};
 canvas.onwebglcontextlost=e=>{e.preventDefault();fallback(Error('Graphics context lost.'))};canvas.onwebglcontextrestored=()=>location.reload()
 }catch(e){fallback(e)}
}
main()
// Repeatable art direction checks. ?review=0,1,2,3
function review(){
 const shots=[arrival,...places.map(p=>p.approach),[8.44,13.5,PI/2,-.07],[-8.44,-22.5,-PI/2,-.07],[.23,-14.56,PI,.094],[3.74,13.5,-PI/2,.067],[0,19,0,.04],[-2.72,-10.28,.14,.05],[-12.4,-20.3,-2.4,-.16],[1.84,-23.02,2.8,.08],[6.53,13.5,PI/2,.08],[-6.56,-22.5,-PI/2,.04]];
 const c=document.createElement('canvas');c.width=1440;c.height=900;
 const cx=c.getContext('2d');let i=0;
 function capture(){
 draw(shots[Number(qs.get('review'))*4+i]);cx.drawImage(canvas,i%2*720,Math.floor(i/2)*450,720,450);
 if(++i<4)requestAnimationFrame(capture);else{
 c.style='width:100vw;height:100dvh;display:block';document.body.replaceChildren(c);document.title='Views ready'}
 }
 capture()
}
