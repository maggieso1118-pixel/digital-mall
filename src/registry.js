'use strict';
const places=[
 ['alo','Alo Yoga',-1,22.5,'Apparel','Open trusses, pale oak and tonal layers.'],
 ['mejuri','Mejuri',1,22.5,'Jewelry','A travertine jewel box with a suspended strand of light.'],
 ['skims','SKIMS',-1,13.5,'Apparel','A sand-coloured gallery of slips and soft knits.'],
 ['rhode','Rhode',1,13.5,'Walk in','A chrome and pearl skincare studio with a row of illuminated mirrors.'],
 ['kith','Kith',-1,4.5,'Streetwear','A concentric timber ceiling above a collection of sneakers.'],
 ['glossier','Glossier',1,4.5,'Beauty','Blush lacquer, oversized forms and a lipstick island.'],
 ['monos','Monos',-1,-4.5,'Travel','Ribbed luggage under a sequence of mineral arches.'],
 ['edikted','Edikted',1,-4.5,'Fashion','An illuminated heart frames a denim and pink edit.'],
 ['gymshark','Gymshark',-1,-13.5,'Athletics','Mint platforms and technical apparel in a steel frame.'],
 ['rare-beauty','Rare Beauty',1,-13.5,'Beauty','Rose-coloured vanities with globe lights and liquid blush.'],
 ['our-place','Our Place',-1,-22.5,'Walk in','A terracotta kitchen with cookware, tableware and a communal island.'],
 ['david-protein','David Protein',1,-22.5,'Sampling bar','A gold and espresso tasting counter on the garden court.'],
 ['olipop','OLIPOP',0,-18.5,'Soda stand','A striped garden kiosk surrounded by café seating.']
].map(([id,name,s,z,type,desc],i)=>({id,name,s,z,type,desc,walk:type==='Walk in',index:i,
 approach:s?[s*(id==='kith'?2.34:id==='glossier'?1.4:.6),z,s*Math.PI/2,id==='kith'?.183:.082]:[0,z+5,0,0]}));
const doors=places.filter(p=>p.walk);
const byId=id=>places.find(p=>p.id===id);
const arcadeView=[.12,21.6,-.028,.102];
const arrival=[0,42.9,0,.121];
const personal=[
 {id:'matcha',name:'Maggie’s Matcha',type:'About me',s:-1},
 {id:'muffins',name:'Maggie’s Muffins',type:'Entrepreneurial side',s:1}
].map(p=>({...p,story:true,x:p.s*6.35,z:32.85,angle:-p.s*.65}));
const destinations=[...personal,...places];
function shopPose(p,u,w,yaw=0,pitch=0){
 let a=p.angle;
 return [p.x+cos(a)*u+sin(a)*w,p.z-sin(a)*u+cos(a)*w,-a+yaw,pitch]
}
function localShop(p,x,z){
 let a=p.angle;
 return [(x-p.x)*cos(a)-(z-p.z)*sin(a),(x-p.x)*sin(a)+(z-p.z)*cos(a)]
}
const hall=6.5, depth=9, half=4.5;
const PI=Math.PI, tau=PI*2,{sin,cos,min,max,abs,hypot,atan2,sqrt}=Math;
const clamp=(v,a,b)=>max(a,min(v,b));
let seed=33472;
const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
const $=s=>document.getElementById(s);
