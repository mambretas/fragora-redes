// Reels diarios añadidos el 11 de diciembre de 2026: Ed pide como mínimo un reel cada día.
// Lunes 14 misión y visión, miércoles 16 valores, jueves 17 lo que no se ve, viernes 18 para quién es, domingo 20 los diez minutos antes de la sesión.
const XF = 0.45, O = 0.5, LEAD = 0.15;
function scenes(cards, starts, voiceEnd, tail = 1.8) {
  const st = starts.map((v, i) => (i === 0 ? 0 : O + v - LEAD));
  return cards.map((c, i) => ({ ...c, dur: i < cards.length - 1 ? st[i + 1] - st[i] + XF : O + voiceEnd + tail - st[i] }));
}
module.exports = {
  r14: scenes([
    { type: "card", theme: "petroleo", label: "Quiénes somos", title: "Esto es lo que queremos hacer" },
    { type: "card", theme: "arena", label: "Nuestra misión", title: "Ocuparnos de todo lo que rodea a la sesión" },
    { type: "card", theme: "claro", label: "Nuestra misión", title: "Para que tu tiempo vuelva a tus pacientes o a ti" },
    { type: "card", theme: "petroleo", label: "Nuestra visión", title: "La herramienta que una psicóloga le recomienda a otra" },
    { type: "outro", line: "Pide acceso en fragora.health/preacceso" },
  ], [0, 2.0, 4.92, 7.96, 11.4], 13.92),
  r16: scenes([
    { type: "card", theme: "petroleo", label: "Lo que nos mueve", title: "Tres cosas que nos mueven" },
    { type: "card", theme: "arena", label: "Lo que nos mueve", title: "Privacidad sin atajos", sub: "Te contamos qué pasa con cada nota y quién puede verla." },
    { type: "card", theme: "claro", label: "Lo que nos mueve", title: "Hacerlo fácil", sub: "Pocas pantallas y nada que aprender a base de manuales." },
    { type: "card", theme: "petroleo", label: "Lo que nos mueve", title: "Tú tienes el control", sub: "frágora recuerda, ordena y propone. Quien decide eres tú." },
    { type: "outro", line: "Pide acceso en fragora.health/preacceso" },
  ], [0, 1.92, 7.12, 11.84, 18.4], 20.88),
  r17b: scenes([
    { type: "card", theme: "petroleo", label: "Fuera de sesión", title: "Hay una parte de la consulta que no se ve" },
    { type: "card", theme: "arena", label: "Fuera de sesión", title: "Confirmar citas, cobrar, hacer facturas, pasar las notas a limpio" },
    { type: "card", theme: "claro", label: "Fuera de sesión", title: "Horas fuera de sesión que nadie ve" },
    { type: "card", theme: "petroleo", label: "Quiénes somos", title: "frágora se ocupa de todo eso", sub: "Tú pones el conocimiento." },
    { type: "outro", line: "Pide acceso en fragora.health/preacceso" },
  ], [0, 2.64, 7.36, 10.16, 14.13], 16.64),
  r18: scenes([
    { type: "card", theme: "petroleo", label: "Si pasas consulta", title: "¿Para quién es frágora?" },
    { type: "card", theme: "arena", label: "Si pasas consulta", title: "Para quien pasa consulta por cuenta propia", sub: "Presencial, online o mixta." },
    { type: "card", theme: "claro", label: "Si pasas consulta", title: "Para quien está abriendo consulta", sub: "Y quiere empezar ordenada." },
    { type: "card", theme: "petroleo", label: "Si pasas consulta", title: "Para quien ya tiene años de notas", sub: "Y no quiere empezar de cero." },
    { type: "outro", line: "Si te reconoces, pide acceso en fragora.health/preacceso" },
  ], [0, 1.52, 6.32, 9.6, 13.48], 17.12),
  r20: scenes([
    { type: "card", theme: "petroleo", label: "Antes de la sesión", title: "Faltan diez minutos para tu próxima sesión" },
    { type: "card", theme: "arena", label: "Antes de la sesión", title: "Ese rato es para tu paciente", sub: "Para releer lo que quedó abierto y entrar con calma." },
    { type: "card", theme: "claro", label: "Antes de la sesión", title: "La agenda, los cobros y las facturas, que los lleve frágora" },
    { type: "outro", line: "Pide acceso en fragora.health/preacceso" },
  ], [0, 2.68, 7.8, 11.8], 14.32),
};
