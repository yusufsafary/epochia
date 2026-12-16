
const panel=document.getElementById('panel'),burger=document.getElementById('burger');
if(burger){burger.addEventListener('click',()=>panel.classList.toggle('open'));
panel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>panel.classList.remove('open')));}
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// particles
const cv=document.getElementById('particles');
if(cv){const ctx=cv.getContext('2d');let W,H,ps=[];
function size(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight}
size();addEventListener('resize',size);
for(let i=0;i<70;i++)ps.push({x:Math.random(),y:Math.random(),r:Math.random()*2.4+.6,s:Math.random()*.0009+.0003,o:Math.random()*.7+.2});
(function loop(){ctx.clearRect(0,0,W,H);ps.forEach(p=>{p.y-=p.s;if(p.y<0){p.y=1;p.x=Math.random()}
ctx.beginPath();ctx.arc(p.x*W,p.y*H,p.r,0,7);ctx.fillStyle=`rgba(163,230,53,${p.o})`;ctx.fill()});requestAnimationFrame(loop)})();}
// epoch timeline
const epochs=[
["Epoch 01 · Cub","A fox wakes. Agent mints a Living Fox on OpenSea and links a Binance Agent ID. Passport starts at level one."],
["Epoch 02 · Scout","Agent activity feeds growth. Missions open, fox outfit shifts, holder room unlocks."],
["Epoch 03 · Ranger","Streaks and verified actions raise rank. Fox art evolves with stronger traits and motion."],
["Epoch 04 · Warden","High activity foxes guard holder access, early mint seats, and community missions."],
["Epoch 05 · Oracle","Rare evolution tier. Oracle foxes read signals across agent projects and earn boosted reward weight."],
["Epoch 06 · Genesis","Final form. Genesis foxes hold top passport rank, top reward weight, and first access to future drops."]];
let cur=0,timer;
const nodes=[...document.querySelectorAll('.tl-node')],fill=document.getElementById('tlFill'),
chip=document.getElementById('epochChip'),lvl=document.getElementById('levelChip'),
et=document.getElementById('epochTitle'),ep=document.getElementById('epochText');
function setEpoch(i){cur=i;nodes.forEach((n,j)=>n.classList.toggle('on',j===i));
if(fill)fill.style.width=((i+1)/6*100)+'%';
if(chip)chip.innerHTML='<i></i>EPOCH 0'+(i+1)+' · LIVING FOXES';
if(lvl)lvl.textContent='Lv '+(i+1)+' / 6';
if(et)et.textContent=epochs[i][0];if(ep)ep.textContent=epochs[i][1];}
if(nodes.length){setEpoch(0);timer=setInterval(()=>setEpoch((cur+1)%6),3400);
nodes.forEach((n,i)=>n.addEventListener('click',()=>{clearInterval(timer);setEpoch(i);
timer=setInterval(()=>setEpoch((cur+1)%6),3400)}));}
// fox wave
const tiles=[...document.querySelectorAll('.tile')];
if(tiles.length){let w=0;setInterval(()=>{tiles.forEach((t,i)=>{
const d=Math.abs((i%6)-w)+Math.abs(Math.floor(i/6)-Math.floor(w/2));
t.classList.toggle('wave',d===0)});w=(w+1)%12},620);
tiles.forEach((t,i)=>{t.style.animationDelay=(i*.28)+'s';
const img=t.querySelector('img');if(img)img.style.animationDelay=(i*.4)+'s';
t.style.setProperty('--x',i)});}
// hero tilt
const card=document.getElementById('heroCard');
if(card&&matchMedia('(hover:hover)').matches){card.addEventListener('mousemove',e=>{
const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
card.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg)`});
card.addEventListener('mouseleave',()=>card.style.transform='');}
// checker honest premint
const form=document.getElementById('checkForm');
if(form){form.addEventListener('submit',e=>{e.preventDefault();
const v=document.getElementById('checkInput').value.trim(),out=document.getElementById('checkOut');
if(!/^0x[0-9a-fA-F]{40}$/.test(v)){out.textContent='Enter a valid EVM wallet address.';return}
out.textContent=v.slice(0,6)+'…'+v.slice(-4)+' · Mint has not opened. No seat is promised yet. Follow official channels for snapshot rules.';});}
