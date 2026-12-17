const canvas = document.querySelector('#solar-system');
const ctx = canvas.getContext('2d');

const planets = [
  {name:'Merkúr',color:'#b7a99a',size:4,orbit:.13,speed:1.6,angle:.4,desc:'Apró, sziklás bolygó, amely nagyon gyorsan kerüli meg a Napot.',fact:'Egy merkúri év mindössze 88 földi napig tart.'},
  {name:'Vénusz',color:'#e7bd83',size:6,orbit:.22,speed:1.15,angle:2.2,desc:'Sűrű légköre rendkívül erős üvegházhatást okoz.',fact:'A Vénusz felszíne még a Merkúrénál is forróbb.'},
  {name:'Föld',color:'#69aee8',size:7,orbit:.32,speed:.85,angle:4.1,desc:'Az egyetlen általunk ismert bolygó, ahol élet található.',fact:'Felszínének körülbelül 71%-át víz borítja.'},
  {name:'Mars',color:'#df8067',size:5.5,orbit:.42,speed:.68,angle:1.3,desc:'Hideg, sivatagos világ, ahol egykor folyékony víz is lehetett.',fact:'Itt található a Naprendszer legnagyobb ismert vulkánja.'},
  {name:'Jupiter',color:'#d8b18d',size:13,orbit:.59,speed:.37,angle:3.2,desc:'Hatalmas gázóriás, látványos felhősávokkal és óriási viharokkal.',fact:'A Nagy Vörös Folt egy évszázadok óta tomboló vihar.'},
  {name:'Szaturnusz',color:'#e5d19c',size:11,orbit:.76,speed:.27,angle:5.2,desc:'Látványos gyűrűrendszer veszi körül.',fact:'Átlagos sűrűsége kisebb a vízénél.'},
  {name:'Uránusz',color:'#91d6d7',size:8,orbit:.9,speed:.19,angle:2.7,desc:'Kékeszöld jégóriás, amely szinte az oldalára fordulva forog.',fact:'Egyetlen év az Uránuszon körülbelül 84 földi év.'},
  {name:'Neptunusz',color:'#557fe0',size:8,orbit:1,speed:.14,angle:.8,desc:'Sötétkék, hideg jégóriás, ahol rendkívül erős szelek tombolnak.',fact:'A Neptunuszt matematikai számítások alapján fedezték fel.'}
];
const stars=Array.from({length:170},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.2+.25,a:Math.random()*.55+.2}));
let w=0,h=0,cx=0,cy=0,maxOrbit=0,elapsed=0,last=0,multiplier=1,paused=false,selected=null,targets=[];

function resize(){
  const rect=canvas.getBoundingClientRect(),ratio=window.devicePixelRatio||1;
  w=rect.width;h=rect.height;canvas.width=w*ratio;canvas.height=h*ratio;
  ctx.setTransform(ratio,0,0,ratio,0,0);cx=w/2;cy=h/2;maxOrbit=Math.min(w*.46,h*.43);
}
function drawStars(){
  stars.forEach(s=>{ctx.beginPath();ctx.arc(s.x*w,s.y*h,s.r,0,Math.PI*2);ctx.fillStyle=`rgba(218,231,255,${s.a})`;ctx.fill();});
}
function drawSun(){
  const glow=ctx.createRadialGradient(cx,cy,2,cx,cy,48);
  glow.addColorStop(0,'rgba(255,207,112,.35)');glow.addColorStop(1,'rgba(255,207,112,0)');
  ctx.fillStyle=glow;ctx.beginPath();ctx.arc(cx,cy,48,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(cx,cy,17,0,Math.PI*2);ctx.fillStyle='#ffd27a';ctx.shadowColor='#ffbd58';ctx.shadowBlur=24;ctx.fill();ctx.shadowBlur=0;
}
function position(p){
  const angle=p.angle+elapsed*p.speed*.00022,r=maxOrbit*p.orbit;
  return {x:cx+Math.cos(angle)*r,y:cy+Math.sin(angle)*r*.72};
}
function drawPlanets(){
  targets=[];
  planets.forEach(p=>{
    const r=maxOrbit*p.orbit;
    ctx.beginPath();ctx.ellipse(cx,cy,r,r*.72,0,0,Math.PI*2);ctx.strokeStyle='rgba(171,194,229,.16)';ctx.stroke();
    const pos=position(p);
    ctx.beginPath();ctx.arc(pos.x,pos.y,p.size,0,Math.PI*2);ctx.fillStyle=p.color;ctx.shadowColor=p.color;ctx.shadowBlur=selected===p?19:8;ctx.fill();ctx.shadowBlur=0;
    if(p.name==='Szaturnusz'){ctx.beginPath();ctx.ellipse(pos.x,pos.y,p.size*1.8,p.size*.65,-.3,0,Math.PI*2);ctx.strokeStyle='rgba(236,215,164,.85)';ctx.lineWidth=2.5;ctx.stroke();}
    if(selected===p){ctx.beginPath();ctx.arc(pos.x,pos.y,p.size+7,0,Math.PI*2);ctx.strokeStyle='#9ee7d2';ctx.lineWidth=1.5;ctx.stroke();}
    targets.push({planet:p,x:pos.x,y:pos.y,radius:Math.max(p.size+9,13)});
  });
}
function draw(){ctx.clearRect(0,0,w,h);drawStars();drawSun();drawPlanets();}
function animate(time){
  if(!last)last=time;const delta=time-last;last=time;
  if(!paused)elapsed+=delta*multiplier;
  draw();requestAnimationFrame(animate);
}
function showPlanet(p){
  selected=p;
  document.querySelector('#planet-icon').textContent=p?'✦':'☉';
  document.querySelector('#planet-name').textContent=p?p.name:'A Nap';
  document.querySelector('#planet-type').textContent=p?'A NAPRENDSZER BOLYGÓJA':'A NAPRENDSZER CSILLAGA';
  document.querySelector('#planet-description').textContent=p?p.desc:'A Naprendszer központi csillaga. Hatalmas gravitációja tartja pályán a bolygókat.';
  document.querySelector('#planet-fact').textContent=p?p.fact:'A Naprendszer tömegének több mint 99%-át a Nap adja.';
}
canvas.addEventListener('click',event=>{
  const rect=canvas.getBoundingClientRect(),x=event.clientX-rect.left,y=event.clientY-rect.top;
  const hit=targets.find(t=>Math.hypot(x-t.x,y-t.y)<=t.radius);
  showPlanet(hit?hit.planet:null);draw();
});
document.querySelector('#pause').addEventListener('click',event=>{
  paused=!paused;event.currentTarget.textContent=paused?'▶ Indítás':'Ⅱ Szünet';
});
document.querySelector('#reset').addEventListener('click',()=>{
  elapsed=0;paused=false;document.querySelector('#pause').textContent='Ⅱ Szünet';showPlanet(null);draw();
});
document.querySelector('#speed').addEventListener('input',event=>{
  multiplier=Number(event.target.value);document.querySelector('#speed-value').textContent=`${multiplier}×`;
});
window.addEventListener('resize',()=>{resize();draw();});
resize();showPlanet(null);requestAnimationFrame(animate);
