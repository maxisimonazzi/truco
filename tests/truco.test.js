'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const C=require('../src/motor'),M=require('../src/mesa');
global.window=global;
require('../src/cartas');
require('../assets/mazos/mazos');
require('../assets/dorsos/dorsos');
require('../assets/audio/sonidos');
require('../assets/audio/voces/voces');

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
