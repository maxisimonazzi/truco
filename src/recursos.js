// La plantilla de desarrollo también admite archivos locales sin empaquetar.
(function(root){
  'use strict';
  const banco=document.getElementById('recursos');
  if(!banco){
    root.recurso=ruta=>ruta;
    return;
  }
  const datos=JSON.parse(banco.textContent);
  banco.remove();
  const urls=new Map();
  // Una URL corta por recurso usado. Evita volver a copiar cada carta en el DOM
  // y decodificar miles de voces al abrir la portada.
  root.recurso=function(ruta){
    const archivo=ruta.split('?')[0];
    if(!urls.has(archivo)){
      if(!datos[archivo])throw Error('Falta el recurso '+archivo);
      const [tipo,base64]=datos[archivo];
      const bytes=Uint8Array.fromBase64 ? Uint8Array.fromBase64(base64)
        : Uint8Array.from(atob(base64),c=>c.charCodeAt(0));
      urls.set(archivo,URL.createObjectURL(new Blob([bytes],{type:tipo})));
      delete datos[archivo];
    }
    return urls.get(archivo);
  };
  for(const ruta of Object.keys(datos)){
    if(!ruta.startsWith('assets/arte/'))continue;
    const nombre=ruta.split('/').pop().split('.')[0];
    document.documentElement.style.setProperty('--imagen-'+nombre,'url('+root.recurso(ruta)+')');
  }
})(globalThis);
