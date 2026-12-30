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
    texto: "Hermosa Juana, unas fresitas traviesas se escaparon y andan corriendo por el piso de tu casa. Apunta la cámara al suelo y tócalas para atraparlas. Cuidado: entre ellas se esconden frutas tramposas. Si tocas una, pierdes un corazón. Son dos niveles.",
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

  niveles: [ { meta: 10 }, { meta: 10 } ],   // cuántas hay que atrapar en cada nivel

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
    nivelOk: "¡Nivel 1 superado!",
    nivelOk2: "Ahora atrapa 10 chocolatinas. Cuidado con las verduras tramposas.",
    botonNivel: "Ir al nivel 2",
    nivel2: "¡Atrapa las chocolatinas!",
    sinVidas: "¡Te quedaste sin corazones!",
    sinVidas2: "Las frutas te engañaron. Vuelve a intentarlo, tú puedes.",
    otraVez: "Volver a intentar",
    salir: "Salir"
  },

  final: {
    titulo: "¡Superaste los dos niveles!",
    texto: "Las fresitas y las chocolatinas están felices y quieren darte algo que te tenían guardado.",
    boton: "Abrir la sorpresa",
    vale: "Vale por fresas con chocolate",
    valeLetra: "Para reclamar hoy. Escríbeme y mándame el comprobante de que ganaste.",
    mensaje: "Gracias por jugar, Juana. Ojalá te hayas reído tanto como yo pensándolo.",
    botonComprobante: "Enviarle el comprobante a Jorge",
    botonEvidencia: "Subir evidencia",
    evidenciaTexto: "Tómate una foto o escoge una de tu galería, y luego mándasela a Jorge.",
    botonEnviarEvidencia: "Enviarle la evidencia a Jorge"
  }
};
