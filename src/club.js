(function(root){
'use strict';
const C=root.TrucoCore;
const stages=[
  ['Patio de casa','Beto','facil',15,false,2,'El primer chico','Asegurá la primera baza antes de arriesgar.','yerba'],
  ['Bar de la esquina','Tito','facil',15,false,2,'El calentón','No todas las subidas de Tito traen buenas cartas.','noche'],
  ['Club del barrio','Chola','normal',15,false,4,'En pareja','Mirá las señas de tu compañero.','vino'],
  ['Peña del norte','Lucho','normal',15,true,2,'De visita en Tucumán','Hay flor. Tres del mismo palo cambian la mano.','tierra'],
  ['Copa municipal','Pocho','normal',30,false,6,'Pica pica','Del 5 al 24 también se juega mano a mano.','yerba'],
  ['Campeonato provincial','Rosa','dificil',30,false,2,'La estratega','Rosa aprende qué hacés cuando te aprietan.','noche'],
  ['Liga regional','Marta','dificil',30,true,4,'En equipo','La flor anula el envido. Cuidá los tantos de tu dupla.','vino'],
  ['Final nacional','Ramón','dificil',30,false,2,'La última mesa','Ramón se acuerda de cómo jugaste.','oro']
].map(([name,rival,skill,target,flor,players,title,hint,felt],i)=>({i,name,title,hint,felt,opts:{
  rival:root.Gente.all.find(p=>p.name===rival).id,skill,target,flor,players,picaPica:true,stage:i}}));
const prizes={2:'Paño bordó',3:'Dorso Cerro de colores',4:'Paño de cuero',5:'Dorso Litoral',8:'Paño de campeón'};
const themes={yerba:'Paño de club',noche:'Noche azul',vino:'Bordó',tierra:'Cuero tostado',oro:'Verde campeón'};
const levels=['facil','normal','dificil'];
const skillNames={facil:'Fácil',normal:'Normal',dificil:'Difícil'};
const lessons=[
  {title:'Las bravas',q:'Tocá la carta que gana esta baza.',cards:['7o','1b','7e'],card:true,ok:1,
    why:'El ancho de basto solo pierde contra el ancho de espada. Después vienen el siete de espada y el de oro.'},
  {title:'Contá los tantos',q:'¿Cuánto tenés de envido?',cards:['5o','7o','3c'],answers:['15','32','35'],ok:1,
    why:'Con dos oros sumás 20, el 5 y el 7. El 3 de copa queda afuera.'},
  {title:'La tercera es parda',q:'Ganaste la primera y perdiste la segunda. La tercera empata. ¿Quién se lleva la mano?',answers:['Vos','El rival','Se reparte de nuevo'],ok:0,
    why:'Al empatar la tercera después de una baza para cada lado, gana quien hizo primera.'},
  {title:'La seña del compañero',q:'¿Qué carta te está anunciando?',gesture:1,answers:['Tres','Ancho de espada','Ancho de basto'],ok:2,
    why:'En esta mesa el guiño significa ancho de basto. Levantar una ceja anuncia el de espada.'},
  {title:'Jugá de pie',q:'Sos el último. Tu compañero jugó el 3 de copa y los dos rivales ya tiraron reyes. Tocá la carta que mejor conserva tus recursos.',cards:['1e','4b','7o'],card:true,ok:1,
    why:'El tres ya gana la baza. Guardá las dos bravas para después.'},
  {title:'El costo de mentir',q:'Vas 28 a 29. Si cantás truco y te dicen que sí, ¿qué pasa si perdés?',answers:['Seguís jugando','Perdés el partido'],ok:1,
    why:'Al rival le falta uno. Incluso sin cantar te ganaría el partido si gana la mano. Un engaño a tiempo puede forzar que se retire.'},
  {title:'Envido primero',q:'Te cantan truco. Todavía no tiraste y tenés 33. ¿Cómo conservás la oportunidad de jugar el envido?',cards:['6b','7b','12e'],answers:['Quiero y después envido','Envido antes de contestar','Juego el siete'],ok:1,
    why:'Al aceptar el truco se cierra el envido. Podés jugarlo primero y después contestar el truco pendiente.'},
  {title:'Una flor escondida',q:'Con flor habilitada, ¿cuánto vale tu combinación?',cards:['3c','12c','6c'],answers:['9','29','39'],ok:1,
    why:'La flor suma 20 y los valores de las tres cartas del mismo palo. El rey vale cero.'},
  {title:'El final',q:'Vas 21 a 27 en una redonda a 30. Ganás la falta envido. ¿Cómo quedan?',answers:['24 a 27','30 a 27','27 iguales'],ok:0,
    why:'En buenas vale lo que le falta al que va ganando. En este caso son tres tantos.'}
];
function empty(){return {games:0,wins:0,streak:0,best:0,stage:0,lessons:[],env:0,tru:0,flor:0,quatro:0,duels:0,byRival:{},bySkill:{}}}
function completed(b,match){
  const win=match.winner===0,o=match.opts;
  b.games++;if(win)b.wins++;
  b.streak=win?b.streak+1:0;b.best=Math.max(b.best,b.streak);
  for(const [key,id] of [['byRival',match.cast[1]],['bySkill',o.skill]]){
    const row=b[key][id]??={games:0,wins:0};row.games++;if(win)row.wins++;
  }
  for(const r of match.reviews){
    if(r.duel&&r.seats.includes(0)&&r.won===0)b.duels++;
    for(const e of r.log)if(e.k==='pts'&&e.team===0){
      if(e.why==='envido')b.env+=e.pts;
      if(e.why==='flor')b.flor+=e.pts;
      if(e.why==='truco'){b.tru+=e.pts;if(e.nominal===4)b.quatro++}
    }
  }
  if(win&&o.stage===b.stage&&b.stage<stages.length)b.stage++;
  return b;
}
function awards(b){
  return [
    ['Primera ronda','Ganá una partida',b.wins>0],
    ['De racha','Ganá tres seguidas',b.best>=3],
    ['Vale cuatro','Cobrá un vale cuatro',b.quatro>0],
    ['Flor de suerte','Sumá puntos con flor',b.flor>0],
    ['Mano a mano','Ganá un duelo de pica pica',b.duels>0],
    ['Del club','Completá la escuela',b.lessons.length===lessons.length],
    ['Campeón nacional','Completá las ocho mesas',b.stage===8]
  ];
}
// Probabilidad exacta del envido contra un reparto uniforme desconocido.
// No se condiciona a los cantos ni se utiliza información del adversario real.
function odds(cards,mano) {
  const rest=C.DECK.filter(c=>!cards.includes(c.id)),my=C.envidoOf(cards.map(id=>C.CARD[id]));
  let hits=0,total=0;
  for(let i=0;i<rest.length;i++)for(let j=i+1;j<rest.length;j++)for(let k=j+1;k<rest.length;k++){
    const other=C.envidoOf([rest[i],rest[j],rest[k]]);
    total++;if(my>other||mano&&my===other)hits++;
  }
  return Math.round(100*hits/total);
}
function analysis(r) {
  if(!r.hands[0])return 'Este duelo lo jugaron tus compañeros.';
  const out=[],op=r.seats.find(x=>x%2);
  if(r.seats.length===2&&!r.log.some(e=>e.key==='flor')){
    const [a,b]=[0,op].map(s=>C.envidoOf(r.hands[s].map(i=>C.CARD[i])));
    const higher=a>b||a===b&&r.mano===0;
    out.push(`Tenías ${a} de envido contra ${b}. Frente a un reparto al azar ganabas el ${odds(r.hands[0],r.mano===0)} % de las veces, antes de escuchar los cantos.`);
    if(r.choices.some(x=>x.seat===0&&x.to==='envido'&&x.t==='noquiero'))out.push(higher?'Si aceptabas ese envido, lo ganabas.':'Bien dejado ese envido. Tenías menos o perdías de mano.');
    if(!r.choices.some(x=>C.ENV_CALLS.includes(x.t))&&a>=28)out.push('Había tantos para proponer un envido antes de tirar.');
  }
  if(r.bluffs.length)out.push('La compu marcó como engaño '+r.bluffs.map(b=>b.kind+(b.won?' y le salió':'')).join(', ')+'.');
  if(r.choices.some(a=>a.seat===0&&a.t==='mazo')&&r.log.some(e=>e.mazo))out.push('Al irte con el envido abierto regalaste un tanto adicional.');
  if(r.log.some(e=>e.k==='round'&&e.result==='P'))out.push('Con una parda manda la primera baza con ganador. Si empatan las tres, gana el equipo mano.');
  if(!out.length)out.push('Revisá el orden de las bazas y las cartas que quedaron sin jugar.');
  return out.join(' ');
}
root.Club={stages,prizes,themes,levels,skillNames,lessons,empty,completed,awards,analysis,odds};
})(globalThis);
