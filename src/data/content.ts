export const site = {
  title: 'Rebobinar: Cintas de Pesadilla',
  shortTitle: 'Rebobinar',
  version: '1.0',
  date: 'Diciembre 2026',
  team: [
    'Iris Calizaya Condori',
    'Mathias Adrian Pedraza Meyer',
    'Juan Marcos Sirpa Canqui',
  ],
  repo: 'https://github.com/JUANMARC123/rebobinar-cintas-de-pesadilla',
  pagesUrl: 'https://juanmarc123.github.io/rebobinar-cintas-de-pesadilla/',
  gameUrl: './game/index.html',
  trailerUrl: './media/trailer.mp4',
  introUrl: './media/intro.mp4',
  gddVersion: '1.1',
  gddHighConceptVersion: '1.0',
  gddUrl: './docs/Rebobinar_Game_Design_Document.pdf',
  gddHighConceptUrl: './docs/GDD_Rebobinar_v1.0.pdf',
  // Se rellena con el asset del release cuando el .exe esté compilado.
  downloadUrl: '',
  releasesUrl: 'https://github.com/JUANMARC123/rebobinar-cintas-de-pesadilla/releases',
}

export const navLinks = [
  { href: '#jugar', label: 'Jugar' },
  { href: '#trailer', label: 'Tráiler' },
  { href: '#descargar', label: 'Descargar' },
  { href: '#gdd', label: 'GDD' },
]

export const controls = [
  { keys: ['W', 'A', 'S', 'D'], label: 'Moverse', detail: 'También con las flechas' },
  { keys: ['SHIFT'], label: 'Correr', detail: 'Consume estamina' },
  { keys: ['E'], label: 'Recoger / interactuar', detail: 'Cintas, fusibles, pilas y botiquines' },
  { keys: ['F'], label: 'Linterna', detail: 'Consume batería y congela a La Estática' },
  { keys: ['H'], label: 'Botiquín', detail: 'Recupera vida' },
  { keys: ['M'], label: 'Mapa', detail: 'Casa o cinta actual' },
  { keys: ['I'], label: 'Inventario', detail: 'Solo en la casa' },
  { keys: ['CLIC'], label: 'Disparar', detail: 'Solo en El Origen' },
  { keys: ['R'], label: 'Rebobinar', detail: 'Una vez por intento en El Origen' },
]

export const tapes = [
  {
    id: '01',
    title: 'El Pasillo',
    location: 'Clínica psiquiátrica abandonada',
    objective: 'Recoge los cuatro fusibles y reactiva el ascensor.',
    threat: 'La Estática',
    detail: 'Dos apariciones te persiguen. La linterna las congela durante 5 segundos.',
    image: './media/trailer-pasillo.webp',
    alt: 'Alex ilumina a La Estática en el pasillo de la clínica',
    accent: 'crt',
  },
  {
    id: '02',
    title: 'El Origen',
    location: 'Casona en ruinas',
    objective: 'Lleva las cinco cintas a sus consolas CRT.',
    threat: 'Acechadores y Guardianes',
    detail: 'Oleadas de enemigos rápidos y pesados. Rebobina una vez por intento.',
    image: './media/trailer-origen.webp',
    alt: 'Alex frente al círculo rojo y un acechador en El Origen',
    accent: 'red',
  },
]

export const cards = [
  {
    n: '01',
    title: 'Encargo de catalogación',
    location: 'Comedor',
    text: 'Explica el trabajo de Alex y la orden de revisar cada cinta antes de destruirla.',
  },
  {
    n: '02',
    title: 'Diario Clínico · 1994',
    location: 'Biblioteca',
    text: 'Vance propone separar el trauma del paciente mediante grabaciones en VHS.',
  },
  {
    n: '03',
    title: 'Expediente #04 — La Estática',
    location: 'Sala, al volver de El Pasillo',
    text: 'Documenta la pérdida de identidad de los pacientes y su reacción a la luz.',
  },
  {
    n: '04',
    title: 'Clausura de la clínica',
    location: 'Dormitorio, tras El Pasillo',
    text: 'Vance cuenta cómo ocultó las cintas en la casona después del cierre.',
  },
  {
    n: '05',
    title: 'Advertencia: El Origen',
    location: 'Junto a la segunda cinta',
    text: 'Explica que las consolas CRT sirven para sellar la brecha.',
  },
  {
    n: '06',
    title: 'Última voluntad de Julián',
    location: 'Junto al televisor, tras El Origen',
    text: 'Vance admite que las sesiones abiertas lo mantuvieron atado a la casa.',
  },
]

export const gallery = [
  {
    src: './media/gallery-01.webp',
    alt: 'Televisor CRT con la palabra PLAY sobre una mesa llena de cintas VHS',
    caption: 'La cinta empieza con PLAY',
    time: '00:00',
  },
  {
    src: './media/gallery-02.webp',
    alt: 'Alex en el salón de la casona, frente al televisor CRT y la alfombra',
    caption: 'La casa conecta las dos cintas',
    time: '00:13',
  },
  {
    src: './media/gallery-03.webp',
    alt: 'La Estática iluminada por la linterna en una habitación de la clínica',
    caption: 'La linterna detiene a La Estática',
    time: '00:26',
  },
  {
    src: './media/gallery-04.webp',
    alt: 'Alex frente al círculo rojo y un guardián en El Origen',
    caption: 'El Origen: el círculo y sus guardianes',
    time: '00:28',
  },
  {
    src: './media/gallery-05.webp',
    alt: 'Pantalla de El Origen con el mensaje SEÑAL PERDIDA en rojo',
    caption: 'La señal se pierde',
    time: '00:30',
  },
]

export const trailerChapters = [
  { time: 0, code: '00:00', label: 'La cinta' },
  { time: 10, code: '00:10', label: 'La casa' },
  { time: 14, code: '00:14', label: 'El Pasillo' },
  { time: 19, code: '00:19', label: 'El Origen' },
  { time: 30, code: '00:30', label: 'Señal perdida' },
]
