// Cliente de las mesas privadas. Las credenciales de sala viajan en el cuerpo,
// nunca en la invitación. El navegador recuerda la sesión solo en la pestaña.
(function(root){
'use strict';
const sessionKey='bodegon.sala';
// Solo Node marca el HTML que sirve junto a la API de salas.
const here=/^https?:$/.test(location.protocol)&&root.document.documentElement.hasAttribute('data-servidor');
let session=null, last=null, timer=0, seq=0, receive, report, busy=false, offline=false,stream,requesting=false;
const peers=new Map();
function getSession(){try{return JSON.parse(sessionStorage.getItem(sessionKey))}catch{return null}}
function playerId(){
  let id;
  try{id=localStorage.getItem('bodegon.jugador')}catch{}
  if(!id){
    id=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
    try{localStorage.setItem('bodegon.jugador',id)}catch{}
  }
  return id;
}
async function post(body){
  if(!here)throw Error('Abrí la versión con servidor para crear o unirte a una sala.');
  const r=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify(body),signal:AbortSignal.timeout(8000)});
  if(!r.headers.get('content-type')?.includes('application/json'))throw Error('Esta página necesita el servidor del juego. Usá npm start.');
  const json=await r.json();
  if(!r.ok)throw Object.assign(Error(json.error),{definitive:true});
  return json;
}
function signal(to,msg){
  if(session)post({...session,op:'signal',to,msg}).catch(()=>discard(to));
}
function discard(to){
  const peer=peers.get(to);
  if(peer){peer.pc.close();peer.el.srcObject=null;peer.el.remove();peers.delete(to)}
}
function stopVoice(){
  stream?.getTracks().forEach(t=>t.stop());stream=null;
  for(const key of peers.keys())discard(key);
}
function connect(to){
  if(peers.has(to))return peers.get(to);
  const pc=new RTCPeerConnection({iceServers:[]}), el=document.createElement('audio');
  el.autoplay=true;document.body.append(el);
  const peer={pc,el,queue:[]};peers.set(to,peer);
  stream.getTracks().forEach(t=>pc.addTrack(t,stream));
  pc.onicecandidate=e=>{if(e.candidate)signal(to,{type:'candidate',data:e.candidate})};
  pc.ontrack=e=>{el.srcObject=e.streams[0];el.play().catch(()=>report('Tocá la pantalla para habilitar el audio.'))};
  pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed'){discard(to);report('No se pudo conectar el audio directo. El chat escrito sigue activo.')}};
  return peer;
}
async function updateVoice(r){
  if(!stream||r.closed||!r.voice[r.i])return;
  for(let j=0;j<r.voice.length;j++){
    if(!r.voice[j]||!r.present[j]){discard(j);continue}
    if(j>r.i&&!peers.has(j)){
      const {pc}=connect(j);
      await pc.setLocalDescription(await pc.createOffer());
      signal(j,{type:'offer',sdp:pc.localDescription.sdp});
    }
  }
  for(const {from,msg} of r.signals){
    if(!r.voice[from]||!stream)continue;
    const {pc,queue}=connect(from);
    if(msg.type==='candidate'){
      if(pc.remoteDescription)await pc.addIceCandidate(msg.data);else queue.push(msg.data);
    }else{
      await pc.setRemoteDescription({type:msg.type,sdp:msg.sdp});
      for(const c of queue.splice(0))await pc.addIceCandidate(c);
      if(msg.type==='offer'){
        await pc.setLocalDescription(await pc.createAnswer());
        signal(from,{type:'answer',sdp:pc.localDescription.sdp});
      }
    }
  }
}
function consume(r){
  if(r.closed)stopVoice();
  const previous=last;
  last=r;
  if(offline){report('Conexión recuperada.');offline=false}
  receive(r,previous);
  updateVoice(r).catch(()=>report('Hubo un problema con el chat de voz.'));
}
async function poll(){
  if(!session)return;
  const t=seq;
  try{
    const r=await post({...session,op:'poll',resume:last==null});
    if(t===seq)consume(r);
  }catch(e){
    if(t!==seq)return;
    if(e.definitive){disconnect();receive(null,last);report(e.message);return}
    if(!offline)report('Conexión interrumpida. Reconectando…');
    offline=true;
  }finally{if(t===seq)timer=setTimeout(poll,offline?2600:780)}
}
async function enter(op,opts){
  if(busy)return;
  busy=true;
  try{
    const r=await post({...opts,pid:playerId(),op});
    session={token:r.token,code:r.code};seq++;
    try{sessionStorage.setItem(sessionKey,JSON.stringify(session))}catch{}
    consume(r);
    timer=setTimeout(poll,700);
  }finally{busy=false}
}
async function send(op,opts={}){
  if(!session||busy)return;
  clearTimeout(timer);const t=++seq;busy=true;
  try {
    const r=await post({...session,version:last.version,op,...opts});
    if(t===seq){consume(r);return true}
  }catch(e){report(e.message);if(op==='voice')stopVoice()}
  finally{busy=false;if(t===seq)timer=setTimeout(poll,450)}
}
async function voice(){
  if(!session||busy||requesting)return;
  if(stream)stopVoice();
  else {
    if(!navigator.mediaDevices?.getUserMedia||!root.RTCPeerConnection)return report('El micrófono necesita HTTPS o localhost y un navegador compatible.');
    const t=session;requesting=true;
    try{
      stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});
      if(session!==t||last.closed||busy)return stopVoice();
    }catch{return report('El micrófono quedó apagado.')}finally{requesting=false}
  }
  await send('voice',{enabled:!!stream});
}
function disconnect(){
  clearTimeout(timer);seq++;stopVoice();session=null;last=null;
  try{sessionStorage.removeItem(sessionKey)}catch{}
}
function leave(){
  if(session)post({...session,op:'leave'}).catch(()=>{});
  disconnect();
}
function init(cb,notify){
  receive=cb;report=notify;session=getSession();
  if(session&&here){poll();return true}return false;
}
root.Red={enter,send,init,voice,leave,disconnect,here,ranking:()=>post({op:'ranking'}),get mic(){return !!stream}};
})(globalThis);
