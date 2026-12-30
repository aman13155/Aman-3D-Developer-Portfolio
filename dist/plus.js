const by=id=>document.getElementById(id),on=(id,f)=>by(id).onclick=f
const opts={day:false,rain:false,light:true,quality:'Auto',moving:!reduced}
let audioCtx,noiseGain,rainFilter,enabled=false,animation=0
function sound(){
 if(!audioCtx){
 audioCtx=new AudioContext()
 const noise=audioCtx.createBuffer(1,audioCtx.sampleRate*3,audioCtx.sampleRate),data=noise.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 let src=audioCtx.createBufferSource();src.buffer=noise;src.loop=true
 rainFilter=audioCtx.createBiquadFilter();noiseGain=audioCtx.createGain();noiseGain.gain.value=0
 src.connect(rainFilter).connect(noiseGain).connect(audioCtx.destination);src.start()}
 enabled=!enabled;if(enabled)audioCtx.resume();else audioCtx.suspend()
 audioLevels();by('audio').setAttribute('aria-pressed',enabled)}
function audioLevels(){if(!audioCtx)return;rainFilter.frequency.value=opts.rain?2600:440;noiseGain.gain.value=opts.rain?.09:.025}
on('audio',sound)
function clickSound(){if(!enabled)return;let a=audioCtx.createBufferSource(),v=audioCtx.createGain(),buf=audioCtx.createBuffer(1,1300,audioCtx.sampleRate),d=buf.getChannelData(0)
for(let i=0;i<1300;i++)d[i]=(Math.random()-.5)*Math.exp(-i/210)*.25
a.buffer=buf;a.connect(v).connect(audioCtx.destination);a.start()}
document.addEventListener('click',clickSound);document.addEventListener('keydown',clickSound)
const weather=plane(world,220,500,9,706,370,'transparent',32);weather.style.background='';weather.classList.add('weather')
const sun=plane(world,220,500,7,710,374,'linear-gradient(#64c8ffad,#fff7c668)',34)
plane(world,415,587,8,75,75,'#ffd985',50).classList.add('sun')
const extra=[]
for(const [i,symbol] of [[0,''],[5,'◈'],[6,'🔬'],[7,'🏆'],[8,'🎮'],[9,'📄'],[10,'🤖'],[12,'Git'],[3,'📱'],[13,'☕']]){
 let [,x,y,z]=rooms[i],o=plane(world,x,y,z+4,i===0?77:59,i===0?88:60,i===0?'#9b88cf url(aman.webp) center/cover':i===12?'#20182f':'transparent',9)
 o.style.cssText+=';font:43px/60px system-ui;text-align:center;color:#a1ffff;text-shadow:0 0 12px #66baff;'+(i===0?'border:5px solid #e6b574':'');o.textContent=symbol;if(i===3)o.style.transform=move(196,271,216);if(i===12)o.style.fontSize='21px';extra.push(i)}
const curtain=[]
for(let k of [0,1])for(let j=0;j<6;j++){let o=plane(world,-125+k*680+(k?-1:1)*j*11,515,16+j,19,381,'linear-gradient(90deg,#281852,#754c97,#321c54)',7);curtain.push(o.animate([{translate:'0px'},{translate:(k?-1:1)*(3+j)+'px'}],{duration:3200,iterations:Infinity,direction:'alternate'}))}
let clouds=plane(world,213,549,6,438,52,'radial-gradient(ellipse,#f2edff55,transparent 70%)',40)
curtain.push(clouds.animate([{translate:'-110px'},{translate:'110px'}],{duration:19000,iterations:Infinity,direction:'alternate'}))
function sync(){
 reduced=!opts.moving;document.body.classList.toggle('still',reduced);document.body.classList.toggle('day',opts.day)
 weather.hidden=!opts.rain;sun.hidden=$('.sun').hidden=!opts.day;shine.hidden=!opts.light
 for(let anim of world.getAnimations({subtree:true}))reduced?anim.pause():anim.play()
 for(let key of ['rain','day','light'])by(key).setAttribute('aria-pressed',opts[key])
 by('light').textContent='Lamp '+(opts.light?'on':'off');by('motion').textContent='Motion '+(!reduced?'on':'off')
 by('quality').textContent='Graphics · '+opts.quality;audioLevels();window.updateGL?.(opts);render()}
for(let key of ['rain','day','light'])on(key,()=>{opts[key]=!opts[key];sync()})
on('motion',()=>{opts.moving=!opts.moving;sync()})
on('quality',()=>{opts.quality=({Auto:'Low',Low:'High',High:'Auto'})[opts.quality];if(opts.quality==='High')loadEngine();sync()})
on('power',()=>{let low=by('power').getAttribute('aria-pressed')!=='true';by('power').setAttribute('aria-pressed',low);opts.quality=low?'Low':'Auto';opts.moving=!low&&!matchMedia('(prefers-reduced-motion:reduce)').matches;if(low&&enabled)sound();sync()})
sync()
for(let [i,[name]] of rooms.slice(0,14).entries()){let b=document.createElement('button');b.textContent=i===13?'Coffee':name;b.dataset.go=i;by('directory').append(b)}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>visit(+b.dataset.go))
on('enlarge',()=>{$('.paper').classList.toggle('big');by('enlarge').textContent=$('.paper').classList.contains('big')?'Fit page':'Zoom'})
const facts=[
['python skills stack languages tools programming javascript frameworks coding code flask web react backend frontend','Aman works with Python, JavaScript, C, C++, Flask, Node.js, Express, MongoDB and SQLite. His ML tools include TensorFlow, Keras and PyTorch.'],
['education degree college university studies mca bca marks grades graduate','Aman earned an MCA at the University of Mysore and a BCA at Kuvempu University.'],
['experience internship internships intern jobs iot previous work companies','Aman built a contactless door opener during an IoT internship at Innovant IT Solutions. He also interned in data analysis at Unified Mentor.'],
['hire hiring contact email available availability fresher roles seeking job location based','Aman is based in Karnataka, India and is looking for junior developer roles. Email amantarikere1@gmail.com.'],
['research paper papers deep learning gene cell ai ml predictions results accuracy neural network','Aman trained an attention-based model on Adamson single-cell data. The research résumé reports R² 0.7158 and RMSE 0.3349 in the evaluated setting. He also studies energy-efficient routing in sensor networks.'],
['project projects build built made developed portfolio games android apps','Aman built a YouTube toxicity classifier, a single-cell prediction model and an Android driving game called Torque & Trail.'],
['certifications cybersecurity certificate google credentials','Aman earned the Google Cybersecurity Professional Certificate in August 2025.'],
['who about aman introduce yourself summary background','Aman is an MCA graduate and software developer working on web applications, machine learning and Android projects.'],
['github repositories source links','Find public projects at github.com/aman13155. Open GitHub in Explore for live repository data.']]
const words=t=>t.toLowerCase().match(/[a-z]+/g)||[]
const embeddings=facts.map(([s])=>new Set(words(s)))
function answer(q){
 const tokens=new Set(words(q).filter(t=>t!=='aman')),scored=embeddings.map((set,i)=>({i,score:[...tokens].reduce((sum,t)=>sum+(set.has(t)?Math.log(10/(1+embeddings.filter(x=>x.has(t)).length)):0),0)/Math.sqrt(set.size)})).sort((a,b)=>b.score-a.score)
 let best=scored[0];if(!best.score)return 'I can answer questions about Aman’s skills, projects, education, internships and availability. For anything else, email amantarikere1@gmail.com.'
 return facts[best.i][1]}
function ask(q){let b=document.createElement('b'),p=document.createElement('p');b.textContent=q;p.textContent=answer(q);by('chat').append(b,p);by('chat').scrollTop=by('chat').scrollHeight}
by('ask').onsubmit=e=>{e.preventDefault();ask(e.target[0].value);e.target.reset()}
for(let b of by('suggest').children)b.onclick=()=>ask(b.textContent)
const help=by('log').textContent
by('term').onsubmit=e=>{e.preventDefault();let cmd=e.target[0].value.trim().toLowerCase();e.target.reset()
const map={skills:5,projects:2,resume:9,contact:3,github:12,research:6,game:8,about:0,coffee:13}
const destinations={directory:'hub.html',search:'hub.html#search',papers:'hub.html#research',code:'hub.html#playground',certificates:'hub.html#credentials',interview:'hub.html#contact',timeline:'hub.html#timeline',share:'hub.html',resume:'resume.html'};if(Object.hasOwn(destinations,cmd))location.href=destinations[cmd];else if(Object.hasOwn(map,cmd))visit(map[cmd]);else by('log').textContent=cmd==='clear'?'':cmd==='help'?help:by('log').textContent+'\n'+cmd+' · Type help for commands.'}
let lastFetch=0
async function github(){
 if(Date.now()-lastFetch<300000)return
 const baseURL='https://api.github.com/users/aman13155'
 by('stats').textContent='Loading public GitHub activity…'
 try{
 const [repos,events]=await Promise.all(['/repos?sort=updated&per_page=6','/events/public?per_page=100'].map(async path=>{let r=await fetch(baseURL+path,{signal:AbortSignal.timeout(8500)});if(!r.ok)throw Error();return r.json()}))
 by('repos').replaceChildren()
 for(let repo of repos){let a=document.createElement('a');a.href='https://github.com/aman13155/'+encodeURIComponent(repo.name);a.textContent=repo.name+' · '+(repo.language||'Code')+' · '+repo.stargazers_count+' stars';by('repos').append(a)}
 by('stats').textContent=events.filter(e=>e.type==='PushEvent').length+' pushes and '+events.filter(e=>e.type==='PullRequestEvent').length+' pull request events in the latest '+events.length+' public events.';lastFetch=Date.now()
 }catch{by('stats').textContent='Live activity is unavailable. Browse Aman’s public repositories on GitHub.'}}
let cups=0
function brew(){by('brew').textContent=['The best debugging tool on this desk is a five-minute break.','You found a second secret. Try typing coffee in the terminal.','Time for water. The plants agree.'][cups++%3]}
on('refill',brew)
window.openFeature=i=>{stopGame();if(i===12)github();if(i===13)brew();if(i===8)resetGame()}
let tourTimer
window.stopTour=()=>{clearInterval(tourTimer);window.touring=false;document.body.classList.remove('touring');by('tourbar').hidden=true;back()}
on('stop',stopTour)
on('tour',()=>{
 clearTimeout(timer);document.body.classList.add('visiting','touring');window.touring=true;by('tourbar').hidden=false
 let k=0
 function step(){let stops=[[0,'Meet Aman, an MCA graduate in Karnataka.'],[1,'My internships covered IoT and data analysis.'],[2,'Explore my software and Android projects.'],[5,'I use Python and JavaScript for ML and web apps.'],[6,'My research includes gene expression prediction.'],[3,'I’m open to junior developer roles. Select Contact to reach me.']]
 if(k===stops.length)return stopTour()
 let [i,txt]=stops[k++];current=i;let [,x,y,z]=rooms[i],d=Math.max(420,F*580/W);by('caption').textContent=txt
 fly([x,y+d*.12,z+d,0,-.12],1700)}
 step();tourTimer=setInterval(step,10000)})
const road=by('road'),ctxRoad=road.getContext('2d')
let lane,obstacle,pos,points,playing=false,previousTime,ended=false
function vehicle(x,y,color){let c=ctxRoad;c.fillStyle='#151326';c.fillRect(x-26,y+6,52,52);c.fillStyle=color;c.fillRect(x-22,y,44,65);c.fillStyle='#202a43';c.fillRect(x-18,y+12,36,12);c.fillRect(x-17,y+47,34,9);c.fillStyle='#fff2ca';for(let side of [-17,9])c.fillRect(x+side,y+2,8,6)}
function paint(){let c=ctxRoad;c.fillStyle='#28253b';c.fillRect(0,0,360,320);c.fillStyle='#9995ba';for(let x of [120,240])for(let y=-50;y<320;y+=50)c.fillRect(x,y+pos%50,3,27)
 vehicle(lane*120+60,239,'#6ce5ec');vehicle(obstacle*120+60,pos,'#ff7760');by('score').textContent=(ended?'Game over · ':'')+'Score '+points}
function resetGame(){lane=1;obstacle=0;pos=0;points=0;ended=false;paint();by('pause').textContent='Pause'}
function stopGame(){playing=false;cancelAnimationFrame(animation)}
window.stopGame=stopGame
function gameTick(t){if(!playing)return;pos+=Math.min(50,t-previousTime)*Math.min(.5,.13+points*.012);previousTime=t
 if(pos>174&&pos<302&&obstacle===lane){ended=true;stopGame()}
 if(pos>320){pos=-70;obstacle=Math.floor(Math.random()*3);points++}
 paint();if(playing)animation=requestAnimationFrame(gameTick)}
function play(){playing=true;previousTime=performance.now();animation=requestAnimationFrame(gameTick)}
on('play',()=>{stopGame();resetGame();play();by('play').textContent='Restart'})
on('pause',()=>{if(ended)return;if(playing){stopGame();by('pause').textContent='Resume'}else{play();by('pause').textContent='Pause'}})
road.onpointerdown=e=>{if(!playing)return;let r=road.getBoundingClientRect(),width=Math.min(r.width,r.height*360/320);lane=clamp(Math.floor(1.5+3*(e.clientX-r.left-r.width/2)/width),0,2)}
addEventListener('keydown',e=>{if(playing&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();lane=clamp(lane+(e.key==='ArrowLeft'?-1:1),0,2)}})
window.pickRoom=(a,b)=>{if(window.pickGL?.(a,b))return true
for(let i of [...extra,11,-1]){let [x,y,z]=i<0?[-239,357,154]:rooms[i].slice(1),[l,t]=project(x,y,z),r=Math.max(14,35*F/(cam[2]-z));if(Math.hypot(a-l,b-t)<r){if(i<0)by('light').click();else visit(i);return true}}return false}
by('engine').textContent='Lightweight 3D mode'
let engineRequested=false;function loadEngine(){if(engineRequested)return;engineRequested=true;const lib=document.createElement('script');lib.src='engine.js';lib.async=true;lib.onerror=()=>{engineRequested=false;by('engine').textContent='Lightweight 3D mode (WebGL unavailable)'};document.body.append(lib)}
if(!constrained){if('requestIdleCallback' in window)requestIdleCallback(()=>{if(opts.quality!=='Low')loadEngine()},{timeout:3500});else setTimeout(()=>{if(opts.quality!=='Low')loadEngine()},2500)}
function suspendRoom(){const pause=document.hidden||dialog.open||!opts.moving;for(const a of world.getAnimations({subtree:true}))pause?a.pause():a.play();if(document.hidden){stopGame();if(audioCtx&&enabled)audioCtx.suspend()}else if(audioCtx&&enabled)audioCtx.resume()}
document.addEventListener('visibilitychange',suspendRoom);new MutationObserver(suspendRoom).observe(dialog,{attributes:true,attributeFilter:['open']});if(location.hash==='#arcade')setTimeout(()=>visit(8),300);
