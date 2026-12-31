// La clave guardada en el navegador es independiente del nombre de la edición.
window.TRUCO_MAZOS = { mazos: [
  { id: 'clasicas', nombre: 'Clásicas' },
  { id: 'victoria', nombre: 'Clásicas Victoria' },
  { id: 'modernas', nombre: 'Modernas' },
  { id: 'argentino', nombre: 'Mazo argentino', motivos: {
    '1e':'El ancho','2e':'Las Malvinas','3e':'Los Andes','4e':'La esquina','5e':'La escarapela',
    '6e':'Los granaderos','7e':'El cóndor','10e':'Diego Maradona','11e':'Manuel Belgrano','12e':'José de San Martín',
    '1b':'El ceibo','2b':'El mate','3b':'El fogón','4b':'La tranquera','5b':'La peña',
    '6b':'La yerba','7b':'El yaguareté','10b':'Soledad Pastorutti','11b':'Martín Miguel de Güemes','12b':'Mercedes Sosa',
    '1o':'El Sol de Mayo','2o':'Los dos pesos','3o':'Las tres estrellas','4o':'El Cabildo','5o':'El alfajor',
    '6o':'El Obelisco','7o':'Cerro de los Siete Colores','10o':'Emanuel Ginóbili','11o':'Juan Manuel Fangio','12o':'René Favaloro',
    '1c':'Fernet con cola','2c':'El brindis','3c':'La sobremesa','4c':'El cuarteto','5c':'La vendimia',
    '6c':'La barra','7c':'La popular','10c':'Lionel Messi','11c':'Gustavo Cerati','12c':'Tita Merello'
  } }
].map(d => ({ dir: 'assets/mazos/' + d.id + '/', ext: '.webp', ...d })) };
