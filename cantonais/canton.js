/* Cantonés · original learning content. Song lyrics are never bundled. */
(function(){
'use strict';
const songs=[
['height168','168.5','', '168.5 · con Billy Choi','Estatura, autoestima y estándares sociales',0],
['exclusive','有一位懂我','jau5 jat1 wai2 dung2 ngo5','Alguien me comprende · My Exclusive','Escucha y vocabulario de relaciones',0],
['golden','金童子','gam1 tung4 zi2','El niño de oro · con Gareth.T','Imágenes del oro, apariencia y valor',0],
['tipsy','醉翁之意','zeoi3 jung1 zi1 ji3','La intención del bebedor · TIPSY','Dobles sentidos, coloquialismos y juegos con el inglés',0],
['indoubt','懷疑人生','waai4 ji4 jan4 sang1','Cuestionarse la vida · In Doubt','Existencia, conformismo y metáforas sociales',0],
['pillow','記憶棉','gei3 jik1 min4','Espuma viscoelástica','Memoria y separación',4869],
['overruled','反對無效','faan2 deoi3 mou4 haau6','Oposición sin efecto','Negación y expresiones formales',4644],
['sai','世一','sai3 jat1','Número uno del mundo','Expresión abreviada y elogios',null],
['time','時候不早','si4 hau6 bat1 zou2','Ya es tarde','Tiempo y negación escrita',5392],
['date','老派約會之必要','lou5 paai3 joek3 wui6 zi1 bit1 jiu3','La necesidad de las citas a la antigua','Registro escrito y relaciones',2879],
['careful','小心地滑','siu2 sam1 dei6 waat6','Cuidado: suelo resbaladizo','Justicia moral, karma, retribución y lenguaje figurado',null],
['hundred','一百個未老先衰的方法','jat1 baak3 go3 mei6 lou5 sin1 seoi1 dik1 fong1 faat3','Cien maneras de envejecer antes de tiempo','Numerales y modificadores',null]
];
const songGuides={"exclusive":{"intro":"Preparación de escucha. El título está en inglés; practicá el vocabulario cantonés de exclusividad, elección y relaciones. No es una traducción de la letra.","words":[["專屬","zyun1 suk6","exclusivo, reservado para alguien"],["唯一","wai4 jat1","único"],["選擇","syun2 zaak6","elegir; elección"],["關係","gwaan1 hai6","relación"]],"example":["我想自己揀。","ngo5 soeng2 zi6 gei2 gaan2","Quiero elegir por mi cuenta."]},"golden":{"intro":"El título 金童子 reúne 金 (oro), 童 (niño) y 子 (elemento nominal). La colaboración tiene un sonido retro inspirado en el doo-wop y Motown. Preparación léxica para escuchar; no reproduce la letra.","words":[["金","gam1","oro"],["童子","tung4 zi2","muchacho; niño"],["價值","gaa3 zik6","valor"],["外表","ngoi6 biu2","apariencia"],["真正","zan1 zing3","verdadero, auténtico"]],"example":["外表唔代表一切。","ngoi6 biu2 m4 doi6 biu2 jat1 cai3","La apariencia no lo representa todo."]},"sai":{"intro":"世一 es una abreviación de 世界第一, «número uno del mundo». La canción juega con la excelencia y la entrega amorosa. Compará el registro escrito con la conversación cotidiana.","words":[["世界","sai3 gaai3","mundo"],["第一","dai6 jat1","primero; número uno"],["冠軍","gun3 gwan1","campeón"],["謙虛","him1 heoi1","humilde"],["照顧","ziu3 gu3","cuidar"]],"example":["唔一定要做第一。","m4 jat1 ding6 jiu3 zou6 dai6 jat1","No necesariamente hay que ser el primero."]},"time":{"intro":"時候不早 expresa que ya es tarde. 不 es la negación típica del registro escrito; en conversación se usa habitualmente 唔. Practicá cómo expresar el paso del tiempo y la necesidad de decidir.","words":[["時間","si4 gaan3","tiempo"],["太遲","taai3 ci4","demasiado tarde"],["未","mei6","todavía no"],["決定","kyut3 ding6","decidir; decisión"],["等","dang2","esperar"]],"example":["而家唔早喇，我哋走啦。","ji4 gaa1 m4 zou2 laa3, ngo5 dei6 zau2 laa1","Ya es tarde, vámonos."]},"date":{"intro":"老派約會之必要 contrapone la lentitud del cortejo tradicional a la prisa moderna. 之 funciona aquí como un marcador de relación propio del registro escrito, equivalente aproximadamente a 的.","words":[["老派","lou5 paai3","a la antigua"],["浪漫","long6 maan6","romántico"],["耐性","noi6 sing3","paciencia"],["古典","gu2 din2","clásico"],["慢慢","maan6 maan6","poco a poco"]],"example":["我哋慢慢行，唔使急。","ngo5 dei6 maan6 maan6 haang4, m4 sai2 gap1","Caminemos despacio, no hay apuro."]},"hundred":{"intro":"未老先衰 es una expresión fija que significa envejecer antes de tiempo. El título contiene el clasificador 個 y una construcción atributiva con 的. La canción expresa abatimiento y soledad después de una pérdida.","words":[["未老先衰","mei6 lou5 sin1 seoi1","envejecer antes de tiempo"],["青春","cing1 ceon1","juventud"],["孤單","gu1 daan1","soledad; estar solo"],["方法","fong1 faat3","método; manera"],["生日","saang1 jat6","cumpleaños"]],"example":["年紀大咗，都可以學新嘢。","nin4 gei2 daai6 zo2, dou1 ho2 ji5 hok6 san1 je5","Aunque uno sea mayor, puede aprender cosas nuevas."]}};
const lessons=[
['u1','Saludos y cortesía','En cantonés no se conjugan los verbos por persona. 你好 es un saludo; 唔該 sirve para pedir algo o agradecer un servicio, mientras 多謝 agradece un regalo o favor.',[['你好','nei5 hou2','Hola'],['唔該','m4 goi1','Por favor / gracias'],['多謝','do1 ze6','Gracias'],['我','ngo5','Yo'],['你','nei5','Vos'],['佢','keoi5','Él / ella']], '¿Qué decís al pedir algo en una tienda?', ['多謝','唔該','佢'],1],
['u2','Ser, tener y negar','係 expresa identidad; 唔係 la niega. 有 indica tener o haber, pero su negación habitual es 冇. En la conversación, las preguntas pueden usar 咩 o 點解.',[['係','hai6','Ser'],['唔係','m4 hai6','No ser'],['有','jau5','Tener'],['冇','mou5','No tener'],['咩','me1','Qué'],['點解','dim2 gaai2','Por qué']],'¿Cómo negás 有?',['唔係','冇','有'],1],
['u3','Gustos y música','鍾意 expresa gusto. El verbo 聽 se combina con 歌 para hablar de escuchar música. Por ejemplo: 我鍾意聽歌 (me gusta escuchar canciones).',[['而家','ji4 gaa1','Ahora'],['鍾意','zung1 ji3','Gustar'],['聽','teng1','Escuchar'],['歌','go1','Canción']],'¿Qué expresión significa escuchar canciones?',['聽歌','有歌','唔係'],0]
];
const key='lv:yue:';
function get(k,f){try{return JSON.parse(localStorage.getItem(key+k))??f}catch{return f}}
function put(k,v){try{localStorage.setItem(key+k,JSON.stringify(v));return true}catch{return false}}
let activeSong='pillow';
let H;
function render({section,link,h,seconds,format,week,speech}){
H=h;const url=s=>link('cantonais/?seccion='+s), flash=link('flashcards/?idioma=cantonais'), stats=link('estadisticas/?idioma=cantonais');
const nav='<nav><a class="btn" href="'+link('cantonais/accueil.html')+'">← Cantonés</a><a class="btn" href="'+url('curso')+'">Curso</a><a class="btn" href="'+url('fonetica')+'">Fonética</a><a class="btn" href="'+url('lecturas')+'">Lecturas</a><a class="btn" href="'+url('canciones')+'">Canciones</a><a class="btn" href="'+flash+'">Flashcards</a></nav>';
const timer='<div class="timer"><span class="micro">Tiempo activo</span><strong id="liveTime">00:00</strong><span id="timerState"></span><button class="btn btn-small" id="timerButton" data-action="timer-toggle">Pausar</button><a href="'+stats+'">Mis tiempos ↗</a></div>';
const tile=(title,description,href,label)=>'<a class="yue-tile" href="'+href+'"><div class="micro">'+label+'</div><h2>'+title+'</h2><p>'+description+'</p></a>';
const rows=items=>'<table><thead><tr><th>廣東話</th><th>Jyutping</th><th>Español</th><th>Audio</th></tr></thead><tbody>'+items.map(([a,b,c])=>'<tr><td class="han">'+h(a)+'</td><td>'+h(b)+'</td><td>'+h(c)+'</td><td>'+speech(a,'Escuchar','zh-HK','speech-compact')+'</td></tr>').join('')+'</tbody></table>';
let body='';
if(section==='inicio'){
body='<div class="eyebrow">Biblioteca de aprendizaje · 粵語</div><h1>Aprender cantonés.<br><span class="han">學廣東話</span></h1><p class="intro">El cantonés de Hong Kong: caracteres tradicionales, Jyutping, conversación y cultura. Un curso gradual y un recorrido musical independiente, con un único repositorio de flashcards.</p><div class="yue-grid">'+tile('Curso de cantonés','Tres primeras unidades: saludos, gramática básica y gustos.',url('curso'),'01 · Curso')+tile('Fonética y tonos','Los seis tonos y la romanización Jyutping.',url('fonetica'),'02 · Pronunciación')+tile('Lecturas y diálogos','Textos originales en cantonés coloquial y español.',url('lecturas'),'03 · Lecturas')+tile('廣東歌 · Cantopop','MC 張天賦: catálogo, escucha, cuaderno de letras y karaoke.',url('canciones'),'04 · Canciones')+tile('Flashcards','Mazos de curso y canciones en el repositorio central.',flash,'05 · Vocabulario')+tile('Mi progreso','Historial y tiempo de estudio de domingo a sábado.',stats,'06 · Registro')+'</div><article><div class="micro">Esta semana · dom–sáb</div><h2>'+format(seconds)+' acumulados</h2>'+week+'</article>';
}else if(section==='curso'){
body='<h1>Curso inicial <span class="han">廣東話</span></h1><p>Material original para empezar desde cero. El registro de unidades completadas se conserva en este navegador.</p>'+lessons.map(([id,title,grammar,words,q,opts,answer],i)=>'<article><div class="micro">Unidad '+(i+1)+'</div><h2>'+title+'</h2><p>'+grammar+'</p>'+rows(words)+'<h3>Practicá</h3><p>'+q+'</p><div class="yue-options">'+opts.map((o,n)=>'<button class="btn" type="button" data-yue-quiz="'+id+'" data-right="'+(n===answer)+'">'+h(o)+'</button> ').join('')+'</div><p class="quiz-answer" id="quiz-'+id+'"></p><label><input type="checkbox" data-yue-done="'+id+'" '+(get('done:'+id,false)?'checked':'')+'> Unidad completada</label></article>').join('')+'<a class="btn btn-primary" href="'+flash+'&mazo=curso-canton">Repasar vocabulario ↗</a>';
}else if(section==='fonetica'){
body='<h1>Fonética y tonos</h1><p>Jyutping representa sonidos con letras latinas y un número final. El cantonés de Hong Kong suele enseñarse con seis tonos; las sílabas cerradas en -p, -t o -k conservan los contrastes de altura.</p>'+rows([['詩','si1','Poesía · alto nivel'],['史','si2','Historia · ascendente'],['試','si3','Probar · nivel medio'],['時','si4','Tiempo · bajo descendente'],['市','si5','Mercado · bajo ascendente'],['事','si6','Asunto · nivel bajo']])+'<article><h2>Pronunciación cantada</h2><p>La melodía modifica la curva de los tonos. Practicá primero cada palabra hablada; después repetí siguiendo la música. La voz de síntesis depende de que tengas instalada una voz cantonesa.</p><a href="https://jyutping.org/en/">Referencia de Jyutping ↗</a></article>';
}else if(section==='lecturas'){
body='<h1>Lecturas y diálogos</h1><article><h2>En una tienda</h2>'+rows([['你好！','nei5 hou2','¡Hola!'],['唔該，我想買呢個。','m4 goi1, ngo5 soeng2 maai5 ni1 go3','Por favor, quiero comprar este.'],['好呀。','hou2 aa3','De acuerdo.'],['多謝！','do1 ze6','¡Gracias!']])+'</article><article><h2>La música que me gusta</h2>'+rows([['你鍾意聽咩歌？','nei5 zung1 ji3 teng1 me1 go1','¿Qué canciones te gusta escuchar?'],['我鍾意聽廣東歌。','ngo5 zung1 ji3 teng1 gwong2 dung1 go1','Me gusta escuchar canciones en cantonés.']])+'</article>';
}else if(section==='canciones'){
activeSong=new URLSearchParams(location.search).get('cancion')||'pillow';if(!songs.some(s=>s[0]===activeSong))activeSong='pillow';
const s=songs.find(s=>s[0]===activeSong);
const official={pillow:'YZPFbnk_RS0',tipsy:'HgL0LK7_FX4',indoubt:'Lmm6dfPiJDM',careful:'FlsxLlozYdw',overruled:'L67zi-8wBXo',exclusive:'QhRFmWTfIZg',height168:'qPkr-gqOUjs',golden:'hgGoXAwA6J4',sai:'ESmaELNy8GE',time:'levtdfsgdpE',date:'u14rrcxENDw',hundred:'UluzRA97Lg0'}[s[0]];
body='<div class="yue-song-heading"><div><div class="eyebrow">廣東歌 · Aprender con música</div><h1>MC 張天賦</h1></div><button class="btn yue-menu-toggle" type="button" id="yue-menu-toggle" aria-controls="yue-song-menu" aria-expanded="true">☰ Canciones</button></div><div class="yue-song-layout" id="yue-song-layout"><aside class="yue-song-menu" id="yue-song-menu" aria-label="Catálogo de canciones"><div class="yue-menu-head"><div><div class="micro">MC 張天賦</div><strong>Canciones · '+songs.length+'</strong></div><button type="button" class="btn btn-small" id="yue-menu-close" aria-label="Cerrar menú de canciones">×</button></div><nav class="yue-song-nav">'+songs.map(([id,title,jy,es])=>'<a class="yue-song-link '+(id===activeSong?'active':'')+'" '+(id===activeSong?'aria-current="page"':'')+' href="'+url('canciones')+'&cancion='+id+'"><span class="han">'+h(title)+'</span><span class="yue-song-sub">'+h(es)+'</span><span class="yue-song-state" data-song-state="'+id+'">'+h(get('status:'+id,'Pendiente'))+'</span></a>').join('')+'</nav></aside><div class="yue-song-main"><div class="yue-study-grid"><aside class="yue-player-panel" aria-label="Reproductor de la canción"><div class="yue-player-heading"><div class="micro">Reproductor · MC 張天賦</div><h2 class="han yue-selected-title">'+h(s[1])+'</h2><p class="yue-song-roman">'+h(s[2])+'</p><p class="yue-song-meaning">'+h(s[3])+'</p></div><div class="yue-player-video">'+((official||s[5])?'<iframe title="Videoclip de '+h(s[1])+'" loading="eager" src="https://www.youtube-nocookie.com/embed/'+(official||'uV28jyHhCvM?start='+s[5])+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>':'<p class="note">Escuchá esta canción en YouTube.</p>')+'</div><div class="yue-player-options"><label class="yue-song-progress"><span>Mi progreso</span><select class="songstatus" id="yue-status">'+['Pendiente','En estudio','Puedo cantarla','Aprendida'].map(x=>'<option '+(get('status:'+s[0],'Pendiente')===x?'selected':'')+'>'+x+'</option>').join('')+'</select></label><div class="yue-song-actions"><a href="https://www.youtube.com/watch?v='+(official||'uV28jyHhCvM'+(s[5]?'&t='+s[5]+'s':''))+'" target="_blank" rel="noopener">YouTube ↗</a><a href="'+flash+'&mazo=mc-tinfu">Flashcards ↗</a></div></div></aside><article class="yue-reader"><div class="yue-reader-head"><div class="micro">Letra · Edición bilingüe</div><div class="yue-reader-tools"><label><input type="checkbox" id="yue-show-roman" checked> Jyutping</label><label><input type="checkbox" id="yue-show-gloss" checked> Glosas</label><label><input type="checkbox" id="yue-show-spanish" checked> Español</label><button class="btn btn-small" type="button" id="yue-edition-toggle" aria-expanded="false" aria-controls="yue-edition-tools" title="Gestionar edición" aria-label="Gestionar edición">⚙</button></div></div><p id="yue-cloud-status" role="status" class="note yue-cloud-status"></p><div id="yue-edition-tools" hidden><div class="yue-import"><label for="yue-package">Cargar archivo de edición (.json)</label><input type="file" id="yue-package" accept=".json,application/json"><p id="yue-package-status" role="status"></p></div><details><summary>Editar datos de la edición</summary><label>Caracteres tradicionales<textarea id="yue-original"></textarea></label><label>Jyutping<textarea id="yue-roman"></textarea></label><label>Traducción al español<textarea id="yue-spanish"></textarea></label><label>Notas léxicas y gramaticales<textarea id="yue-notes"></textarea></label><button class="btn btn-primary" id="yue-save">Guardar edición</button><p id="yue-save-status" role="status"></p></details></div><div class="yue-reader-scroll" id="yue-reader-scroll" tabindex="0" aria-label="Letra bilingüe, desplazamiento independiente"><div id="yue-lines" class="yue-parallel"></div><div id="yue-reader-notes"></div></div><dialog id="yue-token-dialog"><form method="dialog"><button class="btn btn-small" aria-label="Cerrar consulta">Cerrar ×</button></form><div id="yue-token-content"></div><details class="yue-token-edit"><summary>Editar anotación</summary><label>Jyutping contextual<input type="text" id="yue-token-jy"></label><label>Significado contextual en español<input type="text" id="yue-token-es"></label><label>Nota (uso, gramática, registro)<textarea id="yue-token-note"></textarea></label><button type="button" class="btn btn-primary" id="yue-token-save">Guardar anotación</button><p role="status" id="yue-token-status"></p></details></dialog></article></div></div></div>';
}else{body='<h1>Cantonés</h1><p>Elegí un recorrido.</p>'}
return '<main class="yue">'+nav+(section==='inicio'?'':timer)+body+'</main>';
}
function bind({client=null,user=null}={}){
document.querySelectorAll('[data-yue-quiz]').forEach(b=>b.addEventListener('click',()=>{const e=document.getElementById('quiz-'+b.dataset.yueQuiz);e.textContent=b.dataset.right==='true'?'✓ Correcto.':'Probá otra vez.';}));
document.querySelectorAll('[data-yue-done]').forEach(b=>b.addEventListener('change',()=>put('done:'+b.dataset.yueDone,b.checked)));
const status=document.getElementById('yue-status');if(!status)return;
status.addEventListener('change',()=>{put('status:'+activeSong,status.value);const tag=document.querySelector('[data-song-state="'+activeSong+'"]');if(tag)tag.textContent=status.value;});
const layout=document.getElementById('yue-song-layout'),menu=document.getElementById('yue-song-menu'),toggle=document.getElementById('yue-menu-toggle'),close=document.getElementById('yue-menu-close');
if(layout&&menu&&toggle&&close){
 let expanded=get('songMenuOpen',null);if(typeof expanded!=='boolean')expanded=window.matchMedia('(min-width: 850px)').matches;
 function setMenu(open,persist=true){expanded=open;layout.classList.toggle('menu-collapsed',!open);menu.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'☰ Ocultar canciones':'☰ Mostrar canciones';if(persist)put('songMenuOpen',open);}
 toggle.addEventListener('click',()=>setMenu(!expanded));close.addEventListener('click',()=>{setMenu(false);toggle.focus();});setMenu(expanded,false);
}
const songId=activeSong;
const fields=['original','roman','spanish','notes'],draft=user?{}:get('song:'+songId,{});for(const f of fields)document.getElementById('yue-'+f).value=draft[f]||'';

const lex={"記":["gei3","recordar; registrar"],"憶":["jik1","recordar; rememorar"],"棉":["min4","algodón"],"記憶":["gei3 jik1","memoria; recuerdo"],"記憶棉":["gei3 jik1 min4","espuma viscoelástica"],"反":["faan2","contrario; revertir"],"對":["deoi3","frente a; correcto"],"反對":["faan2 deoi3","oponerse"],"無":["mou4","sin; no haber (escrito)"],"效":["haau6","efecto"],"無效":["mou4 haau6","sin efecto; inválido"],"世":["sai3","mundo; generación"],"一":["jat1","uno"],"世一":["sai3 jat1","número uno del mundo; abreviación coloquial"],"時":["si4","tiempo"],"候":["hau6","momento; esperar"],"時候":["si4 hau6","momento"],"不":["bat1","no (escrito)"],"早":["zou2","temprano"],"不早":["bat1 zou2","no es temprano"],"老":["lou5","viejo"],"派":["paai3","estilo; escuela"],"老派":["lou5 paai3","a la antigua"],"約":["joek3","concertar; cita"],"會":["wui6","reunirse; poder (según contexto)"],"約會":["joek3 wui6","cita; encuentro"],"之":["zi1","de; partícula escrita"],"必":["bit1","necesariamente"],"要":["jiu3","querer; necesitar"],"必要":["bit1 jiu3","necesario; necesidad"],"小":["siu2","pequeño"],"心":["sam1","corazón; mente"],"小心":["siu2 sam1","tener cuidado"],"地":["dei6","suelo; tierra"],"滑":["waat6","resbaladizo"],"百":["baak3","cien"],"個":["go3","clasificador general"],"未":["mei6","todavía no"],"先":["sin1","antes; primero"],"衰":["seoi1","declinar; deteriorarse"],"未老先衰":["mei6 lou5 sin1 seoi1","envejecer antes de tiempo"],"的":["dik1","partícula atributiva escrita"],"方":["fong1","método; dirección"],"法":["faat3","método; ley"],"方法":["fong1 faat3","método; manera"],"我":["ngo5","yo"],"你":["nei5","vos"],"佢":["keoi5","él; ella"],"他":["taa1","él (escrito)"],"她":["taa1","ella (escrito)"],"好":["hou2","bueno; bien"],"你好":["nei5 hou2","hola"],"唔":["m4","no (coloquial)"],"該":["goi1","deber"],"唔該":["m4 goi1","por favor; gracias por un servicio"],"多":["do1","mucho"],"謝":["ze6","agradecer"],"多謝":["do1 ze6","gracias"],"係":["hai6","ser"],"唔係":["m4 hai6","no ser"],"有":["jau5","tener; haber"],"冇":["mou5","no tener; no haber"],"沒":["mut6","no (escrito)"],"沒有":["mut6 jau5","no tener; no haber (escrito)"],"是":["si6","ser (escrito)"],"不是":["bat1 si6","no ser (escrito)"],"咩":["me1","qué (coloquial)"],"點":["dim2","punto; cómo"],"解":["gaai2","explicar; resolver"],"點解":["dim2 gaai2","por qué"],"而":["ji4","y; pero"],"家":["gaa1","casa; familia"],"而家":["ji4 gaa1","ahora (coloquial)"],"鍾":["zung1","concentrar; apreciar"],"意":["ji3","intención; sentido"],"鍾意":["zung1 ji3","gustar"],"聽":["teng1","escuchar"],"歌":["go1","canción"],"愛":["oi3","amar; amor"],"想":["soeng2","pensar; querer"],"見":["gin3","ver"],"再":["zoi3","de nuevo"],"再見":["zoi3 gin3","adiós"],"人":["jan4","persona"],"日":["jat6","día; sol"],"月":["jyut6","mes; luna"],"夜":["je6","noche"],"夢":["mung6","sueño"],"痛":["tung3","dolor"],"開":["hoi1","abrir"],"離":["lei4","separarse"],"離開":["lei4 hoi1","irse; dejar"],"回":["wui4","volver"],"來":["loi4","venir (escrito)"],"回來":["wui4 loi4","regresar"],"了":["liu5","partícula aspectual escrita"],"過":["gwo3","pasar; partícula experiencial"],"去":["heoi3","ir"],"在":["zoi6","estar en (escrito)"],"喺":["hai2","estar en (coloquial)"],"這":["ze5","este (escrito)"],"那":["naa5","ese; aquel (escrito)"],"這個":["ze5 go3","este (escrito)"],"呢":["ni1","este (según contexto)"],"呢個":["ni1 go3","este (coloquial)"],"就":["zau6","entonces; ya"],"都":["dou1","también; todos"],"只":["zi2","solo (según contexto)"],"但":["daan6","pero"],"因":["jan1","causa; por"],"為":["wai4 / wai6","ser; hacer / por; para"],"因為":["jan1 wai6","porque"],"可":["ho2","poder; posible"],"以":["ji5","mediante; con"],"可以":["ho2 ji5","poder"],"如":["jyu4","como; si"],"果":["gwo2","fruto; resultado"],"如果":["jyu4 gwo2","si"],"忘":["mong4","olvidar"],"記得":["gei3 dak1","recordar"],"得":["dak1","obtener; poder"],"忘記":["mong4 gei3","olvidar"],"生":["saang1 / sang1","nacer; vida (lectura según palabra)"],"命":["ming6","vida; destino"],"生命":["sang1 ming6","vida"],"感":["gam2","sentir"],"覺":["gok3 / gaau3","sentir / sueño"],"感覺":["gam2 gok3","sensación; sentir"],"很":["han2","muy (escrito)"],"最":["zeoi3","lo más"],"真":["zan1","verdadero"],"真的":["zan1 dik1","de verdad (escrito)"],"誰":["seoi4","quién (escrito)"],"邊":["bin1","lado; cuál"],"誰人":["seoi4 jan4","quién (literario)"],"甚":["sam6","qué; muy (escrito)"],"麼":["mo1","elemento interrogativo escrito"],"甚麼":["sam6 mo1","qué (escrito)"],"為甚麼":["wai6 sam6 mo1","por qué (escrito)"],"廣":["gwong2","amplio"],"東":["dung1","este"],"廣東":["gwong2 dung1","Guangdong"],"廣東歌":["gwong2 dung1 go1","canción cantonesa"]};
let tokenAnnotations=user?{}:get('tokens:'+songId,{});let importedWords=user?[]:get('words:'+songId,[]);let cloudEdition=null;let cloudReady=!user;
const dialog=document.getElementById('yue-token-dialog');
let selected=null;
const $=id=>document.getElementById(id);
const cloudStatus=$('yue-cloud-status');
const current=()=>cloudStatus.isConnected;
let queue=Promise.resolve();
function saveEdition(){
 const content=Object.fromEntries(fields.map(f=>[f,$('yue-'+f).value]));
 if(!user)return Promise.resolve(put('song:'+songId,content)&&put('tokens:'+songId,tokenAnnotations)&&put('words:'+songId,importedWords));
 if(!client||!cloudReady)return Promise.resolve(false);
 const originals=content.original.split('\n');
 if(importedWords.length!==originals.length||!importedWords.every((row,i)=>row.map(w=>w[0]).join('')===originals[i]))return Promise.resolve(false);
 const payload={...(cloudEdition||{}),schema:'lv-canton-song-v1',song:songId,...content,tokens:tokenAnnotations,words:importedWords};
 const snapshot=JSON.parse(JSON.stringify(payload));
 queue=queue.catch(()=>{}).then(async()=>{
  const {error}=await client.from('lingua_song_editions').upsert({user_id:user.id,song_id:songId,edition:snapshot,updated_at:new Date().toISOString()},{onConflict:'user_id,song_id'});
  if(error)return false;cloudEdition=snapshot;return true;
 });
 return queue;
}
function applyEdition(p){cloudEdition=p;tokenAnnotations=p.tokens||{};importedWords=p.words||[];for(const f of fields)$('yue-'+f).value=p[f]||'';lines();}
async function loadCloud(){
 if(!user||!client){cloudStatus.textContent='Iniciá sesión para ver tu edición privada.';return;}
 cloudStatus.textContent='Cargando tu edición privada…';
 try{
  const {data,error}=await client.from('lingua_song_editions').select('edition').eq('user_id',user.id).eq('song_id',songId).maybeSingle();
  if(!current())return;
  if(error)throw error;
  cloudReady=true;
  if(data?.edition){applyEdition(data.edition);cloudStatus.textContent='';cloudStatus.hidden=true;}
  else{cloudStatus.textContent='Esta canción todavía no tiene una edición anotada.';}
 }catch(err){if(current())cloudStatus.textContent='No se pudo cargar la edición privada. Recargá la página para volver a intentar.';}
}
function tokenData(token,line,offset,contextJy){
  const key=line+':'+offset+':'+token;
  const base=lex[token]||['',''];
  const custom=Object.prototype.hasOwnProperty.call(tokenAnnotations,key)?tokenAnnotations[key]:{};
  return {key,jy:custom.jy??(contextJy||base[0]),es:custom.es??base[1],note:custom.note??'',context:!!(custom.jy||contextJy),known:!!(custom.es||base[1])};
}
function inspect(token,line,offset,contextJy,wordContext=null){
 const d=tokenData(token,line,offset,contextJy);selected=d.key;
 const target=$('yue-token-content');target.replaceChildren();
 const heading=document.createElement('h2');heading.className='han';heading.textContent=token;target.append(heading);
 const pronunciation=document.createElement('div');pronunciation.className='yue-popup-jy';pronunciation.textContent=d.jy||'Jyutping por verificar';target.append(pronunciation);
 const p=document.createElement('p');p.className='yue-popup-meaning';p.textContent=d.es||'Sin glosa local todavía';target.append(p);
 if(d.note){const detail=document.createElement('p');detail.className='note';detail.textContent=d.note;target.append(detail);}
 if(wordContext&&wordContext.word!==token){
  const w=tokenData(wordContext.word,line,'w'+wordContext.offset,wordContext.jy);
  const section=document.createElement('section');section.className='yue-popup-word';
  const label=document.createElement('div');label.className='micro';label.textContent='Palabra en este verso';section.append(label);
  const btn=document.createElement('button');btn.type='button';btn.className='yue-popup-word-link';btn.textContent=wordContext.word+' · '+(w.jy||wordContext.jy);btn.addEventListener('click',()=>inspect(wordContext.word,line,'w'+wordContext.offset,wordContext.jy));section.append(btn);
  const meaning=document.createElement('p');meaning.textContent=wordContext.es||w.es||'Consultar significado';section.append(meaning);
  if(w.note){const n=document.createElement('p');n.className='note';n.textContent=w.note;section.append(n);}target.append(section);
 }
 const lookup=document.createElement('a');lookup.href='https://www.cantonese.sheik.co.uk/dictionary/search/?searchtype=1&text='+encodeURIComponent(token);lookup.target='_blank';lookup.rel='noopener noreferrer';lookup.textContent='Consultar en CantoDict ↗';target.append(lookup);
 $('yue-token-jy').value=d.jy;$('yue-token-es').value=d.es;$('yue-token-note').value=d.note;$('yue-token-status').textContent='';
 dialog.querySelector('.yue-token-edit').open=false;
 if(!dialog.open)dialog.showModal();
}
$('yue-token-save').addEventListener('click',async()=>{
 if(selected===null)return;
 tokenAnnotations[selected]={jy:$('yue-token-jy').value.trim(),es:$('yue-token-es').value.trim(),note:$('yue-token-note').value.trim()};
 const saved=await saveEdition();if(!current())return;$('yue-token-status').textContent=saved?'Anotación guardada.':'No se pudo guardar.';lines();
});
const han=c=>/\p{Script=Han}/u.test(c);
function makeToken(token,line,offset,jy,wordContext=null){
 const d=tokenData(token,line,offset,jy);
 const b=document.createElement('button');b.type='button';b.className='yue-reading-char';b.setAttribute('aria-label',token+' · '+(d.jy||'consultar')+' · '+(d.es||'sin glosa'));
 const ch=document.createElement('span');ch.className='han';ch.textContent=token;b.append(ch);
 if($('yue-show-roman').checked){const p=document.createElement('span');p.className='yue-jy';p.textContent=d.jy||'—';b.append(p);}
 if($('yue-show-gloss').checked){const p=document.createElement('span');p.className='yue-gloss';p.textContent=d.es||'Consultar';b.append(p);}
 b.addEventListener('click',()=>inspect(token,line,offset,jy,wordContext));
 return b;
}
function lines(){
 const vals=['original','roman','spanish'].map(f=>$('yue-'+f).value.split('\n'));
 const dest=$('yue-lines');dest.replaceChildren();$('yue-reader-notes').replaceChildren();
 const empty=!vals[0].some(x=>x.trim());const showSpanish=$('yue-show-spanish').checked;
 dest.classList.toggle('original-only',!showSpanish);
 if(empty){
 const guide=songGuides[activeSong];
 const p=document.createElement('p');p.className='note';p.textContent='Letra completa pendiente de incorporar.';dest.append(p);
 if(guide){const box=document.createElement('section');box.className='yue-listening-guide';const heading=document.createElement('h3');heading.textContent='Preparación de escucha';box.append(heading);
 const intro=document.createElement('p');intro.textContent=guide.intro;box.append(intro);
 const table=document.createElement('table');const body=document.createElement('tbody');for(const [word,jy,es] of guide.words){const tr=document.createElement('tr');for(const v of [word,jy,es]){const td=document.createElement('td');td.textContent=v;tr.append(td);}body.append(tr);}table.append(body);box.append(table);
 const example=document.createElement('p');example.className='micro';example.textContent='Ejemplo original de práctica (no es un verso)';box.append(example);
 for(const v of guide.example){const p=document.createElement('div');p.textContent=v;box.append(p);}
 dest.append(box);}
 return;}
 const head=document.createElement('div');head.className='yue-parallel-head';const leftHead=document.createElement('span');leftHead.textContent='Original · 粵語';head.append(leftHead);
 if(showSpanish){const rightHead=document.createElement('span');rightHead.textContent='Español';head.append(rightHead);}dest.append(head);
 const n=Math.max(...vals.map(a=>a.length));
 for(let i=0;i<n;i++){
  if(!vals.some(a=>a[i]?.trim()))continue;
  const speaker=cloudEdition?.speakers?.[i];if(speaker&&speaker!==cloudEdition?.speakers?.[i-1]){const label=document.createElement('div');label.className='yue-performer';label.textContent=speaker;dest.append(label);}
  const block=document.createElement('div');block.className='yue-parallel-row';
  const raw=vals[0][i]||'',chars=Array.from(raw),syllables=(vals[1][i]||'').match(/[a-z]+[1-6]/gi)||[],aligned=syllables.length===chars.filter(han).length;
  const source=document.createElement('div');source.className='yue-original-cell';source.lang='yue-Hant';
  const row=document.createElement('div');row.className='yue-reading-line';
  let groups=Array.isArray(importedWords[i])&&importedWords[i].map(w=>w[0]).join('')===raw?importedWords[i]:null;
  if(!groups){
   groups=[];for(let k=0;k<chars.length;){let word='';for(let len=Math.min(7,chars.length-k);len>=2;len--){const candidate=chars.slice(k,k+len).join('');if(lex[candidate]){word=candidate;break;}}if(!word)word=chars[k];groups.push([word,...(lex[word]||['',''])]);k+=Array.from(word).length;}
  }
  let offset=0,j=0;
  if(!chars.some(han)){const p=document.createElement('span');p.className='yue-reading-latin';p.textContent=raw;row.append(p);}
  else for(const [word,jy,es] of groups){
   const group=document.createElement('span');group.className='yue-reading-word';
   const wordContext={word,jy,es,offset};
   for(const c of Array.from(word)){
    if(han(c)){group.append(makeToken(c,String(i),offset,aligned?syllables[j]:'',wordContext));j++;}
    else{const p=document.createElement('span');p.className='yue-reading-punct';p.textContent=c;group.append(p);}
    offset++;
   }
   row.append(group);
  }
  source.append(row);
  if($('yue-show-roman').checked&&!aligned&&vals[1][i]){const p=document.createElement('p');p.className='note';p.textContent=vals[1][i];source.append(p);}
  block.append(source);
  if(showSpanish){const translation=document.createElement('div');translation.className='yue-spanish-cell';translation.lang='es';translation.textContent=vals[2][i]||'Traducción pendiente';block.append(translation);}
  dest.append(block);
 }
 const sourceNotes=$('yue-notes').value.trim();
 if(sourceNotes){const detail=document.createElement('details');detail.className='yue-edition-notes';const summary=document.createElement('summary');summary.textContent='Notas de la edición';detail.append(summary);const p=document.createElement('p');p.textContent=sourceNotes;detail.append(p);$('yue-reader-notes').append(detail);}
}
$('yue-package').addEventListener('change',async e=>{
 const file=e.target.files?.[0];if(!file)return;
 const status=$('yue-package-status');
 try{
  if(file.size>5000000)throw Error('El archivo es demasiado grande.');
  const p=JSON.parse(await file.text());
  if(p.schema!=='lv-canton-song-v1'||p.song!==activeSong||!fields.every(f=>typeof p[f]==='string')||!p.tokens||typeof p.tokens!=='object'||Array.isArray(p.tokens)||!Array.isArray(p.words))throw Error('El archivo no corresponde a esta canción o no tiene el formato esperado.');
  if(Object.values(p.tokens).some(t=>!t||!['jy','es','note'].every(k=>typeof t[k]==='string')))throw Error('Anotaciones inválidas.');
  if(!p.words.every(row=>Array.isArray(row)&&row.every(w=>Array.isArray(w)&&w.length===3&&w.every(v=>typeof v==='string'))))throw Error('Segmentación inválida.');
  const originals=p.original.split('\n');
  if(p.words.length!==originals.length||!p.words.every((row,i)=>row.map(w=>w[0]).join('')===originals[i]))throw Error('La segmentación no coincide con la letra.');
  if(user&&!cloudReady)throw Error('La cuenta todavía no terminó de cargar.');
  if(!current())return;
  applyEdition(p);if(!await saveEdition())throw Error('No se pudo guardar toda la edición.');
  status.textContent='Edición importada y guardada '+(user?'en tu cuenta. ':'en este navegador. ')+p.words.length+' versos anotados.';
 }catch(err){status.textContent='No se pudo importar: '+err.message;}
 e.target.value='';
});
for(const f of ['roman','gloss','spanish']){$('yue-show-'+f).checked=get('reader:'+f,true);$('yue-show-'+f).addEventListener('change',()=>{put('reader:'+f,$('yue-show-'+f).checked);lines();});}
for(const f of fields)$('yue-'+f).addEventListener('input',lines);
$('yue-edition-toggle').addEventListener('click',()=>{const tools=$('yue-edition-tools');tools.hidden=!tools.hidden;$('yue-edition-toggle').setAttribute('aria-expanded',String(!tools.hidden));});
document.getElementById('yue-save').addEventListener('click',async()=>{const saved=await saveEdition();if(!current())return;$('yue-save-status').textContent=saved?(user?'Guardado en tu cuenta.':'Guardado localmente.'):'No se pudo guardar; comprobá la segmentación y conservá una copia.';lines();});lines();loadCloud();
}
window.LV_CANTON={render,bind};
})();