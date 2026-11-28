/* ============================================================
   ✏️  ESTE ES EL ÚNICO ARCHIVO QUE NECESITAS EDITAR
   ============================================================

   Cada día tiene estos campos (solo "dia" es obligatorio):

     dia      → número del 1 al 24
     emoji    → el dibujito que aparece al abrir la puerta
     titulo   → título de la tarjeta
     mensaje  → el texto. Una línea en blanco = párrafo nuevo.
     vale     → (opcional) texto de un cupón: "Vale por ..."
     foto     → (opcional) ruta de una foto, ej. "fotos/dia06.jpg"
     pieFoto  → (opcional) texto debajo de la foto
     enlace   → (opcional) botón con link, ej. a una canción:
                { texto: "▶ Escuchar", url: "https://open.spotify.com/..." }
   ============================================================ */

const CONFIG = {
  nombre: "mi princesita", // sale arriba como "para mi princesita"
  firma: "tu amorsh",      // firma de los vales y del pie de página
  anio: 2026,
  clavePrueba: "duende",   // abre todas las puertas con ?prueba=duende (ver LEEME.md)
};

const DIAS = [
  {
    dia: 1,
    emoji: "🎄",
    titulo: "¡Empieza la cuenta regresiva!",
    mensaje: `
      Bienvenida a tu calendario de adviento, mi princesita.

      Esta es nuestra cuarta Navidad juntos, y quiero que sea la más especial de todas.

      Desde hoy y hasta Nochebuena, cada día se abrirá una puertita nueva. Algunas traen mensajes, otras vales y otras pequeños retos.

      Todas guardan lo mismo: lo mucho que te amo.
    `,
  },
  {
    dia: 2,
    emoji: "☕",
    titulo: "Para empezar bien el día",
    mensaje: `Hoy empiezo a consentirte en serio, mi amorsh.`,
    vale: "Un desayuno en la cama con tu café con leche, el día que tú escojas.",
  },
  {
    dia: 3,
    emoji: "💌",
    titulo: "Siempre has estado ahí",
    mensaje: `
      Me encanta cómo me apoyas: sin condiciones y sin pedir nada a cambio.

      Has estado para mí en los peores momentos de mi vida. Y también en los peores de la tuya, cuando eras tú la que más necesitaba apoyo, seguiste ahí para mí.

      No sabes lo mucho que eso significa para mí.
    `,
  },
  {
    dia: 4,
    emoji: "🎵",
    titulo: "Nuestra canción",
    mensaje: `Ponte los audífonos, dale play y piensa en mí un ratico.`,
    enlace: { texto: "▶ Escuchar nuestra canción", url: "https://open.spotify.com/track/75ZohPJVqJOD8GUCZH94mk" },
  },
  {
    dia: 5,
    emoji: "🍿",
    titulo: "Noche de película",
    mensaje: `Y ni una sola queja. Prometido.`,
    vale: "Una noche de peli: tú escoges, yo pongo las crispetas.",
  },
  {
    dia: 6,
    emoji: "📸",
    titulo: "Cómo empezó todo",
    mensaje: `
      Nos conocimos en el colegio. Casi no hablábamos, pero yo siempre tenía presente quién eras.

      Después la vida se encargó de que nos conociéramos de verdad… y mira dónde estamos.
    `,
    foto: "fotos/dia06.jpg",
    pieFoto: "Una de nuestras primeras fotos 🤍",
  },
  {
    dia: 7,
    emoji: "🕯️",
    titulo: "Noche de velitas",
    mensaje: `
      Hoy es noche de velitas.

      Esta noche prendamos una juntos y pidamos un deseo. El mío ya lo sé: seguir a tu lado muchos diciembres más.
    `,
  },
  {
    dia: 8,
    emoji: "💆",
    titulo: "Para tus hombros",
    mensaje: `Has cargado con mucho este año. Déjame ayudarte un poquito.`,
    vale: "Un masaje de 20 minutos (ampliable si me lo pides bonito).",
  },
  {
    dia: 9,
    emoji: "🌟",
    titulo: "Gracias por quedarte",
    mensaje: `
      Sé que no siempre lo he hecho bien. Te he hecho pasar malos momentos y hubo veces en que no me porté como merecías.

      Y aun así, sigues aquí, a mi lado.

      Gracias por tu paciencia, por perdonarme y por creer en mí. Te prometo seguir esforzándome cada día para merecerte.
    `,
  },
  {
    dia: 10,
    emoji: "😍",
    titulo: "Tus ojos",
    mensaje: `
      Tengo que confesarte algo: tus ojos me fascinan.

      Podría quedarme mirándolos todo el día y nunca me cansaría.
    `,
  },
  {
    dia: 11,
    emoji: "🏍️",
    titulo: "Nuestra primera aventura",
    mensaje: `
      Este año hicimos nuestro primer viaje juntos: Guatavita, en nuestra motico.

      Ya estoy pensando en el siguiente. ¿A dónde quieres ir? Tú escoges, yo manejo.
    `,
    vale: "Un paseo en la motico al lugar que tú escojas.",
  },
  {
    dia: 12,
    emoji: "💃",
    titulo: "Bailemos",
    mensaje: `Aunque baile pésimo. Sobre todo porque bailo pésimo.`,
    vale: "Un baile en la cocina, con la canción que tú quieras.",
  },
  {
    dia: 13,
    emoji: "🌙",
    titulo: "Esta noche",
    mensaje: `
      Esta noche no hay celulares.

      Solo tú, yo y una conversación larga, como al principio.
    `,
  },
  {
    dia: 14,
    emoji: "🍣",
    titulo: "Noche de sushi (o ramen)",
    mensaje: `Si hay algo que nos une casi tanto como el amor, es el sushi. Y el ramen. 😄`,
    vale: "Una cita de sushi o ramen: tú escoges cuál, yo invito.",
  },
  {
    dia: 15,
    emoji: "💞",
    titulo: "Contigo nunca me falta amor",
    mensaje: `
      Me encanta tu forma de ser conmigo: amorosa, cariñosa, siempre pendiente de mí.

      Contigo nunca he sentido que me falte amor. Ni un solo día.
    `,
  },
  {
    dia: 16,
    emoji: "🙏",
    titulo: "¡Empiezan las novenas!",
    mensaje: `Villancicos, natilla, buñuelos… y nosotros juntos. Mi época favorita del año.`,
    vale: "Natilla y buñuelos para la novena, por mi cuenta.",
  },
  {
    dia: 17,
    emoji: "🌍",
    titulo: "Nuestros sueños",
    mensaje: `
      Yo tengo claros mis dos sueños más grandes: irnos a vivir juntos y conocer otro país contigo.

      Escribe en un papel tus deseos para el año que viene. Yo haré lo mismo y los leemos juntos en Año Nuevo.
    `,
  },
  {
    dia: 18,
    emoji: "🛋️",
    titulo: "Día libre",
    mensaje: `Tú descansas, yo me encargo. Sin culpas.`,
    vale: "Una tarde de descanso total: yo me encargo de todo.",
  },
  {
    dia: 19,
    emoji: "😜",
    titulo: "Misión: reírnos",
    mensaje: `
      Una de las cosas que más me gustan de nosotros: nos reímos de cualquier cosa.

      Y nadie en el mundo hace caras como tú. Nunca dejes de hacerlas.

      Tu misión de hoy es reírte mucho, y la mía es reírme contigo.
    `,
    foto: "fotos/dia19.jpg",
    pieFoto: "La reina de las caras 👑",
  },
  {
    dia: 20,
    emoji: "🌻",
    titulo: "Lo que más admiro de ti",
    mensaje: `
      La vida no siempre te la ha puesto fácil. Y aun así, siempre sigues adelante.

      Admiro tu fuerza, tu forma de levantarte y de seguir sonriendo a pesar de todo.

      Me llenas de orgullo, mi princesita.
    `,
  },
  {
    dia: 21,
    emoji: "🔎",
    titulo: "Una pista de tu regalo",
    mensaje: `
      No te voy a decir qué es, pero te dejo una pista:

      es pequeñito, pero guarda algo enorme. Y lo vas a poder llevar siempre cerca del corazón.
    `,
  },
  {
    dia: 22,
    emoji: "🤗",
    titulo: "Mi lugar favorito",
    mensaje: `Mi lugar favorito del mundo no es un sitio: es entre tus brazos.`,
    vale: "Un abrazo de esos largos, sin afán, de un minuto entero como mínimo.",
  },
  {
    dia: 23,
    emoji: "⏳",
    titulo: "1.407 días",
    mensaje: `
      Mañana es Nochebuena.

      Desde aquel 15 de febrero de 2023 llevamos 1.407 días juntos. No todos fueron fáciles, pero volvería a escogerte en cada uno de ellos.
    `,
  },
  {
    dia: 24,
    emoji: "🎁",
    titulo: "¡Feliz Nochebuena!",
    mensaje: `
      Llegaste a la última puerta, mi princesita. Gracias por abrir cada una conmigo.

      Sé que hay alguien que te hace muchísima falta, sobre todo en estas fechas: tu papá.

      Por eso escogí tu regalo pensando en él, para que lo lleves siempre contigo, cerca del corazón.

      Te amo hoy, mañana y en todas las navidades que nos queden. Ahora sí: tu regalo te está esperando.
    `,
  },
];
