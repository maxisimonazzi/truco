// Única frontera entre el motor y las mesas local y de red.
(function (root) {
'use strict';
const C = typeof module === 'undefined' ? root.TrucoCore : require('./motor');
const names = { envido:'Envido', real:'Real envido', falta:'Falta envido', truco:'Truco',
  retruco:'Retruco', vale4:'Vale cuatro', flor:'Flor', achico:'Me achico', contraflor:'Contraflor',
  resto:'Contraflor al resto', mazo:'Al mazo', quiero:'Quiero', noquiero:'No quiero' };
const ids = cards => cards.map(c => c.id);
const teamOf = s => s % 2;
function options(o = {}) {
  return {players:[2,4,6].includes(+o.players)?+o.players:2, target:+o.target===15?15:30,
    flor:o.flor===true, picaPica:o.picaPica!==false, skill:['facil','normal','dificil'].includes(o.skill)?o.skill:'normal'};
}
function stakes(m,h,p) {
  if (!p) return null;
  if (p.kind === 'truco') return {si:p.level+1, no:p.level};
  if (p.kind === 'envido') {
    const c = h.env.calls;
    const si = c.includes('falta') && C.faltaPts(m,0)!==C.faltaPts(m,1) ? 'partido' : C.envidoQuerido(c,C.faltaPts(m,0));
    return {si, no:C.envidoNoQuerido(c)};
  }
  if(p.stage==='resto') {
    const no = p.prev==='contraflor'?6:4;
    return {no,si:C.faltaPts(m,0)!==C.faltaPts(m,1)?'partido':Math.max(no,C.faltaPts(m,0))};
  }
  const f=C.RULES.florEscalera[p.stage];
  return {no:f.noq,si:f.q};
}
// Nunca enviar "m", el historial interno, las manos ajenas ni los modelos.
// seat = -1 es un espectador sin acceso a señas ni cartas privadas.
function view(m,seat,watch=false) {
  const h=C.currentHand(m), top=h.pend.at(-1), actor=C.actorOf(m);
  const own=m.deal.hands.find(item=>item.seats.includes(seat));
  const actions=seat===actor ? C.legal(m,seat) : [];
  const state={ n:m.n, seat, target:m.target, flor:m.florOn, scores:m.scores.slice(), winner:m.winner, over:m.over,
    no:m.handNo, pica:m.deal.kind==='pica', duel:m.deal.idx, seats:h.seats.slice(), mano:h.mano,
    actor,actions, top:top?{kind:top.kind,stage:top.stage,level:top.level,caller:top.caller}:null,
    stakes:stakes(m,h,top), value:1+h.truco, right:h.trucoTeam, env:h.env.calls.slice(), end:h.over,
    reason:h.reason, won:h.winner, pts:h.pts.slice(), folded:{...h.folded}, signals:{}, counts:[], hands:{},
    rounds:h.rounds.map(r=>({result:r.result,win:r.winSeat,plays:r.plays.map(p=>({seat:p.seat,id:p.card.id}))})),
    log:h.log.map(e=>({...e})), shown:{}, extraMazo: !!C.RULES.mazoEnvido && actions.some(a=>a.t==='mazo') && actions.some(a=>a.t==='envido') &&
      (top?.kind==='truco'||!h.seats.some(x=>x!==seat&&!h.folded[x]&&teamOf(x)===teamOf(seat))) };
  for (const part of m.deal.hands) for (const s of part.seats) {
    state.counts[s]=part.cards[s].length;
    if (s===seat||watch) state.hands[s]=ids(part.cards[s]);
  }
  if (own===h && !h.over && !h.folded[seat]) {
    for (const s of h.seats) if (s!==seat && teamOf(s)===teamOf(seat) && !h.folded[s]) {
      const sig=C.senas(m,h,s);
      state.signals[s]={bravas:ids(sig.bravas),flor:sig.flor,tantos:sig.flor?sig.florVal:sig.env};
    }
    if (top?.kind==='truco' && actions.some(a=>a.t==='envido')) state.envSeat=C.envidoSeat(m,h,seat);
  }
  if (h.over) for(const [s,cs] of Object.entries(C.shownCards(m,h))) state.shown[s]=ids(cs);
  return state;
}
function label(a,v) {
  if(v.top?.kind==='truco' && ['retruco','vale4'].includes(a.t)) return 'Quiero '+names[a.t].toLowerCase();
  if(v.top?.kind==='flor' && ['quiero','noquiero','achico'].includes(a.t))return 'Con flor '+names[a.t].toLowerCase();
  return names[a.t];
}
function hint(t,v) {
  const points=n=>n===1?'1 punto':n+' puntos';
  const give=n=>'El rival suma '+points(Math.min(n,v.target-v.scores[1-teamOf(v.seat)]))+'.';
  if(t==='mazo'){
    if(!v.top&&v.seats.some(x=>x!==v.seat&&teamOf(x)===teamOf(v.seat)&&!v.folded[x]))return 'Tu equipo sigue jugando.';
    if(v.extraMazo){
      if(v.scores[1-teamOf(v.seat)]===v.target-1)return give(1);
      if(v.flor&&!v.top)return 'El rival suma 2 puntos si nadie tiene flor.';
      return 'El rival suma 2 puntos, uno de truco y otro de envido.';
    }
    return give(v.stakes?.no??v.value);
  }
  if(!v.stakes)return '';
  if(t==='noquiero'||t==='achico')return give(v.stakes.no);
  if(t==='quiero')return v.stakes.si==='partido'?'Se juega el partido.':'Se juegan '+points(v.stakes.si)+'.';
  return '';
}
function callKey(v) {
  if(v.top.kind==='envido')return v.env.at(-1);
  if(v.top.kind==='truco')return C.TRUCO_CALL[v.top.level-1];
  return v.top.stage;
}
function called(v) {
  if(!v.top)return '';
  return v.top.kind==='envido'?v.env.map(k=>names[k]).join(' + '):names[callKey(v)];
}
// Al reanudar o recibir una mesa, solo importa la última intervención.
// Un canto anterior puede seguir pendiente por debajo de otro ya resuelto.
function pendingCall(v,spoken=v.log.findLast(e=>e.k==='say')) {
  if(!v.top||v.end||spoken?.seat!==v.top.caller)return null;
  return spoken.key===callKey(v)?spoken:null;
}
// Se conserva solo localmente para el análisis al terminar la partida.
function review(m) {
  const h=C.currentHand(m);
  return {no:m.handNo,duel:m.deal.kind==='pica'?m.deal.idx+1:0,mano:h.mano,seats:h.seats,
    hands:Object.fromEntries(h.seats.map(s=>[s,ids(h.orig[s])])),scores:m.scores.slice(),pts:h.pts.slice(),
    won:h.winner,reason:h.reason,bluffs:h.aiBluff.map(b=>({...b})),log:h.log.slice(),
    choices:h.hist.map(x=>({...x}))};
}
const api={view,options,label,hint,called,pendingCall,names,review};
if(typeof module!=='undefined') module.exports=api;
else root.Mesa=api;
})(globalThis);
