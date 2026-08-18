// Voces disponibles para los cantos.
// f: archivo relativo a base, t: palabras dichas (para el globito), mood: animo, d: duracion (s)
window.TRUCO_VOCES = {
  base: 'assets/audio/voces/',
  voces: {
    tomas: { nombre: 'Tomás', genero: 'm', acento: 'AR' },
    mateo: { nombre: 'Mateo', genero: 'm', acento: 'UY' },
    elena: { nombre: 'Elena', genero: 'f', acento: 'AR' },
    valentina: { nombre: 'Valentina', genero: 'f', acento: 'UY' }
  },
  clips: {
    tomas: {
      truco: [
        { f: 'tomas/truco-01.mp3', t: 'Truco.', mood: 'tranquilo', d: 0.50 },
        { f: 'tomas/truco-02.mp3', t: 'Bueno... truco.', mood: 'tranquilo', d: 1.18 },
        { f: 'tomas/truco-03.mp3', t: '¡Truco!', mood: 'efusivo', d: 0.48 },
        { f: 'tomas/truco-04.mp3', t: '¡Truco, vamos!', mood: 'efusivo', d: 1.22 },
        { f: 'tomas/truco-05.mp3', t: '¡Truco! ¡Truco, dale!', mood: 'nervioso', d: 1.99 },
        { f: 'tomas/truco-06.mp3', t: 'Eh... ¡truco!', mood: 'nervioso', d: 0.77 },
        { f: 'tomas/truco-07.mp3', t: 'Truco... ¿y ahora qué hacés?', mood: 'picaro', d: 1.70 },
        { f: 'tomas/truco-08.mp3', t: 'Truquito, ¿eh?', mood: 'picaro', d: 0.98 }
      ],
      retruco: [
        { f: 'tomas/retruco-01.mp3', t: 'Quiero retruco.', mood: 'tranquilo', d: 0.98 },
        { f: 'tomas/retruco-02.mp3', t: 'Retruco.', mood: 'tranquilo', d: 0.77 },
        { f: 'tomas/retruco-03.mp3', t: '¡Quiero retruco!', mood: 'efusivo', d: 0.86 },
        { f: 'tomas/retruco-04.mp3', t: '¡Retruco, vamos!', mood: 'efusivo', d: 1.27 },
        { f: 'tomas/retruco-05.mp3', t: '¡Quiero retruco! ¡Sí, retruco!', mood: 'nervioso', d: 2.64 },
        { f: 'tomas/retruco-06.mp3', t: 'Eh... ¡quiero retruco!', mood: 'nervioso', d: 1.20 },
        { f: 'tomas/retruco-07.mp3', t: 'Quiero retruco... ¿te asustaste?', mood: 'picaro', d: 1.92 },
        { f: 'tomas/retruco-08.mp3', t: 'Retruco. ¿Seguimos?', mood: 'picaro', d: 2.42 }
      ],
      vale4: [
        { f: 'tomas/vale4-01.mp3', t: 'Quiero vale cuatro.', mood: 'tranquilo', d: 1.18 },
        { f: 'tomas/vale4-02.mp3', t: 'Vale cuatro.', mood: 'tranquilo', d: 0.96 },
        { f: 'tomas/vale4-03.mp3', t: '¡Quiero vale cuatro!', mood: 'efusivo', d: 0.96 },
        { f: 'tomas/vale4-04.mp3', t: '¡Vale cuatro, vamos!', mood: 'efusivo', d: 1.42 },
        { f: 'tomas/vale4-05.mp3', t: '¡Quiero vale cuatro! ¡Dale!', mood: 'nervioso', d: 2.11 },
        { f: 'tomas/vale4-06.mp3', t: 'Eh... ¡vale cuatro!', mood: 'nervioso', d: 1.06 },
        { f: 'tomas/vale4-07.mp3', t: 'Quiero vale cuatro... ¿y ahora?', mood: 'picaro', d: 1.85 },
        { f: 'tomas/vale4-08.mp3', t: 'Vale cuatro. Vos sabrás.', mood: 'picaro', d: 2.71 }
      ],
      quiero: [
        { f: 'tomas/quiero-01.mp3', t: 'Quiero.', mood: 'tranquilo', d: 0.50 },
        { f: 'tomas/quiero-02.mp3', t: 'Bueno, quiero.', mood: 'tranquilo', d: 1.30 },
        { f: 'tomas/quiero-03.mp3', t: '¡Quiero!', mood: 'efusivo', d: 0.43 },
        { f: 'tomas/quiero-04.mp3', t: '¡Quiero, vamos!', mood: 'efusivo', d: 1.10 },
        { f: 'tomas/quiero-05.mp3', t: '¡Quiero! ¡Quiero!', mood: 'nervioso', d: 1.58 },
        { f: 'tomas/quiero-06.mp3', t: 'Eh... ¡sí, quiero!', mood: 'nervioso', d: 1.30 },
        { f: 'tomas/quiero-07.mp3', t: 'Quiero... ¿qué pensabas?', mood: 'picaro', d: 1.63 },
        { f: 'tomas/quiero-08.mp3', t: 'Y... quiero, ¿eh?', mood: 'picaro', d: 1.18 }
      ],
      noquiero: [
        { f: 'tomas/noquiero-01.mp3', t: 'No quiero.', mood: 'tranquilo', d: 0.74 },
        { f: 'tomas/noquiero-02.mp3', t: 'No, no quiero.', mood: 'tranquilo', d: 1.27 },
        { f: 'tomas/noquiero-03.mp3', t: '¡No quiero!', mood: 'efusivo', d: 0.62 },
        { f: 'tomas/noquiero-04.mp3', t: '¡Ni loco, no quiero!', mood: 'efusivo', d: 1.34 },
        { f: 'tomas/noquiero-05.mp3', t: '¡No, no, no quiero!', mood: 'nervioso', d: 1.70 },
        { f: 'tomas/noquiero-06.mp3', t: 'Eh... no, ¡no quiero!', mood: 'nervioso', d: 1.30 },
        { f: 'tomas/noquiero-07.mp3', t: 'No quiero... por ahora.', mood: 'picaro', d: 1.54 },
        { f: 'tomas/noquiero-08.mp3', t: 'No quiero. Llevate esa.', mood: 'picaro', d: 2.42 }
      ],
      envido: [
        { f: 'tomas/envido-01.mp3', t: 'Envido.', mood: 'tranquilo', d: 0.70 },
        { f: 'tomas/envido-02.mp3', t: 'Envido, dale.', mood: 'tranquilo', d: 1.25 },
        { f: 'tomas/envido-03.mp3', t: '¡Envido!', mood: 'efusivo', d: 0.55 },
        { f: 'tomas/envido-04.mp3', t: '¡Envido, vamos!', mood: 'efusivo', d: 1.42 },
        { f: 'tomas/envido-05.mp3', t: '¡Envido! ¡Envido, dale!', mood: 'nervioso', d: 2.26 },
        { f: 'tomas/envido-06.mp3', t: 'Eh... ¡envido!', mood: 'nervioso', d: 0.82 },
        { f: 'tomas/envido-07.mp3', t: 'Envido... ¿tenés algo?', mood: 'picaro', d: 1.61 },
        { f: 'tomas/envido-08.mp3', t: 'Envidito, ¿eh?', mood: 'picaro', d: 1.15 }
      ],
      real: [
        { f: 'tomas/real-01.mp3', t: 'Real envido.', mood: 'tranquilo', d: 0.98 },
        { f: 'tomas/real-02.mp3', t: 'Bueno, real envido.', mood: 'tranquilo', d: 1.73 },
        { f: 'tomas/real-03.mp3', t: '¡Real envido!', mood: 'efusivo', d: 0.89 },
        { f: 'tomas/real-04.mp3', t: '¡Real envido, vamos!', mood: 'efusivo', d: 1.73 },
        { f: 'tomas/real-05.mp3', t: '¡Real envido! ¡Sí, real!', mood: 'nervioso', d: 2.42 },
        { f: 'tomas/real-06.mp3', t: 'Eh... ¡real envido!', mood: 'nervioso', d: 1.13 },
        { f: 'tomas/real-07.mp3', t: 'Real envido... ¿te animás?', mood: 'picaro', d: 1.70 },
        { f: 'tomas/real-08.mp3', t: 'Real envido. ¿Y ahora?', mood: 'picaro', d: 2.45 }
      ],
      falta: [
        { f: 'tomas/falta-01.mp3', t: 'Falta envido.', mood: 'tranquilo', d: 0.91 },
        { f: 'tomas/falta-02.mp3', t: 'Bueno... falta envido.', mood: 'tranquilo', d: 1.63 },
        { f: 'tomas/falta-03.mp3', t: '¡Falta envido!', mood: 'efusivo', d: 0.77 },
        { f: 'tomas/falta-04.mp3', t: '¡Falta envido, vamos!', mood: 'efusivo', d: 1.63 },
        { f: 'tomas/falta-05.mp3', t: '¡Falta envido! ¡Todo!', mood: 'nervioso', d: 1.85 },
        { f: 'tomas/falta-06.mp3', t: 'Eh... ¡falta envido!', mood: 'nervioso', d: 1.10 },
        { f: 'tomas/falta-07.mp3', t: 'Falta envido... ¿qué hacés?', mood: 'picaro', d: 1.70 },
        { f: 'tomas/falta-08.mp3', t: 'Falta envido. Vos decidís.', mood: 'picaro', d: 2.62 }
      ],
      flor: [
        { f: 'tomas/flor-01.mp3', t: 'Flor.', mood: 'tranquilo', d: 0.48 },
        { f: 'tomas/flor-02.mp3', t: 'Tengo flor.', mood: 'tranquilo', d: 0.70 },
        { f: 'tomas/flor-03.mp3', t: '¡Flor!', mood: 'efusivo', d: 0.43 },
        { f: 'tomas/flor-04.mp3', t: '¡Flor, che!', mood: 'efusivo', d: 0.77 },
        { f: 'tomas/flor-05.mp3', t: '¡Flor! ¡Flor!', mood: 'nervioso', d: 1.44 },
        { f: 'tomas/flor-06.mp3', t: 'Eh... ¡flor!', mood: 'nervioso', d: 0.77 },
        { f: 'tomas/flor-07.mp3', t: 'Flor... ¿qué tal?', mood: 'picaro', d: 1.20 },
        { f: 'tomas/flor-08.mp3', t: 'Mirá vos... flor.', mood: 'picaro', d: 1.46 }
      ],
      contraflor: [
        { f: 'tomas/contraflor-01.mp3', t: 'Contraflor.', mood: 'tranquilo', d: 0.74 },
        { f: 'tomas/contraflor-02.mp3', t: 'Bueno, contraflor.', mood: 'tranquilo', d: 1.42 },
        { f: 'tomas/contraflor-03.mp3', t: '¡Contraflor!', mood: 'efusivo', d: 0.70 },
        { f: 'tomas/contraflor-04.mp3', t: '¡Contraflor, vamos!', mood: 'efusivo', d: 1.30 },
        { f: 'tomas/contraflor-05.mp3', t: '¡Contraflor! ¡Contraflor!', mood: 'nervioso', d: 1.99 },
        { f: 'tomas/contraflor-06.mp3', t: 'Eh... ¡contraflor!', mood: 'nervioso', d: 1.01 },
        { f: 'tomas/contraflor-07.mp3', t: 'Contraflor... ¿y ahora?', mood: 'picaro', d: 1.39 },
        { f: 'tomas/contraflor-08.mp3', t: 'Contraflor. ¿Te la esperabas?', mood: 'picaro', d: 2.59 }
      ],
      resto: [
        { f: 'tomas/resto-01.mp3', t: 'Contraflor al resto.', mood: 'tranquilo', d: 1.22 },
        { f: 'tomas/resto-02.mp3', t: 'Bueno... contraflor al resto.', mood: 'tranquilo', d: 1.92 },
        { f: 'tomas/resto-03.mp3', t: '¡Contraflor al resto!', mood: 'efusivo', d: 1.10 },
        { f: 'tomas/resto-04.mp3', t: '¡Contraflor al resto, vamos!', mood: 'efusivo', d: 2.02 },
        { f: 'tomas/resto-05.mp3', t: '¡Contraflor al resto! ¡Todo!', mood: 'nervioso', d: 2.18 },
        { f: 'tomas/resto-06.mp3', t: 'Eh... ¡contraflor al resto!', mood: 'nervioso', d: 1.37 },
        { f: 'tomas/resto-07.mp3', t: 'Contraflor al resto... ¿te animás?', mood: 'picaro', d: 2.06 },
        { f: 'tomas/resto-08.mp3', t: 'Contraflor al resto. Vos sabrás.', mood: 'picaro', d: 2.88 }
      ],
      mazo: [
        { f: 'tomas/mazo-01.mp3', t: 'Me voy al mazo.', mood: 'tranquilo', d: 1.06 },
        { f: 'tomas/mazo-02.mp3', t: 'Bueno... me voy al mazo.', mood: 'tranquilo', d: 1.75 },
        { f: 'tomas/mazo-03.mp3', t: '¡Me voy al mazo!', mood: 'efusivo', d: 0.94 },
        { f: 'tomas/mazo-04.mp3', t: '¡Al mazo, al mazo!', mood: 'efusivo', d: 1.51 },
        { f: 'tomas/mazo-05.mp3', t: '¡No, no... me voy al mazo!', mood: 'nervioso', d: 2.42 },
        { f: 'tomas/mazo-06.mp3', t: '¡Uf! ¡Me voy al mazo!', mood: 'nervioso', d: 1.92 },
        { f: 'tomas/mazo-07.mp3', t: 'Me voy al mazo... esta vez.', mood: 'picaro', d: 1.94 },
        { f: 'tomas/mazo-08.mp3', t: 'Al mazo. Disfrutala.', mood: 'picaro', d: 2.23 }
      ],
      primero: [
        { f: 'tomas/primero-01.mp3', t: 'El envido está primero.', mood: 'tranquilo', d: 1.25 },
        { f: 'tomas/primero-02.mp3', t: '¡El envido está primero!', mood: 'efusivo', d: 1.08 },
        { f: 'tomas/primero-03.mp3', t: '¡Eh, eh! ¡El envido está primero!', mood: 'nervioso', d: 2.23 },
        { f: 'tomas/primero-04.mp3', t: 'Despacito... el envido está primero.', mood: 'picaro', d: 2.14 }
      ],
      achico: [
        { f: 'tomas/achico-01.mp3', t: 'Con flor me achico.', mood: 'tranquilo', d: 1.22 },
        { f: 'tomas/achico-02.mp3', t: '¡Con flor me achico!', mood: 'efusivo', d: 1.03 },
        { f: 'tomas/achico-03.mp3', t: 'Uf... con flor me achico.', mood: 'nervioso', d: 1.39 },
        { f: 'tomas/achico-04.mp3', t: 'Con flor me achico... por esta vez.', mood: 'picaro', d: 2.11 }
      ],
      conflorquiero: [
        { f: 'tomas/conflorquiero-01.mp3', t: 'Con flor quiero.', mood: 'tranquilo', d: 0.96 },
        { f: 'tomas/conflorquiero-02.mp3', t: '¡Con flor quiero!', mood: 'efusivo', d: 0.84 },
        { f: 'tomas/conflorquiero-03.mp3', t: '¡Con flor quiero, dale!', mood: 'nervioso', d: 1.32 },
        { f: 'tomas/conflorquiero-04.mp3', t: 'Con flor quiero... a ver.', mood: 'picaro', d: 1.58 }
      ],
      conflornoquiero: [
        { f: 'tomas/conflornoquiero-01.mp3', t: 'Con flor no quiero.', mood: 'tranquilo', d: 1.13 },
        { f: 'tomas/conflornoquiero-02.mp3', t: '¡Con flor no quiero!', mood: 'efusivo', d: 0.98 },
        { f: 'tomas/conflornoquiero-03.mp3', t: 'Eh... con flor no quiero.', mood: 'nervioso', d: 1.27 },
        { f: 'tomas/conflornoquiero-04.mp3', t: 'Con flor no quiero, gracias.', mood: 'picaro', d: 1.92 }
      ],
      buenas: [
        { f: 'tomas/buenas-01.mp3', t: 'Son buenas.', mood: 'tranquilo', d: 0.89 },
        { f: 'tomas/buenas-02.mp3', t: '¡Son buenas!', mood: 'efusivo', d: 0.82 },
        { f: 'tomas/buenas-03.mp3', t: '¡Uf! Son buenas.', mood: 'nervioso', d: 1.73 },
        { f: 'tomas/buenas-04.mp3', t: 'Son buenas... qué suerte, eh.', mood: 'picaro', d: 1.99 }
      ],
      q_mentira: [
        { f: 'tomas/q_mentira-01.mp3', t: 'Jeje... no tenía nada.', mood: 'picaro', d: 1.49 },
        { f: 'tomas/q_mentira-02.mp3', t: 'Te la creíste, eh.', mood: 'picaro', d: 1.30 },
        { f: 'tomas/q_mentira-03.mp3', t: 'Ja, ja... era todo verso.', mood: 'efusivo', d: 2.06 },
        { f: 'tomas/q_mentira-04.mp3', t: 'No tenía ni un ancho, eh.', mood: 'picaro', d: 1.58 }
      ],
      q_ganar: [
        { f: 'tomas/q_ganar-01.mp3', t: '¡Gané! ¡Qué partidazo!', mood: 'efusivo', d: 1.99 },
        { f: 'tomas/q_ganar-02.mp3', t: '¡Vamos! ¡Esta es mía!', mood: 'efusivo', d: 2.16 },
        { f: 'tomas/q_ganar-03.mp3', t: 'Buen partido... pero gané yo.', mood: 'picaro', d: 1.92 },
        { f: 'tomas/q_ganar-04.mp3', t: '¡Y ganó el que tenía que ganar!', mood: 'picaro', d: 1.73 }
      ],
      q_perder: [
        { f: 'tomas/q_perder-01.mp3', t: 'Bueno... ganaste vos. Bien jugado.', mood: 'tranquilo', d: 3.46 },
        { f: 'tomas/q_perder-02.mp3', t: '¡Uf! Me ganaste. La próxima, revancha.', mood: 'nervioso', d: 3.55 },
        { f: 'tomas/q_perder-03.mp3', t: '¡No puede ser! Me ganaste.', mood: 'nervioso', d: 2.14 },
        { f: 'tomas/q_perder-04.mp3', t: 'Bien jugado, che. Te lo ganaste.', mood: 'tranquilo', d: 3.38 }
      ],
      q_suerte: [
        { f: 'tomas/q_suerte-01.mp3', t: '¡Qué suerte la tuya!', mood: 'efusivo', d: 0.98 },
        { f: 'tomas/q_suerte-02.mp3', t: '¡Pero qué suerte que tenés!', mood: 'nervioso', d: 1.18 },
        { f: 'tomas/q_suerte-03.mp3', t: '¡No te puedo creer, qué suerte!', mood: 'nervioso', d: 1.63 },
        { f: 'tomas/q_suerte-04.mp3', t: 'Mirá la suerte que tiene...', mood: 'picaro', d: 1.49 }
      ],
      q_buena: [
        { f: 'tomas/q_buena-01.mp3', t: '¡Esa estuvo buena!', mood: 'efusivo', d: 0.96 },
        { f: 'tomas/q_buena-02.mp3', t: '¡Muy buena esa!', mood: 'efusivo', d: 0.91 },
        { f: 'tomas/q_buena-03.mp3', t: 'Uh... qué jugada.', mood: 'tranquilo', d: 1.10 },
        { f: 'tomas/q_buena-04.mp3', t: 'Bien ahí, esa estuvo buena.', mood: 'tranquilo', d: 1.82 }
      ],
      q_apuro: [
        { f: 'tomas/q_apuro-01.mp3', t: 'Vamos, vamos, que se termina...', mood: 'nervioso', d: 2.09 },
        { f: 'tomas/q_apuro-02.mp3', t: 'Dale, que ya estamos...', mood: 'nervioso', d: 1.44 },
        { f: 'tomas/q_apuro-03.mp3', t: 'Uf... esto se pone picante.', mood: 'nervioso', d: 1.54 },
        { f: 'tomas/q_apuro-04.mp3', t: 'Vamos, que falta poquito...', mood: 'nervioso', d: 1.51 }
      ],
      q_pensar: [
        { f: 'tomas/q_pensar-01.mp3', t: 'A ver, a ver...', mood: 'tranquilo', d: 1.01 },
        { f: 'tomas/q_pensar-02.mp3', t: 'Mmm... a ver...', mood: 'tranquilo', d: 1.32 },
        { f: 'tomas/q_pensar-03.mp3', t: 'Eh... a ver...', mood: 'tranquilo', d: 0.91 },
        { f: 'tomas/q_pensar-04.mp3', t: 'Dejame pensar...', mood: 'tranquilo', d: 1.13 }
      ],
      tengo_0: [
        { f: 'tomas/tengo_0-01.mp3', t: 'Tengo cero.', mood: 'tranquilo', d: 0.77 },
        { f: 'tomas/tengo_0-02.mp3', t: '¡Tengo cero!', mood: 'nervioso', d: 0.65 }
      ],
      mejores_0: [
        { f: 'tomas/mejores_0-01.mp3', t: 'Cero son mejores.', mood: 'tranquilo', d: 1.42 },
        { f: 'tomas/mejores_0-02.mp3', t: '¡Cero son mejores!', mood: 'nervioso', d: 1.10 }
      ],
      tengo_1: [
        { f: 'tomas/tengo_1-01.mp3', t: 'Tengo uno.', mood: 'tranquilo', d: 0.74 },
        { f: 'tomas/tengo_1-02.mp3', t: '¡Tengo uno!', mood: 'nervioso', d: 0.62 }
      ],
      mejores_1: [
        { f: 'tomas/mejores_1-01.mp3', t: 'Uno son mejores.', mood: 'tranquilo', d: 1.22 },
        { f: 'tomas/mejores_1-02.mp3', t: '¡Uno son mejores!', mood: 'nervioso', d: 0.98 }
      ],
      tengo_2: [
        { f: 'tomas/tengo_2-01.mp3', t: 'Tengo dos.', mood: 'tranquilo', d: 0.82 },
        { f: 'tomas/tengo_2-02.mp3', t: '¡Tengo dos!', mood: 'nervioso', d: 0.67 }
      ],
      mejores_2: [
        { f: 'tomas/mejores_2-01.mp3', t: 'Dos son mejores.', mood: 'tranquilo', d: 1.34 },
        { f: 'tomas/mejores_2-02.mp3', t: '¡Dos son mejores!', mood: 'nervioso', d: 1.03 }
      ],
      tengo_3: [
        { f: 'tomas/tengo_3-01.mp3', t: 'Tengo tres.', mood: 'tranquilo', d: 0.84 },
        { f: 'tomas/tengo_3-02.mp3', t: '¡Tengo tres!', mood: 'nervioso', d: 0.70 }
      ],
      mejores_3: [
        { f: 'tomas/mejores_3-01.mp3', t: 'Tres son mejores.', mood: 'tranquilo', d: 1.20 },
        { f: 'tomas/mejores_3-02.mp3', t: '¡Tres son mejores!', mood: 'nervioso', d: 0.96 }
      ],
      tengo_4: [
        { f: 'tomas/tengo_4-01.mp3', t: 'Tengo cuatro.', mood: 'tranquilo', d: 0.94 },
        { f: 'tomas/tengo_4-02.mp3', t: '¡Tengo cuatro!', mood: 'nervioso', d: 0.72 }
      ],
      mejores_4: [
        { f: 'tomas/mejores_4-01.mp3', t: 'Cuatro son mejores.', mood: 'tranquilo', d: 1.34 },
        { f: 'tomas/mejores_4-02.mp3', t: '¡Cuatro son mejores!', mood: 'nervioso', d: 1.06 }
      ],
      tengo_5: [
        { f: 'tomas/tengo_5-01.mp3', t: 'Tengo cinco.', mood: 'tranquilo', d: 0.91 },
        { f: 'tomas/tengo_5-02.mp3', t: '¡Tengo cinco!', mood: 'nervioso', d: 0.74 }
      ],
      mejores_5: [
        { f: 'tomas/mejores_5-01.mp3', t: 'Cinco son mejores.', mood: 'tranquilo', d: 1.42 },
        { f: 'tomas/mejores_5-02.mp3', t: '¡Cinco son mejores!', mood: 'nervioso', d: 1.08 }
      ],
      tengo_6: [
        { f: 'tomas/tengo_6-01.mp3', t: 'Tengo seis.', mood: 'tranquilo', d: 0.89 },
        { f: 'tomas/tengo_6-02.mp3', t: '¡Tengo seis!', mood: 'nervioso', d: 0.70 }
      ],
      mejores_6: [
        { f: 'tomas/mejores_6-01.mp3', t: 'Seis son mejores.', mood: 'tranquilo', d: 1.30 },
        { f: 'tomas/mejores_6-02.mp3', t: '¡Seis son mejores!', mood: 'nervioso', d: 1.03 }
      ],
      tengo_7: [
        { f: 'tomas/tengo_7-01.mp3', t: 'Tengo siete.', mood: 'tranquilo', d: 0.86 },
        { f: 'tomas/tengo_7-02.mp3', t: '¡Tengo siete!', mood: 'nervioso', d: 0.72 }
      ],
      mejores_7: [
        { f: 'tomas/mejores_7-01.mp3', t: 'Siete son mejores.', mood: 'tranquilo', d: 1.34 },
        { f: 'tomas/mejores_7-02.mp3', t: '¡Siete son mejores!', mood: 'nervioso', d: 1.08 }
      ],
      tengo_20: [
        { f: 'tomas/tengo_20-01.mp3', t: 'Tengo veinte.', mood: 'tranquilo', d: 0.82 },
        { f: 'tomas/tengo_20-02.mp3', t: '¡Tengo veinte!', mood: 'nervioso', d: 0.70 }
      ],
      mejores_20: [
        { f: 'tomas/mejores_20-01.mp3', t: 'Veinte son mejores.', mood: 'tranquilo', d: 1.44 },
        { f: 'tomas/mejores_20-02.mp3', t: '¡Veinte son mejores!', mood: 'nervioso', d: 1.13 }
      ],
      tengo_21: [
        { f: 'tomas/tengo_21-01.mp3', t: 'Tengo veintiuno.', mood: 'tranquilo', d: 1.06 },
        { f: 'tomas/tengo_21-02.mp3', t: '¡Tengo veintiuno!', mood: 'nervioso', d: 0.86 }
      ],
      mejores_21: [
        { f: 'tomas/mejores_21-01.mp3', t: 'Veintiuno son mejores.', mood: 'tranquilo', d: 1.68 },
        { f: 'tomas/mejores_21-02.mp3', t: '¡Veintiuno son mejores!', mood: 'nervioso', d: 1.34 }
      ],
      tengo_22: [
        { f: 'tomas/tengo_22-01.mp3', t: 'Tengo veintidós.', mood: 'tranquilo', d: 1.13 },
        { f: 'tomas/tengo_22-02.mp3', t: '¡Tengo veintidós!', mood: 'nervioso', d: 0.89 }
      ],
      mejores_22: [
        { f: 'tomas/mejores_22-01.mp3', t: 'Veintidós son mejores.', mood: 'tranquilo', d: 1.66 },
        { f: 'tomas/mejores_22-02.mp3', t: '¡Veintidós son mejores!', mood: 'nervioso', d: 1.42 }
      ],
      tengo_23: [
        { f: 'tomas/tengo_23-01.mp3', t: 'Tengo veintitrés.', mood: 'tranquilo', d: 1.15 },
        { f: 'tomas/tengo_23-02.mp3', t: '¡Tengo veintitrés!', mood: 'nervioso', d: 0.91 }
      ],
      mejores_23: [
        { f: 'tomas/mejores_23-01.mp3', t: 'Veintitrés son mejores.', mood: 'tranquilo', d: 1.66 },
        { f: 'tomas/mejores_23-02.mp3', t: '¡Veintitrés son mejores!', mood: 'nervioso', d: 1.30 }
      ],
      tengo_24: [
        { f: 'tomas/tengo_24-01.mp3', t: 'Tengo veinticuatro.', mood: 'tranquilo', d: 1.15 },
        { f: 'tomas/tengo_24-02.mp3', t: '¡Tengo veinticuatro!', mood: 'nervioso', d: 0.94 }
      ],
      mejores_24: [
        { f: 'tomas/mejores_24-01.mp3', t: 'Veinticuatro son mejores.', mood: 'tranquilo', d: 1.78 },
        { f: 'tomas/mejores_24-02.mp3', t: '¡Veinticuatro son mejores!', mood: 'nervioso', d: 1.42 }
      ],
      tengo_25: [
        { f: 'tomas/tengo_25-01.mp3', t: 'Tengo veinticinco.', mood: 'tranquilo', d: 1.15 },
        { f: 'tomas/tengo_25-02.mp3', t: '¡Tengo veinticinco!', mood: 'nervioso', d: 0.94 }
      ],
      mejores_25: [
        { f: 'tomas/mejores_25-01.mp3', t: 'Veinticinco son mejores.', mood: 'tranquilo', d: 1.73 },
        { f: 'tomas/mejores_25-02.mp3', t: '¡Veinticinco son mejores!', mood: 'nervioso', d: 1.32 }
      ],
      tengo_26: [
        { f: 'tomas/tengo_26-01.mp3', t: 'Tengo veintiséis.', mood: 'tranquilo', d: 1.18 },
        { f: 'tomas/tengo_26-02.mp3', t: '¡Tengo veintiséis!', mood: 'nervioso', d: 0.94 }
      ],
      mejores_26: [
        { f: 'tomas/mejores_26-01.mp3', t: 'Veintiséis son mejores.', mood: 'tranquilo', d: 1.73 },
        { f: 'tomas/mejores_26-02.mp3', t: '¡Veintiséis son mejores!', mood: 'nervioso', d: 1.32 }
      ],
      tengo_27: [
        { f: 'tomas/tengo_27-01.mp3', t: 'Tengo veintisiete.', mood: 'tranquilo', d: 1.13 },
        { f: 'tomas/tengo_27-02.mp3', t: '¡Tengo veintisiete!', mood: 'nervioso', d: 0.94 }
      ],
      mejores_27: [
        { f: 'tomas/mejores_27-01.mp3', t: 'Veintisiete son mejores.', mood: 'tranquilo', d: 1.70 },
        { f: 'tomas/mejores_27-02.mp3', t: '¡Veintisiete son mejores!', mood: 'nervioso', d: 1.27 }
      ],
      tengo_28: [
        { f: 'tomas/tengo_28-01.mp3', t: 'Tengo veintiocho.', mood: 'tranquilo', d: 1.10 },
        { f: 'tomas/tengo_28-02.mp3', t: '¡Tengo veintiocho!', mood: 'nervioso', d: 0.91 }
      ],
      mejores_28: [
        { f: 'tomas/mejores_28-01.mp3', t: 'Veintiocho son mejores.', mood: 'tranquilo', d: 1.61 },
        { f: 'tomas/mejores_28-02.mp3', t: '¡Veintiocho son mejores!', mood: 'nervioso', d: 1.34 }
      ],
      tengo_29: [
        { f: 'tomas/tengo_29-01.mp3', t: 'Tengo veintinueve.', mood: 'tranquilo', d: 1.13 },
        { f: 'tomas/tengo_29-02.mp3', t: '¡Tengo veintinueve!', mood: 'nervioso', d: 0.89 }
      ],
      mejores_29: [
        { f: 'tomas/mejores_29-01.mp3', t: 'Veintinueve son mejores.', mood: 'tranquilo', d: 1.78 },
        { f: 'tomas/mejores_29-02.mp3', t: '¡Veintinueve son mejores!', mood: 'nervioso', d: 1.34 }
      ],
      tengo_30: [
        { f: 'tomas/tengo_30-01.mp3', t: 'Tengo treinta.', mood: 'tranquilo', d: 0.82 },
        { f: 'tomas/tengo_30-02.mp3', t: '¡Tengo treinta!', mood: 'nervioso', d: 0.70 }
      ],
      mejores_30: [
        { f: 'tomas/mejores_30-01.mp3', t: 'Treinta son mejores.', mood: 'tranquilo', d: 1.32 },
        { f: 'tomas/mejores_30-02.mp3', t: '¡Treinta son mejores!', mood: 'nervioso', d: 1.08 }
      ],
      tengo_31: [
        { f: 'tomas/tengo_31-01.mp3', t: 'Tengo treinta y uno.', mood: 'tranquilo', d: 1.13 },
        { f: 'tomas/tengo_31-02.mp3', t: '¡Tengo treinta y uno!', mood: 'nervioso', d: 0.98 }
      ],
      mejores_31: [
        { f: 'tomas/mejores_31-01.mp3', t: 'Treinta y uno son mejores.', mood: 'tranquilo', d: 1.63 },
        { f: 'tomas/mejores_31-02.mp3', t: '¡Treinta y uno son mejores!', mood: 'nervioso', d: 1.37 }
      ],
      tengo_32: [
        { f: 'tomas/tengo_32-01.mp3', t: 'Tengo treinta y dos.', mood: 'tranquilo', d: 1.22 },
        { f: 'tomas/tengo_32-02.mp3', t: '¡Tengo treinta y dos!', mood: 'nervioso', d: 1.01 }
      ],
      mejores_32: [
        { f: 'tomas/mejores_32-01.mp3', t: 'Treinta y dos son mejores.', mood: 'tranquilo', d: 1.58 },
        { f: 'tomas/mejores_32-02.mp3', t: '¡Treinta y dos son mejores!', mood: 'nervioso', d: 1.37 }
      ],
      tengo_33: [
        { f: 'tomas/tengo_33-01.mp3', t: 'Tengo treinta y tres.', mood: 'tranquilo', d: 1.20 },
        { f: 'tomas/tengo_33-02.mp3', t: '¡Tengo treinta y tres!', mood: 'nervioso', d: 1.06 }
      ],
      mejores_33: [
        { f: 'tomas/mejores_33-01.mp3', t: 'Treinta y tres son mejores.', mood: 'tranquilo', d: 1.63 },
        { f: 'tomas/mejores_33-02.mp3', t: '¡Treinta y tres son mejores!', mood: 'nervioso', d: 1.30 }
      ],
      tengoflor_20: [
        { f: 'tomas/tengoflor_20-01.mp3', t: 'Tengo veinte de flor.', mood: 'tranquilo', d: 1.22 }
      ],
      mejoresflor_20: [
        { f: 'tomas/mejoresflor_20-01.mp3', t: 'Veinte de flor, son mejores.', mood: 'tranquilo', d: 2.11 }
      ],
      tengoflor_21: [
        { f: 'tomas/tengoflor_21-01.mp3', t: 'Tengo veintiuno de flor.', mood: 'tranquilo', d: 1.37 }
      ],
      mejoresflor_21: [
        { f: 'tomas/mejoresflor_21-01.mp3', t: 'Veintiuno de flor, son mejores.', mood: 'tranquilo', d: 2.23 }
      ],
      tengoflor_22: [
        { f: 'tomas/tengoflor_22-01.mp3', t: 'Tengo veintidós de flor.', mood: 'tranquilo', d: 1.30 }
      ],
      mejoresflor_22: [
        { f: 'tomas/mejoresflor_22-01.mp3', t: 'Veintidós de flor, son mejores.', mood: 'tranquilo', d: 2.14 }
      ],
      tengoflor_23: [
        { f: 'tomas/tengoflor_23-01.mp3', t: 'Tengo veintitrés de flor.', mood: 'tranquilo', d: 1.39 }
      ],
      mejoresflor_23: [
        { f: 'tomas/mejoresflor_23-01.mp3', t: 'Veintitrés de flor, son mejores.', mood: 'tranquilo', d: 2.33 }
      ],
      tengoflor_24: [
        { f: 'tomas/tengoflor_24-01.mp3', t: 'Tengo veinticuatro de flor.', mood: 'tranquilo', d: 1.51 }
      ],
      mejoresflor_24: [
        { f: 'tomas/mejoresflor_24-01.mp3', t: 'Veinticuatro de flor, son mejores.', mood: 'tranquilo', d: 2.33 }
      ],
      tengoflor_25: [
        { f: 'tomas/tengoflor_25-01.mp3', t: 'Tengo veinticinco de flor.', mood: 'tranquilo', d: 1.46 }
      ],
      mejoresflor_25: [
        { f: 'tomas/mejoresflor_25-01.mp3', t: 'Veinticinco de flor, son mejores.', mood: 'tranquilo', d: 2.35 }
      ],
      tengoflor_26: [
        { f: 'tomas/tengoflor_26-01.mp3', t: 'Tengo veintiséis de flor.', mood: 'tranquilo', d: 1.39 }
      ],
      mejoresflor_26: [
        { f: 'tomas/mejoresflor_26-01.mp3', t: 'Veintiséis de flor, son mejores.', mood: 'tranquilo', d: 2.38 }
      ],
      tengoflor_27: [
        { f: 'tomas/tengoflor_27-01.mp3', t: 'Tengo veintisiete de flor.', mood: 'tranquilo', d: 1.49 }
      ],
      mejoresflor_27: [
        { f: 'tomas/mejoresflor_27-01.mp3', t: 'Veintisiete de flor, son mejores.', mood: 'tranquilo', d: 2.26 }
      ],
      tengoflor_28: [
        { f: 'tomas/tengoflor_28-01.mp3', t: 'Tengo veintiocho de flor.', mood: 'tranquilo', d: 1.39 }
      ],
      mejoresflor_28: [
        { f: 'tomas/mejoresflor_28-01.mp3', t: 'Veintiocho de flor, son mejores.', mood: 'tranquilo', d: 2.35 }
      ],
      tengoflor_29: [
        { f: 'tomas/tengoflor_29-01.mp3', t: 'Tengo veintinueve de flor.', mood: 'tranquilo', d: 1.44 }
      ],
      mejoresflor_29: [
        { f: 'tomas/mejoresflor_29-01.mp3', t: 'Veintinueve de flor, son mejores.', mood: 'tranquilo', d: 2.26 }
      ],
      tengoflor_30: [
        { f: 'tomas/tengoflor_30-01.mp3', t: 'Tengo treinta de flor.', mood: 'tranquilo', d: 1.20 }
      ],
      mejoresflor_30: [
        { f: 'tomas/mejoresflor_30-01.mp3', t: 'Treinta de flor, son mejores.', mood: 'tranquilo', d: 2.02 }
      ],
      tengoflor_31: [
        { f: 'tomas/tengoflor_31-01.mp3', t: 'Tengo treinta y uno de flor.', mood: 'tranquilo', d: 1.49 }
      ],
      mejoresflor_31: [
        { f: 'tomas/mejoresflor_31-01.mp3', t: 'Treinta y uno de flor, son mejores.', mood: 'tranquilo', d: 2.21 }
      ],
      tengoflor_32: [
        { f: 'tomas/tengoflor_32-01.mp3', t: 'Tengo treinta y dos de flor.', mood: 'tranquilo', d: 1.56 }
      ],
      mejoresflor_32: [
        { f: 'tomas/mejoresflor_32-01.mp3', t: 'Treinta y dos de flor, son mejores.', mood: 'tranquilo', d: 2.30 }
      ],
      tengoflor_33: [
        { f: 'tomas/tengoflor_33-01.mp3', t: 'Tengo treinta y tres de flor.', mood: 'tranquilo', d: 1.46 }
      ],
      mejoresflor_33: [
        { f: 'tomas/mejoresflor_33-01.mp3', t: 'Treinta y tres de flor, son mejores.', mood: 'tranquilo', d: 2.21 }
      ],
      tengoflor_34: [
        { f: 'tomas/tengoflor_34-01.mp3', t: 'Tengo treinta y cuatro de flor.', mood: 'tranquilo', d: 1.58 }
      ],
      mejoresflor_34: [
        { f: 'tomas/mejoresflor_34-01.mp3', t: 'Treinta y cuatro de flor, son mejores.', mood: 'tranquilo', d: 2.30 }
      ],
      tengoflor_35: [
        { f: 'tomas/tengoflor_35-01.mp3', t: 'Tengo treinta y cinco de flor.', mood: 'tranquilo', d: 1.56 }
      ],
      mejoresflor_35: [
        { f: 'tomas/mejoresflor_35-01.mp3', t: 'Treinta y cinco de flor, son mejores.', mood: 'tranquilo', d: 2.42 }
      ],
      tengoflor_36: [
        { f: 'tomas/tengoflor_36-01.mp3', t: 'Tengo treinta y seis de flor.', mood: 'tranquilo', d: 1.58 }
      ],
      mejoresflor_36: [
        { f: 'tomas/mejoresflor_36-01.mp3', t: 'Treinta y seis de flor, son mejores.', mood: 'tranquilo', d: 2.28 }
      ],
      tengoflor_37: [
        { f: 'tomas/tengoflor_37-01.mp3', t: 'Tengo treinta y siete de flor.', mood: 'tranquilo', d: 1.61 }
      ],
      mejoresflor_37: [
        { f: 'tomas/mejoresflor_37-01.mp3', t: 'Treinta y siete de flor, son mejores.', mood: 'tranquilo', d: 2.38 }
      ],
      tengoflor_38: [
        { f: 'tomas/tengoflor_38-01.mp3', t: 'Tengo treinta y ocho de flor.', mood: 'tranquilo', d: 1.54 }
      ],
      mejoresflor_38: [
        { f: 'tomas/mejoresflor_38-01.mp3', t: 'Treinta y ocho de flor, son mejores.', mood: 'tranquilo', d: 2.28 }
      ]
    },
    mateo: {
      truco: [
        { f: 'mateo/truco-01.mp3', t: 'Truco, dale.', mood: 'tranquilo', d: 1.06 },
        { f: 'mateo/truco-02.mp3', t: 'Va truco.', mood: 'tranquilo', d: 0.72 },
        { f: 'mateo/truco-03.mp3', t: '¡Trucooo!', mood: 'efusivo', d: 0.62 },
        { f: 'mateo/truco-04.mp3', t: '¡Ahí va, truco!', mood: 'efusivo', d: 1.03 },
        { f: 'mateo/truco-05.mp3', t: '¡Truco, y listo!', mood: 'nervioso', d: 0.96 },
        { f: 'mateo/truco-06.mp3', t: '¡Truco, truco!', mood: 'nervioso', d: 0.96 },
        { f: 'mateo/truco-07.mp3', t: 'Mirá vos... truco.', mood: 'picaro', d: 1.39 },
        { f: 'mateo/truco-08.mp3', t: 'Truco. ¿Querés o no querés?', mood: 'picaro', d: 2.38 }
      ],
      retruco: [
        { f: 'mateo/retruco-01.mp3', t: 'Bueno... quiero retruco.', mood: 'tranquilo', d: 1.70 },
        { f: 'mateo/retruco-02.mp3', t: 'Te retruco.', mood: 'tranquilo', d: 0.74 },
        { f: 'mateo/retruco-03.mp3', t: '¡Quiero retruco, che!', mood: 'efusivo', d: 1.18 },
        { f: 'mateo/retruco-04.mp3', t: '¡Retrucooo!', mood: 'efusivo', d: 0.86 },
        { f: 'mateo/retruco-05.mp3', t: '¡Retruco, dale, dale!', mood: 'nervioso', d: 1.58 },
        { f: 'mateo/retruco-06.mp3', t: '¡Retruco, y listo!', mood: 'nervioso', d: 1.18 },
        { f: 'mateo/retruco-07.mp3', t: 'Quiero retruco, a ver si te animás.', mood: 'picaro', d: 2.14 },
        { f: 'mateo/retruco-08.mp3', t: 'Retruquito, ¿eh?', mood: 'picaro', d: 1.20 }
      ],
      vale4: [
        { f: 'mateo/vale4-01.mp3', t: 'Bueno... quiero vale cuatro.', mood: 'tranquilo', d: 1.78 },
        { f: 'mateo/vale4-02.mp3', t: 'Dale, vale cuatro.', mood: 'tranquilo', d: 1.46 },
        { f: 'mateo/vale4-03.mp3', t: '¡Quiero vale cuatro, che!', mood: 'efusivo', d: 1.25 },
        { f: 'mateo/vale4-04.mp3', t: '¡Vale cuatrooo!', mood: 'efusivo', d: 0.91 },
        { f: 'mateo/vale4-05.mp3', t: '¡Vale cuatro, y que sea lo que sea!', mood: 'nervioso', d: 1.80 },
        { f: 'mateo/vale4-06.mp3', t: '¡Uf! ¡Quiero vale cuatro!', mood: 'nervioso', d: 1.92 },
        { f: 'mateo/vale4-07.mp3', t: 'Mirá... vale cuatro, ¿eh?', mood: 'picaro', d: 1.78 },
        { f: 'mateo/vale4-08.mp3', t: 'Quiero vale cuatro. ¿Te la bancás?', mood: 'picaro', d: 2.90 }
      ],
      quiero: [
        { f: 'mateo/quiero-01.mp3', t: 'Sí, quiero.', mood: 'tranquilo', d: 1.15 },
        { f: 'mateo/quiero-02.mp3', t: 'Dale, quiero.', mood: 'tranquilo', d: 1.03 },
        { f: 'mateo/quiero-03.mp3', t: '¡Obvio que quiero!', mood: 'efusivo', d: 0.79 },
        { f: 'mateo/quiero-04.mp3', t: '¡Quiero, che!', mood: 'efusivo', d: 0.82 },
        { f: 'mateo/quiero-05.mp3', t: '¡Quiero, y listo!', mood: 'nervioso', d: 0.96 },
        { f: 'mateo/quiero-06.mp3', t: 'Bueno... ¡quiero!', mood: 'nervioso', d: 0.89 },
        { f: 'mateo/quiero-07.mp3', t: 'Quiero. A ver qué traés.', mood: 'picaro', d: 2.21 },
        { f: 'mateo/quiero-08.mp3', t: 'Claro que quiero.', mood: 'picaro', d: 0.89 }
      ],
      noquiero: [
        { f: 'mateo/noquiero-01.mp3', t: 'Mejor no quiero.', mood: 'tranquilo', d: 1.03 },
        { f: 'mateo/noquiero-02.mp3', t: 'Paso... no quiero.', mood: 'tranquilo', d: 1.32 },
        { f: 'mateo/noquiero-03.mp3', t: '¡No, no quiero!', mood: 'efusivo', d: 1.10 },
        { f: 'mateo/noquiero-04.mp3', t: '¡Nooo, no quiero!', mood: 'efusivo', d: 1.13 },
        { f: 'mateo/noquiero-05.mp3', t: '¡No quiero, y listo!', mood: 'nervioso', d: 1.18 },
        { f: 'mateo/noquiero-06.mp3', t: '¡Uf! No quiero.', mood: 'nervioso', d: 1.61 },
        { f: 'mateo/noquiero-07.mp3', t: 'No, no quiero. Pero ojo, eh.', mood: 'picaro', d: 3.19 },
        { f: 'mateo/noquiero-08.mp3', t: 'No quiero, pero ya vas a ver.', mood: 'picaro', d: 1.87 }
      ],
      envido: [
        { f: 'mateo/envido-01.mp3', t: 'Bueno... envido.', mood: 'tranquilo', d: 1.22 },
        { f: 'mateo/envido-02.mp3', t: 'Te canto envido.', mood: 'tranquilo', d: 0.94 },
        { f: 'mateo/envido-03.mp3', t: '¡Envido, che!', mood: 'efusivo', d: 0.91 },
        { f: 'mateo/envido-04.mp3', t: '¡Ahí va, envido!', mood: 'efusivo', d: 1.10 },
        { f: 'mateo/envido-05.mp3', t: '¡Envido, y listo!', mood: 'nervioso', d: 1.06 },
        { f: 'mateo/envido-06.mp3', t: '¡Envido, envido!', mood: 'nervioso', d: 1.10 },
        { f: 'mateo/envido-07.mp3', t: 'Mirá... envido.', mood: 'picaro', d: 1.08 },
        { f: 'mateo/envido-08.mp3', t: 'Envido. A ver cuánto tenés.', mood: 'picaro', d: 2.62 }
      ],
      real: [
        { f: 'mateo/real-01.mp3', t: 'Real envido, dale.', mood: 'tranquilo', d: 1.54 },
        { f: 'mateo/real-02.mp3', t: 'Y... real envido.', mood: 'tranquilo', d: 1.39 },
        { f: 'mateo/real-03.mp3', t: '¡Real envido, che!', mood: 'efusivo', d: 1.18 },
        { f: 'mateo/real-04.mp3', t: '¡Ahí va, real envido!', mood: 'efusivo', d: 1.42 },
        { f: 'mateo/real-05.mp3', t: '¡Real envido, dale, dale!', mood: 'nervioso', d: 1.78 },
        { f: 'mateo/real-06.mp3', t: '¡Real envido, y listo!', mood: 'nervioso', d: 1.30 },
        { f: 'mateo/real-07.mp3', t: 'Mirá vos... real envido.', mood: 'picaro', d: 1.78 },
        { f: 'mateo/real-08.mp3', t: 'Real envido, a ver qué tenés.', mood: 'picaro', d: 1.94 }
      ],
      falta: [
        { f: 'mateo/falta-01.mp3', t: 'Falta envido, dale.', mood: 'tranquilo', d: 1.46 },
        { f: 'mateo/falta-02.mp3', t: 'Y... falta envido.', mood: 'tranquilo', d: 1.22 },
        { f: 'mateo/falta-03.mp3', t: '¡Falta envido, che!', mood: 'efusivo', d: 1.15 },
        { f: 'mateo/falta-04.mp3', t: '¡Va todo! ¡Falta envido!', mood: 'efusivo', d: 2.21 },
        { f: 'mateo/falta-05.mp3', t: '¡Falta envido, y listo!', mood: 'nervioso', d: 1.25 },
        { f: 'mateo/falta-06.mp3', t: '¡Falta envido, dale, dale!', mood: 'nervioso', d: 1.73 },
        { f: 'mateo/falta-07.mp3', t: 'Falta envido... ¿te la jugás?', mood: 'picaro', d: 1.90 },
        { f: 'mateo/falta-08.mp3', t: 'Mirá... falta envido, ¿eh?', mood: 'picaro', d: 1.75 }
      ],
      flor: [
        { f: 'mateo/flor-01.mp3', t: 'Bueno... flor.', mood: 'tranquilo', d: 1.08 },
        { f: 'mateo/flor-02.mp3', t: 'Flor, flor.', mood: 'tranquilo', d: 0.94 },
        { f: 'mateo/flor-03.mp3', t: '¡Tengo flor!', mood: 'efusivo', d: 0.62 },
        { f: 'mateo/flor-04.mp3', t: '¡Flor, vamos!', mood: 'efusivo', d: 0.96 },
        { f: 'mateo/flor-05.mp3', t: '¡Flor, flor, tengo flor!', mood: 'nervioso', d: 1.42 },
        { f: 'mateo/flor-06.mp3', t: '¡Tengo flor, eh!', mood: 'nervioso', d: 0.84 },
        { f: 'mateo/flor-07.mp3', t: 'Florcita, ¿eh?', mood: 'picaro', d: 1.03 },
        { f: 'mateo/flor-08.mp3', t: 'Flor. Perdón, eh.', mood: 'picaro', d: 1.97 }
      ],
      contraflor: [
        { f: 'mateo/contraflor-01.mp3', t: 'Te canto contraflor.', mood: 'tranquilo', d: 1.18 },
        { f: 'mateo/contraflor-02.mp3', t: 'Y... contraflor.', mood: 'tranquilo', d: 1.06 },
        { f: 'mateo/contraflor-03.mp3', t: '¡Contraflor, che!', mood: 'efusivo', d: 0.98 },
        { f: 'mateo/contraflor-04.mp3', t: '¡Ahí va, contraflor!', mood: 'efusivo', d: 1.39 },
        { f: 'mateo/contraflor-05.mp3', t: '¡Contraflor, y listo!', mood: 'nervioso', d: 1.10 },
        { f: 'mateo/contraflor-06.mp3', t: '¡Uf! ¡Contraflor!', mood: 'nervioso', d: 1.58 },
        { f: 'mateo/contraflor-07.mp3', t: 'Mirá vos... contraflor.', mood: 'picaro', d: 1.54 },
        { f: 'mateo/contraflor-08.mp3', t: 'Contraflor... qué lástima, ¿no?', mood: 'picaro', d: 1.94 }
      ],
      resto: [
        { f: 'mateo/resto-01.mp3', t: 'Contraflor al resto, dale.', mood: 'tranquilo', d: 1.73 },
        { f: 'mateo/resto-02.mp3', t: 'Y... contraflor al resto.', mood: 'tranquilo', d: 1.54 },
        { f: 'mateo/resto-03.mp3', t: '¡Contraflor al resto, che!', mood: 'efusivo', d: 1.44 },
        { f: 'mateo/resto-04.mp3', t: '¡Va todo! ¡Contraflor al resto!', mood: 'efusivo', d: 2.57 },
        { f: 'mateo/resto-05.mp3', t: '¡Contraflor al resto, y listo!', mood: 'nervioso', d: 1.66 },
        { f: 'mateo/resto-06.mp3', t: '¡Uf! ¡Contraflor al resto!', mood: 'nervioso', d: 1.97 },
        { f: 'mateo/resto-07.mp3', t: 'Mirá vos... contraflor al resto.', mood: 'picaro', d: 2.02 },
        { f: 'mateo/resto-08.mp3', t: 'Contraflor al resto... ¿y ahora qué hacés?', mood: 'picaro', d: 2.42 }
      ],
      mazo: [
        { f: 'mateo/mazo-01.mp3', t: 'Al mazo.', mood: 'tranquilo', d: 0.70 },
        { f: 'mateo/mazo-02.mp3', t: 'Y... me voy al mazo.', mood: 'tranquilo', d: 1.37 },
        { f: 'mateo/mazo-03.mp3', t: '¡Uf, me voy al mazo!', mood: 'efusivo', d: 1.34 },
        { f: 'mateo/mazo-04.mp3', t: '¡Listo, me voy al mazo!', mood: 'efusivo', d: 1.68 },
        { f: 'mateo/mazo-05.mp3', t: '¡Al mazo, al mazo, ya fue!', mood: 'nervioso', d: 1.82 },
        { f: 'mateo/mazo-06.mp3', t: '¡Ya fue, me voy al mazo!', mood: 'nervioso', d: 1.39 },
        { f: 'mateo/mazo-07.mp3', t: 'Me voy al mazo, pero ojo, eh.', mood: 'picaro', d: 2.23 },
        { f: 'mateo/mazo-08.mp3', t: 'Al mazo... la próxima es mía.', mood: 'picaro', d: 2.11 }
      ],
      primero: [
        { f: 'mateo/primero-01.mp3', t: 'Pará, pará... el envido está primero.', mood: 'tranquilo', d: 2.30 },
        { f: 'mateo/primero-02.mp3', t: '¡Momento! ¡El envido está primero!', mood: 'efusivo', d: 2.38 },
        { f: 'mateo/primero-03.mp3', t: '¡Pará! ¡El envido está primero!', mood: 'nervioso', d: 2.06 },
        { f: 'mateo/primero-04.mp3', t: 'Uh, pará... el envido está primero, ¿eh?', mood: 'picaro', d: 2.21 }
      ],
      achico: [
        { f: 'mateo/achico-01.mp3', t: 'Y bueno... con flor me achico.', mood: 'tranquilo', d: 1.85 },
        { f: 'mateo/achico-02.mp3', t: '¡Uh! ¡Con flor me achico!', mood: 'efusivo', d: 2.21 },
        { f: 'mateo/achico-03.mp3', t: '¡Bueno, bueno! Con flor me achico.', mood: 'nervioso', d: 2.42 },
        { f: 'mateo/achico-04.mp3', t: 'Con flor me achico. Disfrutala.', mood: 'picaro', d: 2.71 }
      ],
      conflorquiero: [
        { f: 'mateo/conflorquiero-01.mp3', t: 'Bueno, con flor quiero.', mood: 'tranquilo', d: 1.58 },
        { f: 'mateo/conflorquiero-02.mp3', t: '¡Con flor quiero, vamos!', mood: 'efusivo', d: 1.44 },
        { f: 'mateo/conflorquiero-03.mp3', t: 'Eh... ¡con flor quiero!', mood: 'nervioso', d: 1.13 },
        { f: 'mateo/conflorquiero-04.mp3', t: 'Con flor quiero. ¿Qué tenés?', mood: 'picaro', d: 2.45 }
      ],
      conflornoquiero: [
        { f: 'mateo/conflornoquiero-01.mp3', t: 'Mejor... con flor no quiero.', mood: 'tranquilo', d: 1.82 },
        { f: 'mateo/conflornoquiero-02.mp3', t: '¡No, no! ¡Con flor no quiero!', mood: 'efusivo', d: 2.64 },
        { f: 'mateo/conflornoquiero-03.mp3', t: '¡Uf! Con flor no quiero.', mood: 'nervioso', d: 1.97 },
        { f: 'mateo/conflornoquiero-04.mp3', t: 'Con flor no quiero... por ahora.', mood: 'picaro', d: 1.92 }
      ],
      buenas: [
        { f: 'mateo/buenas-01.mp3', t: 'Son buenas, son buenas.', mood: 'tranquilo', d: 1.87 },
        { f: 'mateo/buenas-02.mp3', t: '¡Uh, son buenas!', mood: 'efusivo', d: 1.32 },
        { f: 'mateo/buenas-03.mp3', t: 'Bueno, bueno... son buenas.', mood: 'nervioso', d: 1.66 },
        { f: 'mateo/buenas-04.mp3', t: 'Son buenas. Disfrutalas.', mood: 'picaro', d: 2.38 }
      ],
      q_mentira: [
        { f: 'mateo/q_mentira-01.mp3', t: 'Te la creíste, eh.', mood: 'picaro', d: 1.22 },
        { f: 'mateo/q_mentira-02.mp3', t: 'Ja, ja... era todo verso.', mood: 'efusivo', d: 1.97 },
        { f: 'mateo/q_mentira-03.mp3', t: 'No tenía ni un ancho, eh.', mood: 'picaro', d: 1.58 },
        { f: 'mateo/q_mentira-04.mp3', t: 'Puro chamuyo, ¿eh?', mood: 'picaro', d: 1.25 }
      ],
      q_ganar: [
        { f: 'mateo/q_ganar-01.mp3', t: '¡Vamos! ¡Esta es mía!', mood: 'efusivo', d: 2.06 },
        { f: 'mateo/q_ganar-02.mp3', t: 'Buen partido... pero gané yo.', mood: 'picaro', d: 1.80 },
        { f: 'mateo/q_ganar-03.mp3', t: '¡Y ganó el que tenía que ganar!', mood: 'picaro', d: 1.63 },
        { f: 'mateo/q_ganar-04.mp3', t: '¡Y se terminó! ¡Gané!', mood: 'efusivo', d: 1.94 }
      ],
      q_perder: [
        { f: 'mateo/q_perder-01.mp3', t: '¡Uf! Me ganaste. La próxima, revancha.', mood: 'nervioso', d: 3.50 },
        { f: 'mateo/q_perder-02.mp3', t: '¡No puede ser! Me ganaste.', mood: 'nervioso', d: 1.99 },
        { f: 'mateo/q_perder-03.mp3', t: 'Bien jugado, che. Te lo ganaste.', mood: 'tranquilo', d: 3.05 },
        { f: 'mateo/q_perder-04.mp3', t: 'Y bueno... hoy no se me dio.', mood: 'tranquilo', d: 1.54 }
      ],
      q_suerte: [
        { f: 'mateo/q_suerte-01.mp3', t: '¡Pero qué suerte que tenés!', mood: 'nervioso', d: 1.13 },
        { f: 'mateo/q_suerte-02.mp3', t: '¡No te puedo creer, qué suerte!', mood: 'nervioso', d: 1.51 },
        { f: 'mateo/q_suerte-03.mp3', t: 'Mirá la suerte que tiene...', mood: 'picaro', d: 1.39 },
        { f: 'mateo/q_suerte-04.mp3', t: '¡Siempre con la suerte, vos!', mood: 'efusivo', d: 1.90 }
      ],
      q_buena: [
        { f: 'mateo/q_buena-01.mp3', t: '¡Muy buena esa!', mood: 'efusivo', d: 0.84 },
        { f: 'mateo/q_buena-02.mp3', t: 'Uh... qué jugada.', mood: 'tranquilo', d: 1.08 },
        { f: 'mateo/q_buena-03.mp3', t: 'Bien ahí, esa estuvo buena.', mood: 'tranquilo', d: 1.78 },
        { f: 'mateo/q_buena-04.mp3', t: '¡Me la hiciste bien, eh!', mood: 'picaro', d: 1.32 }
      ],
      q_apuro: [
        { f: 'mateo/q_apuro-01.mp3', t: 'Dale, que ya estamos...', mood: 'nervioso', d: 1.30 },
        { f: 'mateo/q_apuro-02.mp3', t: 'Uf... esto se pone picante.', mood: 'nervioso', d: 1.42 },
        { f: 'mateo/q_apuro-03.mp3', t: 'Vamos, que falta poquito...', mood: 'nervioso', d: 1.54 },
        { f: 'mateo/q_apuro-04.mp3', t: 'Tranquilo... tranquilo... ¡dale!', mood: 'nervioso', d: 1.73 }
      ],
      q_pensar: [
        { f: 'mateo/q_pensar-01.mp3', t: 'Mmm... a ver...', mood: 'tranquilo', d: 1.30 },
        { f: 'mateo/q_pensar-02.mp3', t: 'Eh... a ver...', mood: 'tranquilo', d: 0.89 },
        { f: 'mateo/q_pensar-03.mp3', t: 'Dejame pensar...', mood: 'tranquilo', d: 1.03 },
        { f: 'mateo/q_pensar-04.mp3', t: 'Mmm... ¿qué hago?', mood: 'picaro', d: 1.42 }
      ],
      tengo_0: [
        { f: 'mateo/tengo_0-01.mp3', t: 'Tengo cero.', mood: 'tranquilo', d: 0.74 },
        { f: 'mateo/tengo_0-02.mp3', t: '¡Tengo cero!', mood: 'nervioso', d: 0.62 }
      ],
      mejores_0: [
        { f: 'mateo/mejores_0-01.mp3', t: 'Cero son mejores.', mood: 'tranquilo', d: 1.37 },
        { f: 'mateo/mejores_0-02.mp3', t: '¡Cero son mejores!', mood: 'nervioso', d: 1.01 }
      ],
      tengo_1: [
        { f: 'mateo/tengo_1-01.mp3', t: 'Tengo uno.', mood: 'tranquilo', d: 0.74 },
        { f: 'mateo/tengo_1-02.mp3', t: '¡Tengo uno!', mood: 'nervioso', d: 0.60 }
      ],
      mejores_1: [
        { f: 'mateo/mejores_1-01.mp3', t: 'Uno son mejores.', mood: 'tranquilo', d: 1.13 },
        { f: 'mateo/mejores_1-02.mp3', t: '¡Uno son mejores!', mood: 'nervioso', d: 0.94 }
      ],
      tengo_2: [
        { f: 'mateo/tengo_2-01.mp3', t: 'Tengo dos.', mood: 'tranquilo', d: 0.79 },
        { f: 'mateo/tengo_2-02.mp3', t: '¡Tengo dos!', mood: 'nervioso', d: 0.67 }
      ],
      mejores_2: [
        { f: 'mateo/mejores_2-01.mp3', t: 'Dos son mejores.', mood: 'tranquilo', d: 1.30 },
        { f: 'mateo/mejores_2-02.mp3', t: '¡Dos son mejores!', mood: 'nervioso', d: 0.96 }
      ],
      tengo_3: [
        { f: 'mateo/tengo_3-01.mp3', t: 'Tengo tres.', mood: 'tranquilo', d: 0.79 },
        { f: 'mateo/tengo_3-02.mp3', t: '¡Tengo tres!', mood: 'nervioso', d: 0.70 }
      ],
      mejores_3: [
        { f: 'mateo/mejores_3-01.mp3', t: 'Tres son mejores.', mood: 'tranquilo', d: 1.20 },
        { f: 'mateo/mejores_3-02.mp3', t: '¡Tres son mejores!', mood: 'nervioso', d: 0.91 }
      ],
      tengo_4: [
        { f: 'mateo/tengo_4-01.mp3', t: 'Tengo cuatro.', mood: 'tranquilo', d: 0.86 },
        { f: 'mateo/tengo_4-02.mp3', t: '¡Tengo cuatro!', mood: 'nervioso', d: 0.70 }
      ],
      mejores_4: [
        { f: 'mateo/mejores_4-01.mp3', t: 'Cuatro son mejores.', mood: 'tranquilo', d: 1.34 },
        { f: 'mateo/mejores_4-02.mp3', t: '¡Cuatro son mejores!', mood: 'nervioso', d: 1.01 }
      ],
      tengo_5: [
        { f: 'mateo/tengo_5-01.mp3', t: 'Tengo cinco.', mood: 'tranquilo', d: 0.86 },
        { f: 'mateo/tengo_5-02.mp3', t: '¡Tengo cinco!', mood: 'nervioso', d: 0.74 }
      ],
      mejores_5: [
        { f: 'mateo/mejores_5-01.mp3', t: 'Cinco son mejores.', mood: 'tranquilo', d: 1.34 },
        { f: 'mateo/mejores_5-02.mp3', t: '¡Cinco son mejores!', mood: 'nervioso', d: 1.06 }
      ],
      tengo_6: [
        { f: 'mateo/tengo_6-01.mp3', t: 'Tengo seis.', mood: 'tranquilo', d: 0.82 },
        { f: 'mateo/tengo_6-02.mp3', t: '¡Tengo seis!', mood: 'nervioso', d: 0.65 }
      ],
      mejores_6: [
        { f: 'mateo/mejores_6-01.mp3', t: 'Seis son mejores.', mood: 'tranquilo', d: 1.25 },
        { f: 'mateo/mejores_6-02.mp3', t: '¡Seis son mejores!', mood: 'nervioso', d: 0.94 }
      ],
      tengo_7: [
        { f: 'mateo/tengo_7-01.mp3', t: 'Tengo siete.', mood: 'tranquilo', d: 0.79 },
        { f: 'mateo/tengo_7-02.mp3', t: '¡Tengo siete!', mood: 'nervioso', d: 0.67 }
      ],
      mejores_7: [
        { f: 'mateo/mejores_7-01.mp3', t: 'Siete son mejores.', mood: 'tranquilo', d: 1.34 },
        { f: 'mateo/mejores_7-02.mp3', t: '¡Siete son mejores!', mood: 'nervioso', d: 1.10 }
      ],
      tengo_20: [
        { f: 'mateo/tengo_20-01.mp3', t: 'Tengo veinte.', mood: 'tranquilo', d: 0.79 },
        { f: 'mateo/tengo_20-02.mp3', t: '¡Tengo veinte!', mood: 'nervioso', d: 0.70 }
      ],
      mejores_20: [
        { f: 'mateo/mejores_20-01.mp3', t: 'Veinte son mejores.', mood: 'tranquilo', d: 1.37 },
        { f: 'mateo/mejores_20-02.mp3', t: '¡Veinte son mejores!', mood: 'nervioso', d: 1.06 }
      ],
      tengo_21: [
        { f: 'mateo/tengo_21-01.mp3', t: 'Tengo veintiuno.', mood: 'tranquilo', d: 0.96 },
        { f: 'mateo/tengo_21-02.mp3', t: '¡Tengo veintiuno!', mood: 'nervioso', d: 0.82 }
      ],
      mejores_21: [
        { f: 'mateo/mejores_21-01.mp3', t: 'Veintiuno son mejores.', mood: 'tranquilo', d: 1.56 },
        { f: 'mateo/mejores_21-02.mp3', t: '¡Veintiuno son mejores!', mood: 'nervioso', d: 1.30 }
      ],
      tengo_22: [
        { f: 'mateo/tengo_22-01.mp3', t: 'Tengo veintidós.', mood: 'tranquilo', d: 1.03 },
        { f: 'mateo/tengo_22-02.mp3', t: '¡Tengo veintidós!', mood: 'nervioso', d: 0.86 }
      ],
      mejores_22: [
        { f: 'mateo/mejores_22-01.mp3', t: 'Veintidós son mejores.', mood: 'tranquilo', d: 1.61 },
        { f: 'mateo/mejores_22-02.mp3', t: '¡Veintidós son mejores!', mood: 'nervioso', d: 1.30 }
      ],
      tengo_23: [
        { f: 'mateo/tengo_23-01.mp3', t: 'Tengo veintitrés.', mood: 'tranquilo', d: 1.06 },
        { f: 'mateo/tengo_23-02.mp3', t: '¡Tengo veintitrés!', mood: 'nervioso', d: 0.86 }
      ],
      mejores_23: [
        { f: 'mateo/mejores_23-01.mp3', t: 'Veintitrés son mejores.', mood: 'tranquilo', d: 1.58 },
        { f: 'mateo/mejores_23-02.mp3', t: '¡Veintitrés son mejores!', mood: 'nervioso', d: 1.27 }
      ],
      tengo_24: [
        { f: 'mateo/tengo_24-01.mp3', t: 'Tengo veinticuatro.', mood: 'tranquilo', d: 1.15 },
        { f: 'mateo/tengo_24-02.mp3', t: '¡Tengo veinticuatro!', mood: 'nervioso', d: 0.91 }
      ],
      mejores_24: [
        { f: 'mateo/mejores_24-01.mp3', t: 'Veinticuatro son mejores.', mood: 'tranquilo', d: 1.66 },
        { f: 'mateo/mejores_24-02.mp3', t: '¡Veinticuatro son mejores!', mood: 'nervioso', d: 1.30 }
      ],
      tengo_25: [
        { f: 'mateo/tengo_25-01.mp3', t: 'Tengo veinticinco.', mood: 'tranquilo', d: 1.08 },
        { f: 'mateo/tengo_25-02.mp3', t: '¡Tengo veinticinco!', mood: 'nervioso', d: 0.96 }
      ],
      mejores_25: [
        { f: 'mateo/mejores_25-01.mp3', t: 'Veinticinco son mejores.', mood: 'tranquilo', d: 1.75 },
        { f: 'mateo/mejores_25-02.mp3', t: '¡Veinticinco son mejores!', mood: 'nervioso', d: 1.34 }
      ],
      tengo_26: [
        { f: 'mateo/tengo_26-01.mp3', t: 'Tengo veintiséis.', mood: 'tranquilo', d: 1.13 },
        { f: 'mateo/tengo_26-02.mp3', t: '¡Tengo veintiséis!', mood: 'nervioso', d: 0.89 }
      ],
      mejores_26: [
        { f: 'mateo/mejores_26-01.mp3', t: 'Veintiséis son mejores.', mood: 'tranquilo', d: 1.73 },
        { f: 'mateo/mejores_26-02.mp3', t: '¡Veintiséis son mejores!', mood: 'nervioso', d: 1.30 }
      ],
      tengo_27: [
        { f: 'mateo/tengo_27-01.mp3', t: 'Tengo veintisiete.', mood: 'tranquilo', d: 1.10 },
        { f: 'mateo/tengo_27-02.mp3', t: '¡Tengo veintisiete!', mood: 'nervioso', d: 0.91 }
      ],
      mejores_27: [
        { f: 'mateo/mejores_27-01.mp3', t: 'Veintisiete son mejores.', mood: 'tranquilo', d: 1.61 },
        { f: 'mateo/mejores_27-02.mp3', t: '¡Veintisiete son mejores!', mood: 'nervioso', d: 1.27 }
      ],
      tengo_28: [
        { f: 'mateo/tengo_28-01.mp3', t: 'Tengo veintiocho.', mood: 'tranquilo', d: 1.08 },
        { f: 'mateo/tengo_28-02.mp3', t: '¡Tengo veintiocho!', mood: 'nervioso', d: 0.86 }
      ],
      mejores_28: [
        { f: 'mateo/mejores_28-01.mp3', t: 'Veintiocho son mejores.', mood: 'tranquilo', d: 1.49 },
        { f: 'mateo/mejores_28-02.mp3', t: '¡Veintiocho son mejores!', mood: 'nervioso', d: 1.27 }
      ],
      tengo_29: [
        { f: 'mateo/tengo_29-01.mp3', t: 'Tengo veintinueve.', mood: 'tranquilo', d: 1.08 },
        { f: 'mateo/tengo_29-02.mp3', t: '¡Tengo veintinueve!', mood: 'nervioso', d: 0.91 }
      ],
      mejores_29: [
        { f: 'mateo/mejores_29-01.mp3', t: 'Veintinueve son mejores.', mood: 'tranquilo', d: 1.68 },
        { f: 'mateo/mejores_29-02.mp3', t: '¡Veintinueve son mejores!', mood: 'nervioso', d: 1.22 }
      ],
      tengo_30: [
        { f: 'mateo/tengo_30-01.mp3', t: 'Tengo treinta.', mood: 'tranquilo', d: 0.79 },
        { f: 'mateo/tengo_30-02.mp3', t: '¡Tengo treinta!', mood: 'nervioso', d: 0.70 }
      ],
      mejores_30: [
        { f: 'mateo/mejores_30-01.mp3', t: 'Treinta son mejores.', mood: 'tranquilo', d: 1.22 },
        { f: 'mateo/mejores_30-02.mp3', t: '¡Treinta son mejores!', mood: 'nervioso', d: 1.01 }
      ],
      tengo_31: [
        { f: 'mateo/tengo_31-01.mp3', t: 'Tengo treinta y uno.', mood: 'tranquilo', d: 1.06 },
        { f: 'mateo/tengo_31-02.mp3', t: '¡Tengo treinta y uno!', mood: 'nervioso', d: 0.94 }
      ],
      mejores_31: [
        { f: 'mateo/mejores_31-01.mp3', t: 'Treinta y uno son mejores.', mood: 'tranquilo', d: 1.46 },
        { f: 'mateo/mejores_31-02.mp3', t: '¡Treinta y uno son mejores!', mood: 'nervioso', d: 1.27 }
      ],
      tengo_32: [
        { f: 'mateo/tengo_32-01.mp3', t: 'Tengo treinta y dos.', mood: 'tranquilo', d: 1.22 },
        { f: 'mateo/tengo_32-02.mp3', t: '¡Tengo treinta y dos!', mood: 'nervioso', d: 0.96 }
      ],
      mejores_32: [
        { f: 'mateo/mejores_32-01.mp3', t: 'Treinta y dos son mejores.', mood: 'tranquilo', d: 1.58 },
        { f: 'mateo/mejores_32-02.mp3', t: '¡Treinta y dos son mejores!', mood: 'nervioso', d: 1.30 }
      ],
      tengo_33: [
        { f: 'mateo/tengo_33-01.mp3', t: 'Tengo treinta y tres.', mood: 'tranquilo', d: 1.22 },
        { f: 'mateo/tengo_33-02.mp3', t: '¡Tengo treinta y tres!', mood: 'nervioso', d: 0.98 }
      ],
      mejores_33: [
        { f: 'mateo/mejores_33-01.mp3', t: 'Treinta y tres son mejores.', mood: 'tranquilo', d: 1.56 },
        { f: 'mateo/mejores_33-02.mp3', t: '¡Treinta y tres son mejores!', mood: 'nervioso', d: 1.27 }
      ],
      tengoflor_20: [
        { f: 'mateo/tengoflor_20-01.mp3', t: 'Tengo veinte de flor.', mood: 'tranquilo', d: 1.15 }
      ],
      mejoresflor_20: [
        { f: 'mateo/mejoresflor_20-01.mp3', t: 'Veinte de flor, son mejores.', mood: 'tranquilo', d: 1.90 }
      ],
      tengoflor_21: [
        { f: 'mateo/tengoflor_21-01.mp3', t: 'Tengo veintiuno de flor.', mood: 'tranquilo', d: 1.27 }
      ],
      mejoresflor_21: [
        { f: 'mateo/mejoresflor_21-01.mp3', t: 'Veintiuno de flor, son mejores.', mood: 'tranquilo', d: 2.06 }
      ],
      tengoflor_22: [
        { f: 'mateo/tengoflor_22-01.mp3', t: 'Tengo veintidós de flor.', mood: 'tranquilo', d: 1.30 }
      ],
      mejoresflor_22: [
        { f: 'mateo/mejoresflor_22-01.mp3', t: 'Veintidós de flor, son mejores.', mood: 'tranquilo', d: 2.18 }
      ],
      tengoflor_23: [
        { f: 'mateo/tengoflor_23-01.mp3', t: 'Tengo veintitrés de flor.', mood: 'tranquilo', d: 1.37 }
      ],
      mejoresflor_23: [
        { f: 'mateo/mejoresflor_23-01.mp3', t: 'Veintitrés de flor, son mejores.', mood: 'tranquilo', d: 2.16 }
      ],
      tengoflor_24: [
        { f: 'mateo/tengoflor_24-01.mp3', t: 'Tengo veinticuatro de flor.', mood: 'tranquilo', d: 1.46 }
      ],
      mejoresflor_24: [
        { f: 'mateo/mejoresflor_24-01.mp3', t: 'Veinticuatro de flor, son mejores.', mood: 'tranquilo', d: 2.26 }
      ],
      tengoflor_25: [
        { f: 'mateo/tengoflor_25-01.mp3', t: 'Tengo veinticinco de flor.', mood: 'tranquilo', d: 1.39 }
      ],
      mejoresflor_25: [
        { f: 'mateo/mejoresflor_25-01.mp3', t: 'Veinticinco de flor, son mejores.', mood: 'tranquilo', d: 2.14 }
      ],
      tengoflor_26: [
        { f: 'mateo/tengoflor_26-01.mp3', t: 'Tengo veintiséis de flor.', mood: 'tranquilo', d: 1.42 }
      ],
      mejoresflor_26: [
        { f: 'mateo/mejoresflor_26-01.mp3', t: 'Veintiséis de flor, son mejores.', mood: 'tranquilo', d: 2.11 }
      ],
      tengoflor_27: [
        { f: 'mateo/tengoflor_27-01.mp3', t: 'Tengo veintisiete de flor.', mood: 'tranquilo', d: 1.46 }
      ],
      mejoresflor_27: [
        { f: 'mateo/mejoresflor_27-01.mp3', t: 'Veintisiete de flor, son mejores.', mood: 'tranquilo', d: 2.14 }
      ],
      tengoflor_28: [
        { f: 'mateo/tengoflor_28-01.mp3', t: 'Tengo veintiocho de flor.', mood: 'tranquilo', d: 1.34 }
      ],
      mejoresflor_28: [
        { f: 'mateo/mejoresflor_28-01.mp3', t: 'Veintiocho de flor, son mejores.', mood: 'tranquilo', d: 2.18 }
      ],
      tengoflor_29: [
        { f: 'mateo/tengoflor_29-01.mp3', t: 'Tengo veintinueve de flor.', mood: 'tranquilo', d: 1.46 }
      ],
      mejoresflor_29: [
        { f: 'mateo/mejoresflor_29-01.mp3', t: 'Veintinueve de flor, son mejores.', mood: 'tranquilo', d: 2.21 }
      ],
      tengoflor_30: [
        { f: 'mateo/tengoflor_30-01.mp3', t: 'Tengo treinta de flor.', mood: 'tranquilo', d: 1.20 }
      ],
      mejoresflor_30: [
        { f: 'mateo/mejoresflor_30-01.mp3', t: 'Treinta de flor, son mejores.', mood: 'tranquilo', d: 1.82 }
      ],
      tengoflor_31: [
        { f: 'mateo/tengoflor_31-01.mp3', t: 'Tengo treinta y uno de flor.', mood: 'tranquilo', d: 1.49 }
      ],
      mejoresflor_31: [
        { f: 'mateo/mejoresflor_31-01.mp3', t: 'Treinta y uno de flor, son mejores.', mood: 'tranquilo', d: 2.16 }
      ],
      tengoflor_32: [
        { f: 'mateo/tengoflor_32-01.mp3', t: 'Tengo treinta y dos de flor.', mood: 'tranquilo', d: 1.42 }
      ],
      mejoresflor_32: [
        { f: 'mateo/mejoresflor_32-01.mp3', t: 'Treinta y dos de flor, son mejores.', mood: 'tranquilo', d: 2.14 }
      ],
      tengoflor_33: [
        { f: 'mateo/tengoflor_33-01.mp3', t: 'Tengo treinta y tres de flor.', mood: 'tranquilo', d: 1.46 }
      ],
      mejoresflor_33: [
        { f: 'mateo/mejoresflor_33-01.mp3', t: 'Treinta y tres de flor, son mejores.', mood: 'tranquilo', d: 2.23 }
      ],
      tengoflor_34: [
        { f: 'mateo/tengoflor_34-01.mp3', t: 'Tengo treinta y cuatro de flor.', mood: 'tranquilo', d: 1.58 }
      ],
      mejoresflor_34: [
        { f: 'mateo/mejoresflor_34-01.mp3', t: 'Treinta y cuatro de flor, son mejores.', mood: 'tranquilo', d: 2.28 }
      ],
      tengoflor_35: [
        { f: 'mateo/tengoflor_35-01.mp3', t: 'Tengo treinta y cinco de flor.', mood: 'tranquilo', d: 1.46 }
      ],
      mejoresflor_35: [
        { f: 'mateo/mejoresflor_35-01.mp3', t: 'Treinta y cinco de flor, son mejores.', mood: 'tranquilo', d: 2.14 }
      ],
      tengoflor_36: [
        { f: 'mateo/tengoflor_36-01.mp3', t: 'Tengo treinta y seis de flor.', mood: 'tranquilo', d: 1.49 }
      ],
      mejoresflor_36: [
        { f: 'mateo/mejoresflor_36-01.mp3', t: 'Treinta y seis de flor, son mejores.', mood: 'tranquilo', d: 2.11 }
      ],
      tengoflor_37: [
        { f: 'mateo/tengoflor_37-01.mp3', t: 'Tengo treinta y siete de flor.', mood: 'tranquilo', d: 1.54 }
      ],
      mejoresflor_37: [
        { f: 'mateo/mejoresflor_37-01.mp3', t: 'Treinta y siete de flor, son mejores.', mood: 'tranquilo', d: 2.33 }
      ],
      tengoflor_38: [
        { f: 'mateo/tengoflor_38-01.mp3', t: 'Tengo treinta y ocho de flor.', mood: 'tranquilo', d: 1.54 }
      ],
      mejoresflor_38: [
        { f: 'mateo/mejoresflor_38-01.mp3', t: 'Treinta y ocho de flor, son mejores.', mood: 'tranquilo', d: 2.21 }
      ]
    },
    elena: {
      truco: [
        { f: 'elena/truco-01.mp3', t: 'Y bueno, truco.', mood: 'tranquilo', d: 1.56 },
        { f: 'elena/truco-02.mp3', t: 'Te canto truco.', mood: 'tranquilo', d: 1.25 },
        { f: 'elena/truco-03.mp3', t: '¡Truco, che!', mood: 'efusivo', d: 1.18 },
        { f: 'elena/truco-04.mp3', t: '¡Truuuco!', mood: 'efusivo', d: 0.70 },
        { f: 'elena/truco-05.mp3', t: '¡Uy... bueno, truco!', mood: 'nervioso', d: 1.80 },
        { f: 'elena/truco-06.mp3', t: '¡Ya fue, truco!', mood: 'nervioso', d: 1.30 },
        { f: 'elena/truco-07.mp3', t: 'A ver qué tenés... truco.', mood: 'picaro', d: 1.82 },
        { f: 'elena/truco-08.mp3', t: 'Truco, y no me mirés así.', mood: 'picaro', d: 1.99 }
      ],
      retruco: [
        { f: 'elena/retruco-01.mp3', t: 'Dale, quiero retruco.', mood: 'tranquilo', d: 1.87 },
        { f: 'elena/retruco-02.mp3', t: 'Quiero retruco.', mood: 'tranquilo', d: 1.10 },
        { f: 'elena/retruco-03.mp3', t: '¡Ahí va, quiero retruco!', mood: 'efusivo', d: 1.70 },
        { f: 'elena/retruco-04.mp3', t: '¡Quiero retruco, vamos todavía!', mood: 'efusivo', d: 2.06 },
        { f: 'elena/retruco-05.mp3', t: '¡Uf... quiero retruco!', mood: 'nervioso', d: 1.44 },
        { f: 'elena/retruco-06.mp3', t: '¡Quiero retruco! ¡Sí, retruco!', mood: 'nervioso', d: 2.69 },
        { f: 'elena/retruco-07.mp3', t: 'Mirá vos... quiero retruco.', mood: 'picaro', d: 2.21 },
        { f: 'elena/retruco-08.mp3', t: 'Quiero retruco... ¿te asustaste?', mood: 'picaro', d: 2.26 }
      ],
      vale4: [
        { f: 'elena/vale4-01.mp3', t: 'Quiero vale cuatro.', mood: 'tranquilo', d: 1.32 },
        { f: 'elena/vale4-02.mp3', t: 'Vale cuatro.', mood: 'tranquilo', d: 1.06 },
        { f: 'elena/vale4-03.mp3', t: '¡Vamos todavía, vale cuatro!', mood: 'efusivo', d: 1.87 },
        { f: 'elena/vale4-04.mp3', t: '¡Quiero vale cuatro!', mood: 'efusivo', d: 1.13 },
        { f: 'elena/vale4-05.mp3', t: '¡Vale cuatro, vale cuatro!', mood: 'nervioso', d: 1.66 },
        { f: 'elena/vale4-06.mp3', t: '¡Quiero vale cuatro! ¡Dale!', mood: 'nervioso', d: 2.16 },
        { f: 'elena/vale4-07.mp3', t: 'Vale cuatro... a ver esa carita.', mood: 'picaro', d: 2.23 },
        { f: 'elena/vale4-08.mp3', t: 'Quiero vale cuatro... ¿y ahora?', mood: 'picaro', d: 2.04 }
      ],
      quiero: [
        { f: 'elena/quiero-01.mp3', t: 'Y... quiero.', mood: 'tranquilo', d: 1.27 },
        { f: 'elena/quiero-02.mp3', t: 'Quiero.', mood: 'tranquilo', d: 0.62 },
        { f: 'elena/quiero-03.mp3', t: '¡Quierooo!', mood: 'efusivo', d: 0.55 },
        { f: 'elena/quiero-04.mp3', t: '¡Pero claro que quiero!', mood: 'efusivo', d: 1.10 },
        { f: 'elena/quiero-05.mp3', t: '¡Sí, sí, quiero!', mood: 'nervioso', d: 1.61 },
        { f: 'elena/quiero-06.mp3', t: '¡Quiero! ¡Quiero!', mood: 'nervioso', d: 1.63 },
        { f: 'elena/quiero-07.mp3', t: 'Quiero, quiero... ¿te sorprende?', mood: 'picaro', d: 2.30 },
        { f: 'elena/quiero-08.mp3', t: 'Quiero... ¿qué pensabas?', mood: 'picaro', d: 1.61 }
      ],
      noquiero: [
        { f: 'elena/noquiero-01.mp3', t: 'Y no... no quiero.', mood: 'tranquilo', d: 2.30 },
        { f: 'elena/noquiero-02.mp3', t: 'No quiero.', mood: 'tranquilo', d: 0.94 },
        { f: 'elena/noquiero-03.mp3', t: '¡No quiero, che!', mood: 'efusivo', d: 1.34 },
        { f: 'elena/noquiero-04.mp3', t: '¡No quiero!', mood: 'efusivo', d: 0.98 },
        { f: 'elena/noquiero-05.mp3', t: '¡No quiero, no quiero!', mood: 'nervioso', d: 1.51 },
        { f: 'elena/noquiero-06.mp3', t: '¡No, no, no quiero!', mood: 'nervioso', d: 1.73 },
        { f: 'elena/noquiero-07.mp3', t: 'Mmm... no, no quiero.', mood: 'picaro', d: 2.18 },
        { f: 'elena/noquiero-08.mp3', t: 'No quiero... por ahora.', mood: 'picaro', d: 1.70 }
      ],
      envido: [
        { f: 'elena/envido-01.mp3', t: 'Envido, a ver.', mood: 'tranquilo', d: 1.49 },
        { f: 'elena/envido-02.mp3', t: 'Envido.', mood: 'tranquilo', d: 0.74 },
        { f: 'elena/envido-03.mp3', t: '¡Envidooo!', mood: 'efusivo', d: 0.89 },
        { f: 'elena/envido-04.mp3', t: '¡Envido!', mood: 'efusivo', d: 0.94 },
        { f: 'elena/envido-05.mp3', t: '¡Uy... bueno, envido!', mood: 'nervioso', d: 1.87 },
        { f: 'elena/envido-06.mp3', t: '¡Envido! ¡Envido, dale!', mood: 'nervioso', d: 2.42 },
        { f: 'elena/envido-07.mp3', t: 'Envido... ¿o te da miedo?', mood: 'picaro', d: 1.73 },
        { f: 'elena/envido-08.mp3', t: 'Envido... ¿tenés algo?', mood: 'picaro', d: 1.78 }
      ],
      real: [
        { f: 'elena/real-01.mp3', t: 'Real envido.', mood: 'tranquilo', d: 1.15 },
        { f: 'elena/real-02.mp3', t: 'Bueno, real envido.', mood: 'tranquilo', d: 1.75 },
        { f: 'elena/real-03.mp3', t: '¡Real envido!', mood: 'efusivo', d: 0.98 },
        { f: 'elena/real-04.mp3', t: '¡Real envido, vamos!', mood: 'efusivo', d: 1.78 },
        { f: 'elena/real-05.mp3', t: '¡Uf... real envido!', mood: 'nervioso', d: 1.42 },
        { f: 'elena/real-06.mp3', t: '¡Real envido! ¡Sí, real!', mood: 'nervioso', d: 2.57 },
        { f: 'elena/real-07.mp3', t: 'Real envido... tranquila, eh.', mood: 'picaro', d: 2.57 },
        { f: 'elena/real-08.mp3', t: 'Real envido... ¿te animás?', mood: 'picaro', d: 2.02 }
      ],
      falta: [
        { f: 'elena/falta-01.mp3', t: 'Falta envido.', mood: 'tranquilo', d: 1.06 },
        { f: 'elena/falta-02.mp3', t: 'Bueno... falta envido.', mood: 'tranquilo', d: 1.80 },
        { f: 'elena/falta-03.mp3', t: '¡Falta envido!', mood: 'efusivo', d: 0.86 },
        { f: 'elena/falta-04.mp3', t: '¡Falta envido, vamos!', mood: 'efusivo', d: 1.56 },
        { f: 'elena/falta-05.mp3', t: '¡Uf! ¡Falta envido!', mood: 'nervioso', d: 2.04 },
        { f: 'elena/falta-06.mp3', t: '¡Falta envido! ¡Todo!', mood: 'nervioso', d: 1.99 },
        { f: 'elena/falta-07.mp3', t: 'Falta envido. Y sonreí.', mood: 'picaro', d: 2.95 },
        { f: 'elena/falta-08.mp3', t: 'Falta envido... ¿qué hacés?', mood: 'picaro', d: 1.82 }
      ],
      flor: [
        { f: 'elena/flor-01.mp3', t: 'Y... tengo flor.', mood: 'tranquilo', d: 1.54 },
        { f: 'elena/flor-02.mp3', t: 'Flor.', mood: 'tranquilo', d: 0.70 },
        { f: 'elena/flor-03.mp3', t: '¡Flooor!', mood: 'efusivo', d: 0.72 },
        { f: 'elena/flor-04.mp3', t: '¡Flor!', mood: 'efusivo', d: 0.82 },
        { f: 'elena/flor-05.mp3', t: '¡Uy... flor!', mood: 'nervioso', d: 1.15 },
        { f: 'elena/flor-06.mp3', t: '¡Flor! ¡Flor!', mood: 'nervioso', d: 1.66 },
        { f: 'elena/flor-07.mp3', t: 'Tengo flor... qué casualidad.', mood: 'picaro', d: 1.90 },
        { f: 'elena/flor-08.mp3', t: 'Flor... ¿qué tal?', mood: 'picaro', d: 1.30 }
      ],
      contraflor: [
        { f: 'elena/contraflor-01.mp3', t: 'Contraflor.', mood: 'tranquilo', d: 0.96 },
        { f: 'elena/contraflor-02.mp3', t: 'Bueno, contraflor.', mood: 'tranquilo', d: 1.66 },
        { f: 'elena/contraflor-03.mp3', t: '¡Contraflor!', mood: 'efusivo', d: 0.84 },
        { f: 'elena/contraflor-04.mp3', t: '¡Contraflor, vamos!', mood: 'efusivo', d: 1.39 },
        { f: 'elena/contraflor-05.mp3', t: '¡Contraflor, dale!', mood: 'nervioso', d: 1.20 },
        { f: 'elena/contraflor-06.mp3', t: '¡Contraflor! ¡Contraflor!', mood: 'nervioso', d: 2.06 },
        { f: 'elena/contraflor-07.mp3', t: 'Contraflor, ¿eh?', mood: 'picaro', d: 1.18 },
        { f: 'elena/contraflor-08.mp3', t: 'Contraflor... ¿y ahora?', mood: 'picaro', d: 1.58 }
      ],
      resto: [
        { f: 'elena/resto-01.mp3', t: 'Contraflor al resto.', mood: 'tranquilo', d: 1.32 },
        { f: 'elena/resto-02.mp3', t: 'Bueno... contraflor al resto.', mood: 'tranquilo', d: 2.06 },
        { f: 'elena/resto-03.mp3', t: '¡Contraflor al resto!', mood: 'efusivo', d: 1.13 },
        { f: 'elena/resto-04.mp3', t: '¡Contraflor al resto, vamos!', mood: 'efusivo', d: 1.92 },
        { f: 'elena/resto-05.mp3', t: '¡Contraflor al resto! ¡Todo!', mood: 'nervioso', d: 2.26 },
        { f: 'elena/resto-06.mp3', t: 'Eh... ¡contraflor al resto!', mood: 'nervioso', d: 1.46 },
        { f: 'elena/resto-07.mp3', t: 'Contraflor al resto... ¿te animás?', mood: 'picaro', d: 2.38 },
        { f: 'elena/resto-08.mp3', t: 'Contraflor al resto. Vos sabrás.', mood: 'picaro', d: 3.07 }
      ],
      mazo: [
        { f: 'elena/mazo-01.mp3', t: 'Me voy al mazo, dale.', mood: 'tranquilo', d: 1.82 },
        { f: 'elena/mazo-02.mp3', t: 'Me voy al mazo.', mood: 'tranquilo', d: 1.25 },
        { f: 'elena/mazo-03.mp3', t: '¡Me voy al mazo!', mood: 'efusivo', d: 1.06 },
        { f: 'elena/mazo-04.mp3', t: '¡Al mazo, al mazo!', mood: 'efusivo', d: 1.54 },
        { f: 'elena/mazo-05.mp3', t: '¡No, no... me voy al mazo!', mood: 'nervioso', d: 2.66 },
        { f: 'elena/mazo-06.mp3', t: '¡Uf! ¡Me voy al mazo!', mood: 'nervioso', d: 2.06 },
        { f: 'elena/mazo-07.mp3', t: 'Me voy al mazo... esta vez.', mood: 'picaro', d: 2.06 },
        { f: 'elena/mazo-08.mp3', t: 'Al mazo. Disfrutala.', mood: 'picaro', d: 2.52 }
      ],
      primero: [
        { f: 'elena/primero-01.mp3', t: 'El envido está primero.', mood: 'tranquilo', d: 1.66 },
        { f: 'elena/primero-02.mp3', t: '¡El envido está primero!', mood: 'efusivo', d: 1.34 },
        { f: 'elena/primero-03.mp3', t: '¡Eh, eh! ¡El envido está primero!', mood: 'nervioso', d: 2.71 },
        { f: 'elena/primero-04.mp3', t: 'Despacito... el envido está primero.', mood: 'picaro', d: 2.40 }
      ],
      achico: [
        { f: 'elena/achico-01.mp3', t: 'Con flor me achico.', mood: 'tranquilo', d: 1.30 },
        { f: 'elena/achico-02.mp3', t: '¡Con flor me achico!', mood: 'efusivo', d: 1.06 },
        { f: 'elena/achico-03.mp3', t: 'Uf... con flor me achico.', mood: 'nervioso', d: 1.61 },
        { f: 'elena/achico-04.mp3', t: 'Con flor me achico... por esta vez.', mood: 'picaro', d: 2.30 }
      ],
      conflorquiero: [
        { f: 'elena/conflorquiero-01.mp3', t: 'Con flor quiero.', mood: 'tranquilo', d: 1.06 },
        { f: 'elena/conflorquiero-02.mp3', t: '¡Con flor quiero!', mood: 'efusivo', d: 0.89 },
        { f: 'elena/conflorquiero-03.mp3', t: '¡Con flor quiero, dale!', mood: 'nervioso', d: 1.39 },
        { f: 'elena/conflorquiero-04.mp3', t: 'Con flor quiero... a ver.', mood: 'picaro', d: 1.66 }
      ],
      conflornoquiero: [
        { f: 'elena/conflornoquiero-01.mp3', t: 'Con flor no quiero.', mood: 'tranquilo', d: 1.22 },
        { f: 'elena/conflornoquiero-02.mp3', t: '¡Con flor no quiero!', mood: 'efusivo', d: 1.15 },
        { f: 'elena/conflornoquiero-03.mp3', t: 'Eh... con flor no quiero.', mood: 'nervioso', d: 1.46 },
        { f: 'elena/conflornoquiero-04.mp3', t: 'Con flor no quiero, gracias.', mood: 'picaro', d: 2.04 }
      ],
      buenas: [
        { f: 'elena/buenas-01.mp3', t: 'Y... son buenas.', mood: 'tranquilo', d: 1.66 },
        { f: 'elena/buenas-02.mp3', t: '¡Son buenas!', mood: 'efusivo', d: 0.86 },
        { f: 'elena/buenas-03.mp3', t: '¡Uf! Son buenas.', mood: 'nervioso', d: 2.04 },
        { f: 'elena/buenas-04.mp3', t: 'Son buenas... qué suerte, eh.', mood: 'picaro', d: 2.50 }
      ],
      q_mentira: [
        { f: 'elena/q_mentira-01.mp3', t: 'Ja, ja... era todo verso.', mood: 'efusivo', d: 2.26 },
        { f: 'elena/q_mentira-02.mp3', t: 'No tenía ni un ancho, eh.', mood: 'picaro', d: 2.11 },
        { f: 'elena/q_mentira-03.mp3', t: 'Puro chamuyo, ¿eh?', mood: 'picaro', d: 1.42 },
        { f: 'elena/q_mentira-04.mp3', t: 'Jeje... mentira, no tenía nada.', mood: 'tranquilo', d: 3.07 }
      ],
      q_ganar: [
        { f: 'elena/q_ganar-01.mp3', t: 'Buen partido... pero gané yo.', mood: 'picaro', d: 2.11 },
        { f: 'elena/q_ganar-02.mp3', t: '¡Y ganó el que tenía que ganar!', mood: 'picaro', d: 1.73 },
        { f: 'elena/q_ganar-03.mp3', t: '¡Y se terminó! ¡Gané!', mood: 'efusivo', d: 2.02 },
        { f: 'elena/q_ganar-04.mp3', t: 'Bien jugado. La próxima capaz tenés más suerte.', mood: 'picaro', d: 4.01 }
      ],
      q_perder: [
        { f: 'elena/q_perder-01.mp3', t: '¡No puede ser! Me ganaste.', mood: 'nervioso', d: 2.26 },
        { f: 'elena/q_perder-02.mp3', t: 'Bien jugado, che. Te lo ganaste.', mood: 'tranquilo', d: 3.55 },
        { f: 'elena/q_perder-03.mp3', t: 'Y bueno... hoy no se me dio.', mood: 'tranquilo', d: 2.04 },
        { f: 'elena/q_perder-04.mp3', t: 'Bueno... ganaste vos. Bien jugado.', mood: 'tranquilo', d: 3.98 }
      ],
      q_suerte: [
        { f: 'elena/q_suerte-01.mp3', t: '¡No te puedo creer, qué suerte!', mood: 'nervioso', d: 1.75 },
        { f: 'elena/q_suerte-02.mp3', t: 'Mirá la suerte que tiene...', mood: 'picaro', d: 1.54 },
        { f: 'elena/q_suerte-03.mp3', t: '¡Siempre con la suerte, vos!', mood: 'efusivo', d: 1.75 },
        { f: 'elena/q_suerte-04.mp3', t: '¡Qué suerte la tuya!', mood: 'efusivo', d: 1.32 }
      ],
      q_buena: [
        { f: 'elena/q_buena-01.mp3', t: 'Uh... qué jugada.', mood: 'tranquilo', d: 1.54 },
        { f: 'elena/q_buena-02.mp3', t: 'Bien ahí, esa estuvo buena.', mood: 'tranquilo', d: 2.28 },
        { f: 'elena/q_buena-03.mp3', t: '¡Me la hiciste bien, eh!', mood: 'picaro', d: 1.75 },
        { f: 'elena/q_buena-04.mp3', t: '¡Esa estuvo buena!', mood: 'efusivo', d: 1.13 }
      ],
      q_apuro: [
        { f: 'elena/q_apuro-01.mp3', t: 'Uf... esto se pone picante.', mood: 'nervioso', d: 1.80 },
        { f: 'elena/q_apuro-02.mp3', t: 'Vamos, que falta poquito...', mood: 'nervioso', d: 1.61 },
        { f: 'elena/q_apuro-03.mp3', t: 'Tranquila... tranquila... ¡dale!', mood: 'nervioso', d: 1.99 },
        { f: 'elena/q_apuro-04.mp3', t: 'Vamos, vamos, que se termina...', mood: 'nervioso', d: 1.94 }
      ],
      q_pensar: [
        { f: 'elena/q_pensar-01.mp3', t: 'Eh... a ver...', mood: 'tranquilo', d: 1.25 },
        { f: 'elena/q_pensar-02.mp3', t: 'Dejame pensar...', mood: 'tranquilo', d: 1.20 },
        { f: 'elena/q_pensar-03.mp3', t: 'Mmm... ¿qué hago?', mood: 'picaro', d: 1.54 },
        { f: 'elena/q_pensar-04.mp3', t: 'A ver... ¿qué tenemos acá?', mood: 'picaro', d: 1.70 }
      ],
      tengo_0: [
        { f: 'elena/tengo_0-01.mp3', t: 'Tengo cero.', mood: 'tranquilo', d: 0.91 },
        { f: 'elena/tengo_0-02.mp3', t: '¡Tengo cero!', mood: 'nervioso', d: 0.72 }
      ],
      mejores_0: [
        { f: 'elena/mejores_0-01.mp3', t: 'Cero son mejores.', mood: 'tranquilo', d: 1.42 },
        { f: 'elena/mejores_0-02.mp3', t: '¡Cero son mejores!', mood: 'nervioso', d: 1.18 }
      ],
      tengo_1: [
        { f: 'elena/tengo_1-01.mp3', t: 'Tengo uno.', mood: 'tranquilo', d: 0.89 },
        { f: 'elena/tengo_1-02.mp3', t: '¡Tengo uno!', mood: 'nervioso', d: 0.72 }
      ],
      mejores_1: [
        { f: 'elena/mejores_1-01.mp3', t: 'Uno son mejores.', mood: 'tranquilo', d: 1.39 },
        { f: 'elena/mejores_1-02.mp3', t: '¡Uno son mejores!', mood: 'nervioso', d: 1.18 }
      ],
      tengo_2: [
        { f: 'elena/tengo_2-01.mp3', t: 'Tengo dos.', mood: 'tranquilo', d: 0.91 },
        { f: 'elena/tengo_2-02.mp3', t: '¡Tengo dos!', mood: 'nervioso', d: 0.74 }
      ],
      mejores_2: [
        { f: 'elena/mejores_2-01.mp3', t: 'Dos son mejores.', mood: 'tranquilo', d: 1.39 },
        { f: 'elena/mejores_2-02.mp3', t: '¡Dos son mejores!', mood: 'nervioso', d: 1.13 }
      ],
      tengo_3: [
        { f: 'elena/tengo_3-01.mp3', t: 'Tengo tres.', mood: 'tranquilo', d: 0.91 },
        { f: 'elena/tengo_3-02.mp3', t: '¡Tengo tres!', mood: 'nervioso', d: 0.77 }
      ],
      mejores_3: [
        { f: 'elena/mejores_3-01.mp3', t: 'Tres son mejores.', mood: 'tranquilo', d: 1.37 },
        { f: 'elena/mejores_3-02.mp3', t: '¡Tres son mejores!', mood: 'nervioso', d: 1.13 }
      ],
      tengo_4: [
        { f: 'elena/tengo_4-01.mp3', t: 'Tengo cuatro.', mood: 'tranquilo', d: 0.98 },
        { f: 'elena/tengo_4-02.mp3', t: '¡Tengo cuatro!', mood: 'nervioso', d: 0.79 }
      ],
      mejores_4: [
        { f: 'elena/mejores_4-01.mp3', t: 'Cuatro son mejores.', mood: 'tranquilo', d: 1.46 },
        { f: 'elena/mejores_4-02.mp3', t: '¡Cuatro son mejores!', mood: 'nervioso', d: 1.18 }
      ],
      tengo_5: [
        { f: 'elena/tengo_5-01.mp3', t: 'Tengo cinco.', mood: 'tranquilo', d: 1.01 },
        { f: 'elena/tengo_5-02.mp3', t: '¡Tengo cinco!', mood: 'nervioso', d: 0.84 }
      ],
      mejores_5: [
        { f: 'elena/mejores_5-01.mp3', t: 'Cinco son mejores.', mood: 'tranquilo', d: 1.54 },
        { f: 'elena/mejores_5-02.mp3', t: '¡Cinco son mejores!', mood: 'nervioso', d: 1.22 }
      ],
      tengo_6: [
        { f: 'elena/tengo_6-01.mp3', t: 'Tengo seis.', mood: 'tranquilo', d: 1.10 },
        { f: 'elena/tengo_6-02.mp3', t: '¡Tengo seis!', mood: 'nervioso', d: 0.86 }
      ],
      mejores_6: [
        { f: 'elena/mejores_6-01.mp3', t: 'Seis son mejores.', mood: 'tranquilo', d: 1.42 },
        { f: 'elena/mejores_6-02.mp3', t: '¡Seis son mejores!', mood: 'nervioso', d: 1.15 }
      ],
      tengo_7: [
        { f: 'elena/tengo_7-01.mp3', t: 'Tengo siete.', mood: 'tranquilo', d: 0.94 },
        { f: 'elena/tengo_7-02.mp3', t: '¡Tengo siete!', mood: 'nervioso', d: 0.77 }
      ],
      mejores_7: [
        { f: 'elena/mejores_7-01.mp3', t: 'Siete son mejores.', mood: 'tranquilo', d: 1.51 },
        { f: 'elena/mejores_7-02.mp3', t: '¡Siete son mejores!', mood: 'nervioso', d: 1.22 }
      ],
      tengo_20: [
        { f: 'elena/tengo_20-01.mp3', t: 'Tengo veinte.', mood: 'tranquilo', d: 1.08 },
        { f: 'elena/tengo_20-02.mp3', t: '¡Tengo veinte!', mood: 'nervioso', d: 0.82 }
      ],
      mejores_20: [
        { f: 'elena/mejores_20-01.mp3', t: 'Veinte son mejores.', mood: 'tranquilo', d: 1.39 },
        { f: 'elena/mejores_20-02.mp3', t: '¡Veinte son mejores!', mood: 'nervioso', d: 1.18 }
      ],
      tengo_21: [
        { f: 'elena/tengo_21-01.mp3', t: 'Tengo veintiuno.', mood: 'tranquilo', d: 1.22 },
        { f: 'elena/tengo_21-02.mp3', t: '¡Tengo veintiuno!', mood: 'nervioso', d: 0.96 }
      ],
      mejores_21: [
        { f: 'elena/mejores_21-01.mp3', t: 'Veintiuno son mejores.', mood: 'tranquilo', d: 1.82 },
        { f: 'elena/mejores_21-02.mp3', t: '¡Veintiuno son mejores!', mood: 'nervioso', d: 1.46 }
      ],
      tengo_22: [
        { f: 'elena/tengo_22-01.mp3', t: 'Tengo veintidós.', mood: 'tranquilo', d: 1.30 },
        { f: 'elena/tengo_22-02.mp3', t: '¡Tengo veintidós!', mood: 'nervioso', d: 1.03 }
      ],
      mejores_22: [
        { f: 'elena/mejores_22-01.mp3', t: 'Veintidós son mejores.', mood: 'tranquilo', d: 1.78 },
        { f: 'elena/mejores_22-02.mp3', t: '¡Veintidós son mejores!', mood: 'nervioso', d: 1.32 }
      ],
      tengo_23: [
        { f: 'elena/tengo_23-01.mp3', t: 'Tengo veintitrés.', mood: 'tranquilo', d: 1.32 },
        { f: 'elena/tengo_23-02.mp3', t: '¡Tengo veintitrés!', mood: 'nervioso', d: 1.06 }
      ],
      mejores_23: [
        { f: 'elena/mejores_23-01.mp3', t: 'Veintitrés son mejores.', mood: 'tranquilo', d: 1.68 },
        { f: 'elena/mejores_23-02.mp3', t: '¡Veintitrés son mejores!', mood: 'nervioso', d: 1.39 }
      ],
      tengo_24: [
        { f: 'elena/tengo_24-01.mp3', t: 'Tengo veinticuatro.', mood: 'tranquilo', d: 1.34 },
        { f: 'elena/tengo_24-02.mp3', t: '¡Tengo veinticuatro!', mood: 'nervioso', d: 1.08 }
      ],
      mejores_24: [
        { f: 'elena/mejores_24-01.mp3', t: 'Veinticuatro son mejores.', mood: 'tranquilo', d: 1.87 },
        { f: 'elena/mejores_24-02.mp3', t: '¡Veinticuatro son mejores!', mood: 'nervioso', d: 1.56 }
      ],
      tengo_25: [
        { f: 'elena/tengo_25-01.mp3', t: 'Tengo veinticinco.', mood: 'tranquilo', d: 1.39 },
        { f: 'elena/tengo_25-02.mp3', t: '¡Tengo veinticinco!', mood: 'nervioso', d: 1.06 }
      ],
      mejores_25: [
        { f: 'elena/mejores_25-01.mp3', t: 'Veinticinco son mejores.', mood: 'tranquilo', d: 1.87 },
        { f: 'elena/mejores_25-02.mp3', t: '¡Veinticinco son mejores!', mood: 'nervioso', d: 1.49 }
      ],
      tengo_26: [
        { f: 'elena/tengo_26-01.mp3', t: 'Tengo veintiséis.', mood: 'tranquilo', d: 1.37 },
        { f: 'elena/tengo_26-02.mp3', t: '¡Tengo veintiséis!', mood: 'nervioso', d: 1.10 }
      ],
      mejores_26: [
        { f: 'elena/mejores_26-01.mp3', t: 'Veintiséis son mejores.', mood: 'tranquilo', d: 1.78 },
        { f: 'elena/mejores_26-02.mp3', t: '¡Veintiséis son mejores!', mood: 'nervioso', d: 1.46 }
      ],
      tengo_27: [
        { f: 'elena/tengo_27-01.mp3', t: 'Tengo veintisiete.', mood: 'tranquilo', d: 1.37 },
        { f: 'elena/tengo_27-02.mp3', t: '¡Tengo veintisiete!', mood: 'nervioso', d: 1.03 }
      ],
      mejores_27: [
        { f: 'elena/mejores_27-01.mp3', t: 'Veintisiete son mejores.', mood: 'tranquilo', d: 1.90 },
        { f: 'elena/mejores_27-02.mp3', t: '¡Veintisiete son mejores!', mood: 'nervioso', d: 1.54 }
      ],
      tengo_28: [
        { f: 'elena/tengo_28-01.mp3', t: 'Tengo veintiocho.', mood: 'tranquilo', d: 1.32 },
        { f: 'elena/tengo_28-02.mp3', t: '¡Tengo veintiocho!', mood: 'nervioso', d: 1.01 }
      ],
      mejores_28: [
        { f: 'elena/mejores_28-01.mp3', t: 'Veintiocho son mejores.', mood: 'tranquilo', d: 1.82 },
        { f: 'elena/mejores_28-02.mp3', t: '¡Veintiocho son mejores!', mood: 'nervioso', d: 1.49 }
      ],
      tengo_29: [
        { f: 'elena/tengo_29-01.mp3', t: 'Tengo veintinueve.', mood: 'tranquilo', d: 1.37 },
        { f: 'elena/tengo_29-02.mp3', t: '¡Tengo veintinueve!', mood: 'nervioso', d: 1.01 }
      ],
      mejores_29: [
        { f: 'elena/mejores_29-01.mp3', t: 'Veintinueve son mejores.', mood: 'tranquilo', d: 1.82 },
        { f: 'elena/mejores_29-02.mp3', t: '¡Veintinueve son mejores!', mood: 'nervioso', d: 1.46 }
      ],
      tengo_30: [
        { f: 'elena/tengo_30-01.mp3', t: 'Tengo treinta.', mood: 'tranquilo', d: 1.03 },
        { f: 'elena/tengo_30-02.mp3', t: '¡Tengo treinta!', mood: 'nervioso', d: 0.86 }
      ],
      mejores_30: [
        { f: 'elena/mejores_30-01.mp3', t: 'Treinta son mejores.', mood: 'tranquilo', d: 1.49 },
        { f: 'elena/mejores_30-02.mp3', t: '¡Treinta son mejores!', mood: 'nervioso', d: 1.22 }
      ],
      tengo_31: [
        { f: 'elena/tengo_31-01.mp3', t: 'Tengo treinta y uno.', mood: 'tranquilo', d: 1.30 },
        { f: 'elena/tengo_31-02.mp3', t: '¡Tengo treinta y uno!', mood: 'nervioso', d: 1.06 }
      ],
      mejores_31: [
        { f: 'elena/mejores_31-01.mp3', t: 'Treinta y uno son mejores.', mood: 'tranquilo', d: 1.82 },
        { f: 'elena/mejores_31-02.mp3', t: '¡Treinta y uno son mejores!', mood: 'nervioso', d: 1.54 }
      ],
      tengo_32: [
        { f: 'elena/tengo_32-01.mp3', t: 'Tengo treinta y dos.', mood: 'tranquilo', d: 1.37 },
        { f: 'elena/tengo_32-02.mp3', t: '¡Tengo treinta y dos!', mood: 'nervioso', d: 1.08 }
      ],
      mejores_32: [
        { f: 'elena/mejores_32-01.mp3', t: 'Treinta y dos son mejores.', mood: 'tranquilo', d: 1.82 },
        { f: 'elena/mejores_32-02.mp3', t: '¡Treinta y dos son mejores!', mood: 'nervioso', d: 1.49 }
      ],
      tengo_33: [
        { f: 'elena/tengo_33-01.mp3', t: 'Tengo treinta y tres.', mood: 'tranquilo', d: 1.37 },
        { f: 'elena/tengo_33-02.mp3', t: '¡Tengo treinta y tres!', mood: 'nervioso', d: 1.18 }
      ],
      mejores_33: [
        { f: 'elena/mejores_33-01.mp3', t: 'Treinta y tres son mejores.', mood: 'tranquilo', d: 1.87 },
        { f: 'elena/mejores_33-02.mp3', t: '¡Treinta y tres son mejores!', mood: 'nervioso', d: 1.46 }
      ],
      tengoflor_20: [
        { f: 'elena/tengoflor_20-01.mp3', t: 'Tengo veinte de flor.', mood: 'tranquilo', d: 1.44 }
      ],
      mejoresflor_20: [
        { f: 'elena/mejoresflor_20-01.mp3', t: 'Veinte de flor, son mejores.', mood: 'tranquilo', d: 2.23 }
      ],
      tengoflor_21: [
        { f: 'elena/tengoflor_21-01.mp3', t: 'Tengo veintiuno de flor.', mood: 'tranquilo', d: 1.75 }
      ],
      mejoresflor_21: [
        { f: 'elena/mejoresflor_21-01.mp3', t: 'Veintiuno de flor, son mejores.', mood: 'tranquilo', d: 2.62 }
      ],
      tengoflor_22: [
        { f: 'elena/tengoflor_22-01.mp3', t: 'Tengo veintidós de flor.', mood: 'tranquilo', d: 1.54 }
      ],
      mejoresflor_22: [
        { f: 'elena/mejoresflor_22-01.mp3', t: 'Veintidós de flor, son mejores.', mood: 'tranquilo', d: 2.38 }
      ],
      tengoflor_23: [
        { f: 'elena/tengoflor_23-01.mp3', t: 'Tengo veintitrés de flor.', mood: 'tranquilo', d: 1.58 }
      ],
      mejoresflor_23: [
        { f: 'elena/mejoresflor_23-01.mp3', t: 'Veintitrés de flor, son mejores.', mood: 'tranquilo', d: 2.62 }
      ],
      tengoflor_24: [
        { f: 'elena/tengoflor_24-01.mp3', t: 'Tengo veinticuatro de flor.', mood: 'tranquilo', d: 1.68 }
      ],
      mejoresflor_24: [
        { f: 'elena/mejoresflor_24-01.mp3', t: 'Veinticuatro de flor, son mejores.', mood: 'tranquilo', d: 2.69 }
      ],
      tengoflor_25: [
        { f: 'elena/tengoflor_25-01.mp3', t: 'Tengo veinticinco de flor.', mood: 'tranquilo', d: 1.80 }
      ],
      mejoresflor_25: [
        { f: 'elena/mejoresflor_25-01.mp3', t: 'Veinticinco de flor, son mejores.', mood: 'tranquilo', d: 2.59 }
      ],
      tengoflor_26: [
        { f: 'elena/tengoflor_26-01.mp3', t: 'Tengo veintiséis de flor.', mood: 'tranquilo', d: 1.58 }
      ],
      mejoresflor_26: [
        { f: 'elena/mejoresflor_26-01.mp3', t: 'Veintiséis de flor, son mejores.', mood: 'tranquilo', d: 2.54 }
      ],
      tengoflor_27: [
        { f: 'elena/tengoflor_27-01.mp3', t: 'Tengo veintisiete de flor.', mood: 'tranquilo', d: 1.68 }
      ],
      mejoresflor_27: [
        { f: 'elena/mejoresflor_27-01.mp3', t: 'Veintisiete de flor, son mejores.', mood: 'tranquilo', d: 2.71 }
      ],
      tengoflor_28: [
        { f: 'elena/tengoflor_28-01.mp3', t: 'Tengo veintiocho de flor.', mood: 'tranquilo', d: 1.61 }
      ],
      mejoresflor_28: [
        { f: 'elena/mejoresflor_28-01.mp3', t: 'Veintiocho de flor, son mejores.', mood: 'tranquilo', d: 2.76 }
      ],
      tengoflor_29: [
        { f: 'elena/tengoflor_29-01.mp3', t: 'Tengo veintinueve de flor.', mood: 'tranquilo', d: 1.70 }
      ],
      mejoresflor_29: [
        { f: 'elena/mejoresflor_29-01.mp3', t: 'Veintinueve de flor, son mejores.', mood: 'tranquilo', d: 2.64 }
      ],
      tengoflor_30: [
        { f: 'elena/tengoflor_30-01.mp3', t: 'Tengo treinta de flor.', mood: 'tranquilo', d: 1.49 }
      ],
      mejoresflor_30: [
        { f: 'elena/mejoresflor_30-01.mp3', t: 'Treinta de flor, son mejores.', mood: 'tranquilo', d: 2.18 }
      ],
      tengoflor_31: [
        { f: 'elena/tengoflor_31-01.mp3', t: 'Tengo treinta y uno de flor.', mood: 'tranquilo', d: 1.70 }
      ],
      mejoresflor_31: [
        { f: 'elena/mejoresflor_31-01.mp3', t: 'Treinta y uno de flor, son mejores.', mood: 'tranquilo', d: 2.66 }
      ],
      tengoflor_32: [
        { f: 'elena/tengoflor_32-01.mp3', t: 'Tengo treinta y dos de flor.', mood: 'tranquilo', d: 1.63 }
      ],
      mejoresflor_32: [
        { f: 'elena/mejoresflor_32-01.mp3', t: 'Treinta y dos de flor, son mejores.', mood: 'tranquilo', d: 2.62 }
      ],
      tengoflor_33: [
        { f: 'elena/tengoflor_33-01.mp3', t: 'Tengo treinta y tres de flor.', mood: 'tranquilo', d: 1.70 }
      ],
      mejoresflor_33: [
        { f: 'elena/mejoresflor_33-01.mp3', t: 'Treinta y tres de flor, son mejores.', mood: 'tranquilo', d: 2.54 }
      ],
      tengoflor_34: [
        { f: 'elena/tengoflor_34-01.mp3', t: 'Tengo treinta y cuatro de flor.', mood: 'tranquilo', d: 1.73 }
      ],
      mejoresflor_34: [
        { f: 'elena/mejoresflor_34-01.mp3', t: 'Treinta y cuatro de flor, son mejores.', mood: 'tranquilo', d: 2.76 }
      ],
      tengoflor_35: [
        { f: 'elena/tengoflor_35-01.mp3', t: 'Tengo treinta y cinco de flor.', mood: 'tranquilo', d: 1.78 }
      ],
      mejoresflor_35: [
        { f: 'elena/mejoresflor_35-01.mp3', t: 'Treinta y cinco de flor, son mejores.', mood: 'tranquilo', d: 2.62 }
      ],
      tengoflor_36: [
        { f: 'elena/tengoflor_36-01.mp3', t: 'Tengo treinta y seis de flor.', mood: 'tranquilo', d: 1.75 }
      ],
      mejoresflor_36: [
        { f: 'elena/mejoresflor_36-01.mp3', t: 'Treinta y seis de flor, son mejores.', mood: 'tranquilo', d: 2.74 }
      ],
      tengoflor_37: [
        { f: 'elena/tengoflor_37-01.mp3', t: 'Tengo treinta y siete de flor.', mood: 'tranquilo', d: 1.70 }
      ],
      mejoresflor_37: [
        { f: 'elena/mejoresflor_37-01.mp3', t: 'Treinta y siete de flor, son mejores.', mood: 'tranquilo', d: 2.54 }
      ],
      tengoflor_38: [
        { f: 'elena/tengoflor_38-01.mp3', t: 'Tengo treinta y ocho de flor.', mood: 'tranquilo', d: 1.75 }
      ],
      mejoresflor_38: [
        { f: 'elena/mejoresflor_38-01.mp3', t: 'Treinta y ocho de flor, son mejores.', mood: 'tranquilo', d: 2.81 }
      ]
    },
    valentina: {
      truco: [
        { f: 'valentina/truco-01.mp3', t: 'Truco.', mood: 'tranquilo', d: 0.72 },
        { f: 'valentina/truco-02.mp3', t: 'Bueno... truco.', mood: 'tranquilo', d: 1.46 },
        { f: 'valentina/truco-03.mp3', t: '¡Truco, vamos todavía!', mood: 'efusivo', d: 1.49 },
        { f: 'valentina/truco-04.mp3', t: '¡Y truco!', mood: 'efusivo', d: 0.84 },
        { f: 'valentina/truco-05.mp3', t: '¡Truco! ¡Truco, dale!', mood: 'nervioso', d: 2.09 },
        { f: 'valentina/truco-06.mp3', t: 'Eh... ¡truco!', mood: 'nervioso', d: 0.94 },
        { f: 'valentina/truco-07.mp3', t: 'Truco... ¿y ahora qué hacés?', mood: 'picaro', d: 1.82 },
        { f: 'valentina/truco-08.mp3', t: 'Truquito, ¿eh?', mood: 'picaro', d: 1.08 }
      ],
      retruco: [
        { f: 'valentina/retruco-01.mp3', t: 'Retruco.', mood: 'tranquilo', d: 0.89 },
        { f: 'valentina/retruco-02.mp3', t: 'Bueno... quiero retruco.', mood: 'tranquilo', d: 1.90 },
        { f: 'valentina/retruco-03.mp3', t: '¡Quiero retruco!', mood: 'efusivo', d: 0.86 },
        { f: 'valentina/retruco-04.mp3', t: '¡Retruco, vamos!', mood: 'efusivo', d: 1.49 },
        { f: 'valentina/retruco-05.mp3', t: 'Eh... ¡quiero retruco!', mood: 'nervioso', d: 1.27 },
        { f: 'valentina/retruco-06.mp3', t: '¡Retruco, dale, dale!', mood: 'nervioso', d: 1.70 },
        { f: 'valentina/retruco-07.mp3', t: 'Retruco. ¿Seguimos?', mood: 'picaro', d: 2.50 },
        { f: 'valentina/retruco-08.mp3', t: 'Quiero retruco, a ver si te animás.', mood: 'picaro', d: 2.45 }
      ],
      vale4: [
        { f: 'valentina/vale4-01.mp3', t: 'Bueno... quiero vale cuatro.', mood: 'tranquilo', d: 2.06 },
        { f: 'valentina/vale4-02.mp3', t: 'Dale, vale cuatro.', mood: 'tranquilo', d: 1.70 },
        { f: 'valentina/vale4-03.mp3', t: '¡Vale cuatro, vamos!', mood: 'efusivo', d: 1.51 },
        { f: 'valentina/vale4-04.mp3', t: '¡Quiero vale cuatro, che!', mood: 'efusivo', d: 1.54 },
        { f: 'valentina/vale4-05.mp3', t: 'Eh... ¡vale cuatro!', mood: 'nervioso', d: 1.20 },
        { f: 'valentina/vale4-06.mp3', t: '¡Vale cuatro, y que sea lo que sea!', mood: 'nervioso', d: 1.92 },
        { f: 'valentina/vale4-07.mp3', t: 'Vale cuatro. Vos sabrás.', mood: 'picaro', d: 2.74 },
        { f: 'valentina/vale4-08.mp3', t: 'Mirá... vale cuatro, ¿eh?', mood: 'picaro', d: 2.14 }
      ],
      quiero: [
        { f: 'valentina/quiero-01.mp3', t: 'Bueno, quiero.', mood: 'tranquilo', d: 1.44 },
        { f: 'valentina/quiero-02.mp3', t: 'Sí, quiero.', mood: 'tranquilo', d: 1.30 },
        { f: 'valentina/quiero-03.mp3', t: '¡Quiero!', mood: 'efusivo', d: 0.50 },
        { f: 'valentina/quiero-04.mp3', t: '¡Quiero, vamos!', mood: 'efusivo', d: 1.10 },
        { f: 'valentina/quiero-05.mp3', t: 'Eh... ¡sí, quiero!', mood: 'nervioso', d: 1.39 },
        { f: 'valentina/quiero-06.mp3', t: '¡Quiero, y listo!', mood: 'nervioso', d: 1.13 },
        { f: 'valentina/quiero-07.mp3', t: 'Y... quiero, ¿eh?', mood: 'picaro', d: 1.63 },
        { f: 'valentina/quiero-08.mp3', t: 'Quiero. A ver qué traés.', mood: 'picaro', d: 2.30 }
      ],
      noquiero: [
        { f: 'valentina/noquiero-01.mp3', t: 'No, no quiero.', mood: 'tranquilo', d: 1.39 },
        { f: 'valentina/noquiero-02.mp3', t: 'Mejor no quiero.', mood: 'tranquilo', d: 1.18 },
        { f: 'valentina/noquiero-03.mp3', t: '¡Ni loca, no quiero!', mood: 'efusivo', d: 1.46 },
        { f: 'valentina/noquiero-04.mp3', t: '¡No, no quiero!', mood: 'efusivo', d: 1.37 },
        { f: 'valentina/noquiero-05.mp3', t: 'Eh... no, ¡no quiero!', mood: 'nervioso', d: 1.56 },
        { f: 'valentina/noquiero-06.mp3', t: '¡No quiero, y listo!', mood: 'nervioso', d: 1.30 },
        { f: 'valentina/noquiero-07.mp3', t: 'No quiero. Llevate esa.', mood: 'picaro', d: 2.71 },
        { f: 'valentina/noquiero-08.mp3', t: 'No, no quiero. Pero ojo, eh.', mood: 'picaro', d: 3.38 }
      ],
      envido: [
        { f: 'valentina/envido-01.mp3', t: 'Envido, dale.', mood: 'tranquilo', d: 1.49 },
        { f: 'valentina/envido-02.mp3', t: 'Bueno... envido.', mood: 'tranquilo', d: 1.56 },
        { f: 'valentina/envido-03.mp3', t: '¡Envido, vamos!', mood: 'efusivo', d: 1.27 },
        { f: 'valentina/envido-04.mp3', t: '¡Envido, che!', mood: 'efusivo', d: 1.25 },
        { f: 'valentina/envido-05.mp3', t: 'Eh... ¡envido!', mood: 'nervioso', d: 0.98 },
        { f: 'valentina/envido-06.mp3', t: '¡Envido, y listo!', mood: 'nervioso', d: 1.22 },
        { f: 'valentina/envido-07.mp3', t: 'Envidito, ¿eh?', mood: 'picaro', d: 1.20 },
        { f: 'valentina/envido-08.mp3', t: 'Mirá... envido.', mood: 'picaro', d: 1.42 }
      ],
      real: [
        { f: 'valentina/real-01.mp3', t: 'Real envido, dale.', mood: 'tranquilo', d: 1.66 },
        { f: 'valentina/real-02.mp3', t: 'Y... real envido.', mood: 'tranquilo', d: 1.58 },
        { f: 'valentina/real-03.mp3', t: '¡Real envido, che!', mood: 'efusivo', d: 1.51 },
        { f: 'valentina/real-04.mp3', t: '¡Ahí va, real envido!', mood: 'efusivo', d: 1.75 },
        { f: 'valentina/real-05.mp3', t: 'Eh... ¡real envido!', mood: 'nervioso', d: 1.18 },
        { f: 'valentina/real-06.mp3', t: '¡Real envido, dale, dale!', mood: 'nervioso', d: 1.97 },
        { f: 'valentina/real-07.mp3', t: 'Real envido. ¿Y ahora?', mood: 'picaro', d: 2.40 },
        { f: 'valentina/real-08.mp3', t: 'Mirá vos... real envido.', mood: 'picaro', d: 1.90 }
      ],
      falta: [
        { f: 'valentina/falta-01.mp3', t: 'Falta envido, dale.', mood: 'tranquilo', d: 1.68 },
        { f: 'valentina/falta-02.mp3', t: 'Y... falta envido.', mood: 'tranquilo', d: 1.44 },
        { f: 'valentina/falta-03.mp3', t: '¡Falta envido, che!', mood: 'efusivo', d: 1.39 },
        { f: 'valentina/falta-04.mp3', t: '¡Va todo! ¡Falta envido!', mood: 'efusivo', d: 2.30 },
        { f: 'valentina/falta-05.mp3', t: 'Eh... ¡falta envido!', mood: 'nervioso', d: 1.18 },
        { f: 'valentina/falta-06.mp3', t: '¡Falta envido, y listo!', mood: 'nervioso', d: 1.44 },
        { f: 'valentina/falta-07.mp3', t: 'Falta envido. Vos decidís.', mood: 'picaro', d: 2.78 },
        { f: 'valentina/falta-08.mp3', t: 'Falta envido... ¿te la jugás?', mood: 'picaro', d: 1.94 }
      ],
      flor: [
        { f: 'valentina/flor-01.mp3', t: 'Tengo flor.', mood: 'tranquilo', d: 0.89 },
        { f: 'valentina/flor-02.mp3', t: 'Bueno... flor.', mood: 'tranquilo', d: 1.49 },
        { f: 'valentina/flor-03.mp3', t: '¡Flor, che!', mood: 'efusivo', d: 1.03 },
        { f: 'valentina/flor-04.mp3', t: '¡Tengo flor!', mood: 'efusivo', d: 0.84 },
        { f: 'valentina/flor-05.mp3', t: 'Eh... ¡flor!', mood: 'nervioso', d: 0.89 },
        { f: 'valentina/flor-06.mp3', t: '¡Flor, flor, tengo flor!', mood: 'nervioso', d: 1.68 },
        { f: 'valentina/flor-07.mp3', t: 'Mirá vos... flor.', mood: 'picaro', d: 1.42 },
        { f: 'valentina/flor-08.mp3', t: 'Florcita, ¿eh?', mood: 'picaro', d: 1.20 }
      ],
      contraflor: [
        { f: 'valentina/contraflor-01.mp3', t: 'Te canto contraflor.', mood: 'tranquilo', d: 1.34 },
        { f: 'valentina/contraflor-02.mp3', t: 'Y... contraflor.', mood: 'tranquilo', d: 1.39 },
        { f: 'valentina/contraflor-03.mp3', t: '¡Contraflor, che!', mood: 'efusivo', d: 1.08 },
        { f: 'valentina/contraflor-04.mp3', t: '¡Ahí va, contraflor!', mood: 'efusivo', d: 1.61 },
        { f: 'valentina/contraflor-05.mp3', t: 'Eh... ¡contraflor!', mood: 'nervioso', d: 1.10 },
        { f: 'valentina/contraflor-06.mp3', t: '¡Contraflor, y listo!', mood: 'nervioso', d: 1.18 },
        { f: 'valentina/contraflor-07.mp3', t: 'Contraflor. ¿Te la esperabas?', mood: 'picaro', d: 2.54 },
        { f: 'valentina/contraflor-08.mp3', t: 'Mirá vos... contraflor.', mood: 'picaro', d: 1.66 }
      ],
      resto: [
        { f: 'valentina/resto-01.mp3', t: 'Contraflor al resto, dale.', mood: 'tranquilo', d: 1.99 },
        { f: 'valentina/resto-02.mp3', t: 'Y... contraflor al resto.', mood: 'tranquilo', d: 1.90 },
        { f: 'valentina/resto-03.mp3', t: '¡Contraflor al resto, che!', mood: 'efusivo', d: 1.54 },
        { f: 'valentina/resto-04.mp3', t: '¡Va todo! ¡Contraflor al resto!', mood: 'efusivo', d: 2.42 },
        { f: 'valentina/resto-05.mp3', t: '¡Contraflor al resto, y listo!', mood: 'nervioso', d: 1.61 },
        { f: 'valentina/resto-06.mp3', t: '¡Uf! ¡Contraflor al resto!', mood: 'nervioso', d: 2.09 },
        { f: 'valentina/resto-07.mp3', t: 'Mirá vos... contraflor al resto.', mood: 'picaro', d: 2.23 },
        { f: 'valentina/resto-08.mp3', t: 'Contraflor al resto... ¿y ahora qué hacés?', mood: 'picaro', d: 2.30 }
      ],
      mazo: [
        { f: 'valentina/mazo-01.mp3', t: 'Bueno... me voy al mazo.', mood: 'tranquilo', d: 1.87 },
        { f: 'valentina/mazo-02.mp3', t: 'Al mazo.', mood: 'tranquilo', d: 0.82 },
        { f: 'valentina/mazo-03.mp3', t: '¡Uf, me voy al mazo!', mood: 'efusivo', d: 1.58 },
        { f: 'valentina/mazo-04.mp3', t: '¡Listo, me voy al mazo!', mood: 'efusivo', d: 1.66 },
        { f: 'valentina/mazo-05.mp3', t: '¡Al mazo, al mazo, ya fue!', mood: 'nervioso', d: 2.04 },
        { f: 'valentina/mazo-06.mp3', t: '¡Ya fue, me voy al mazo!', mood: 'nervioso', d: 1.49 },
        { f: 'valentina/mazo-07.mp3', t: 'Me voy al mazo, pero ojo, eh.', mood: 'picaro', d: 2.42 },
        { f: 'valentina/mazo-08.mp3', t: 'Al mazo... la próxima es mía.', mood: 'picaro', d: 2.11 }
      ],
      primero: [
        { f: 'valentina/primero-01.mp3', t: 'Pará, pará... el envido está primero.', mood: 'tranquilo', d: 2.66 },
        { f: 'valentina/primero-02.mp3', t: '¡Momento! ¡El envido está primero!', mood: 'efusivo', d: 2.86 },
        { f: 'valentina/primero-03.mp3', t: '¡Pará! ¡El envido está primero!', mood: 'nervioso', d: 2.21 },
        { f: 'valentina/primero-04.mp3', t: 'Uh, pará... el envido está primero, ¿eh?', mood: 'picaro', d: 2.86 }
      ],
      achico: [
        { f: 'valentina/achico-01.mp3', t: 'Y bueno... con flor me achico.', mood: 'tranquilo', d: 1.97 },
        { f: 'valentina/achico-02.mp3', t: '¡Uh! ¡Con flor me achico!', mood: 'efusivo', d: 2.21 },
        { f: 'valentina/achico-03.mp3', t: '¡Bueno, bueno! Con flor me achico.', mood: 'nervioso', d: 2.45 },
        { f: 'valentina/achico-04.mp3', t: 'Con flor me achico. Disfrutala.', mood: 'picaro', d: 2.71 }
      ],
      conflorquiero: [
        { f: 'valentina/conflorquiero-01.mp3', t: 'Bueno, con flor quiero.', mood: 'tranquilo', d: 1.70 },
        { f: 'valentina/conflorquiero-02.mp3', t: '¡Con flor quiero, vamos!', mood: 'efusivo', d: 1.80 },
        { f: 'valentina/conflorquiero-03.mp3', t: 'Eh... ¡con flor quiero!', mood: 'nervioso', d: 1.32 },
        { f: 'valentina/conflorquiero-04.mp3', t: 'Con flor quiero. ¿Qué tenés?', mood: 'picaro', d: 2.66 }
      ],
      conflornoquiero: [
        { f: 'valentina/conflornoquiero-01.mp3', t: 'Mejor... con flor no quiero.', mood: 'tranquilo', d: 2.14 },
        { f: 'valentina/conflornoquiero-02.mp3', t: '¡No, no! ¡Con flor no quiero!', mood: 'efusivo', d: 2.71 },
        { f: 'valentina/conflornoquiero-03.mp3', t: '¡Uf! Con flor no quiero.', mood: 'nervioso', d: 2.09 },
        { f: 'valentina/conflornoquiero-04.mp3', t: 'Con flor no quiero... por ahora.', mood: 'picaro', d: 2.02 }
      ],
      buenas: [
        { f: 'valentina/buenas-01.mp3', t: 'Son buenas.', mood: 'tranquilo', d: 0.98 },
        { f: 'valentina/buenas-02.mp3', t: '¡Uh, son buenas!', mood: 'efusivo', d: 1.51 },
        { f: 'valentina/buenas-03.mp3', t: 'Bueno, bueno... son buenas.', mood: 'nervioso', d: 1.92 },
        { f: 'valentina/buenas-04.mp3', t: 'Son buenas. Disfrutalas.', mood: 'picaro', d: 2.76 }
      ],
      q_mentira: [
        { f: 'valentina/q_mentira-01.mp3', t: 'No tenía ni un ancho, eh.', mood: 'picaro', d: 1.90 },
        { f: 'valentina/q_mentira-02.mp3', t: 'Puro chamuyo, ¿eh?', mood: 'picaro', d: 1.42 },
        { f: 'valentina/q_mentira-03.mp3', t: 'Jeje... mentira, no tenía nada.', mood: 'tranquilo', d: 2.78 },
        { f: 'valentina/q_mentira-04.mp3', t: 'Jeje... no tenía nada.', mood: 'picaro', d: 1.68 }
      ],
      q_ganar: [
        { f: 'valentina/q_ganar-01.mp3', t: '¡Y ganó el que tenía que ganar!', mood: 'picaro', d: 1.54 },
        { f: 'valentina/q_ganar-02.mp3', t: '¡Y se terminó! ¡Gané!', mood: 'efusivo', d: 2.18 },
        { f: 'valentina/q_ganar-03.mp3', t: 'Bien jugado. La próxima capaz tenés más suerte.', mood: 'picaro', d: 4.08 },
        { f: 'valentina/q_ganar-04.mp3', t: '¡Gané! ¡Qué partidazo!', mood: 'efusivo', d: 2.26 }
      ],
      q_perder: [
        { f: 'valentina/q_perder-01.mp3', t: 'Bien jugado, che. Te lo ganaste.', mood: 'tranquilo', d: 3.29 },
        { f: 'valentina/q_perder-02.mp3', t: 'Y bueno... hoy no se me dio.', mood: 'tranquilo', d: 1.90 },
        { f: 'valentina/q_perder-03.mp3', t: 'Bueno... ganaste vos. Bien jugado.', mood: 'tranquilo', d: 3.79 },
        { f: 'valentina/q_perder-04.mp3', t: '¡Uf! Me ganaste. La próxima, revancha.', mood: 'nervioso', d: 3.84 }
      ],
      q_suerte: [
        { f: 'valentina/q_suerte-01.mp3', t: 'Mirá la suerte que tiene...', mood: 'picaro', d: 1.44 },
        { f: 'valentina/q_suerte-02.mp3', t: '¡Siempre con la suerte, vos!', mood: 'efusivo', d: 2.02 },
        { f: 'valentina/q_suerte-03.mp3', t: '¡Qué suerte la tuya!', mood: 'efusivo', d: 1.06 },
        { f: 'valentina/q_suerte-04.mp3', t: '¡Pero qué suerte que tenés!', mood: 'nervioso', d: 1.25 }
      ],
      q_buena: [
        { f: 'valentina/q_buena-01.mp3', t: 'Bien ahí, esa estuvo buena.', mood: 'tranquilo', d: 2.14 },
        { f: 'valentina/q_buena-02.mp3', t: '¡Me la hiciste bien, eh!', mood: 'picaro', d: 1.70 },
        { f: 'valentina/q_buena-03.mp3', t: '¡Esa estuvo buena!', mood: 'efusivo', d: 1.13 },
        { f: 'valentina/q_buena-04.mp3', t: '¡Muy buena esa!', mood: 'efusivo', d: 1.34 }
      ],
      q_apuro: [
        { f: 'valentina/q_apuro-01.mp3', t: 'Vamos, que falta poquito...', mood: 'nervioso', d: 1.61 },
        { f: 'valentina/q_apuro-02.mp3', t: 'Tranquila... tranquila... ¡dale!', mood: 'nervioso', d: 1.92 },
        { f: 'valentina/q_apuro-03.mp3', t: 'Vamos, vamos, que se termina...', mood: 'nervioso', d: 1.97 },
        { f: 'valentina/q_apuro-04.mp3', t: 'Dale, que ya estamos...', mood: 'nervioso', d: 1.42 }
      ],
      q_pensar: [
        { f: 'valentina/q_pensar-01.mp3', t: 'Dejame pensar...', mood: 'tranquilo', d: 1.20 },
        { f: 'valentina/q_pensar-02.mp3', t: 'Mmm... ¿qué hago?', mood: 'picaro', d: 1.49 },
        { f: 'valentina/q_pensar-03.mp3', t: 'A ver... ¿qué tenemos acá?', mood: 'picaro', d: 1.75 },
        { f: 'valentina/q_pensar-04.mp3', t: 'A ver, a ver...', mood: 'tranquilo', d: 1.22 }
      ],
      tengo_0: [
        { f: 'valentina/tengo_0-01.mp3', t: 'Tengo cero.', mood: 'tranquilo', d: 0.86 },
        { f: 'valentina/tengo_0-02.mp3', t: '¡Tengo cero!', mood: 'nervioso', d: 0.67 }
      ],
      mejores_0: [
        { f: 'valentina/mejores_0-01.mp3', t: 'Cero son mejores.', mood: 'tranquilo', d: 1.42 },
        { f: 'valentina/mejores_0-02.mp3', t: '¡Cero son mejores!', mood: 'nervioso', d: 1.10 }
      ],
      tengo_1: [
        { f: 'valentina/tengo_1-01.mp3', t: 'Tengo uno.', mood: 'tranquilo', d: 0.86 },
        { f: 'valentina/tengo_1-02.mp3', t: '¡Tengo uno!', mood: 'nervioso', d: 0.65 }
      ],
      mejores_1: [
        { f: 'valentina/mejores_1-01.mp3', t: 'Uno son mejores.', mood: 'tranquilo', d: 1.34 },
        { f: 'valentina/mejores_1-02.mp3', t: '¡Uno son mejores!', mood: 'nervioso', d: 1.08 }
      ],
      tengo_2: [
        { f: 'valentina/tengo_2-01.mp3', t: 'Tengo dos.', mood: 'tranquilo', d: 0.89 },
        { f: 'valentina/tengo_2-02.mp3', t: '¡Tengo dos!', mood: 'nervioso', d: 0.72 }
      ],
      mejores_2: [
        { f: 'valentina/mejores_2-01.mp3', t: 'Dos son mejores.', mood: 'tranquilo', d: 1.27 },
        { f: 'valentina/mejores_2-02.mp3', t: '¡Dos son mejores!', mood: 'nervioso', d: 1.08 }
      ],
      tengo_3: [
        { f: 'valentina/tengo_3-01.mp3', t: 'Tengo tres.', mood: 'tranquilo', d: 0.91 },
        { f: 'valentina/tengo_3-02.mp3', t: '¡Tengo tres!', mood: 'nervioso', d: 0.74 }
      ],
      mejores_3: [
        { f: 'valentina/mejores_3-01.mp3', t: 'Tres son mejores.', mood: 'tranquilo', d: 1.30 },
        { f: 'valentina/mejores_3-02.mp3', t: '¡Tres son mejores!', mood: 'nervioso', d: 1.06 }
      ],
      tengo_4: [
        { f: 'valentina/tengo_4-01.mp3', t: 'Tengo cuatro.', mood: 'tranquilo', d: 0.98 },
        { f: 'valentina/tengo_4-02.mp3', t: '¡Tengo cuatro!', mood: 'nervioso', d: 0.77 }
      ],
      mejores_4: [
        { f: 'valentina/mejores_4-01.mp3', t: 'Cuatro son mejores.', mood: 'tranquilo', d: 1.37 },
        { f: 'valentina/mejores_4-02.mp3', t: '¡Cuatro son mejores!', mood: 'nervioso', d: 1.13 }
      ],
      tengo_5: [
        { f: 'valentina/tengo_5-01.mp3', t: 'Tengo cinco.', mood: 'tranquilo', d: 0.98 },
        { f: 'valentina/tengo_5-02.mp3', t: '¡Tengo cinco!', mood: 'nervioso', d: 0.77 }
      ],
      mejores_5: [
        { f: 'valentina/mejores_5-01.mp3', t: 'Cinco son mejores.', mood: 'tranquilo', d: 1.44 },
        { f: 'valentina/mejores_5-02.mp3', t: '¡Cinco son mejores!', mood: 'nervioso', d: 1.15 }
      ],
      tengo_6: [
        { f: 'valentina/tengo_6-01.mp3', t: 'Tengo seis.', mood: 'tranquilo', d: 1.03 },
        { f: 'valentina/tengo_6-02.mp3', t: '¡Tengo seis!', mood: 'nervioso', d: 0.86 }
      ],
      mejores_6: [
        { f: 'valentina/mejores_6-01.mp3', t: 'Seis son mejores.', mood: 'tranquilo', d: 1.37 },
        { f: 'valentina/mejores_6-02.mp3', t: '¡Seis son mejores!', mood: 'nervioso', d: 1.08 }
      ],
      tengo_7: [
        { f: 'valentina/tengo_7-01.mp3', t: 'Tengo siete.', mood: 'tranquilo', d: 0.98 },
        { f: 'valentina/tengo_7-02.mp3', t: '¡Tengo siete!', mood: 'nervioso', d: 0.74 }
      ],
      mejores_7: [
        { f: 'valentina/mejores_7-01.mp3', t: 'Siete son mejores.', mood: 'tranquilo', d: 1.42 },
        { f: 'valentina/mejores_7-02.mp3', t: '¡Siete son mejores!', mood: 'nervioso', d: 1.15 }
      ],
      tengo_20: [
        { f: 'valentina/tengo_20-01.mp3', t: 'Tengo veinte.', mood: 'tranquilo', d: 1.03 },
        { f: 'valentina/tengo_20-02.mp3', t: '¡Tengo veinte!', mood: 'nervioso', d: 0.79 }
      ],
      mejores_20: [
        { f: 'valentina/mejores_20-01.mp3', t: 'Veinte son mejores.', mood: 'tranquilo', d: 1.39 },
        { f: 'valentina/mejores_20-02.mp3', t: '¡Veinte son mejores!', mood: 'nervioso', d: 1.15 }
      ],
      tengo_21: [
        { f: 'valentina/tengo_21-01.mp3', t: 'Tengo veintiuno.', mood: 'tranquilo', d: 1.15 },
        { f: 'valentina/tengo_21-02.mp3', t: '¡Tengo veintiuno!', mood: 'nervioso', d: 0.91 }
      ],
      mejores_21: [
        { f: 'valentina/mejores_21-01.mp3', t: 'Veintiuno son mejores.', mood: 'tranquilo', d: 1.87 },
        { f: 'valentina/mejores_21-02.mp3', t: '¡Veintiuno son mejores!', mood: 'nervioso', d: 1.34 }
      ],
      tengo_22: [
        { f: 'valentina/tengo_22-01.mp3', t: 'Tengo veintidós.', mood: 'tranquilo', d: 1.22 },
        { f: 'valentina/tengo_22-02.mp3', t: '¡Tengo veintidós!', mood: 'nervioso', d: 0.96 }
      ],
      mejores_22: [
        { f: 'valentina/mejores_22-01.mp3', t: 'Veintidós son mejores.', mood: 'tranquilo', d: 1.68 },
        { f: 'valentina/mejores_22-02.mp3', t: '¡Veintidós son mejores!', mood: 'nervioso', d: 1.32 }
      ],
      tengo_23: [
        { f: 'valentina/tengo_23-01.mp3', t: 'Tengo veintitrés.', mood: 'tranquilo', d: 1.27 },
        { f: 'valentina/tengo_23-02.mp3', t: '¡Tengo veintitrés!', mood: 'nervioso', d: 1.01 }
      ],
      mejores_23: [
        { f: 'valentina/mejores_23-01.mp3', t: 'Veintitrés son mejores.', mood: 'tranquilo', d: 1.63 },
        { f: 'valentina/mejores_23-02.mp3', t: '¡Veintitrés son mejores!', mood: 'nervioso', d: 1.34 }
      ],
      tengo_24: [
        { f: 'valentina/tengo_24-01.mp3', t: 'Tengo veinticuatro.', mood: 'tranquilo', d: 1.27 },
        { f: 'valentina/tengo_24-02.mp3', t: '¡Tengo veinticuatro!', mood: 'nervioso', d: 1.01 }
      ],
      mejores_24: [
        { f: 'valentina/mejores_24-01.mp3', t: 'Veinticuatro son mejores.', mood: 'tranquilo', d: 1.82 },
        { f: 'valentina/mejores_24-02.mp3', t: '¡Veinticuatro son mejores!', mood: 'nervioso', d: 1.44 }
      ],
      tengo_25: [
        { f: 'valentina/tengo_25-01.mp3', t: 'Tengo veinticinco.', mood: 'tranquilo', d: 1.27 },
        { f: 'valentina/tengo_25-02.mp3', t: '¡Tengo veinticinco!', mood: 'nervioso', d: 1.03 }
      ],
      mejores_25: [
        { f: 'valentina/mejores_25-01.mp3', t: 'Veinticinco son mejores.', mood: 'tranquilo', d: 1.70 },
        { f: 'valentina/mejores_25-02.mp3', t: '¡Veinticinco son mejores!', mood: 'nervioso', d: 1.42 }
      ],
      tengo_26: [
        { f: 'valentina/tengo_26-01.mp3', t: 'Tengo veintiséis.', mood: 'tranquilo', d: 1.34 },
        { f: 'valentina/tengo_26-02.mp3', t: '¡Tengo veintiséis!', mood: 'nervioso', d: 1.08 }
      ],
      mejores_26: [
        { f: 'valentina/mejores_26-01.mp3', t: 'Veintiséis son mejores.', mood: 'tranquilo', d: 1.73 },
        { f: 'valentina/mejores_26-02.mp3', t: '¡Veintiséis son mejores!', mood: 'nervioso', d: 1.34 }
      ],
      tengo_27: [
        { f: 'valentina/tengo_27-01.mp3', t: 'Tengo veintisiete.', mood: 'tranquilo', d: 1.30 },
        { f: 'valentina/tengo_27-02.mp3', t: '¡Tengo veintisiete!', mood: 'nervioso', d: 1.01 }
      ],
      mejores_27: [
        { f: 'valentina/mejores_27-01.mp3', t: 'Veintisiete son mejores.', mood: 'tranquilo', d: 1.78 },
        { f: 'valentina/mejores_27-02.mp3', t: '¡Veintisiete son mejores!', mood: 'nervioso', d: 1.42 }
      ],
      tengo_28: [
        { f: 'valentina/tengo_28-01.mp3', t: 'Tengo veintiocho.', mood: 'tranquilo', d: 1.27 },
        { f: 'valentina/tengo_28-02.mp3', t: '¡Tengo veintiocho!', mood: 'nervioso', d: 0.96 }
      ],
      mejores_28: [
        { f: 'valentina/mejores_28-01.mp3', t: 'Veintiocho son mejores.', mood: 'tranquilo', d: 1.75 },
        { f: 'valentina/mejores_28-02.mp3', t: '¡Veintiocho son mejores!', mood: 'nervioso', d: 1.44 }
      ],
      tengo_29: [
        { f: 'valentina/tengo_29-01.mp3', t: 'Tengo veintinueve.', mood: 'tranquilo', d: 1.22 },
        { f: 'valentina/tengo_29-02.mp3', t: '¡Tengo veintinueve!', mood: 'nervioso', d: 0.98 }
      ],
      mejores_29: [
        { f: 'valentina/mejores_29-01.mp3', t: 'Veintinueve son mejores.', mood: 'tranquilo', d: 1.66 },
        { f: 'valentina/mejores_29-02.mp3', t: '¡Veintinueve son mejores!', mood: 'nervioso', d: 1.37 }
      ],
      tengo_30: [
        { f: 'valentina/tengo_30-01.mp3', t: 'Tengo treinta.', mood: 'tranquilo', d: 0.96 },
        { f: 'valentina/tengo_30-02.mp3', t: '¡Tengo treinta!', mood: 'nervioso', d: 0.84 }
      ],
      mejores_30: [
        { f: 'valentina/mejores_30-01.mp3', t: 'Treinta son mejores.', mood: 'tranquilo', d: 1.49 },
        { f: 'valentina/mejores_30-02.mp3', t: '¡Treinta son mejores!', mood: 'nervioso', d: 1.18 }
      ],
      tengo_31: [
        { f: 'valentina/tengo_31-01.mp3', t: 'Tengo treinta y uno.', mood: 'tranquilo', d: 1.30 },
        { f: 'valentina/tengo_31-02.mp3', t: '¡Tengo treinta y uno!', mood: 'nervioso', d: 1.06 }
      ],
      mejores_31: [
        { f: 'valentina/mejores_31-01.mp3', t: 'Treinta y uno son mejores.', mood: 'tranquilo', d: 1.78 },
        { f: 'valentina/mejores_31-02.mp3', t: '¡Treinta y uno son mejores!', mood: 'nervioso', d: 1.39 }
      ],
      tengo_32: [
        { f: 'valentina/tengo_32-01.mp3', t: 'Tengo treinta y dos.', mood: 'tranquilo', d: 1.34 },
        { f: 'valentina/tengo_32-02.mp3', t: '¡Tengo treinta y dos!', mood: 'nervioso', d: 1.06 }
      ],
      mejores_32: [
        { f: 'valentina/mejores_32-01.mp3', t: 'Treinta y dos son mejores.', mood: 'tranquilo', d: 1.78 },
        { f: 'valentina/mejores_32-02.mp3', t: '¡Treinta y dos son mejores!', mood: 'nervioso', d: 1.39 }
      ],
      tengo_33: [
        { f: 'valentina/tengo_33-01.mp3', t: 'Tengo treinta y tres.', mood: 'tranquilo', d: 1.30 },
        { f: 'valentina/tengo_33-02.mp3', t: '¡Tengo treinta y tres!', mood: 'nervioso', d: 1.08 }
      ],
      mejores_33: [
        { f: 'valentina/mejores_33-01.mp3', t: 'Treinta y tres son mejores.', mood: 'tranquilo', d: 1.80 },
        { f: 'valentina/mejores_33-02.mp3', t: '¡Treinta y tres son mejores!', mood: 'nervioso', d: 1.39 }
      ],
      tengoflor_20: [
        { f: 'valentina/tengoflor_20-01.mp3', t: 'Tengo veinte de flor.', mood: 'tranquilo', d: 1.34 }
      ],
      mejoresflor_20: [
        { f: 'valentina/mejoresflor_20-01.mp3', t: 'Veinte de flor, son mejores.', mood: 'tranquilo', d: 2.11 }
      ],
      tengoflor_21: [
        { f: 'valentina/tengoflor_21-01.mp3', t: 'Tengo veintiuno de flor.', mood: 'tranquilo', d: 1.61 }
      ],
      mejoresflor_21: [
        { f: 'valentina/mejoresflor_21-01.mp3', t: 'Veintiuno de flor, son mejores.', mood: 'tranquilo', d: 2.38 }
      ],
      tengoflor_22: [
        { f: 'valentina/tengoflor_22-01.mp3', t: 'Tengo veintidós de flor.', mood: 'tranquilo', d: 1.54 }
      ],
      mejoresflor_22: [
        { f: 'valentina/mejoresflor_22-01.mp3', t: 'Veintidós de flor, son mejores.', mood: 'tranquilo', d: 2.35 }
      ],
      tengoflor_23: [
        { f: 'valentina/tengoflor_23-01.mp3', t: 'Tengo veintitrés de flor.', mood: 'tranquilo', d: 1.54 }
      ],
      mejoresflor_23: [
        { f: 'valentina/mejoresflor_23-01.mp3', t: 'Veintitrés de flor, son mejores.', mood: 'tranquilo', d: 2.40 }
      ],
      tengoflor_24: [
        { f: 'valentina/tengoflor_24-01.mp3', t: 'Tengo veinticuatro de flor.', mood: 'tranquilo', d: 1.68 }
      ],
      mejoresflor_24: [
        { f: 'valentina/mejoresflor_24-01.mp3', t: 'Veinticuatro de flor, son mejores.', mood: 'tranquilo', d: 2.54 }
      ],
      tengoflor_25: [
        { f: 'valentina/tengoflor_25-01.mp3', t: 'Tengo veinticinco de flor.', mood: 'tranquilo', d: 1.78 }
      ],
      mejoresflor_25: [
        { f: 'valentina/mejoresflor_25-01.mp3', t: 'Veinticinco de flor, son mejores.', mood: 'tranquilo', d: 2.42 }
      ],
      tengoflor_26: [
        { f: 'valentina/tengoflor_26-01.mp3', t: 'Tengo veintiséis de flor.', mood: 'tranquilo', d: 1.54 }
      ],
      mejoresflor_26: [
        { f: 'valentina/mejoresflor_26-01.mp3', t: 'Veintiséis de flor, son mejores.', mood: 'tranquilo', d: 2.38 }
      ],
      tengoflor_27: [
        { f: 'valentina/tengoflor_27-01.mp3', t: 'Tengo veintisiete de flor.', mood: 'tranquilo', d: 1.58 }
      ],
      mejoresflor_27: [
        { f: 'valentina/mejoresflor_27-01.mp3', t: 'Veintisiete de flor, son mejores.', mood: 'tranquilo', d: 2.59 }
      ],
      tengoflor_28: [
        { f: 'valentina/tengoflor_28-01.mp3', t: 'Tengo veintiocho de flor.', mood: 'tranquilo', d: 1.58 }
      ],
      mejoresflor_28: [
        { f: 'valentina/mejoresflor_28-01.mp3', t: 'Veintiocho de flor, son mejores.', mood: 'tranquilo', d: 2.54 }
      ],
      tengoflor_29: [
        { f: 'valentina/tengoflor_29-01.mp3', t: 'Tengo veintinueve de flor.', mood: 'tranquilo', d: 1.68 }
      ],
      mejoresflor_29: [
        { f: 'valentina/mejoresflor_29-01.mp3', t: 'Veintinueve de flor, son mejores.', mood: 'tranquilo', d: 2.52 }
      ],
      tengoflor_30: [
        { f: 'valentina/tengoflor_30-01.mp3', t: 'Tengo treinta de flor.', mood: 'tranquilo', d: 1.42 }
      ],
      mejoresflor_30: [
        { f: 'valentina/mejoresflor_30-01.mp3', t: 'Treinta de flor, son mejores.', mood: 'tranquilo', d: 2.21 }
      ],
      tengoflor_31: [
        { f: 'valentina/tengoflor_31-01.mp3', t: 'Tengo treinta y uno de flor.', mood: 'tranquilo', d: 1.68 }
      ],
      mejoresflor_31: [
        { f: 'valentina/mejoresflor_31-01.mp3', t: 'Treinta y uno de flor, son mejores.', mood: 'tranquilo', d: 2.47 }
      ],
      tengoflor_32: [
        { f: 'valentina/tengoflor_32-01.mp3', t: 'Tengo treinta y dos de flor.', mood: 'tranquilo', d: 1.56 }
      ],
      mejoresflor_32: [
        { f: 'valentina/mejoresflor_32-01.mp3', t: 'Treinta y dos de flor, son mejores.', mood: 'tranquilo', d: 2.59 }
      ],
      tengoflor_33: [
        { f: 'valentina/tengoflor_33-01.mp3', t: 'Tengo treinta y tres de flor.', mood: 'tranquilo', d: 1.56 }
      ],
      mejoresflor_33: [
        { f: 'valentina/mejoresflor_33-01.mp3', t: 'Treinta y tres de flor, son mejores.', mood: 'tranquilo', d: 2.50 }
      ],
      tengoflor_34: [
        { f: 'valentina/tengoflor_34-01.mp3', t: 'Tengo treinta y cuatro de flor.', mood: 'tranquilo', d: 1.70 }
      ],
      mejoresflor_34: [
        { f: 'valentina/mejoresflor_34-01.mp3', t: 'Treinta y cuatro de flor, son mejores.', mood: 'tranquilo', d: 2.62 }
      ],
      tengoflor_35: [
        { f: 'valentina/tengoflor_35-01.mp3', t: 'Tengo treinta y cinco de flor.', mood: 'tranquilo', d: 1.78 }
      ],
      mejoresflor_35: [
        { f: 'valentina/mejoresflor_35-01.mp3', t: 'Treinta y cinco de flor, son mejores.', mood: 'tranquilo', d: 2.47 }
      ],
      tengoflor_36: [
        { f: 'valentina/tengoflor_36-01.mp3', t: 'Tengo treinta y seis de flor.', mood: 'tranquilo', d: 1.68 }
      ],
      mejoresflor_36: [
        { f: 'valentina/mejoresflor_36-01.mp3', t: 'Treinta y seis de flor, son mejores.', mood: 'tranquilo', d: 2.57 }
      ],
      tengoflor_37: [
        { f: 'valentina/tengoflor_37-01.mp3', t: 'Tengo treinta y siete de flor.', mood: 'tranquilo', d: 1.70 }
      ],
      mejoresflor_37: [
        { f: 'valentina/mejoresflor_37-01.mp3', t: 'Treinta y siete de flor, son mejores.', mood: 'tranquilo', d: 2.42 }
      ],
      tengoflor_38: [
        { f: 'valentina/tengoflor_38-01.mp3', t: 'Tengo treinta y ocho de flor.', mood: 'tranquilo', d: 1.75 }
      ],
      mejoresflor_38: [
        { f: 'valentina/mejoresflor_38-01.mp3', t: 'Treinta y ocho de flor, son mejores.', mood: 'tranquilo', d: 2.62 }
      ]
    }
  }
};
