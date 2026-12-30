import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {Reflector} from 'three/examples/jsm/objects/Reflector.js'
function build(){
 const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'low-power'})
 const canvas=renderer.domElement,scene3=new T.Scene(),camera=new T.PerspectiveCamera(50,1,2,6000)
 canvas.id='gl';canvas.setAttribute('aria-hidden','true');renderer.shadowMap.type=T.PCFSoftShadowMap
 scene3.background=new T.Color(0x18102d)
 const targets=[],meshCache=new Map(),materials=new Map()
 const gold=0xf4ab56,plum=0x361d41,oak=0x914733,coral=0xeb8962,lilac=0xa795ff,cream=0xffe2a9
 function material(c){if(c.isMaterial)return c;if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:.54,metalness:c===gold?.38:.03}));return materials.get(c)}
 function add(g,c,x,y,z,id){
  let m=new T.Mesh(g,material(c));m.position.set(x,y,z);scene3.add(m);m.castShadow=m.receiveShadow=!m.material.isMeshBasicMaterial
  if(id!=null){m.userData.id=id;targets.push(m)}return m}
 function box(x,y,z,w,h,d,c,r=0,id){
  let k=[w,h,d,r].join(',');if(!meshCache.has(k))meshCache.set(k,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d))
  return add(meshCache.get(k),c,x,y,z,id)}
 const ballGeo=new T.SphereGeometry(1,20,14)
 function ball(x,y,z,w,h,d,c,id){let o=add(ballGeo,c,x,y,z,id);o.scale.set(w,h,d);return o}
 function cyl(x,y,z,r,s,h,c,id){return add(new T.CylinderGeometry(r,s,h,32),c,x,y,z,id)}
 const flat=c=>new T.MeshBasicMaterial({color:c})
 function map(c){const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshBasicMaterial({map:t,transparent:true})}
 function decal(x,y,z,w,h,m,id){return add(new T.PlaneGeometry(w,h),m,x,y,z,id)}
 function paint(w,h,draw){let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));return map(c)}
 function textPlate(x,y,z,w,h,bg,fg,txt,id){return decal(x,y,z,w,h,paint(w*3,h*3,c=>{c.scale(3,3);c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=fg;c.font='bold '+Math.min(h*.48,w/(txt.length*.69))+'px monospace';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,w*.5,h*.51)}),id)}
 function ring(x,y,z,r,t,color,id){return add(new T.TorusGeometry(r,t,8,54),color,x,y,z,id)}
 function light(x,y,z,c,p,d){let l=new T.PointLight(c,p,d,2);l.position.set(x,y,z);scene3.add(l);return l}
 let hemi=new T.HemisphereLight(0xffe9ff,0xba7bd2,1.5);scene3.add(hemi)
 const key=new T.DirectionalLight(0xffddba,1.65);key.position.set(-380,940,675);key.castShadow=true
 Object.assign(key.shadow.camera,{left:-925,right:925,top:900,bottom:-900,near:5,far:2400});key.shadow.camera.updateProjectionMatrix();key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=1.6;key.shadow.bias=-.0003;scene3.add(key)
 const lampLight=light(-244,325,215,0xff9135,65000,650),blueLight=light(303,547,183,0x725cff,185000,820)
 light(-276,628,82,0xff40ab,38000,325);light(0,356,247,0x7667ff,16000,250)
 box(0,485,-30,3600,2600,40,0x3b285b)
 for(let f of [-1,1])box(f*895,436,740,32,1350,1500,0x35234b)
 for(let j=0;j<20;j++)box(0,-11,42+j*86,2600,22,85,j%2?0x542637:0x682d32)
 const mirror=new Reflector(new T.PlaneGeometry(1920,1450),{color:0x513947,textureWidth:512,textureHeight:320,clipBias:.003})
 mirror.rotation.x=-Math.PI/2;mirror.position.set(0,.6,725);mirror.material.transparent=true;mirror.material.opacity=.24
 mirror.material.fragmentShader=mirror.material.fragmentShader.replace(/gl_FragColor = vec4\( blendOverlay\( base.rgb, color \), 1.0 \);/,'gl_FragColor = vec4( blendOverlay( base.rgb, color ), 0.24 );')
 scene3.add(mirror)
 let rugMap=map(window.roomArt[0]);let carpet=add(new T.CircleGeometry(329,80),rugMap,0,2,472);carpet.rotation.x=-Math.PI/2
 box(220,500,0,748,411,36,0x20193c,16)
 const nightMap=map(window.roomArt[1]),dayMap=paint(960,510,c=>{let g=c.createLinearGradient(0,0,0,510);g.addColorStop(0,'#519ee4');g.addColorStop(1,'#ffe3bd');c.fillStyle=g;c.fillRect(0,0,960,510);c.fillStyle='#fff5ba';c.beginPath();c.arc(623,116,56,0,7);c.fill();for(let i=0;i<45;i++){c.fillStyle=i%2?'#677fa6':'#779dc6';c.fillRect(i*24,205+rnd()*180,37,340)}})
 let view=decal(220,500,20,708,376,nightMap)
 const cloud=decal(135,542,22,276,62,paint(400,90,c=>{let g=c.createRadialGradient(200,45,1,200,45,190);g.addColorStop(0,'#fafaff66');g.addColorStop(1,'#fafaff00');c.fillStyle=g;c.scale(1,.23);c.fillRect(0,0,400,400)}))
 const folds=[]
 for(let k of [-1,1])for(let i=0;i<5;i++)folds.push(cyl(220+k*(351-i*16),502,48,12,15,406,i%2?0x674985:0x4c3073))
 for(let i=0;i<27;i++){let x=-181+i*31,y=754-46*Math.abs(Math.sin(i*Math.PI/13));box(x,y,58,34,3,4,plum).rotation.z=Math.atan((46*Math.abs(Math.sin(i*Math.PI/13))-46*Math.abs(Math.sin((i+1)*Math.PI/13)))/31);ball(x,y-10,59,6,9,6,flat(0xffebad))}
 const drops=new Float32Array(180*6)
 for(let i=0;i<drops.length;i+=6){let x=-105+rnd()*640,y=320+rnd()*350;drops.set([x,y,29,x+3,y+13,29],i)}
 const rainGeo=new T.BufferGeometry();rainGeo.setAttribute('position',new T.BufferAttribute(drops,3));let shower=new T.LineSegments(rainGeo,new T.LineBasicMaterial({color:0xbedaff,transparent:true,opacity:.56}));scene3.add(shower)
 box(-555,315,54,274,630,99,plum,6,4)
 const palette=[0xb85050,0xf5b368,0x517c89,0x74407b,0xa36546,0x715499]
 for(let k of [-1,1])box(-555+k*135,320,89,17,640,137,oak,4,4)
 for(let j=0;j<6;j++){
 let y=35+116*j;box(-555,y,98,291,16,140,oak,4,4)
 for(let x=-671;x<-450;x+=22){let h=67+rnd()*33;box(x,y+9+h/2,128,19,h,62,palette[Math.floor(rnd()*6)],2,4);box(x,y+23,160,18,3,2,gold,0,4)}}
 box(-550,491,171,90,103,17,gold,6,0)
 const pic=new T.TextureLoader().load('aman.webp');pic.colorSpace=T.SRGBColorSpace
 decal(-550,491,181,80,91,new T.MeshBasicMaterial({map:pic,transparent:true}),0)
 box(-550,634,113,64,12,54,plum,4,7);cyl(-550,651,113,8,12,31,gold,7);cyl(-550,681,113,34,10,40,gold,7)
 for(let f of [-1,1])ring(-550+f*30,679,113,14,4,gold,7)
 box(-485,94,177,76,37,26,0x9778ed,12,8)
 for(let f of [-1,1])ball(-485+f*21,94,192,7,7,3,plum,8)
 box(-280,448,7,225,167,12,cream,4,1)
 textPlate(-280,482,15,196,38,'#ffe0ac','#57333e','MY JOURNEY',1)
 textPlate(-280,423,15,194,47,'#ffe0ac','#57333e','BCA · IoT · Data · MCA',1)
 for(let f of [-1,1])ball(-280+f*97,518,19,6,6,4,0xbd4047,1)
 ring(-280,620,30,45,3,flat(0xff8fe1));let orbit=ring(-280,620,30,81,3,flat(0xffb1f6));orbit.scale.y=.21;orbit.rotation.z=.38
 box(0,218,142,675,25,188,0xbe633b,7)
 for(let f of [-1,1]){
 box(f*247,105,131,136,210,163,oak,5)
 for(let h of [43,107,171]){box(f*247,h,218,127,57,12,0x9e4540,5);box(f*247,h,230,38,8,12,gold,3)}}
 box(0,244,142,137,22,89,coral,7,2);box(0,270,141,52,42,49,coral,4,2)
 box(0,347,142,216,155,86,coral,18,2);box(0,352,185,190,119,8,plum,4,2)
 textPlate(0,352,190,177,107,'#9377eb','#ffffff','</>',2)
 box(0,283,186,65,6,5,plum,2,2);ball(84,283,187,4,4,3,flat(0x8fffba),2)
 box(0,236,213,159,11,49,cream,5,11)
 for(let i=0;i<14;i++)for(let j=0;j<4;j++)box(-68+i*10.5,243,199+j*9,9,4,7,i===13?coral:0xfceadd,1,11)
 cyl(-239,237,150,37,39,12,oak,15);cyl(-239,298,150,5,5,120,gold,15)
 const shade=cyl(-239,363,150,36,59,69,flat(0xffd476),15)
 const gem=add(new T.IcosahedronGeometry(30,1),new T.MeshBasicMaterial({color:0x89fcff,wireframe:true}),-134,318,181,5)
 cyl(-134,242,181,33,38,23,plum,5)
 box(-137,236,214,67,5,45,cream,1,9).rotation.y=.21
 box(-316,240,170,48,15,48,0x56779c,5,6);box(-326,277,165,13,73,15,0xc2d5f2,4,6);cyl(-309,299,166,11,10,47,plum,6).rotation.z=-.46
 box(-312,266,180,45,6,26,0x9bbae2,2,6)
 box(147,252,179,42,39,42,0xc1d5ff,13,10);box(147,291,180,61,44,43,0xf0f3ff,14,10)
 box(147,291,201,50,30,9,0x1f2042,4,10)
 for(let f of [-1,1]){ball(147+f*11,291,206,4,7,3,flat(0x53eeff),10);ball(147+f*28,255,179,7,15,10,lilac,10)}
 box(189,260,213,31,60,7,plum,3,3);textPlate(189,260,217,26,51,"#635dd5","#ffffff","@",3)
 box(240,256,167,88,43,68,0xffa719,12,3);ring(240,257,203,15,5,cream,3)
 box(240,288,167,106,18,29,0xffb51e,8,3)
 for(let f of [-1,1])box(240+f*42,281,167,26,26,38,gold,9,3)
 cyl(309,254,192,18,15,44,0xffdbc1,13);cyl(309,277,192,15,15,2,0x451e26,13);ring(327,255,192,10,3,cream,13)
 box(408,439,53,76,72,12,plum,5,12);textPlate(408,439,60,68,50,'#2c2045','#ffecb4','Git',12)
 cyl(87,70,347,10,10,130,plum);box(87,25,347,155,16,27,plum,6)
 for(let k of [-1,1]){ball(87+k*69,15,347,14,14,12,plum);box(87+k*70,165,347,11,64,11,plum);box(87+k*70,197,347,18,14,79,oak,5)}
 box(87,135,347,154,36,136,0x8b4141,15);box(87,209,408,151,147,36,0x8e4346,17)
 cyl(496,72,159,76,58,144,0x994461)
 for(let i=0;i<24;i++){let a=rnd()*6.28,r=45+rnd()*95,h=180+rnd()*170;let leaf=ball(496+Math.cos(a)*r*.7,h,159+Math.sin(a)*r*.7,32,108,15,i%2?0x287665:0x254c54);leaf.rotation.z=-Math.cos(a)*.92;let stem=cyl(496+Math.cos(a)*r*.35,h/2+65,150+Math.sin(a)*r*.35,3,4,h-100,0x39563a);stem.rotation.z=-Math.cos(a)*.37}
 let low=false,last=0,alive=true
 function update(o){low=o.quality==='Low'||(o.quality==='Auto'&&(innerWidth<760||navigator.hardwareConcurrency<=4))
 renderer.setPixelRatio(Math.min(devicePixelRatio,low?1:1.65));renderer.shadowMap.enabled=!low;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;mirror.visible=!low
 lampLight.intensity=o.light?65000:0;shade.material.color.set(o.light?0xffd476:0x995530);view.material=o.day?dayMap:nightMap;hemi.intensity=o.day?2.7:1.45;key.intensity=o.day?2.4:1.5;blueLight.intensity=o.day?24000:185000;shower.visible=o.rain
 by('engine').textContent='WebGL 2 · '+(low?'Performance':'High quality')}
 function draw(p,f,w,h){
 if(!alive)return
 if(canvas.clientWidth!==w||canvas.clientHeight!==h)renderer.setSize(w,h)
 camera.fov=2*Math.atan(h/2/f)*180/Math.PI;camera.aspect=w/h;camera.updateProjectionMatrix()
 camera.position.set(p[0],p[1],p[2]);camera.rotation.set(p[4],p[3],0,'YXZ');renderer.render(scene3,camera)}
 function animate(t){if(!alive)return;requestAnimationFrame(animate);if(document.hidden||!opts.moving||dialog.open||duration||t-last<(low?50:32))return
 last=t;gem.rotation.y=t*.001;gem.position.y=318+Math.sin(t*.002)*6;cloud.position.x=195+Math.sin(t*.00015)*160
 folds.forEach((fold,i)=>fold.rotation.z=Math.sin(t*.001+i*.1)*.014)
 if(shower.visible){for(let i=0;i<drops.length;i+=6){drops[i+1]-=low?11:8;if(drops[i+1]<318)drops[i+1]=668;drops[i+4]=drops[i+1]+13}rainGeo.attributes.position.needsUpdate=true}
 draw(cam,F,W,H)}
 const ray=new T.Raycaster()
 update(opts);renderer.setSize(W,H);draw(cam,F,W,H);main.prepend(canvas);world.hidden=true
 window.pickGL=(x,y)=>{ray.setFromCamera({x:2*x/W-1,y:1-2*y/H},camera);let hit=ray.intersectObjects(targets,false)[0];if(!hit)return false;let id=hit.object.userData.id;if(id===15)by('light').click();else visit(id);return true}
 window.updateGL=update;window.drawRoom=draw;requestAnimationFrame(animate)
 canvas.addEventListener('webglcontextlost',()=>{alive=false;world.hidden=false;canvas.remove();window.drawRoom=window.updateGL=window.pickGL=null;by('engine').textContent='Lightweight 3D mode'})
}
try{build()}catch(e){console.warn('Using lightweight scene',e)}
