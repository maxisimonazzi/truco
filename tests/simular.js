'use strict';
const C=require('../src/motor');
const n=Number(process.argv[2]||1000);
const rep=C.simulate(n,{seed:30217,random:Number(process.argv[3]||'.95')});
console.log({partidas:rep.partidas,manos:rep.manos,acciones:rep.acciones,errores:rep.errores.length,
  fallbacks:C.AI.fallbacks,segundos:rep.segundos});
if(rep.errores.length||C.AI.fallbacks){console.error(rep.errores.slice(0,3));process.exitCode=1}
