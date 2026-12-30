/*
  ============================================================
  TEXTOS DEL JUEGO  (Jorge: aquí puedes cambiar lo que dice)
  ============================================================
  - Cambia solo lo que está entre comillas "así".
  - No borres las comas ni las comillas.
  - El premio solo aparece en la parte "final". Nada antes lo menciona.
*/
window.TEXTOS = {
  nombre: "Juana",
  firma: "Jorge R.",

  intro: {
    titulo: "Las fresitas fugitivas",
    texto: "Hermosa Juana, unas fresitas traviesas se escaparon y andan corriendo por el piso de tu casa. Apunta la cámara al suelo y tócalas para atraparlas. Cuidado: entre ellas se esconden uvas y bananos tramposos. Si tocas uno, pierdes un corazón.",
    sorpresa: "Si las atrapas a todas, hay una sorpresa.",
    boton: "¡Vamos a buscarlas!",
    permiso: "Te voy a pedir permiso para usar la cámara. Las fotos no se guardan ni se envían.",
    sencillo: "¿No te funciona? Jugar en modo sencillo"
  },

  fresas: [
    { nombre: "Fresita Tímida", frase: "¡Me atrapaste! Me puse toda roja de la pena." },
    { nombre: "Fresita Exploradora", frase: "Estaba explorando debajo de los muebles. ¡Qué aventura!" },
    { nombre: "Fresita Dormilona", frase: "Zzz... ¡ay! Me dormí corriendo." },
    { nombre: "Fresita Perezosa", frase: "Uff, menos mal. Ya estaba cansada de correr." },
    { nombre: "Fresita Coqueta", frase: "Corrí rapidito para que me vieras bonita." }
  ],

  meta: 12,   // cuántas fresas hay que atrapar para ganar

  juego: {
    buscaSuelo: "Apunta al suelo y mueve el celular despacio",
    listas: "¡Ahí están! Tócalas para atraparlas",
    giro: "Gira con el celular y busca las fresitas a tu alrededor",
    porAqui: "Por aquí",
    uva: "¡Era una uva!",
    banano: "¡Era un banano!",
    pierdeVida: "Esa no es una fresa. Pierdes un corazón.",
    sinVidas: "¡Te quedaste sin corazones!",
    sinVidas2: "Las frutas te engañaron. Vuelve a intentarlo, tú puedes.",
    otraVez: "Volver a intentar",
    salir: "Salir"
  },

  final: {
    titulo: "¡Las atrapaste a todas!",
    texto: "Las fresitas están felices y quieren darte algo que te tenían guardado.",
    boton: "Abrir la sorpresa",
    vale: "Vale por fresas con chocolate",
    valeLetra: "Las prepara Jorge con mucho cariño. Válido cuando tú quieras. No vence nunca.",
    mensaje: "Gracias por jugar, Juana. Ojalá te hayas reído tanto como yo pensándolo.",
    botonComprobante: "Enviarle el comprobante a Jorge"
  }
};
