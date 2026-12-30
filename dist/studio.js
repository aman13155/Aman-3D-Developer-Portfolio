const $=s=>document.querySelector(s),main=$('main'),world=$('.scene'),dialog=$('dialog'),home=$('#home')
const constrained=matchMedia('(max-width: 760px), (prefers-reduced-motion: reduce)').matches || (navigator.deviceMemory||8)<=4 || (navigator.hardwareConcurrency||8)<=4 || !!navigator.connection?.saveData
let reduced=constrained
let seed=53
function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
function el(p,cls){let o=document.createElement('div');o.className=cls;p.append(o);return o}
const move=(x,y,z)=>'translate3d('+x+'px,'+(-y)+'px,'+z+'px) '
function group(p,x,y,z,rot=''){let o=el(p,'object');o.style.transform=move(x,y,z)+rot;return o}
function plane(p,x,y,z,w,h,bg,r=0,rot='',shadow='none'){
let o=el(p,'face');o.style.cssText='width:'+w+'px;height:'+h+'px;left:'+(-w/2)+'px;top:'+(-h/2)+'px;transform:'+move(x,y,z)+rot+';background:'+bg+';border-radius:'+r+'px;box-shadow:'+shadow;return o}
function box(p,x,y,z,w,h,d,bg,top='#b56448',side='#54283a',r=0){
const a=group(p,x,y,z)
plane(a,0,h/2,0,w,d,top,r,'rotateX(90deg)')
plane(a,0,-h/2,0,w,d,side,r,'rotateX(-90deg)')
for(let f of [-1,1])plane(a,f*w/2,0,0,d,h,side,r,'rotateY('+f*90+'deg)')
return plane(a,0,0,d/2,w,h,bg,r)}
function glow(p,x,y,z,w,h,color){let a=plane(p,x,y,z,w,h,'radial-gradient(ellipse closest-side,'+color+',transparent)');a.classList.add('light');return a}
function label(p,x,y,z,w,h,txt,size,color='#fff',font='monospace'){
let a=plane(p,x,y,z,w,h,'transparent');Object.assign(a.style,{font:'bold '+size+'px/'+h+'px '+font,textAlign:'center',color,whiteSpace:'nowrap'});a.textContent=txt;return a}
function art(w,h,draw){let c=document.createElement('canvas');(window.roomArt??=[]).push(c);c.width=w;c.height=h;draw(c.getContext('2d'));return 'url('+c.toDataURL()+') center/100% 100%'}
const wood='repeating-linear-gradient(2deg,#ffce9310 0 1px,transparent 2px 6px),linear-gradient(100deg,#532239,#a6573c,#673046)'
const honey='linear-gradient(#ffb461,#bf5c37 45%,#743548)',dark='#301735'
plane(world,0,400,-3,2400,1200,'radial-gradient(ellipse at 16% 66%,#be5c4c,transparent 33%),radial-gradient(ellipse at 70% 40%,#464096,#412653 45%,#1c1237 80%)')
for(let i of [-1,1])plane(world,i*930,390,600,1230,1100,'linear-gradient(#140e29,#513152)',0,'rotateY('+(-i*90)+'deg)')
plane(world,0,840,620,1900,1300,'#150d29',0,'rotateX(-90deg)')
plane(world,0,30,0,1900,60,dark)
plane(world,0,0,600,1900,1200,'radial-gradient(ellipse at 30% 20%,#fb86284d,transparent 43%),repeating-linear-gradient(0deg,#23122c 0 2px,transparent 3px 72px),'+wood,0,'rotateX(90deg)')
const rug=art(820,820,c=>{
c.translate(410,410);c.fillStyle='#292052';c.fillRect(-410,-410,820,820)
for(let r of [404,395,380,321,310,299,192]){c.strokeStyle='#e8a15b';c.lineWidth=r===395?8:2;c.beginPath();c.arc(0,0,r,0,7);c.stroke()}
for(let i=0;i<48;i++){c.fillStyle='#edaa66';c.font='32px serif';c.fillText('✦',-14,-335);if(i%6===0){c.font='55px serif';c.fillText('✧',-22,-225)}c.rotate(Math.PI/24)}
c.fillStyle='#ffd08a';c.beginPath();c.arc(0,0,130,0,7);c.fill();c.fillStyle='#292052';c.beginPath();c.arc(46,-30,116,0,7);c.fill()})
plane(world,0,2,440,660,550,rug,500,'rotateX(90deg)','0 8px 20px #110823')
const city=art(1440,760,c=>{
let g=c.createLinearGradient(0,0,0,760);g.addColorStop(0,'#080e37');g.addColorStop(.54,'#254895');g.addColorStop(1,'#e490bb');c.fillStyle=g;c.fillRect(0,0,1440,760)
for(let i=0;i<520;i++){c.fillStyle='#d9edff';c.globalAlpha=rnd();c.fillRect(rnd()*1440,rnd()*550,3,3)}c.globalAlpha=1
c.shadowColor='#b7eaff';c.shadowBlur=80;c.fillStyle='#edfbff';c.beginPath();c.arc(1010,194,84,0,7);c.fill();c.shadowBlur=0
for(let l=0;l<3;l++)for(let x=0;x<1440;){let w=30+rnd()*80,y=320+l*92+rnd()*220;c.fillStyle=['#374685','#1b265e','#0c1644'][l];c.fillRect(x,y,w,760);if(rnd()>.65)c.fillRect(x+w/2,y-54,3,60);for(let j=x+7;j<x+w-8;j+=14)for(let k=y+10;k<760;k+=18)if(rnd()>.58){c.fillStyle=rnd()>.65?'#ffc77d':'#749bfb';c.fillRect(j,k,6,8)}x+=w+1}})
plane(world,220,502,3,748,412,'#171433',48,'','0 0 80px #766dff, inset 0 0 0 6px #7264ae')
plane(world,220,502,5,712,376,city,34,'','inset 0 0 35px #06052c')
box(world,220,287,22,755,18,50,'#463060','#9d78b3')
for(let i=0;i<27;i++){
let x=-180+i*31,y=753-48*Math.abs(Math.sin(i*Math.PI/13))
plane(world,x,y,26,35,4,'#241a32',2,'rotateZ('+(-Math.sign(Math.sin((i+.5)*Math.PI/13))*Math.cos((i+.5)*Math.PI/13)*20)+'deg)')
plane(world,x,y-10,27,11,17,'#fff9cd',8,'','0 0 9px 3px #ffb23a,0 0 28px 8px #ff922b88')}
const shelf=group(world,-555,0,64)
box(shelf,0,315,0,270,630,97,'linear-gradient(90deg,#1a1028,#452035,#1b1026)')
for(let x of [-137,137])box(shelf,x,315,8,16,630,120,wood)
const colors=['#b95446','#87557d','#a76445','#436373','#d89b60','#473272','#aa5968']
for(let j=0;j<6;j++){
box(shelf,0,j*118+38,10,294,15,125,honey)
for(let x=-124;x<112;){let w=11+rnd()*15,h=60+rnd()*46
let spine=plane(shelf,x+w/2,j*118+46+h/2,100+rnd()*6,w,h,'linear-gradient(90deg,#0004,transparent 40%,#0003),'+colors[Math.floor(rnd()*7)],2)
spine.innerHTML='<div style="height:64%;margin-top:8px;border-block:3px double #ffdf9288"></div>';x+=w+2}}
const wall=group(world,-280,445,12)
plane(wall,0,0,0,222,174,'linear-gradient(125deg,#ffeecc,#dda789)',3,'rotateZ(-2deg)','0 6px 15px #190d29')
label(wall,0,45,5,208,29,'MY JOURNEY',19,'#6b3346')
plane(wall,0,-5,6,172,2,'#93445a')
for(let i=0;i<4;i++){plane(wall,-78+i*52,-5,8,11,11,'#9c4151',6);label(wall,-78+i*52,-30,7,50,20,['BCA','IoT','Data','MCA'][i],12,'#582637')}
for(let i of [-1,1])plane(wall,i*98,73+i*3,9,10,10,'#cc5741',6,'','2px 3px 3px #783641')
plane(wall,0,180,0,88,88,'transparent',60,'','inset 0 0 0 5px #ffd1fa,0 0 16px #ff39ad,inset 0 0 15px #ff39ad')
plane(wall,0,180,3,166,32,'transparent',90,'rotateZ(-22deg)','inset 0 0 0 4px #ffe2ff,0 0 12px #fa44e2')
glow(wall,0,180,4,360,300,'#ff33ab44')
const desk=group(world,0,0,142)
for(let x of [-247,247]){
box(desk,x,104,0,135,208,144,wood)
for(let y of [44,107,170]){box(desk,x,y,74,127,58,10,wood);box(desk,x,y,86,38,7,12,honey)}}
box(desk,0,218,0,675,25,188,honey,'linear-gradient(90deg,#f7aa64,#b76952,#d57a5c)',dark,5)
const pc=group(desk,0,235,4)
box(pc,0,10,0,130,17,76,honey)
box(pc,0,27,0,67,38,53,'#d98167')
box(pc,0,107,0,212,153,80,'linear-gradient(135deg,#ffca9a,#ef9078 62%,#ab5760)','#fbb18c','#b66159',15)
plane(pc,0,113,42,186,118,'#6d455f',12,'','inset 0 4px 8px #3f243c')
plane(pc,0,113,44,175,107,'linear-gradient(145deg,#94cdff,#b790ff 55%,#6445ca)',10,'','0 0 25px #b7caffaa,inset 0 0 16px #ffffff77')
label(pc,0,115,46,170,66,'</>',46)
plane(pc,0,43,43,66,5,dark,4)
plane(pc,83,43,44,7,7,'#9effd6',6,'','0 0 6px white')
glow(pc,0,112,49,355,240,'#b6a7ff33')
box(desk,0,236,73,152,9,39,'#e7a487','#ffd5b1')
for(let j=0;j<4;j++)for(let i=0;i<14;i++)plane(desk,-68+i*10.4,241,60+j*8,9,7,i===13?'#f38a78':'#fff1dc',1,'rotateX(90deg)')
const phone=group(desk,239,233,28,'rotateY(-14deg)')
box(phone,0,18,0,96,36,64,'linear-gradient(#ffce4c,#ed7f18)','#ffc439','#c05b1d',9)
plane(phone,0,21,34,35,35,'radial-gradient(#ffd075 23%,#683b53 25% 44%,#fff0b9 46%)',20)
let receiver=group(phone,0,54,0)
box(receiver,0,0,0,111,19,23,'#ffb823','#ffde6c','#ca5d19',8)
for(let i of [-1,1])box(receiver,i*46,-9,0,29,32,36,honey,'#ffb522','#bf5a29',8)
const lamp=group(desk,-239,230,12)
box(lamp,0,6,0,75,10,55,honey)
plane(lamp,0,64,0,9,120,'#dd8c4a')
plane(lamp,0,127,0,107,69,'linear-gradient(100deg,#ff9b39,#ffed97,#f78630)',16,'','0 0 46px #ffb136')
let shine=glow(lamp,0,102,11,560,460,'#ffb13999')
for(let j=0;j<5;j++)box(desk,-131,238+j*12,22,82+rnd()*11,12,60,colors[j])
const plant=group(world,525,0,155,'scale3d(.72,.79,.72)')
for(let i=0;i<23;i++){
let a=rnd()*150-75,b=185+rnd()*180
let branch=group(plant,0,90,rnd()*84,'rotateZ('+a+'deg)')
plane(branch,0,b*.45,0,6,b*.9,'#2e5749')
plane(branch,0,b*.8,1,60+rnd()*52,164,'linear-gradient(90deg,#103141,#328370 49%,#aac775 50%,#3a926e 52%,#132c44)',85,'rotateY('+(rnd()*90-45)+'deg)','inset 7px 0 12px #15253c55')}
plane(plant,0,69,102,160,134,'linear-gradient(100deg,#d58265,#984766,#452346)',38)
plane(plant,0,128,104,175,31,honey,10)
const chair=group(world,90,0,335,'rotateY(-24deg)')
for(let i of [-1,1]){box(chair,i*54,15,0,15,30,98,dark);box(chair,i*64,168,0,9,80,9,'#412336');box(chair,i*64,208,0,18,10,81,honey)}
box(chair,0,70,0,17,130,17,dark)
box(chair,0,31,0,135,12,14,dark)
box(chair,0,139,0,149,28,129,'#713548','#b85e52',dark,12)
box(chair,0,232,57,149,165,25,'radial-gradient(ellipse at 30% 0,#bd6454,#6b3347 70%,#361d36)','#d97d59','#622f43',23)
plane(chair,0,232,71,126,140,'transparent',21,'','inset 0 0 0 2px #ef987458')
label(chair,0,249,72,110,65,'✧',48,'#f7b979')
for(let i=0;i<85;i++){let x=rnd()*1720-860,y=730+rnd()*720;plane(world,x,y,1,2,2,'#ebdbfb88',2)}
world.setAttribute('aria-hidden','true');const rooms=[['About',-548,492,177],['My journey',-280,446,20],['Projects',0,345,194],['Contact',239,270,205],['Education',-552,203,177],['AI & skills',-130,324,195],['Research',-348,265,164],['Achievements',-552,660,140],['Arcade',-480,94,170],['Resume',-147,239,222],['Ask Aman',145,282,188],['Terminal',0,240,224],['GitHub',405,455,16],['Coffee break',306,260,206],['Explore',0,380,0]]
let frameId;let W,H,F,base,cam,goal,from,start,duration=0,current=-1,timer,pan=0,tilt=0,drag,zoom=0
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
const buttons=rooms.slice(0,4).map(([name],i)=>{
let b=document.createElement('button');b.textContent=name;b.className='spot';document.body.append(b)
let n=document.createElement('button');n.textContent=name;$('nav').append(n)
b.onclick=n.onclick=()=>visit(i);return b})
function resize(){
W=innerWidth;H=innerHeight;F=Math.max(510,Math.min(1400,Math.max(W*.8,H*.84)))
main.style.perspective=F+'px'
base=F*Math.max(1520/W,925/H)+138
if(W/H<.9)base=F*1160/W+155
if(current<0){cam=goal=overview();duration=0;render()}else{let [,x,y,z]=rooms[current];let d=Math.max(210,F*Math.max(340/W,270/H));duration=0;cam=[x,y+d*.08,z+d,0,-.08];render()}}
function overview(){return [pan-(W/H<.9?65:0),435+tilt,base-zoom,pan*.00075,-.104*(W/H<.9?.5:1)+tilt*.00045]}
function project(x,y,z){
let [a,b,d,u,v]=cam,dx=x-a,dy=y-b,dz=z-d
let X=Math.cos(u)*dx-Math.sin(u)*dz,Z=Math.sin(u)*dx+Math.cos(u)*dz
let Y=Math.cos(v)*dy+Math.sin(v)*Z,D=Math.sin(v)*dy-Math.cos(v)*Z
return [W/2+F*X/D,H/2-F*Y/D]}
function render(){
let [a,b,d,u,v]=cam
if(!world.hidden)world.style.transform=move(0,0,F)+'rotateX('+v+'rad) rotateY('+(-u)+'rad) '+move(-a,-b,-d)
window.drawRoom?.(cam,F,W,H);rooms.slice(0,4).forEach(([,x,y,z],i)=>{
let [l,t]=project(x,y,z)
if(W/H<.9){t+=[.07,-.09,.115,-.075][i]*W;if(i===3)t-=W<520?29:0}
else t+=[78,68,94,55][i]*F/(cam[2]-z)
let btn=buttons[i]
btn.style.left=clamp(l,btn.offsetWidth/2+7,W-btn.offsetWidth/2-7)+'px';btn.style.top=t+'px'
})}
function fly(dest,ms){cancelAnimationFrame(frameId);from=cam.slice();goal=dest;start=performance.now();duration=reduced?0:ms;if(!duration){cam=dest;render()}else frameId=requestAnimationFrame(tick)}
function tick(t){if(!duration)return;let k=clamp((t-start)/duration,0,1),s=k*k*(3-2*k)
cam=goal.map((x,i)=>from[i]+(x-from[i])*s);cam[1]+=Math.sin(k*Math.PI)*32;render()
if(k<1)frameId=requestAnimationFrame(tick);else duration=0}
function visit(i){
if(window.touring)window.stopTour();
if(dialog.open){dialog.onclose=null;dialog.close();setTimeout(()=>visit(i),35);return}
window.openFeature?.(i)

clearTimeout(timer);current=i;let [,x,y,z]=rooms[i];document.body.classList.add('visiting');home.hidden=false
if(i===14){dialog.dataset.id=i;document.querySelectorAll("article").forEach((a,j)=>a.hidden=i!==j);$("#heading").textContent="Explore";dialog.onclose=back;dialog.showModal();dialog.scrollTop=0;return}
let dist=F*Math.max(([425,355,330,250][i]||325)/W,([390,290,244,205][i]||265)/H)
fly([x,y+dist*.08,z+Math.max(210,dist),0,-.08],950)
timer=setTimeout(()=>{document.querySelectorAll('article').forEach((a,j)=>a.hidden=i!==j);$('#heading').textContent=rooms[i][0];dialog.dataset.id=i;dialog.onclose=back;dialog.showModal();dialog.scrollTop=0},reduced?0:970)}
function back(){window.stopGame?.();clearTimeout(timer);current=-1;home.hidden=true;pan=tilt=zoom=0;fly(overview(),850);timer=setTimeout(()=>document.body.classList.remove('visiting'),reduced?0:640)}
home.onclick=back;dialog.onclose=back;$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
let n=0;const projects=document.querySelectorAll('section')
function page(i){n=(n+i+projects.length)%projects.length;projects.forEach((s,j)=>s.hidden=j!==n);$('.pager span').textContent=(n+1)+' / '+projects.length;fan()}
document.querySelectorAll('article:nth-of-type(3) .pager button').forEach((b,i)=>b.onclick=()=>page(i?1:-1))
let touch;dialog.ontouchstart=e=>touch=e.touches[0].clientX;dialog.ontouchend=e=>{let dx=e.changedTouches[0].clientX-touch;if(current===2&&Math.abs(dx)>55)page(dx<0?1:-1)}
onkeydown=e=>{if(e.key==='Escape'&&!dialog.open){if(window.touring)window.stopTour();else back()};if(e.key.startsWith('Arrow')&&current===2)page(e.key==='ArrowRight'?1:-1)}
main.onpointerdown=e=>{if(current>=0||!document.body.classList.contains("ready")||e.target!==main)return;drag=[e.clientX,e.clientY,pan,tilt];main.setPointerCapture(e.pointerId)}
main.onpointermove=e=>{if(!drag||current>=0)return
pan=clamp(drag[2]+(drag[0]-e.clientX)*.66,-185,185);tilt=clamp(drag[3]+(e.clientY-drag[1])*.6,-115,115);duration=0;cam=overview();render()}
main.onpointercancel=()=>drag=null
main.onpointerup=e=>{if(!drag)return;let delta=Math.hypot(e.clientX-drag[0],e.clientY-drag[1]);drag=null
if(delta<7){
if(window.pickRoom?.(e.clientX,e.clientY))return
for(let [i,[,x,y,z]] of rooms.slice(0,4).entries()){
let [l,t]=project(x,y,z);if(Math.abs(e.clientX-l)<[142,116,107,68][i]*F/(cam[2]-z)&&Math.abs(e.clientY-t)<[300,90,102,56][i]*F/(cam[2]-z)){visit(i);return}}}
pan=tilt=0;fly(overview(),600)}
main.onwheel=e=>{if(current<0){zoom=clamp(zoom-e.deltaY*.7,0,base*.22);duration=0;cam=overview();render()}}
onresize=resize;resize()
if(!reduced){
world.classList.add('wire');cam=[-90,498,base+185,-.065,-.11];fly(overview(),1950)
setTimeout(()=>world.classList.remove('wire'),620)
shine.animate([{opacity:.68},{opacity:1}],{duration:2200,iterations:Infinity,direction:'alternate'})
receiver.animate([{translate:'0 0'},{translate:'0 -4px',offset:.04},{translate:'0 0',offset:.08},{translate:'0 0'}],{duration:6400,iterations:Infinity})
}
setTimeout(()=>document.body.classList.add('ready'),reduced?0:1350)
$('footer span').textContent='Drag to look around · Select an object'
const cards=[...document.querySelectorAll('.deck button')]
function fan(){cards.forEach((b,i)=>{let offset=(i-n+4)%3-1
b.setAttribute('aria-pressed',String(!offset))
b.style.transform='translateX('+offset*46+'%) translateZ('+(offset?-103:0)+'px) rotateY('+(-offset*38)+'deg)'
b.onclick=()=>page(i-n)})}
fan()
