// La clave guardada en el navegador es independiente del nombre de la edición.
window.TRUCO_MAZOS = { mazos: [
  { id: 'clasicas', nombre: 'Clásicas' }
].map(d => ({ dir: 'assets/mazos/' + d.id + '/', ext: '.webp', ...d })) };
