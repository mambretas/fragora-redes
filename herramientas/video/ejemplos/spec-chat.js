module.exports = { scenes: [
  { type: "card", theme: "petroleo", dur: 3.0, label: "Pregúntale a sus notas", title: "Faltan diez minutos y te surge una duda." },
  { type: "screen", theme: "claro", device: "desktop", src: "raw/chat.mp4", segments: [[0.3, 10.9, 1], [10.9, 18.6, 4], [18.6, 27.2, 1]], hold: 0.6,
    captions: [
      { t: 0, label: "Su ficha", text: "Abres la ficha de Lucía." },
      { t: 3.6, label: "Tu pregunta", text: "Preguntas como se lo preguntarías a un colega." },
      { t: 12.4, label: "La respuesta", text: "Te contesta con lo que escribiste tú en sus notas." },
      { t: 17.4, label: "Las fuentes", text: "Y te enseña de qué nota sale cada dato." },
    ],
    camera: [{ t: 0, x: .42, y: .55, z: 1.7 }, { t: 2.4, x: .42, y: .45, z: 1.7 }, { t: 4.4, x: .5, y: .78, z: 1.85 }, { t: 10.6, x: .5, y: .78, z: 1.85 }, { t: 12.2, x: .556, y: .38, z: 1.72 }, { t: 17.2, x: .556, y: .38, z: 1.72 }, { t: 18.4, x: .556, y: .45, z: 1.72 }] },
  { type: "outro", dur: 4.6, line: "Tus notas, ordenadas para cuando las necesitas." },
] };
