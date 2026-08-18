'use strict';
// Servidor local sin dependencias. Cada navegador recibe solamente su vista.
const http = require('node:http');
const {randomBytes, randomInt}=require('node:crypto');
const {compilar}=require('../herramientas/publicar.cjs');
const C=require('../src/motor');
const M=require('../src/mesa');
const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const code=()=>Array.from({length:6},()=>alphabet[randomInt(alphabet.length)]).join('');
const secret=()=>randomBytes(24).toString('hex');
const requireThat=(ok,msg)=>{if(!ok) throw Object.assign(Error(msg),{expected:true})};
const safeName=n=>String(n||'').replace(/[^\p{L}\p{N} ._-]/gu,'').trim().slice(0,18);
const online=p=>Date.now()-p.last<16000;
function createRooms() {
  const rooms=new Map(), ratings=new Map();
  function begin(r) {
    r.ready.clear();
    const i=r.results.length;
    r.lineup = !r.cup ? r.players.map((p,j)=>j) :
      i===0 ? [0,1] : i===1 ? [2,3] : r.results.map(row=>row.win);
    r.game=C.newMatch({...r.opts,players:r.lineup.length,human:-1});
    C.startDeal(r.game);
    r.game.ev.length=0;
    r.number++;
    r.version++;
  }
  function finish(r) {
    const m=r.game;
    const win=r.lineup[m.winner];
    r.results.push({line:r.lineup.slice(),scores:m.scores.slice(),win});
    // Elo por equipos. Los dos promedios se toman antes de actualizar a nadie.
    const mean=[0,0];
    r.lineup.forEach((i,s)=>mean[s%2]+=(ratings.get(r.players[i].pid)?.rating??1000)*2/r.lineup.length);
    const expected=1/(1+10**((mean[1]-mean[0])/400));
    const change=Math.round(24*((m.winner===0?1:0)-expected));
    for(const i of r.lineup) {
      const {pid,name}=r.players[i], row=ratings.get(pid)||{name,wins:0,games:0,cups:0,rating:1000};
      row.name=name;
      row.rating+=r.lineup.indexOf(i)%2?-change:change;
      row.games++;
      if (r.lineup.indexOf(i)%2===m.winner) {
        row.wins++;
        if (r.cup&&r.results.length===3) row.cups++;
      }
      ratings.set(pid,row);
    }
  }
  function state(r,p,issue) {
    const i=r.players.indexOf(p),seat=r.lineup.indexOf(i);
    const data={code:r.code,version:r.version,number:r.number,i,opts:r.opts,line:r.lineup,capacity:r.capacity,
      cup:r.cup,results:r.results,names:r.players.map(x=>x.name),present:r.players.map(online),ready:[...r.ready],
      viewers:r.viewers.filter(online).length,closed:r.closed,chat:r.chat,voice:r.players.map(x=>x.voice),
      signals:p.mail.splice(0),host:i===0};
    if(issue) data.token=p.token;
    if(r.game) data.game=M.view(r.game,seat);
    return data;
  }
  function api(b) {
    const op=b.op;
    if(op==='ranking') return {rows:[...ratings.values()].sort((a,z)=>z.rating-a.rating||z.cups-a.cups||z.wins-a.wins||a.games-z.games).slice(0,30)};
    let r=rooms.get(b.code);
    if(['create','join','watch'].includes(op)) {
      const name=safeName(b.name);
      requireThat(name,'Escribí tu nombre.');
      if(op==='create'){
        requireThat(rooms.size<200,'El servidor está lleno.');
        const opts=M.options(b),cup=b.cup===true;
        let id=code(); while(rooms.has(id))id=code();
        r={code:id,opts,cup,capacity:cup?4:opts.players,version:0,number:0,ready:new Set(),lineup:[],
          players:[],viewers:[],results:[],chat:[],last:Date.now()};
        rooms.set(id,r);
      }
      requireThat(r&&!r.closed,'La sala no está disponible.');
      const spectator=op==='watch';
      requireThat(spectator?r.viewers.length<16:!r.game&&r.players.length<r.capacity,'No hay lugar. Podés entrar como público si hay espacio.');
      const pid=/^[0-9a-f]{32}$/.test(b.pid)?b.pid:secret();
      requireThat(spectator||!r.players.some(x=>x.pid===pid||x.name.toLowerCase()===name.toLowerCase()),'Ese nombre o jugador ya está en la sala.');
      const p={name,pid,token:secret(),last:Date.now(),voice:false,mail:[]};
      (spectator?r.viewers:r.players).push(p);
      r.version++;
      return state(r,p,true);
    }
    requireThat(r,'La sala venció.');
    const p=[...r.players,...r.viewers].find(x=>x.token===b.token);
    requireThat(p,'Sesión vencida.');
    const i=r.players.indexOf(p), seat=r.lineup.indexOf(i);
    r.last=p.last=Date.now();
    if(op==='poll'){
      // Un navegador recargado nunca hereda el permiso de hablar en la sala.
      if(b.resume&&p.voice){
        p.voice=false;p.mail=[];
        for(const x of r.players)x.mail=x.mail.filter(a=>a.from!==i);
      }
      return state(r,p);
    }
    if(op==='leave') {
      if(i<0) r.viewers=r.viewers.filter(x=>x!==p);
      else if(r.game) r.closed=p.name+' dejó la mesa.';
      else {
        r.players.splice(i,1);
        if(!r.players.length) r.closed='La sala se cerró.';
      }
      r.version++;
      return {left:true};
    }
    requireThat(i>=0&&!r.closed,'Solo para jugadores de la sala.');
    if(op==='voice') {
      requireThat(r.game&&!r.cup,'El chat de voz solo se usa en partidas de amigos.');
      p.voice=!!b.enabled;
      p.mail=[];
      if(!p.voice) for(const x of r.players) x.mail=x.mail.filter(a=>a.from!==i);
    } else if(op==='signal'){
      const x=r.players[b.to];
      requireThat(Number.isInteger(b.to)&&x&&x!==p&&x.voice&&p.voice&&x.mail.length<60,'Audio no disponible.');
      requireThat(['answer','offer','candidate'].includes(b.msg?.type),'Mensaje de audio incorrecto.');
      x.mail.push({from:i,msg:b.msg});
      return {ok:true};
    } else if(op==='chat') {
      const msg=String(b.text||'').trim().slice(0,100);
      requireThat(msg&&(!p.sent||p.last-p.sent>600),'Esperá un instante.');
      p.sent=p.last;
      r.chat.push({name:p.name,text:msg});r.chat=r.chat.slice(-24);
    } else if(op==='start'){
      requireThat(i===0&&!r.game&&r.players.length===r.capacity&&r.players.every(online),'Faltan jugadores conectados.');
      begin(r);
    } else if(op==='kick'){
      requireThat(i===0&&!r.game&&Number.isInteger(b.index)&&b.index>0&&r.players[b.index],'No se puede quitar a ese jugador.');
      r.players.splice(b.index,1);r.version++;
    } else {
      requireThat(r.game&&seat>=0&&b.version===r.version,'La mesa cambió. Revisá tu turno.');
      const m=r.game,h=C.currentHand(m);
      if(op==='act'){
        requireThat(C.actorOf(m)===seat,'Esperá tu turno.');
        const a=C.legal(m,seat).find(a=>a.t===b.action?.t&&(a.t!=='play'||a.c===b.action.c));
        requireThat(a,'La jugada no es válida.');
        C.act(m,a);
        m.ev.length=0;
        if(m.over) finish(r);
        r.version++;
      }else if(op==='ready'){
        requireThat(h.over,'Todavía se está jugando.');
        requireThat(!m.over||!r.cup||r.results.length<3,'Terminó la copa.');
        r.ready.add(i);
        if (r.lineup.every(x=>r.ready.has(x))){
          if(m.over){if(!r.cup)r.results=[];begin(r)}
          else {C.nextStep(m);m.ev.length=0;r.ready.clear();r.version++}
        }
      }else requireThat(false,'Acción inválida.');
    }
    return state(r,p);
  }
  return {api,sweep(){
    for(const [key,r] of rooms) {
      if(Date.now()-r.last>1000*60*90) rooms.delete(key);
      r.viewers=r.viewers.filter(p=>Date.now()-p.last<600000);
      if(!r.game && r.players[0] && !online(r.players[0]) && Date.now()-r.players[0].last>90000 && r.players.some(online)){
        r.players.push(r.players.shift());r.version++;
      }
    }
  }};
}
function createServer() {
  const rooms=createRooms();
  let cliente;
  const timer=setInterval(rooms.sweep,30000); timer.unref();
  const server=http.createServer(async(req,res)=>{
    const json=(status,value)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(value))};
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Referrer-Policy','no-referrer');
    res.setHeader('X-Frame-Options','DENY');
    try{
      const url=new URL(req.url,'http://local');
      if(url.pathname==='/api'){
        requireThat(req.method==='POST'&&req.headers['content-type']==='application/json','Usá la aplicación para entrar.');
        if(req.headers.origin)requireThat(new URL(req.headers.origin).host===req.headers.host,'Origen no permitido.');
        let size=0;const chunks=[];
        for await(const chunk of req){size+=chunk.length;requireThat(size<=32768,'Mensaje muy largo.');chunks.push(chunk)}
        let input;
        try{input=JSON.parse(Buffer.concat(chunks))}catch{requireThat(false,'Solicitud inválida.')}
        requireThat(input&&typeof input.op==='string','Solicitud inválida.');
        return json(200,rooms.api(input));
      }
      if(!['GET','HEAD'].includes(req.method)||!['/','/index.html','/truco.html'].includes(url.pathname))
        return json(404,{error:'No encontrado'});
      // Las salas usan los mismos recursos integrados y habilitan la API local.
      cliente??=Buffer.from(compilar({estatico:false}));
      res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Content-Length':cliente.length,
        'Cache-Control':'no-cache'});
      res.end(req.method==='HEAD'?undefined:cliente);
    }catch(err){
      if(err.code==='ENOENT')return json(404,{error:'No encontrado'});
      if(!err.expected)console.error(err.message);
      json(err.expected?400:500,{error:err.expected?err.message:'No se pudo completar la acción.'});
    }
  });
  server.on('close',()=>clearInterval(timer));
  return server;
}
module.exports={createServer,createRooms};
if(require.main===module) {
  const host=process.env.HOST||'127.0.0.1',port=Number(process.env.PORT||8765);
  createServer().listen(port,host,()=>console.log(`El Bodegón · http://${host}:${port}/`));
}
