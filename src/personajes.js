(function(root){
'use strict';
// Riesgo modifica la decisión ante probabilidades parejas, espera regula cuánto
// se guarda un buen juego. El tiempo nunca depende de las cartas ocultas.
const params=[
  ['ramon','Ramón','El veterano','Espera el momento justo y te apura cuando aflojás.','tomas','tranquilo',1,1.12,.02,.45, .92],
  ['rosa','Rosa','La estratega','Mide los tantos y te devuelve la apuesta.','elena','picaro',1,.88,.035,.32, .78],
  ['pocho','Pocho','El chamuyero','Le encanta venderte una mano que no tiene.','mateo','efusivo',1.03,2.45,.11,.10,.65],
  ['chola','Chola','La tapada','Cuando te deja pasar, desconfiá.','valentina','picaro',.98,1.35,-.01,.62,.94],
  ['beto','Beto','El paciente','Cuida los puntos y rara vez se juega el resto.','tomas','tranquilo',.96,.43,-.09,.26,1],
  ['tito','Tito','El calentón','Sale a los gritos y casi siempre redobla.','mateo','efusivo',1.08,1.6,.14,.06,.51],
  ['marta','Marta','La calculadora','Lee tus apuestas y cuida cada tanto del final.','elena','tranquilo',1.05,.64,-.015,.38,.81],
  ['lucho','Lucho','El tucumano','No se apura. Te busca la vuelta hasta la última carta.','tomas','picaro',1.025,1.7,.06,.53,.90],
  ['vos','Vos','Masculina','','vos','picaro',1,1,0,0,0]
];
const all=params.map(([id,name,nick,bio,voz,mood,rate,bluff,risk,wait,pace],index)=>
  ({id,name,nick,bio,voz,mood,rate,pace,index,ai:{bluff,risk,wait,agg:1+risk*2}}));
const players=Object.fromEntries(all.map(p=>[p.id,p]));
// Las voces de «Vos» comparten un único asiento y no participan del sorteo de rivales.
const playerVoices=[players.vos];
if(root.TOMAS_NUEVAS?.jugadora){
  playerVoices.push({...players.vos,id:'jugadora',voz:'jugadora',nick:'Femenina'});
}
const voices=Object.fromEntries([...playerVoices,...all.filter(p=>p.id!=='vos')].map(p=>[p.id,p]));
function playerVoice(choice){
  if(choice==='sin'||choice==='ninguna')return null;
  if(choice==='varon')return players.beto;
  if(choice==='mujer')return players.marta;
  return playerVoices.find(p=>p.id===choice)||players.vos;
}
function avatar(id,pose='',extra=''){
  const p=players[id]||players.vos;
  return `<span class="portrait ${pose} ${extra}" style="--px:${p.index%3*50}%;--py:${Math.floor(p.index/3)*50}%" aria-hidden="true"></span>`;
}
function cast(o,watch=false){
  const lead=players[o.rival]&&o.rival!=='vos'?o.rival:all[Math.floor(Math.random()*7)].id;
  const order=['beto','chola','marta','pocho','tito','rosa','ramon'].filter(k=>k!==lead);
  return [watch?order.pop():'vos',lead,...order].slice(0,o.players);
}
// Código de señas de esta mesa. El gesto puede repetirse sin perder el turno.
const codes=[
  ['ancho','Ceja arriba','Ancho de espada'],
  ['guino','Guiño','Ancho de basto'],
  ['derecha','Boca a tu derecha','Siete de espada'],
  ['izquierda','Boca a tu izquierda','Siete de oro'],
  ['tres','Labio de abajo','Tres'],
  ['nada','Ojos cerrados','Sin bravas']
];
function sign(id){
  return id==null?5:({'1e':0,'1b':1,'7e':2,'7o':3}[id]??4);
}
function gesture(n){
  const [kind,desc]=codes[n];
  return `<svg class="gesture ${kind}" viewBox="0 0 80 80" role="img" aria-label="${desc}">
  <circle cx="40" cy="40" r="37" fill="#ffdc95" stroke="#382214" stroke-width="3"/>
  <path d="M9 40Q18 82 60 66Q24 90 9 40" fill="#da863b"/>
  <g stroke="#392217" stroke-width="4" fill="none" stroke-linecap="round">
  <path class="brow" d="M14 29Q22 23 31 27"/><path d="M49 27Q58 23 66 29"/>
  <path class="eye eye1" d="M23 37v5"/><path class="eye eye2" d="M57 37v5"/>
  <path class="lid lid1" d="M17 40q6 3 12 0"/><path class="lid lid2" d="M51 40q6 3 12 0"/>
  <path class="mouth" d="M29 56Q40 59 51 56"/><path class="lip" d="M34 62h12"/>
  </g></svg>`;
}
function think(p,v){
  const close=Math.max(...v.scores)>=v.target-3;
  return (v.top?240:150)+p.pace*(Math.random()*360+(close?360:70));
}
root.Gente={players,all,voices,playerVoices,playerVoice,avatar,cast,codes,sign,gesture,think};
})(globalThis);
