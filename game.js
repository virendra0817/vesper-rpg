import * as T from "three"
import {mergeGeometries} from "three/examples/jsm/utils/BufferGeometryUtils.js"
let W=1024,H=576,r=new T.WebGLRenderer({antialias:true,alpha:true}),s=new T.Scene(),cam=new T.PerspectiveCamera(52,W/H,.05,180)
r.setSize(W,H)
cam.rotation.order="YXZ"
s.fog=new T.FogExp2(0x71929e,.032)
let {sin,cos,PI}=Math,rand=()=>Math.random(),group=(p,x=0,y=0,z=0)=>{let a=new T.Group;p.add(a);a.position.set(x,y,z);return a}
let world=group(s),stone=0x364252,trim=0x667380,gold=0xc28b45,black=0x101521,fire="#ffbd69",ice="#ffead0"
function mesh(p,g,c,x,y,z){
let a=new T.Mesh(g,typeof c==="string"?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,flatShading:true,roughness:.49}))
a.position.set(x,y,z);p.add(a);return a}
let box=(p,c,x,y,z,w,h,d)=>mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z),
col=(p,c,x,y,z,u,v,h,n=8)=>mesh(p,new T.CylinderGeometry(u,v,h,n),c,x,y,z),
orb=(p,c,x,y,z,w,h,d)=>{let a=mesh(p,new T.SphereGeometry(1,12,9),c,x,y,z);a.scale.set(w,h,d);return a}
function arch(p,x,y,z,w,h,c){
let a=new T.Shape
a.moveTo(-w,0);a.lineTo(w,0);a.lineTo(w,h-w*1.7);a.quadraticCurveTo(w,h-w*.8,0,h);a.quadraticCurveTo(-w,h-w*.8,-w,h-w*1.7);a.closePath()
mesh(p,new T.ShapeGeometry(a),c,x,y,z)}
function tower(x,z,h,w){
box(world,stone,x,h/2,z,w,h,w)
for(let k of [.42,.76,.96,1])box(world,trim,x,h*k,z,w*1.13,.26,w*1.13)
col(world,black,x,h+w*1.45,z,0,w*.78,w*3,4).rotation.y=PI/4
for(let d of [-1,1]){
let X=x+d*w*.46,Z=z+w*.51
col(world,trim,X,h*.52,Z,.21,.42,h*1.05)
col(world,stone,X,h*1.05+1.8,Z,0,.44,4)
for(let k of [.46,.79]){
arch(world,x+d*w*.19,k*h,Z,w*.15,h*.16,black)
arch(world,x+d*w*.19,k*h+.15,Z+.02,w*.065,h*.13,fire)
}}}
box(world,stone,0,9,-22,32,18,5)
for(let i=-6;i<=6;i++)tower(i*3.6,-28,21+rand()*13,3.6)
for(let d of [-1,1]){
tower(d*7,-19,24,5)
tower(d*13,-18,17,5)
tower(d*4.3,-18,17,1)
for(let i=0;i<9;i++){let z=12-i*4
tower(d*12,z,9+rand()*7,2)
box(world,stone,d*12,10,z,2,3,4)
box(world,trim,d*5,.12,z,1,.24,4)
}}
for(let i=0;i<9;i++)arch(world,0,0,-19.4+i*.09,4-i*.26,10-i*.44,[trim,black,stone,gold,stone,trim,black,fire,black][i])
for(let i=0;i<10;i++)box(world,trim,0,i*.11,-13-i*.56,10,.2,.62)
function ring(x,y,z,R,t,c){mesh(world,new T.TorusGeometry(R,t,5,48),c,x,y,z)}
for(let j=0;j<4;j++)ring(0,13,-19,3.2-j*.25,.14,[trim,gold,black,fire][j])
orb(world,black,0,13,-19.25,3,3,.16)
for(let i=0;i<16;i++){
let a=i*PI/8
orb(world,fire,1.57*sin(a),13+1.57*cos(a),-18.9,.23,.83,.1).rotation.z=-a
}
ring(0,13,-18.9,.66,.12,ice)
for(let d of [-1,1])for(let z of [6,-4,-14]){
let p=group(world,d*6.6,0,z);p.rotation.y=-d*.83
for(let j=0;j<4;j++)box(p,stone,0,j*.55+.28,0,4-j*.38,.55,4-j*.38)
col(p,trim,0,5,0,.72,1.53,6,16)
for(let i=0;i<18;i++){let a=i*PI/9
col(p,trim,sin(a)*1.09,4.8,cos(a)*1.09,.09,.24,5.5).rotation.z=-sin(a)*.14}
orb(p,trim,0,8,0,1.18,1.7,.9)
orb(p,stone,0,8,.54,.77,1,.55)
orb(p,black,0,7.9,.79,.54,.73,.39)
for(let k of [-1,1]){
orb(p,trim,k*.84,6.75,.61,.54,1.19,.54).rotation.z=-k*.5
orb(p,trim,k*.46,6.12,1,.77,.37,.42)
}
col(p,gold,0,5,1.32,.067,.13,5.8)
mesh(p,new T.TorusGeometry(1.55,.064,5,40),gold,0,8,-.45)
for(let i=-6;i<=6;i++){let a=i*.24
col(p,gold,sin(a)*1.85,8+cos(a)*1.85,-.45,0,.092,.84).rotation.z=-a}
}
let batches=new Map()
world.updateMatrixWorld()
world.traverse(a=>{if(a.isMesh){let k=a.material.type+a.material.color.getHex()
if(!batches.has(k))batches.set(k,[a.material,[]])
batches.get(k)[1].push(a.geometry.index?a.geometry.toNonIndexed().applyMatrix4(a.matrixWorld):a.geometry.applyMatrix4(a.matrixWorld))}})
world.clear()
for(let [m,gs] of batches.values())world.add(new T.Mesh(mergeGeometries(gs),m))
let hero=group(s),body=group(hero,0,1),steel=0x72869b,joints=[]
orb(body,black,0,.23,0,.34,.45,.21)
col(body,steel,0,.32,0,.36,.22,.52)
orb(body,steel,0,.82,0,.208,.266,.23)
col(body,steel,0,.76,0,.211,.169,.29)
col(body,gold,0,.86,0,.217,.217,.028)
orb(body,gold,0,1,0,.025,.125,.23)
for(let d of [-1,1]){
let leg=group(body,d*.155,0),knee=group(leg,0,-.46),arm=group(body,d*.407,.5)
joints.push({leg,knee,arm,d})
col(leg,black,0,-.24,0,.14,.102,.45)
orb(knee,steel,0,0,0,.126,.123,.13)
col(knee,steel,0,-.228,0,.117,.079,.38)
box(knee,black,0,-.46,-.055,.18,.155,.34)
for(let i=0;i<3;i++){
orb(arm,steel,0,.045-i*.079,0,.218-i*.018,.152,.26)
col(arm,gold,0,-i*.079,0,.209-i*.017,.215-i*.017,.023)}
col(arm,black,0,-.33,0,.125,.09,.4)
col(arm,steel,0,-.57,0,.12,.075,.32)
orb(arm,black,0,-.78,0,.093,.14,.1)
}
let cloth=new T.PlaneGeometry(1,1,26,32),cape=mesh(body,cloth,0x83152a,0,0,0)
cape.material.side=T.DoubleSide
orb(body,0x741225,0,.57,0,.375,.126,.283)
s.add(new T.HemisphereLight(0xe1f4ff,0x455475,1.35))
let sun=new T.DirectionalLight(0xffe2ad,3.6);sun.position.set(-6,9,-6);s.add(sun)
let rim=new T.PointLight(0xff9341,20);s.add(rim)

import {Reflector} from "three/examples/jsm/objects/Reflector.js"
const canvas=r.domElement
document.body.append(canvas)
function resize(){
 cam.aspect=innerWidth/innerHeight
 cam.updateProjectionMatrix()
 r.setPixelRatio(Math.min(1.5,1400/innerWidth))
 r.setSize(innerWidth,innerHeight)
}
onresize=resize
resize()
s.background=new T.Color(0x91a9b3)
const water=new Reflector(new T.PlaneGeometry(160,160),{textureWidth:768,textureHeight:512,color:0x829bb6,multisample:0})
water.rotation.x=-PI/2
water.position.y=.067
s.add(water)
let mat=water.material
mat.uniforms.time={value:0}
mat.fragmentShader="uniform float time;\n"+mat.fragmentShader.replace("vec4 base = texture2DProj( tDiffuse, vUv );",`
vec2 uv=vUv.xy/vUv.w;
float y=gl_FragCoord.y;
float wave=sin(y*.38+time*2.+sin(uv.x*64.))+sin(y*1.73-time*3.+uv.x*21.);
vec4 base=texture2D(tDiffuse,uv+vec2(.002,.003)*wave);
base.rgb=base.rgb*.49+vec3(.009,.024,.04)+.003*wave;`)
const $=id=>document.getElementById(id),panel=document.querySelector("main")
const V=T.Vector3,clamp=T.MathUtils.clamp
function sword(hand,evil){
 let h=group(hand,0,-.78,0)
 col(h,gold,0,0,0,.033,.033,.48)
 box(h,gold,0,.21,0,.52,.06,.083)
 box(h,evil?"#fc7549":"#d2f4ff",0,.88,0,.107,1.3,.043)
 box(h,steel,0,.86,.024,.045,1.26,.01)
 col(h,evil?"#ffba62":"#ffffff",0,1.62,0,0,.075,.2,4)
 h.rotation.x=-PI/2
 return h
}
const blade=sword(joints[1].arm,false)
let arc=mesh(hero,new T.RingGeometry(1.35,1.85,46,1,.27,2.6),"#ffe2a1",0,1,0)
arc.rotation.x=-PI/2
Object.assign(arc.material,{transparent:true,side:T.DoubleSide,depthWrite:false})
const foes=[]
for(let [x,z] of [[-1,3],[2,-3],[-2,-7],[0,-11],[0,-5]]){
 let p=group(s,x,0,z),b=group(p,0,1),boss=z===-11||z===-5
 if(boss)p.scale.setScalar(1.29)
 col(b,black,0,-.2,0,.29,.55,1.4,10)
 col(b,stone,0,.29,0,.46,.23,.59)
 orb(b,black,0,.78,0,.24,.32,.25)
 box(b,"#ff5026",0,.8,-.235,.32,.047,.06)
 for(let d of [-1,1]){
 col(b,gold,.195*d,1.09,0,0,.082,boss?.8:.45).rotation.z=-.32*d
 orb(b,stone,d*.41,.45,0,.222,.18,.27)
 }
 let hand=group(b,.44,.43,0)
 col(hand,black,0,-.39,0,.115,.08,.78)
 sword(hand,true)
 let bar=group(p,0,2.4,0)
 box(bar,black,0,0,0,1.24,.092,.02)
 let hpBar=box(bar,"#ff6748",0,0,.045,1.2,.052,.01)
 let warn=mesh(p,new T.RingGeometry(1.72,1.78,44),"#ff6238",0,.09,0)
 warn.rotation.x=-PI/2
 foes.push({p,b,bar,hpBar,hand,warn,boss,x,z,max:boss?145:70})
}
let rings=Array.from({length:9},()=>{
 let a=mesh(s,new T.RingGeometry(.94,1,48),"#c4e6ff",0,.08,0)
 a.rotation.x=-PI/2;a.material.transparent=true;a.material.depthWrite=false;a.age=2;return a})
const gate=group(s,0,0,-18.5)
for(let i=-5;i<=5;i++)box(gate,gold,i*.34,3,0,.09,6,.14)
for(let y of [1,3,5])box(gate,trim,0,y,0,3.7,.15,.2)
const portal=box(s,"#ffdf96",0,2.65,-18.62,3.55,4,.05)
const nave=group(s)
box(nave,0x222033,0,-.15,0,26,.3,40)
box(nave,0x54172c,0,.01,0,5,.02,35)
for(let d of [-1,1]){
 box(nave,gold,d*2.36,.025,0,.06,.02,35)
 box(nave,black,d*11,8,0,1,16,40)
 box(nave,black,0,8,d*18,24,16,1)
 for(let z=-15;z<=15;z+=5){
 col(nave,stone,d*8.4,7,z,.64,.82,14)
 for(let y of [.4,1,9,10])col(nave,gold,d*8.4,y,z,.91,.91,.14)
 for(let k of [-1,0,1])arch(nave,d*8.4+k*.72,2,z-.95,.26,6,fire)
 let a=box(nave,trim,d*4.2,11.7,z,9.6,.48,.6);a.rotation.z=-d*.48
 for(let j=0;j<4;j++){
 let h=.36+.17*j
 col(nave,gold,d*(7+j*.32),h/2,z,.1,.13,h)
 orb(nave,fire,d*(7+j*.32),h,z,.066,.17,.066)
 }
 }
 for(let j=0;j<5;j++)arch(nave,d*(.85+j*1.6),1,-17.3,.65,13-j*1.6,j%2?fire:"#944453")
}
box(nave,black,0,15,0,23,.5,37)
for(let radius of [4.7,5,5.1,6.3]){
 let a=mesh(nave,new T.RingGeometry(radius,radius+.05,96),gold,0,.04,0);a.rotation.x=-PI/2
}
for(let j=0;j<24;j++){
 let a=j*PI/12
 box(nave,gold,5.7*sin(a),.04,5.7*cos(a),.09,.02,1).rotation.y=a
}
let halo=mesh(nave,new T.TorusGeometry(3.9,.09,8,72),ice,0,7,-16.9)
const king=foes.at(-1)
king.p.scale.setScalar(1.68)
king.max=540
const crown=group(king.b,0,1,0)
for(let j=-3;j<=3;j++)col(crown,gold,j*.079,.24,0,0,.06,.95-Math.abs(j)*.18)
const wings=group(king.b,0,.47,.2)
for(let d of [-1,1])for(let j=0;j<8;j++){
 let a=col(wings,j%2?fire:0x982b31,d*(.61+j*.105),.54-j*.108,0,0,.1,2.3-j*.12)
 a.rotation.z=-d*(.35+j*.15)
}
let aura=new T.PointLight(0xff3311,42,9)
wings.add(aura)
let mark=mesh(s,new T.RingGeometry(.085,.13,4),"#fff3a5",0,0,0)
mark.material.depthTest=false;mark.renderOrder=100
let shield=col(joints[0].arm,gold,0,-.65,0,.255,.255,.065,16)
shield.rotation.z=PI/2
orb(shield,steel,0,.03,0,.21,.08,.21)
let stamina,regen,parry,recovery,lock,inside,open,phase,notice,transition
function message(str){
 $("note").textContent=str;notice=1.2
}
function pay(n){
 if(stamina<n){message("Exhausted");return false}
 stamina-=n;regen=.65;return true
}
function target(){
 if(lock){lock=null;return}
 lock=foes.filter(e=>e.hp&&e.p.visible&&e.p.position.distanceTo(P)<17)
 .sort((a,b)=>a.p.position.distanceTo(P)-b.p.position.distanceTo(P))[0]
 if(!lock)message("No target in range")
}
function guard(){
 if(attack>0||dodge>0||recovery>0||!pay(14))return
 parry=.27;recovery=.66
}
function enter(){
 inside=true;world.visible=water.visible=gate.visible=portal.visible=false
 nave.visible=king.p.visible=true
 s.fog.color.setHex(0x382339)
 P.set(0,0,10);yaw=hero.rotation.y=0;pitch=.26
 hp=100;flasks=2;stamina=100;lock=king
 attack=dodge=parry=recovery=flash=0
 message("Sanctuary reached");hud()
}

let keys=new Set(),mode,yaw,pitch,hp,flasks,clock,step,attack,dodge,cool,flash,level,kills,combo
let P=hero.position,dir=new V(),roll=new V()
function hud(){
 $("level").textContent="LV "+level
 $("health").textContent=hp+" / 100    ·    Flask × "+flasks
 $("life").value=hp
 $("zone").textContent=inside?"THE ASHEN NAVE":"THE DROWNED COURT"
 $("boss").hidden=!inside
 $("quest").textContent=inside?"Defeat the Ash Cantor":kills===4?"Climb the steps and enter the gate":"Slay the wardens   "+kills+" / 4"
}
function state(next){
 mode=next;keys.clear()
 panel.hidden=next==="play"
 if(!panel.hidden){
 panel.innerHTML=({pause:"Paused",dead:"You fell",won:"The Cantor falls"})[next]+"<small>"+(next==="pause"?"Click to resume":"Press R to play again")+"</small>"
 document.exitPointerLock?.()
 }
}
function reset(checkpoint=false){
 inside=false;phase=1;open=checkpoint?1:0;transition=regen=parry=recovery=notice=0;stamina=100;lock=null
 world.visible=water.visible=gate.visible=true;nave.visible=portal.visible=false;s.fog.color.setHex(0x71929e)
 P.set(0,0,9);hero.rotation.y=0
 yaw=clock=step=attack=dodge=cool=flash=kills=combo=0
 pitch=.18;hp=100;flasks=2;level=1
 for(let e of foes){
 e.p.position.set(e.x,0,e.z);e.p.visible=true;e.hp=e.max;e.timer=e.wind=e.stun=0;e.active=false;e.broken=e.count=0;e.slam=false;e.p.visible=checkpoint?e===king:e!==king
 }
 for(let a of rings)a.age=2
 if(checkpoint){kills=4;level=3;enter()}state("play");hud()
}
reset()
function strike(){
 if(attack>0||dodge>0||recovery>0||!pay(19))return
 attack=.49;combo*=-1;if(!combo)combo=1
 let near=lock||foes.filter(e=>e.p.visible&&e.hp&&P.distanceTo(e.p.position)<2.7).sort((a,b)=>P.distanceTo(a.p.position)-P.distanceTo(b.p.position))[0]
 if(near){let v=P.clone().sub(near.p.position);hero.rotation.y=Math.atan2(v.x,v.z)}
}
onkeydown=e=>{
 if(e.repeat)return
 let k=e.code
 if(k==="KeyR"&&["dead","won"].includes(mode)){reset(inside&&mode==="dead");return}
 if(k==="Escape"&&mode==="play"){state("pause");return}
 if(mode!=="play")return
 keys.add(k);if(k==="KeyE")target();if(k==="KeyC")guard()
 if(k==="KeyF")strike()
 if(k==="KeyQ"&&flasks&&hp<100){flasks--;hp=Math.min(100,hp+45);hud()}
 if(k==="Space"&&cool<=0&&attack<.18&&recovery<=0&&pay(26)){
 dodge=.54;cool=.68;attack=0;roll.copy(dir)
 if(!roll.lengthSq())roll.set(sin(yaw),0,cos(yaw))
 }
}
onkeyup=e=>keys.delete(e.code)
onblur=()=>{if(mode==="play")state("pause")}
canvas.onmousedown=e=>{
 if(mode==="pause"){state("play");canvas.requestPointerLock?.()?.catch(()=>{});return}
 if(mode!=="play")return
 if(!document.pointerLockElement)canvas.requestPointerLock?.()?.catch(()=>{})
 if(!e.button)strike();if(e.button===2)guard();if(e.button===1)target()
}
canvas.oncontextmenu=e=>e.preventDefault()
document.onpointerlockchange=()=>{if(!document.pointerLockElement&&mode==="play")state("pause")}
onmousemove=e=>{
 if(mode!=="play"||(!document.pointerLockElement&&!e.buttons))return
 if(!lock)yaw-=e.movementX*.003
 pitch=clamp(pitch+e.movementY*.003,.055,.93)
}
function bounds(p){
 
 if(inside){p.x=clamp(p.x,-6.6,6.6);p.z=clamp(p.z,-13,13);return}
 p.x=clamp(p.x,-4.28,4.28);p.z=clamp(p.z,p===P&&open===1?-17.9:-12.4,12)
 if(p===P){if(p.z<-16.8)p.x=clamp(p.x,-1.48,1.48);p.y=clamp((-p.z-13)*.196,0,.99)}
}
function update(dt){
 clock+=dt
 let t=clock
 regen-=dt;parry-=dt;recovery-=dt;notice-=dt;transition-=dt
 if(regen<=0)stamina=Math.min(100,stamina+30*dt)
 if(kills===4&&!inside){
 open=Math.min(1,open+dt*.62);gate.position.y=open*5;portal.visible=true
 if(P.z<-17.52)enter()
 }else gate.position.y=0
 if(lock){
 let diff=P.clone().sub(lock.p.position)
 if(diff.length()>19)lock=null
 else{
 let angle=Math.atan2(diff.x,diff.z)
 yaw+=Math.atan2(sin(angle-yaw),cos(angle-yaw))*Math.min(1,dt*12)
 hero.rotation.y=angle
 }
 }
 dir.set(keys.has("KeyD")-keys.has("KeyA"),0,keys.has("KeyS")-keys.has("KeyW")).normalize().applyAxisAngle(new V(0,1,0),yaw)
 dodge-=dt;cool-=dt;flash-=dt
 let speed=dodge>0?6.4:attack>0?1.6:4
 P.addScaledVector(dodge>0?roll:dir,speed*dt);bounds(P)
 if(!lock&&dir.lengthSq()&&attack<=0)hero.rotation.y=Math.atan2(-dir.x,-dir.z)
 let moving=dir.lengthSq()||dodge>0
 let before=step
 step+=dt*(moving?10:2)
 if(!inside&&P.y===0&&moving&&Math.floor(before/PI)!==Math.floor(step/PI)){
 let a=rings.find(a=>a.age>1)
 if(a){a.age=0;a.position.set(P.x,.09,P.z)}
 }
 for(let a of rings){a.age+=dt;a.visible=!inside&&a.age<1;a.scale.setScalar(.14+a.age*1.4);a.material.opacity=.46*(1-a.age)}
 let f=step,walk=moving?1:.04
 body.position.y=1+.036*cos(f*2)*walk
 body.rotation.x=dodge>0?-2*PI*(1-dodge/.54):0
 if(dodge>0){hero.rotation.y=Math.atan2(-roll.x,-roll.z);body.position.y=.85}
 body.rotation.y=attack>0?combo*.68*sin((attack-.22)*8):.07*sin(f)*walk
 for(let {leg,knee,arm,d} of joints){leg.rotation.x=d*.56*sin(f)*walk;knee.rotation.x=-.66*Math.max(0,d*cos(f))*walk;arm.rotation.x=-d*.34*sin(f)*walk}
 if(dodge>0)for(let {leg,knee} of joints){leg.rotation.x=1.32;knee.rotation.x=-1.85}
 joints[0].arm.rotation.z=parry>0?.55:0
 if(parry>0)joints[0].arm.rotation.x=1.48
 joints[1].arm.rotation.x=attack>0?1.17:.47
 blade.rotation.x=attack>0?-2.7:-1.93
 blade.rotation.z=attack>0?combo*(attack-.26)*5:-.37
 arc.visible=attack>.1&&attack<.36
 arc.material.opacity=.35*sin(PI*(attack-.1)/.26)
 arc.rotation.z=(attack-.235)*combo*4
 let hit=attack>.27&&attack-dt<=.27
 attack-=dt
let pos=cloth.attributes.position
for(let i=0;i<pos.count;i++){
let u=i%27/13-1,l=Math.floor(i/27)/32
pos.setXYZ(i,u*(.32+.23*l)+l*l*(.26+.18*sin(4*t-l*4)),.58-1.28*l+.046*l*sin(7*u+t*4),.282+l*(.57+.15*sin(6*u+5*t-7*l))+.045*cos(14*u)*Math.min(1,l*6))}
cloth.computeVertexNormals()

 for(let e of foes){
 if(!e.hp||!e.p.visible)continue
 let {p,b,bar,hand,warn,boss}=e
 let lord=e===king
 let v=P.clone().sub(p.position);v.y=0
 let dist=v.length();v.normalize()
 if(hit&&dist<(lord?3.1:2.55)&&v.dot(new V(sin(hero.rotation.y),0,cos(hero.rotation.y)))>.05&&transition<=0){
 let critical=e.broken>0
 e.hp=Math.max(0,e.hp-(26+level*5)*(critical?2:1))
 if(critical){e.broken=0;message("Riposte")}
 e.stun=.16
 if(!lord)p.position.addScaledVector(v,-.23)
 bounds(p.position)
 if(lord&&phase===1&&e.hp<=e.max*.5){
 phase=2;transition=1.5;e.wind=0;e.timer=0;e.count=0
 message("The choir ignites")
 }
 if(!e.hp){
 p.visible=false;lock=null
 if(lord){hud();state("won");return}
 kills++;level=1+Math.floor(kills/2)
 if(kills===2)hp=Math.min(100,hp+25)
 if(kills===4){message("The cathedral opens");yaw=0}
 hud();continue
 }
 }
 if(dist<5.8||kills===3||lord)e.active=true
 e.timer-=dt;e.stun-=dt;e.broken-=dt
 if(!e.active)p.rotation.y=PI
 if(e.active){
 let furious=lord&&phase===2
 let range=lord?3:boss?2.3:1.78
 p.rotation.y=Math.atan2(-v.x,-v.z)
 if(e.wind>0){
 e.wind-=dt
 if(e.wind<=0){
 e.timer=lord?(furious?.62:.98):1.28
 if(dist<(e.slam?5.6:range)&&!(dodge>.105&&dodge<.49)&&flash<=0){
 if(parry>0&&!e.slam&&v.dot(new V(sin(hero.rotation.y),0,cos(hero.rotation.y)))>0){
 e.broken=1.55;e.timer=1.7;parry=recovery=0
 stamina=Math.min(100,stamina+28);message("Parried  ·  Strike now")
 }else{
 hp=Math.max(0,hp-(lord?(e.slam?42:32):boss?27:18));flash=.42;hud()
 if(!hp){state("dead");return}
 }
 }
 }
 }else if(e.stun<=0&&e.broken<=0&&transition<=0){
 if(dist>range-.38)p.position.addScaledVector(v,dt*(lord?(furious?3.65:2.55):boss?1.88:1.52))
 else if(e.timer<=0){
 e.slam=furious&&e.count++%3===0
 e.wind=e.slam?1.05:furious?.54:.76
 if(e.slam)message("Shockwave  ·  Roll through red")
 }
 }
 let gap=lord?1.6:1
 if(dist<gap&&dodge<=0){P.addScaledVector(v,(gap-dist)*.6);p.position.addScaledVector(v,-(gap-dist)*.4)}
 for(let other of foes)if(other!==e&&other.hp&&other.p.visible){
 let delta=p.position.clone().sub(other.p.position),d=delta.length()
 if(d<1.25)p.position.addScaledVector(delta.normalize(),(1.25-d)*.45)
 }
 bounds(p.position);bounds(P)
 }
 b.position.y=1+.055*sin(t*4+e.x);b.rotation.x=e.broken>0?-.85:e.stun>0?.32:0
 warn.visible=e.wind>0
 warn.scale.setScalar(e.slam?1.9:1)
 warn.material.color.set(e.slam?"#ff1717":e.wind<.27?"#fffcb8":"#ff763a")
 hand.rotation.x=e.wind>0?2.48:e.timer>.48?.91:.3
 bar.visible=e.active&&!lord;bar.quaternion.copy(p.quaternion).invert().multiply(cam.quaternion)
 e.hpBar.scale.x=e.hp/e.max;e.hpBar.position.x=.6*(e.hp/e.max-1)
 }
 rim.position.copy(P).add(new V(1.6,2.5,1))
 cam.rotation.set(-pitch,yaw,0,"YXZ")
 let back=new V(0,0,1).applyQuaternion(cam.quaternion)
 let distance=inside?6.15:5.25
 let edge=inside?7.55:4.46
 if(back.z<0)distance=Math.min(distance,((inside?-16.5:-18.25)-P.z)/back.z)
 cam.position.copy(P).add(new V(0,1.31,0)).addScaledVector(back,Math.max(distance,1.1))
 cam.position.x=clamp(cam.position.x,-edge,edge)
 if(inside)cam.position.z=clamp(cam.position.z,-16,16)
 cam.position.y+=Math.max(0,3.6-Math.hypot(cam.position.x-P.x,cam.position.z-P.z))*.8
 cam.lookAt(P.x,P.y+1.31,P.z)
 mark.visible=!!lock
 if(lock){mark.position.copy(lock.p.position);mark.position.y=1.4*lock.p.scale.x;mark.quaternion.copy(cam.quaternion)}
 wings.visible=phase===2;wings.rotation.z=.1*sin(clock*4)
 $("energy").value=stamina
 $("note").hidden=notice<=0
 $("blood").value=king.hp
 $("title").textContent=phase===1?"ASH CANTOR   ·   I":"ASH CANTOR   ·   II   /   CHOIR OF FIRE"
 mat.uniforms.time.value=t
 $("hurt").style.boxShadow=flash>0?"inset 0 0 120px #cd2424":"none"
}
let last=performance.now()
function loop(now){
 let dt=Math.min(.06,(now-last)/1000)
 last=now
 if(mode==="play"){update(dt);r.render(s,cam)}
 requestAnimationFrame(loop)
}
requestAnimationFrame(loop)

