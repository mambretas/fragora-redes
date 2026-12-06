module.exports = { scenes: [
  { type: "card", theme: "petroleo", dur: 3.0, label: "Lo que hace tu paciente", title: "Lucía quiere cita para la semana que viene." },
  { type: "screen", theme: "arena", device: "phone", src: "raw/paciente.mp4", segments: [[0.4, 9.2, 1.5], [9.2, 14.6, 1.2], [14.6, 21.7, 1.5]], hold: 0.4,
    captions: [
      { t: 0, label: "Desde su móvil", text: "Lucía entra en su espacio." },
      { t: 1.9, label: "Cómo y qué", text: "Elige la modalidad y el tipo de sesión." },
      { t: 5.7, label: "Tus huecos", text: "Solo ve las horas que tienes libres." },
      { t: 10.2, label: "Sin escribirte", text: "Y confirma la cita en dos toques." },
    ] },
  { type: "screen", theme: "claro", device: "desktop", src: "raw/agenda.mp4", srcW: 1440, srcH: 900, segments: [[0.6, 5.3, 1.2], [5.3, 8.4, 1.3], [8.4, 14.5, 1.8], [14.5, 18.7, 1.1]], hold: 0.3,
    captions: [
      { t: 0, label: "En tu ordenador", text: "Te llega el aviso al momento." },
      { t: 6.3, label: "Tu agenda", text: "Y la cita ya está en su sitio, sin que hagas nada." },
    ],
    camera: [{ t: 0, x: .45, y: .45, z: 1.7 }, { t: 1.0, x: .55, y: .35, z: 1.7 }, { t: 2.1, x: .75, y: .32, z: 1.9 }, { t: 5.8, x: .75, y: .32, z: 1.9 }, { t: 6.9, x: .41, y: .5, z: 1.7 }, { t: 12.8, x: .38, y: .56, z: 1.95 }] },
  { type: "outro", dur: 3.2, line: "Menos mensajes para cuadrar citas." },
] };
