'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const banco=require('../herramientas/publicar.cjs').leerBanco();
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
test('se respeta la primera carta del último compañero activo',()=>{
  const m=table({players:4});const h=C.currentHand(m);
  for(let s=0;s<3;s++)act(m,'play',h.cards[s][0].id);
  act(m,'truco');assert(!C.legal(m,0).some(a=>C.ENV_CALLS.includes(a.t)));
});
test('en un duelo el mazo con envido abierto cede dos, el no quiero cede uno',()=>{
  let m=table();act(m,'mazo');assert.deepEqual(m.scores,[0,2]);
  m=table();act(m,'truco');act(m,'noquiero');assert.deepEqual(m.scores,[1,0]);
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
test('las siete voces tienen cantos, tantos y archivos reproducibles',()=>{
  Sonido.configure({voces:true,charla:'mesa'},false);
  const v={scores:[0,0],target:15};
  assert.equal(Object.keys(TOMAS_NUEVAS).length,7);
  for(const [id,clips] of Object.entries(TOMAS_NUEVAS)){
    for(const key of [...Object.keys(M.names),'buenas','conflorquiero','conflornoquiero','primero']){
      assert(clips[key]?.length,id+' '+key);
    }
    for(const a of Object.values(clips))for(const c of a)assert(recurso(c.src).length>800);
    for(const key of ['vale4','retruco'])for(const subida of [true,false]){
      const sel=Sonido.line(Gente.players[id],{key,subida},v);
      assert.equal(/\bquiero\b/i.test(sel.text),subida,id+key);
      assert(sel.clips[0].src);
    }
    for(const n of [0,1,2,3,4,5,6,7,...Array.from({length:19},(_,i)=>i+20)]){
      assert(Sonido.line(Gente.players[id],{key:'decl',n},v).clips[0]?.src,id+n);
    }
  }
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
  assert.equal((await get('/assets/mazos/clasicas/2b.webp')).status,404);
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
  for(const f of files)assert(fs.statSync(path.join(__dirname,'..',TRUCO_SONIDOS.base,f)).size>500,f);
});
