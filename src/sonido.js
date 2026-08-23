(function(root){
'use strict';
const library=root.TRUCO_VOCES, fx=root.TRUCO_SONIDOS;
if(fx){
  fx.ambiente.push({id:'patio',nombre:'Patio',f:'ambiente/patio.mp3'},
    {id:'club',nombre:'Club de barrio',f:'ambiente/club.mp3'},
    {id:'final',nombre:'Tribuna',f:'ambiente/final.mp3'});
  fx.sfx.aplausos=['sfx/aplausos.mp3'];
}
let entorno='bodegon';
const pick=a=>a[Math.floor(Math.random()*a.length)];
const levels={ninguna:0,cantos:1,mesa:2,charla:3};
const last=new Map(), active=new Set(), loops=new Map();
let options={}, enabled=false, paused=false, vocal=null, generation=0;
const clipTime=c=>root.CADENCIA?.[c.f]??c.d;
const clipUrl=c=>c.src||(root.CADENCIA?.[c.f]?'assets/audio/cadencia/'+c.f.replace('/','-'):library.base+c.f);
function valid(c,key,e) {
  const line=c.t.toLowerCase();
  if (/^(jeje|ja,|ji,)|truquito|envidito|florcita|truu|ooo|mmm/i.test(line))return false;
  if (e.subida&&!/\bquiero\b/.test(line))return false;
  if (!e.subida&&['retruco','vale4'].includes(key)&&/\bquiero\b/.test(line))return false;
  // Que una única apuesta no suene a dos. Tampoco fabricar risas deletreadas.
  if (!key.startsWith('q_')&&['envido','truco','retruco','quiero','flor','cuatro','mazo'].some(w=>line.split(w).length>2))return false;
  return true;
}
function choose(person,key,e,mood) {
  const voice=person.voz;
  const original=library?.clips[voice]?.[key]||[];
  const recorded=root.TOMAS_NUEVAS?.[person.id]?.[key]||[];
  let pool=recorded.filter(c=>valid(c,key,e));
  if (!pool.length)pool=original.filter(c=>valid(c,key,e));
  // Si el banco viejo no tiene una fórmula compatible, conservar el subtítulo.
  if(!pool.length)return null;
  const track=person.id+'-'+key, history=last.get(track)||[];
  const recent=history.slice(-Math.min(history.length,Math.max(0,pool.length-1)));
  if(pool.length>1)pool=pool.filter(c=>!recent.includes(c.f||c.src));
  // Sesgo hacia réplicas breves, sin distinguir si está mintiendo.
  const scores=pool.map(c=>({c,val:Math.random()+(c.mood===mood ? .66 : 0)
    -Math.max(0,clipTime(c)-1)*(options.charla==='charla' ? .2 : .83)}));
  const c=scores.sort((a,b)=>b.val-a.val)[0].c;
  last.set(track,[...history,c.f||c.src].slice(-3));return c;
}
function line(person,e,v){
  if(!person?.voz||options.silencio||!options.voces||!levels[options.charla])return {text:e.text,clips:[]};
  const tense=Math.max(...v.scores)>=v.target-3;
  const mood=tense&&Math.random()<.45?'nervioso':e.subida||e.key==='falta'?'efusivo':
    Math.random()<.65?person.mood:pick(['tranquilo','picaro','efusivo']);
  let key=e.key;
  if(key==='decl'&&root.TOMAS_NUEVAS?.[person.id]){
    const n=choose(person,'n_'+e.n,e,mood);
    const better=e.tipo==='mejores'&&choose(person,'mejores',e,mood);
    // Usar siempre el mismo personaje. La pantalla conserva la fórmula completa.
    return {text:e.text, clips:[n,better].filter(Boolean)};
  }
  if(key==='decl')key=(e.tipo==='mejores'?'mejores':'tengo')+(e.flor?'flor':'')+'_'+e.n;
  if(key==='noquiero'&&e.text!=='No quiero')key='conflornoquiero';
  const keys=e.text?.startsWith('El envido está primero')?['primero',key]:[key];
  const clips=keys.map(k=>choose(person,k,e,mood));
  if(!clips.every(Boolean))return {text:e.text,clips:[]};
  return {text:clips.map(c=>c.t).join(' '),clips};
}
function duck(){
  for(const [name,a] of loops) {
    const value=Number(name==='musica'?options.volMusica:options.volAmbiente);
    a.volume=Math.min(1,Math.max(0,(value||0)*(vocal?.28:1)));
  }
}
function bg(){
  if(!fx)return;
  for(const key of ['musica','ambiente']){
    const wanted=key==='ambiente'&&options[key]==='auto'?entorno:options[key];
    const item=fx[key].find(x=>x.id===wanted);
    let a=loops.get(key);
    if(a&&(!enabled||!item||a.ref!==item.id||options.silencio)){a.pause();loops.delete(key);a=null}
    if(!a&&enabled&&item&&!options.silencio){
      a=new Audio(root.recurso(fx.base+item.f));a.ref=item.id;a.loop=true;loops.set(key,a);
    }
    duck();
    if(a&&!paused&&a.paused)a.play().catch(()=>{});
  }
}
function cancel(){
  generation++;
  for(const a of active){a.pause();a.done?.()}
  active.clear();vocal=null;duck();
}
function sfx(name,scale=1){
  const src=fx?.sfx[name];
  if(!src||options.silencio||!options.efectos||paused)return;
  const a=new Audio(root.recurso(fx.base+pick(src)));
  a.volume=Math.min(1,Math.max(0,options.volEfectos*scale));
  a.onended=a.onerror=()=>active.delete(a);active.add(a);a.play().catch(a.onerror);
}
// Las jugadas de red pueden llegar antes de que termine la voz anterior.
let speaking=Promise.resolve();
function speak(clips,person){
  const gen=generation;
  speaking=speaking.then(()=>playClips(clips,person,gen));
  return speaking;
}
async function playClips(clips,person,gen){
  for(const c of clips){
    if(gen!==generation||options.silencio||!options.voces||!options.volVoces)break;
    await new Promise(resolve=>{
      const a=new Audio(root.recurso(clipUrl(c)));
      a.volume=options.volVoces;
      // Se conserva el tono. El tiempo de diálogo se rige por el final real.
      a.preservesPitch=true;
      a.playbackRate=(options.rapido?1.16:1)*(c.src?1:person.rate||1);
      vocal=a;active.add(a);duck();
      let elapsed=0;
      const timeout=setInterval(()=>{if(!paused&&(elapsed+=200)>clipTime(c)*1200+1400)a.done()},200);
      a.done=a.onended=a.onerror=()=>{clearInterval(timeout);a.pause();active.delete(a);if(vocal===a)vocal=null;duck();resolve()};
      if(!paused)a.play().catch(a.done);
    });
  }
}
function pause(b){
  if(paused===b)return;
  paused=b;
  for(const a of [...active,...loops.values()]) {
    if(b)a.pause();else a.play().catch(()=>a.done?.());
  }
}
root.Sonido={sfx,line,speak,cancel,pause,valid,
  configure(o,on=enabled,stage){
    if(!on||stage===null)entorno='bodegon';
    else if(Number.isInteger(stage))entorno=['patio','bodegon','club','patio','club','bodegon','final','final'][stage];
    options=o;enabled=on;if(o.silencio||!on)cancel();else if(vocal){if(!o.voces||!levels[o.charla])cancel();else vocal.volume=o.volVoces}bg()},
  sample(person,key='truco'){
    cancel();const t=line(person,{key,text:key==='noquiero'?'No quiero':'',subida:key==='retruco'||key==='vale4'},{scores:[0,0],target:30});
    if(!t.clips.length||!options.volVoces)return false;
    const a=new Audio(root.recurso(clipUrl(t.clips[0])));a.volume=options.volVoces;a.playbackRate=(options.rapido?1.16:1)*(t.clips[0].src?1:person.rate||1);
    a.preview=true;active.add(a);a.onended=a.onerror=()=>active.delete(a);a.play().catch(a.onerror);return true;
  },
  stopPreview(){for(const a of active)if(a.preview){a.pause();active.delete(a)}}
};
})(globalThis);
