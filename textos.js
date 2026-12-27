/*
  ============================================================
  TEXTOS DEL JUEGO  (Jorge: aquí puedes cambiar todo lo que dice)
  ============================================================
  - Cambia solo lo que está entre comillas "así".
  - No borres las comas ni las comillas.
  - Los mensajes "mensaje" son los que ella desbloquea con cada foto.
*/
window.TEXTOS = {
  nombre: "Juana",
  de: "Jorge",
  firmaFinal: "Jorge R.",

  intro: {
    saludo: "Transmisión urgente para la capitana Juana",
    subtitulo: "Rescate de los dulces perdidos",
    texto: "Hermosa Juana, tenemos un problema cósmico. Un agujero negro muy goloso se tragó los tesoros dulces del universo y los escondió por toda la ciudad, entre tiendas, mercados y centros comerciales. Solo una capitana de las estrellas puede pilotear hasta esos planetas y rescatarlos. Tu nave está lista.",
    boton: "Acepto la misión"
  },

  mapa: {
    titulo: "Mapa de la nebulosa",
    reglas: "Ve a un centro comercial o a un mercado. Cada planeta es una misión. Cuando encuentres el tesoro, toca el recuadro y tómate una selfie con él. Esa selfie abre un mensaje secreto. Lo que encuentres es tuyo: es tu regalo.",
    aviso: "Advertencia oficial: el Consejo Galáctico no se hace responsable por caries intergalácticas. Si alguien te mira raro mientras le tomas fotos a un chocolate, probablemente es un alienígena. Ignóralo con elegancia.",
    corona: "Reclamar mi insignia"
  },

  misiones: [
    {
      id: "dulce",
      planeta: "Asteroide Azúcar",
      historia: "El primer tesoro rebotó en este asteroide y quedó escondido entre los estantes. Los dulces del universo esperan a su capitana.",
      buscar: "Un dulce que te haga sonreír",
      pista: "Gomitas, chupetes, algo ácido o algo absurdo. Si te da risa, cuenta doble.",
      mensaje: "Primer tesoro recuperado, capitana. Ojalá este dulce te dure más que mis chistes malos. Gracias por ser tan tú."
    },
    {
      id: "chocolate",
      planeta: "Nebulosa Cacao",
      historia: "En esta nebulosa las estrellas huelen a cacao. Dicen que aquí se esconde el chocolate preferido de la capitana.",
      buscar: "Tu chocolate favorito",
      pista: "Ese que nunca falla. No vale escoger uno que no te guste solo porque está en oferta.",
      mensaje: "Sabía que lo ibas a encontrar. Este chocolate es como tú: de los que arreglan cualquier día gris, incluso uno de lluvia en Bogotá."
    },
    {
      id: "helado",
      planeta: "Luna Helada",
      historia: "Esta luna es tan fría que los helados crecen en sus cráteres. Cuidado: se derriten rápido cuando una capitana los mira.",
      buscar: "Un helado del sabor que quieras",
      pista: "Cono, vaso, paleta o el que quieras. Puntos extra si combina con tus colores: negro, morado o tornasol.",
      mensaje: "Misión helada cumplida. Cómetelo despacio y piensa que este es solo el adelanto: te debo uno juntos."
    },
    {
      id: "jorge",
      planeta: "Estrella de Jorge",
      historia: "La última estrella brilla con una luz conocida. Para recuperar este tesoro tienes que pensar en alguien que te quiere mucho.",
      buscar: "Un chocolate que te recuerde a mí",
      pista: "Por el sabor, el empaque, el nombre o porque es un poco raro. Tú decides por qué.",
      mensaje: "Me encantaría saber por qué escogiste ese. Cuéntamelo cuando hablemos. Yo pienso en ti con cualquier cosa dulce que veo."
    }
  ],

  final: {
    declara: "Por la presente, el Consejo Galáctico declara oficialmente a",
    titulo: "Guardiana de los dulces del universo",
    mensaje: "Juana, recuperaste todos los tesoros del universo. Espero que hayas disfrutado la aventura así como yo disfruto compartiendo tiempo contigo. Eres valiente, hermosa y un poquito peligrosa con un chocolate en la mano. Gracias por jugar.",
    vale: "Vale por un helado juntos cuando nos veamos",
    valeLetra: "Válido en cualquier rincón del universo. No vence nunca.",
    botonComprobante: "Enviarle el comprobante a Jorge"
  }
};
