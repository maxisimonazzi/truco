(function(root){
'use strict';
const {button,ib,esc,icon,pref,card,back,sun}=UI, G=Gente, C=TrucoCore, M=Mesa;
const side=v=>v.seat<0?0:v.seat%2;
const team=(v,i)=>v.seat<0?['Celeste','Coral'][i]:i===side(v)?(v.n===2?'Vos':'Nosotros'):(v.n===2?'Rival':'Ellos');
function score(v,i){
  const n=v.scores[i],good=v.target===30&&n>15;
  return `<div class="score team${i===side(v)?0:1}"><div class="tally"><strong>${team(v,i)}</strong>${pref.contador!=='simple'?`<span class="sticks">${CardArt.matches(good?n-15:n)}</span>`:''}</div><b>${n}</b>${good?'<sup title="Buenas">B</sup>':''}</div>`;
}
function mast(v,net){
  return `${UI.titleBar()}
    <div class="scores">${score(v,side(v))}<div class="goal"><b>A ${v.target}</b><small>Mano ${v.no}</small></div>${score(v,1-side(v))}</div>
    <div class="row controls">${net?ib('chat','Sala y chat'):''}${ib(pref.silencio?'mute':'volume','Sonido','mute')}${ib('history','Ver historial') }${ib('menu','Menú de partida')}</div>`;
}
function signs(sig,s,full=false){
  if(!sig)return '';
  const codes=sig.bravas.length?sig.bravas.map(G.sign):[5],show=pref.senas!=='experto';
  const labels=codes.map(n=>G.codes[n][2]);
  if(!full)return button('signal:'+s,codes.map(G.gesture).join('')+
    (show?`<span>${pref.senas==='guiado'?labels.join(' · ')+'<br>':''}${sig.tantos} ${sig.flor?'de flor':'tantos'}</span>`:''),'sig','aria-label="Repetir señas"');
  return `<div class="signals">${codes.map(n=>`<div>${G.gesture(n)}<b>${G.codes[n][1]}</b>${show?G.codes[n][2]:''}</div>`).join('')}</div>
    ${show?`<p>${sig.tantos} tantos de ${sig.flor?'flor':'envido'}.</p>`:'<p>Modo experto. Leé las señas sin ayuda.</p>'}`;
}
function fan(ids,count,deal){
  const cards=ids||Array(count).fill(null);
  return `<div class="backs ${deal?'dealt':''}">${cards.map((id,i)=>`<span class="card" style="--i:${i};--r:${(i-(cards.length-1)/2)*11}deg">${id?UI.face(id):back()}</span>`).join('')}</div>`;
}
function place(v,who,names,st,s,loc){
  const isActive=s===v.actor, isMe=s===v.seat, same=s%2===side(v),fold=v.folded[s];
  const talking=st.speaking&&st.bubble.seat===s;
  const winner=v.over?v.winner:v.won;
  // Actuación según el diálogo y los resultados públicos, nunca la fuerza de la mano.
  let pose=isActive&&v.top?'duda':'';
  if(v.end)pose=s%2===winner?'festejo':'derrota';
  if(talking){
    if(st.bubble.shout)pose='canto';
    else if(['noquiero','mazo','achico','conflornoquiero'].includes(st.bubble.key))pose='derrota';
    else if(['q_ganar','q_apuro','q_mentira'].includes(st.bubble.key))pose='festejo';
    pose+=' hablando';
  }
  return `<div class="place ${loc} team${same?0:1} ${isActive?'active':''} ${fold?'fold':''} ${isMe?'mine':''}">
    ${isMe?'':G.avatar(who[s],pose)}<span class="plaquette">${esc(names[s])}${s===v.mano?'<i title="Mano">M</i>':''}</span>
    ${fold?'<small>Al mazo</small>':isMe?'':fan(v.hands[s],v.counts[s],st.deal)}
    ${signs(v.signals[s],s)}</div>`;
}
function placed(v,s,loc,play){
  const played=v.rounds.flatMap((r,i)=>r.plays.filter(p=>p.seat===s).map(p=>({...p,i,win:r.win===s})));
  return `<div class="played ${loc}">${played.map(({id,i,win})=>
    `<span class="on-table ${win?'won':''} ${play===id?'arrive':''}" style="--r:${(C.CARD[id].rank*7+i*3+s)%13-6}deg">${card(id)}${win?`<i>${icon('check',12)}</i>`:''}</span>`).join('')}</div>`;
}
function hand(v,deal){
  const cards=v.hands[v.seat];
  if(!cards||!v.seats.includes(v.seat)||v.folded[v.seat])return '';
  const orig=cards.concat(v.rounds.flatMap(r=>r.plays.filter(p=>p.seat===v.seat).map(p=>p.id))).map(id=>C.CARD[id]);
  const flor=v.flor&&C.isFlor(orig);
  return `<div class="hand ${deal?'dealt':''}">
    ${pref.ayuda&&orig.length===3?`<span class="myenv">${flor?'Flor '+C.florOf(orig):'Envido '+C.envidoOf(orig)}</span>`:''}
    ${cards.map((id,i)=>{
      const can=v.actions.some(a=>a.c===id);
      return `<button class="palm" data-do="card:${id}" title="Jugar ${C.cardName(id)} (${i+1})" style="--r:${(i-(cards.length-1)/2)*7}deg;--i:${i};--dy:${Math.abs(i-(cards.length-1)/2)*.055}" ${can?'':'disabled'}>${card(id)}<kbd>${i+1}</kbd></button>`;
    }).join('')}</div>`;
}
function detail(v,names,st) {
  const actor=esc(names[v.actor]),call=esc(M.called(v)),waiting=v.actor!==v.seat;
  if(v.end)return '';
  if(st.busy&&(st.speaking||v.actor==null))return 'Se está jugando';
  if(st.deal)return 'Repartiendo…';
  if(v.top) return `${call} · ${waiting?'Responde '+actor:'Tu respuesta'}`;
  if(v.folded[v.seat])return 'Estás al mazo · Juega '+actor;
  return waiting?'Juega '+actor:v.actions.length===1&&v.actions[0].t==='flor'?'Tenés flor · Anunciala':'Tu turno';
}
function moves(v,names,st){
  if(v.end) {
    const net=st.net, next=v.over?(net?.cup?'Seguir copa':'Revancha'):v.pica&&v.duel<2?'Siguiente duelo':'Siguiente mano';
    const won=v.over?v.winner:v.won, yours=side(v)===won, spectator=v.seat<0;
    const winner=spectator?'Ganó '+team(v,won):yours?(v.n===2?'Ganaste':'Ganaron ustedes'):(v.n===2?'Perdiste':'Ganaron ellos');
    const done=net?.cup&&net.results.length===3, ready=net?.ready.includes(net.i);
    const pts=v.log.filter(e=>e.k==='pts').map(e=>`${team(v,e.team)} +${e.pts} ${e.why}`).join(' · ');
    return `<div class="endline"><div><strong>${winner} ${v.over?'el partido':'la mano'}</strong><small>${esc(pts)}</small></div>
    ${st.busy?'':`<div class="row">${v.over&&!net&&!st.watch?button('review:0','Revisar') :''}
      ${v.over?button(net?done?'leave':'exit':'home',net?'Salir':'Menú'):''}
      ${!net&&v.over&&yours&&st.opts.stage!=null&&st.opts.stage<7?button('stage:'+(st.opts.stage+1),'Próxima mesa','primary'):''}
      ${done?button('chat','Podio','primary'):spectator&&net||ready?'<span>Esperando…</span>':button('next',next+icon('go',16),'primary')}</div>`}</div>`;
  }
  const list=v.actions.filter(a=>a.t!=='play');
  const tips=[];
  const buttons=list.map(a=>{
    const t=a.t, yes=t==='quiero', no=t==='noquiero'||t==='achico',env=C.ENV_CALLS.includes(t);
    const extra=env&&v.envSeat!=null&&v.envSeat!==v.seat?`<small>por ${esc(names[v.envSeat])}</small>`:'';
    const hint=M.hint(t,v);
    if(hint)tips.push(`<div role="tooltip" id="pista-${t}" class="pista" hidden>${esc(hint)}</div>`);
    return button('act:'+t,M.label(a,v)+extra,yes||t==='flor'?'primary':t==='mazo'?'mazo':no?'decline':env?'env':'raise',
      hint?`aria-describedby="pista-${t}"`:'');
  });
  return `<div class="turn ${v.seat===v.actor?'your':''}">${detail(v,names,st)}</div>
  <div class="moves">${buttons.join('')}</div>${tips.join('')}`;
}
// Una espera real también con las animaciones desactivadas. El toque sigue jugando de inmediato.
const app=UI.$('#app');
let hintTimer,anchor,tip;
function hideHint(){
  clearTimeout(hintTimer);
  if(tip)tip.hidden=true;
  anchor=tip=null;
}
function scheduleHint(e){
  const b=e.target;
  if(!b.matches('.moves button[aria-describedby]')||e.pointerType==='touch')return;
  if(e.type==='focusin'&&!b.matches(':focus-visible'))return;
  hideHint();
  anchor=b;
  hintTimer=setTimeout(()=>{
    if(!b.isConnected||document.hidden||UI.$('#modal').open)return;
    tip=document.getElementById(b.getAttribute('aria-describedby'));
    const r=b.getBoundingClientRect();
    tip.hidden=false;
    const left=r.left+(r.width-tip.offsetWidth)/2;
    tip.style.left=Math.max(8,Math.min(innerWidth-tip.offsetWidth-8,left))+'px';
    const top=b.closest('.moves').getBoundingClientRect().top;
    tip.style.top=Math.max(8,top-tip.offsetHeight-8)+'px';
  },1300);
}
app.addEventListener('pointerenter',scheduleHint,true);
app.addEventListener('focusin',scheduleHint);
for(const type of ['pointerleave','focusout'])app.addEventListener(type,e=>{
  if(e.target===anchor)hideHint();
},true);
app.addEventListener('pointerdown',hideHint,true);
window.addEventListener('resize',hideHint);
document.addEventListener('visibilitychange',hideHint);
function dismissHint(){
  if(!tip)return false;
  hideHint();
  return true;
}
function logLine(e,names,v){
  const n=esc(names[e.seat]),who=esc(names[e.winSeat]);
  switch(e.k){
    case 'say':return `<b>${n}</b>  «${esc(e.text)}»`;
    case 'play':return `${n==='Vos'?'Jugaste':n+' jugó'} ${C.cardName(e.card)}`;
    case 'pts':return `<strong>${team(v,e.team)} +${e.pts} · ${esc(e.why)}</strong>`;
    case 'muestra':return `${n==='Vos'?'Mostraste':n+' mostró'} ${e.v} de ${esc(e.que)}`;
    case 'info':return esc(e.text);
    case 'round':return `<i>Baza ${e.idx+1} · ${e.result==='P'?'Parda':who==='Vos'?'Ganaste':'Ganó '+who}</i>`;
    case 'fold':return n==='Vos'?'Te retiraste':n+' se retiró';
    default:return '';
  }
}
function history(r,names,v=r){
  const items=r.log.map(e=>logLine(e,names,v)).filter(Boolean);
  return `<ol class="record">${items.map(s=>`<li>${s}</li>`).join('')}</ol>`||'';
}
// Cada zona conserva sus nodos y animaciones hasta que cambia su contenido.
function region(node){
  let previous;
  return (html,key=html)=>{
    if(previous===key)return;
    node.innerHTML=html;
    previous=key;
  };
}
function mount(count){
  app.innerHTML=`<div class="game">
    <header class="top"></header>
    <div class="rail"><section class="felt">
      <div class="tableInfo"></div><div class="tricks"></div>
      <div class="stamp">${sun}</div>
    </section></div>
    <footer id="actions"></footer>
  </div>`;
  const game=app.firstElementChild,felt=game.querySelector('.felt');
  const slot=()=>region(felt.appendChild(document.createElement('div')));
  return {game,header:region(game.querySelector('.top')),info:region(felt.querySelector('.tableInfo')),
    tricks:region(felt.querySelector('.tricks')),edge:slot(),places:Array.from({length:count},slot),
    played:Array.from({length:count},slot),hand:slot(),speech:slot(),revealed:slot(),
    actions:region(game.querySelector('#actions'))};
}
let table;
function render(v,st){
  hideHint();
  const {cast,names,opts,net}=st;
  if(!table||table.game.parentNode!==app||table.places.length!==v.seats.length)table=mount(v.seats.length);
  const order=v.seats.length===2?['south','north']:v.n===4?['south','east','north','west']:['south','se','ne','north','nw','sw'];
  const idx=Math.max(0,v.seats.indexOf(v.seat));
  const loc=s=>order[(v.seats.indexOf(s)-idx+order.length)%order.length];
  const last=st.bubble;
  const show=Object.entries(v.shown).filter(([s,ids])=>ids.length&&+s!==v.seat);
  const theme=Club.stages[opts.stage]?.felt||pref.felt;
  const info=v.pica?'Pica pica · '+(v.duel+1)+'/3':net?net.code:opts.stage!=null?Club.stages[opts.stage].name:opts.flor?'Con flor':'Sin flor';
  const rounds=v.rounds.filter(r=>r.result!=null);
  table.game.className=`game n${v.seats.length} ${v.seat<0||!v.seats.includes(v.seat)?'viewer':''} ${theme} ${v.end?'at-end':''}`;
  table.header(mast(v,net));
  table.info(`${esc(info)}<br><b>Vale ${v.value}</b>`);
  table.tricks([0,1,2].map(i=>`<i title="Baza ${i+1}" class="${rounds[i]?rounds[i].result==='P'?'tie':'team'+(rounds[i].result===side(v)?0:1):''}">${rounds[i]?.result==='P'?'P':i+1}</i>`).join(''));
  table.edge(v.n===2?Detalles.edge():'');
  v.seats.forEach((s,i)=>{
    table.places[i](place(v,cast,names,st,s,loc(s)));
    table.played[i](placed(v,s,loc(s),st.play));
  });
  table.hand(hand(v,st.deal));
  // Dos cantos distintos pueden tener el mismo texto. Solo se anima al cambiar la intervención.
  table.speech(last?`<div class="bubble"> <b>${esc(names[last.seat])}</b> ${esc(last.text)}</div>`:'',last);
  table.revealed(show.length&&!st.busy?`<div class="revealed">${show.map(([s,c])=>`<div>${esc(names[s])} muestra ${c.map(id=>card(id)).join('')}</div>`).join('')}</div>`:'');
  table.actions(moves(v,names,st));
  const text=last?names[last.seat]+' '+last.text:v.end?'Fin de la mano':detail(v,names,st);
  if(UI.$('#lectura').textContent!==text)UI.$('#lectura').textContent=text;
}
root.Tablero={render,history,signs,team,logLine,dismissHint};
})(globalThis);
