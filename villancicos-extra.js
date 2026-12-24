// villancicos-extra.js — Villancicos adicionales (aquí puedes agregar los tuyos)
//
// FORMATO de cada villancico:
//   { id: "mi-villancico", titulo: "Mi Villancico", categoria: "Popular",
//     secciones: [ { tipo: "estrofa", texto: "Verso 1\nVerso 2" }, { tipo: "coro", texto: "Línea del coro" } ] }
//
// Los que tienen `secciones: []` aparecen en el cancionero como "Letra pendiente":
// toca "Pegar letra" dentro de la app para llenarlos, o pega aquí la letra.
// TIP: en la app, tras guardar una letra, el botón "Copiar código" te da este mismo bloque listo.
//
// El audio de cada uno se busca en ./audio/<id>.mp3 (si no existe, el reproductor se oculta).
// Después de editar este archivo, sube la versión en sw.js (CACHE_NAME).

export const VILLANCICOS_EXTRA = [
  /* ---- Tradicionales (dominio público) ---- */
  {
    id: "ande-la-marimorena",
    titulo: "Ande, Ande, Ande la Marimorena",
    categoria: "Tradicional",
    secciones: [
      { tipo: "estrofa", texto: "En el portal de Belén\nhay estrella, sol y luna,\nla Virgen y San José\ny el niño que está en la cuna." },
      { tipo: "coro", texto: "Ande, ande, ande, la marimorena,\nande, ande, ande, que es la Nochebuena." }
    ]
  },
  {
    id: "hacia-belen-va-una-burra",
    titulo: "Hacia Belén va una Burra",
    categoria: "Tradicional",
    secciones: [
      { tipo: "estrofa", texto: "Hacia Belén va una burra, rin, rin,\nyo me remendaba, yo me remendé,\nyo me eché un remiendo, yo me lo quité,\ncargada de chocolate." },
      { tipo: "estrofa", texto: "Lleva en su chocolatera, rin, rin,\nyo me remendaba, yo me remendé,\nyo me eché un remiendo, yo me lo quité,\nsu molinillo y su anafre." },
      { tipo: "coro", texto: "María, María, ven acá corriendo,\nque el chocolatillo se lo está comiendo." }
    ]
  },
  {
    id: "vamos-pastores-vamos",
    titulo: "Vamos, Pastores, Vamos",
    categoria: "Tradicional",
    secciones: [
      { tipo: "estrofa", texto: "Vamos, pastores, vamos,\nvamos a Belén,\na ver en ese niño\nla gloria del Edén." },
      { tipo: "estrofa", texto: "Ese precioso niño,\nyo me muero por él,\nsus ojitos me encantan,\nsu boquita también." }
    ]
  },

  /* ---- Letras pendientes: pégalas desde la app ("Pegar letra") ---- */
  { id: "el-nino-del-tambor", titulo: "El Niño del Tambor", categoria: "Popular", secciones: [] },
  { id: "mi-burrito-sabanero", titulo: "Mi Burrito Sabanero", categoria: "Popular", secciones: [] },
  { id: "feliz-navidad", titulo: "Feliz Navidad", categoria: "Popular", secciones: [] },
  { id: "ven-a-mi-casa-esta-navidad", titulo: "Ven a Mi Casa Esta Navidad", categoria: "Popular", secciones: [] },
  { id: "blanca-navidad", titulo: "Blanca Navidad", categoria: "Popular", secciones: [] },
  { id: "rodolfo-el-reno", titulo: "Rodolfo el Reno", categoria: "Popular", secciones: [] }
];

// Villancicos que NO se muestran (ids). Puedes quitar o agregar ids aquí,
// o generar este archivo desde la app: Cancionero → Respaldo → Copiar para GitHub.
export const VILLANCICOS_OCULTOS = [];
