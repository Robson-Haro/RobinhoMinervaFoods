const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const lessons=[
['Comunicação','Eu ouço e reajo','O que acontece quando cada pessoa entende uma coisa diferente?',['reacao-1','reacao-2','reacao-3','reacao-4'],'Aprendemos a importância da comunicação e da atualização de status.','Em 2027, cada atualização de status deve responder a três perguntas. Onde estamos? Qual é o próximo passo? Quem vai dar o retorno?'],
['Liderança','O exemplo','O que o time aprende quando observa as nossas decisões?',['video-4'],'O ensino mais influenciador é o exemplo.','Se pedimos agilidade no retorno aos candidatos, precisamos cumprir os prazos que combinamos com o time.'],
['Prioridades','Do plano à ação','O que já podemos entregar e melhorar com a experiência?',['tempo-2'],'E, por último, o feito é melhor que o perfeito.','Vamos testar as melhorias em uma onda, ouvir quem usou o processo e ajustar antes da próxima.']]
lessons.forEach(([topic,title,q,files,msg,action],i)=>{
 const el=document.createElement('section');el.className='lesson';el.id='aprendizado-'+(i+1)
 el.innerHTML='<div class="grid"><article><small>0'+(i+3)+' &nbsp; / &nbsp; Aprendizados para 2027</small><h2>'+title+'</h2><p>'+q+'</p><div class="clips"></div><button class="primary play">Assistir <span>▶︎</span></button><button class="skip">Ver aprendizado</button></article><div class="stage '+(i===2?'wide':'')+'"><video playsinline controls preload="metadata"></video><a target="_blank" rel="noopener">Abrir MP4 em outra aba ↗</a></div></div><div class="take" hidden><small>'+topic+' &nbsp; / &nbsp; 2027</small><h2>'+msg+'</h2><p>'+action+'</p><button class="primary advance">Continuar <span>→</span></button><button class="skip">Rever vídeo</button></div>'
 $('#lessons').append(el)
 const find=s=>el.querySelector(s),v=find('video'),btn=find('.play'),clips=find('.clips'),take=find('.take'),box=find('.grid')
 let j=0
 function play(){v.play().catch(()=>{btn.textContent='Tentar novamente'})}
 function select(k,start){j=k;v.src='media/'+files[j]+'.mp4';find('a').href=v.src;v.setAttribute('aria-label',title+' '+(k+1));[...clips.children].forEach((b,n)=>b.classList.toggle('on',k===n));if(start)play()}
 if(files.length>1)files.forEach((f,n)=>{let b=document.createElement('button');b.textContent='0'+(n+1);b.title='Vídeo '+(n+1);b.onclick=()=>select(n,true);clips.append(b)})
 select(0,false);btn.onclick=()=>v.paused?play():v.pause();v.onplay=()=>{btn.textContent='Pausar Ⅱ';if(innerWidth<=900)v.scrollIntoView({block:'center',behavior:reduce?'instant':'smooth'})};v.onpause=()=>btn.textContent='Assistir ▶︎'
 function finish(){v.pause();box.hidden=true;take.hidden=false;el.scrollIntoView({block:'start'});find('.advance').focus({preventScroll:true})}
 v.onended=()=>j+1<files.length?select(j+1,true):finish();find('.skip').onclick=finish;find('.advance').onclick=()=>go(6+i);find('.take .skip').onclick=()=>{take.hidden=true;box.hidden=false;select(0,true)}
})
const pages=all('section'),chapters=['Abertura','Contexto','Mapa','Entregas','Time','Comunicação','Exemplo','Prioridades','Valores','Encerramento'],names=['Contexto','Entregas','Aprendizados','Valores'],targets=[1,3,5,8]
names.forEach((x,i)=>{let b=document.createElement('button');b.textContent=x;b.dataset.n=['01','02','03–05','06'][i];b.setAttribute('aria-label',x);b.onclick=()=>go(targets[i]);$('nav').append(b)})
const finaleVideo=$('#finale'), replayBtn=$('#replay')
function runFinal(){
 finaleVideo.currentTime=0
 finaleVideo.muted=!audio
 replayBtn.textContent='Pausar'
 finaleVideo.play().catch(()=>{if(current!==9)return;finaleVideo.muted=true;finaleVideo.play().then(()=>{audio=false;soundIcon()}).catch(()=>{replayBtn.textContent='Assistir ao encerramento'})})
}
replayBtn.onclick=()=>{if(finaleVideo.ended||finaleVideo.currentTime===0){runFinal();return}if(finaleVideo.paused){finaleVideo.play();replayBtn.textContent='Pausar'}else{finaleVideo.pause();replayBtn.textContent='Continuar'}}
finaleVideo.onended=()=>{replayBtn.textContent='Rever encerramento'}
let current=-1,busy=false,audio=true,ctx
const sound=$('#sound')
function soundIcon(){sound.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9H7L12 5V19L7 15H3Z M16 8'+(audio?'Q20 12 16 16 M19 4Q26 12 19 20':'L22 16 M22 8L16 16')+'"/></svg>';sound.setAttribute('aria-pressed',audio)}
soundIcon();sound.onclick=()=>{audio=!audio;finaleVideo.muted=!audio;soundIcon()}
function swoosh(){if(!audio||!window.AudioContext)return;ctx=ctx||new AudioContext();ctx.resume();let n=ctx.createBufferSource(),b=ctx.createBuffer(1,ctx.sampleRate*1.45,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;n.buffer=b;let f=ctx.createBiquadFilter(),g=ctx.createGain(),t=ctx.currentTime;f.type='lowpass';f.frequency.setValueAtTime(110,t);f.frequency.exponentialRampToValueAtTime(2600,t+.92);f.frequency.exponentialRampToValueAtTime(90,t+1.4);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.24,t+.87);g.gain.linearRampToValueAtTime(0,t+1.4);n.connect(f).connect(g).connect(ctx.destination);n.start()}
function go(i){
 if(busy)return;i=(i+pages.length)%pages.length
 const jump=()=>pages[i].scrollIntoView({behavior:reduce?'instant':'smooth',block:'start'})
 if(current===1&&i===2&&!reduce){busy=true;swoosh();pages[1].classList.add('zoom');setTimeout(()=>{pages[i].scrollIntoView({behavior:'instant',block:'start'});sync()},1170);setTimeout(()=>{pages[1].classList.remove('zoom');busy=false},1350)}else jump()
}
const mapFilm=$('#brasil'), pauseMap=$('#pauseMap')
function playMap(reset=false){
 if(reset||mapFilm.ended)mapFilm.currentTime=0
 mapFilm.play().catch(()=>{pauseMap.textContent='Reproduzir'})
}
mapFilm.onplay=()=>pauseMap.textContent='Pausar'
mapFilm.onpause=()=>pauseMap.textContent=mapFilm.ended?'Rever':'Continuar'
mapFilm.onended=()=>pauseMap.textContent='Rever'
pauseMap.onclick=()=>mapFilm.paused?playMap():mapFilm.pause()
$('#resetMap').onclick=()=>playMap(true)
function sync(){
 let i=pages.findLastIndex(el=>el.getBoundingClientRect().top<=innerHeight*.46);i=Math.max(0,i)
 if(!reduce&&i===0)$('.logo').style.setProperty('--offset',scrollY*.14+'px')
 if(i===current)return
 current=i;if(i===2)playMap(true);if(i===9){if(reduce){finaleVideo.currentTime=11.8;replayBtn.textContent='Assistir ao encerramento';replayBtn.onclick=()=>{if(finaleVideo.paused){runFinal()}else{finaleVideo.pause();replayBtn.textContent='Rever encerramento'}}}else runFinal()}
 pages.forEach((el,k)=>{el.classList.toggle('shown',k===i);if(i!==k)el.querySelectorAll('video').forEach(v=>v.pause())})
 all('nav button').forEach((b,k)=>b.classList.toggle('on',i>=targets[k]&&i<(targets[k+1]||9)))
 $('#counter').textContent=['Início','01','Mapa','02 · A','02 · B','03','04','05','06','Fim'][i];$('#prev').disabled=i===0;$('#next').textContent=i===9?'↺':'→';$('#next').ariaLabel=i===9?'Recomeçar':'Avançar';$('#progress').style.width=(i/9*100)+'%';if(i===8&&!reduce&&running)fig.play().catch(()=>{})
}
let running=!reduce;const fig=$('#figures'),motion=$('#motion')
if(!running){fig.autoplay=false;fig.pause();motion.textContent='Iniciar animação'}
motion.onclick=()=>{running=!running;running?fig.play():fig.pause();motion.textContent=running?'Pausar animação':'Iniciar animação'}
$('#prev').onclick=()=>go(current-1);$('#next').onclick=()=>go(current+1)
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#full').title='Use F11 para tela cheia'}}
if(!document.fullscreenEnabled)$('#full').hidden=true
addEventListener('keydown',e=>{if($('dialog').open||e.target.tagName==='VIDEO'||e.altKey||e.ctrlKey)return;let k=e.key;if(['ArrowRight','PageDown','ArrowLeft','PageUp','Home','End'].includes(k)){e.preventDefault();go(k==='Home'?0:k==='End'?9:current+(['ArrowRight','PageDown'].includes(k)?1:-1))}})
addEventListener('scroll',sync,{passive:true});addEventListener('resize',sync)
let lock=0,total=0
addEventListener('wheel',e=>{if(reduce||e.ctrlKey||$('dialog').open||innerWidth<=900||!e.deltaY)return
 const r=pages[current].getBoundingClientRect(),dir=Math.sign(e.deltaY)
 if(performance.now()<lock||busy){e.preventDefault();return}
 if(dir>0&&r.bottom>innerHeight+3||dir<0&&r.top< -3)return
 e.preventDefault();total+=e.deltaY;if(Math.abs(total)>38){total=0;lock=performance.now()+950;go(Math.max(0,Math.min(9,current+dir)))}
},{passive:false})

const labels=['Vagas trabalhadas','Vagas fechadas','Vagas de liderança','Entrevistas por vaga','Minutos por entrevista','SLA anterior (dias)','SLA atual (dias)','No prazo antes (%)','No prazo hoje (%)','Processos admissionais completos']
const defaults=[440,300,50,10,45,45,29,39,72,300],key='hub-dados-2026-v2',dlg=$('dialog')
let nums=[]
try{nums=JSON.parse(localStorage.getItem(key)||'[]')||[]}catch{}
const params=new URLSearchParams(location.hash.slice(1))
labels.forEach((l,i)=>{
 const label=document.createElement('label');label.className='row';label.textContent=l
 const input=document.createElement('input');input.type='number';input.required=true;input.min=i>=7?0:1;input.max=(i===7||i===8)?100:i===4?1440:999999
 const n=Number(params.get('hub'+i)??nums[i]??defaults[i])
 input.value=Number.isInteger(n)&&n>=+input.min&&n<=+input.max?n:defaults[i]
 label.append(input);$('#fields').append(label)
})
const fmt=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:2})
function render(){
 nums=all('#fields input').map(x=>Number(x.value))
 const [worked,closed,leaders,rate,min,a,b,c,d]=nums,people=closed*rate,minutes=people*min,days=Math.floor(minutes/480),h=Math.floor(minutes%480/60),m=minutes%60
 const delta=n=>(n<0?'−':n>0?'+':'')+fmt(Math.abs(n))
 const fields={admissions:'+'+fmt(nums[9]),openings:'+'+fmt(worked),closed:'+'+fmt(closed),leaders:'+'+fmt(leaders),sla0:a+' dias',sla1:b+' dias',slaDiff:delta(b-a)+' dias',pct0:c+'%',pct1:d+'%',pctDiff:delta(d-c)+' p.p.',
 assumptions:'Para '+fmt(closed)+' vagas fechadas, estimamos ao menos '+rate+' profissionais entrevistados por vaga.',
 people:fmt(people),duration:min+' min',total:fmt(minutes/60)+' h',
 days:'Isso equivale a '+fmt(days)+' jornadas de 8 horas'+(h||m?' e '+[h?h+' h':'',m?m+' min':''].filter(Boolean).join(' '):'')+'.'}
 Object.entries(fields).forEach(([id,val])=>$('#'+id).textContent=val)
}
render()
$('#edit').onclick=()=>{all('#fields input').forEach((x,i)=>x.value=nums[i]);$('output').textContent='';dlg.showModal()}
function save(){render();try{localStorage.setItem(key,JSON.stringify(nums))}catch{}let a=new URLSearchParams();nums.forEach((n,i)=>a.set('hub'+i,n));return location.href.split('#')[0]+'#'+a}
$('form').onsubmit=e=>{e.preventDefault();let url=save();if(params.has('hub0'))history.replaceState(null,'',url);dlg.close()}
$('#share').onclick=async()=>{if(!$('form').reportValidity())return;let url=save();try{await navigator.clipboard.writeText(url);$('output').textContent='Link copiado.'}catch{prompt('Copie o link',url)}}
sync()
