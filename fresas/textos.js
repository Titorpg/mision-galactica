/*
  ============================================================
  TEXTOS DEL JUEGO  (Jorge: aquí puedes cambiar lo que dice)
  ============================================================
  - Cambia solo lo que está entre comillas "así".
  - No borres las comas ni las comillas.
  - En "clases" van los nombres en inglés que entiende la cámara: no los cambies.
  - El premio solo aparece en la parte "final". Nada antes lo menciona.
*/
window.TEXTOS = {
  nombre: "Juana",
  firma: "Jorge R.",

  intro: {
    titulo: "Las fresitas fugitivas",
    texto: "Hermosa Juana, cinco fresitas traviesas se escaparon y se escondieron en tu casa, detrás de cosas que ves todos los días. Apunta la cámara a lo que te pida cada una y, cuando se asome, tócala para atraparla.",
    sorpresa: "Si las atrapas a todas, hay una sorpresa.",
    boton: "¡Vamos a buscarlas!",
    permiso: "Te voy a pedir permiso para usar la cámara. Las fotos no se guardan ni se envían."
  },

  misiones: [
    {
      objeto: "una taza",
      clases: ["cup", "wine glass"],
      fresa: "Fresita Tímida",
      pista: "La del café, la del tinto o la de la aromática.",
      frase: "¡Me encontraste! Estaba detrás de la taza, toda roja de la pena."
    },
    {
      objeto: "una botella",
      clases: ["bottle"],
      fresa: "Fresita Exploradora",
      pista: "De agua, de jugo o la que tengas a mano.",
      frase: "Quería ver el mundo desde arriba de la botella. ¡Qué vista!"
    },
    {
      objeto: "una silla",
      clases: ["chair"],
      fresa: "Fresita Dormilona",
      pista: "Del comedor, del escritorio, la que esté más cerca.",
      frase: "Zzz... ¡ay! Me quedé dormida detrás de la silla."
    },
    {
      objeto: "un sofá o una cama",
      clases: ["couch", "bed"],
      fresa: "Fresita Perezosa",
      pista: "Apunta al mueble más cómodo de la casa.",
      frase: "Aquí se está tan rico que no me quería ir."
    },
    {
      objeto: "una matica",
      clases: ["potted plant"],
      fresa: "Fresita Coqueta",
      pista: "Una planta en maceta. Si no tienes, en un ratico te dejo saltarla.",
      frase: "Me escondí entre las hojas para verme más bonita."
    }
  ],

  juego: {
    buscando: "Buscando",
    tocala: "¡Tócala antes de que se esconda!",
    saltar: "No la encuentro",
    manual: "Ya lo tengo enfrente",
    sinCamara: "No pude abrir la cámara. Revisa que le diste permiso al navegador y vuelve a intentar.",
    otraVez: "Intentar otra vez",
    jugarSin: "Jugar sin cámara"
  },

  final: {
    titulo: "¡Las atrapaste a todas!",
    texto: "Las cinco fresitas están felices y quieren darte algo que te tenían guardado.",
    boton: "Abrir la sorpresa",
    vale: "Vale por fresas con chocolate",
    valeLetra: "Las prepara Jorge con mucho cariño. Válido cuando tú quieras. No vence nunca.",
    mensaje: "Gracias por jugar, Juana. Ojalá te hayas reído tanto como yo pensándolo.",
    botonComprobante: "Enviarle el comprobante a Jorge"
  }
};
