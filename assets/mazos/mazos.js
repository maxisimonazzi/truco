// La clave guardada en el navegador es independiente del nombre de la edición.
window.TRUCO_MAZOS = { mazos: [
  { id: 'clasicas', nombre: 'Clásicas' },
  { id: 'victoria', nombre: 'Clásicas Victoria' },
  { id: 'modernas', nombre: 'Modernas' }
].map(d => ({ dir: 'assets/mazos/' + d.id + '/', ext: '.webp', ...d })) };
