<div align="center">
  <h1>Truco Argentino · El Bodegón</h1>

  ![Estado](https://img.shields.io/badge/Estado-Terminado-2ecc71?style=for-the-badge&logoSize=auto)
  [![HTML5](https://img.shields.io/badge/_-HTML5-E34F26.svg?style=for-the-badge&logo=html5&logoColor=white&logoSize=auto)](https://developer.mozilla.org/es/docs/Web/HTML)
  [![CSS3](https://img.shields.io/badge/_-CSS3-1572B6.svg?style=for-the-badge&logo=css3&logoColor=white&logoSize=auto)](https://developer.mozilla.org/es/docs/Web/CSS)
  [![JavaScript](https://img.shields.io/badge/_-JavaScript-F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black&logoSize=auto)](https://developer.mozilla.org/es/docs/Web/JavaScript)
  [![SVG](https://img.shields.io/badge/SVG-8E44AD.svg?style=for-the-badge&logo=svg&logoColor=white&logoSize=auto)](https://developer.mozilla.org/es/docs/Web/SVG)
  [![Node.js](https://img.shields.io/badge/Node.js-305633.svg?style=for-the-badge&logo=nodedotjs&logoColor=white&logoSize=auto)](https://nodejs.org/)
  [![Código MIT](https://img.shields.io/badge/Código-MIT-ff9f1c?style=for-the-badge&logoSize=auto)](LICENSE)
  [![Arte y audio con derechos reservados](https://img.shields.io/badge/Arte_y_audio-Derechos_reservados-8B3E32?style=for-the-badge&logoSize=auto)](LICENCIA-ARTE.md)

  **[▶ Jugar ahora](https://maxisimonazzi.github.io/truco/)** · PC y celular · Sin instalación
</div>

**Ramón tiene 29. Vos, 28.** Levantás las cartas. Cuatro de espada, cuatro de copa y cuatro de oro.
Ramón acomoda la boina, mira los fósforos y te canta truco.

Si le decís «no quiero», se lleva el chico. ¿Te animás a cantarle retruco con los tres cuatros?

[![Ramón y Rosa te esperan en El Bodegón. Hacé clic para jugar.](assets/difusion/portada.jpg)](https://maxisimonazzi.github.io/truco/)

Arrancá mano a mano o armá una mesa de cuatro o seis. Si jugás en pareja, mirá a tu compañero
antes de tirar la primera. Ese guiño que te hizo vale un ancho de basto.

<table>
  <tr>
    <td align="center"><img src="assets/difusion/ramon.jpg" width="440" alt="Ramón canta truco con el partido 28 a 29 y te tocan tres cuatros"><br>La cara de Ramón cuando te canta truco</td>
    <td align="center"><img src="assets/difusion/rosa.jpg" width="440" alt="Rosa juega un basto sobre el paño azul y vos tenés el ancho de espada del mazo Modernas"><br>¿Le gastás el ancho a Rosa?</td>
  </tr>
  <tr>
    <td align="center"><img src="assets/difusion/pareja.jpg" width="440" alt="Marta hace la seña del siete de oro en una partida de cuatro con las Clásicas Victoria"><br>El siete de oro lo tiene Marta</td>
    <td align="center"><img src="assets/difusion/seis.jpg" width="440" alt="Mesa de seis con el ancho de espada y el fernet del Mazo argentino"><br>De a seis, con un fernet de copa</td>
  </tr>
</table>

## Adelanto

https://github.com/user-attachments/assets/2e706aaf-e1aa-42f9-b1ac-4199d1e72bd5

### A la mesa

Tocá una carta o apretá **1**, **2** o **3** para jugarla. En **Opciones** elegís el mazo,
el dorso, el paño y tu voz. Probá **Modernas**, con un animal en cada carta, o el **Mazo argentino**,
con el Dibu en el once de bastos y un fernet en el ancho de copas.

¿Recién aprendés? En la **Escuela de truco** podés practicar las señas y contar los tantos.
En **Camino al campeonato** arrancás en el patio de casa con Beto. Si ganás las primeras siete mesas,
te espera Ramón en la final.

Podés guardar [index.html](index.html) y abrirlo sin conexión. Si dejás un chico a medias,
la partida te espera en el mismo navegador.

### Desarrollo y salas privadas

Con Node.js 20 o posterior, ejecutá `npm start` y abrí [la mesa local](http://127.0.0.1:8765/).
**Jugar con amigos** aparece cuando el juego se abre desde ese servidor. Para compartir una
sala, todos tienen que entrar al mismo servidor. En GitHub Pages y al abrir el archivo jugás contra la compu.

Para modificar el juego, editá el [código fuente](src/) o los [recursos](assets/).
Desde la raíz, ejecutá `npm run build` para generar `index.html` y `npm test` para comprobarlo.
El compilador usa solo los archivos del repositorio y las bibliotecas incluidas en Node.js.

### Agregar un mazo propio

1. Creá `assets/mazos/mimazo/` con 40 cartas WebP de 480 × 720 píxeles.
2. Usá los números del 1 al 7 y del 10 al 12, seguidos de `e` (espadas), `b` (bastos),
   `o` (oros) o `c` (copas). Por ejemplo, `1e.webp` y `12c.webp`.
3. Agregá `{ id: 'mimazo', nombre: 'Mi mazo' },` en la lista de [mazos.js](assets/mazos/mazos.js).
4. Ejecutá `npm run build` y `npm test`. Al abrir `index.html`, elegí el mazo en **Opciones**.

El [código es MIT](LICENSE). Podés jugar y compartir gratis el HTML completo e intacto.
Para imprimir, vender o reutilizar las cartas o los audios por separado necesitás
[autorización del autor](LICENCIA-ARTE.md).
