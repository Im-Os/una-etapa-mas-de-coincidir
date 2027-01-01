// ─────────────────────────────────────────────────────────────
//  Configuración de «Un año más de coincidir»
//
//  FOTOS: cada foto vive en "fotos/" en tres tamaños
//  (nombre-480.webp, nombre-1080.webp y nombre-1080.jpg).
//  Aquí solo se escribe el nombre base, sin tamaño ni extensión.
//
//  Para corregir una fecha o un texto, cambia "fecha" o "texto"
//  y guarda. El orden de la lista es el orden en que aparecen.
// ─────────────────────────────────────────────────────────────
window.ARCHIVO = {
  // ROLLO 01 · la cinta completa, en orden.
  //  - tipo "escena": tarjeta de texto que abre cada etapa.
  //  - tipo "foto": foto con su fecha y su texto.
  rollo: [
    { tipo: "escena", anio: 2024, tono: "", titulo: "casi tres años", texto: "desde que nos conocimos." },
    { tipo: "foto", anio: 2024, foto: "fotos/2024-04-18-salon", fecha: "18 abr 2024", texto: "", alt: "Selfie en el salón: Os con el pulgar arriba y Nicole sonriendo detrás" },
    { tipo: "foto", anio: 2024, foto: "fotos/2024-08-primeras-fotos", fecha: "ago 2024", texto: "nuestras primeras fotos juntos", alt: "Selfie de Nicole en clase con Os atrás" },
    { tipo: "escena", anio: 2024, tono: "warm", titulo: "cerca", texto: "etapas en las que coincidíamos seguido." },
    { tipo: "foto", anio: 2024, foto: "fotos/2024-09-17-primera-salida", fecha: "17 sep 2024", texto: "primera salida juntos", alt: "Nicole y Os en el coche, él con lentes de sol" },
    { tipo: "foto", anio: 2024, foto: "fotos/2024-10-segundo-semestre", fecha: "oct 2024", texto: "segundo semestre juntos", alt: "Nicole sacando la lengua y Os sentado en su banca del salón" },
    { tipo: "foto", anio: 2024, foto: "fotos/2024-10-comida", fecha: "oct 2024", texto: "cuando compartíamos el tiempo que podíamos juntos", alt: "Os y Nicole comiendo en una mesa de mantel a cuadros" },
    { tipo: "escena", anio: 2025, tono: "far", titulo: "lejos", texto: "otras en las que la distancia y las circunstancias nos dejaban poco para compartir." },
    { tipo: "foto", anio: 2025, foto: "fotos/2025-09-reencuentro", fecha: "sep 2025", texto: "reencuentro después de no hablar todo un semestre", alt: "Selfie de Nicole y Os con filtro de flores" },
    { tipo: "foto", anio: 2025, foto: "fotos/2025-10-cercania", fecha: "oct 2025", texto: "recuperando la cercanía", alt: "Nicole y Os riéndose a carcajadas en el coche" },
    { tipo: "foto", anio: 2025, foto: "fotos/2025-11-gimnasio", fecha: "nov 2025", texto: "primera vez juntos en el gimnasio", alt: "Nicole y Os en el espejo del gimnasio" },
    { tipo: "escena", anio: 2026, tono: "warm", titulo: "2026", texto: "el año en que todo se volvió mucho más cercano." },
    { tipo: "foto", anio: 2026, foto: "fotos/2026-03-manejar", fecha: "mar 2026", texto: "cuando te estaba enseñando a manejar por primera vez", alt: "Nicole al volante del Golf" },
    { tipo: "foto", anio: 2026, foto: "fotos/2026-03-iphone", fecha: "mar 2026", texto: "cuando compramos tu primer iPhone Pro", alt: "Nicole sonriendo con su iPhone nuevo" },
    { tipo: "escena", anio: 2026, tono: "gold", titulo: "casi diario", texto: "todos los días que se pudo, juntos." },
    { tipo: "foto", anio: 2026, foto: "fotos/2026-11-12-platica", fecha: "12 nov 2026", texto: "una plática larga", alt: "Dos cafés y conchas en una mesa de noche" },
    { tipo: "foto", anio: 2026, foto: "fotos/2026-11-20-logro", fecha: "20 nov 2026", texto: "nuestro primer logro oficial como equipo", alt: "Selfie del equipo con sus medallas" },
    { tipo: "foto", anio: 2026, foto: "fotos/2026-11-20-gokart", fecha: "20 nov 2026", texto: "cumplimos tu sueño de ir a Gokartmania a correr como en la Fórmula 1 (te gané, por cierto)", alt: "Os y Nicole con cascos en la pista de go-karts" },
    { tipo: "foto", anio: 2026, foto: "fotos/2026-11-25-vibe-coders", fecha: "25 nov 2026", texto: "nuestro primer día como vibe coders, freelancers y emprendedores", alt: "Os y Nicole en un café junto a una luna iluminada" },
    { tipo: "foto", anio: 2026, foto: "fotos/2026-11-27-stickers", fecha: "27 nov 2026", texto: "haciendo realidad nuestros sueños de emprendedores", alt: "Hoja de stickers NFC de Toki sostenida dentro del coche" },
    { tipo: "foto", anio: 2026, foto: "fotos/2026-12-16-sala", fecha: "16 dic 2026", texto: "uno de los días más especiales del año, el estreno de Doomsday", alt: "Os y Nicole sonriendo juntos en la sala llena del cine", enlace: "#estreno" },
    { tipo: "foto", anio: 2026, foto: "fotos/2026-12-28-espejo", fecha: "28 dic 2026", texto: "nuestra última date del año,", alt: "Selfie de Nicole y Os en un espejo redondo" },
    { tipo: "foto", anio: 2026, foto: "fotos/2026-12-28-cena", fecha: "28 dic 2026", texto: "y una de las más bonitas de todas.", alt: "Mesa con pizza, lasaña, pasta y dos copas, con una corona navideña al fondo" }
  ],

  // 4 polaroids de «lo cotidiano», en este orden:
  // las comidas · las salidas · las pláticas de horas · los proyectos
  // "pos" mueve el encuadre (horizontal vertical).
  cotidiano: [
    { foto: "fotos/2024-10-comida", pos: "50% 50%" },
    { foto: "fotos/2026-11-20-gokart", pos: "50% 38%" },
    { foto: "fotos/2026-11-12-platica", pos: "50% 62%" },
    { foto: "fotos/2026-11-27-stickers", pos: "50% 58%" }
  ],

  // Fotos EXTRA de la noche de estreno (las principales ya están en la página).
  marvel: [],

  // Canción (Spotify). No hace falta cambiarla.
  spotifyTrack: "5TD9DWILo3k2FG7GmxyXML"
};
