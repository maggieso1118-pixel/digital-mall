const vert=`#version 300 es
precision highp float;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in vec4 color;
layout(location=3) in vec2 UV;
out vec2 uv;
out vec3 P,N,C;
flat out int M;
uniform vec3 eye,look,right,up;
uniform vec2 scale;
uniform highp int pass;
vec3 sunProj(vec3 p){return vec3((p.x+.41*p.y)/17.,(p.z-.54*p.y-9.)/39.,.80-p.y*.15);}
void main(){
 uv=UV;P=pos;N=normal;C=color.rgb;M=int(color.a+.1);
 if(pass==2){gl_Position=vec4(sunProj(pos),1.);return;}
 vec3 v=vec3(pos.x,(pass==1?-1.:1.)*pos.y,pos.z)-eye;
 if(pass>=3)v.x=(pass==3?-12.90:12.90)-pos.x-eye.x;
 float z=dot(v,look);
 gl_Position=vec4(dot(v,right)*scale.x,dot(v,up)*scale.y,1.001*z-.10005,z);
}`;
const frag=`#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 P,N,C;
in vec2 uv;
flat in highp int M;
out vec4 col;
uniform vec3 eye,look,right,up;
uniform vec2 screen,scale;
uniform highp sampler2D depthView;
uniform sampler2D westGlass,eastGlass;
uniform highp int pass;
uniform sampler2D sheet,mirror,noiseTex;
uniform sampler2DShadow shadeMap;
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float noise(vec2 q){return texture(noiseTex,q).r-.5;}
float sunlit(){
 vec3 q=vec3(.5+(P.x+.41*P.y)/34.,.5+(P.z-.54*P.y-9.)/78.,.9-.075*P.y-.00165);
 vec2 d=vec2(.00048,.00024);
 return .25*(texture(shadeMap,q+vec3(d,0))+texture(shadeMap,q-vec3(d,0))+texture(shadeMap,q+vec3(d.x,-d.y,0))+texture(shadeMap,q+vec3(-d.x,d.y,0)));
}
float lines(float x,float width){float a=max(.00005,fwidth(x));return (1.-smoothstep(width,width+a*.7,abs(fract(x+.5)-.5)))*sat(width*2./a);}
vec3 finish(vec3 l){
 vec3 a=max(l,vec3(0.));
 return sqrt(clamp(a*(1.52*a+.18)/(a*(1.34*a+.68)+.072),0.,1.));
}
// Estimate contact occlusion from a half-resolution linearized depth neighbourhood.
float contact(vec3 n){
 vec2 a=gl_FragCoord.xy/screen;
 float z=1./gl_FragCoord.w;
 vec2 dp=1./vec2(textureSize(depthView,0));
 vec2 dir=vec2(.91,.416);
 float occ=0.;
 for(int i=0;i<14;i++){
 float rad=.021+.53*sq((float(i)+1.)/14.);
 dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
 vec2 b=(floor((a+dir*scale*rad*.5/z)/dp)+.5)*dp;
 float h=.10005/(2.001-2.*texture(depthView,b).r);
 vec2 p=(2.*b-1.)/scale;
 vec3 diff=(eye-P)+h*(look+p.x*right+p.y*up);
 float l=length(diff);
 occ+=max(0.,dot(n,diff)/max(.0001,l)-.072)*max(0.,1.-l*1.56);
 }
 return 1.-min(.54,occ*.092);
}
void main(){
 if(pass>=3&&(pass==3?-P.x:P.x)>6.27)discard;
 vec3 n=normalize(N),v=normalize(eye*vec3(1,pass==1?-1:1,1)-P);
 if(M==9){float a=dot(uv-.5,uv-.5)*4.;col=vec4(.077,.048,.028,C.r*sq(sat(1.-a)));return;}
 if(M==7||M==6||M==11){
 vec4 tex=texture(sheet,uv);
 if(M==7){if(tex.a<.39)discard;col=vec4(C,tex.a);return;}
 col=vec4(tex.rgb*(M==11?1.1:1.),1.);return;}
 if(M==5||M==18){col=vec4(C,1);return;}
 if(M==13){col=vec4(mix(vec3(.71,.842,.955),vec3(1.,1.,1.),sat(.32+noise(P.xz*.00052)*.55+noise(P.xz*.0014)*.17)),1);return;}
 float ax=abs(P.x),dist=distance(P,eye),inc=sat(abs(dot(v,n)));
 vec3 r=reflect(-v,n);
 float sky=smoothstep(.10,.7,r.y);
 float bar=pow(abs(sin((r.z+r.x*.5)*7.)),18.);
 if(M==4){
 float edge=pow(1.-inc,3.);
 float gleam=pow(max(0.,r.y+.13),6.)*.44+bar*sky*.21;
 vec2 xy=gl_FragCoord.xy/screen;
 if(abs(abs(P.x)-6.454)<.016&&abs(eye.x)<6.4&&P.z<27.&&eye.z<30.){
 vec3 env=P.x<0.?texture(westGlass,xy).rgb:texture(eastGlass,xy).rgb;
 col=vec4(env*vec3(.93,.98,1.),min(.53,.096+.50*edge+.15*sky));return;}
 col=vec4(mix(vec3(.44,.55,.58),vec3(1.),sky),min(.52,.046+edge*.46+gleam));return;}
 bool floorMat=M==8||M==16||M==17;
 vec2 q=abs(n.y)>.65?P.xz:vec2(abs(n.x)>.65?P.z:P.x,P.y);
 float grain=noise(q*.35),fine=noise(q*1.5),cloud=noise(q*.053);
 float surf=1.+grain*.049+fine*.042+cloud*.088+.108*noise(q*.0076)+.055*noise(q*.0021);
 float joint=0.;
 if(M==1||M==16){
 vec2 a=M==16?q.yx:q;
 float strips=floor(a.x*5.);
 float veins=noise(a*vec2(.72,.037)+strips*.058)+.6*noise(a*vec2(3.15,.085));
 surf+=.27*veins+.054*sin(strips*356.)-.21*lines(a.x*5.,.009);
 if(M==16)surf-=.18*lines(a.y*.55+sin(strips),.003);}
 if(M==10)surf*=.89+.14*cos(q.x*92.);
 if(M==8||M==17){
 vec2 tile=q/(M==8?1.55:.95);
 joint=max(lines(tile.x,.0015),lines(tile.y,.0015));
 surf+=.064*noise(q*vec2(.065,.76))+.034*sin(dot(floor(tile),vec2(71.8,193.1)))-.50*joint;
 }
 if(M==12)surf+=.36*cloud+.19*grain;
 vec3 base=C*C*surf;
 vec3 sunlight=normalize(vec3(-.41,1.,.54));
 float nl=sat(dot(n,sunlight)),direct=nl>.0?sunlit():0.;
 float lane=1.-smoothstep(3.7,7.6,ax);
 float y=P.y;
 float d=ax-6.5;
 float side=mod(P.z,9.)-4.5;
 if(P.z>27.){
 vec2 uvw=vec2(ax-6.35,P.z-32.85);
 d=dot(uvw,vec2(.60519,-.79608));
 side=dot(uvw,vec2(.79608,.60519));
 }
 float retail=smoothstep(-.6,.6,d);
 float warm=retail;
 if(P.x>6.&&abs(P.z-13.5)<4.5)warm*=.08;
 float ambient=.338+.205*n.y+.083*n.z-.051*n.x;
 float ao=.65+.35*smoothstep(0.,.46,y);
 if(floorMat){
 ao=1.-.29*exp(-abs(d)*3.)-.47*exp(-min(abs(45.-P.z),abs(-27.-P.z))*2.);
 if(d>0.)ao*=1.-.42*exp(-(4.5-abs(side))*2.);
 }
 float wash=exp(-sq((abs(side)-2.36)*1.27));
 float spot=exp(-sq((d-.48)*.89))*wash;
 float soffit=exp(-sq((d-.17)*1.9))*exp(-sq((y-3.65)*1.06));
 float cove=exp(-sq((abs(P.x)-5.95)*2.3)-sq((y-5.23)*4.));
 float strip=exp(-sq((abs(P.x)-4.18)*3.2)-sq((y-6.15)*2.7));
 float pool=retail*(.235+.102*cos(d*3.)+.088*cos(P.z*2.5));
 if(d>.2&&y<4.58){ao*=1.-.29*exp(-max(0.,4.37-abs(side))*1.74)-.27*exp(-abs(d-8.54)*2.3);}
 vec3 indirect=mix(vec3(1.,1.014,1.047),vec3(1.12,.985,.835),warm)*max(.11,ambient+pool+.085*lane);
 indirect+=vec3(1.,.785,.53)*(spot*.59+soffit*.51+cove*1.45+strip*.85);
 if(!floorMat&&y<4.7)indirect*=.78+.22*smoothstep(0.,.7,4.7-y);
 if(P.z>27.&&y<5.3){
 float inside=smoothstep(-.3,.35,d)*(1.-smoothstep(4.2,4.66,abs(side)));
 float lamps=.28+.72*pow(.5+.5*cos(side*4.1),3.);
 float back=exp(-sq((d-4.18)*1.6));
 float toe=exp(-sq((d-1.42)*3.7)-sq((y-.07)*7.));
 float led=exp(-sq((y-3.58)*4.3)-sq(d*3.));
 float header=exp(-sq((y-4.12)*2.4)-sq(d*4.));
 float cones=exp(-sq((y-2.77)*.91))*lamps;
 indirect=mix(indirect,vec3(1.02,.918,.765)*(.36+.19*n.y+.10*n.z+.12*lamps+.05*cos(d*6.)),inside);
 indirect+=vec3(1.,.757,.472)*(inside*(back*(.13+cones*1.25)+toe*.95+.20*exp(-sq((d-2.)*1.8)))+led*.57+header*.25);
 ao*=1.-inside*.31*exp(-abs(4.36-d)*2.45);
 }
 vec3 lit=base*(indirect*ao+vec3(1.55,1.38,1.15)*direct*nl);
 float metal=M==2||M==14?1.:0.;
 float spec=pow(sat(dot(r,sunlight)),M==3?54.:116.)*direct;
 if(metal>.5){
 float highlight=.14+.80*sky+.43*bar+.28*sin(21.*r.y)+1.15*pow(abs(sin(6.*r.x+2.*r.z)),32.);
 lit=lit*.31+base*max(.015,highlight)*(.75+grain*.13)+spec*.95;
 }else if(M==3||M==10){
 lit+=.16*spec+.10*sky*bar+.27*pow(1.-inc,4.)+.15*pow(sat(dot(r,normalize(vec3(.2,1.,.2)))),42.);
 }
 vec3 fin=finish(lit);
 if(pass==0&&M!=12&&dist<23.)fin*=contact(n);
 if(floorMat&&pass==0){
 vec2 a=gl_FragCoord.xy/screen;
 vec2 jitter=vec2(grain,noise(q*.26+.8))*.0026;
 vec3 refl=textureLod(mirror,a+jitter,1.65+inc*1.2).rgb;
 float fres=.115+.34*pow(1.-inc,3.);
 fin=mix(fin,refl,fres*(1.-joint*.65)*(M==16?.62:1.))+.034*sky;
 }
 fin=(fin-.54)*1.095+.512;
 fin=mix(fin,vec3(.94,.908,.862),smoothstep(6.,66.,dist)*.23);
 col=vec4(fin,1);
}`;
const canvas=$('scene');
let depthP,depthView,aoFbo,glassMaps=[],depthLoc={};
let gl,program,loc={},reflection,refBuffer,refDepth,shadow,shadowBuffer,rat=1,aspect=1,fy=1;
function setup(){
 gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'});
 if(!gl)throw Error('WebGL 2 unavailable');
 const G=gl;
 function link(v,f){
 let p=G.createProgram();
 for(let [type,src] of [[G.VERTEX_SHADER,v],[G.FRAGMENT_SHADER,f]]){
 let s=G.createShader(type);G.shaderSource(s,src);G.compileShader(s);
 if(!G.getShaderParameter(s,G.COMPILE_STATUS))throw Error(G.getShaderInfoLog(s));
 G.attachShader(p,s)}
 G.linkProgram(p);if(!G.getProgramParameter(p,G.LINK_STATUS))throw Error(G.getProgramInfoLog(p));return p}
 program=link(vert,frag);
 depthP=link(vert,'#version 300 es\nprecision highp float;void main(){}');
 for(let sec of sections)for(let part of sec.parts){
 part.n=part.e.length;if(!part.n)continue;
 part.vao=G.createVertexArray();G.bindVertexArray(part.vao);
 G.bindBuffer(G.ARRAY_BUFFER,G.createBuffer());G.bufferData(G.ARRAY_BUFFER,part.v,G.STATIC_DRAW);
 G.bindBuffer(G.ELEMENT_ARRAY_BUFFER,G.createBuffer());G.bufferData(G.ELEMENT_ARRAY_BUFFER,part.e,G.STATIC_DRAW);
 let offset=0;[3,3,4,2].forEach((s,i)=>{G.enableVertexAttribArray(i);G.vertexAttribPointer(i,s,G.FLOAT,false,48,offset);offset+=s*4});part.v=part.e=null
 }
 const T=G.TEXTURE_2D;
 function tex(i,filter=G.LINEAR_MIPMAP_LINEAR,wrap=G.CLAMP_TO_EDGE){
 let t=G.createTexture();G.activeTexture(G.TEXTURE0+i);G.bindTexture(T,t);
 G.texParameteri(T,G.TEXTURE_MIN_FILTER,filter);G.texParameteri(T,G.TEXTURE_MAG_FILTER,G.LINEAR);
 G.texParameteri(T,G.TEXTURE_WRAP_S,wrap);G.texParameteri(T,G.TEXTURE_WRAP_T,wrap);return t}
 tex(0);G.texImage2D(T,0,G.RGBA,G.RGBA,G.UNSIGNED_BYTE,atlas);G.generateMipmap(T);
 const aniso=G.getExtension('EXT_texture_filter_anisotropic');if(aniso)G.texParameterf(T,aniso.TEXTURE_MAX_ANISOTROPY_EXT,4);
 atlas.width=atlas.height=1;
 tex(1,G.LINEAR_MIPMAP_LINEAR,G.REPEAT);
 let noise=new Uint8Array(512*512);for(let i=0;i<noise.length;i++)noise[i]=rnd()*255;
 G.texImage2D(T,0,G.R8,512,512,0,G.RED,G.UNSIGNED_BYTE,noise);G.generateMipmap(T);
 shadow=tex(2,G.LINEAR);G.texParameteri(T,G.TEXTURE_COMPARE_MODE,G.COMPARE_REF_TO_TEXTURE);G.texParameteri(T,G.TEXTURE_COMPARE_FUNC,G.LEQUAL);
 G.texImage2D(T,0,G.DEPTH_COMPONENT24,2048,4096,0,G.DEPTH_COMPONENT,G.UNSIGNED_INT,null);
 shadowBuffer=G.createFramebuffer();G.bindFramebuffer(G.FRAMEBUFFER,shadowBuffer);G.framebufferTexture2D(G.FRAMEBUFFER,G.DEPTH_ATTACHMENT,T,shadow,0);G.drawBuffers([G.NONE]);G.readBuffer(G.NONE);
 G.useProgram(depthP);G.uniform1i(G.getUniformLocation(depthP,'pass'),2);G.viewport(0,0,2048,4096);G.enable(G.DEPTH_TEST);G.clear(G.DEPTH_BUFFER_BIT);drawPart(0,sections);
 G.bindFramebuffer(G.FRAMEBUFFER,null);
 G.useProgram(program);
 for(let n of ['eye','look','right','up','scale','screen','pass'])loc[n]=G.getUniformLocation(program,n);
 ['sheet','noiseTex','shadeMap','mirror','depthView','westGlass','eastGlass'].forEach((n,i)=>G.uniform1i(G.getUniformLocation(program,n),i));
 depthView=tex(4,G.NEAREST);G.texParameteri(T,G.TEXTURE_MAG_FILTER,G.NEAREST);
 aoFbo=G.createFramebuffer();
 for(let n of ['eye','look','right','up','scale','pass'])depthLoc[n]=G.getUniformLocation(depthP,n);
 for(let i=0;i<2;i++)glassMaps.push({tex:tex(5+i,G.LINEAR),fb:G.createFramebuffer(),depth:G.createRenderbuffer()});
 reflection=tex(3);refBuffer=G.createFramebuffer();refDepth=G.createRenderbuffer();G.blendFunc(G.SRC_ALPHA,G.ONE_MINUS_SRC_ALPHA);G.clearColor(.905,.927,.964,1);
 resize()
}
function drawPart(index,secs){
 for(let sec of secs){let part=sec.parts[index];if(!part.n)continue;gl.bindVertexArray(part.vao);gl.drawElements(gl.TRIANGLES,part.n,gl.UNSIGNED_INT,0)}
}
let rw,rh,gw,gh,ow,oh;
function resize(){
 const G=gl;
 rat=min(devicePixelRatio||1,1.65,sqrt(2550000/(max(1,canvas.clientWidth)*max(1,canvas.clientHeight))));
 canvas.width=Math.round(max(1,canvas.clientWidth)*rat);canvas.height=Math.round(max(1,canvas.clientHeight)*rat);
 aspect=canvas.width/canvas.height;fy=1/Math.tan(clamp(1.095+(.95-aspect)*.25,1.03,1.32)*.5);
 rw=Math.ceil(canvas.width*.46);rh=Math.ceil(canvas.height*.46);
 ow=Math.ceil(canvas.width*.58);oh=Math.ceil(canvas.height*.58);
 gw=Math.ceil(canvas.width*.31);gh=Math.ceil(canvas.height*.31);
 G.activeTexture(G.TEXTURE4);G.bindTexture(G.TEXTURE_2D,depthView);
 G.texImage2D(G.TEXTURE_2D,0,G.DEPTH_COMPONENT24,ow,oh,0,G.DEPTH_COMPONENT,G.UNSIGNED_INT,null);
 G.bindFramebuffer(G.FRAMEBUFFER,aoFbo);G.framebufferTexture2D(G.FRAMEBUFFER,G.DEPTH_ATTACHMENT,G.TEXTURE_2D,depthView,0);G.drawBuffers([G.NONE]);G.readBuffer(G.NONE);
 glassMaps.forEach(({tex,fb,depth},i)=>{
 G.activeTexture(G.TEXTURE5+i);G.bindTexture(G.TEXTURE_2D,tex);G.texImage2D(G.TEXTURE_2D,0,G.RGBA,gw,gh,0,G.RGBA,G.UNSIGNED_BYTE,null);
 G.bindFramebuffer(G.FRAMEBUFFER,fb);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,tex,0);
 G.bindRenderbuffer(G.RENDERBUFFER,depth);G.renderbufferStorage(G.RENDERBUFFER,G.DEPTH_COMPONENT16,gw,gh);G.framebufferRenderbuffer(G.FRAMEBUFFER,G.DEPTH_ATTACHMENT,G.RENDERBUFFER,depth)
 });
 G.activeTexture(G.TEXTURE3);G.bindTexture(G.TEXTURE_2D,reflection);
 G.texImage2D(G.TEXTURE_2D,0,G.RGBA,rw,rh,0,G.RGBA,G.UNSIGNED_BYTE,null);G.generateMipmap(G.TEXTURE_2D);
 G.bindFramebuffer(G.FRAMEBUFFER,refBuffer);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,reflection,0);
 G.bindRenderbuffer(G.RENDERBUFFER,refDepth);G.renderbufferStorage(G.RENDERBUFFER,G.DEPTH_COMPONENT16,rw,rh);G.framebufferRenderbuffer(G.FRAMEBUFFER,G.DEPTH_ATTACHMENT,G.RENDERBUFFER,refDepth);
 G.bindFramebuffer(G.FRAMEBUFFER,null);G.uniform2f(loc.scale,fy/aspect,fy);G.uniform2f(loc.screen,canvas.width,canvas.height)
}
function basis(a,b){
 return [[sin(a)*cos(b),sin(b),-cos(a)*cos(b)],[cos(a),0,sin(a)],[-sin(a)*sin(b),cos(b),cos(a)*sin(b)]]
}
// Keep both café entrances in frame on narrow displays, easing back to
// the regular lens as the visitor leaves the arrival court.
function focalLength(z){
 const normal=1/Math.tan(clamp(1.095+(.95-aspect)*.25,1.03,1.32)*.5);
 const t=clamp((z-37)/5,0,1);
 return normal+(min(normal,aspect/1.03)-normal)*t*t*(3-2*t)
}
function draw([x,z,a,b]){
 fy=focalLength(z);
 gl.useProgram(program);gl.uniform2f(loc.scale,fy/aspect,fy);
 const G=gl,[forward,right,up]=basis(a,b);
 G.uniform3f(loc.eye,x,1.59,z);G.uniform3fv(loc.look,forward);G.uniform3fv(loc.right,right);G.uniform3fv(loc.up,up);
 let shown=sections.filter(s=>{if(!s.id)return true;if(!byId(s.id))return z>19||-cos(a)>-.65;let p=byId(s.id);let X=p.s*10-x,Z=p.z-z;
 return X*sin(a)-Z*cos(a)>-7 && (abs(x)<6.7||abs(p.z-z)<5||x*p.s<0)});
 G.useProgram(depthP);G.uniform1i(depthLoc.pass,0);G.uniform3f(depthLoc.eye,x,1.59,z);G.uniform3fv(depthLoc.look,forward);G.uniform3fv(depthLoc.right,right);G.uniform3fv(depthLoc.up,up);G.uniform2f(depthLoc.scale,fy/aspect,fy);
 G.bindFramebuffer(G.FRAMEBUFFER,aoFbo);G.viewport(0,0,ow,oh);G.clear(G.DEPTH_BUFFER_BIT);drawPart(0,shown);drawPart(2,shown);
 G.useProgram(program);
 if(abs(x)<6.41&&z<30)glassMaps.forEach(({tex,fb},i)=>{
 let side=i?1:-1;if(side*sin(a)<-.84)return;
 G.activeTexture(G.TEXTURE5+i);G.bindTexture(G.TEXTURE_2D,null);G.bindFramebuffer(G.FRAMEBUFFER,fb);
 G.viewport(0,0,gw,gh);G.uniform1i(loc.pass,3+i);G.clear(G.COLOR_BUFFER_BIT|G.DEPTH_BUFFER_BIT);
 let opposite=sections.filter(s=>!s.id||byId(s.id)?.s!==side);
 drawPart(0,opposite);drawPart(1,opposite);drawPart(2,opposite);
 G.bindTexture(G.TEXTURE_2D,tex)
 });
 G.activeTexture(G.TEXTURE3);G.bindTexture(G.TEXTURE_2D,null);
 G.bindFramebuffer(G.FRAMEBUFFER,refBuffer);G.viewport(0,0,rw,rh);G.uniform1i(loc.pass,1);
 G.clear(G.COLOR_BUFFER_BIT|G.DEPTH_BUFFER_BIT);drawPart(0,shown);drawPart(1,shown);
 G.bindFramebuffer(G.FRAMEBUFFER,null);G.bindTexture(G.TEXTURE_2D,reflection);G.generateMipmap(G.TEXTURE_2D);
 G.viewport(0,0,canvas.width,canvas.height);G.uniform1i(loc.pass,0);
 G.clear(G.COLOR_BUFFER_BIT|G.DEPTH_BUFFER_BIT);
 drawPart(0,shown);G.enable(G.SAMPLE_ALPHA_TO_COVERAGE);drawPart(1,shown);G.disable(G.SAMPLE_ALPHA_TO_COVERAGE);drawPart(2,shown);
 G.enable(G.BLEND);G.depthMask(false);drawPart(3,shown);drawPart(4,shown);G.depthMask(true);G.disable(G.BLEND)
}
