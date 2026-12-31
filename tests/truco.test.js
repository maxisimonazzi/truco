'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {compilar,leerBanco,inventario}=require('../herramientas/publicar.cjs');
const banco=leerBanco();
const recurso=ruta=>Buffer.from(banco[ruta][1],'base64');
const C=require('../src/motor'),M=require('../src/mesa');
const {createRooms,createServer}=require('../servidor');
global.window=global;
require('../assets/audio/mesa/banco');
require('../src/personajes');
require('../src/club');
require('../src/repeticion');
require('../src/cartas');
require('../assets/mazos/mazos');
require('../assets/dorsos/dorsos');
require('../assets/audio/sonidos');
require('../assets/audio/voces/voces');
require('../assets/audio/cadencia/clips');
require('../src/sonido');

function table(opts={},cards){
  const m=C.newMatch({mano:0,...opts});C.startDeal(m);
  const h=C.currentHand(m);
  if(cards){
    h.flor.holders=[];
    cards.forEach((hand,i)=>{
      const cs=hand.split(' ').map(id=>C.CARD[id]);
      h.orig[i]=cs.slice();h.cards[i]=cs;
      if(m.florOn&&C.isFlor(cs))h.flor.holders.push(i);
    });
  }
  return m;
}
const act=(m,t,c)=>C.act(m,{t,c});
test('40 cartas únicas, cuatro bravas y pardas',()=>{
  assert.equal(new Set(C.DECK.map(c=>c.id)).size,40);
  assert.deepEqual(C.DECK.slice().sort((a,b)=>b.rank-a.rank).slice(0,4).map(c=>c.id),['1e','1b','7e','7o']);
  assert.equal(C.handWinner(['P',1],0),1);
  assert.equal(C.handWinner([0,1,'P'],1),0);
  assert.equal(C.handWinner(['P','P','P'],1),1);
});
test('el compañero canta el envido y el capitán vuelve al truco pendiente',()=>{
  const m=table({players:4});const h=C.currentHand(m);
  act(m,'play',h.cards[0][0].id);act(m,'truco');
  assert.equal(M.view(m,0).envSeat,2);
  act(m,'envido');assert.equal(h.log.at(-1).seat,2);
  assert.equal(h.pend.length,2);act(m,'noquiero');
  assert.equal(C.actorOf(m),0);assert.equal(h.pend[0].kind,'truco');
  act(m,'quiero');assert.equal(C.actorOf(m),1);
  assert.equal(h.truco,1);assert.deepEqual(m.scores,[1,0]);
});
test('la burbuja sigue la última subida y no repite el truco al terminar el envido',()=>{
  const m=table();
  for(const t of ['truco','envido','envido','real','falta']){
    act(m,t);
    const v=M.view(m,0),last=v.log.at(-1);
    assert.equal(M.pendingCall(v),last);
    assert.equal(last.key,t);
    const spoken={seat:last.seat,key:t,text:'Una variante de voz'};
    assert.equal(M.pendingCall(v,spoken),spoken);
  }
  act(m,'noquiero');
  const v=M.view(m,0);
  assert.equal(M.called(v),'Truco');
  assert.equal(M.pendingCall(v),null);
  for(const t of ['retruco','vale4']){
    act(m,t);
    assert.equal(M.pendingCall(M.view(m,-1)).key,t);
  }
  act(m,'quiero');
  assert.equal(M.pendingCall(M.view(m,-1)),null);
});
test('después de dos flores no reaparece la primera mientras se decide la respuesta',()=>{
  const m=table({flor:true},['1c 5c 6c','2b 4b 7b']);
  act(m,'flor');
  const v=M.view(m,1);
  assert.deepEqual(v.log.filter(e=>e.key==='flor').map(e=>e.seat),[0,1]);
  assert.equal(M.pendingCall(v),null);
  for(const t of ['contraflor','resto']){
    act(m,t);
    assert.equal(M.pendingCall(M.view(m,0)).key,t);
  }
  act(m,'noquiero');
  assert.equal(M.pendingCall(M.view(m,0)),null);
});
test('se respeta la primera carta del último compañero activo',()=>{
  const m=table({players:4});const h=C.currentHand(m);
  for(let s=0;s<3;s++)act(m,'play',h.cards[s][0].id);
  act(m,'truco');assert(!C.legal(m,0).some(a=>C.ENV_CALLS.includes(a.t)));
});
test('un mazo individual deja a su compañero en juego y la flor obligatoria se cobra una vez',()=>{
  const m=table({players:4,flor:true},['4b 5o 7e','1b 3b 2b','6c 6e 12b','2c 5c 7c']);
  act(m,'mazo');const h=C.currentHand(m);
  assert.equal(h.over,false);assert(h.folded[0]);assert.deepEqual(m.scores,[0,6]);
  assert.equal(h.log.filter(e=>e.key==='flor').length,2);
  act(m,'play','2b');assert.deepEqual(m.scores,[0,6]);
});
test('en un duelo el mazo con envido abierto cede dos, el no quiero cede uno',()=>{
  let m=table();act(m,'mazo');assert.deepEqual(m.scores,[0,2]);
  m=table();act(m,'truco');act(m,'noquiero');assert.deepEqual(m.scores,[1,0]);
});
test('si mano ya tiró y el pie le canta truco, al mazo y no quiero ceden un solo tanto',()=>{
  for(const mano of [0,1])for(const t of ['mazo','noquiero']){
    const m=table({mano}),h=C.currentHand(m);
    act(m,'play',h.cards[mano][0].id);
    act(m,'truco');
    const v=M.view(m,mano);
    assert.equal(v.extraMazo,false);
    assert.equal(M.hint(t,v),'El rival suma 1 punto.');
    act(m,t);
    assert.equal(h.over,true);
    assert.deepEqual(m.scores,mano===0?[0,1]:[1,0]);
    assert.deepEqual(h.log.filter(e=>e.k==='pts').map(e=>e.why),['truco']);
  }
});
test('el mazo en el turno propio conserva el tanto de envido si se puede cantar',()=>{
  const m=table(),h=C.currentHand(m);
  act(m,'play',h.cards[0][0].id);
  const v=M.view(m,1);
  assert.equal(v.extraMazo,true);
  assert.equal(M.hint('mazo',v),'El rival suma 2 puntos, uno de truco y otro de envido.');
  act(m,'mazo');assert.deepEqual(m.scores,[2,0]);
});
test('en el pica pica solo cuenta quién puede cantar dentro del duelo',()=>{
  const m=table({players:6});
  m.scores=[15,15];C.startDeal(m);
  assert.equal(m.deal.kind,'pica');
  for(let i=0;i<3;i++){
    const h=C.currentHand(m),s=h.mano;
    act(m,'play',h.cards[s][0].id);act(m,'truco');
    assert.equal(M.hint('mazo',M.view(m,s)),'El rival suma 1 punto.');
    act(m,'mazo');
    assert.equal(h.pts[1-s%2],1);
    if(i<2)assert.equal(C.nextStep(m),'duel');
  }
});
test('un compañero activo puede seguir jugando al irse otro al mazo',()=>{
  const m=table({players:4}),v=M.view(m,0);
  assert.equal(M.hint('mazo',v),'Tu equipo sigue jugando.');
  act(m,'mazo');assert.deepEqual(m.scores,[0,0]);
});
test('la ayuda respeta la meta y no revela la flor del rival',()=>{
  for(const rival of ['4e 5e 6e','4e 5c 6e']){
    const m=table({flor:true,target:15},['1e 2c 7b',rival]);
    assert.equal(M.hint('mazo',M.view(m,0)),'El rival suma 2 puntos si nadie tiene flor.');
    m.scores=[0,14];
    assert.equal(M.hint('mazo',M.view(m,0)),'El rival suma 1 punto.');
    act(m,'mazo');assert.deepEqual(m.scores,[0,15]);
  }
});
test('una subida rechazada paga solo el nivel anterior',()=>{
  for(const level of [2,3])for(const t of ['mazo','noquiero']){
    const m=table();
    for(const bid of C.TRUCO_CALL.slice(0,level))act(m,bid);
    const v=M.view(m,C.actorOf(m));
    assert.equal(M.hint(t,v),'El rival suma '+level+' puntos.');
    act(m,t);assert.equal(Math.max(...m.scores),level);
  }
});
test('flor cruzada, contraflor y resto',()=>{
  const m=table({flor:true},['5b 6b 7b','10e 11e 12e']);
  act(m,'flor');assert.equal(M.called(M.view(m,1)),'Flor');
  act(m,'contraflor');act(m,'resto');assert.equal(M.view(m,1).stakes.no,6);
  act(m,'noquiero');assert.deepEqual(m.scores,[6,0]);
});
test('falta, envido no querido acumulado y pica pica',()=>{
  const m=table({players:6});m.scores=[15,10];assert.equal(C.faltaPts(m,1),20);
  m.scores=[16,10];assert.equal(C.faltaPts(m,1),14);
  C.startDeal(m);assert.equal(m.deal.kind,'pica');assert.equal(C.faltaPts(m,0),6);
  assert.equal(C.envidoNoQuerido(['envido','envido','real','falta']),7);
});
test('el análisis conoce solo repartos completos y la estadística suma puntos efectivos',()=>{
  const m=table({target:15},['6e 7e 2c','4c 10b 11o']);
  m.scores=[14,0];act(m,'envido');act(m,'quiero');
  const b=Club.empty(),r=M.review(m);
  Club.completed(b,{winner:m.winner,cast:['vos','rosa'],opts:{skill:'normal',stage:0},reviews:[r]});
  assert.equal(b.env,1);assert.equal(b.stage,1);assert.equal(b.wins,1);assert.equal(b.byRival.rosa.games,1);
  assert.equal(Club.odds(r.hands[0],true),100);
  assert.match(Club.analysis(r),/33 de envido/);
});
test('actuación correcta para una subida directa y una diferida',()=>{
  const m=table();
  act(m,'truco');act(m,'retruco');
  const e=C.currentHand(m).log.at(-1);assert.equal(e.subida,true);
  assert.equal(e.text,'¡Quiero retruco!');
  const b=table();act(b,'truco');act(b,'quiero');act(b,'play',C.currentHand(b).cards[0][0].id);
  act(b,'retruco');assert.equal(C.currentHand(b).log.at(-1).text,'¡Retruco!');
  assert.equal(Sonido.valid({t:'Envido, envido.'},'envido',{}),false);
});
test('las ocho voces tienen cantos, tantos y archivos reproducibles',()=>{
  Sonido.configure({voces:true,charla:'mesa'},false);
  const v={scores:[0,0],target:15};
  assert.equal(Object.keys(TOMAS_NUEVAS).length,8);
  for(const [id,clips] of Object.entries(TOMAS_NUEVAS)){
    for(const key of [...Object.keys(M.names),'buenas','conflorquiero','conflornoquiero','primero']){
      assert(clips[key]?.length,id+' '+key);
    }
    for(const a of Object.values(clips))for(const c of a)assert(recurso(c.src).length>800);
    for(const key of ['vale4','retruco'])for(const subida of [true,false]){
      const sel=Sonido.line(Gente.voices[id],{key,subida},v);
      assert.equal(/\bquiero\b/i.test(sel.text),subida,id+key);
      assert(sel.clips[0].src);
    }
    for(const n of [0,1,2,3,4,5,6,7,...Array.from({length:19},(_,i)=>i+20)]){
      assert(Sonido.line(Gente.voices[id],{key:'decl',n},v).clips[0]?.src,id+n);
    }
  }
});
for(const voice of Gente.playerVoices)test('la voz '+voice.nick.toLowerCase()+' cubre los cantos, subidas y declaraciones',()=>{
  const p=Gente.playerVoice(voice.id),v={scores:[0,0],target:30};
  assert.equal(p,voice);
  assert.equal(Gente.voices[voice.id],p);
  assert.deepEqual(Object.keys(TOMAS_NUEVAS[p.id]).sort(),Object.keys(TOMAS_NUEVAS.vos).sort());
  for(const [key,clips] of Object.entries(TOMAS_NUEVAS[p.id])){
    assert.deepEqual(clips.map(c=>c.t),TOMAS_NUEVAS.vos[key].map(c=>c.t));
    for(const c of clips)assert(c.src.startsWith('assets/audio/mesa/'+p.id),key);
  }
  Sonido.configure({voces:true,charla:'cantos'},false);
  const lines=[
    ...Object.entries(M.names).map(([key,text])=>({key,text})),
    {key:'retruco',subida:true},{key:'vale4',subida:true},{key:'conflorquiero'},
    {key:'noquiero',text:'Con flor no quiero'},{key:'buenas'},
    {key:'envido',text:'El envido está primero: envido',count:2},
    {key:'decl',n:33,tipo:'mejores',count:2},{key:'decl',n:38,flor:true}
  ];
  for(const e of lines){
    const {clips}=Sonido.line(p,e,v);
    assert.equal(clips.length,e.count||1,e.key);
    assert(clips.every(c=>c.src.startsWith('assets/audio/mesa/'+p.id)&&c.d>0&&c.d<1.6));
  }
  for(const key of ['truco','quiero','envido','noquiero']){
    const draw=()=>Sonido.line(p,{key,text:M.names[key]},v).clips[0].src;
    assert.notEqual(draw(),draw(),key);
  }
  assert.equal(Sonido.line(Gente.playerVoice('sin'),{key:'truco'},v).clips.length,0);
  for(const mute of [{voces:false},{silencio:true},{charla:'ninguna'}]){
    Sonido.configure({voces:true,charla:'mesa',...mute},false);
    assert.equal(Sonido.line(p,{key:'truco'},v).clips.length,0);
  }
});
test('dos cantos seguidos esperan el final del audio y al salir se cancela la cola',async()=>{
  const played=[];
  class Audio {
    constructor(src){this.src=src}
    play(){played.push(this);return Promise.resolve()}
    pause(){}
  }
  const ctx={Audio,setInterval,clearInterval,TOMAS_NUEVAS,recurso:ruta=>ruta};
  require('node:vm').runInNewContext(fs.readFileSync(path.join(__dirname,'../src/sonido.js'),'utf8'),ctx);
  const sound=ctx.Sonido,p=Gente.players.vos;
  sound.configure({voces:true,volVoces:1,charla:'mesa'},true);
  const call=key=>sound.speak([TOMAS_NUEVAS.vos[key][0]],p);
  const first=call('quiero'),second=call('n_33'),third=call('mejores');
  await Promise.resolve();
  assert.deepEqual(played.map(a=>a.src),[TOMAS_NUEVAS.vos.quiero[0].src]);
  played[0].onended();
  await first;
  assert.equal(played[1].src,TOMAS_NUEVAS.vos.n_33[0].src);
  sound.cancel();
  await Promise.all([second,third]);
  assert.equal(played.length,2);
});
test('Ramón responde quiero con las tomas cortas en la partida y en el selector',()=>{
  const clips=TOMAS_NUEVAS.ramon.quiero;
  assert(clips.length>=2);
  assert(clips.every(c=>!['ramonB-02.mp3','ramonB-30.mp3'].includes(path.basename(c.src))));
  assert(clips.every(c=>c.t.includes(' ')||c.d<1));
});
function room(players,cup=false){
  const {api}=createRooms();
  const sessions=[];
  const make=(op,i,code)=>api({op,players,cup,target:15,name:'Jugador '+i,code});
  for(let i=0;i<players;i++){
    const {code,token}=make(i?'join':'create',i,sessions[0]?.code);
    sessions.push({code,token});
  }
  const {code,token}=make('watch',players,sessions[0].code);
  sessions.push({code,token});
  const call=(i,op='poll',opts={})=>api({...sessions[i],op,...opts});
  call(0,'start');
  return call;
}
test('en sala, ambos jugadores ven el mismo punto tras tirar, recibir truco y retirarse',()=>{
  for(const t of ['mazo','noquiero']){
    const call=room(2),s=call(0).game.actor;
    const play=(i,action)=>call(i,'act',{version:call(i).version,action});
    play(s,{t:'play',c:call(s).game.hands[s][0]});
    play(1-s,{t:'truco'});
    assert.equal(M.hint(t,call(s).game),'El rival suma 1 punto.');
    play(s,{t});
    for(const seat of [s,1-s,2])assert.deepEqual(call(seat).game.scores,s===0?[0,1]:[1,0]);
  }
});
for(const n of [2,4,6])test('sala de '+n+' con espectador, reconexión y turnos',()=>{
  const call=room(n),r=call(n);
  assert.deepEqual(r.game.hands,{});assert.deepEqual(r.game.signals,{});
  assert.throws(()=>call(n,'act',{version:r.version,action:{t:'mazo'}}));
  for(let i=0;i<n;i++){
    const s=call(i);
    assert(!('token' in s));assert.deepEqual(Object.keys(s.game.hands),[String(i)]);
    assert.deepEqual(s.game.hands,call(i).game.hands);
    assert.equal(Object.keys(s.game.signals).length,n/2-1);
    for(const p of Object.keys(s.game.signals))assert.equal(p%2,i%2);
    if(i!==r.game.actor)assert.equal(s.game.actions.length,0);
  }
  const i=r.game.actor,cmd={version:r.version,action:{t:'mazo'}};
  assert.throws(()=>call((i+1)%n,'act',cmd));
  call(i,'act',cmd);assert.throws(()=>call(i,'act',cmd));
  const reply=call(0,'chat',{text:'Hola'});
  assert.equal(reply.chat[0].text,'Hola');
});
test('una copa completa juega dos semifinales y una final',()=>{
  const call=room(4,true);
  let r=call(4),steps=0;
  while(r.results.length<3&&steps++<200){
    const {game,line,version}=r;
    if(game.end)for(const i of line)call(i,'ready',{version});
    else call(line[game.actor],'act',{version,action:{t:'mazo'}});
    r=call(4);
  }
  assert.equal(r.results.length,3);
  assert.deepEqual(r.line,r.results.slice(0,2).map(a=>a.win));
  const ranks=call(0,'ranking').rows;
  assert.equal(ranks.length,4);assert.equal(ranks[0].cups,1);
});
test('el catálogo incluye las cuatro barajas del juego y admite otras con identificadores propios',()=>{
  const ids=TRUCO_MAZOS.mazos.map(d=>d.id);
  for(const id of ['clasicas','victoria','modernas','argentino'])assert(ids.includes(id),id);
  assert(ids.every(id=>/^[a-z0-9_-]+$/.test(id)));
});
function preview(settings={},saved=null,red={here:false}){
  const data={'truco.ajustes.v1':settings,'bodegon.pausa':saved},nodes={};
  const ctx={TrucoCore:C,Gente,Club,CardArt,TRUCO_MAZOS,TRUCO_DORSOS,TRUCO_SONIDOS,Sonido,Red:red,recurso:ruta=>ruta,
    document:{addEventListener(){},querySelector(q){return nodes[q]??={}},body:{classList:{toggle(){}}}},
    localStorage:{getItem:k=>JSON.stringify(data[k]??null),setItem(k,value){data[k]=JSON.parse(value)}}};
  require('node:vm').runInNewContext(fs.readFileSync(path.join(__dirname,'../src/interfaz.js'),'utf8'),ctx);
  return {ui:ctx.UI,nodes,data};
}
test('actualizar la mesa no vuelve a insertar la burbuja de un mismo canto',()=>{
  const {ui,nodes}=preview(),bubbles=[];
  let mounts=0;
  function node(){
    return {querySelector:node,appendChild:el=>el,
      set innerHTML(html){if(html.includes('class="bubble"'))bubbles.push(html)}};
  }
  nodes['#app']={addEventListener(){},set innerHTML(html){
    mounts++;this.firstElementChild=node();this.firstElementChild.parentNode=this;
  }};
  const ctx={UI:ui,TrucoCore:C,Mesa:M,Gente,Club,CardArt,Detalles:{edge:()=>''},clearTimeout,
    window:{addEventListener(){}},document:{addEventListener(){},createElement:node}};
  require('node:vm').runInNewContext(fs.readFileSync(path.join(__dirname,'../src/tablero.js'),'utf8'),ctx);
  const m=table();
  act(m,'envido');
  const v=M.view(m,0),st={cast:['vos','ramon'],names:['Vos','Ramón'],opts:{},bubble:M.pendingCall(v)};
  ctx.Tablero.render(v,{...st,speaking:true,busy:true});
  ctx.Tablero.render(v,st);
  ctx.Tablero.render({...v,scores:[1,0]},st);
  assert.equal(mounts,1);
  assert.equal(bubbles.length,1);
  // Otro canto con el mismo texto sí debe animarse.
  ctx.Tablero.render(v,{...st,bubble:{...st.bubble}});
  assert.equal(bubbles.length,2);
});
test('solo el cliente servido por Node ofrece jugar con amigos',()=>{
  const js=fs.readFileSync(path.join(__dirname,'../src/red.js'),'utf8');
  for(const [protocol,servidor,visible] of [
    ['file:',false,false],['file:',true,false],['https:',false,false],
    ['http:',false,false],['http:',true,true],['https:',true,true]
  ]){
    const ctx={location:{protocol},document:{documentElement:{hasAttribute:key=>key==='data-servidor'&&servidor}}};
    require('node:vm').runInNewContext(js,ctx);
    assert.equal(ctx.Red.here,visible);
    const {ui,nodes}=preview({},null,ctx.Red);
    ui.home();
    assert.equal(nodes['#app'].innerHTML.includes('data-do="friends"'),visible);
    assert(nodes['#app'].innerHTML.includes('Jugar ahora'));
  }
});
test('Opciones y Colección muestran la mesa completa y migran mazos anteriores',()=>{
  for(const mazo of ['clasica','moderno','argentino','victoria','modernas','dorada']){
    const {ui}=preview({mazo,miVoz:'ninguna'});
    const expected=['clasica','moderno','dorada'].includes(mazo)?'clasicas':mazo;
    ui.book.stage=8;
    assert.equal(ui.pref.mazo,expected);
    assert.equal(ui.pref.miVoz,'vos');
    for(const html of [ui.settings(),ui.collection()]){
      const selectors=[...html.matchAll(/<select name="mazo">([\s\S]*?)<\/select>/g)];
      assert.equal(selectors.length,3);
      for(const [,body] of selectors){
        assert.deepEqual([...body.matchAll(/<option value="([^"]+)"/g)].map(m=>m[1]),TRUCO_MAZOS.mazos.map(d=>d.id));
        assert.ok(body.includes('value="'+expected+'" selected'));
      }
      const start=html.split('id="muestraMazo"')[0];
      for(const k of ['mazo','dorso','felt'])assert.ok(start.includes('name="'+k+'"'));
      assert.match(start,/tablePreview yerba/);
    }
    assert.doesNotMatch(ui.options(M.options()),/name="mazo"|data-do="collection"/);
  }
});
test('Tu voz guarda la selección, permite escucharla y conserva las preferencias anteriores',()=>{
  const {ui,nodes,data}=preview();
  assert.equal(ui.pref.miVoz,'vos');
  for(const [choice,person] of [...Gente.playerVoices.map(p=>[p.id,p]),['varon',Gente.players.beto],['mujer',Gente.players.marta],['sin',null]]){
    ui.updatePref({name:'miVoz',value:choice});
    const restored=preview(data['truco.ajustes.v1']).ui;
    assert.equal(Gente.playerVoice(restored.pref.miVoz),person);
    assert.equal(nodes['#probarVoz'].disabled,!person);
    const html=restored.settings();
    const list=html.match(/<select name="miVoz">([\s\S]*?)<\/select>/)[1];
    assert(list.includes('value="'+choice+'" selected'));
    assert.match(html,/aria-label="Escuchar tu voz"/);
    if(person)assert(list.includes('>'+ (person.id===choice?person.nick:person.name)+'</option>'));
  }
});
test('la vista previa actualiza paño y dorso al instante sin modificar el guardado',()=>{
  const saved={match:{scores:[3,2],handNo:2,target:15}};
  const {ui,nodes,data}=preview({},saved);
  ui.home();
  assert.match(nodes['#app'].innerHTML,/Continuar partida[\s\S]*Nueva partida/);
  for(const [name,value] of [['felt','noche'],['dorso','sol-de-mayo'],['miVoz','sin']])ui.updatePref({name,value});
  assert.match(nodes['.tablePreview'].className,/noche/);
  assert.match(nodes['#muestraMazo .card:last-child'].innerHTML,/sol-de-mayo\.svg/);
  const reloaded=preview(data['truco.ajustes.v1']).ui;
  assert.equal(reloaded.pref.miVoz,'sin');
  assert.match(reloaded.settings(),/tablePreview noche/);
  assert.deepEqual(data['bodegon.pausa'],saved);
});
test('el visor argentino identifica cada carta y conserva la distribución del boceto',()=>{
  const {motivos}=TRUCO_MAZOS.mazos.find(d=>d.id==='argentino');
  assert.deepEqual(Object.keys(motivos).sort(),C.DECK.map(c=>c.id).sort());
  for(const [id,name] of Object.entries({
    '1e':'El ancho','1c':'Fernet con cola','10c':'Lionel Messi','10e':'Diego Maradona',
    '11b':'Martín Miguel de Güemes','11c':'Gustavo Cerati','11e':'Manuel Belgrano','12o':'René Favaloro'
  })){
    assert.equal(motivos[id],name);
  }
});
test('cada edición ilustrada activa contiene las 40 cartas del motor en 480 × 720',()=>{
  const catalog=TRUCO_MAZOS.mazos;
  assert.equal(new Set(catalog.map(d=>d.id)).size,catalog.length);
  for(const d of catalog){
    assert.equal(d.ext,'.webp',d.id);
    assert.deepEqual(Object.keys(banco).filter(f=>f.startsWith(d.dir)).sort(),C.DECK.map(c=>d.dir+c.id+d.ext).sort());
    const files=[];
    for(const {id} of C.DECK){
      const filename=d.dir+id+d.ext,data=recurso(filename);
      assert.equal(data.toString('ascii',0,4),'RIFF',filename);
      assert.equal(data.readUInt32LE(4)+8,data.length,filename);
      assert.equal(data.toString('ascii',8,12),'WEBP',filename);
      const tipo=data.toString('ascii',12,16);
      let medidas;
      if(tipo==='VP8L'){
        const bits=data.readUInt32LE(21);
        medidas=[(bits&0x3fff)+1,((bits>>>14)&0x3fff)+1];
      }else if(tipo==='VP8X'){
        medidas=[data.readUIntLE(24,3)+1,data.readUIntLE(27,3)+1];
      }else{
        assert.equal(tipo,'VP8 ',filename);
        medidas=[data.readUInt16LE(26)&0x3fff,data.readUInt16LE(28)&0x3fff];
      }
      assert.deepEqual(medidas,[480,720],filename);
      assert.ok(!files.some(f=>f.equals(data)),filename+' repetida');
      files.push(data);
    }
  }
});
test('el servidor entrega el juego y no publica las tomas de trabajo',async t=>{
  const server=createServer();
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>server.close());
  const get=p=>fetch('http://127.0.0.1:'+server.address().port+p);
  const page=await get('/');
  assert.equal(page.status,200);
  const html=await page.text();
  assert(html.includes('id="recursos"'));
  assert(html.includes('<html lang="es-AR" data-servidor>'));
  assert(!html.includes('<script src='));
  assert.equal((await get('/work/tomas/takeramon.wav')).status,404);
  assert.equal((await get('/servidor/index.js')).status,404);
  assert.equal((await get('/assets/audio/mesa/vos-01.mp3')).status,404);
  assert.equal((await get('/assets/mazos/argentino/11b.webp?v=5')).status,404);
  assert.equal((await get('/assets/mazos/victoria/2b.webp')).status,404);
});
test('simulación determinista de reglas y turnos',()=>{
  const report=C.simulate(250,{seed:727,random:1});
  assert.deepEqual(report.errores,[]);assert.equal(report.partidas,250);
});
test('las señas de flor comunican el mismo valor que recibe la computadora',()=>{
  const m=table({players:4,flor:true},['1c 6b 5b','1e 3b 4b','5e 6e 7e','1o 7o 10c']);
  const v=M.view(m,0),ai=C.viewFor(m,0);
  assert.equal(v.signals[2].tantos,38);
  assert.equal(ai.partners[0].florVal,v.signals[2].tantos);
  assert.deepEqual(v.signals[2].bravas,['7e']);
  assert(!v.signals[1]&&!v.hands[1]);
});
test('las ocho mesas se desbloquean de a una y solo al ganar',()=>{
  const b=Club.empty();
  for(const {opts} of Club.stages){
    assert.equal(b.stage,opts.stage);
    const m={opts,cast:Gente.cast(opts),reviews:[],winner:1};
    assert.equal(new Set(m.cast).size,opts.players);
    Club.completed(b,m);assert.equal(b.stage,opts.stage);
    m.winner=0;Club.completed(b,m);Club.completed(b,m);
    assert.equal(b.stage,opts.stage+1);
  }
  assert.equal(b.wins,16);assert.equal(b.games,24);assert.equal(b.best,2);
  assert(Club.awards(b).at(-1)[2]);
  for(const c of C.DECK)assert.match(CardArt.face(c.n,c.p,true),/<svg/);
});
test('el repaso resuelve el abandono a cartas vistas en los dos sentidos',()=>{
  const pair=['1e 1b 7e','4c 5b 6c'];
  for(const win of [true,false]){
    const m=table({},win?pair:pair.slice().reverse());
    act(m,'mazo');
    assert.match(Repeticion.alternative(M.review(m)),win?/todavía podías ganar/:/el rival podía ganar/);
  }
});
test('guardar y reabrir conserva turno, cartas y cantos apilados',()=>{
  const m=table({players:4});
  act(m,'truco');act(m,'envido');
  const restored=JSON.parse(JSON.stringify(m));
  for(const game of [m,restored]){act(game,'quiero');act(game,'quiero')}
  assert.deepEqual(m.scores,restored.scores);
  assert.deepEqual(C.legal(m,C.actorOf(m)),C.legal(restored,C.actorOf(restored)));
  assert.deepEqual(M.view(m,0).hands,M.view(restored,0).hands);
});
test('la sala mantiene el Elo total y una recarga deshabilita el micrófono',()=>{
  const call=room(2);
  call(0,'voice',{enabled:true});
  assert.equal(call(1).voice[0],true);
  assert.equal(call(0,'poll',{resume:true}).voice[0],false);
  let r=call(0);
  for(let i=0;i<35&&!r.game.over;i++){
    const version=r.version;
    if(r.game.end){call(0,'ready',{version});r=call(1,'ready',{version})}
    else r=call(r.game.actor,'act',{action:{t:'mazo'},version});
  }
  assert(r.game.over);
  const rows=call(0,'ranking').rows;
  assert.equal(rows.length,2);
  assert.deepEqual(rows.map(r=>r.rating),[1012,988]);
});
test('manifiestos de ambiente y efectos completos',()=>{
  const files=[...TRUCO_SONIDOS.ambiente.map(a=>a.f),...Object.values(TRUCO_SONIDOS.sfx).flat()];
  for(const f of files)assert(recurso(TRUCO_SONIDOS.base+f).length>500,f);
});
test('el HTML portátil incluye solo el banco de juego, el cliente estático y las dos licencias',()=>{
  assert.deepEqual(Object.keys(banco).sort(),inventario());
  const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
  assert(html.includes('<html lang="es-AR">'));
  assert(html===compilar(),'El HTML no coincide con los fuentes. Ejecutá npm run build.');
  assert(!/<script\s+src=|<link rel="stylesheet"|url\(\.\.\//.test(html));
  for(const licencia of ['LICENSE','LICENCIA-ARTE.md']){
    assert(html.includes(fs.readFileSync(path.join(__dirname,'..',licencia),'utf8').replace(/\r\n/g,'\n')));
  }
  for(const [ruta,[tipo]] of Object.entries(banco)){
    const bytes=recurso(ruta);
    assert(bytes.length>0,ruta);
    if(tipo==='audio/mpeg')assert(bytes.toString('ascii',0,3)==='ID3'||(bytes.readUInt16BE(0)&0xffe0)===0xffe0,ruta);
  }
});
