'use strict';
(()=>{
const C=window.ARENA_CONTENT;
const diff=()=>Math.max(1,Math.min(4,Number(state.difficulty)||1));
const choose=(a,n)=>shuffle(a).slice(0,n);
const title=m=>m==='structure'?'Estructura de los libros':m==='study'?'Conocimiento bíblico':modes.find(row=>row[0]===m)[2];
const groups=[
 ['Libros del Pentateuco','Génesis','Éxodo','Levítico','Números','Deuteronomio'],
 ['Evangelios','Mateo','Marcos','Lucas','Juan'],
 ['Iglesias de Apocalipsis 2–3','Éfeso','Esmirna','Pérgamo','Tiatira','Sardis','Filadelfia','Laodicea'],
 ['Jueces de Israel','Débora','Aod','Gedeón','Jefté','Sansón','Otoniel'],
 ['Hijos de Jacob','Rubén','Simeón','Leví','Judá','Dan','Neftalí','Gad','Aser','Isacar','Zabulón','José','Benjamín'],
 ['Mujeres mencionadas en Rut','Rut','Noemí','Orfa','Raquel','Lea','Tamar'],
 ['Amigos que visitan a Job o participan en el diálogo','Elifaz','Bildad','Zofar','Eliú'],
 ['Ríos nombrados en Génesis 2','Pisón','Gihón','Hidekel','Éufrates'],
 ['Compañeros de Daniel en Babilonia, incluido Daniel','Daniel','Ananías','Misael','Azarías'],
 ['Lugares de las cartas de Pablo a iglesias','Roma','Corinto','Filipos','Colosas','Tesalónica'],
 ['Reyes de Persia mencionados en Esdras','Ciro','Darío','Asuero','Artajerjes']
];
const quotes=[
 ['¿Quién preguntó «¿Soy yo guarda de mi hermano?»','Caín','Abel|Adán|Set','Génesis 4:9'],
 ['¿Quién preguntó a su padre dónde estaba el cordero para el holocausto?','Isaac','Ismael|Jacob|Esaú','Génesis 22:7'],
 ['¿Quién prometió a Noemí que su pueblo sería también el suyo?','Rut','Orfa|Ana|Lea','Rut 1:16'],
 ['¿Quién respondió al llamamiento con «Heme aquí, envíame a mí»?','Isaías','Jeremías|Ezequiel|Amós','Isaías 6:8'],
 ['¿Quién pronunció «Mi alma engrandece al Señor»?','María','Elisabet|Ana|Marta','Lucas 1:46'],
 ['¿Quién llamó a Jesús el Cordero de Dios al verlo acercarse?','Juan el Bautista','Pedro|Andrés|Felipe','Juan 1:29'],
 ['¿Quién preguntó cómo puede un hombre nacer siendo viejo?','Nicodemo','Natanael|Tomás|Pilato','Juan 3:4'],
 ['¿Quién le dijo a Jesús «Señor mío y Dios mío»?','Tomás','Pedro|Jacobo|Andrés','Juan 20:28'],
 ['¿Quién le preguntó a Felipe qué impedía su bautismo al ver agua?','El funcionario etíope','Cornelio|Simón|Saulo','Hechos 8:36'],
 ['¿Quién explicó al faraón que Dios le daría una respuesta favorable?','José','Moisés|Aarón|Jacob','Génesis 41:16'],
 ['¿Quién dijo ante el rey que el Dios al que servían podía librarlos del horno, junto con sus compañeros?','Sadrac, Mesac y Abed-nego','Daniel y sus escribas|Esdras y Nehemías|Mardoqueo y Ester','Daniel 3:16–18']
];
const prophecy=[
 ['¿Qué profeta citan los escribas al señalar Belén como lugar de nacimiento del Mesías?','Miqueas','Amós|Daniel|Habacuc','Mateo 2:5–6 y Miqueas 5:2'],
 ['¿A qué profeta atribuye Pedro el anuncio del derramamiento del Espíritu?','Joel','Isaías|Jonás|Zacarías','Hechos 2:16–21 y Joel 2:28–32'],
 ['¿A quién leía el etíope cuando Felipe se acercó al carro?','Isaías','Jeremías|Oseas|Malaquías','Hechos 8:28–35 e Isaías 53:7–8'],
 ['¿Qué profeta habla de llamar a un hijo de Egipto, palabras que Mateo aplica a Jesús?','Oseas','Isaías|Amós|Daniel','Mateo 2:15 y Oseas 11:1'],
 ['¿Qué profeta cita Mateo al hablar del llanto de Raquel?','Jeremías','Jonás|Joel|Ezequiel','Mateo 2:17–18 y Jeremías 31:15'],
 ['¿Qué profeta anuncia al rey que viene montado en un asno?','Zacarías','Malaquías|Nahúm|Habacuc','Mateo 21:4–5 y Zacarías 9:9'],
 ['¿De qué libro procede la lectura de Jesús en la sinagoga de Nazaret?','Isaías','Jeremías|Ezequiel|Daniel','Lucas 4:17–21 e Isaías 61:1–2'],
 ['¿Qué profeta cita Jacobo al hablar de levantar el tabernáculo caído de David?','Amós','Hageo|Sofonías|Miqueas','Hechos 15:15–17 y Amós 9:11–12'],
 ['¿Qué salmo comienza con las palabras de Jesús sobre el desamparo en la cruz?','Salmo 22','Salmo 23|Salmo 91|Salmo 121','Marcos 15:34 y Salmo 22:1'],
 ['¿En qué libro se anuncia el nuevo pacto que cita Hebreos 8?','Jeremías','Oseas|Daniel|Zacarías','Hebreos 8:8–12 y Jeremías 31:31–34']
];
function quiz(mode,questions,level=0){
 game={mode,title:mode==='story'?worlds[Math.floor(level/30)][0]+' · Nivel '+(level+1):mode==='daily'?'Reto diario':title(mode),world:level,questions,index:0,score:0,done:false,points:[0,0]};quizView();
}
function setup(mode){game={mode,title:title(mode),world:0,done:false,score:0};}
const nativeStart=start;
const bins=Array.from({length:10},(_,w)=>C.study.filter(q=>q[0]===w));
function campaign(level){
 if(!Number.isInteger(level)||level<0||level>=300||(level&&!state.campaign.includes(level-1)))return go('Historia');
 const w=Math.floor(level/30),local=level%30, pool=bins[w],offset=local*5;
 const qs=pool.slice(offset,offset+5);
 if(qs.length<5){const ids=ARENA_DATA.campaign[level], fill=ids.slice(0,5-qs.length).map(id=>verseQuestions.get(id));qs.push(...fill.map(q=>[w,q.q,q.a,q.wrong.join('|'),q.ref,q.explanation]));}
 quiz('story',qs,level);
}
const verseQuestions=new Map(ARENA_DATA.questions.map(q=>[q.id,q]));
const triples=[
 ['Génesis',['José','Isaac','Jacob'],['Sara','Raquel','Rebeca'],['Betel','Siquem','Hebrón']],
 ['Éxodo',['Moisés','Aarón','Hur'],['Miriam','Séfora','Jocabed'],['Sinaí','Egipto','Refidim']],
 ['Josué',['Josué','Caleb','Acán'],['Rahab','Acsa'],['Jericó','Hai','Gilgal']],
 ['Jueces',['Gedeón','Sansón','Barac'],['Débora','Jael','Dalila'],['Siquem','Gaza','Ofra']],
 ['Rut',['Booz','Elimelec','Obed'],['Rut','Noemí','Orfa'],['Belén','Moab']],
 ['Hechos',['Pedro','Pablo','Bernabé'],['Lidia','Priscila','Dorcas'],['Antioquía','Cesarea','Filipos']]
];
function grid(){
 setup('grid');let rows=choose(triples,3),cells=rows.flatMap(r=>r.slice(1).map(names=>choose(names,1)[0]));
 let options=shuffle(cells),filled=new Set(),selected=null,msg='';
 function draw(){
  shell(game.title,'<p>Elige una casilla y después un nombre del banco que cumpla sus dos condiciones.</p><table><thead><tr><th>Libro</th><th>Hombre</th><th>Mujer</th><th>Lugar</th></tr></thead><tbody>'+rows.map((r,i)=>'<tr><th>'+r[0]+'</th>'+[0,1,2].map(j=>{let k=i*3+j;return '<td><button data-cell="'+k+'" '+(filled.has(k)?'disabled':'')+'>'+esc(filled.has(k)?cells[k]:selected===k?'Elegida':'Elegir')+'</button></td>';}).join('')+'</tr>').join('')+'</tbody></table><p role="status">'+msg+'</p><div class="grid">'+options.filter(v=>!Array.from(filled).some(i=>cells[i]===v)).map(v=>'<button data-name="'+esc(v)+'">'+esc(v)+'</button>').join('')+'</div>');
  $('app').querySelectorAll('[data-cell]').forEach(b=>b.onclick=()=>{selected=+b.dataset.cell;msg='';draw()});
  $('app').querySelectorAll('[data-name]').forEach(b=>b.onclick=()=>{if(selected===null){msg='Elige primero una casilla.';return draw()}if(cells[selected]===b.dataset.name){filled.add(selected);selected=null;msg='¡Correcto!';if(filled.size===9)return finish(120,'¡Completaste las nueve intersecciones!')}else msg='Revisa el libro y la categoría.';draw()});
 }draw();
}
function bluff(){
 setup('bluff');const [label,...names]=choose(groups,1)[0];let player=1,bid=0;
 function draw(){
  shell(game.title,'<p>Dos jugadores · '+esc(label)+'</p><h3>Turno del jugador '+player+'</h3><p>'+ (bid?'El rival ofrece nombrar '+bid+'. Supera la oferta o desafíalo.':'Elige cuántas respuestas puedes dar.')+'</p>'+ (bid<names.length?'<select id="bid">'+Array.from({length:names.length-bid},(_,i)=>'<option>'+(bid+i+1)+'</option>').join('')+'</select><button id="raise">Ofertar</button>':'')+(bid?'<button id="challenge">Desafiar</button>':''));
  if($('raise'))$('raise').onclick=()=>{bid=+$('bid').value;player=3-player;draw()};
  if($('challenge'))$('challenge').onclick=()=>{let bidder=3-player;shell(game.title,'<p>Jugador '+bidder+', escribe '+bid+' respuestas sobre '+esc(label)+'. Sepáralas con comas.</p><input id="entry" autocomplete="off"><button id="check">Comprobar</button>');$('check').onclick=()=>{let input=new Set($('entry').value.split(',').map(norm));let n=names.filter(v=>input.has(norm(v))).length;finish(60,'Gana el jugador '+(n>=bid?bidder:player)+'. '+n+' respuestas válidas. Banco: '+names.join(', '))}};
 }draw();
}
function bingo(){
 setup('bingo');const distinct=new Map();for(const q of shuffle(Q)){if(q[2].length<=22&&!distinct.has(norm(q[2])))distinct.set(norm(q[2]),q);if(distinct.size===9)break;}
 const board=shuffle([...distinct.values()]),order=shuffle([...board.keys()]);let marks=new Set(),turn=0;
 const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
 function draw(feedback=''){let index=order[turn];shell(game.title,'<p>Marca la respuesta. Completa una fila, columna o diagonal.</p><p>'+esc(feedback)+'</p><h3>'+esc(board[index][1])+'</h3><div class="bingo">'+board.map((q,i)=>'<button data-i="'+i+'" '+(marks.has(i)?'disabled':'')+'>'+(marks.has(i)?'✓ ':'')+esc(q[2])+'</button>').join('')+'</div>');
 $('app').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{let ok=+b.dataset.i===index;if(ok){marks.add(index);state.correct++}else state.wrong++;save();if(wins.some(line=>line.every(n=>marks.has(n))))return finish(100,'¡Bingo! Completaste una línea.');if(++turn>=9)return finish(marks.size*10,'Ronda terminada. '+marks.size+' casillas correctas.');draw((ok?'¡Correcto! ':'La respuesta era '+board[index][2]+'. ')+board[index][4])});
 }draw();
}
function odd(){
 const rounds=choose(groups,5).map(([label,...items])=>{const outsiders=groups.filter(g=>g[0]!==label).flatMap(g=>g.slice(1)).filter(v=>!items.includes(v));return [-1,'¿Qué elemento queda fuera de este grupo? '+label,choose(outsiders,1)[0],choose(items,3).join('|'),label]});quiz('odd',rounds);
}
start=function(mode,level=0){
 const size=5+diff();
 if(mode==='structure')return quiz(mode,choose(bookExercises,8));
 if(mode==='story')return campaign(level);
 if(mode==='daily'){let d=Math.floor(Date.now()/86400000);return quiz(mode,Array.from({length:5},(_,i)=>C.study[(d*5+i)%C.study.length]));}
 if(mode==='study'||mode==='duel'||mode==='survival')return quiz(mode,choose(C.study,mode==='duel'?10:mode==='survival'?60:10));
 if(mode==='context')return quiz(mode,choose(C.study.filter(q=>/rey |imperio|gobernador|censo|cautiv|exilio|provincia|costumbre|emperador/i.test(q[1])),size));
 if(mode==='speaker')return quiz(mode,choose(quotes,size).map(q=>[-1,...q]));
 if(mode==='prophecy')return quiz(mode,choose(prophecy,size).map(q=>[-1,...q]));
 if(mode==='detective'){return quiz(mode,choose(Q.filter(q=>q[2].length<50),size).map(q=>[q[0],'Un jugador respondió «'+q[3].split('|')[0]+'» a esta pregunta: '+q[1]+' ¿Qué respuesta corrige el error?',q[2],q[3],q[4]]));}
 if(mode==='geo'){let qs=choose(C.places,size).map(p=>[p.w,p.clues[2].replace('¿Quién falta','¿Qué lugar falta'),p.name,choose(C.places.filter(x=>x!==p&&!norm(p.text).includes(norm(x.name))),3).map(x=>x.name).join('|'),p.ref,p.text]);return quiz(mode,qs);}
 if(mode==='connect'){setup(mode);game.groups=choose(groups,4).map(g=>choose(g.slice(1),4));game.words=shuffle(game.groups.flat());game.selected=[];game.solved=[];return connectView();}
 if(mode==='odd')return odd();
 if(mode==='grid')return grid();
 if(mode==='bluff')return bluff();
 if(mode==='bingo')return bingo();
 return nativeStart(mode,level);
};
const passages=new Map(ARENA_DATA.verses.map(v=>[v.ref,v.text]));
const originalAnswer=answer;
answer=function(i){
 if(game.answered)return;
 const q=game.questions[game.index];originalAnswer(i);
 const m=/^(.+ ):?(\d+):(\d+)(?:–(\d+))?$/.exec(q[4]);
 if(!m)return;
 const from=Number(m[3]),to=Number(m[4]||from),lines=[];
 for(let n=from;n<=to;n++){const t=passages.get(m[1]+m[2]+':'+n);if(t)lines.push('<p><b>'+n+'</b> '+esc(t)+'</p>');}
 if(lines.length)$('app').insertAdjacentHTML('beforeend','<details class="panel"><summary>Leer '+esc(q[4])+' · RV 1909</summary>'+lines.join('')+'</details>');
};
const before=render;
render=function(){before();if(page==='Juegos'){let panel=document.createElement('div');panel.className='panel';panel.innerHTML='<h3>Banco de conocimiento</h3><p>'+C.study.length.toLocaleString('es')+' preguntas sobre los 66 libros.</p><button id="practice-study">Practicar diez preguntas</button> <button id="practice-books">Repasar los 66 libros</button>';$('app').prepend(panel);$('practice-study').onclick=()=>start('study');$('practice-books').onclick=()=>start('structure');}};
render();
})();
