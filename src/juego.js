(function(root){
'use strict';
const C=TrucoCore,M=Mesa,K=Club,G=Gente,B=Tablero,S=Sonido,R=Red;
const {$,pref,book,esc,button,ib,icon,card,row,toast,read,write}=UI;
const modal=$('#modal'),defaults={players:2,target:30,rival:'ramon',skill:'normal',flor:false,picaPica:true};
let match,st={},v=null,rev=[],run=0,recorded=false,room,custom=read('bodegon.config',read('truco.opciones.v1',defaults)),pending;
let panelName='',backTo='',lesson=0;
const paused=()=>!!match&&(modal.open||document.hidden);
function pause(){S.pause(paused());document.body.classList.toggle('paused',paused())}
function clearToast(){const el=$('#aviso');el.hidden=true;document.body.append(el)}
function close(){
  Repeticion.stop();S.stopPreview();clearToast();modal.close();panelName='';backTo='';pause();modal.innerHTML='';
  if(v)draw();
}
function panel(id,title,body,back='',wide=false){
  Repeticion.stop();clearToast();S.stopPreview();panelName=id;backTo=back;
  modal.className=wide?'wide':'';
  modal.setAttribute('aria-label',title);
  modal.innerHTML=`<header>${back?ib('back','Volver'):''}<h2>${esc(title)}</h2>${ib('close','Cerrar')}</header><div class="content">${body}</div>`;
  if(!modal.open)modal.showModal();pause();
  modal.scrollTop=0;modal.querySelector('button')?.focus({preventScroll:true});
}
function disconnect(){
  run++;match=null;v=null;rev=[];st={};room=null;S.cancel();S.configure(pref,false);
  close();
}
function home(){disconnect();UI.home()}
function draw(){
  if(v)B.render(st.busy?{...v,actions:[]}:v,st);
}
function view(){
  v=M.view(match,st.watch?-1:0,st.watch);
  draw();
}
function save(){
  if(st.watch)return;
  const h=C.currentHand(match);
  if(h.over&&!recorded){
    recorded=true;rev.push(M.review(match));
    if(match.over){
      const last={winner:match.winner,cast:st.cast,opts:st.opts,reviews:rev};
      const earned=K.awards(book).filter(a=>a[2]).length;
      const before=book.stage;
      K.completed(book,last);
      if(book.stage!==before)st.prize=K.prizes[book.stage];
      UI.saveBook();write('bodegon.ultima',last);
      if(match.n===2){
        const p=UI.profile();
        Object.assign(p,{model0:match.models[0],self1:match.self[1],partidas:(p.partidas||0)+1,ganadas:(p.ganadas||0)+(match.winner===0?1:0)});
        write('truco.perfil.v1',p);
      }
      if(K.awards(book).filter(a=>a[2]).length>earned)st.earned=true;
    }
  }
  write('bodegon.pausa',match.over?null:{match,cast:st.cast,opts:st.opts,rev,recorded});
}
function person(s){
  const p=G.players[st.cast[s]];
  if(p?.id!=='vos')return p;
  return G.playerVoice(pref.miVoz);
}
async function wait(ms,id){
  let left=Math.round(ms*(pref.rapido?.47:1)*(st.opts?.pace??1));
  while(id===run&&(left>0||paused())){
    const dt=paused()?70:Math.min(50,left);
    await new Promise(resolve=>setTimeout(resolve,dt));
    if(!paused())left-=dt;
  }
  return id===run;
}
async function say(e,id){
  const p=person(e.seat), t=S.line(p,e,v);
  const shout=/^¡/.test(t.text)&&['truco','envido','retruco','real','falta','vale4','flor','contraflor','resto','quiero'].includes(e.key);
  st.bubble={seat:e.seat,key:e.key,shout,text:e.key==='decl'?e.text:t.text};
  st.speaking=true;draw();
  if(t.clips.length)await S.speak(t.clips,p);
  else await wait(390+Math.min(400,e.text.length*11),id);
  if(id!==run||!await wait(90,id))return;
  st.speaking=false;
  // Conservar la misma frase, incluida la variante de voz, mientras se responde.
  st.bubble=M.pendingCall(v,st.bubble);
}
function aside(h){
  if(st.watch||!pref.voces||pref.silencio||!['mesa','charla'].includes(pref.charla)||!h.over||recorded)return;
  const s=h.seats.find(x=>x%2===1),isChat=pref.charla==='charla';
  if(!match.over&&Math.random()>(isChat?.7:.19))return;
  const win=(match.over?match.winner:h.winner)===1;
  // Un comentario nunca revela la carta de una mano en curso.
  const key=match.over?(win?'q_ganar':'q_perder'):win?'q_apuro':'q_buena';
  if(match.over&&isChat){
    const earlier=rev.findLast(r=>r.bluffs.some(b=>b.seat===s&&b.won));
    if(earlier&&win)return {seat:s,key:'q_mentira',text:'¡Te la creíste!'};
  }
  if(!match.over&&(st.lastAside===key||!isChat&&match.handNo-(st.lastComment??-2)<3))return;
  st.lastComment=match.handNo;
  st.lastAside=key;
  const text={q_ganar:'¡Vamos todavía!',q_perder:'Me ganaste. Revancha.',q_apuro:'Se puso lindo esto.',q_buena:'Bien jugado, che.'}[key];
  return {seat:s,key,text};
}
async function loop(id){
  while(id===run){
    const events=match.ev.splice(0), h=C.currentHand(match),comment=aside(h);
    save();
    st.busy=true;st.deal=events.some(e=>e.k==='deal');st.play=events.find(e=>e.k==='play')?.card;
    const prev=v;
    v=M.view(match,st.watch?-1:0,st.watch);
    const fin=v;
    if(prev&&events.some(e=>e.k==='pts')){
      v={...fin,scores:prev.scores,end:false,over:false,shown:{},actor:null,top:null};
    }
    st.bubble=!prev&&!events.length?M.pendingCall(v):null;
    if(events[0]?.k!=='say')draw();
    if(st.deal){
      S.sfx('mezclar',.55);
      for(let i=0;i<3;i++){if(!await wait(135,id))return;S.sfx('repartir',.57)}
      if(!await wait(120,id))return;st.deal=false;
    }
    for(const e of events){
      if(!await wait(0,id))return;
      if(e.k==='say')await say(e,id);
      if(e.k==='play'){S.sfx('tirar');if(!await wait(280,id))return;st.play=null}
      if(e.k==='pts'){v.scores=e.scores;draw();S.sfx('fosforo');if(!await wait(225,id))return}
      if(e.k==='round'&&e.result==='P'){toast('Parda');if(!await wait(320,id))return}
      if(e.k==='gameEnd'){
        S.sfx(e.winner===0?'ganar':'perder',.55);
        if(e.winner===0&&st.opts.stage!=null)S.sfx('aplausos',.8);
      }
      if(id!==run)return;
    }
    v=fin;if(comment)await say(comment,id);
    if(id!==run)return;
    if(st.prize)toast('Desbloqueaste '+st.prize);
    else if(st.earned)toast('Nuevo trofeo en tu colección');
    st.earned=false;st.prize=null;
    if(h.over||!st.watch&&C.actorOf(match)===0){
      st.busy=false;view();return;
    }
    const s=C.actorOf(match);
    draw();
    if(!await wait(G.think(person(s),v),id))return;
    C.act(match,C.AI.decide(match,s));
  }
}
function start(o,loaded=null,watch=false){
  if(room)return;
  disconnect();
  const opts={...o,...M.options(o)},cast=loaded?.cast||G.cast(opts,watch);
  st={opts,cast,names:cast.map(id=>G.players[id].name),watch};
  rev=loaded?.rev||[];recorded=!!loaded?.recorded;
  const p=UI.profile();
  // Calentar los retratos cuando ya se eligió jugar.
  for(const image of ['duda','festejo','canto','derrota'])new Image().src=root.recurso('assets/arte/'+image+'.webp');
  match=loaded?.match||C.newMatch({...opts,human:watch?-1:0,personas:cast.map(id=>G.players[id].ai),
    ...(!watch&&opts.players===2?{model0:p.model0,self1:p.self1}:{})});
  if(!loaded)C.startDeal(match);
  S.configure(pref,true,opts.stage??null);loop(run);
}
function request(opts,restart=false){
  if(!restart&&!UI.session())return start(opts);
  pending=opts;
  const title=restart?'¿Reiniciar partida?':'¿Empezar otra partida?';
  const message=restart?'El marcador vuelve a cero y se reparte de nuevo con los mismos jugadores y reglas. Se pierde la partida actual.':
    'Se reemplazará la partida guardada. Tus estadísticas y los trofeos se conservan.';
  panel('replace',title,`<p>${message}</p>${row(button(restart?'menu':'close','Cancelar'),
    button('replace',restart?'Reiniciar':'Empezar otra','primary'))}`);
}
function act(t,c){
  if(!v||modal.open||st.busy)return;
  const a=v.actions.find(x=>x.t===t&&x.c===c);
  if(!a)return;
  if(room)return R.send('act',{action:a});
  C.act(match,a);loop(++run);
}
function next(){
  if(!v?.end||st.busy||modal.open)return;
  if(room)return R.send('ready');
  if(v.over)return start(st.opts,null,st.watch);
  recorded=false;C.nextStep(match);loop(++run);
}
function lessonPage(i,choice){
  lesson=i;const l=K.lessons[i],feedback=choice!=null,win=choice===l.ok;
  if(win&&!book.lessons.includes(i)){book.lessons.push(i);UI.saveBook()}
  const pick=(label,j)=>button('answer:'+j,label,(l.card?'pick ':'')+(feedback&&choice===j?(win?'correct':'wrong'):''),'aria-label="Elegir '+(l.card?C.cardName(l.cards[j]):l.answers[j])+'"');
  panel('lesson',l.title,`<div class="exercise"><div class="eyebrow">Lección ${i+1} de ${K.lessons.length}</div><p>${l.q}</p>
    ${l.gesture!=null?G.gesture(l.gesture):''}
    ${l.cards?`<div class="samples">${l.cards.map((id,j)=>l.card?pick(card(id),j):card(id)).join('')}</div>`:''}
    ${l.answers?row(...l.answers.map(pick)):''}
    ${feedback?`<div class="feedback"><b>${win?'¡Bien jugado!':'Probá de nuevo'}</b><p>${win?l.why:'Revisá las opciones. Podés volver a elegir.'}</p>
      ${win?button(i<K.lessons.length-1?'lesson:'+(i+1):'school','Seguir '+icon('go'),'primary'):button('explain','Ver explicación')}</div>`:''}</div>`,'school');
}
function review(i){
  const last=read('bodegon.ultima',null);if(!last)return;
  const r=last.reviews[i],names=last.cast.map(id=>G.players[id].name), total=last.reviews.length;
  panel('review','Análisis de partida',`<div class="pages">${ib('back','Anterior','review:'+Math.max(0,i-1))}<b>Mano ${r.no}${r.duel?' · Duelo '+r.duel:''} · ${r.scores.join(' a ')}</b>${ib('go','Siguiente','review:'+Math.min(i+1,total-1))}</div>
    ${Repeticion.load(r,names,{seat:0,n:last.opts.players})}
    <p class="tip">${esc(K.analysis(r))} ${esc(Repeticion.alternative(r))}</p>${B.history(r,names,{seat:0,n:last.opts.players})}`,v?'':'stats');
  Repeticion.frame();
}
function career(){
  panel('career','Camino al campeonato',`<p>${book.stage===8?'¡Campeón nacional! Podés volver a cualquier mesa.':'Ganaste '+book.stage+' de 8 mesas. Cada victoria abre la siguiente.'}</p>
    <div class="route">${K.stages.map(({i,opts,name,title,hint})=>{
      const p=G.players[opts.rival],lock=i>book.stage;
      return button('stage:'+i,G.avatar(p.id)+`<span><b>${i+1}. ${name}</b><small>${p.name} · ${opts.players} jugadores · A ${opts.target}</small>${i===book.stage?`<em>${hint}</em>`:''}</span>`+icon(lock?'lock':i<book.stage?'check':'play'),i===book.stage?'chosen':'',lock?'disabled':'')
    }).join('')}</div>`);
}
function friends(){
  if(!R.here)return;
  const input=`<label class="field">Tu nombre<input id="name" autocomplete="nickname" maxlength="18" value="${esc(read('bodegon.nombre',''))}"></label>`;
  const code=new URLSearchParams(location.search).get('sala')||'';
  panel('friends','Jugar con amigos',
    `${input}<h3>Unirte con código</h3>${row(`<input id="code" maxlength="6" placeholder="ABC123" value="${esc(code)}" aria-label="Código de sala">`,button('join','Entrar','primary'),button('watch','Mirar'))}
    <h3>Crear una sala</h3>${UI.options(custom,true)}${row(button('create','Nueva mesa','primary'),button('cup','Copa de 4'),button('ranking','Ranking'))}
    <p class="note">La copa se juega de a dos, con dos semifinales y una final. Salas y ranking duran mientras esté encendido el servidor.</p>`);
  UI.syncOptions();
}
async function enter(op){
  const name=$('#name').value.trim(),code=$('#code').value.trim().toUpperCase();
  write('bodegon.nombre',name);
  try{await R.enter(op==='cup'?'create':op,{...UI.form(),name,code,cup:op==='cup'})}catch(e){toast(e.message)}
}
function roomInfo(r){
  const podium=r.results.map((s,i)=>`<li>${r.cup?['Semifinal 1','Semifinal 2','Final'][i]:'Resultado'} · ${esc(r.names[s.win])} ${s.scores.join(' a ')}</li>`).join('');
  return `<div class="invite"><b>${esc(r.code)}</b>${button('copy','Copiar invitación')}</div>
    <p>${r.cup?'Copa':'Mesa'} a ${r.opts.target} · ${r.opts.flor?'Con':'Sin'} flor · ${r.viewers} mirando</p>
    <ul class="summary">${Array.from({length:r.capacity},(_,j)=>`<li>${r.cup?'Llave '+(1+Math.floor(j/2)):j%2?'Coral':'Celeste'} <b>${esc(r.names[j]||'Lugar libre')}${j===r.i?' (vos)':''} ${r.voice[j]?icon('mic',15):''}</b>${r.names[j]&&!r.present[j]?'Reconectando…':''}${r.host&&!r.game&&j>0&&r.names[j]?button('kick:'+j,'Quitar','plain'):''}</li>`).join('')}</ul>
    ${r.cup?`<ul>${podium}</ul>`:''}`;
}
function chat(r){
  return r.chat.map(e=>`<div><b>${esc(e.name)}</b> ${esc(e.text)}</div>`).join('')||'<small>Sin mensajes</small>';
}
function showChat(){
  panel('chat','Sala y chat',`<div id="roster">${roomInfo(room)}</div><div id="talk">${chat(room)}</div>
    ${room.i>=0?row('<input id="msg" maxlength="100" placeholder="Mensaje" aria-label="Mensaje">',button('send','Enviar','primary'),
    room.cup?'':button('mic',icon('mic')+(R.mic?'Apagar micrófono':'Activar micrófono'))):''}
    <p class="note">${room.cup?'El público puede leer el chat.':'El audio directo es opcional entre jugadores en localhost o HTTPS. Se corta al salir.'}</p>`);
  $('#talk').scrollTop=$('#talk').scrollHeight;
}
function receive(r,old){
  if(!r){home();return}
  if(!room){disconnect();S.configure(pref,true,null)}
  room=r;
  if(r.closed){
    if(old?.closed)return;
    v=null;close();$('#app').innerHTML=`<div class="lobby"><p>${esc(r.closed)}</p>${button('leave','Volver al menú')}</div>`;return;
  }
  const changed=!old||r.version!==old.version||String(r.present)!==String(old.present)||String(r.ready)!==String(old.ready)||r.viewers!==old.viewers||String(r.voice)!==String(old.voice);
  if(!r.game){
    if(changed)$('#app').innerHTML=`<div class="lobby">${UI.titleBar()}<h2>Esperando jugadores</h2>${roomInfo(r)}
      ${row(button('leave','Salir'),r.host?button('begin','Empezar','primary',r.names.length===r.capacity?'':'disabled'):'Esperá al anfitrión')}</div>`;return;
  }
  if(!old?.game)close();
  if(panelName==='chat'){
    if(changed)$('#roster').innerHTML=roomInfo(r);
    $('#talk').innerHTML=chat(r);$('#talk').scrollTop=$('#talk').scrollHeight;
    const mic=$('[data-do="mic"]');if(mic)mic.innerHTML=icon('mic')+(R.mic?'Apagar micrófono':'Activar micrófono');
  }else if(r.chat.at(-1)&&JSON.stringify(r.chat.at(-1))!==JSON.stringify(old?.chat.at(-1)))toast(r.chat.at(-1).name+' · '+r.chat.at(-1).text);
  if(!changed)return;
  const prev=v;v=r.game;v.flor=r.opts.flor;
  const fresh=!prev||prev.no!==v.no||prev.duel!==v.duel||r.number!==old?.number;
  // Chat, espectadores y reconexiones pueden actualizar la sala sin un canto nuevo.
  const bubble=!fresh&&v.log.length===prev.log.length?st.bubble:M.pendingCall(v);
  st={cast:r.line.map(i=>G.all[i].id),names:r.line.map(i=>r.names[i]),net:r,opts:r.opts,deal:fresh,bubble};
  if(fresh)S.sfx('repartir');
  else if(v.log.length>prev.log.length){
    const events=v.log.slice(prev.log.length);
    const e=events.find(e=>e.k==='play'||e.k==='say');
    // En red, solo los cantos propios ya confirmados. El audio no se transmite.
    if(v.seat>=0){
      const p=G.playerVoice(pref.miVoz);
      const clips=events.filter(x=>x.k==='say'&&x.seat===v.seat).flatMap(x=>S.line(p,x,v).clips);
      if(clips.length)S.speak(clips,p);
    }
    if(e?.k==='play'){st.play=e.card;S.sfx('tirar')}
    if(e?.k==='say'&&e!==bubble)toast(st.names[e.seat]+' · '+e.text);
    if(v.end)S.sfx('fosforo');
  }
  draw();st.deal=false;st.play=null;
}
async function dispatch(action){
  const [cmd,arg]=action.split(':'),i=Number(arg);
  const from=panelName;
  switch(cmd){
    case 'home':return home();
    case 'quick':return request(defaults);
    case 'restart':
      if(match&&!room&&!st.watch&&!match.over)return request({...st.opts,rival:st.cast[1]},true);
      return;
    case 'replace':return start(pending);
    case 'resume':{const o=UI.session();if(o)start(o.opts,o);return}
    case 'mute':pref.silencio=!pref.silencio;UI.savePrefs();return v?draw():UI.home();
    case 'settings':return panel(cmd,'Opciones',UI.settings(),v?'menu':'');
    case 'collection':return panel(cmd,'Colección',UI.collection(),from);
    case 'album':
      $('#naipes').innerHTML=UI.album();
      $('#album').showModal();$('#album').scrollTop=0;return;
    case 'cerrarAlbum':return $('#album').close();
    case 'ampliar':return UI.showCard(i);
    case 'cerrarCarta':return $('#ampliacion').close();
    case 'anteriorCarta':return UI.showCard(+$('#ampliacion').dataset.index-1);
    case 'siguienteCarta':return UI.showCard(+$('#ampliacion').dataset.index+1);
    case 'audition':return panel(cmd,'Voces del bodegón',`<p>Elegí un canto y tocá «Vos» o el nombre de un rival. Probá varias veces para escuchar otras interpretaciones.</p>
    ${UI.select('prueba','Qué querés escuchar',[['truco','Truco'],['retruco','Quiero retruco'],['vale4','Quiero vale cuatro'],['quiero','Quiero'],['noquiero','No quiero'],
      ['envido','Envido'],['real','Real envido'],['falta','Falta envido'],['primero','El envido está primero'],['buenas','Son buenas'],
      ['flor','Flor'],['contraflor','Contraflor'],['resto','Contraflor al resto'],['achico','Con flor me achico'],['mazo','Me voy al mazo'],
      ['q_buena','Buena jugada'],['q_ganar','Festejo']],'truco')}<div class="route">
      ${Object.values(G.voices).map(p=>{
        const portrait=G.playerVoices.includes(p)?`<span class="portrait playerVoice">${UI.sun}</span>`:G.avatar(p.id);
        return button('sample:'+p.id,portrait+`<span><b>${p.name}</b><small>${p.nick}</small></span>`+icon('volume'));
      }).join('')}</div>`,'settings');
    case 'sample':if(!S.sample(arg==='propia'?G.playerVoice(pref.miVoz):G.voices[arg],$('[name=prueba]')?.value||'truco'))toast('Revisá el volumen, las voces y el modo de diálogo.');
      else{
        const avatar=$('[data-do="sample:'+arg+'"] .portrait');
        if(avatar){
          avatar.classList.add('hablando');
          setTimeout(()=>avatar.classList.remove('hablando'),550);
        }
      }
      return;
    case 'stats':return panel(cmd,'Estadísticas',UI.stats());
    case 'review':return review(i);
    case 'step':return Repeticion.step(i);
    case 'animate':return Repeticion.play();
    case 'forget':return panel(cmd,'Restablecer aprendizaje',`<p>La compu va a olvidar cómo jugás. Conservás tu progreso y tus trofeos.</p>${button('reset','Olvidar mi estilo')}`,'stats');
    case 'reset':{
      const saved=UI.session();
      if(saved?.match?.n===2){
        saved.match.models[0]=C.newModel();saved.match.self[1]={bluffs:0,wins:0};write('bodegon.pausa',saved);
      }
      write('truco.perfil.v1',null);return dispatch('stats');
    }
    case 'career':return career();
    case 'stage':if(i<=book.stage)request(K.stages[i].opts);return;
    case 'rules':return panel(cmd,'Reglamento',$('#tpl-reglamento').innerHTML,from,true);
    case 'school':return panel(cmd,'Escuela de truco',`<p>${book.lessons.length} de ${K.lessons.length} lecciones completas</p><div class="route">${K.lessons.map((l,j)=>button('lesson:'+j,`<span>${j+1}. ${l.title}</span>`+icon(book.lessons.includes(j)?'check':'go'))).join('')}</div>${row(button('signs','Código de señas'),button('rules','Reglamento'))}`);
    case 'lesson':return lessonPage(i);
    case 'answer':return lessonPage(lesson,i);
    case 'explain':return panel(cmd,K.lessons[lesson].title,`<p>${K.lessons[lesson].why}</p>${button('lesson:'+lesson,'Reintentar','primary')}`,'school');
    case 'signs':return panel(cmd,'Código de señas',`<div class="signals">${G.codes.map(([kind,name,what],j)=>`<div>${G.gesture(j)}<b>${name}</b>${what}</div>`).join('')}</div>`,'school');
    case 'signal':return panel(cmd,st.names[i],B.signs(v.signals[i],i,true)+row(button(action,'Repetir gesto'),button('close','Volver','primary')));
    case 'options':panel(cmd,'Partida personalizada',UI.options(custom));UI.syncOptions();return;
    case 'start':custom=UI.form();write('bodegon.config',custom);return request(custom);
    case 'act':return act(arg);
    case 'card':return act('play',arg);
    case 'history':return panel(cmd,'Mano '+v.no,B.history(v,st.names)||'<p>Recién repartimos.</p>',from);
    case 'menu':return panel(cmd,room?'Partida en curso':'Pausa',`<div class="stack">
      ${button('close','Volver a jugar','primary')}${button('settings',icon('tune',18)+'Opciones')}
      ${button('rules','Reglamento')}${button('history','Historial de la mano')}
      ${match&&!room&&!st.watch&&!match.over?button('restart','Reiniciar partida'):''}
      ${room?button('exit','Salir de la sala'):button('home',v.over||st.watch?'Menú principal':'Guardar y salir')}</div>`);
    case 'next':return next();
    case 'back':return backTo?dispatch(backTo):close();
    case 'close':return close();
    case 'friends':return friends();
    case 'ranking':{
      try{const data=await R.ranking();
        if(panelName==='friends')panel(cmd,'Ranking del servidor',`<ol>${data.rows.map(p=>`<li>${esc(p.name)} · ${p.rating} Elo · ${p.wins}/${p.games} victorias · ${p.cups} copas</li>`).join('')||'Todavía no hay partidas.'}</ol>`,'friends');
      }catch(e){toast(e.message)}return;
    }
    case 'join':case 'watch':case 'cup':case 'create':return enter(cmd);
    case 'kick':return R.send('kick',{index:i});
    case 'copy':{
      try{await navigator.clipboard.writeText(location.origin+'/?sala='+room.code);toast('Invitación copiada')}
      catch{toast('Código de sala '+room.code)}return;
    }
    case 'begin':return R.send('start');
    case 'chat':return showChat();
    case 'send':{
      const el=$('#msg'),text=el.value;
      if(text.trim()&&await R.send('chat',{text})&&el.value===text)el.value='';
      return;
    }
    case 'mic':return R.voice();
    case 'exit':return panel(cmd,'Salir de la sala',`<p>${room.i>=0?'Si dejás tu asiento, se cierra la partida para todos.':'Vas a dejar de mirar la mesa.'}</p>${button('leave','Salir de la sala')}`,'menu');
    case 'leave':R.leave();return home();
    case 'abandon':R.disconnect();return home();
  }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-do]');
  if(!b||b.disabled)return;
  const a=b.dataset.do;
  if(!/^(act:|card:|sample:|mute|next)/.test(a))S.sfx('clic',.45);
  dispatch(a);
});
document.addEventListener('input',e=>{
  const el=e.target;
  if(el.closest('#ajustes'))UI.updatePref(el);
});
document.addEventListener('change',e=>{
  if(e.target.id==='position')return Repeticion.seek(+e.target.value);
  if(e.target.closest('#options')){UI.syncOptions();if(panelName==='options')custom=UI.form()}
});
document.addEventListener('submit',e=>e.preventDefault());
modal.addEventListener('cancel',e=>{e.preventDefault();close()});
modal.addEventListener('click',e=>{
  const d=e.target;
  if(d.tagName!=='DIALOG')return;
  const r=d.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){
    if(d===modal)close();else d.close();
  }
});
document.addEventListener('visibilitychange',pause);
document.addEventListener('keydown',e=>{
  if(e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
  if($('#ampliacion')?.open&&e.target.tagName!=='SELECT'&&['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();dispatch(e.key==='ArrowLeft'?'anteriorCarta':'siguienteCarta');return;
  }
  if(modal.open){if(e.key==='Enter'&&e.target.id==='msg')dispatch('send');return}
  if(!v)return;
  if(e.key==='Escape'){e.preventDefault();if(!B.dismissHint())dispatch('menu')}
  if(['Enter',' '].includes(e.key)&&v.end&&!e.target.closest('button')){
    e.preventDefault();
    if(!room||v.seat>=0&&!room.ready.includes(room.i)&&!(room.cup&&room.results.length===3))next();
  }
  if(/^[123]$/.test(e.key)){const c=v.hands[v.seat]?.[+e.key-1];if(c)act('play',c)}
});
function state(){
  if(!v)return null;
  return {tanteador:v.scores.slice(),meta:v.target,mano:v.no,tipo:v.pica?'pica':'redondo',turno:v.actor,
    legales:match?C.legal(match,v.actor):v.actions.slice(),terminada:v.over,ganador:v.winner,
    bazas:v.rounds.map(r=>r.result),reparto:!!st.deal,ocupada:!!st.busy};
}
async function simulate(n=200,o={}){
  const rep=C.simReport(),start=Date.now();
  rep.seed=o.seed??Date.now()%1000000;
  for(let i=0;i<n;i++){
    const errors=rep.errores.length;
    try {C.seedRng(rep.seed+i);C.simGame(rep,i,o)}
    finally {C.seedRng(null)}
    if(rep.errores.length>errors)rep.errores[errors].semilla=rep.seed+i;
    if(i%3===2)await new Promise(resolve=>setTimeout(resolve,0));
  }
  rep.segundos=(Date.now()-start)/1000;return rep;
}
root.Truco={core:C,nueva:(o={})=>start({...custom,...o}),estado:()=>state(),perfil:UI.profile,ajustes(p){if(p){Object.assign(pref,p);UI.savePrefs();draw()}return {...pref}},
  olvidar:()=>write('truco.perfil.v1',null),compuVsCompu:(o={})=>start({...custom,...o,pace:o.velocidad??o.pace??.6},null,true),simular:simulate};
document.body.classList.toggle('quiet',!pref.movimiento);
S.configure(pref,false);UI.home();
if(R.init(receive,toast)){
  $('#app').innerHTML='<div class="lobby"><h2>Reconectando…</h2>'+button('abandon','Volver al menú')+'</div>';
}else if(R.here&&new URLSearchParams(location.search).has('sala'))friends();
})(globalThis);
