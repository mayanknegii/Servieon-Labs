import * as T from './three.js'
export function start(canvas,paused){
let renderer;try{renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})}catch{renderer=software(canvas)};const scene=new T.Scene(),camera=new T.PerspectiveCamera(34,1,.1,50)
camera.position.z=7.6
const mat=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:`
varying vec3 n,p;varying vec2 u;
void main(){n=normalMatrix*normal;p=(modelViewMatrix*vec4(position,1.)).xyz;u=uv;gl_Position=projectionMatrix*vec4(p,1.);}`,
fragmentShader:`
varying vec3 n,p; varying vec2 u;
float strip(float d,float w){return exp(-abs(d)/w);}
void main(){
vec3 N=normalize(n+vec3(.32*sin(p.y*3.+p.x),.36*cos(p.x*2.5-p.y),0.)),V=normalize(-p);
vec3 R=reflect(-V,N);
float f=pow(1.-abs(dot(N,V)),2.);
float a=R.y+.27*R.x+.15*sin(5.*R.z);
float b=R.x-.38*R.z;
vec3 blue=vec3(.045,.17,1.),ice=vec3(.48,.91,1.),lilac=vec3(.68,.32,1.);
vec3 c=vec3(.012,.018,.105)+blue*(.3+.26*R.z)+lilac*.26*max(0.,-R.x);
c+=mix(blue,lilac,.5+.5*R.x)*strip(a+.35,.24)*.94;
c+=ice*strip(b-.64,.105)+vec3(.95,.79,1.)*strip(a-.63,.095);
c+=vec3(1.,.9,1.)*(strip(a+.54,.027)+strip(b+.75,.035)+strip(a-.35,.014));
c*=.42+.62*smoothstep(-.3,.1,a)+.36*R.z;
c+=lilac*strip(b+.37,.1)+blue*strip(a+.12,.06);
c+=f*(ice+.48*sin(8.*R.y)*lilac)+vec3(.8,.94,1.)*pow(f,5.);
c+=vec3(.46,.57,1.)*pow(.5+.5*cos(125.66*u.y),38.)*.38;
gl_FragColor=vec4(c,1.);}`})
const group=new T.Group();scene.add(group)
function mesh(g,parent=group){const m=new T.Mesh(g,mat);parent.add(m);return m}
const s=new T.Shape();s.moveTo(-1.8,0);s.bezierCurveTo(.15,.6,.15,.4,.72,1.8);s.quadraticCurveTo(.65,.6,1,.44);s.bezierCurveTo(-.3,1,-.57,.22,-.21,-.17);s.quadraticCurveTo(.1,-.55,-1.8,0)
const star=new T.Group();group.add(star)
let leaf=mesh(new T.ExtrudeGeometry(s,{depth:.26,bevelThickness:.09,bevelSize:.068,bevelSegments:8,curveSegments:44}),star);leaf.position.z=-.13;let twin=leaf.clone();twin.rotation.z=Math.PI;star.add(twin)
let vx=0,vy=0,tx=0,ty=0;let x=0,y=0,drag=false,last=0,t=0,dx=0,dy=0,scale=1,dirty=true
function resize(){const w=Math.min(1250,canvas.clientWidth*Math.min(1.6,devicePixelRatio));renderer.setSize(w,w,false);dirty=true}
new ResizeObserver(resize).observe(canvas);resize()
canvas.onpointerdown=e=>{drag=true;x=e.clientX;y=e.clientY;canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag){vx=(e.clientX-x)*.011;vy=(e.clientY-y)*.011;dx+=vx;dy+=vy;x=e.clientX;y=e.clientY;dirty=true}}
canvas.onpointercancel=canvas.onpointerup=()=>drag=false
canvas.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();dx+=({ArrowLeft:-.55,ArrowRight:.55}[e.key]||0);dy+=({ArrowUp:-.45,ArrowDown:.45}[e.key]||0);dirty=true}}
canvas.ondblclick=()=>{dx=dy=vx=vy=0;dirty=true}
document.querySelector('#home').addEventListener('pointermove',e=>{if(!paused()){tx=(e.clientX/innerWidth-.5)*.55;ty=(e.clientY/innerHeight-.5)*.42}})
function draw(now){
requestAnimationFrame(draw)
if(!dirty&&(paused()||document.hidden||scrollY>innerHeight*1.45||now-last<24))return
if(!paused()&&!drag)t+=Math.min(45,now-last)*.001
last=now;dirty=false
if(!drag&&!paused()){dx+=vx;dy+=vy;vx*=.86;vy*=.86;dx*=.958;dy*=.958}
group.rotation.set(.14+.18*Math.sin(t*.97)+dy+ty,dx-.28+.38*Math.sin(t*.86)+tx+(paused()?0:scrollY*.003),.095*Math.sin(t*.61))
group.position.y=.065*Math.sin(t*1.7)
scale=paused()?1:scale+(1-scale)*.12;group.scale.setScalar(scale)
renderer.render(scene,camera)
canvas.parentElement.classList.add('ready')
}
requestAnimationFrame(draw)

}
function software(canvas){
 const ctx=canvas.getContext('2d'),a=new T.Vector3(),b=new T.Vector3(),m=new T.Matrix4(),r=new T.Matrix3()
 let pixels,depth,w,buffer=new Float32Array(0)
 function tri(i,j,k){
 const v=buffer,x=v[i],y=v[i+1],ex=v[j]-x,ey=v[j+1]-y,fx=v[k]-x,fy=v[k+1]-y,d=ex*fy-ey*fx
 if(d>=0)return
 const left=Math.max(0,Math.ceil(x+Math.min(0,ex,fx))),right=Math.min(w-1,x+Math.max(0,ex,fx)),end=Math.min(w-1,y+Math.max(0,ey,fy))
 for(let h=Math.max(0,Math.ceil(y+Math.min(0,ey,fy)));h<=end;h++)for(let u=left;u<=right;u++){
 const s=((u-x)*fy-(h-y)*fx)/d,t=((h-y)*ex-(u-x)*ey)/d,l=1-s-t
 if(s<0||t<0||l<0)continue
 const z=v[i+2]*l+v[j+2]*s+v[k+2]*t,o=h*w+u
 if(z<=depth[o])continue
 depth[o]=z
 for(let c=0;c<3;c++)pixels.data[o*4+c]=v[i+3+c]*l+v[j+3+c]*s+v[k+3+c]*t
 pixels.data[o*4+3]=255
 }}
 return {setSize(n){w=canvas.width=canvas.height=Math.min(650,Math.floor(n));pixels=ctx.createImageData(w,w);depth=new Float32Array(w*w)},
 render(scene,camera){
 scene.updateMatrixWorld();pixels.data.fill(0);depth.fill(-10)
 scene.traverseVisible(obj=>{
 if(!obj.isMesh)return
 m.copy(obj.matrixWorld);r.getNormalMatrix(m)
 const g=obj.geometry,p=g.attributes.position,n=g.attributes.normal,idx=g.index?.array
 if(buffer.length<p.count*6)buffer=new Float32Array(p.count*6)
 const v=buffer
 for(let i=0;i<p.count;i++){
 a.fromBufferAttribute(p,i).applyMatrix4(m);b.fromBufferAttribute(n,i).applyMatrix3(r)
 b.x+=.32*Math.sin(a.y*3+a.x);b.y+=.36*Math.cos(a.x*2.5-a.y);b.normalize();const j=i*6,f=w*1.635/(camera.position.z-a.z)
 v[j]=w*.5+f*a.x;v[j+1]=w*.5-f*a.y;v[j+2]=a.z
 const x=2*b.x*b.z,y=2*b.y*b.z,z=2*b.z*b.z-1,A=y+.27*x+.15*Math.sin(5*z),B=x-.38*z
 const glow=(q,u)=>Math.exp(-Math.abs(q)/u)
 const edge=Math.pow(1-Math.abs(b.z),2),violet=glow(B+.38,.16)+glow(A+.35,.21)*.55,cyan=glow(B-.64,.11),shine=glow(A-.63,.11)+glow(A+.54,.053)+glow(B+.75,.064)+glow(A-.36,.028)+edge*.98,base=.32+.27*z+.27*Math.sin(A*6)+.26*edge
 v[j+3]=9+violet*151+cyan*66+shine*253
 v[j+4]=12+base*71+violet*47+cyan*188+shine*230
 v[j+5]=41+base*253+violet*190+cyan*200+shine*255
 }
 if(idx)for(let i=0;i<idx.length;i+=3)tri(idx[i]*6,idx[i+1]*6,idx[i+2]*6)
 else for(let i=0;i<p.count*6;i+=18)tri(i,i+6,i+12)
 })
 ctx.putImageData(pixels,0,0)
 }}
}
