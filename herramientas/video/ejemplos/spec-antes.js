module.exports = { scenes: [
  { type: "card", theme: "petroleo", dur: 3.0, label: "Antes de entrar", title: "Faltan diez minutos para tu próxima sesión." },
  { type: "screen", theme: "claro", device: "desktop", src: "raw/v1-desk.mp4", srcW: 1440, srcH: 900,
    segments: [[0.3, 6.2, 1.25], [9.3, 14.3, 1.25], [14.3, 31.0, 5], [31.0, 40.6, 1.3], [44.4, 55.0, 1.2]], hold: 0.5,
    captions: [
      { t: 0, label: "Tu día", text: "Lucía es tu siguiente sesión." },
      { t: 4.6, label: "Su ficha", text: "Abres su ficha y preparas la sesión." },
      { t: 8.4, label: "Preparar con IA", text: "Lee sus notas y te propone un guion." },
      { t: 12.1, label: "El borrador", text: "Cambios recientes, preguntas y lagunas, con sus fuentes." },
      { t: 19.5, label: "A la hora", text: "Desde Gestión entras a la sala con un clic." },
    ],
    camera: [
      { t: 0, x: .45, y: .45, z: 1.35 }, { t: 2.6, x: .45, y: .62, z: 1.45 }, { t: 4.5, x: .45, y: .62, z: 1.45 },
      { t: 4.8, x: .5, y: .3, z: 1.3 }, { t: 7.0, x: .54, y: .35, z: 1.2 }, { t: 11.8, x: .54, y: .4, z: 1.2 },
      { t: 12.1, x: .52, y: .55, z: 1.25 }, { t: 17.3, x: .52, y: .55, z: 1.25 }, { t: 18.8, x: .56, y: .75, z: 1.3 },
      { t: 19.5, x: .45, y: .5, z: 1.35 }, { t: 23.3, x: .5, y: .6, z: 1.4 }, { t: 24.6, x: .84, y: .5, z: 1.75 },
    ] },
  { type: "screen", theme: "arena", device: "phone", src: "raw/v1-mob.mp4", segments: [[0.3, 4.5, 1]], hold: 0.6,
    captions: [
      { t: 0, label: "En su móvil", text: "Lucía tiene el botón para entrar en su espacio." },
      { t: 3.3, label: "Un toque", text: "Y entra a la sesión, sin instalar nada." },
    ] },
  { type: "outro", dur: 4.2, line: "Llegas a cada sesión con el hilo en la mano." },
] };
