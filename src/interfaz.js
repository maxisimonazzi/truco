(function(root){
'use strict';
const $=q=>document.querySelector(q), G=Gente, C=TrucoCore, A=CardArt, K=Club;
const read=(key,d)=>{try{return JSON.parse(localStorage.getItem(key))??d}catch{return d}};
function write(k,value){
  try{if(value==null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(value));return true}
  catch{toast('No se pudo guardar en este navegador.');return false}
}
const esc=str=>String(str??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pref=Object.assign({mazo:'clasicas',dorso:'filete',felt:'yerba',silencio:false,voces:true,volVoces:.92,miVoz:'vos',
  efectos:true,volEfectos:.6,ambiente:'auto',volAmbiente:.18,musica:'ninguna',volMusica:.12,rapido:false,
  charla:'mesa',senas:'guiado',movimiento:true,ayuda:false},read('truco.ajustes.v1',{}));
// «ninguna» era el valor automático de las partidas anteriores a la voz del jugador.
if(pref.miVoz==='ninguna')pref.miVoz='vos';
const book=Object.assign(K.empty(),read('bodegon.club',{}));
const saveBook=()=>write('bodegon.club',book);
const profile=()=>Object.assign({model0:C.newModel(),self1:{bluffs:0,wins:0},partidas:0,ganadas:0},read('truco.perfil.v1',{}));
const session=()=>read('bodegon.pausa',null);
const decks=root.TRUCO_MAZOS?.mazos||[];
function checkDeck(){
  if(!decks.some(d=>d.id===pref.mazo))pref.mazo='clasicas';
}
checkDeck();
const backs=[{id:'moderno-rojo',nombre:'Moderno rojo',style:'red'},{id:'moderno-azul',nombre:'Moderno azul',style:'blue'},...(root.TRUCO_DORSOS||[]),
  {id:'cerro',nombre:'Cerro de colores',style:'cerro',stage:3},
  {id:'litoral',nombre:'Litoral',style:'litoral',stage:5}];
function face(id,deck=pref.mazo){
  const d=decks.find(x=>x.id===deck),c=C.CARD[id];
  if(!c)return '';
  return d?.dir?`<img alt="" draggable="false" data-fb="${id}" src="${root.recurso(d.dir+id+d.ext+'?v=6')}">`:A.face(c.n,c.p);
}
function back(id=pref.dorso){
  const b=backs.find(x=>x.id===id);
  return b?.f?`<img alt="" draggable="false" data-fb="back" src="${root.recurso(b.f)}">`:A.back(b?.style||'red');
}
document.addEventListener('error',ev=>{
  const el=ev.target,id=el.dataset?.fb;
  if(id)el.outerHTML=id==='back'?A.back('red'):face(id,'moderno');
},true);
const card=(id,extra='')=>`<span class="card ${extra}" role="img" aria-label="${C.cardName(id)}">${face(id)}</span>`;
const paths={
  play:'M8 5v14l12-7z', go:'M4 12h16m-7-7 7 7-7 7',close:'M6 6l12 12M6 18 18 6',back:'M19 12H4m7 7-7-7 7-7',
  trophy:'M6 3h12v5q0 7-6 7T6 8zM6 5H2q0 7 6 7m10-7h4q0 7-6 7m-4 3v6m-5 0h10',
  users:'M14 21v-2a6 5 0 0 0-12 0v2M12 7a4 4 0 1 0-8 0 4 4 0 1 0 8 0m4-3q6 3 0 7m1 4q5 1 5 6',
  school:'M2 9l10-5 10 5-10 5zM6 11v6q6 4 12 0v-6m4-2v7',
  rules:'M12 6q-5-3-10-1v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  stats:'M4 20v-6h3v6zm7 0V4h3v16zm7 0V9h3v11z',
  cards:'M10 4l10 2-3 15-10-2zM6 4l-3 1 1 10M12 12h3m-1-2-1 4',
  volume:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14',
  mute:'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6',
  menu:'M3 6h18M3 12h18M3 18h18',history:'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l4 2',
  lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3',
  tune:'M3 6h4m4 0h10M3 18h10m4 0h4M3 12h10m4 0h4M7 4h4v4H7zm6 6h4v4h-4zm0 6h4v4h-4z',
  mic:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 10a7 7 0 0 0 14 0M12 17v5m-4 0h8',
  chat:'M4 4h16v13H9l-5 4zM8 9h8m-8 4h5',check:'M4 12l5 5L20 6'
};
const icon=(n,size=21)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${n==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n]}"/></svg>`;
const sun=`<svg viewBox="0 0 80 80" width="54" height="54" fill="currentColor" aria-hidden="true">${Array.from({length:24},(_,i)=>`<path transform="rotate(${i*15} 40 40)" d="M37 24L40 ${i%2?9:1}L43 24Z"/>`).join('')}<circle cx="40" cy="40" r="14"/><path fill="none" stroke="#764127" stroke-width="1.6" d="M30 37q3-3 6 0m8 0q3-3 6 0m-15 8q5 4 10 0M40 36l-2 6h4"/></svg>`;
const button=(action,label,cls='',attrs='')=>`<button type="button" class="btn ${cls}" data-do="${action}" ${attrs}>${label}</button>`;
const ib=(name,title,act=name)=>button(act,icon(name),'icon',`title="${title}" aria-label="${title}"`);
const list=(opts,chosen)=>opts.map(([id,text])=>`<option value="${esc(id)}" ${String(chosen)===String(id)?'selected':''}>${esc(text)}</option>`).join('');
const select=(k,label,opts,val)=>`<label class="field">${label}<select name="${k}">${list(opts,val)}</select></label>`;
const range=(k,label)=>`<label class="field">${label}<input type="range" min="0" max="1" step=".05" name="${k}" value="${pref[k]}"></label>`;
const toggle=(k,label,val=pref[k])=>`<label class="toggle"><input type="checkbox" name="${k}" ${val?'checked':''}> ${label}</label>`;
const row=(...items)=>`<div class="row">${items.join('')}</div>`;
let notice;
function toast(text){
  const el=$('#aviso');el.textContent=text;el.hidden=false;clearTimeout(notice);
  ($('#modal').open?$('#modal'):document.body).appendChild(el);
  notice=setTimeout(()=>el.hidden=true,3300);
}
function titleBar(){
  return `<div class="brand">${sun}<span>Truco <i>Argentino</i></span></div>`;
}
function home(){
  const saved=session();
  const menu=[['options','tune','Partida personalizada'],['career','trophy','Camino al campeonato']];
  if(root.Red?.here)menu.push(['friends','users','Jugar con amigos']);
  menu.push(['school','school','Escuela de truco']);
  $('#app').innerHTML=`<div class="home">
    <div class="quick">${ib(pref.silencio?'mute':'volume',pref.silencio?'Activar sonido':'Silenciar','mute')}${button('settings',icon('tune',19)+'Opciones','optionsBtn')}</div>
    <div class="start">
    <div class="crest"><span></span>${sun}<span></span></div>
    <h1>Truco</h1><div class="country">Argentino</div>
    <nav aria-label="Menú principal">
      ${button(saved?'resume':'quick',icon('play',19)+(saved?'Continuar partida':'Jugar ahora')+icon('go'),'primary launch', 'id="btnGo"')}
      ${saved?`<div class="saveNote">${esc(saved.match?.scores?.join(' a '))} · Mano ${+saved.match?.handNo} · A ${+saved.match?.target}</div>`:''}
      ${saved?button('quick',icon('cards')+'Nueva partida'+icon('go',16),'navlink'):''}
      ${menu.map(([a,i,t])=>button(a,icon(i)+t+icon('go',16),'navlink')).join('')}
    </nav>
    <footer>${button('collection',icon('cards',18)+'Colección','plain')}${button('stats',icon('stats',18)+'Estadísticas','plain')}${button('rules',icon('rules',18)+'Reglas','plain')}</footer>
    </div></div>`;
}
function settings(){
  const sound=TRUCO_SONIDOS;
  return `<div id="ajustes" class="stack">${deckPicker()}
  <div class="row voiceTitle"><h3>Voces de la mesa</h3>${button('audition',icon('volume',18)+'Probar voces')}</div>
  <div class="fields voiceFields">
  <div class="myVoice">
    ${select('miVoz','Tu voz',[...G.playerVoices.map(p=>[p.id,p.nick]),['varon','Beto'],['mujer','Marta'],['sin','Sin voz']],pref.miVoz)}
    ${button('sample:propia',icon('volume',19),'icon','id="probarVoz" title="Escuchar tu voz" aria-label="Escuchar tu voz"'+(G.playerVoice(pref.miVoz)?'':' disabled'))}
  </div>
  ${select('charla','Diálogo',[['ninguna','Solo texto'],['cantos','Solo cantos'],['mesa','Conversación'],['charla','Bien charlatanes']],pref.charla)}</div>
  ${row(toggle('silencio','Silenciar todo'),toggle('voces','Voces'),toggle('efectos','Efectos'))}
  <div class="fields">${range('volVoces','Voces')}${range('volEfectos','Cartas y fósforos')}</div>
  <h3>Ambiente</h3><div class="fields">
  ${select('ambiente','Entorno',[['auto','Según la mesa'],['ninguno','Sin ambiente'],...sound.ambiente.map(a=>[a.id,a.nombre])],pref.ambiente)}
  ${range('volAmbiente','Volumen del entorno')}
  ${select('musica','Música',[['ninguna','Sin música'],...sound.musica.map(a=>[a.id,a.nombre])],pref.musica)}
  ${range('volMusica','Volumen de música')}</div>
  <h3>Ritmo de juego</h3>${row(toggle('rapido','Partida rápida'),toggle('movimiento','Animaciones'),toggle('ayuda','Mostrar mis tantos'))}
  ${scoreControl()}
  ${select('senas','Señas entre compañeros',[['guiado','Principiante · explicación'],['normal','Normal · ayuda al tocar'],['experto','Experto · solo gestos']],pref.senas)}</div>`;
}
function sampleCards(){
  return `${card('1e')}${card('10c')}${card('11b')}${card('12o')}<span class="card" role="img" aria-label="Dorso">${back()}</span>`;
}
function deckSelect(){
  return select('mazo','Mazo',decks.map(d=>[d.id,d.nombre]),pref.mazo);
}
function album(){
  return C.DECK.map((c,i)=>`<button type="button" class="mini" data-do="ampliar:${i}" aria-label="Ampliar ${C.cardName(c)}">${card(c.id)}</button>`).join('');
}
function showCard(index){
  const detail=$('#ampliacion');
  const i=(index+C.DECK.length)%C.DECK.length,c=C.DECK[i];
  detail.dataset.index=i;
  $('#cartaGrande').innerHTML=card(c.id);
  $('#nombreCarta').textContent=c.n+' de '+c.p+'s';
  $('#motivoCarta').textContent=decks.find(d=>d.id===pref.mazo)?.motivos?.[c.id]||'';
  if(!detail.open)detail.showModal();
}
function updateCollection(){
  $('#muestraMazo').innerHTML=sampleCards();
  for(const sel of document.querySelectorAll('#ajustes [name="mazo"]'))sel.value=pref.mazo;
  // Conservar el botón de origen y el scroll al cambiar de mazo desde la ampliación.
  if($('#album').open)document.querySelectorAll('#naipes .mini').forEach((button,i)=>{
    button.innerHTML=card(C.DECK[i].id);
  });
  if($('#ampliacion').open)showCard(+$('#ampliacion').dataset.index);
}
function deckPicker(){
  const available=['yerba','noche',...(book.stage>=2?['vino']:[]),...(book.stage>=4?['tierra']:[]),...(book.stage>=8?['oro']:[])];
  return `<div class="fields tableOptions">
    ${deckSelect()}${button('album',icon('cards',18)+'Ver las 40 cartas')}
    ${select('dorso','Dorso',backs.filter(b=>!b.stage||b.stage<=book.stage).map(d=>[d.id,d.nombre]),pref.dorso)}
    ${select('felt','Paño',available.map(id=>[id,K.themes[id]]),pref.felt)}
    <div class="rail tablePreview ${esc(pref.felt)}" role="group" aria-label="Vista previa de la mesa">
      <div class="samples felt" id="muestraMazo">${sampleCards()}</div>
    </div>
  </div>
  <dialog class="wide" id="album" aria-labelledby="tituloAlbum">
    <header><h2 id="tituloAlbum">Baraja completa</h2>${ib('close','Cerrar la baraja','cerrarAlbum')}</header>
    <div class="content">
      <div class="elegirMazo">${deckSelect()}<span class="note">Tocá una carta para ampliarla.</span></div>
      <div id="naipes"></div>
    </div>
  </dialog>
  <dialog id="ampliacion" aria-labelledby="nombreCarta motivoCarta">
    <header><div aria-live="polite"><h2 id="nombreCarta"></h2><span id="motivoCarta"></span></div>${ib('close','Volver a la baraja','cerrarCarta')}</header>
    <div class="content">
      <div class="verCarta">${ib('back','Carta anterior','anteriorCarta')}<div id="cartaGrande"></div>${ib('go','Carta siguiente','siguienteCarta')}</div>
      ${deckSelect()}
    </div>
  </dialog>`;
}
function scoreControl(){
  return select('contador','Tanteador',[['ambos','Puntos y fósforos'],['simple','Solo números']],pref.contador||'ambos');
}
function collection(){
  return `<div id="ajustes" class="stack">${deckPicker()}
  <p class="note">El campeonato desbloquea paños en las mesas 2, 4 y 8 y dorsos en la 3 y la 5.</p>
  ${scoreControl()}
  <h3>Trofeos</h3><div class="awards">${K.awards(book).map(([name,goal,ok])=>`<div class="award ${ok?'earned':''}">${icon(ok?'trophy':'lock')}<span><strong>${name}</strong><small>${goal}</small></span></div>`).join('')}</div></div>`;
}
function savePrefs(){
  checkDeck();
  write('truco.ajustes.v1',pref);document.body.classList.toggle('quiet',!pref.movimiento);Sonido.configure(pref);
}
function updatePref(el){
  if(!el.name)return;
  pref[el.name]=el.type==='checkbox'?el.checked:el.type==='range'?Number(el.value):el.value;
  savePrefs();
  if(el.name==='miVoz'){
    Sonido.stopPreview();
    $('#probarVoz').disabled=!G.playerVoice(pref.miVoz);
  }
  if(el.name==='felt')$('.tablePreview').className='rail tablePreview '+pref.felt;
  if(el.name==='dorso')$('#muestraMazo .card:last-child').innerHTML=back();
  if(el.name==='mazo')updateCollection();
}
function options(o,net=false) {
  return `<form id="options">
    <div class="fields">
    ${select('players','Jugadores',[[2,'2 · Mano a mano'],[4,'4 · Dos contra dos'],[6,'6 · Tres contra tres']],o.players)}
    ${select('target','Tantos',[[15,'A 15'],[30,'A 30']],o.target)}
    ${net?'':select('skill','Dificultad',K.levels.map(k=>[k,K.skillNames[k]]),o.skill)}
    ${net?'':select('rival','Rival principal',[['azar','Al azar'],...G.all.slice(0,8).map(p=>[p.id,p.name])],o.rival)}
    </div>${row(toggle('flor','Con flor',o.flor),`<span id="picaOption">${toggle('picaPica','Pica pica',o.picaPica)}</span>`)}
    <div id="rivalInfo"></div>
    ${net?'':button('start','¡A jugar! '+icon('go'),'primary','id="startMatch"')}
  </form>`;
}
function syncOptions(){
  const f=$('#options');if(!f)return;
  $('#picaOption').hidden=+f.elements.players.value!==6;
  if(!f.elements.rival)return;
  const p=G.players[f.elements.rival.value];
  $('#rivalInfo').innerHTML=`<div class="rival">${p?G.avatar(p.id):icon('users',32)}<div><strong>${p?p.name+' · '+p.nick:'Sorteo en cada partida'}</strong><p>${p?p.bio:'Conocé a los habituales del bodegón.'}</p></div>${p?ib('volume','Escuchar a '+p.name,'sample:'+p.id):''}</div>
  <p class="note">${({facil:'A veces se equivoca y miente poco.',normal:'Calcula posibles manos y se anima a mentir.',dificil:'Ajusta su estrategia a tus decisiones. Recuerda tu estilo en el mano a mano local.'})[f.elements.skill.value]}</p>`;
}
function form(){
  const f=$('#options').elements;
  return {players:+f.players.value,target:+f.target.value,flor:f.flor.checked,picaPica:f.picaPica.checked,
    skill:f.skill?.value||'normal',rival:f.rival?.value||'azar'};
}
function stats(){
  const p=profile(),m=p.model0;
  const info=(label,n,d)=>`<li>${label}<b>${d? n+' de '+d+' · '+Math.round(n/d*100)+' %':'Sin datos'}</b></li>`;
  return `<div class="nums"><div><b>${book.games}</b>Partidas</div><div><b>${book.wins}</b>Victorias</div><div><b>${book.best}</b>Mejor racha</div></div>
    <h3>Partidas locales</h3><ul class="summary">${K.levels.map(k=>info(K.skillNames[k],book.bySkill[k]?.wins,book.bySkill[k]?.games)).join('')}
    ${Object.entries(book.byRival).map(([id,r])=>info('Contra '+G.players[id].name,r.wins,r.games)).join('')}</ul>
    <p>Sumaste ${book.tru} tantos de truco, ${book.env} de envido y ${book.flor} de flor.</p>
    ${read('bodegon.ultima',null)?button('review:0',icon('history')+'Revisar última partida','primary'):''}
    <h3>Lo que aprendió la compu</h3><p class="note">Historial mano a mano de este navegador. Incluye las manos del perfil anterior. Solo usa cartas declaradas o descubiertas.</p>
    <ul class="summary">${info('Trucos rechazados',m.truFold,m.truFaced)}${info('Envidos rechazados',m.envFold,m.envFaced)}${info('Envidos con 24 o menos',m.envBluff,m.envCalls)}</ul>
    ${button('forget','Restablecer aprendizaje')}`;
}
root.UI={$,read,write,esc,pref,book,saveBook,profile,session,face,back,card,icon,sun,button,ib,select,toggle,row,toast,titleBar,home,settings,collection,album,showCard,savePrefs,updatePref,options,form,syncOptions,stats};
})(globalThis);
