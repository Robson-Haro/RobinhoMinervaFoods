const sky=$('#sky'),c=sky.getContext('2d'),earth=$('#earth'),g=earth.getContext('2d')
let W,H,stars=[],shows=[],dots=[],last=0,rot=0,burstTime=0,seed=286
function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
function resize(){
 W=sky.clientWidth;H=sky.clientHeight;let d=Math.min(1.7,devicePixelRatio);sky.width=W*d;sky.height=H*d;c.setTransform(d,0,0,d,0,0)
 stars=Array.from({length:460},()=>[random()*W,random()*H,random()*1.28,random()*6])
 shows=[];[[.125,.31,.77],[.85,.245,.64],[.76,.44,.3],[.235,.14,.35],[.94,.56,.8],[.036,.62,.4]].forEach(([x,y,a],i)=>burst(x,y,a,i))
 drawSky(0,0)
}
function burst(x,y,a,k){
 const color=['#ffe6a5','#ffd5ce','#effcff','#ff9091','#e5e3b8','#addff9'][k%6],r=Math.min(W*.235,H*.29)*(.66+random()*.57)
 let rays=Array.from({length:148},(_,j)=>{let t=j*2.39996,l=(.32+.68*Math.sqrt(random()))*r;return [Math.cos(t)*l,Math.sin(t)*l,.68+random()*.76,random()*6]})
 shows.push({x:x*W,y:y*H,a,rays,color,r})
}
function drawSky(dt,t){
 c.clearRect(0,0,W,H);c.globalCompositeOperation='lighter'
 for(let [x,y,r,f] of stars){c.globalAlpha=.48+.34*Math.sin(t*2+f);c.fillStyle='#f4f6ff';c.fillRect(x,y,r,r)}
 if(t>burstTime&&!reduce){burstTime=t+.43;let side=random()>.5;burst(side?.74+random()*.25:.01+random()*.25,.11+random()*.55,-.48,Math.floor(random()*6))}
 for(let b of shows){
  b.a+=dt;let {x,y,a,rays,color,r}=b;c.strokeStyle=color;c.fillStyle=color
  if(a<0){let Y=y+a*a*H*2.9;c.globalAlpha=.85;c.lineWidth=1.7;c.beginPath();c.moveTo(x,Y);c.lineTo(x+1,Y+26);c.stroke();continue}
  let glow=c.createRadialGradient(x,y,0,x,y,r*.58);glow.addColorStop(0,color);glow.addColorStop(1,'transparent');c.globalAlpha=.52*Math.exp(-a*4);c.fillStyle=glow;c.fillRect(x-r,y-r,2*r,2*r)
  for(let [dx,dy,len,phase] of rays){
   if(a>len*1.6)continue
   for(let h=0;h<3;h++){
    let q=Math.max(0,a-h*.088),p=Math.max(0,q-.083),u=1-Math.exp(-q*2.05),v=1-Math.exp(-p*2.05)
    c.globalAlpha=Math.max(0,1-a/(len*1.6))*(1-h*.34)*(.77+.22*Math.sin(phase+t*16))
    c.lineWidth=h===0?1.55:.85;c.beginPath();c.moveTo(x+u*dx,y+u*dy+q*q*r*.19);c.lineTo(x+v*dx,y+v*dy+p*p*r*.19);c.stroke()
   }
   if(a>.38&&Math.sin(phase+t*13)>.33){let u=1-Math.exp(-a*2.05);c.globalAlpha=Math.max(0,1-a/2);c.fillStyle='#fff7d2';c.fillRect(x+dx*u,y+dy*u+a*a*r*.19,1.9,1.9)}
  }
 }
 shows=shows.filter(b=>b.a<2.32);c.globalAlpha=1;c.globalCompositeOperation='source-over'
}
let land=new Image();land.onload=()=>{let m=document.createElement('canvas');m.width=360;m.height=180;let ctx=m.getContext('2d');ctx.drawImage(land,0,0);let data=ctx.getImageData(0,0,360,180).data
 for(let y=1;y<179;y+=1.6){let lat=(90-y)*Math.PI/180;for(let x=0;x<360;x+=1.65/Math.cos(lat)){if(data[(Math.floor(y)*360+Math.floor(x))*4])dots.push([(x-123)*Math.PI/180,Math.sin(lat),Math.cos(lat)])}}
 drawEarth()};land.src='data:image/png;base64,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'
function drawEarth(){
 g.clearRect(0,0,820,820);let grad=g.createRadialGradient(260,170,20,400,410,378);grad.addColorStop(0,'#648fa9');grad.addColorStop(.68,'#143d5c');grad.addColorStop(.96,'#061e35');grad.addColorStop(1,'#8fbacd')
 g.beginPath();g.arc(410,410,370,0,Math.PI*2);g.fillStyle=grad;g.fill();g.strokeStyle='#d4f7ff';g.lineWidth=2;g.stroke()
 function project(a,b,d){let z=d*Math.cos(a+rot);return [410+d*Math.sin(a+rot)*370,410-(b*.966+z*.259)*370,z*.966-b*.259]}
 g.lineWidth=1;g.strokeStyle='#bfdfef36'
 for(let j=0;j<24;j++){g.beginPath();for(let i=0;i<=180;i++){let a=(j<12?j*30:i*2)*Math.PI/180,l=((j<12?i:(j-12)*15)-90)*Math.PI/180;let [x,y,z]=project(a,Math.sin(l),Math.cos(l));if(z>0)g.lineTo(x,y);else g.moveTo(x,y)}g.stroke()}
 g.fillStyle='#f4efc9';g.beginPath();for(let p of dots){let [x,y,z]=project(...p);if(z>0){g.moveTo(x+4,y);g.arc(x,y,2+1.85*z,0,6.29)}}g.fill()
 let [x,y,z]=project(.19,-.391,.92);if(z>0){g.fillStyle='#e25159';g.beginPath();g.arc(x,y,10,0,6.29);g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke();g.beginPath();g.arc(x,y,18+6*Math.sin(rot*18),0,6.29);g.stroke()}
}
resize();addEventListener('resize',resize)
function frame(ms){if(ms-last>=32){let dt=Math.min(.08,(ms-last)/1000);last=ms;if(current===0)drawSky(dt,ms/1000);if(current===1&&!busy){rot=.51*Math.sin(ms*.00027);drawEarth()}}requestAnimationFrame(frame)}
if(!reduce)requestAnimationFrame(frame)
