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
    texto: "Hermosa Juana, unas fresitas traviesas se escaparon y andan corriendo por el piso de tu casa. ¿Las ayudas a volver?",
    pasos: [
      "Apunta la cámara al piso y espera a que salgan corriendo.",
      "Toca las fresas para atraparlas. En el nivel 2 son chocolatinas.",
      "Cuidado con las frutas y verduras tramposas: si tocas una, pierdes un corazón. Tienes 3.",
      "Si ves un corazón corriendo, atrápalo para ganar una vida.",
      "Nivel 3: arriba te digo qué tocar, fresa o chocolatina. Arma 6 parejas antes de que se acabe el reloj de 60 segundos."
    ],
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

  niveles: [ { meta: 10 }, { meta: 10 }, { meta: 12, tiempo: 60 } ],   // cuántas hay que atrapar en cada nivel (en el 3 son aciertos: 12 = 6 parejas; tiene reloj en segundos)

  chocolates: [
    { nombre: "Chocolatina Valiente", frase: "¡Casi me derrito del susto!" },
    { nombre: "Chocolatina Bailarina", frase: "Corría bailando, por eso me atrapaste." },
    { nombre: "Chocolatina Dormida", frase: "Zzz... ¿ya me encontraste?" },
    { nombre: "Chocolatina Coqueta", frase: "Me puse mi mejor envoltura para ti." },
    { nombre: "Chocolatina Traviesa", frase: "Las verduras me estaban persiguiendo." }
  ],

  juego: {
    buscaSuelo: "Apunta al suelo y mueve el celular despacio",
    listas: "¡Ahí están! Tócalas para atraparlas",
    giro: "Gira con el celular y busca las fresitas a tu alrededor",
    porAqui: "Por aquí",
    era: { uva: "¡Era una uva!", banano: "¡Era un banano!", brocoli: "¡Era un brócoli!", zanahoria: "¡Era una zanahoria!" },
    pierdeVida: "Esa no es una fresa. Pierdes un corazón.",
    pierdeVida2: "Esa no es una chocolatina. Pierdes un corazón.",
    vidaExtra: "¡Vida extra!",
    vidaExtra2: "Atrapaste un corazón.",
    nivel: "Nivel",
    pasos: [
      { titulo: "¡Nivel 1 superado!", texto: "Ahora atrapa 10 chocolatinas. Cuidado con las verduras tramposas.", boton: "Ir al nivel 2", aviso: "¡Atrapa las chocolatinas!" },
      { titulo: "¡Nivel 2 superado!", texto: "Último nivel: Fresas bañadas. Arriba te digo qué tocar: a veces una fresa, a veces una chocolatina, y cambia al azar. Cada 2 aciertos forman una pareja: arma 6 parejas en 60 segundos. Si tocas lo que no es o una trampa, pierdes un corazón.", boton: "Ir al nivel 3", aviso: "¡Mira arriba qué te toca!" }
    ],
    toca: "Toca",
    unaFresa: "una fresa",
    unaChoco: "una chocolatina",
    bien: "¡Bien!",
    pareja: "¡Pareja lista!",
    parejas: "parejas",
    ahora: "Ahora:",
    combo: "¡Fresas bañadas completas!",
    noEra: "¡Esa no era!",
    ordenCombo: "Toca lo que dice arriba. Pierdes un corazón.",
    pierdeVida3: "Eso no va en una fresa con chocolate. Pierdes un corazón.",
    sinTiempo: "¡Se acabó el tiempo!",
    sinTiempo2: "Casi lo logras. Vuelve a intentarlo, tú puedes.",
    sinVidas: "¡Te quedaste sin corazones!",
    sinVidas2: "Las frutas te engañaron. Vuelve a intentarlo, tú puedes.",
    otraVez: "Volver a intentar",
    salir: "Salir"
  },

  final: {
    titulo: "¡Superaste los tres niveles!",
    texto: "Las fresitas y las chocolatinas están felices y quieren darte algo que te tenían guardado.",
    boton: "Abrir la sorpresa",
    declara: "Por la presente, el Consejo de las Fresitas declara a",
    insignia: "Cazadora oficial de fresitas fugitivas",
    mensaje: "Gracias por jugar, Juana. Ojalá te hayas reído tanto como yo pensándolo.",
    boleto: "Boleto dorado",
    vale: "Vale por fresas con chocolate",
    valeLetra: "Firmado y sellado por las fresitas. Para disfrutar hoy.",
    botonComprobante: "Enviarle el comprobante a Jorge",
    volverJugar: "Volver a jugar",
    evidenciaTexto: "",
    botonEnviarEvidencia: ""
  }
};
