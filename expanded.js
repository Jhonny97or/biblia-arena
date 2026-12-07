'use strict';
// Biblia Arena: gameplay in Spanish. Imported metadata is reference material, not a quiz answer bank.
(()=>{
const D=window.ARENA_DATA;if(!D||!Array.isArray(D.questions))return;
const vm=new Map(D.verses.map(v=>[v.id,v])), qm=new Map(D.questions.map(q=>[q.id,q]));
const oldStart=start,oldRender=render,oldNav=nav,oldAnswer=answer,oldReview=startReview;
const difficultyNames=['Principiante','Intermedio','Avanzado','Experto'];
const sample=(a,n)=>shuffle(a).slice(0,n),distinct=a=>[...new Set(a)],diff=()=>Math.max(1,Math.min(4,Number(state.difficulty)||1));
const toQ=q=>[q.w,q.q,q.a,q.wrong.join('|'),q.ref,q.explanation,q.id];
const eq=(a,b)=>norm(String(a))===norm(String(b));
// name | world | difficulty | reference | 3 progressive clues | accepted aliases
const rawPeople=`Noé|0|1|Génesis 6:13–22; 9:8–17|Viví antes de los patriarcas.|Dios hizo un pacto conmigo después del diluvio.|Construí un arca.
Adán|0|1|Génesis 2:7–23; 3:20|Mi historia se cuenta al comienzo de Génesis.|Puse nombre a los animales.|Eva fue mi esposa.
Eva|0|1|Génesis 3:20; 4:1–2|Viví en los orígenes de la humanidad.|Fui llamada madre de todos los vivientes.|Fui madre de Caín y Abel.
Caín|0|1|Génesis 4:1–16|Viví en los orígenes.|Trabajaba la tierra.|Maté a mi hermano Abel.
Abel|0|1|Génesis 4:2–8|Viví en los orígenes.|Era pastor de ovejas.|Mi hermano Caín me mató.
Enoc|0|2|Génesis 5:21–24|Aparezco en una genealogía anterior al diluvio.|Fui padre de Matusalén.|Caminé con Dios y él me llevó.
Sem|0|2|Génesis 6:10; 9:18; 11:10|Viví en tiempos del diluvio.|Cam y Jafet fueron mis hermanos.|Noé fue mi padre.
Abraham|1|1|Génesis 12:1–4; 17:5; 21:3|Viví en la época de los patriarcas.|Dios cambió mi nombre.|Isaac fue el hijo que tuve con Sara.|Abram
Sara|1|1|Génesis 17:15–19; 21:1–3|Viví en la época de los patriarcas.|Recibí un nuevo nombre.|Fui madre de Isaac.|Sarai
Isaac|1|1|Génesis 21:1–3; 25:20–26|Fui uno de los patriarcas.|Me casé con Rebeca.|Fui padre de Esaú y Jacob.
Rebeca|1|1|Génesis 24:15–67; 25:24–26|Viví en la época de los patriarcas.|Labán fue mi hermano.|Fui esposa de Isaac.
Jacob|1|1|Génesis 25:26; 29:18–30; 32:28|Fui uno de los patriarcas.|Trabajé para Labán.|Recibí el nombre Israel.|Israel
Esaú|1|2|Génesis 25:24–34; 36:1|Fui hijo de Isaac.|Vendí mi primogenitura.|Jacob fue mi hermano gemelo.|Edom
Raquel|1|2|Génesis 29:16–30; 30:22–24; 35:16–18|Fui hija de Labán.|Lea fue mi hermana.|Fui madre de José y Benjamín.
Lea|1|2|Génesis 29:16–35|Fui hija de Labán.|Me casé con Jacob.|Fui madre de Rubén, Simeón, Leví y Judá.|Lía
José|1|1|Génesis 37:3–28; 41:39–41|Viví en la época de los patriarcas.|Fui vendido por mis hermanos.|Llegué a gobernar en Egipto.
Benjamín|1|2|Génesis 35:16–18; 42:4|Fui hijo de Jacob.|Raquel fue mi madre.|José fue mi hermano de padre y madre.
Lot|1|2|Génesis 12:5; 19:15–26|Viajé con Abraham.|Viví en Sodoma.|Mi esposa miró hacia atrás al huir.
Agar|1|2|Génesis 16:1–16; 21:9–21|Fui una mujer egipcia.|Viví en la casa de Abraham.|Fui madre de Ismael.
Moisés|2|1|Éxodo 2:1–10; 3:1–10; 14:21–22|Viví en la época del éxodo.|Fui criado en la casa de la hija del faraón.|Dios me llamó desde una zarza ardiente.
Aarón|2|1|Éxodo 4:14–16; 28:1|Viví en la época del éxodo.|Fui llamado al sacerdocio.|Moisés fue mi hermano.
Miriam|2|2|Éxodo 15:20–21; Números 12:1|Viví en el desierto.|Fui llamada profetisa.|Canté después del paso del mar y fui hermana de Aarón.|María hermana de Moisés
Séfora|2|3|Éxodo 2:16–22; 18:2|Viví en la época de Moisés.|Mi familia vivía en Madián.|Fui esposa de Moisés.|Zipora
Caleb|2|2|Números 13:6; 14:6–9; Josué 14:6–14|Fui de la tribu de Judá.|Exploré Canaán.|Junto con Josué animé al pueblo a confiar en Dios.
Josué|3|1|Números 13:8,16; Josué 1:1–9|Fui uno de los espías enviados a Canaán.|Serví a Moisés.|Guié a Israel tras la muerte de Moisés.
Rahab|3|2|Josué 2:1–21; 6:25|Viví en Jericó.|Protegí a dos espías.|Una cuerda escarlata fue la señal acordada.|Raab
Débora|3|2|Jueces 4:4–10|Viví en tiempos de los jueces.|Fui profetisa.|Acompañé a Barac en su campaña.
Gedeón|3|2|Jueces 6:11–24; 7:7|Viví en tiempos de los jueces.|Pedí señales con un vellón.|Combatí a Madián con trescientos hombres.|Jerobaal
Sansón|3|1|Jueces 13:24–25; 16:16–30|Viví en tiempos de los jueces.|Fui nazareo desde antes de nacer.|Dalila descubrió el secreto de mi fuerza.
Rut|3|1|Rut 1:4–17; 4:13–17|Procedía de Moab.|Acompañé a Noemí.|Me casé con Booz.
Noemí|3|2|Rut 1:1–22|Viví en la época de los jueces.|Regresé de Moab a Belén.|Rut fue mi nuera.
Booz|3|2|Rut 2:1–20; 4:13–17|Viví en Belén.|Poseía campos donde se recogía cebada.|Me casé con Rut.|Boaz
Samuel|4|1|1 Samuel 1:20; 3:20; 16:13|Serví a Dios desde niño.|Ana fue mi madre.|Ungí a David.
Saúl|4|1|1 Samuel 9:1–2; 10:1; 15:26|Fui de la tribu de Benjamín.|Samuel me ungió.|Fui el primer rey de Israel.
David|4|1|1 Samuel 16:11–13; 17:49–51; 2 Samuel 5:4|Fui de Belén.|Fui hijo de Isaí.|Vencí a Goliat y llegué a ser rey.
Salomón|4|1|2 Samuel 12:24; 1 Reyes 3:5–12; 6:1|Fui rey de Israel.|Pedí sabiduría para gobernar.|Construí el primer templo de Jerusalén.
Jonatán|4|2|1 Samuel 14:1; 18:1–4|Viví durante la monarquía unida.|Saúl fue mi padre.|Hice un pacto de amistad con David.
Abigail|4|3|1 Samuel 25:14–42|Viví durante la vida de David.|Nabal fue mi primer esposo.|Evité una venganza de David y luego me casé con él.
Natán|4|3|2 Samuel 7:2–17; 12:1–7|Fui profeta en tiempos de David.|Comuniqué una promesa relativa a su casa.|Confronté a David mediante una parábola.
Absalón|4|3|2 Samuel 3:3; 15:10–14; 18:9|Fui hijo de un rey.|Me rebelé contra mi padre.|David lloró mi muerte.
Elías|5|1|1 Reyes 17:1–16; 18:36–39; 2 Reyes 2:11|Fui profeta del reino dividido.|Viví en tiempos de Acab.|Desafié a los profetas de Baal en el Carmelo.
Eliseo|5|2|1 Reyes 19:19–21; 2 Reyes 5:10–14|Fui profeta del reino dividido.|Dejé los bueyes para seguir a mi maestro.|Indiqué a Naamán que se lavara en el Jordán.
Naamán|5|2|2 Reyes 5:1–14|Fui jefe militar de Siria.|Padecí lepra.|Me lavé siete veces en el Jordán.
Jezabel|5|2|1 Reyes 16:31; 19:1–2; 21:5–16|Viví durante el reino dividido.|Fui hija de Etbaal.|Fui esposa de Acab.
Isaías|5|2|Isaías 1:1; 6:1–8|Fui profeta de Judá.|Mi libro comienza nombrando cuatro reyes.|Vi al Señor en el templo el año que murió Uzías.
Jeremías|5|2|Jeremías 1:1–10; 32:6–15|Fui profeta de Anatot.|Dios me llamó antes de nacer.|Compré un campo durante el asedio de Jerusalén.
Amós|5|3|Amós 1:1; 7:14–15|Fui profeta del siglo de Jeroboam hijo de Joás.|Cuidaba ganado y sicómoros.|Procedía de Tecoa.
Oseas|5|3|Oseas 1:1–3|Fui profeta durante el reino dividido.|Mi mensaje utiliza imágenes familiares.|Me casé con Gomer.
Josías|5|2|2 Reyes 22:1–13; 23:1–3|Fui rey de Judá.|Comencé a reinar a los ocho años.|Promoví una reforma al hallarse el libro de la Ley.
Ezequías|5|3|2 Reyes 18:1–6; 20:1–11|Fui rey de Judá.|Enfrenté la amenaza asiria.|Dios prolongó mi vida quince años.
Daniel|6|1|Daniel 1:3–7; 2:19–23; 6:16–23|Viví en Babilonia.|Interpreté sueños.|Fui arrojado al foso de los leones.
Ester|6|1|Ester 2:7–17; 4:13–16|Viví en el imperio persa.|Mardoqueo me crió.|Llegué a ser reina e intercedí por mi pueblo.|Hadasa
Mardoqueo|6|2|Ester 2:5–7; 6:10–11|Viví en Susa.|Amán fue mi enemigo.|Crié a Ester.
Nehemías|6|2|Nehemías 1:11; 2:1–8; 6:15|Serví al rey de Persia.|Fui copero.|Dirigí la reconstrucción del muro de Jerusalén.
Esdras|6|2|Esdras 7:6–10; Nehemías 8:1–8|Regresé de Babilonia.|Fui escriba y sacerdote.|Leí la Ley ante el pueblo reunido.
Zorobabel|6|3|Esdras 2:2; Hageo 1:1,14|Viví en la restauración posterior al exilio.|Fui hijo de Salatiel según Hageo.|Fui gobernador de Judá cuando se reanudó la obra del templo.
María|7|1|Lucas 1:26–38; 2:6–7|Aparezco en los Evangelios.|Gabriel me anunció un nacimiento.|Fui madre de Jesús.|María madre de Jesús
Juan el Bautista|7|1|Lucas 1:13–17; Mateo 3:1–6|Mi ministerio precedió al de Jesús.|Mis padres fueron Zacarías y Elisabet.|Bautizaba en el Jordán.
Pedro|7|1|Mateo 4:18–20; 16:16–18; 26:69–75|Fui uno de los doce.|Era pescador y hermano de Andrés.|Negué a Jesús tres veces.|Simón Pedro|Cefas
Andrés|7|2|Juan 1:40–42; Mateo 4:18|Fui uno de los doce.|Era pescador.|Llevé a mi hermano Simón a Jesús.
Tomás|7|2|Juan 11:16; 20:24–29|Fui uno de los doce.|Me llamaban Dídimo.|Quise ver las heridas de Jesús resucitado.|Dídimo
Nicodemo|7|2|Juan 3:1–10; 19:39|Fui un dirigente de los judíos.|Era fariseo.|Visité a Jesús de noche.
Zaqueo|7|1|Lucas 19:1–10|Viví en Jericó.|Era jefe de publicanos.|Subí a un sicómoro para ver a Jesús.
Marta|7|2|Lucas 10:38–42; Juan 11:1–27|Viví en tiempos de Jesús.|Fui hermana de María y Lázaro.|Salí al encuentro de Jesús tras la muerte de mi hermano.
Lázaro|7|1|Juan 11:1–44|Viví en Betania.|Marta y María fueron mis hermanas.|Jesús me llamó fuera del sepulcro.
Pablo|8|1|Hechos 9:1–19; 22:3; Romanos 1:1|Nací en Tarso.|Perseguí a los discípulos de Jesús.|Tuve un encuentro con Jesús camino a Damasco.|Saulo
Bernabé|8|2|Hechos 4:36–37; 9:26–27; 13:2–3|Fui levita de Chipre.|Vendí una propiedad.|Acompañé a Pablo en su primer viaje misionero.|José llamado Bernabé
Esteban|8|2|Hechos 6:5; 7:54–60|Fui escogido entre siete servidores.|Hablé ante el concilio.|Morí apedreado.
Felipe|8|2|Hechos 6:5; 8:26–39; 21:8|Fui uno de los siete.|Prediqué en Samaria.|Expliqué las Escrituras al funcionario etíope.|Felipe el evangelista
Timoteo|8|2|Hechos 16:1–3; 2 Timoteo 1:5|Fui colaborador de Pablo.|Mi madre era creyente judía.|Mi madre se llamaba Eunice y mi abuela Loida.
Lidia|8|2|Hechos 16:14–15|Era originaria de Tiatira.|Comerciaba con púrpura.|Recibí a Pablo y sus compañeros en mi casa.
Cornelio|8|3|Hechos 10:1–8,24–48|Vivía en Cesarea.|Era centurión.|Pedro vino a mi casa después de una visión.
Priscila|8|3|Hechos 18:2–3,26|Viví en tiempos de Pablo.|Trabajaba junto con Aquila.|Ayudé a explicar a Apolos el camino de Dios.|Prisca
Juan de Apocalipsis|9|3|Apocalipsis 1:1,9–11|Mi nombre aparece en Apocalipsis.|Escribí a siete iglesias de Asia.|Estaba en la isla de Patmos.|Juan`;
const P=rawPeople.trim().split('\n').map(s=>{let [name,w,d,ref,...rest]=s.split('|');return {name,w:+w,d:+d,ref,clues:rest.slice(0,3),aliases:rest.slice(3),id:'es:'+norm(name)};});
P.push(...window.ARENA_CONTENT.persons);
const cards=P.slice(0,500);
const rawFamily=`Isaac|padre|Abraham|Génesis 21:3|Jacob|José|Lot
Isaac|madre|Sara|Génesis 21:1–3|Rebeca|Raquel|Lea
Jacob|padre|Isaac|Génesis 25:19–26|Abraham|José|Labán
Jacob|madre|Rebeca|Génesis 25:21–26|Sara|Raquel|Lea
José (hijo de Jacob)|madre|Raquel|Génesis 30:22–24|Lea|Sara|Rebeca
Benjamín|madre|Raquel|Génesis 35:16–18|Lea|Bilha|Zilpa
Ismael|madre|Agar|Génesis 16:15|Sara|Rebeca|Raquel
Moisés|padre|Amram|Éxodo 6:20|Aarón|Leví|Jetro
Moisés|madre|Jocabed|Éxodo 6:20|Miriam|Séfora|Débora
Samuel|madre|Ana|1 Samuel 1:20|Rut|Noemí|Abigail
Samuel|padre|Elcana|1 Samuel 1:19–20|Elí|Cis|Isaí
David|padre|Isaí|1 Samuel 16:1–13|Saúl|Samuel|Obed
Salomón|padre|David|2 Samuel 12:24|Saúl|Isaí|Absalón
Salomón|madre|Betsabé|2 Samuel 12:24|Abigail|Mical|Ahinoam
Obed|padre|Booz|Rut 4:13–17|Isaí|Elimelec|Mahlón
Obed|madre|Rut|Rut 4:13–17|Noemí|Orfa|Ana
Jonatán (amigo de David)|padre|Saúl|1 Samuel 14:1|David|Samuel|Isaí
Mefiboset (hijo de Jonatán)|padre|Jonatán|2 Samuel 9:6|Saúl|Absalón|David
Roboam|padre|Salomón|1 Reyes 11:43|David|Jeroboam|Asa
Uzías (rey de Judá)|padre|Amasías|2 Crónicas 26:1|Joás|Jotam|Acaz
Ataías (Athaiah)|padre|Uzías|Nehemías 11:4|Amasías|Zacarías|Sefatías
Juan el Bautista|padre|Zacarías|Lucas 1:13|José|Simeón|Nicodemo
Juan el Bautista|madre|Elisabet|Lucas 1:13|María|Ana|Marta
Timoteo|madre|Eunice|2 Timoteo 1:5|Loida|Lidia|Priscila
Noé|padre|Lamec|Génesis 5:28–29|Enoc|Matusalén|Sem
Enoc (de Génesis 5)|padre|Jared|Génesis 5:18|Caín|Set|Lamec
Matusalén|padre|Enoc|Génesis 5:21|Jared|Noé|Lamec
Rebeca|padre|Betuel|Génesis 24:24|Labán|Taré|Nacor
Ester|padre|Abihail|Ester 2:15|Mardoqueo|Amán|Ciro
Josías|padre|Amón|2 Reyes 21:25–26; 22:1|Manasés|Acaz|Ezequías`;
const F=rawFamily.trim().split('\n').map(s=>s.split('|'));
// Do not expose the English alias in the gameplay; use a reference to disambiguate.
F.find(f=>f[0].startsWith('Ataías'))[0]='Ataías, descendiente de Judá';
const G=`¿En qué ciudad se derrumbaron las murallas después de que Israel la rodeara?|Jericó|Hai|Hebrón|Betel|Josué 6:20
¿En qué ciudad nació Jesús, según Mateo 2?|Belén|Nazaret|Jerusalén|Caná|Mateo 2:1
¿Dónde creció Jesús, según Lucas 4:16?|Nazaret|Belén|Capernaúm|Jericó|Lucas 4:16
¿En qué río fue bautizado Jesús?|Jordán|Nilo|Éufrates|Quebar|Marcos 1:9
¿A qué ciudad se dirigía Saulo cuando encontró a Jesús?|Damasco|Tarso|Éfeso|Roma|Hechos 9:1–6
¿En qué ciudad realizó Jesús la señal de convertir agua en vino?|Caná|Betania|Jericó|Nazaret|Juan 2:1–11
¿En qué isla estaba Juan cuando recibió la visión de Apocalipsis?|Patmos|Creta|Chipre|Malta|Apocalipsis 1:9
¿En qué isla naufragó Pablo?|Malta|Creta|Chipre|Patmos|Hechos 28:1
¿A qué ciudad fue enviado Jonás a proclamar el mensaje de Dios?|Nínive|Babilonia|Tiro|Sidón|Jonás 3:1–3
¿En qué monte se enfrentó Elías a los profetas de Baal?|Carmelo|Nebo|Sion|Hermón|1 Reyes 18:19–39
¿En qué ciudad vivían Marta, María y Lázaro?|Betania|Belén|Caná|Nazaret|Juan 11:1
¿De qué ciudad era originario Pablo?|Tarso|Damasco|Jerusalén|Antioquía|Hechos 22:3
¿En qué ciudad fueron llamados cristianos por primera vez los discípulos?|Antioquía|Jerusalén|Roma|Éfeso|Hechos 11:26
¿En qué ciudad estaba Cornelio cuando envió mensajeros a Pedro?|Cesarea|Jope|Tarso|Filipos|Hechos 10:1–8
¿En qué ciudad se encontraba Pedro cuando tuvo la visión del lienzo?|Jope|Cesarea|Jericó|Belén|Hechos 10:5–16
¿En qué ciudad vivía Rahab?|Jericó|Hai|Gabaón|Hebrón|Josué 2:1
¿En qué monte murió Moisés?|Nebo|Carmelo|Hermón|Sion|Deuteronomio 34:1–5
¿A qué lugar se retiró Jacob y dio el nombre Betel tras su sueño?|Luz|Siquem|Hebrón|Berseba|Génesis 28:19
¿En qué ciudad se construyó el templo de Salomón?|Jerusalén|Samaria|Jericó|Belén|2 Crónicas 3:1
¿En qué ciudad vivía Lidia cuando escuchó a Pablo junto al río?|Filipos|Tiatira|Corinto|Éfeso|Hechos 16:12–15`.trim().split('\n').map(s=>s.split('|'));
const T=[['La creación','Génesis 1'],['Caín y Abel','Génesis 4'],['El diluvio','Génesis 6–9'],['La torre de Babel','Génesis 11'],['Llamamiento de Abraham','Génesis 12'],['Nacimiento de Isaac','Génesis 21'],['Nacimiento de Jacob y Esaú','Génesis 25'],['José vendido por sus hermanos','Génesis 37'],['José interpreta los sueños del faraón','Génesis 41'],['Nacimiento de Moisés','Éxodo 2'],['Llamamiento de Moisés','Éxodo 3'],['La Pascua y salida de Egipto','Éxodo 12'],['Paso del mar','Éxodo 14'],['Israel llega al Sinaí','Éxodo 19'],['Muerte de Moisés','Deuteronomio 34'],['Paso del Jordán','Josué 3'],['Conquista de Jericó','Josué 6'],['Débora y Barac','Jueces 4'],['Gedeón y Madián','Jueces 7'],['Nacimiento de Samuel','1 Samuel 1'],['Saúl es ungido rey','1 Samuel 10'],['David derrota a Goliat','1 Samuel 17'],['David reina sobre Israel','2 Samuel 5'],['Salomón construye el templo','1 Reyes 6'],['División del reino','1 Reyes 12'],['Elías en el Carmelo','1 Reyes 18'],['Caída de Samaria','2 Reyes 17'],['Reforma de Josías','2 Reyes 22–23'],['Caída de Jerusalén','2 Reyes 25'],['Edicto de Ciro','Esdras 1'],['Terminación del segundo templo','Esdras 6'],['Reconstrucción del muro','Nehemías 6'],['Nacimiento de Jesús','Lucas 2'],['Bautismo de Jesús','Mateo 3'],['Elección de los doce','Marcos 3:13–19'],['La última cena','Lucas 22'],['Crucifixión de Jesús','Lucas 23'],['Resurrección de Jesús','Lucas 24'],['Pentecostés','Hechos 2'],['Muerte de Esteban','Hechos 7'],['Conversión de Saulo','Hechos 9'],['Primer viaje de Pablo y Bernabé','Hechos 13–14'],['Concilio de Jerusalén','Hechos 15'],['Pablo llega a Roma','Hechos 28']];
function bank(mode,qs,level=0){if(!qs.length){shell('Contenido no disponible','<p>No hay suficientes preguntas para este reto.</p>');return;}game={mode,world:level,title:mode==='story'?worlds[Math.floor(level/30)][0]+' · Nivel '+(level+1):mode==='daily'?'Reto diario':modes.find(m=>m[0]===mode)?.[2]||mode,questions:qs,score:0,index:0,points:[0,0],done:false};quizView();}
function pool(type){let p=D.questions.filter(q=>(!type||q.type===type)&&q.difficulty===diff());return p.length?p:D.questions.filter(q=>!type||q.type===type);}
function activePeople(){return P.filter(p=>p.d<=diff()+1&& (diff()<3||p.d>=2));}
function personGame(){let a=activePeople();let t=sample(a.length?a:P,1)[0];game={mode:'person',title:'Personaje oculto',world:t.w,done:false,target:t,attempts:[],hints:diff()===1?2:1};function draw(msg=''){shell(game.title,`<p>Descubre quién soy. Tienes seis intentos. Cada error revela otra pista.</p><div class="panel">${t.clues.slice(0,game.hints).map((c,i)=>`<p><b>Pista ${i+1}:</b> ${esc(c)}</p>`).join('')}</div><p class="muted">Intentos ${game.attempts.length}/6</p><form id="guess-person"><input id="person-name" list="person-options" autocomplete="off" placeholder="Escribe el personaje" required><datalist id="person-options">${P.map(p=>`<option value="${esc(p.name)}"></option>`).join('')}</datalist> <button class="primary">Intentar</button></form><p role="status">${esc(msg)}</p>${game.attempts.map(x=>`<p>✗ ${esc(x)}</p>`).join('')}`);$('guess-person').onsubmit=e=>{e.preventDefault();let v=$('person-name').value.trim();if(!v)return;if([t.name,...t.aliases].some(n=>eq(n,v))){state.correct++;state.unlockedCards=distinct([...(state.unlockedCards||[]),t.id]);return finish(100-10*game.attempts.length,`¡Era ${t.name}! · ${t.ref}`);}if(game.attempts.some(x=>eq(x,v)))return draw('Ya intentaste ese nombre.');game.attempts.push(v);state.wrong++;save();if(game.attempts.length===6)return finish(0,`Era ${t.name}. ${t.ref}`);game.hints=Math.min(3,game.hints+1);draw('No es ese personaje. Revisa las pistas.');};}draw();}
function genealogy(){let selected=sample(F.filter(f=>diff()>=3||!['Ataías, descendiente de Judá','Uzías (rey de Judá)','Enoc (de Génesis 5)','Matusalén','Josías'].includes(f[0])),5);game={mode:'family',title:'Genealogías',done:false,index:0,score:0};function draw(){let f=selected[game.index];if(!f)return finish(game.score*20,`${game.score}/5 relaciones familiares correctas`);let [child,rel,a,ref,...wrong]=f,options=shuffle([a,...wrong]);shell(game.title,`<p class="muted">${game.index+1}/5 · Completa el árbol familiar</p><div class="panel" style="text-align:center"><small>${rel==='padre'?'Padre':'Madre'}</small><h2>?</h2><p>│</p><small>Hijo/a</small><h2>${esc(child)}</h2></div><div class="grid">${options.map((o,i)=>`<button data-family="${i}">${esc(o)}</button>`).join('')}</div>`);$('app').querySelectorAll('[data-family]').forEach(b=>b.onclick=()=>{let ok=options[+b.dataset.family]===a;game.score+=Number(ok);state.correct+=Number(ok);state.wrong+=Number(!ok);save();shell(game.title,`<h3>${ok?'¡Correcto!':'La respuesta es '+esc(a)}</h3><p>${esc(a)} es ${rel==='padre'?'el padre':'la madre'} de ${esc(child)}.</p><p><b>Referencia:</b> ${esc(ref)}</p><button id="next-family" class="primary">Continuar</button>`);$('next-family').onclick=()=>{game.index++;draw();};});}draw();}
function chronology(){const byBook=new Map();for(const [label,ref] of window.ARENA_CONTENT.events){const m=ref.match(/^(.+) (\d+):(\d+)$/);if(!m)continue;const list=byBook.get(m[1])||new Map();list.set(+m[2]*1000 + +m[3],[label,ref]);byBook.set(m[1],list);}
const size=3+diff(),[book,entries]=sample([...byBook].filter(([,list])=>list.size>=size),1)[0];let chosen=sample([...entries],size).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),arr=shuffle(chosen);if(arr.every((x,i)=>x===chosen[i]))arr.reverse();game={mode:'timeline',title:'Cronología bíblica',done:false};function draw(msg=''){shell(game.title,`<p>Ordena estos acontecimientos según aparecen en ${esc(book)}, desde el primer pasaje hasta el último.</p>${arr.map((e,i)=>`<div class="panel row between"><span>${i+1}. ${esc(e[0])}</span><span><button data-m="${i}:-1" ${i===0?'disabled':''}>↑</button><button data-m="${i}:1" ${i===arr.length-1?'disabled':''}>↓</button></span></div>`).join('')}<button id="verify-order" class="primary">Comprobar</button><p role="status">${esc(msg)}</p><details><summary>Consultar orden y referencias</summary>${chosen.map(e=>`<p>${esc(e[0])} · ${esc(e[1])}</p>`).join('')}</details>`);$('app').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{let [i,n]=b.dataset.m.split(':').map(Number);[arr[i],arr[i+n]]=[arr[i+n],arr[i]];draw();});$('verify-order').onclick=()=>{let n=arr.filter((e,i)=>e===chosen[i]).length;if(n===arr.length)return finish(100,'¡Orden perfecto!');draw(`${n}/${arr.length} en su posición correcta. Sigue intentando.`);};}draw();}
function cardCatalog(){const unlocked=new Set(state.unlockedCards||[]);const localNames=(state.cards||[]).map(i=>people[i]?.[0]).filter(Boolean);const isUnlocked=p=>unlocked.has(p.id)||localNames.some(n=>eq(n,p.name));$('app').innerHTML=`<h2>Cartas de personajes · ${cards.filter(isUnlocked).length}/${cards.length}</h2><p class="muted">Descubre personajes mediante pistas en español. Cada carta tiene un desafío y una referencia para repasar.</p><input id="card-search" placeholder="Buscar personaje"><div id="card-results" class="grid"></div>`;let fill=()=>{$('card-results').innerHTML=cards.filter(p=>norm(p.name).includes(norm($('card-search').value))).map(p=>`<div class="panel"><div class="cardart">${isUnlocked(p)?'◈':'◇'}</div><h3>${esc(p.name)}</h3><small>${isUnlocked(p)?esc(p.ref):'Por descubrir'}</small><p><button data-card="${P.indexOf(p)}">${isUnlocked(p)?'Repasar':'Desbloquear'}</button></p></div>`).join('');$('card-results').querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>{let p=P[+b.dataset.card];let opts=shuffle([p.name,...sample(cards.filter(x=>x!==p&&x.w===p.w).map(x=>x.name).concat(cards.filter(x=>x.w!==p.w).map(x=>x.name)),3)]);shell('Carta bíblica',`<p>${esc(p.clues[2])}</p><div class="grid">${opts.map((x,i)=>`<button data-a="${i}">${esc(x)}</button>`).join('')}</div>`);$('app').querySelectorAll('[data-a]').forEach(a=>a.onclick=()=>{let ok=opts[+a.dataset.a]===p.name;if(ok){state.unlockedCards=distinct([...(state.unlockedCards||[]),p.id]);state.correct++;award(40,'Carta');}else{state.wrong++;save();}shell(ok?'¡Carta desbloqueada!':'Repasa el personaje',`<h3>${esc(p.name)}</h3><p>${esc(p.clues.join(' '))}</p><p>${esc(p.ref)}</p><button onclick="go('Colección')">Volver</button>`);});});};$('card-search').oninput=fill;fill();}
function library(){const vList=e=>(e.refs||[]).map(id=>vm.get(id)).filter(Boolean);$('app').innerHTML=`<h2>Biblioteca bíblica</h2><p>Consulta las Escrituras y los personajes preparados para los juegos en español.</p><div class="row"><select id="lib-kind"><option>Personajes</option><option>Lugares</option><option>Acontecimientos</option><option>Texto bíblico</option></select><input id="lib-search" placeholder="Buscar"></div><p id="lib-count"></p><div id="lib-list" class="grid"></div><button id="lib-more">Ver más</button><details class="panel"><summary>Catálogo de referencia y licencias</summary><p>Registros originales importados: ${D.people.length} personajes, ${D.places.length} lugares y ${D.events.length} acontecimientos. Algunos títulos originales están en inglés; no se utilizan como preguntas hasta su adaptación.</p><select id="raw-kind"><option value="people">Personajes</option><option value="places">Lugares</option><option value="events">Acontecimientos</option></select><input id="raw-search" placeholder="Buscar nombre original"><div id="raw-list"></div>${D.sources.concat(['Preguntas de comprensión: translationQuestions, español latinoamericano, v36.1, Door43 y colaboradores. Adaptación con opciones de respuesta y referencias. CC BY-SA 4.0. https://git.door43.org/Door43-Catalog/es-419_tq. Créditos completos en licencias/manifest.yaml.']).map(s=>`<p>${esc(s)}</p>`).join('')}</details>`;let limit=50;function fill(){let kind=$('lib-kind').value,s=norm($('lib-search').value),list=kind==='Personajes'?P.map(p=>[p.name,p.clues.join(' '),p.ref]):kind==='Lugares'?window.ARENA_CONTENT.places.map(g=>[g.name,g.text,g.ref]):kind==='Acontecimientos'?window.ARENA_CONTENT.events.map(e=>[e[0],e[2],e[1]]):D.verses.map(v=>[v.ref,v.text,'']);let matches=list.filter(x=>norm(x.join(' ')).includes(s));$('lib-count').textContent=`${matches.length} coincidencias · mostrando ${Math.min(limit,matches.length)}`;$('lib-more').hidden=matches.length<=limit;$('lib-list').innerHTML=matches.slice(0,limit).map(x=>`<details class="panel"><summary>${esc(x[0])}</summary><p>${esc(x[1])}</p><small>${esc(x[2])}</small></details>`).join('');}function raw(){let s=norm($('raw-search').value),a=D[$('raw-kind').value].filter(e=>norm(e.name).includes(s));$('raw-list').innerHTML=a.slice(0,50).map(e=>`<details><summary>${esc(e.name)}</summary>${vList(e).slice(0,5).map(v=>`<p>${esc(v.ref)} — ${esc(v.text)}</p>`).join('')}</details>`).join('');}$('lib-more').onclick=()=>{limit+=50;fill()};$('lib-kind').onchange=$('lib-search').oninput=()=>{limit=50;fill()};$('raw-kind').onchange=raw;$('raw-search').oninput=raw;fill();raw();}
nav=function(){oldNav();for(const p of ['Biblioteca','Competir']){let b=document.createElement('button');b.textContent=p;b.className=page===p?'active':'';b.onclick=()=>go(p);$('nav').append(b);}};
render=function(){if(['Biblioteca','Colección','Competir'].includes(page)){nav();stats();if(page==='Biblioteca')library();else if(page==='Colección')cardCatalog();else if(window.renderOnline)window.renderOnline();else $('app').textContent='Conexión competitiva no disponible.';return;}oldRender();if(page==='Juegos'){let panel=document.createElement('div');panel.className='panel';panel.innerHTML=`<label>Dificultad <select id="diff">${difficultyNames.map((n,i)=>`<option value="${i+1}" ${diff()===i+1?'selected':''}>${n}</option>`).join('')}</select></label><p class="muted">En las preguntas de opción múltiple, Principiante ofrece dos opciones; Intermedio, tres; Avanzado, cuatro. Experto oculta además la referencia hasta responder.</p>`;$('app').prepend(panel);$('diff').onchange=()=>{state.difficulty=+$('diff').value;save();};}if(page==='Inicio')$('app').insertAdjacentHTML('beforeend',`<div class="panel"><b>Explora las Escrituras</b><p>${window.ARENA_CONTENT.study.length.toLocaleString('es')} preguntas de conocimiento, personajes, familias, historia y ${D.report.questions.toLocaleString('es')} ejercicios de texto bíblico.</p><button onclick="go('Biblioteca')">Explorar biblioteca</button></div>`);};
const bad=q=>Array.isArray(q)&&/theographic|nombres del índice original/i.test(String(q[1]));
function cleanReview(){let changed=false;for(const [k,v] of Object.entries(state.review||{})){if(bad(v?.q)){delete state.review[k];changed=true;}}if(changed)save();}
startReview=function(){cleanReview();oldReview();};
start=function(mode,level=0){cleanReview();if(mode==='person')return personGame();if(mode==='family')return genealogy();if(mode==='timeline')return chronology();if(mode==='geo')return bank(mode,sample(G,5).map(g=>[-1,g[0],g[1],g.slice(2,5).join('|'),g[5]]));if(mode==='relation')return bank(mode,sample(F,5).map(f=>[-1,`¿Qué relación familiar tiene ${f[2]} con ${f[0]}?`,f[1]==='padre'?'Padre':'Madre',f[1]==='padre'?'Hermano|Hijo|Abuelo':'Hermana|Hija|Abuela',f[3]]));if(mode==='story'){if(level<0||level>=300||(level>0&&!state.campaign.includes(level-1)))return go('Historia');let qs=(D.campaign[level]||[]).map(id=>qm.get(id)).filter(Boolean).map(toQ);let editorial=Q.filter(q=>q[0]===Math.floor(level/30));if(editorial.length&&qs.length)qs[0]=editorial[level%editorial.length];return bank(mode,qs,level);}if(mode==='daily'){let day=Number(new Date().toISOString().slice(0,10).replaceAll('-',''));let p=Q;return bank(mode,[0,1,2,3,4].map(i=>p[(day+i*17)%p.length]));}if(mode==='verse'||mode==='reference')return bank(mode,sample(pool(mode),8).map(toQ));if(mode==='survival')return bank(mode,sample(Q,50));return oldStart(mode,level);};
answer=function(i){if(game.answered)return;let q=game.questions[game.index];oldAnswer(i);if(q[5])$('app').insertAdjacentHTML('beforeend',`<div class="feedback">${esc(q[5])}</div>`);let keys=Object.keys(state.review||{});if(keys.length>150){keys.sort((a,b)=>state.review[a].due-state.review[b].due);for(const k of keys.slice(150))delete state.review[k];save();}};
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('/service-worker.js').catch(()=>{});
cleanReview();render();
})();
