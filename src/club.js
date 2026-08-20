(function(root){
'use strict';
const themes={yerba:'Paño de club',noche:'Noche azul',vino:'Bordó',tierra:'Cuero tostado',oro:'Verde campeón'};
const levels=['facil','normal','dificil'];
const skillNames={facil:'Fácil',normal:'Normal',dificil:'Difícil'};
function empty(){return {games:0,wins:0,streak:0,best:0,stage:0,lessons:[],env:0,tru:0,flor:0,quatro:0,duels:0,byRival:{},bySkill:{}}}
root.Club={stages:[],themes,levels,skillNames,empty};
})(globalThis);
