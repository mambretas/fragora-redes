// Reels de texto y voz de la semana del 14 al 20 de diciembre de 2026.
// Cada escena entra cuando Nerea empieza su frase. O = retardo de la voz sobre el vídeo.
const XF = 0.45, O = 0.5, LEAD = 0.15;
function scenes(cards, starts, voiceEnd, tail = 1.8) {
  const st = starts.map((v, i) => (i === 0 ? 0 : O + v - LEAD));
  return cards.map((c, i) => ({ ...c, dur: i < cards.length - 1 ? st[i + 1] - st[i] + XF : O + voiceEnd + tail - st[i] }));
}
module.exports = {
  r15: scenes([
    { type: "card", theme: "petroleo", label: "Quiénes somos", title: "¿De dónde sale frágora?" },
    { type: "card", theme: "arena", label: "Quiénes somos", title: "Nació dentro de una consulta de psicología" },
    { type: "card", theme: "claro", label: "Quiénes somos", title: "Cada función empezó siendo algo que costaba en su día a día" },
    { type: "outro", line: "Pide acceso en fragora.health/preacceso" },
  ], [0, 1.92, 4.64, 8.56], 11.28),
  r17: scenes([
    { type: "card", theme: "petroleo", label: "Quiénes somos", title: "Quien pasa consulta maneja muchísima información" },
    { type: "card", theme: "arena", label: "Quiénes somos", title: "La de cada paciente, y la de su propia consulta" },
    { type: "card", theme: "claro", label: "Quiénes somos", title: "Agenda, cobros, facturas, mensajes", sub: "Todo eso pide tiempo." },
    { type: "card", theme: "petroleo", label: "Quiénes somos", title: "frágora nace dentro de una consulta para ocuparse de todo eso" },
    { type: "outro", line: "Tú pones el conocimiento. Pide acceso en fragora.health/preacceso" },
  ], [0, 3.28, 6.24, 11.6, 15.6], 19.92),
  r19: scenes([
    { type: "card", theme: "petroleo", label: "Lo que viene", title: "Ya sabes quiénes somos" },
    { type: "card", theme: "arena", label: "Lo que viene", title: "Desde el lunes, cada día una parte de frágora", sub: "La agenda, el espacio del paciente, los cobros, la videollamada, las notas." },
    { type: "card", theme: "claro", label: "Lo que viene", title: "Y el problema que resuelve cada una" },
    { type: "outro", line: "Síguenos, o pide acceso en fragora.health/preacceso" },
  ], [0, 1.76, 10.52, 12.88], 16.08),
};
