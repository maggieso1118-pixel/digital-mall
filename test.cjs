// Standalone unit checks for all navigation anchors and the geometry build.
const fs=require('node:fs'),assert=require('node:assert/strict');
const code=['registry','geometry','render','arcade','boutiques','court','controls'].map(f=>fs.readFileSync(__dirname+'/src/'+f+'.js','utf8')).join('\n').replace('\nmain()','');
const check=`
ctx={save(){},restore(){},measureText(){return {width:77,actualBoundingBoxAscent:20,actualBoundingBoxDescent:5}},fillText(){},translate(){},scale(){}};
build();
console.log('Signs',labCount,'Triangles',sections.flatMap(s=>s.parts).reduce((n,p)=>n+p.e.length/3,0));
assert(labCount<=33);
assert.equal(places.length,13);assert.equal(new Set(places.map(p=>p.id)).size,13);
for(let {parts} of sections)for(let {v,e} of parts){
 assert(v.every(Number.isFinite));assert(e.every(i=>i<v.length/12));
 for(let i=9;i<v.length;i+=12)assert(v[i]>=0)
}
let n=0;for(aspect of [1.78,.46]){
 const all=[arrival,...places.map(vantage)];
 for(let a of all)for(let b of all){
 assert(free(...a),'unreachable '+a);
 let points=path(a,b);assert(points,JSON.stringify([a,b]));
 let p=a;for(let q of points){assert(clear(p,q));p=q}n++;
 }
}
console.log('Path checks',n);
for(let d of doors){
 jump(d.approach);assert.equal(nearby(),d);enter(d);
 while(route){tick(.016);assert(free(...camera))}
 assert(d.s*camera[0]>hall);
 leave(d);while(route){tick(.016);assert(free(...camera))}
 assert(d.s*camera[0]<hall);
}
camera=arrival.slice();keys={w:1};for(let i=0;i<1000;i++){tick(.026);assert(free(...camera))}
stop();assert(camera[1]<arrival[1]-2);
reduced.matches=true;go(byId('skims').approach);assert.equal(route,null);assert.deepEqual(camera,byId('skims').approach);
for(let [width,height,top] of [[390,732,112],[1280,716,84],[320,456,112]]){
 Object.assign(canvas,{clientWidth:width,clientHeight:height,offsetTop:top});
 camera=arrival.slice();aspect=width/height;fy=focalLength(camera[1]);
 for(const d of personal){
  const x=width*(.5+d.s*.30),y=top+height*.52;
  assert.equal(hit(x,y),d);
 }
}
console.log('Passed 6 storefront hit tests');
fallback(Error('Test WebGL failure'));
$('about').onclick();assert.equal(current.id,'matcha');assert(!$('story').hidden);
$('builder').onclick();assert.equal(current.id,'muffins');assert($('matcha').hidden);
window.onkeydown({key:'Escape'});assert($('story').hidden);
console.log('Passed fallback navigation and Escape');
console.log('Passed navigation, geometry, collision and reduced-motion checks.');
`;
const elements=new Map();
const doc={body:{classList:{add(){},toggle(){}}},getElementById(id){
 if(!elements.has(id))elements.set(id,{style:{},setAttribute(){},removeAttribute(){},querySelector(){return this},focus(){}});
 return elements.get(id)
}};
new Function('assert','document','window','matchMedia','location','innerWidth',code+'\n'+check)(assert,doc, {},()=>({matches:false}),{search:''},1280);
