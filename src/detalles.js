(function(root){
'use strict';
// Objetos del borde de la mesa. Las posiciones de la yerba no cambian con los turnos.
const hojas=Array.from({length:98},(_,i)=>{
  const r=34*Math.sqrt(i/98),a=i*2.4,x=70+r*Math.cos(a),y=102+r*Math.sin(a);
  const color=['#a99e54','#4d5829','#747438','#aea66a','#4a4927','#6b6b29'][i%6];
  return '<path d="M'+x.toFixed(2)+' '+y.toFixed(2)+'l'+((i*7)%12-6)+' '+((i*13)%11-6)+'" stroke="'+color+'" stroke-linecap="round" stroke-width="'+(i%3+1)+'"/>';
}).join('');
const mate='<svg class="mate" viewBox="0 0 165 170" aria-hidden="true">'+
  '<defs><radialGradient id="calabaza" cx=".35" cy=".31" r=".68"><stop stop-color="#e69b54"/><stop offset=".68" stop-color="#83411b"/><stop offset=".91" stop-color="#432317"/><stop offset="1" stop-color="#29140b"/></radialGradient>'+
  '<linearGradient id="alpaca" x1=".1" y1=".1" x2=".9" y2=".8"><stop stop-color="#896b43"/><stop offset=".23" stop-color="#fef1c6"/><stop offset=".43" stop-color="#948679"/><stop offset=".76" stop-color="#463f31"/><stop offset=".95" stop-color="#d7be8d"/></linearGradient></defs>'+
  '<circle cx="70" cy="104" r="59" fill="url(#calabaza)" stroke="#281b0f" stroke-width="2"/>'+
  '<circle cx="70" cy="102" r="52" stroke="#bf8a50" opacity=".55" stroke-width="4" stroke-dasharray="2 4" fill="none"/>'+
  '<circle cx="70" cy="102" r="45" fill="url(#alpaca)" stroke="#492d16" stroke-width="2"/>'+
  '<circle cx="70" cy="102" r="37" fill="#292914" stroke="#d5b788" stroke-width="1.5"/>'+
  '<circle cx="69" cy="105" r="34" fill="#62612c"/>'+hojas+
  '<path d="M79 107L127 39Q131 33 143 12" fill="none" stroke="#2b241bad" stroke-width="12" stroke-linecap="round"/>'+
  '<path d="M77 104L125 36Q129 30 141 9" fill="none" stroke="url(#alpaca)" stroke-width="10" stroke-linecap="round"/>'+
  '<path d="M75 102L123 34L137 11" fill="none" stroke="#ffefca" stroke-width="2" stroke-linecap="round"/>'+
  '<path d="M103 55l11 8m-8-12 11 8" stroke="#c6974a" stroke-width="3"/>'+
  '<path d="M134 24l8-15" stroke="#efe2bd" stroke-width="12" stroke-linecap="round"/></svg>';
const filete='<svg class="filete" viewBox="0 0 160 64" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">'+
  '<path d="M0 34h19C60 34 112 3 136 13C161 24 114 48 103 32C90 13 150 17 129 42C113 58 72 31 29 38L15 42"/>'+
  '<path d="M40 38Q78 37 87 55Q66 42 40 38M20 29Q67 9 100 15Q69 16 20 29" fill="currentColor"/>'+
  '<path d="M142 26l6-7 6 7-6 7z" fill="currentColor"/></svg>';
function edge(){
  return '<div class="decor" aria-hidden="true">'+mate+'<span class="card deck">'+UI.back()+'</span>'+filete+filete+'</div>';
}
root.Detalles={edge};
})(globalThis);
