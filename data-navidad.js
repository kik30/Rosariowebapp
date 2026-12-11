// data-navidad.js — Contenido navideño para la PWA "Rezando el Rosario"

export const NAVIDAD_DATA = {
  posada: {
    titulo: "Canto para Pedir Posada",
    subtitulo: "Tradición navideña mexicana",
    audio: "./audio/posada.mp3",
    instrucciones:
      "Un grupo permanece afuera con las velas y los peregrinos, y otro adentro de la casa. Al llegar al final, se abren las puertas y todos cantan juntos.",
    estrofas: [
      {
        rol: "afuera",
        etiqueta: "Afuera (Peregrinos)",
        texto:
          "En el nombre del cielo\nos pido posada,\npues no puede andar\nmi esposa amada."
      },
      {
        rol: "adentro",
        etiqueta: "Adentro (Caseros)",
        texto:
          "Aquí no es mesón,\nsigan adelante;\nyo no debo abrir,\nno sea algún tunante."
      },
      {
        rol: "afuera",
        etiqueta: "Afuera (Peregrinos)",
        texto:
          "No seas inhumano,\ntennos caridad,\nque el Dios de los cielos\nte lo premiará."
      },
      {
        rol: "adentro",
        etiqueta: "Adentro (Caseros)",
        texto:
          "Ya se pueden ir\ny no molestar,\nporque si me enfado\nos voy a apalear."
      },
      {
        rol: "afuera",
        etiqueta: "Afuera (Peregrinos)",
        texto:
          "Venimos rendidos\ndesde Nazaret;\nyo soy carpintero\nde nombre José."
      },
      {
        rol: "adentro",
        etiqueta: "Adentro (Caseros)",
        texto:
          "No me importa el nombre,\ndéjenme dormir,\npues que yo les digo\nque no hemos de abrir."
      },
      {
        rol: "afuera",
        etiqueta: "Afuera (Peregrinos)",
        texto:
          "Posada te pide,\namado casero,\npor solo una noche\nla Reina del Cielo."
      },
      {
        rol: "adentro",
        etiqueta: "Adentro (Caseros)",
        texto:
          "Pues si es una reina\nquien lo solicita,\n¿cómo es que de noche\nanda tan solita?"
      },
      {
        rol: "afuera",
        etiqueta: "Afuera (Peregrinos)",
        texto:
          "Mi esposa es María,\nes Reina del Cielo,\ny madre va a ser\ndel Divino Verbo."
      },
      {
        rol: "adentro",
        etiqueta: "Adentro (Caseros)",
        texto:
          "¿Eres tú, José?\n¿Tu esposa es María?\nEntren, peregrinos,\nno los conocía."
      },
      {
        rol: "afuera",
        etiqueta: "Afuera (Peregrinos)",
        texto:
          "Dios pague, señores,\nvuestra caridad,\ny que os colme el cielo\nde felicidad."
      },
      {
        rol: "adentro",
        etiqueta: "Adentro (Caseros)",
        texto:
          "¡Dichosa la casa\nque alberga este día\na la Virgen pura,\nla hermosa María!"
      },
      {
        rol: "todos",
        etiqueta: "Todos (Al abrir las puertas)",
        texto:
          "Entren, santos peregrinos, peregrinos,\nreciban este rincón,\nque aunque es pobre la morada, la morada,\nos la doy de corazón.\n\nCantemos con alegría, alegría,\ntodos al considerar\nque Jesús, José y María, y María,\nnos vinieron hoy a honrar."
      }
    ]
  },

  acostadaNino: {
    titulo: "Oración para Acostar al Niño Dios",
    subtitulo: "Nochebuena — 24 de diciembre",
    pasos: [
      "Reúnan a la familia alrededor del Nacimiento. Los padrinos o los niños de la casa toman al Niño Jesús entre sus manos.",
      "Mientras lo arrullan suavemente, se reza la siguiente oración:"
    ],
    oracion:
      "Señor Jesús, Niño recién nacido en el pesebre de Belén:\nHoy abrimos las puertas de nuestro hogar y de nuestro corazón para recibirte. Bendice a esta familia aquí reunida, danos salud, paz y unidad durante todo el año. Enséñanos a ser humildes como Tú, a amarnos unos a otros y a no olvidar nunca a quienes más nos necesitan.\nQuédate con nosotros, Niño Dios. Amén.",
    notaFinal:
      "Al terminar la oración, se coloca al Niño en el pesebre mientras todos cantan «A la Rorro Niño» y se dan un abrazo de paz."
  },

  villancicos: [
    {
      id: "noche-de-paz",
      audio: "./audio/noche-de-paz.mp3",
      titulo: "Noche de Paz",
      categoria: "Clásico",
      secciones: [
        {
          tipo: "estrofa",
          texto:
            "Noche de paz, noche de amor,\ntodo duerme en derredor.\nEntre los astros que esparcen su luz,\nbella anunciando al niñito Jesús,\nbrilla la estrella de paz,\nbrilla la estrella de paz."
        },
        {
          tipo: "estrofa",
          texto:
            "Noche de paz, noche de amor,\noye humilde el fiel pastor\ncoros celestes que anuncian salud,\ngracias y glorias en gran plenitud,\npor nuestro buen Redentor,\npor nuestro buen Redentor."
        },
        {
          tipo: "estrofa",
          texto:
            "Noche de paz, noche de amor,\nved qué bello resplandor\nluce en el rostro del Niño Jesús,\nen el pesebre, del mundo la luz,\nastro de eterno fulgor,\nastro de eterno fulgor."
        }
      ]
    },
    {
      id: "campana-sobre-campana",
      audio: "./audio/campana-sobre-campana.mp3",
      titulo: "Campana sobre Campana",
      categoria: "Clásico",
      secciones: [
        {
          tipo: "estrofa",
          texto:
            "Campana sobre campana,\ny sobre campana una,\nasómate a la ventana,\nverás al Niño en la cuna."
        },
        {
          tipo: "coro",
          texto:
            "Belén, campanas de Belén,\nque los ángeles tocan,\n¿qué nueva me traéis?"
        },
        {
          tipo: "estrofa",
          texto:
            "Recogido tu rebaño\n¿a dónde vas pastorcito?\nVoy a llevar al portal\nrequesón, manteca y vino."
        },
        {
          tipo: "coro",
          texto:
            "Belén, campanas de Belén,\nque los ángeles tocan,\n¿qué nueva me traéis?"
        },
        {
          tipo: "estrofa",
          texto:
            "Campana sobre campana,\ny sobre campana dos,\nasómate a esa ventana,\nporque está naciendo Dios."
        },
        {
          tipo: "coro",
          texto:
            "Belén, campanas de Belén,\nque los ángeles tocan,\n¿qué nueva me traéis?"
        },
        {
          tipo: "estrofa",
          texto:
            "Caminando a medianoche\n¿dónde caminas pastor?\nLe llevo al Niño que nace\ncomo a Dios mi corazón."
        },
        {
          tipo: "coro",
          texto:
            "Belén, campanas de Belén,\nque los ángeles tocan,\n¿qué nueva me traéis?"
        }
      ]
    },
    {
      id: "los-peces-en-el-rio",
      audio: "./audio/los-peces-en-el-rio.mp3",
      titulo: "Los Peces en el Río",
      categoria: "Clásico",
      secciones: [
        {
          tipo: "estrofa",
          texto:
            "La Virgen se está peinando\nentre cortina y cortina,\nlos cabellos son de oro\ny el peine de plata fina."
        },
        {
          tipo: "coro",
          texto:
            "Pero mira cómo beben\nlos peces en el río,\npero mira cómo beben\npor ver al Dios nacido.\nBeben y beben y vuelven a beber,\nlos peces en el río\npor ver a Dios nacer."
        },
        {
          tipo: "estrofa",
          texto:
            "La Virgen está lavando\ny tendiendo en el romero,\nlos pajaritos cantando\ny el romero floreciendo."
        },
        {
          tipo: "coro",
          texto:
            "Pero mira cómo beben\nlos peces en el río,\npero mira cómo beben\npor ver al Dios nacido.\nBeben y beben y vuelven a beber,\nlos peces en el río\npor ver a Dios nacer."
        },
        {
          tipo: "estrofa",
          texto:
            "La Virgen se está lavando\ncon un poco de jabón,\nse le picaron las manos,\nmanos de mi corazón."
        },
        {
          tipo: "coro",
          texto:
            "Pero mira cómo beben\nlos peces en el río,\npero mira cómo beben\npor ver al Dios nacido.\nBeben y beben y vuelven a beber,\nlos peces en el río\npor ver a Dios nacer."
        }
      ]
    },
    {
      id: "arre-borriquito",
      audio: "./audio/arre-borriquito.mp3",
      titulo: "Arre Borriquito",
      categoria: "Alegre",
      secciones: [
        {
          tipo: "estrofa",
          texto:
            "Tengo puesto un nacimiento\nen un rincón de mi casa,\ncon pastores y pastoras\ny un palacio en la montaña.\nAllí vive el rey Herodes,\nallí viven sus soldados,\ntodos están esperando\nque lleguen los Reyes Magos."
        },
        {
          tipo: "coro",
          texto:
            "Arre borriquito, arre burro arre,\nanda más deprisa que llegamos tarde.\nArre borriquito, vamos a Belén,\nque mañana es fiesta y al otro también."
        },
        {
          tipo: "estrofa",
          texto:
            "En el cielo hay una estrella\nque a los Reyes Magos guía\nhacia Belén para ver\na Dios, hijo de María.\nCuando pasan los monarcas\nsale la gente al camino,\ny alegres se van con ellos\npara ver al tierno Niño."
        },
        {
          tipo: "coro",
          texto:
            "Arre borriquito, arre burro arre,\nanda más deprisa que llegamos tarde.\nArre borriquito, vamos a Belén,\nque mañana es fiesta y al otro también."
        }
      ]
    },
    {
      id: "a-la-rorro-nino",
      audio: "./audio/a-la-rorro-nino.mp3",
      titulo: "A la Rorro Niño",
      categoria: "Arrullo",
      secciones: [
        {
          tipo: "coro",
          texto:
            "A la rorro niño,\na la rorro ro,\nque viniste al mundo\nsolo por mi amor."
        },
        {
          tipo: "estrofa",
          texto:
            "Esos tus ojitos\nya los vas cerrando,\npero estás mirando\ntodos mis delitos."
        },
        {
          tipo: "coro",
          texto:
            "A la rorro niño,\na la rorro ro,\nque viniste al mundo\nsolo por mi amor."
        },
        {
          tipo: "estrofa",
          texto:
            "Las lágrimas tiernas\nson prueba que me amas,\npues padeces penas\nniñito de mi alma."
        },
        {
          tipo: "coro",
          texto:
            "A la rorro niño,\na la rorro ro,\nque viniste al mundo\nsolo por mi amor."
        },
        {
          tipo: "estrofa",
          texto:
            "Por cuna te ofrezco\nmi fiel corazón,\nmas no lo merezco\ny te pido perdón."
        },
        {
          tipo: "coro",
          texto:
            "A la rorro niño,\na la rorro ro,\nque viniste al mundo\nsolo por mi amor."
        },
        {
          tipo: "estrofa",
          texto:
            "No hagas pucheritos,\nduerme padre amado,\nque mi cruel pecado\nte causa aflicción."
        },
        {
          tipo: "coro",
          texto:
            "A la rorro niño,\na la rorro ro,\nque viniste al mundo\nsolo por mi amor."
        }
      ]
    },
    {
      id: "venid-fieles-todos",
      audio: "./audio/venid-fieles-todos.mp3",
      titulo: "Venid, Fieles Todos (Adeste Fideles)",
      categoria: "Solemne",
      secciones: [
        {
          tipo: "estrofa",
          texto:
            "Venid, fieles todos, a Belén marchemos,\nde gozo triunfantes, henchidos de amor,\ny al Rey de los cielos contemplar podremos."
        },
        {
          tipo: "coro",
          texto:
            "Venid, adoremos,\nvenid, adoremos,\nvenid, adoremos a Cristo el Señor."
        },
        {
          tipo: "estrofa",
          texto:
            "En pobre pesebre yace reclinado,\nal hombre ofreciendo eternal salvación,\nel Santo Mesías, el Verbo humanado."
        },
        {
          tipo: "coro",
          texto:
            "Venid, adoremos,\nvenid, adoremos,\nvenid, adoremos a Cristo el Señor."
        },
        {
          tipo: "estrofa",
          texto:
            "Cantad jubilosas, célicas criaturas,\nresuenen los cielos con vuestra canción:\n¡Al Dios bondadoso gloria en las alturas!"
        },
        {
          tipo: "coro",
          texto:
            "Venid, adoremos,\nvenid, adoremos,\nvenid, adoremos a Cristo el Señor."
        }
      ]
    },
    {
      id: "dale-dale-dale",
      audio: "./audio/dale-dale-dale.mp3",
      titulo: "Dale, Dale, Dale (Piñata)",
      categoria: "Posadas",
      secciones: [
        {
          tipo: "coro",
          texto:
            "Dale, dale, dale,\nno pierdas el tino,\nporque si lo pierdes\npierdes el camino."
        },
        {
          tipo: "estrofa",
          texto:
            "Ya le diste una,\nya le diste dos,\nya le diste tres\ny tu tiempo se acabó."
        },
        {
          tipo: "estrofa",
          texto:
            "No quiero oro,\nni quiero plata,\nyo lo que quiero\nes quebrar la piñata."
        },
        {
          tipo: "estrofa",
          texto:
            "Ándale Juana, no te dilates\ncon la canasta de los cacahuates.\nÁndale Pepe, sal del rincón\ncon la canasta de la colación."
        }
      ]
    }
  ]
};
