'use strict';
const byId = id => document.getElementById(id);
const alphabet = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
const modes = ['Fácil','Media','Difícil'];
const dialog = byId('dialog');
const prefix = 'arena-clave-v1-';
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(prefix+key)) ?? fallback; } catch { return fallback; }
}
function store(key, value) {
  try { localStorage.setItem(prefix+key, JSON.stringify(value)); } catch { /* Private sessions can still play. */ }
}
const fold = ch => ch.toUpperCase().replace(/[ÁÉÍÓÚÜ]/g, c=>({Á:'A',É:'E',Í:'I',Ó:'O',Ú:'U',Ü:'U'})[c]);
const symbols = t => Array.from(new Set([...fold(t)].filter(c=>alphabet.includes(c))));
function shuffled(list) {
  const a=[...list];for(let i=a.length-1;i>0;--i){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;
}
function format(ms) {
  const s=Math.floor(ms/1000);return [Math.floor(s/60),s%60].map(n=>String(n).padStart(2,'0')).join(':');
}
let prefs=read('ajustes',{scope:'Todos',level:'Cualquiera'});
let round=read('ronda',null), origin=null, modalKind='', notice='';
let verse=CITAS.find(v=>v.id===round?.verse);
if(!verse || !Array.isArray(round?.codes)) round=null;
function elapsed(){return (round?.ms||0)+(origin===null?0:performance.now()-origin);}
function persist(){if(round)store('ronda',{...round,ms:elapsed()});}
function stop(){if(origin!==null){round.ms=elapsed();origin=null;}persist();}
function resume(){if(round&&!round.status&&!document.hidden&&!dialog.open&&origin===null)origin=performance.now();}
function ticks(){byId('clock').textContent=format(elapsed());}
function records(){return read('historial',[]);}
function newRound(){
  const scoped=CITAS.filter(v=>prefs.scope==='Todos'||v.scope===prefs.scope);
  const seen=new Map(records().map(r=>[r.verse,r.date]));
  let candidates=scoped.filter(v=>v.id!==round?.verse);
  if(!candidates.length)candidates=scoped;
  verse=shuffled(candidates).sort((a,b)=>(seen.get(a.id)||0)-(seen.get(b.id)||0))[0];
  const codes=shuffled(symbols(verse.text)),level=modes.includes(prefs.level)?prefs.level:shuffled(modes)[0];
  const count=Math.min(codes.length-2,Math.max(1,Math.round(codes.length*({'Fácil':.4,'Media':.22,'Difícil':.10}[level]))));
  const fixed=shuffled(codes).slice(0,count);
  round={id:Date.now()+'-'+Math.random().toString(36).slice(2),verse:verse.id,codes,level,
    guess:Object.fromEntries(fixed.map(c=>[c,c])),fixed,hints:2,errors:[],selected:codes.find(c=>!fixed.includes(c)),ms:0,status:'',checks:0};
  origin=null;notice='';persist();resume();draw();
}
function showModal(kind,title,html){
  stop();modalKind=kind;byId('dtitle').textContent=title;byId('dbody').innerHTML=html;
  if(!dialog.open)dialog.showModal();
}
function rows(history) {
  return history.slice().reverse().map(r=>'<li class="record"><div>'+CITAS.find(v=>v.id===r.verse)?.ref+'<span>'+r.level+' · '+r.status+' · '+new Date(r.date).toLocaleDateString('es')+'</span></div><time>'+format(r.ms)+'</time></li>').join('');
}
function logRound(status){
  if(round.status)return;
  stop();round.status=status;
  const history=records().filter(r=>r.id!==round.id);
  history.push({id:round.id,verse:verse.id,date:Date.now(),ms:Math.round(round.ms),level:round.level,status,hints:2-round.hints});
  store('historial',history);persist();
}
function selectNext(){
  const letters=symbols(verse.text);
  const index=letters.indexOf(round.selected);
  const rotated=letters.slice(index+1).concat(letters.slice(0,index+1));
  round.selected=rotated.find(c=>!round.fixed.includes(c)&&!round.guess[c])||rotated.find(c=>!round.fixed.includes(c));
}
function enter(value){
  const c=round.selected;if(round.status||!c||round.fixed.includes(c))return;
  if(value&&round.fixed.includes(value)){notice='Esa letra ya está confirmada.';return draw();}
  if(value){
    for(const k of round.codes){if(round.guess[k]===value)delete round.guess[k];}
    round.guess[c]=value;selectNext();
  }else delete round.guess[c];
  round.errors=[];notice='';persist();draw();
}
function confirmAnswers(){
  if(round.status)return;
  round.checks++;round.errors=[];
  for(const c of round.codes){
    if(round.guess[c]===c&&!round.fixed.includes(c))round.fixed.push(c);
    else if(round.guess[c]&&round.guess[c]!==c)round.errors.push(c);
  }
  if(round.fixed.length===round.codes.length){notice='';logRound('Resuelto');}
  else {
    notice=round.errors.length?'Revisa los números marcados en terracota.':'Las letras correctas quedan fijas. Sigue con los números vacíos.';
    round.selected=round.errors[0]||round.codes.find(c=>!round.fixed.includes(c));
  }
  persist();draw();
}
function hint(){
  if(!round.hints||round.status)return;
  const c=round.fixed.includes(round.selected)?round.codes.find(x=>!round.fixed.includes(x)):round.selected;
  for(const k of round.codes)if(round.guess[k]===c)delete round.guess[k];
  round.guess[c]=c;round.fixed.push(c);round.hints--;round.errors=[];
  notice='Pista revelada en todas las casillas con el número '+(round.codes.indexOf(c)+1)+'.';
  if(round.fixed.length===round.codes.length)logRound('Resuelto');else selectNext();
  persist();draw();
}
function draw(){
  ticks();const done=Boolean(round.status), correct=new Set(round.fixed);
  byId('category').textContent=verse.scope==='AT'?'Antiguo Testamento':'Nuevo Testamento';
  byId('level').textContent=round.level;byId('board').replaceChildren();
  for(const word of verse.text.split(/\s+/)){
    const span=document.createElement('span');span.className='word';
    for(const ch of word){
      const c=fold(ch);
      if(!round.codes.includes(c)){const punctuation=document.createElement('span');punctuation.className='punct';punctuation.textContent=ch;span.append(punctuation);continue;}
      const t=document.createElement('button'),number=round.codes.indexOf(c)+1;
      const locked=correct.has(c);t.className='tile'+(locked?' lock':'')+(round.selected===c&&!locked&&!done?' sel':'')+(round.errors.includes(c)?' wrong':'');
      const letter=done?ch.toUpperCase():round.guess[c]||'';
      t.innerHTML='<b>'+letter+'</b><small>'+number+'</small>';
      t.setAttribute('aria-label','Número '+number+', '+(letter||'vacío')+(locked?', confirmado':''));
      t.setAttribute('aria-pressed',String(round.selected===c&&!locked&&!done));
      t.onclick=()=>{if(done)return;if(locked){notice='La letra '+c+' ya está confirmada.';}else{round.selected=c;notice='Número '+number+' seleccionado.';}persist();draw();};
      span.append(t);
    }
    byId('board').append(span);
  }
  const total=[...fold(verse.text)].filter(c=>round.codes.includes(c));
  const percent=Math.round(total.filter(c=>correct.has(c)).length*100/total.length);
  byId('meter').value=percent;byId('pct').value=percent+' %';
  byId('hint').textContent='Pista · '+round.hints;byId('hint').disabled=!round.hints;
  byId('keyboard').hidden=done;document.querySelector('.actions').hidden=done;byId('pause').disabled=done;
  for(const b of byId('keyboard').querySelectorAll('button')){b.classList.toggle('taken',Object.values(round.guess).includes(b.dataset.key));b.disabled=round.fixed.includes(b.dataset.key);}
  byId('msg').textContent=notice;byId('result').hidden=!done;byId('guide').textContent=done?'Texto del pasaje en la Reina-Valera 1960.':'Elige un número y asígnale una letra.';
  if(done){
    byId('result').innerHTML='<h3></h3><blockquote></blockquote><p></p><button class="primary">Otro versículo →</button>';
    byId('result').querySelector('h3').textContent=verse.ref+' · RVR1960';
    byId('result').querySelector('blockquote').textContent=verse.text;
    byId('result').querySelector('p').textContent=round.status+' en '+format(round.ms)+' · Pistas usadas: '+(2-round.hints);
    byId('result').querySelector('button').onclick=newRound;
  }
  const history=records(),wins=history.filter(r=>r.status==='Resuelto');
  byId('summary').textContent=wins.length?wins.length+' resueltos · Mejor tiempo: '+format(wins.reduce((a,r)=>Math.min(a,r.ms),Infinity)):'Tu tiempo se guarda al resolver o pasar cada versículo.';
  byId('history').innerHTML=history.length?rows(history.slice(-3)):'<li>Tu primera ronda aparecerá aquí.</li>';
}
for(const line of ['QWERTYUIOP','ASDFGHJKLÑ','ZXCVBNM⌫']){
 const row=document.createElement('div');row.className='keys';
 for(const c of line){const b=document.createElement('button');b.type='button';b.dataset.key=c;b.textContent=c;b.setAttribute('aria-label',c==='⌫'?'Borrar letra':c);b.onclick=()=>enter(c==='⌫'?'':c);row.append(b);}
 byId('keyboard').append(row);
}
document.addEventListener('keydown',e=>{
 if(dialog.open||round.status||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='Backspace'||e.key==='Delete'){e.preventDefault();enter('');}
 else if(e.key.length===1&&alphabet.includes(fold(e.key))){e.preventDefault();enter(fold(e.key));}
});
byId('pause').onclick=()=>{showModal('pause','Tiempo en pausa','<p>El cronómetro continuará desde '+format(elapsed())+'.</p><button class="primary" id="again">Reanudar</button>');byId('again').onclick=()=>dialog.close();};
byId('check').onclick=confirmAnswers;byId('hint').onclick=hint;
byId('skip').onclick=()=>{showModal('skip','¿Pasar este versículo?','<p>Se guardará el tiempo como ronda pasada y podrás leer la solución.</p><button class="primary" id="pass">Ver solución</button>');byId('pass').onclick=()=>{logRound('Pasado');notice='';dialog.close();draw();};};
byId('all').onclick=()=>showModal('history','Mis tiempos',records().length?'<ol>'+rows(records())+'</ol>':'<p>Todavía no has terminado una ronda.</p>');
byId('help').onclick=()=>showModal('help','Cómo descifrar el pasaje','<ol><li>1. Selecciona una casilla. Su número representa la misma letra en todo el pasaje.</li><li>2. Escribe con el teclado físico o toca una tecla. Si usas una letra en otro número, la asignación cambia de lugar. Escribe las vocales sin tilde y usa la Ñ como letra independiente.</li><li>3. Pulsa Comprobar para fijar los aciertos. Dispones de dos pistas para revelar letras.</li></ol><p>El cronómetro mide el tiempo activo. Se pausa al abrir un panel o salir de la pestaña. Tus rondas quedan en Mi cuaderno en este navegador.</p>');
byId('credits').onclick=()=>showModal('credits','Créditos del texto','<img alt="Reina-Valera 1960" src="rvr1960.jpg"><p>'+COPYRIGHT+'</p><p>'+TRADEMARK+'</p><p>Selección de '+CITAS.length+' versículos. <a href="'+verse.source+'" target="_blank" rel="noopener">Consultar el pasaje en Bible.com</a>.</p>');
byId('settings').onclick=()=>{
 function group(label,key,values){return '<fieldset><legend>'+label+'</legend>'+values.map(v=>'<label><input type="radio" name="'+key+'" value="'+v+'" '+(prefs[key]===v?'checked':'')+'>'+({Todos:'Ambos testamentos',AT:'Antiguo',NT:'Nuevo'}[v]||v)+'</label>').join('')+'</fieldset>';}
 showModal('settings','Configurar ronda',group('Testamento','scope',['Todos','AT','NT'])+group('Dificultad','level',['Cualquiera',...modes])+'<p>Al iniciar otra ronda se guardará el tiempo de la actual.</p><button id="apply" class="primary">Iniciar con estos ajustes</button>');
 byId('apply').onclick=()=>{prefs={scope:dialog.querySelector('[name=scope]:checked').value,level:dialog.querySelector('[name=level]:checked').value};store('ajustes',prefs);if(!round.status)logRound('Pasado');dialog.close();newRound();};
};
byId('close').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{modalKind='';resume();ticks();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else resume();});
window.addEventListener('pagehide',stop);window.addEventListener('pageshow',resume);
const COPYRIGHT='El texto bíblico ha sido tomado de la versión Reina-Valera © 1960 Sociedades Bíblicas en América Latina; © renovado 1988 Sociedades Bíblicas Unidas. Utilizado con permiso.';
const TRADEMARK='Reina-Valera 1960® es una marca registrada de Sociedades Bíblicas Unidas, y se puede usar solamente bajo licencia.';
if(!round)newRound();else{resume();draw();}
setInterval(()=>{if(origin!==null){ticks();persist();}},500);
