(function(root){
'use strict';
const C=TrucoCore;
// Resolver el duelo a cartas vistas desde el abandono, sin inventar cantos.
// A cada jugador le alcanza encontrar una jugada ganadora contra todas las
// respuestas del otro. Como quedan tres cartas o menos se agota el árbol.
function alternative(r){
  if(r.seats.length!==2||!r.seats.includes(0))return '';
  const quit=r.choices.findIndex(a=>a.seat===0&&(a.t==='mazo'||a.t==='noquiero'&&a.to==='truco'));
  if(quit<0)return '';
  const hand=[r.hands[0],r.hands[r.seats.find(s=>s%2)]].map(a=>a.slice());
  const mano=r.mano%2;
  function put(p,id){
    const t=p.turn, next=p.left.map(a=>a.slice());
    next[t].splice(next[t].indexOf(id),1);
    if(!p.first)return {left:next,first:id,turn:1-t,res:p.res};
    const diff=C.CARD[id].rank-C.CARD[p.first].rank;
    const result=diff>0?t:diff<0?1-t:'P';
    return {left:next,turn:result==='P'?1-t:result,res:p.res.concat(result)};
  }
  function solve(p){
    const w=C.handWinner(p.res,mano);
    if(w!=null)return {w};
    for(const id of p.left[p.turn]){
      if(solve(put(p,id)).w===p.turn)return {w:p.turn,id};
    }
    return {w:1-p.turn};
  }
  let start={left:hand,turn:mano,res:[]};
  for(const a of r.choices.slice(0,quit))if(a.t==='play')start=put(start,a.c);
  const result=solve(start);
  if(result.w===1)return 'Con las cartas a la vista, el rival podía ganar las bazas incluso si jugabas perfecto.';
  return 'Al retirarte todavía podías ganar las bazas a cartas vistas'+(result.id?' jugando '+C.cardName(result.id):', sin importar qué tirara el rival')+'.';
}
let current,timer;
function stop(){clearTimeout(timer);if(current)current.playing=false}
function load(r,names,v){
  stop();
  const actions=r.log.map((e,i)=>({e,i})).filter(({e})=>Tablero.logLine(e,names,v));
  current={r,names,v,actions,pos:0,playing:false};
  return '<div id="replay"></div>';
}
function frame(){
  const box=UI.$('#replay');if(!box||!current)return stop();
  const {r,names,v,actions,pos,playing}=current, {esc,button,icon,ib}=UI;
  const past=actions.slice(0,pos),{e,i}=past.at(-1)||{};
  const bluff=r.bluffs.some(b=>b.event===i&&i!=null);
  const full=pos===actions.length;
  const cards=r.seats.map(s=>{
    const mine=past.filter(a=>a.e.k==='play'&&a.e.seat===s);
    return `<div class="${s===e?.seat?'now':''}"><span>${esc(names[s])} ${s===r.mano?'· Mano':''}</span>
      <div>${r.hands[s].map(id=>{
        const played=mine.find(a=>a.e.card===id);
        return UI.card(id,played?played.i===i?'current':'used':'');
      }).join('')}</div></div>`;
  }).join('');
  box.innerHTML=`<div class="recap">${cards}</div><div class="playback">
    <span class="replayEvent" aria-live="polite">${e?Tablero.logLine(e,names,v):'Reparto · Todas las cartas a la vista'}${bluff?' <b>· Fue un engaño</b>':''}</span>
    <div class="row">${ib('back','Jugada anterior','step:-1')}
    ${button('animate',playing?'Pausar':full?'Repetir':icon('play',15)+'Reproducir','primary')}
    ${ib('go','Jugada siguiente','step:1')}<small>${pos} / ${actions.length}</small></div>
    <input type="range" aria-label="Jugada" id="position" min="0" max="${actions.length}" value="${pos}">
    </div>`;
  if(playing&&!full)timer=setTimeout(()=>step(1,true),1300);
  if(full)stop();
}
function step(change,auto=false){
  stop();if(!current)return;
  current.pos=Math.min(current.actions.length,Math.max(0,current.pos+change));
  current.playing=auto&&current.pos<current.actions.length;frame();
}
function play(){
  if(!current)return;
  if(current.playing)return step(0);
  if(current.pos===current.actions.length)current.pos=0;
  step(1,true);
}
function seek(index){if(current)step(index-current.pos)}
root.Repeticion={load,frame,stop,step,play,seek,alternative};
})(globalThis);
