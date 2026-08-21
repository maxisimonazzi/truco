/* =========================================================================
   NÚCLEO DEL TRUCO — reglas, IA y simulador. No toca el DOM: corre igual en
   el navegador y en Node (el simulador lo usa para jugar compu contra compu).
   ========================================================================= */
(function (root) {
'use strict';

// ---------- Reglas (convenciones elegidas) ----------
const RULES = {
  // Puntaje del reglamento de la Asociación Argentina de Truco (ASART). Envido querido: se suman
  // (envido 2, real envido 3). No querido: lo que valía lo querido hasta el canto anterior, o 1 si
  // hubo un solo canto (E-E = 2, E-E-R = 4, E-E-R-F = 7). Falta envido: ver faltaPts.
  mazoEnvido: 1,           // un tanto adicional si el equipo que se retira todavía podía abrir el envido
  pardaSale: 'mismo',      // tras una parda sale el mismo que salió en esa baza
  // Flor: sola vale 3 por flor. Flor contra flor es una escalera donde no querer paga lo que valía
  // el escalón anterior: flor (no querida 3 al primero, querida 4), contraflor (4 / 6) y
  // contraflor al resto (no querida 6, o 4 si vino directo después de la flor; querida el resto,
  // que nunca vale menos que no quererla).
  florSola: 3,
  florEscalera: { flor: { noq: 3, q: 4 }, contraflor: { noq: 4, q: 6 }, resto: { noqTrasFlor: 4, noqTrasContra: 6 } },
  // Pica pica (6 jugadores, ASART 10.2): redondas hasta que alguien llega a 5; la mano siguiente ya
  // es de pica pica y desde ahí se alterna con una redonda hasta que alguien llega a 25 (10 buenas);
  // de nuevo todas redondas.
  pica: { 30: [5, 24], 15: [3, 12] },
  picaFalta: 6             // en el pica pica la falta envido (y la contraflor al resto) vale 6 en total
};

// ---------- Azar reproducible ----------
let rng = Math.random;
function seedRng(seed) {
  if (seed == null) { rng = Math.random; return; }
  let a = seed >>> 0;
  rng = function () {
    a = (a + 0x6D2B79F5) >>> 0; let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const R = () => rng();
const pick = a => a[Math.floor(R() * a.length)];
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
const sigmoid = x => 1 / (1 + Math.exp(-x));
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function gauss() { return (R() + R() + R() + R() - 2) * 0.866; }

// ---------- Mazo ----------
const PALOS = ['espada', 'basto', 'oro', 'copa'];
const NUMS = [1, 2, 3, 4, 5, 6, 7, 10, 11, 12];
function rankOf(n, p) {
  if (n === 1 && p === 'espada') return 14;
  if (n === 1 && p === 'basto') return 13;
  if (n === 7 && p === 'espada') return 12;
  if (n === 7 && p === 'oro') return 11;
  return { 3: 10, 2: 9, 1: 8, 12: 7, 11: 6, 10: 5, 7: 4, 6: 3, 5: 2, 4: 1 }[n];
}
const DECK = [], CARD = {};
for (const p of PALOS) for (const n of NUMS) {
  const c = { id: n + p[0], n, p, rank: rankOf(n, p), env: n <= 7 ? n : 0 };
  DECK.push(c); CARD[c.id] = c;
}
function cardName(c) {
  if (typeof c === 'string') c = CARD[c];
  if (c.id === '1e') return 'el ancho de espada';
  if (c.id === '1b') return 'el ancho de basto';
  return 'el ' + c.n + ' de ' + c.p;
}
function envidoOf(cs) {
  let best = 0;
  for (let i = 0; i < cs.length; i++) {
    if (cs[i].env > best) best = cs[i].env;
    for (let j = i + 1; j < cs.length; j++) if (cs[i].p === cs[j].p) { const v = 20 + cs[i].env + cs[j].env; if (v > best) best = v; }
  }
  return best;
}
const isFlor = cs => cs.length === 3 && cs[0].p === cs[1].p && cs[1].p === cs[2].p;
const florOf = cs => 20 + cs[0].env + cs[1].env + cs[2].env;
// fuerza aproximada de una mano para el truco (0 .. 2.7)
const RW = [0, .02, .05, .1, .15, .2, .25, .3, .4, .5, .6, .72, .8, .9, 1];
function strength(cs) { let s = 0; for (const c of cs) s += RW[c.rank]; return s; }

// ---------- Cantos ----------
const TRUCO_PTS = [1, 2, 3, 4];
const TRUCO_CALL = ['truco', 'retruco', 'vale4'];   // TRUCO_CALL[l] propone el nivel l+1
const ENV_CALLS = ['envido', 'real', 'falta'];
const E_VAL = { envido: 2, real: 3 };
function envidoRaises(calls) {
  const has = t => calls.indexOf(t) >= 0;
  const nEnv = calls.filter(c => c === 'envido').length;
  const r = [];
  if (!has('real') && !has('falta') && nEnv < 2) r.push('envido');
  if (!has('real') && !has('falta')) r.push('real');
  if (!has('falta')) r.push('falta');
  return r;
}
function envidoQuerido(calls, falta) {
  if (calls.indexOf('falta') >= 0) return falta;
  let s = 0; for (const c of calls) s += E_VAL[c]; return s;
}
function envidoNoQuerido(calls) {
  if (calls.length <= 1) return 1;
  let s = 0; for (const c of calls.slice(0, -1)) s += E_VAL[c]; return s;
}
function envidoLabel(calls) {
  return calls.map(c => c === 'envido' ? 'envido' : c === 'real' ? 'real envido' : 'falta envido').join(' + ');
}
// Puntos de la falta envido (o contraflor al resto) para el equipo t si la gana. A 30, si los dos
// están en las malas (15 o menos) la falta gana la partida; si alguno entró en las buenas (16 o
// más), vale lo que le falta al que va ganando para llegar a 30, la gane quien la gane. A 15 no hay
// malas ni buenas: lo que le falta al que va ganando. En los duelos del pica pica vale 6.
function faltaPts(m, t) {
  if (m.deal && m.deal.kind === 'pica') return RULES.picaFalta;
  const lead = Math.max(m.scores[0], m.scores[1]);
  return m.target === 30 && lead <= 15 && t != null ? m.target - m.scores[t] : m.target - lead;
}

const team = s => s & 1;

// ---------- Partida ----------
function newModel() { return { envCalls: 0, envBluff: 0, truCalls: 0, truBluff: 0, truFaced: 0, truFold: 0, envFaced: 0, envFold: 0 }; }
function newMatch(o) {
  o = o || {};
  const n = [2, 4, 6].indexOf(o.players) >= 0 ? o.players : 2;
  const m = {
    n, target: o.target === 15 ? 15 : 30, florOn: !!o.flor,
    picaOn: n === 6 && o.picaPica !== false,
    human: o.human == null ? 0 : o.human,          // -1: compu contra compu
    skill: o.skill || 'normal', skills: o.skills || null,
    scores: [0, 0], mano: o.mano != null ? o.mano : Math.floor(R() * n),
    handNo: 0, deal: null, over: false, winner: null, ev: [],
    models: [newModel(), newModel()],               // models[t]: lo que se aprendió del estilo del equipo t
    self: [{ bluffs: 0, wins: 0 }, { bluffs: 0, wins: 0 }],
    pers: {}
  };
  for (let s = 0; s < n; s++) {
    const base = { agg: 0.85 + R() * 0.3, bluff: 0.75 + R() * 0.5 };
    m.pers[s] = Object.assign(base, o.personas?.[s]);
  }
  if (o.model0) Object.assign(m.models[0], o.model0);
  if (o.self1) Object.assign(m.self[1], o.self1);
  return m;
}
function emit(m, e) { m.ev.push(e); const h = currentHand(m); if (h) h.log.push(e); }
function say(m, seat, key, text, extra) { emit(m, Object.assign({ k: 'say', seat, key, text }, extra || {})); }
function currentHand(m) { return m.deal ? m.deal.hands[m.deal.idx] : null; }

function inPicaWindow(m) {
  const w = RULES.pica[m.target], hi = Math.max(m.scores[0], m.scores[1]);
  return m.picaOn && hi >= w[0] && hi <= w[1];
}
function isPicaDeal(m) {
  if (!inPicaWindow(m)) return false;
  const prev = m.deal;               // la primera dentro de la ventana es pica pica; después alternan
  return !(prev && prev.inWin && prev.kind === 'pica');
}
function startDeal(m) {
  if (m.over) return;
  if (m.handNo > 0) m.mano = (m.mano + 1) % m.n;
  m.handNo++;
  const deck = shuffle(DECK.slice());
  const cards = {};
  for (let r = 0; r < 3; r++) for (let i = 0; i < m.n; i++) { const s = (m.mano + i) % m.n; (cards[s] = cards[s] || []).push(deck.pop()); }
  const order = []; for (let i = 0; i < m.n; i++) order.push((m.mano + i) % m.n);
  const pica = isPicaDeal(m), inWin = inPicaWindow(m);
  let hands;
  if (pica) { hands = []; for (let i = 0; i < 3; i++) hands.push(newHand(m, [order[i], (order[i] + 3) % 6], cards)); }
  else hands = [newHand(m, order, cards)];
  m.deal = { kind: pica ? 'pica' : 'redondo', no: m.handNo, mano: m.mano, cards, hands, idx: 0, inWin };
  emit(m, { k: 'deal', no: m.handNo, mano: m.mano, kind: m.deal.kind });
  if (pica) emit(m, { k: 'duel', idx: 0, seats: hands[0].seats.slice() });
}
function newHand(m, seats, cards) {
  const h = {
    seats: seats.slice(), mano: seats[0], orig: {}, cards: {},
    rounds: [{ leader: seats[0], plays: [], result: undefined, winSeat: null }],
    turn: seats[0], truco: 0, trucoTeam: null, pend: [],
    env: { status: 'open', calls: [], info: {}, result: null },
    flor: { holders: [], sung: {}, status: 'none', result: null, shown: {}, first: null },
    over: false, winner: null, reason: null, pts: [0, 0], log: [], hist: [], acted: {}, aiBluff: [],
    folded: {}, foldedAt: {}          // los que se fueron al mazo (y en qué baza), si sus compañeros siguen
  };
  for (const s of seats) {
    h.orig[s] = cards[s].slice(); h.cards[s] = cards[s].slice();
    if (m.florOn && isFlor(cards[s])) h.flor.holders.push(s);
  }
  return h;
}
// Pasa a la próxima mano (o al próximo duelo del pica pica)
function nextStep(m) {
  if (m.over) return 'over';
  const d = m.deal;
  if (d && d.idx < d.hands.length - 1) { d.idx++; emit(m, { k: 'duel', idx: d.idx, seats: d.hands[d.idx].seats.slice() }); return 'duel'; }
  startDeal(m); return 'deal';
}

// ---------- Utilidades de la mano ----------
const curRound = h => h.rounds[h.rounds.length - 1];
// El siguiente en la ronda, salteando a los que se fueron al mazo
function nextSeat(h, s) {
  let i = h.seats.indexOf(s);
  for (let k = 0; k < h.seats.length; k++) { i = (i + 1) % h.seats.length; if (!h.folded[h.seats[i]]) return h.seats[i]; }
  return s;
}
const firstActive = (h, s) => h.folded[s] ? nextSeat(h, s) : s;
// La baza está completa cuando tiraron todos los que siguen en la mano
const roundDone = (h, r) => h.seats.every(x => h.folded[x] || r.plays.some(p => p.seat === x));
const playedFirst = (h, s) => h.rounds[0].plays.some(p => p.seat === s);
const florPending = (m, h, s) => m.florOn && h.flor.holders.indexOf(s) >= 0 && !h.flor.sung[s];
function actorOf(m) {
  const h = currentHand(m);
  if (!h || h.over || m.over) return null;
  return h.pend.length ? h.pend[h.pend.length - 1].responder : h.turn;
}
function canStartEnvido(m, h, s) {
  return h.env.status === 'open' && h.rounds.length === 1 && h.truco === 0 && !playedFirst(h, s) &&
    !(m.florOn && h.flor.holders.indexOf(s) >= 0);
}
// El capitán pulsa el botón, pero canta un compañero habilitado. El truco
// pendiente sigue a nombre del capitán una vez resuelto el envido.
function envidoSeat(m, h, s) {
  if (canStartEnvido(m, h, s)) return s;
  return h.seats.find(x => team(x) === team(s) && !h.folded[x] && canStartEnvido(m,h,x));
}
// Quién contesta un canto por el equipo t: si el humano está en ese equipo (y no se fue al mazo),
// decide él; si no, el pie del equipo (el último en tirar) entre los que siguen en la mano.
function responderFor(m, h, t) {
  if (m.human >= 0 && team(m.human) === t && h.seats.indexOf(m.human) >= 0 && !h.folded[m.human]) return m.human;
  for (let i = h.seats.length - 1; i >= 0; i--) if (team(h.seats[i]) === t && !h.folded[h.seats[i]]) return h.seats[i];
  return h.seats[0];
}
function florResponder(m, h, t) {
  const holders = h.seats.filter(x => team(x) === t && h.flor.holders.indexOf(x) >= 0 && !h.folded[x]);
  if (m.human >= 0 && holders.indexOf(m.human) >= 0) return m.human;
  return holders.length ? holders[0] : responderFor(m, h, t);
}

// ---------- Acciones legales ----------
function legal(m, s) {
  const h = currentHand(m);
  if (!h || h.over || m.over || s == null || h.folded[s]) return [];
  const top = h.pend[h.pend.length - 1];
  const A = [];
  if (top) {
    if (top.responder !== s) return A;
    if (top.kind !== 'flor' && florPending(m, h, s)) return [{ t: 'flor' }];
    if (top.kind === 'truco') {
      A.push({ t: 'quiero' }, { t: 'noquiero' });
      if (top.level < 3) A.push({ t: TRUCO_CALL[top.level] });
      if (top.level === 1 && envidoSeat(m, h, s) != null) for (const e of ENV_CALLS) A.push({ t: e });
      A.push({ t: 'mazo' });
    } else if (top.kind === 'envido') {
      A.push({ t: 'quiero' }, { t: 'noquiero' });
      for (const e of envidoRaises(h.env.calls)) A.push({ t: e });
    } else if (top.kind === 'flor') {
      if (top.stage === 'flor') A.push({ t: 'quiero' }, { t: 'achico' }, { t: 'contraflor' }, { t: 'resto' });
      else if (top.stage === 'contraflor') A.push({ t: 'quiero' }, { t: 'achico' }, { t: 'resto' });
      else A.push({ t: 'quiero' }, { t: 'noquiero' });
    }
    return A;
  }
  if (s !== h.turn) return A;
  if (florPending(m, h, s)) return [{ t: 'flor' }];
  for (const c of h.cards[s]) A.push({ t: 'play', c: c.id });
  if (canStartEnvido(m, h, s)) for (const e of ENV_CALLS) A.push({ t: e });
  if (h.truco < 3 && (h.trucoTeam === null || h.trucoTeam === team(s))) A.push({ t: TRUCO_CALL[h.truco] });
  A.push({ t: 'mazo' });
  return A;
}
const sameAction = (a, b) => a.t === b.t && (a.t !== 'play' || a.c === b.c);

// ---------- Aplicar una acción ----------
const SAY = {
  truco: '¡Truco!', retruco: '¡Quiero retruco!', vale4: '¡Quiero vale cuatro!',
  quiero: '¡Quiero!', noquiero: 'No quiero', envido: 'Envido', real: 'Real envido', falta: 'Falta envido',
  flor: '¡Flor!', contraflor: '¡Contraflor!', resto: '¡Contraflor al resto!', achico: 'Con flor me achico',
  mazo: 'Me voy al mazo'
};
function act(m, a) {
  const h = currentHand(m);
  if (!h || h.over || m.over) throw new Error('No hay una mano en juego');
  const actor = actorOf(m);
  if (!legal(m, actor).some(x => sameAction(x, a))) throw new Error('Acción ilegal ' + JSON.stringify(a) + ' del asiento ' + actor);
  const top = h.pend[h.pend.length - 1] || null;
  const s = top?.kind === 'truco' && ENV_CALLS.includes(a.t) ? envidoSeat(m,h,actor) : actor;
  const rec = { seat: s, t: a.t, c: a.c, to: top ? top.kind : null, stage: top ? top.stage : null, lvl: top ? top.level : null, round: h.rounds.length - 1 };
  if (a.t === 'play') rec.envAvail = canStartEnvido(m, h, s);
  if (ENV_CALLS.indexOf(a.t) >= 0) rec.raise = !!(top && top.kind === 'envido');
  h.hist.push(rec);
  h.acted[s] = true;
  const T = team(s);
  switch (a.t) {
    case 'play': {
      const card = CARD[a.c];
      h.cards[s] = h.cards[s].filter(c => c.id !== a.c);
      const r = curRound(h);
      r.plays.push({ seat: s, card });
      emit(m, { k: 'play', seat: s, card: a.c, round: h.rounds.length - 1 });
      if (roundDone(h, r)) resolveRound(m, h);
      else h.turn = nextSeat(h, s);
      break;
    }
    case 'truco': case 'retruco': case 'vale4': {
      const lvl = TRUCO_CALL.indexOf(a.t) + 1;
      if (top && top.kind === 'truco') { resolveBluff(m, h, top, false); h.truco = top.level; h.trucoTeam = T; h.pend.pop(); closeEnvido(h); }
      h.pend.push({ kind: 'truco', level: lvl, caller: s, callerTeam: T, responder: responderFor(m, h, 1 - T) });
      say(m, s, a.t, lvl > 1 && !top ? (lvl === 2 ? '¡Retruco!' : '¡Vale cuatro!') : SAY[a.t], { subida: top?.kind === 'truco' });
      if (h.rounds.length === 1) autoFlores(m, h, false);
      break;
    }
    case 'quiero': {
      h.pend.pop();
      if (top.kind !== 'flor') resolveBluff(m, h, top, false);
      if (top.kind === 'truco') { h.truco = top.level; h.trucoTeam = T; closeEnvido(h); say(m, s, 'quiero', SAY.quiero); }
      else if (top.kind === 'envido') { say(m, s, 'quiero', SAY.quiero); resolveEnvido(m, h); }
      else { say(m, s, 'conflorquiero', 'Con flor quiero'); resolveFlor(m, h, top); }
      break;
    }
    case 'noquiero': {
      h.pend.pop();
      if (top.kind === 'flor') { say(m, s, 'noquiero', 'Con flor no quiero'); florNoQuiero(m, h, top); break; }
      say(m, s, 'noquiero', SAY.noquiero);
      resolveBluff(m, h, top, true);
      if (top.kind === 'truco') finishHand(m, h, top.callerTeam, 'noquiero', TRUCO_PTS[top.level - 1]);
      else {
        const pts = envidoNoQuerido(h.env.calls);
        h.env.status = 'done'; h.env.result = { team: top.callerTeam, pts, querido: false, calls: h.env.calls.slice() };
        h.env.result.real = award(m, h, top.callerTeam, pts, 'envido');
      }
      break;
    }
    case 'envido': case 'real': case 'falta': {
      if (top && top.kind === 'envido') {
        resolveBluff(m, h, top, false);
        h.env.calls.push(a.t); top.caller = s; top.callerTeam = T; top.responder = responderFor(m, h, 1 - T);
        say(m, s, a.t, SAY[a.t]);
      } else {
        h.env.calls = [a.t]; h.env.status = 'cantado';
        h.pend.push({ kind: 'envido', caller: s, callerTeam: T, responder: responderFor(m, h, 1 - T) });
        say(m, s, a.t, top && top.kind === 'truco' ? 'El envido está primero: ' + SAY[a.t].toLowerCase() : SAY[a.t]);
        autoFlores(m, h, false);        // la flor está primero: si alguien tiene, anula el envido
      }
      break;
    }
    case 'flor': {
      singFlor(m, h, s);
      autoFlores(m, h, false);
      break;
    }
    case 'achico': {
      h.pend.pop(); say(m, s, 'achico', SAY.achico);
      florNoQuiero(m, h, top);
      break;
    }
    case 'contraflor': case 'resto': {
      h.pend.pop(); say(m, s, a.t, SAY[a.t]);
      h.pend.push({ kind: 'flor', stage: a.t, prev: top.stage, caller: s, callerTeam: T, responder: florResponder(m, h, 1 - T) });
      break;
    }
    case 'mazo': {
      const asAnswer = top && top.kind === 'truco';
      say(m, s, 'mazo', SAY.mazo);
      const er = h.env.result, fr = h.flor.result;
      if (er && er.querido && er.seat === s) emit(m, { k: 'muestra', seat: s, que: 'tantos', v: er.v });
      if (fr && fr.team === T && h.flor.sung[s]) emit(m, { k: 'muestra', seat: s, que: 'flor', v: florOf(h.orig[s]) });
      // ASART 8.3: en equipos el que se va deja de jugar, pero sus compañeros siguen defendiendo la
      // mano. Contestar un truco yéndose al mazo es un «no quiero» de todo el equipo.
      if (!asAnswer && h.seats.some(x => x !== s && team(x) === T && !h.folded[x])) {
        h.folded[s] = true; h.foldedAt[s] = h.rounds.length - 1; h.cards[s] = [];
        emit(m, { k: 'fold', seat: s });
        const r = curRound(h);
        if (h.rounds.length === 1) autoFlores(m, h, false);
        if (m.over) break;
        if (roundDone(h, r)) resolveRound(m, h);
        else h.turn = nextSeat(h, s);
        break;
      }
      if (h.rounds.length === 1) autoFlores(m, h, true);
      if (m.over) break;
      // El envido puede seguir abierto para el rival cuando el equipo que se
      // retira ya tiró. La flor obligatoria, si la hubo, acaba de cerrarlo.
      h.mazoEnvido = !!RULES.mazoEnvido && envidoSeat(m, h, s) != null;
      let pts;
      if (asAnswer) { h.pend.pop(); resolveBluff(m, h, top, true); pts = TRUCO_PTS[top.level - 1]; }
      else pts = TRUCO_PTS[h.truco];
      if (h.mazoEnvido) h.mazoEnvidoReal = award(m, h, 1 - T, RULES.mazoEnvido, 'envido', { mazo: true });
      finishHand(m, h, 1 - T, 'mazo', pts);
      break;
    }
    default: throw new Error('Acción desconocida ' + a.t);
  }
}
function closeEnvido(h) { if (h.env.status === 'open') h.env.status = 'closed'; }
function singFlor(m, h, s) {
  h.flor.sung[s] = true; h.acted[s] = true;
  if (h.flor.first == null) h.flor.first = s;
  say(m, s, 'flor', SAY.flor);
}
// La flor es obligatoria: ante cualquier canto (o mazo) en primera se cantan todas las
// que falten, en orden desde la mano. Anula el envido y abre (o resuelve) el lance de flor.
function autoFlores(m, h, quick) {
  for (const x of h.seats) if (florPending(m, h, x)) singFlor(m, h, x);
  h.flor.swept = true;
  if (h.flor.first == null || h.flor.status !== 'none') return;
  const top = h.pend[h.pend.length - 1];
  if (top && top.kind === 'envido') { h.pend.pop(); h.env.annulled = true; emit(m, { k: 'info', text: 'La flor anula el envido' }); }
  if (h.env.status === 'open' || h.env.status === 'cantado') h.env.status = 'closed';
  const cnt = florCount(h), tA = team(h.flor.first), tB = 1 - tA;
  if (!cnt[tB]) {
    h.flor.status = 'done';
    const pts = RULES.florSola * cnt[tA];
    h.flor.result = { team: tA, pts, how: 'sola' };
    h.flor.result.real = award(m, h, tA, pts, 'flor');
  } else if (quick) {
    const w = declare(m, h, x => h.flor.holders.indexOf(x) >= 0, x => florOf(h.orig[x]), ' de flor', h.flor.shown);
    const pts = RULES.florEscalera.flor.q;          // al irse al mazo con flores de los dos lados, se comparan
    h.flor.status = 'done'; h.flor.result = { team: team(w.seat), pts, how: 'mazo', seat: w.seat, v: w.v };
    h.flor.result.real = award(m, h, team(w.seat), pts, 'flor');
  } else {
    h.flor.status = 'contest';
    h.pend.push({ kind: 'flor', stage: 'flor', caller: h.flor.first, callerTeam: tA, responder: florResponder(m, h, tB) });
  }
}
function florCount(h) { const c = [0, 0]; for (const x of h.flor.holders) c[team(x)]++; return c; }
function resolveBluff(m, h, top, won) {
  const b = h.aiBluff.find(x => x.seat === top.caller && x.kind === top.kind && !x.done);
  if (b) { b.done = true; b.won = won; if (won) m.self[team(b.seat)].wins++; }
}

function resolveRound(m, h) {
  const r = curRound(h);
  let max = -1; for (const p of r.plays) if (p.card.rank > max) max = p.card.rank;
  const tops = r.plays.filter(p => p.card.rank === max);
  const teams = new Set(tops.map(p => team(p.seat)));
  if (teams.size === 1) { r.result = team(tops[0].seat); r.winSeat = tops[0].seat; }
  else { r.result = 'P'; r.winSeat = null; }
  emit(m, { k: 'round', idx: h.rounds.length - 1, result: r.result, winSeat: r.winSeat });
  if (h.rounds.length === 1) closeEnvido(h);
  const w = handWinner(h.rounds.map(x => x.result).filter(x => x !== undefined), team(h.mano));
  if (w !== null) return finishHand(m, h, w, 'bazas', TRUCO_PTS[h.truco]);
  const leader = firstActive(h, r.result === 'P' ? (RULES.pardaSale === 'mano' ? h.mano : r.leader) : r.winSeat);
  h.rounds.push({ leader, plays: [], result: undefined, winSeat: null });
  h.turn = leader;
}
// Resultado de la mano según las bazas jugadas ('P' = parda). null si sigue.
function handWinner(res, manoTeam) {
  const w = [0, 0]; for (const x of res) if (x !== 'P') w[x]++;
  if (w[0] >= 2) return 0; if (w[1] >= 2) return 1;
  if (res.length >= 2) {
    if (res[0] === 'P' && res[1] !== 'P') return res[1];
    if (res[0] !== 'P' && res[1] === 'P') return res[0];
  }
  if (res.length === 3) {
    if (res[0] === 'P' && res[1] === 'P') return res[2] === 'P' ? manoTeam : res[2];
    return res[2] === 'P' ? res[0] : res[2];
  }
  return null;
}
function finishHand(m, h, t, reason, pts) {
  if (h.over) return;
  h.over = true; h.winner = t; h.reason = reason; h.pend = []; h.endPts = pts;
  h.endReal = award(m, h, t, pts, 'truco');
  emit(m, { k: 'handEnd', winner: t, reason, pts, truco: h.truco });
  learnFromHand(m, h);
}
// Suma puntos con tope en la meta; si alguien llega, la partida termina en el acto.
function award(m, h, t, pts, why, extra) {
  if (m.over || !(pts > 0)) return 0;
  const real = Math.min(pts, m.target - m.scores[t]);
  m.scores[t] += real; h.pts[t] += real;
  emit(m, Object.assign({ k: 'pts', team: t, pts: real, nominal: pts, why, scores: m.scores.slice() }, extra));
  if (m.scores[t] >= m.target) {
    m.over = true; m.winner = t;
    if (!h.over) { h.over = true; h.reason = 'fin'; h.pend = []; learnFromHand(m, h); }
    emit(m, { k: 'gameEnd', winner: t, scores: m.scores.slice() });
  }
  return real;
}
// Declaración de tantos (o de flor) desde la mano: habla el primero del equipo que va
// perdiendo que todavía no habló; "N son mejores" si lo supera, si no "Son buenas".
function declare(m, h, part, val, suffix, info) {
  const order = h.seats.filter(x => part(x) && !h.folded[x]), pos = x => h.seats.indexOf(x);
  let best = { seat: order[0], v: val(order[0]) };
  const spoke = {}; spoke[best.seat] = true;
  const flor = !!suffix;
  say(m, best.seat, 'decl', 'Tengo ' + best.v + suffix, { n: best.v, tipo: 'tengo', flor }); info[best.seat] = { eq: best.v };
  let lastBeat = false;
  for (;;) {
    const lose = 1 - team(best.seat);
    const p = order.find(x => team(x) === lose && !spoke[x]);
    if (p == null) break;
    spoke[p] = true;
    const v = val(p);
    if (v > best.v || (v === best.v && pos(p) < pos(best.seat))) {
      say(m, p, 'decl', v + (flor ? ' de flor, son mejores' : ' son mejores'), { n: v, tipo: 'mejores', flor }); info[p] = { eq: v }; best = { seat: p, v }; lastBeat = true;
    } else {
      say(m, p, 'buenas', 'Son buenas'); info[p] = pos(p) < pos(best.seat) ? { lt: best.v } : { le: best.v }; lastBeat = false;
    }
  }
  if (lastBeat) {  // el que quedó abajo lo reconoce
    const loser = order.find(x => team(x) !== team(best.seat));
    if (loser != null) say(m, loser, 'buenas', 'Son buenas');
  }
  return best;
}
function resolveEnvido(m, h) {
  const best = declare(m, h, () => true, x => envidoOf(h.orig[x]), '', h.env.info);
  const wt = team(best.seat);
  const pts = envidoQuerido(h.env.calls, faltaPts(m, wt));
  h.env.status = 'done';
  h.env.result = { team: wt, seat: best.seat, v: best.v, pts, querido: true, calls: h.env.calls.slice() };
  h.env.result.real = award(m, h, wt, pts, 'envido');
}
function florNoQueridaPts(h, top) {
  const E = RULES.florEscalera;
  if (top.stage === 'flor') return E.flor.noq;
  if (top.stage === 'contraflor') return E.contraflor.noq;
  return top.prev === 'contraflor' ? E.resto.noqTrasContra : E.resto.noqTrasFlor;
}
function resolveFlor(m, h, top) {
  const best = declare(m, h, x => h.flor.holders.indexOf(x) >= 0, x => florOf(h.orig[x]), ' de flor', h.flor.shown);
  const t = team(best.seat), E = RULES.florEscalera;
  const pts = top.stage === 'flor' ? E.flor.q : top.stage === 'contraflor' ? E.contraflor.q : Math.max(faltaPts(m, t), florNoQueridaPts(h, top));
  h.flor.status = 'done'; h.flor.result = { team: t, pts, how: top.stage, seat: best.seat, v: best.v };
  h.flor.result.real = award(m, h, t, pts, 'flor');
}
function florNoQuiero(m, h, top) {
  const t = top.callerTeam, pts = florNoQueridaPts(h, top);
  h.flor.status = 'done'; h.flor.result = { team: t, pts, how: top.stage + '-noquiero', prev: top.prev };
  h.flor.result.real = award(m, h, t, pts, 'flor');
}

// ---------- Lo que ve cada jugador (la IA no mira cartas ajenas) ----------
function viewFor(m, s) {
  const h = currentHand(m);
  const top = h.pend[h.pend.length - 1] || null;
  const partners = h.seats.filter(x => x !== s && team(x) === team(s)).map(x => senas(m, h, x));
  const seen = [];
  if (m.deal.kind === 'pica') for (let i = 0; i < m.deal.idx; i++) { const d = m.deal.hands[i]; for (const x of d.seats) for (const c of publicCards(m, d, x)) seen.push(c); }
  return {
    seat: s, team: team(s), n: m.n, seats: h.seats.slice(), mano: h.mano, kind: m.deal.kind, folded: Object.assign({}, h.folded),
    my: h.cards[s].slice(), myOrig: h.orig[s].slice(),
    rounds: h.rounds.map(r => ({ leader: r.leader, plays: r.plays.slice(), result: r.result, winSeat: r.winSeat })),
    turn: h.turn, truco: h.truco, trucoTeam: h.trucoTeam,
    pend: top && { kind: top.kind, level: top.level, stage: top.stage, prev: top.prev, caller: top.caller, callerTeam: top.callerTeam },
    env: { status: h.env.status, calls: h.env.calls.slice(), info: Object.assign({}, h.env.info) },
    florOn: m.florOn, florSung: Object.assign({}, h.flor.sung), florStatus: h.flor.status, florSwept: !!h.flor.swept,
    florShown: Object.assign({}, h.flor.shown),
    acted: Object.assign({}, h.acted), hist: h.hist.slice(),
    scores: m.scores.slice(), target: m.target, partners, seen
  };
}
// Señas del compañero: envido, flor y cartas bravas (del 3 para arriba)
function senas(m, h, x) {
  const f = m.florOn && isFlor(h.orig[x]);
  return { seat: x, env: envidoOf(h.orig[x]), flor: f, florVal: f ? florOf(h.orig[x]) : 0, bravas: h.orig[x].filter(c => c.rank >= 10) };
}

// ---------- Aprendizaje: estilo del rival y éxito de las mentiras propias ----------
// Cartas con las que se forman los tantos (las dos del mismo palo, o la más alta si no hay).
function envidoCards(cs) {
  let best = { v: -1, cards: [] };
  for (let i = 0; i < cs.length; i++) {
    if (cs[i].env > best.v) best = { v: cs[i].env, cards: [cs[i]] };
    for (let j = i + 1; j < cs.length; j++) if (cs[i].p === cs[j].p) {
      const v = 20 + cs[i].env + cs[j].env;
      if (v > best.v) best = { v, cards: [cs[i], cs[j]] };
    }
  }
  return best.cards;
}
// Como en el reglamento: al terminar la mano el que ganó el envido muestra los tantos y se muestran
// las flores del lado que cobró la flor. Las demás cartas no jugadas quedan tapadas (no se descubren
// las mentiras).
function shownCards(m, h) {
  const out = {};
  const add = (s, cs) => { out[s] = out[s] || []; for (const c of cs) if (!out[s].some(d => d.id === c.id)) out[s].push(c); };
  const er = h.env.result;
  if (er && er.querido && er.seat != null) add(er.seat, envidoCards(h.orig[er.seat]));
  const fr = h.flor.result;
  if (fr) for (const k in h.flor.sung) if (team(+k) === fr.team) add(+k, h.orig[+k]);
  return out;
}
// Lo que queda a la vista de todos de una mano: cartas jugadas + tantos/flores mostrados.
function publicCards(m, h, s) {
  const pub = playedBy({ rounds: h.rounds }, s).slice();
  const sh = shownCards(m, h)[s] || [];
  for (const c of sh) if (!pub.some(d => d.id === c.id)) pub.push(c);
  return pub;
}
// Aprende solo de lo que se vio: tantos declarados, cartas jugadas y las mostradas al final.
function learnFromHand(m, h) {
  for (const a of h.hist) {
    const M = m.models[team(a.seat)], pub = publicCards(m, h, a.seat);
    const inf = h.env.info[a.seat];
    const env = inf && inf.eq != null ? inf.eq : pub.length === 3 ? envidoOf(pub) : null;
    if (ENV_CALLS.indexOf(a.t) >= 0 && env != null) { M.envCalls++; if (env <= 24) M.envBluff++; }
    const tl = TRUCO_CALL.indexOf(a.t);
    if (tl >= 0 && pub.length === 3) { M.truCalls++; if (strength(pub) < [1.15, 1.35, 1.55][tl]) M.truBluff++; }
    if (a.to === 'truco' && (a.t === 'quiero' || a.t === 'noquiero' || a.t === 'mazo' || tl >= 0)) { M.truFaced++; if (a.t === 'noquiero' || a.t === 'mazo') M.truFold++; }
    if (a.to === 'envido' && (a.t === 'quiero' || a.t === 'noquiero' || ENV_CALLS.indexOf(a.t) >= 0)) { M.envFaced++; if (a.t === 'noquiero') M.envFold++; }
  }
}
// Cómo juega un rival racional (medido con compu Normal contra compu Normal usando la misma vara
// que learnFromHand) y lo que la IA supone cuando todavía no sabe nada del rival.
const NEUTRAL = { bluffE: 0.21, bluffT: 0.53, foldT: 0.31, foldE: 0.67 };
const BASE = { bluffE: 1 / 7, bluffT: 0.25, foldT: 0.4, foldE: 0.4 };
// Estimación de las tasas del rival, encogida hacia la referencia mientras hay pocos datos.
function rawRates(model) {
  const K = 8, est = (hits, n, ref) => (hits + K * ref) / (n + K);
  return {
    bluffE: est(model.envBluff, model.envCalls, NEUTRAL.bluffE), bluffT: est(model.truBluff, model.truCalls, NEUTRAL.bluffT),
    foldT: est(model.truFold, model.truFaced, NEUTRAL.foldT), foldE: est(model.envFold, model.envFaced, NEUTRAL.foldE)
  };
}
// Lo aprendido se usa en relación con un rival racional: si miente el doble de lo normal, la IA
// le cree menos; si se achica más de lo normal, lo apura más.
function rates(model) {
  const r = rawRates(model), rel = k => clamp(Math.pow(r[k] / NEUTRAL[k], 0.8), 0.4, 2.5);
  return {
    bluffE: clamp(BASE.bluffE * rel('bluffE'), 0.03, 0.6), bluffT: clamp(BASE.bluffT * rel('bluffT'), 0.05, 0.75),
    foldT: clamp(BASE.foldT * rel('foldT'), 0.1, 0.85), foldE: clamp(BASE.foldE * rel('foldE'), 0.1, 0.85)
  };
}

// ---------- Equity: probabilidad de ganar el partido según el tanteador ----------
const EQT = (function () {
  const tr = [[1, .5], [2, .3], [3, .13], [4, .07]];
  const en = [[1, .3], [2, .4], [3, .12], [4, .08], [5, .06], [7, .04]];
  const out = [];
  for (const [tp, tq] of tr) for (const tw of [0, 1]) {
    out.push({ a: tw ? tp : 0, b: tw ? 0 : tp, p: 0.5 * tq * 0.45 });
    for (const [ep, eq] of en) for (const ew of [0, 1])
      out.push({ a: (tw ? tp : 0) + (ew ? ep : 0), b: (tw ? 0 : tp) + (ew ? 0 : ep), p: 0.5 * tq * 0.55 * 0.5 * eq });
  }
  const N = 31, E = [];
  for (let i = 0; i < N; i++) E.push(new Float64Array(N));
  for (let sum = 2; sum <= 2 * (N - 1); sum++) for (let na = 1; na < N; na++) {
    const nb = sum - na; if (nb < 1 || nb >= N) continue;
    let v = 0;
    for (const o of out) { const ra = na - o.a, rb = nb - o.b; v += o.p * (ra <= 0 ? (rb <= 0 ? 0.5 : 1) : rb <= 0 ? 0 : E[ra][rb]); }
    E[na][nb] = v;
  }
  return E;
})();
function equity(my, opp, target) {
  const na = target - my, nb = target - opp;
  if (na <= 0) return 1; if (nb <= 0) return 0;
  return EQT[Math.min(na, 30)][Math.min(nb, 30)];
}

/* =========================================================================
   INTELIGENCIA ARTIFICIAL
   - Imagina las cartas del rival que son compatibles con todo lo que vio
     (cartas jugadas, tantos cantados, flor, y cómo suele cantar ese rival).
   - Para el truco resuelve cada "mundo" posible con minimax (2 jugadores)
     o simulaciones rápidas (equipos) y promedia.
   - Decide comparando la probabilidad de ganar el partido (equity) de cada
     opción, con algo de azar para mentir o callarse.
   ========================================================================= */
const SKILL = {
  facil:   { samples: 16, noise: 0.16, evidence: false, learn: false, bluff: 0.5, pimc: false },
  normal:  { samples: 48, noise: 0.05, evidence: true, learn: false, bluff: 1.0, pimc: true },
  dificil: { samples: 110, noise: 0.015, evidence: true, learn: true, bluff: 1.0, pimc: true }
};
const DEFAULT_RATES = rates(newModel());

function makeCtx(m, s, L) {
  const v = viewFor(m, s);
  const skill = (m.skills && m.skills[s]) || m.skill || 'normal';
  const sk = SKILL[skill] || SKILL.normal;
  const opp = 1 - v.team;
  const self = m.self[v.team];
  const selfAdj = sk.learn ? 0.6 + 0.8 * (self.wins + 1) / (self.bluffs + 2) : 1;
  const pers = m.pers[s] || { agg: 1, bluff: 1 };
  return {
    m, s, v, L, sk, opp,
    r: sk.learn ? rates(m.models[opp]) : DEFAULT_RATES,
    risk: pers.risk || 0, wait: pers.wait ?? 0.25,
    bluffMul: sk.bluff * pers.bluff * selfAdj * (v.seats.length > 2 ? 0.5 : 1), agg: pers.agg, bluff: null, _w: null, _te: null,
    has: t => L.some(a => a.t === t),
    eq: (dm, dop) => equity(v.scores[v.team] + dm, v.scores[opp] + dop, v.target),
    fpts: t => faltaPts(m, t),
    noise: () => gauss() * sk.noise
  };
}
function decide(m, s) {
  const L = legal(m, s);
  if (!L.length) return null;
  if (L.length === 1) return L[0];
  const ctx = makeCtx(m, s, L);
  const p = ctx.v.pend;
  let a;
  if (p) a = p.kind === 'truco' ? respondTruco(ctx) : p.kind === 'envido' ? respondEnvido(ctx) : respondFlor(ctx);
  else a = maybeEnvido(ctx, false) || maybeTruco(ctx) || maybeMazo(ctx) || chooseCard(ctx);
  if (!a || !L.some(x => sameAction(x, a))) { AI.fallbacks++; a = L.find(x => x.t === 'play') || L[0]; }
  if (ctx.bluff) {
    const h = currentHand(m);
    const caller = ctx.bluff === 'envido' && p?.kind === 'truco' ? envidoSeat(m,h,s) : s;
    h.aiBluff.push({ seat: caller, kind: ctx.bluff, event: h.log.length }); m.self[team(s)].bluffs++;
  }
  return a;
}

// ----- Mundos posibles (cartas ocultas de los demás) -----
function playedBy(v, x) { const r = []; for (const rd of v.rounds) for (const p of rd.plays) if (p.seat === x) r.push(p.card); return r; }
function unknownCards(v) {
  const known = new Set();
  for (const c of v.myOrig) known.add(c.id);
  for (const rd of v.rounds) for (const p of rd.plays) known.add(p.card.id);
  for (const c of v.seen || []) known.add(c.id);
  return DECK.filter(c => !known.has(c.id));
}
function hardOk(ctx, x, hand, level) {
  const v = ctx.v;
  if (level >= 2) return true;
  if (v.florOn) {
    const f = isFlor(hand);
    if (v.florSung[x] && !f) return false;
    if (!v.florSung[x] && (v.acted[x] || v.florSwept) && f) return false;
    const fs = v.florShown[x];
    if (fs && f) {
      const fv = florOf(hand);
      if (fs.eq != null && fv !== fs.eq) return false;
      if (fs.le != null && fv > fs.le) return false;
      if (fs.lt != null && fv >= fs.lt) return false;
    }
  }
  const inf = v.env.info[x];
  if (inf) {
    const e = envidoOf(hand);
    if (inf.eq != null && e !== inf.eq) return false;
    if (inf.le != null && e > inf.le) return false;
    if (inf.lt != null && e >= inf.lt) return false;
  }
  const pt = v.partners.find(p => p.seat === x);
  if (pt) {
    if (envidoOf(hand) !== pt.env) return false;
    const br = hand.filter(c => c.rank >= 10);
    if (br.length !== pt.bravas.length || pt.bravas.some(c => !br.some(d => d.id === c.id))) return false;
  }
  return true;
}
function softWeight(ctx, x, hand, level) {
  if (level >= 1 || !ctx.sk.evidence || team(x) === ctx.v.team) return 1;
  const r = ctx.r;
  let w = 1, e = -1, st = -1;
  for (const a of ctx.v.hist) {
    if (a.seat !== x) continue;
    if (ENV_CALLS.indexOf(a.t) >= 0) {
      if (e < 0) e = envidoOf(hand);
      const th = a.raise ? 28.5 : a.t === 'envido' ? 26 : 27.5;
      w *= r.bluffE + (1 - r.bluffE) * sigmoid((e - th) / 1.6);
    } else if (a.t === 'quiero' && a.to === 'envido') {
      if (e < 0) e = envidoOf(hand);
      w *= 0.15 + 0.85 * sigmoid((e - 25) / 1.8);
    } else if (a.t === 'play' && a.envAvail) {
      if (e < 0) e = envidoOf(hand);
      w *= 1 - 0.7 * sigmoid((e - 27) / 1.5);
    } else if (TRUCO_CALL.indexOf(a.t) >= 0) {
      if (st < 0) st = strength(hand);
      const th = [1.5, 1.75, 1.95][TRUCO_CALL.indexOf(a.t)];
      w *= r.bluffT + (1 - r.bluffT) * sigmoid((st - th) / 0.25);
    } else if (a.t === 'quiero' && a.to === 'truco') {
      if (st < 0) st = strength(hand);
      w *= 0.3 + 0.7 * sigmoid((st - 1.25) / 0.3);
    } else if ((a.t === 'contraflor' || a.t === 'resto' || (a.t === 'quiero' && a.to === 'flor')) && isFlor(hand)) {
      const th = a.t === 'resto' ? 32 : a.t === 'contraflor' ? 29 : 30;
      w *= 0.05 + 0.95 * sigmoid((florOf(hand) - th) / 1.5);
    }
  }
  return w;
}
function worlds(ctx) {
  if (ctx._w) return ctx._w;
  for (let level = 0; level <= 2; level++) {
    const W = ctx.v.seats.length === 2 ? worlds2(ctx, level) : worldsN(ctx, level);
    if (W.length) { ctx._w = W; return W; }
  }
  throw new Error('No se pudo imaginar ninguna mano rival');
}
function worlds2(ctx, level) {
  const v = ctx.v, o = v.seats[0] === v.seat ? v.seats[1] : v.seats[0];
  const base = playedBy(v, o), k = 3 - base.length, U = unknownCards(v), W = [];
  const add = cs => {
    const hand = base.concat(cs);
    if (!hardOk(ctx, o, hand, level)) return;
    const w = softWeight(ctx, o, hand, level);
    if (w > 1e-9) W.push({ hands: { [o]: hand }, w });
  };
  const n = U.length;
  if (k === 0) add([]);
  else if (k === 1) for (let i = 0; i < n; i++) add([U[i]]);
  else if (k === 2) for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) add([U[i], U[j]]);
  else for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let l = j + 1; l < n; l++) add([U[i], U[j], U[l]]);
  return W;
}
function worldsN(ctx, level) {
  const v = ctx.v, others = v.seats.filter(x => x !== v.seat);
  others.sort((a, b) => (team(b) === v.team) - (team(a) === v.team));   // compañeros primero
  const U = unknownCards(v), W = [], N = Math.max(40, ctx.sk.samples);
  for (let it = 0; it < N; it++) {
    let pool = U.slice(); const hands = {}; let w = 1;
    for (const x of others) {
      const base = playedBy(v, x), k = 3 - base.length;
      const pt = team(x) === v.team ? v.partners.find(p => p.seat === x) : null;
      let fixed = base.slice();
      if (pt) for (const c of pt.bravas) if (!fixed.some(d => d.id === c.id)) fixed.push(c);
      const need = 3 - fixed.length;
      const cand = pt ? pool.filter(c => c.rank < 10 && !fixed.some(d => d.id === c.id)) : pool.filter(c => !fixed.some(d => d.id === c.id));
      let got = null;
      for (let tries = 0; tries < 250 && !got; tries++) {
        const draw = drawK(cand, need), hand = fixed.concat(draw);
        if (hardOk(ctx, x, hand, level)) got = hand;
      }
      if (!got) { if (level < 2) { w = 0; break; } got = fixed.concat(drawK(cand, need)); }
      const ids = new Set(got.map(c => c.id));
      pool = pool.filter(c => !ids.has(c.id));
      hands[x] = got;
      w *= softWeight(ctx, x, got, level);
      void k;
    }
    if (w > 1e-9) W.push({ hands, w });
  }
  return W;
}
function drawK(arr, k) {
  const out = [], used = new Set();
  while (out.length < k && used.size < arr.length) { const i = Math.floor(R() * arr.length); if (!used.has(i)) { used.add(i); out.push(arr[i]); } }
  return out;
}
function sampleWorlds(ctx, n) {
  const W = worlds(ctx);
  if (W.length <= n) return W.map(w => ({ hands: w.hands, w: w.w }));
  let tot = 0; for (const w of W) tot += w.w;
  const out = [], step = tot / n; let u = R() * step, acc = 0, i = 0;
  for (let k = 0; k < n; k++) {
    const target = u + k * step;
    while (i < W.length - 1 && acc + W[i].w < target) { acc += W[i].w; i++; }
    out.push({ hands: W[i].hands, w: 1 });
  }
  return out;
}

// ----- Envido -----
function teamEnv(v) {
  let best = { v: envidoOf(v.myOrig), pos: v.seats.indexOf(v.seat) };
  for (const p of v.partners) { if (v.folded[p.seat]) continue; const pos = v.seats.indexOf(p.seat); if (p.env > best.v || (p.env === best.v && pos < best.pos)) best = { v: p.env, pos }; }
  return best;
}
function envStats(ctx, th) {
  const v = ctx.v, W = worlds(ctx), me = teamEnv(v);
  let tw = 0, win = 0, acc = 0, accWin = 0;
  for (const w of W) {
    let ob = -1, opos = 99;
    for (const k in w.hands) {
      const x = +k; if (team(x) === v.team || v.folded[x]) continue;
      const e = envidoOf(w.hands[k]), pos = v.seats.indexOf(x);
      if (e > ob || (e === ob && pos < opos)) { ob = e; opos = pos; }
    }
    const iw = me.v > ob || (me.v === ob && me.pos < opos);
    tw += w.w; if (iw) win += w.w;
    if (th != null && ob >= th) { acc += w.w; if (iw) accWin += w.w; }
  }
  if (!(tw > 0)) return { pWin: 0.5, pAcc: 0.5, pWinAcc: 0.5 };
  return { pWin: win / tw, pAcc: th != null ? acc / tw : null, pWinAcc: acc > 0 ? accWin / acc : 0.5 };
}
function oppCanStillCallEnvido(v) {
  return v.seats.some(x => team(x) !== v.team && !v.folded[x] && !v.rounds[0].plays.some(p => p.seat === x) && !(v.florOn && v.florSung[x]));
}
// Tantos a partir de los cuales el rival quiere: conviene querer si se gana más de (V - R) / 2V
// de las veces, y el rival estima sus chances según cuánto se cantó (más cantos, más tantos supone).
function envAcceptTh(ctx, calls) {
  const Vq = envidoQuerido(calls, Math.max(ctx.fpts(ctx.v.team), ctx.fpts(ctx.opp))), R = envidoNoQuerido(calls);
  if (Vq <= R) return -99;   // no quererla cuesta tanto como perderla: se quiere siempre
  const V = calls.indexOf('falta') >= 0 ? Math.max(Vq, 10) : Vq;
  const thr = clamp((V - R) / (2 * V), 0.1, 0.6);
  const mu = 25 + 2 * (calls.length - 1) + (calls.indexOf('falta') >= 0 ? 3 : 0);
  return mu + 2.5 * Math.log(thr / (1 - thr)) + (ctx.r.foldE - 0.4) * 5 + ctx.noise() * 20;
}
// Valor esperado (en equity) de dejar el envido en 'calls', siendo yo el último que cantó.
function envCallEV(ctx, calls) {
  const v = ctx.v, W = worlds(ctx), me = teamEnv(v), th = envAcceptTh(ctx, calls);
  const R = envidoNoQuerido(calls);
  const eR = ctx.eq(R, 0), eW = ctx.eq(envidoQuerido(calls, ctx.fpts(v.team)), 0), eL = ctx.eq(0, envidoQuerido(calls, ctx.fpts(ctx.opp)));
  let tw = 0, ev = 0;
  for (const w of W) {
    let ob = -1, opos = 99;
    for (const k in w.hands) {
      const x = +k; if (team(x) === v.team || v.folded[x]) continue;
      const e = envidoOf(w.hands[k]), pos = v.seats.indexOf(x);
      if (e > ob || (e === ob && pos < opos)) { ob = e; opos = pos; }
    }
    const iw = me.v > ob || (me.v === ob && me.pos < opos);
    const acc = sigmoid((ob - th) / 1.2);
    tw += w.w; ev += w.w * ((1 - acc) * eR + acc * (iw ? eW : eL));
  }
  return tw > 0 ? ev / tw : ctx.eq(0, 0);
}
// La falta envido se canta con criterio: cerca del final, perdiendo feo, o con 33 en la mano.
function faltaOK(ctx, pWin) {
  if (ctx.v.target - ctx.v.scores[ctx.v.team] <= 1) return true;
  const fv = Math.min(ctx.fpts(ctx.v.team), ctx.fpts(ctx.opp)), eq0 = ctx.eq(0, 0);
  if (fv <= 8) return pWin > 0.5;
  if (eq0 < 0.12) return pWin > 0.55;
  return pWin >= 0.97 && eq0 < 0.6 && R() < 0.3;
}
function maybeEnvido(ctx, asResponse) {
  if (!ctx.has('envido')) return null;
  const v = ctx.v, base = envStats(ctx), fOK = faltaOK(ctx, base.pWin);
  let best = null;
  for (const t of ENV_CALLS) {
    if (!ctx.has(t) || (t === 'falta' && !fOK)) continue;
    const ev = envCallEV(ctx, [t]);
    if (!best || ev > best.ev) best = { t, ev };
  }
  const pass = ctx.eq(0, 0);
  const good = best && best.ev > pass + 1e-4 - ctx.risk * 0.02 && base.pWin > 0.35 - ctx.risk;
  if (DBG) DBG({ where: 'maybeEnvido', base, best, pass, v });
  if (good) {
    // Se calla teniendo: con muchos tantos, a veces espera que cante el otro para subirle.
    if (!asResponse && base.pWin > 0.8 && oppCanStillCallEnvido(v) && R() < ctx.wait) return null;
    return { t: best.t };
  }
  // Canta sin tener (mentira), más seguido si el rival suele achicarse.
  if (base.pWin < 0.4 && R() < 0.07 * ctx.bluffMul * (ctx.r.foldE / 0.4)) {
    ctx.bluff = 'envido';
    return { t: R() < 0.2 && ctx.has('real') ? 'real' : 'envido' };
  }
  return null;
}
function respondEnvido(ctx) {
  const v = ctx.v, calls = v.env.calls;
  const st = envStats(ctx);
  const pw = clamp(st.pWin + ctx.noise() + ctx.risk, 0, 1);
  const Vw = envidoQuerido(calls, ctx.fpts(v.team)), Vl = envidoQuerido(calls, ctx.fpts(ctx.opp));
  const cand = [
    { t: 'quiero', ev: pw * ctx.eq(Vw, 0) + (1 - pw) * ctx.eq(0, Vl) },
    { t: 'noquiero', ev: ctx.eq(0, envidoNoQuerido(calls)) }
  ];
  const fOK = faltaOK(ctx, st.pWin) || ctx.fpts(ctx.opp) <= envidoNoQuerido(calls);
  for (const t of envidoRaises(calls)) {
    if (!ctx.has(t) || (t === 'falta' && !fOK)) continue;
    cand.push({ t, ev: envCallEV(ctx, calls.concat(t)) });
  }
  cand.sort((a, b) => b.ev - a.ev);
  if (DBG) DBG({ where: 'respondEnvido', st, cand, v });
  let choice = cand[0].t;
  if (choice === 'noquiero' && st.pWin < 0.3 && ctx.has('real') && R() < 0.04 * ctx.bluffMul) { choice = 'real'; ctx.bluff = 'envido'; }
  return { t: choice };
}

// ----- Truco: simulación de las bazas que faltan -----
// Minimax exacto para 2 jugadores. a/b: rangos que le quedan a "yo"(1) y al rival(0).
function mmWinner(res, manoA) {
  let wa = 0, wb = 0;
  for (const x of res) { if (x === 1) wa++; else if (x === 0) wb++; }
  if (wa >= 2) return 1; if (wb >= 2) return 0;
  const n = res.length;
  if (n >= 2) { if (res[0] === 2 && res[1] !== 2) return res[1]; if (res[0] !== 2 && res[1] === 2) return res[0]; }
  if (n === 3) { if (res[0] === 2 && res[1] === 2) return res[2] === 2 ? (manoA ? 1 : 0) : res[2]; return res[2] === 2 ? res[0] : res[2]; }
  return -1;
}
function mm(res, a, b, turn, curRank, curLeader, manoA, forcedRank) {
  const w = mmWinner(res, manoA);
  if (w !== -1) return w;
  const mine = turn === 1 ? a : b;
  let best = turn === 1 ? -1 : 2;
  for (let i = 0; i < mine.length; i++) {
    const r = mine[i];
    if (forcedRank != null && r !== forcedRank) continue;
    if (mine.indexOf(r) < i) continue;
    const rest = mine.slice(0, i).concat(mine.slice(i + 1));
    const na = turn === 1 ? rest : a, nb = turn === 1 ? b : rest;
    let val;
    if (curRank < 0) val = mm(res, na, nb, 1 - turn, r, turn, manoA);
    else {
      let rr, nl;
      if (r === curRank) { rr = 2; nl = RULES.pardaSale === 'mano' ? (manoA ? 1 : 0) : curLeader; }
      else { rr = r > curRank ? turn : curLeader; nl = rr; }
      val = mm(res.concat([rr]), na, nb, nl, -1, -1, manoA);
    }
    if (turn === 1) { if (val > best) best = val; if (best === 1) break; }
    else { if (val < best) best = val; if (best === 0) break; }
    if (forcedRank != null) break;
  }
  return best;
}
function mmFromView(v, oppHand, forcedCard) {
  const me = v.seat;
  const res = [];
  for (const r of v.rounds) if (r.result !== undefined) res.push(r.result === 'P' ? 2 : (r.result === v.team ? 1 : 0));
  const cur = v.rounds[v.rounds.length - 1];
  const oppPlayed = new Set(); for (const r of v.rounds) for (const p of r.plays) if (p.seat !== me) oppPlayed.add(p.card.id);
  const a = v.my.map(c => c.rank), b = oppHand.filter(c => !oppPlayed.has(c.id)).map(c => c.rank);
  let curRank = -1, curLeader = -1;
  if (cur.plays.length === 1) { curRank = cur.plays[0].card.rank; curLeader = cur.plays[0].seat === me ? 1 : 0; }
  const turn = v.turn === me ? 1 : 0;
  return mm(res, a, b, turn, curRank, curLeader, v.mano === me, forcedCard ? forcedCard.rank : null);
}
// Política simple para las simulaciones de equipos.
function greedyIdx(hand, plays, seat, nRes) {
  let idx = 0;
  if (!plays.length) {
    const ord = hand.map((c, i) => [c.rank, i]).sort((x, y) => x[0] - y[0]);
    return nRes === 0 ? ord[Math.floor((ord.length - 1) / 2)][1] : ord[ord.length - 1][1];
  }
  let top = -1; for (const p of plays) if (p.rank > top) top = p.rank;
  const topTeams = new Set(plays.filter(p => p.rank === top).map(p => team(p.seat)));
  const winning = topTeams.size === 1 && topTeams.has(team(seat));
  let low = 0; for (let i = 1; i < hand.length; i++) if (hand[i].rank < hand[low].rank) low = i;
  if (winning) return low;
  let beat = -1; for (let i = 0; i < hand.length; i++) if (hand[i].rank > top && (beat < 0 || hand[i].rank < hand[beat].rank)) beat = i;
  idx = beat >= 0 ? beat : low;
  return idx;
}
function rolloutN(v, world, forcedCard) {
  const seats = v.seats, me = v.seat, out = v.folded || {};
  const live = seats.filter(x => !out[x]);
  const nextLive = x => { let i = seats.indexOf(x); for (let k = 0; k < seats.length; k++) { i = (i + 1) % seats.length; if (!out[seats[i]]) return seats[i]; } return x; };
  const hands = {};
  const played = new Set(); for (const r of v.rounds) for (const p of r.plays) played.add(p.card.id);
  for (const x of live) hands[x] = x === me ? v.my.slice() : world.hands[x].filter(c => !played.has(c.id));
  const res = []; for (const r of v.rounds) if (r.result !== undefined) res.push(r.result);
  const cur = v.rounds[v.rounds.length - 1];
  let plays = cur.plays.map(p => ({ seat: p.seat, rank: p.card.rank }));
  let leader = cur.leader, turn = out[v.turn] ? nextLive(v.turn) : v.turn, forced = forcedCard;
  for (let guard = 0; guard < 40; guard++) {
    if (live.every(x => plays.some(p => p.seat === x))) {
      let top = -1; for (const p of plays) if (p.rank > top) top = p.rank;
      const tops = plays.filter(p => p.rank === top), tt = new Set(tops.map(p => team(p.seat)));
      const result = tt.size === 1 ? team(tops[0].seat) : 'P';
      res.push(result);
      const w = handWinner(res, team(v.mano));
      if (w !== null) return w;
      leader = result === 'P' ? (RULES.pardaSale === 'mano' ? v.mano : leader) : tops[0].seat;
      if (out[leader]) leader = nextLive(leader);
      plays = []; turn = leader;
    }
    const hand = hands[turn];
    if (!hand.length) return team(v.mano);
    let idx;
    if (forced && turn === me) { idx = hand.findIndex(c => c.id === forced.id); forced = null; }
    else idx = greedyIdx(hand, plays, turn, res.length);
    plays.push({ seat: turn, rank: hand[idx].rank }); hand.splice(idx, 1);
    turn = nextLive(turn);
  }
  return team(v.mano);
}
function winValue(ctx, world, forcedCard) {
  const v = ctx.v;
  if (v.seats.length === 2) {
    const o = v.seats[0] === v.seat ? v.seats[1] : v.seats[0];
    return mmFromView(v, world.hands[o], forcedCard);
  }
  return rolloutN(v, world, forcedCard) === v.team ? 1 : 0;
}
// ¿Aceptaría el rival un canto en este mundo? Si en ese mundo gana, casi seguro; si no, depende
// de lo que él ve en su mano y de cuánto suele achicarse.
// El umbral sale de las odds: aceptar el truco arriesga 2 para no perder 1 (25%), el retruco 3 contra 2
// (17%) y el vale cuatro 4 contra 3 (12,5%).
function oppAccept(ctx, world, val, lvl) {
  const v = ctx.v, played = new Set();
  for (const r of v.rounds) for (const p of r.plays) played.add(p.card.id);
  let s = 0, k = 0;
  for (const key in world.hands) {
    if (team(+key) === v.team || v.folded[+key]) continue;
    for (const c of world.hands[key]) if (!played.has(c.id)) { s += RW[c.rank]; k++; }
  }
  let q = k ? s / k : 0;
  for (const r of v.rounds) if (r.result !== undefined && r.result !== 'P') q += r.result === v.team ? -0.15 : 0.15;
  const thr = [0, 0.25, 0.17, 0.125][lvl] + (ctx.r.foldT - 0.4) * 0.5;
  const perceived = 0.6 * (1 - val) + 0.4 * sigmoid((q - 0.42) / 0.1);
  return clamp(sigmoid((perceived - thr) / 0.07), 0.02, 0.98);
}
function trucoEval(ctx, lvl) {
  ctx._te = ctx._te || {};
  if (ctx._te[lvl]) return ctx._te[lvl];
  const W = sampleWorlds(ctx, ctx.sk.samples);
  let pw = 0, acc = 0, accW = 0, tw = 0;
  for (const w of W) {
    const val = winValue(ctx, w, null), pa = oppAccept(ctx, w, val, lvl);
    tw += w.w; pw += w.w * val; acc += w.w * pa; accW += w.w * pa * val;
  }
  if (!(tw > 0)) return (ctx._te[lvl] = { pw: 0.5, pAcc: 0.5, pwAcc: 0.5 });
  ctx._te[lvl] = { pw: pw / tw, pAcc: acc / tw, pwAcc: acc > 0 ? accW / acc : pw / tw };
  return ctx._te[lvl];
}
function maybeTruco(ctx) {
  const call = TRUCO_CALL.find(t => ctx.has(t));
  if (!call) return null;
  const v = ctx.v, lvl = v.truco + 1;
  const P = trucoEval(ctx, lvl);
  const Vc = TRUCO_PTS[lvl - 1], Vn = TRUCO_PTS[lvl];
  const pw = clamp(P.pw + ctx.noise(), 0, 1), pwA = clamp(P.pwAcc + ctx.noise(), 0, 1), pAcc = P.pAcc;
  const evCall = (1 - pAcc) * ctx.eq(Vc, 0) + pAcc * (pwA * ctx.eq(Vn, 0) + (1 - pwA) * ctx.eq(0, Vn));
  const evNo = pw * ctx.eq(Vc, 0) + (1 - pw) * ctx.eq(0, Vc);
  if (DBG) DBG({ where: 'maybeTruco', lvl, P, pw, evCall, evNo, v });
  if (evCall > evNo + 1e-4 - ctx.risk * 0.03 && pw > 0.45 - ctx.risk) {
    // Se calla teniendo: con una mano muy buena a veces espera para cantar más tarde.
    if (pw > 0.85 && v.rounds.length < 3 && R() < ctx.wait) return null;
    return { t: call };
  }
  // Canta sin tener (mentira), más seguido si el rival suele achicarse.
  if (pw < 0.35 && R() < 0.06 * ctx.bluffMul * (ctx.r.foldT / 0.4)) { ctx.bluff = 'truco'; return { t: call }; }
  return null;
}
function respondTruco(ctx) {
  const v = ctx.v, lvl = v.pend.level;
  if (ctx.has('envido')) { const e = maybeEnvido(ctx, true); if (e) return e; }
  const P = trucoEval(ctx, Math.min(3, lvl + 1));
  const pw = clamp(P.pw + ctx.noise() + ctx.risk, 0, 1);
  const Va = TRUCO_PTS[lvl], Vr = TRUCO_PTS[lvl - 1];
  const cand = [
    { t: 'quiero', ev: pw * ctx.eq(Va, 0) + (1 - pw) * ctx.eq(0, Va) },
    { t: 'noquiero', ev: ctx.eq(0, Vr) }
  ];
  if (lvl < 3 && ctx.has(TRUCO_CALL[lvl])) {
    const V2 = TRUCO_PTS[lvl + 1], pAcc = P.pAcc, pwA = clamp(P.pwAcc + ctx.noise(), 0, 1);
    cand.push({ t: TRUCO_CALL[lvl], ev: (1 - pAcc) * ctx.eq(Va, 0) + pAcc * (pwA * ctx.eq(V2, 0) + (1 - pwA) * ctx.eq(0, V2)) });
  }
  cand.sort((a, b) => b.ev - a.ev);
  if (DBG) DBG({ where: 'respondTruco', lvl, P, pw, cand, v });
  let choice = cand[0].t;
  if (choice === 'noquiero' && lvl < 3 && pw < 0.25 && R() < 0.03 * ctx.bluffMul) { choice = TRUCO_CALL[lvl]; ctx.bluff = 'truco'; }
  else if (choice === 'noquiero' && ctx.has('mazo') && v.env.status !== 'open' && R() < 0.2) choice = 'mazo';
  return { t: choice };
}
function maybeMazo(ctx) {
  if (!ctx.has('mazo')) return null;
  const v = ctx.v;
  if (v.rounds.length === 1) return null;
  const P = trucoEval(ctx, 1);
  if (P.pw < 0.02 && R() < 0.35) return { t: 'mazo' };
  return null;
}
function chooseCard(ctx) {
  const v = ctx.v, plays = ctx.L.filter(a => a.t === 'play');
  if (plays.length === 1) return plays[0];
  if (!ctx.sk.pimc) {
    const hand = v.my, cur = v.rounds[v.rounds.length - 1];
    const idx = R() < 0.2 ? Math.floor(R() * hand.length) : greedyIdx(hand, cur.plays.map(p => ({ seat: p.seat, rank: p.card.rank })), v.seat, v.rounds.length - 1);
    return { t: 'play', c: hand[idx].id };
  }
  const W = sampleWorlds(ctx, ctx.sk.samples);
  let best = null;
  for (const a of plays) {
    const card = CARD[a.c];
    let tot = 0, tw = 0; for (const w of W) { tot += w.w * winValue(ctx, w, card); tw += w.w; }
    const val = (tw > 0 ? tot / tw : 0.5) - 0.004 * card.rank + ctx.noise() * 0.5;
    if (!best || val > best.val) best = { a, val };
  }
  return best.a;
}
// ----- Flor -----
// Mundos con la mejor flor rival y si la mía (o la de mi compañero) le gana
function florWorlds(ctx) {
  const v = ctx.v, W = worlds(ctx);
  let me = null;
  if (v.florOn && isFlor(v.myOrig)) me = { v: florOf(v.myOrig), pos: v.seats.indexOf(v.seat) };
  for (const p of v.partners) if (p.flor) { const pos = v.seats.indexOf(p.seat); if (!me || p.florVal > me.v || (p.florVal === me.v && pos < me.pos)) me = { v: p.florVal, pos }; }
  const out = [];
  for (const w of W) {
    let ob = -1, opos = 99;
    for (const k in w.hands) {
      const x = +k; if (team(x) === v.team || v.folded[x] || !v.florSung[x] || !isFlor(w.hands[k])) continue;
      const f = florOf(w.hands[k]), pos = v.seats.indexOf(x);
      if (f > ob || (f === ob && pos < opos)) { ob = f; opos = pos; }
    }
    out.push({ w: w.w, ob, iw: !!me && (me.v > ob || (me.v === ob && me.pos < opos)) });
  }
  return out;
}
function florStats(ctx) {
  let tw = 0, win = 0;
  for (const x of florWorlds(ctx)) { tw += x.w; if (x.iw) win += x.w; }
  return tw > 0 ? win / tw : 0.5;
}
// Valor de subir en la escalera de la flor: el rival quiere si su flor supera un umbral que depende
// de lo que está en juego (las odds, como en el envido); si no quiere, cobro R.
function florCallEV(ctx, FW, R, Vw, Vl, mu) {
  const V = Math.max(Vw, Vl), thr = clamp((V - R) / (2 * V), 0.1, 0.6);
  const th = mu + 2.5 * Math.log(thr / (1 - thr)) + ctx.noise() * 20;
  let tw = 0, ev = 0;
  for (const x of FW) {
    const acc = x.ob < 0 ? 0 : sigmoid((x.ob - th) / 1.5);
    tw += x.w; ev += x.w * ((1 - acc) * ctx.eq(R, 0) + acc * (x.iw ? ctx.eq(Vw, 0) : ctx.eq(0, Vl)));
  }
  return tw > 0 ? ev / tw : ctx.eq(0, 0);
}
function respondFlor(ctx) {
  const v = ctx.v, st = v.pend.stage, FW = florWorlds(ctx);
  let tw = 0, win = 0; for (const x of FW) { tw += x.w; if (x.iw) win += x.w; }
  const p = clamp((tw > 0 ? win / tw : 0.5) + ctx.noise(), 0, 1);
  const me = v.team, op = ctx.opp;
  const E = RULES.florEscalera, noqRestoFlor = E.resto.noqTrasFlor, noqRestoContra = E.resto.noqTrasContra;
  const rw = Math.max(ctx.fpts(me), noqRestoContra), rl = Math.max(ctx.fpts(op), noqRestoContra);
  const rw1 = Math.max(ctx.fpts(me), noqRestoFlor), rl1 = Math.max(ctx.fpts(op), noqRestoFlor);
  const cmp = (w, l, q) => q * ctx.eq(w, 0) + (1 - q) * ctx.eq(0, l);
  const cand = [];
  if (st === 'flor') {            // me cantaron flor y tengo: me achico, quiero, contraflor o al resto
    cand.push({ t: 'achico', ev: ctx.eq(0, E.flor.noq) });
    cand.push({ t: 'quiero', ev: cmp(E.flor.q, E.flor.q, p) });
    cand.push({ t: 'contraflor', ev: florCallEV(ctx, FW, E.contraflor.noq, E.contraflor.q, E.contraflor.q, 31) });
    cand.push({ t: 'resto', ev: florCallEV(ctx, FW, noqRestoFlor, rw1, rl1, 33) });
  } else if (st === 'contraflor') {
    cand.push({ t: 'quiero', ev: cmp(E.contraflor.q, E.contraflor.q, p) });
    cand.push({ t: 'achico', ev: ctx.eq(0, E.contraflor.noq) });
    cand.push({ t: 'resto', ev: florCallEV(ctx, FW, noqRestoContra, rw, rl, 33) });
  } else {
    const after = v.pend.prev === 'contraflor';
    cand.push({ t: 'quiero', ev: after ? cmp(rw, rl, p) : cmp(rw1, rl1, p) });
    cand.push({ t: 'noquiero', ev: ctx.eq(0, after ? noqRestoContra : noqRestoFlor) });
  }
  cand.sort((a, b) => b.ev - a.ev);
  return { t: cand[0].t };
}

let DBG = null;
const AI = { decide, SKILL, fallbacks: 0, debug: fn => { DBG = fn; } };

/* =========================================================================
   SIMULADOR: compu contra compu, sin demoras, verificando invariantes.
   ========================================================================= */
const SIM_CONFIGS = [];
for (const players of [2, 4, 6]) for (const target of [30, 15]) for (const flor of [false, true]) {
  SIM_CONFIGS.push({ players, target, flor, picaPica: players === 6 });
  if (players === 6) SIM_CONFIGS.push({ players, target, flor, picaPica: false });
}

// Las verificaciones de abajo están escritas aparte del motor (siguiendo el reglamento), para que
// un error en legal() o en el cálculo de puntos no se tape a sí mismo.
const REF_T = [1, 2, 3, 4], REF_PICA = { 30: [5, 24], 15: [3, 12] };
// Tabla de puntos del envido del reglamento de ASART (4.3): querido / no querido por cadena
const REF_ENV_Q = { 'envido': 2, 'real': 3, 'envido,envido': 4, 'envido,real': 5, 'envido,envido,real': 7 };
const REF_ENV_NOQ = {
  'envido': 1, 'real': 1, 'falta': 1, 'envido,envido': 2, 'envido,real': 2, 'envido,falta': 2, 'real,falta': 3,
  'envido,envido,falta': 4, 'envido,envido,real': 4, 'envido,real,falta': 5, 'envido,envido,real,falta': 7
};
// Falta envido (ASART 4.3.2): en las malas se gana la partida; se entra en las buenas en el punto 16
function refFalta(m, pre, wt) {
  let f;
  if (m.target === 30 && pre.scores[0] < 16 && pre.scores[1] < 16) f = 30 - pre.scores[wt];
  else f = m.target - Math.max(pre.scores[0], pre.scores[1]);
  return pre.kind === 'pica' ? 6 : f;   // ASART 10.3: en el pica pica, 6 en total
}
function refHandWinner(res, manoTeam) {
  if (res.length >= 2) {
    const a = res[0], b = res[1];
    if (a !== 'P' && (b === a || b === 'P')) return a;
    if (a === 'P' && b !== 'P') return b;
  }
  if (res.length === 3) {
    const w = [0, 0]; res.forEach(x => { if (x !== 'P') w[x]++; });
    if (w[0] >= 2) return 0; if (w[1] >= 2) return 1;
    const f = res.find(x => x !== 'P');
    return f === undefined ? manoTeam : f;
  }
  return null;
}
function snapshot(m, h) {
  const top = h.pend[h.pend.length - 1];
  const played0 = {}; for (const p of h.rounds[0].plays) played0[p.seat] = true;
  return {
    top: top ? Object.assign({}, top) : null, truco: h.truco, trucoTeam: h.trucoTeam, calls: h.env.calls.slice(),
    envStatus: h.env.status, rounds: h.rounds.length, played0, florSungAny: Object.keys(h.flor.sung).length > 0, folded: Object.assign({}, h.folded),
    scores: m.scores.slice(), kind: m.deal.kind
  };
}
function expectedPts(m, h, pre, a, s, e) {
  const T = team(s), cnt = [0, 0];
  for (const x of h.flor.holders) cnt[team(x)]++;
  if (e.why === 'truco') {
    if (h.reason === 'bazas') return REF_T[h.truco];
    if (h.reason === 'noquiero') return REF_T[pre.top.level - 1];
    if (h.reason === 'mazo') return pre.top && pre.top.kind === 'truco' ? REF_T[pre.top.level - 1] : REF_T[pre.truco];
    return -1;
  }
  if (e.why === 'envido') {
    if (a.t === 'mazo') {
      // solo cuando se va todo el equipo (o contesta un truco yéndose): ahí se pierde la mano
      const todos = (pre.top && pre.top.kind === 'truco') || !h.seats.some(x => x !== s && team(x) === team(s) && !pre.folded[x]);
      return todos && refMazoEnvido(m, h, pre, s) ? 1 : -1;
    }
    if (!pre.top || pre.top.kind !== 'envido') return -1;
    const key = pre.calls.join(',');
    if (a.t === 'quiero') return pre.calls.indexOf('falta') >= 0 ? refFalta(m, pre, refTeam(m, h, pre, a, s, e)) : (REF_ENV_Q[key] || -1);
    if (a.t === 'noquiero') return REF_ENV_NOQ[key] || -1;
    return -1;
  }
  if (e.why === 'flor') {
    const fr = h.flor.result;
    if (!fr) return -1;
    const noqResto = fr.how === 'resto' ? (pre.top && pre.top.prev === 'contraflor' ? 6 : 4) : 0;
    if (fr.how === 'sola') return 3 * cnt[e.team];
    if (fr.how === 'mazo' || fr.how === 'flor') return 4;
    if (fr.how === 'contraflor') return 6;
    if (fr.how === 'resto') return Math.max(refFalta(m, pre, refTeam(m, h, pre, a, s, e)), noqResto);
    if (fr.how === 'flor-noquiero') return 3;
    if (fr.how === 'contraflor-noquiero') return 4;
    if (fr.how === 'resto-noquiero') return fr.prev === 'contraflor' ? 6 : 4;
    return -1;
  }
  return -1;
}
// El verificador reconstruye el derecho a cantar desde el estado anterior.
function refMazoEnvido(m, h, pre, s) {
  const noFlor = !(m.florOn && h.flor.holders.length > 0);
  const habilitado = h.seats.some(x => team(x) === team(s) && !pre.folded[x] && !pre.played0[x]);
  return habilitado && pre.rounds === 1 && pre.calls.length === 0 && pre.truco === 0 && noFlor;
}
function refTeam(m, h, pre, a, s, e) {
  const bestOf = (part, val) => { let b = null, bv = -1; for (const x of h.seats) if (part(x)) { const v = val(h.orig[x]); if (v > bv) { bv = v; b = x; } } return team(b); };
  if (e.why === 'truco') {
    if (h.reason === 'bazas') return refHandWinner(h.rounds.map(r => r.result).filter(x => x !== undefined), team(h.mano));
    if (h.reason === 'noquiero') return team(pre.top.caller);
    if (h.reason === 'mazo') return 1 - team(s);
    return -1;
  }
  if (e.why === 'envido') {
    if (a.t === 'mazo') return 1 - team(s);
    return a.t === 'noquiero' ? team(pre.top.caller) : bestOf(x => !h.folded[x], envidoOf);   // ASART 8.5: el que se fue no muestra
  }
  const fr = h.flor.result;
  if (fr.how === 'sola') return team(h.flor.holders[0]);
  if (/-noquiero$/.test(fr.how)) return team(pre.top.caller);
  return bestOf(x => h.flor.holders.indexOf(x) >= 0 && !h.folded[x], florOf);
}
function checkRules(m, h, pre, a, s, bad) {
  const T = team(s);
  // ASART 8.3: el que se va al mazo no juega más; la mano se pierde cuando se va todo el equipo
  if (pre.folded[s]) bad('jugó alguien que ya se había ido al mazo');
  if (a.t === 'mazo' && pre.top && pre.top.kind === 'truco' && !(h.over && (h.reason === 'mazo' || h.reason === 'fin'))) bad('contestó el truco yéndose al mazo y la mano sigue');
  if (a.t === 'mazo' && !(pre.top && pre.top.kind === 'truco')) {
    const quedan = h.seats.some(x => x !== s && team(x) === T && !pre.folded[x]);
    if (quedan && h.reason === 'mazo') bad('la mano se terminó aunque quedaban compañeros en juego');
    if (quedan && !h.folded[s]) bad('se fue al mazo y sigue en la mano');
    if (!quedan && !h.over) bad('se fue todo el equipo al mazo y la mano sigue');
  }
  // 16. un canto lo contesta (o lo sube) siempre el otro equipo
  if (pre.top && a.t !== 'flor' && T === team(pre.top.caller)) bad('respondió o subió el mismo equipo que cantó');
  if (ENV_CALLS.indexOf(a.t) >= 0 && !(pre.top && pre.top.kind === 'envido')) {
    if (pre.rounds !== 1) bad('envido fuera de la primera baza');
    if (pre.truco !== 0) bad('envido con el truco ya querido');
    const caller = h.hist.at(-1).seat;
    if (pre.played0[caller] || pre.folded[caller] || team(s) !== team(caller)) bad('envido de alguien no habilitado');
    if (pre.florSungAny) bad('envido con una flor cantada');
    if (pre.top && (pre.top.kind !== 'truco' || pre.top.level !== 1)) bad('envido encima de otro canto');
  }
  const lvl = TRUCO_CALL.indexOf(a.t) + 1;
  if (lvl > 0) {
    if (pre.top && pre.top.kind === 'truco') { if (lvl !== pre.top.level + 1) bad('subida de truco salteada'); }
    else {
      if (lvl !== pre.truco + 1) bad('truco salteado');
      if (pre.truco > 0 && pre.trucoTeam !== T) bad('subió el truco quien no tenía el quiero');
    }
  }
  if ((a.t === 'quiero' || lvl > 0) && pre.top && pre.top.kind === 'truco' && !h.over && h.trucoTeam !== T) bad('el quiero no pasó al que aceptó');
  if (h.pend.length > 2) bad('pila de cantos imposible');
  h.pend.forEach((p, i) => { if (p.kind === 'truco' && i !== 0) bad('truco apilado encima de otro canto'); });
  if (h.pend.length === 2 && h.pend[0].kind === h.pend[1].kind) bad('dos cantos iguales apilados');
}
function checkRounds(h, bad) {
  const res = [];
  h.rounds.forEach((r, i) => {
    const prev = h.rounds[i - 1];
    // al empezar la baza siguen en juego los que no se fueron al mazo en una baza anterior
    const vivo = x => !(h.foldedAt[x] < i);
    let exp = i === 0 ? h.mano : prev.result === 'P' ? (RULES.pardaSale === 'mano' ? h.mano : prev.leader) : prev.winSeat;
    for (let k = 0; k < h.seats.length && !vivo(exp); k++) exp = h.seats[(h.seats.indexOf(exp) + 1) % h.seats.length];
    if (r.leader !== exp) bad('salió quien no correspondía en la baza ' + (i + 1));
    // se tira en orden desde el que sale; solo se saltea a los que se fueron al mazo
    const li = h.seats.indexOf(r.leader), orden = [];
    for (let k = 0; k < h.seats.length; k++) orden.push(h.seats[(li + k) % h.seats.length]);
    const tiran = orden.filter(x => r.plays.some(p => p.seat === x));
    r.plays.forEach((p, k) => { if (p.seat !== tiran[k]) bad('se jugó fuera de orden'); });
    const hasta = r.plays.length ? orden.indexOf(r.plays[r.plays.length - 1].seat) : -1;
    for (let k = 0; k <= hasta; k++) if (!r.plays.some(p => p.seat === orden[k]) && !(h.foldedAt[orden[k]] <= i)) bad('se salteó a alguien que seguía en la mano');
    if (r.result === undefined) return;
    for (const x of h.seats) if (!r.plays.some(p => p.seat === x) && !(h.foldedAt[x] <= i)) bad('baza cerrada sin que tire alguien que seguía en la mano');
    let max = -1; for (const p of r.plays) max = Math.max(max, p.card.rank);
    const tops = r.plays.filter(p => p.card.rank === max), teams = new Set(tops.map(p => team(p.seat)));
    const expRes = teams.size === 1 ? team(tops[0].seat) : 'P';
    if (r.result !== expRes) bad('baza mal resuelta');
    res.push(r.result);
    const w = refHandWinner(res, team(h.mano));
    if (w !== null && i < h.rounds.length - 1) bad('la mano siguió después de estar definida');
  });
  if (h.reason === 'bazas' && refHandWinner(res, team(h.mano)) !== h.winner) bad('ganador de la mano mal calculado');
}
function checkDeal(m, prev, preScores, bad, cfg) {
  const d = m.deal, w = REF_PICA[m.target], hi = Math.max(preScores[0], preScores[1]);
  const inWin = m.n === 6 && cfg.picaPica !== false && hi >= w[0] && hi <= w[1];   // la opción pedida, no la del motor
  if (!!d.inWin !== inWin) bad('ventana del pica pica mal calculada');
  const shouldPica = inWin && !(prev && prev.inWin && prev.kind === 'pica');   // ASART 10.2
  if ((d.kind === 'pica') !== shouldPica) bad('pica pica fuera de su ventana');
  if (d.kind === 'pica') {
    if (d.hands.length !== 3) bad('pica pica sin tres duelos');
    d.hands.forEach((hh, i) => { const a = (d.mano + i) % 6; if (hh.seats[0] !== a || hh.seats[1] !== (a + 3) % 6 || hh.mano !== a) bad('duelo mal armado'); });
  } else if (d.hands.length !== 1 || d.hands[0].mano !== d.mano || d.hands[0].seats.length !== m.n) bad('mano redonda mal armada');
  const ids = new Set();
  for (const k in d.cards) for (const c of d.cards[k]) { if (ids.has(c.id)) bad('carta repetida en el reparto'); ids.add(c.id); }
  if (ids.size !== 3 * m.n) bad('reparto incompleto');
}
function checkHand(m, h, bad) {
  for (const s of h.seats) {
    if (h.orig[s].length !== 3) bad('mano con ' + h.orig[s].length + ' cartas');
    const pl = playedBy({ rounds: h.rounds }, s);
    if (h.folded[s]) { if (h.cards[s].length) bad('se fue al mazo y le quedaron cartas en la mano'); }
    else if (pl.length + h.cards[s].length !== 3) bad('cartas jugadas + en mano != 3 (asiento ' + s + ')');
    for (const c of pl) if (!h.orig[s].some(d => d.id === c.id)) bad('jugó una carta que no tenía');
  }
  if (h.rounds.length > 3) bad('más de 3 bazas');
  for (const r of h.rounds) {
    if (r.plays.length > h.seats.length) bad('baza con demasiadas cartas');
    if (new Set(r.plays.map(p => p.seat)).size !== r.plays.length) bad('un jugador tiró dos veces en la misma baza');
  }
  if (h.truco < 0 || h.truco > 3) bad('nivel de truco imposible');
  if (h.over && h.reason !== 'fin' && h.env.status === 'cantado') bad('mano terminada con un envido sin resolver');
  if (h.over && h.reason !== 'fin' && h.flor.status === 'contest') bad('mano terminada con una flor sin resolver');
  const c = h.env.calls;
  if (c.filter(x => x === 'envido').length > 2 || c.filter(x => x === 'real').length > 1 || c.filter(x => x === 'falta').length > 1) bad('cadena de envido imposible ' + c);
  if (c.indexOf('falta') >= 0 && c.indexOf('falta') !== c.length - 1) bad('algo después de la falta envido');
  if (c.indexOf('real') >= 0 && c.slice(c.indexOf('real')).indexOf('envido') >= 0) bad('envido después del real envido');
}
function runMatch(cfg, rep, o, g) {
  const human = cfg.human != null ? cfg.human : ((g || 0) % 3 === 2 ? 0 : -1);
  const m = newMatch(Object.assign({ skill: o.skill || 'normal' }, cfg, { human }));
  if (o.mixedSkills) { m.skills = {}; for (let s = 0; s < m.n; s++) m.skills[s] = s % 2 ? o.mixedSkills[1] : o.mixedSkills[0]; }
  const bad = msg => { throw new Error(msg + ' [partida ' + JSON.stringify(cfg) + ', mano ' + m.handNo + ', tanteador ' + m.scores + ']'); };
  // Con {random}, algunas partidas arrancan con un tanteador al azar para llegar a casos raros
  // (la falta en el límite de las malas, el resto con los dos en las malas, el final del pica pica).
  if (o.random && R() < 0.4) m.scores = [Math.floor(R() * m.target), Math.floor(R() * m.target)];
  startDeal(m);
  checkDeal(m, null, m.scores.slice(), bad, cfg);
  rep.tipos[m.deal.kind] = (rep.tipos[m.deal.kind] || 0) + 1;
  let steps = 0, prevScores = m.scores.slice(), prevMano = m.mano, handSteps = 0, lastDeal = m.deal;
  while (!m.over) {
    const h = currentHand(m);
    if (h.over) {
      checkRounds(h, bad);
      rep.manos++; handSteps = 0;
      const prevDeal = m.deal, pre = m.scores.slice();
      nextStep(m);
      if (m.deal !== lastDeal) {
        if (m.deal.mano !== (prevMano + 1) % m.n) bad('la mano no rotó');
        checkDeal(m, prevDeal, pre, bad, cfg);
        prevMano = m.deal.mano; lastDeal = m.deal;
        rep.tipos[m.deal.kind] = (rep.tipos[m.deal.kind] || 0) + 1;
      }
      continue;
    }
    const s = actorOf(m), L = legal(m, s);
    if (!L.length) bad('cuelgue: nadie puede actuar');
    for (const x of h.seats) if (x !== s && legal(m, x).length) bad('puede actuar alguien a quien no le toca');
    const pre = snapshot(m, h);
    let a;
    if (o.random && R() < o.random) a = pick(L);
    else {
      const fb = AI.fallbacks;
      a = AI.decide(m, s);
      if (AI.fallbacks !== fb || !L.some(x => sameAction(x, a))) bad('la IA eligió una acción ilegal');
    }
    m.ev.length = 0;
    const preFR = h.flor.result;
    act(m, a);
    rep.acciones++; steps++; handSteps++;
    rep.cantos[a.t] = (rep.cantos[a.t] || 0) + 1;
    checkRules(m, h, pre, a, s, bad);
    for (const e of m.ev) if (e.k === 'pts') {
      const exp = expectedPts(m, h, pre, a, s, e);
      if (e.nominal !== exp) bad('puntaje imposible: ' + e.nominal + ' por ' + e.why + ' (se esperaba ' + exp + ')');
      if (e.team !== refTeam(m, h, pre, a, s, e)) bad('puntos al equipo equivocado por ' + e.why);
      if (e.pts !== Math.min(e.nominal, m.target - (e.scores[e.team] - e.pts))) bad('tope de puntaje mal aplicado');
      rep.puntos[e.why] = (rep.puntos[e.why] || 0) + e.pts;
    }
    // y que no falten puntos: cada cosa que se resolvió en esta acción tiene que haberse anotado
    const had = w => m.ev.some(e => e.k === 'pts' && e.why === w);
    if (h.over && /^(bazas|noquiero|mazo)$/.test(h.reason) && !had('truco')) bad('mano terminada sin anotar sus puntos (' + h.reason + ')');
    if (pre.top && pre.top.kind === 'envido' && (a.t === 'quiero' || a.t === 'noquiero') && !had('envido')) bad('envido resuelto sin anotar');
    if (a.t === 'mazo' && refMazoEnvido(m, h, pre, s) && !had('envido') && h.reason === 'mazo') bad('mazo con derecho a envido sin su punto de envido');
    if (!preFR && h.flor.result && !had('flor') && h.reason !== 'fin') bad('flor resuelta sin anotar');
    m.ev.length = 0;
    for (let t = 0; t < 2; t++) {
      if (!Number.isInteger(m.scores[t]) || m.scores[t] < prevScores[t]) bad('tanteador imposible ' + m.scores);
      if (m.scores[t] > m.target) bad('tanteador pasado de la meta ' + m.scores);
    }
    prevScores = m.scores.slice();
    checkHand(m, h, bad);
    if (handSteps > 60) bad('mano colgada (más de 60 acciones)');
    if (steps > 30000) bad('partida colgada');
  }
  const last = currentHand(m);
  if (last.over) { rep.manos++; if (last.reason !== 'fin') checkRounds(last, bad); }
  if (m.scores[m.winner] !== m.target || m.scores[1 - m.winner] >= m.target) bad('final imposible ' + m.scores);
  if (m.handNo > 400) bad('demasiadas manos');
  rep.partidas++; rep.ganadas[m.winner]++;
  const key = cfg.players + 'j-' + cfg.target + (cfg.flor ? '-flor' : '') + (cfg.players === 6 && cfg.picaPica === false ? '-sin-pica' : '');
  const pm = rep.porModo[key] = rep.porModo[key] || { partidas: 0, repartidas: 0 };
  pm.partidas++; pm.repartidas += m.handNo;
  rep.maxManos = Math.max(rep.maxManos, m.handNo);
  return m;
}
function simReport() {
  return { partidas: 0, manos: 0, acciones: 0, errores: [], ganadas: [0, 0], porModo: {}, cantos: {}, puntos: {}, tipos: {}, maxManos: 0 };
}
// Juega la partida número g de una simulación (el modo rota entre SIM_CONFIGS; una de cada
// tres la juega "con humano" en el asiento 0, para recorrer los caminos del capitán).
function simGame(rep, g, o) {
  o = o || {};
  const configs = o.configs || SIM_CONFIGS;
  const cfg = Object.assign({}, configs[g % configs.length], o.config || {});
  try { runMatch(cfg, rep, o, g); }
  catch (e) { rep.errores.push({ partida: g, config: cfg, error: String(e && e.message || e), stack: e && e.stack }); }
}
function simulate(n, o) {
  o = o || {};
  n = n || 200;
  if (o.seed != null) seedRng(o.seed);
  const t0 = Date.now(), rep = simReport();
  for (let g = 0; g < n; g++) simGame(rep, g, o);
  rep.segundos = (Date.now() - t0) / 1000;
  if (o.seed != null) seedRng(null);
  return rep;
}

root.TrucoCore = {
  RULES, DECK, CARD, TRUCO_PTS, TRUCO_CALL, ENV_CALLS, cardName, envidoOf, isFlor, florOf, strength,
  envidoRaises, envidoQuerido, envidoNoQuerido, envidoLabel, faltaPts, handWinner, team,
  newMatch, startDeal, nextStep, currentHand, actorOf, legal, act, viewFor, senas, equity,
  AI, simulate, simReport, simGame, SIM_CONFIGS, seedRng, newModel, rates, rawRates, NEUTRAL, shownCards, envidoCards, publicCards, envidoSeat
};
if (typeof module !== 'undefined') module.exports = root.TrucoCore;
})(typeof window !== 'undefined' ? window : globalThis);
