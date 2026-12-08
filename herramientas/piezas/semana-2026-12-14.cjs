// Piezas fijas de la semana del 14 al 20 de diciembre de 2026, con el kit de marca.
// Textos: pestaña «Semana del 14 al 20 dic» del documento de estrategia, aprobada por Ed el 9 de diciembre.
// Uso: KIT=/ruta/a/fulcrum/marketing-site/social node herramientas/piezas/semana-2026-12-14.cjs
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const KIT = process.env.KIT || path.resolve(__dirname, "../../../fulcrum/marketing-site/social");
const { render, THEMES } = require(path.join(KIT, "kit-base.cjs"));
const kit = require(path.join(KIT, "kit-por-red.cjs"));
kit.pieces.length = 0; // solo las piezas de esta semana

const OUT = path.resolve(__dirname, "../../2026-12");
const IG = "instagram";
const LI = "linkedin";
const t = (name) => kit.T(name);
const P = t("petroleo"), A = t("arena"), CL = t("claro");

// ---------- Pieza 1: qué es frágora (5 páginas) ----------
const p1 = `${IG}/p1-que-es-fragora`;
kit.cover(`${p1}/01.png`, P, { lab: "Para quien pasa consulta por cuenta propia", title: "Qué es frágora" });
kit.inner(`${p1}/02.png`, CL, { title: "Lo que escribes, a mano", body: "Guarda las notas de cada paciente y las agrupa por temas. Preguntas a su historial y te dice en qué nota está lo que buscas." });
kit.inner(`${p1}/03.png`, A, { title: "La gestión, resuelta", body: "Agenda, enlaces de reserva, recordatorios, cobros y facturas. Sin cuadrar citas por WhatsApp ni hojas de cálculo." });
kit.inner(`${p1}/04.png`, CL, { title: "Un espacio para tus pacientes", body: "Entran desde el móvil con un PIN, sin instalar nada. Ahí tienen su cita, pagan la sesión y descargan sus facturas y justificantes." });
kit.closing(`${p1}/05.png`, P, { title: "Nace dentro de una consulta", body: "Una de sus fundadoras es psicóloga sanitaria en ejercicio. Lo que escribes está protegido y la última palabra es tuya. Síguenos y te la enseñamos por dentro." });

// ---------- Pieza 2: por qué existe (carrusel de texto, 6 páginas, arena) ----------
const p2 = `${IG}/p2-por-que-existe`;
kit.cover(`${p2}/01.png`, A, { lab: "Nace dentro de una consulta", title: "Por qué existe frágora" });
kit.inner(`${p2}/02.png`, A, { title: "Quien pasa consulta maneja muchísima información", body: "La de cada paciente, sesión a sesión, y la de su propia consulta." });
kit.inner(`${p2}/03.png`, A, { title: "Ordenarla lleva tiempo", body: "Releer notas, cuadrar citas, apuntar quién ha pagado, hacer facturas." });
kit.inner(`${p2}/04.png`, A, { title: "Y ese tiempo sale de algún sitio", body: "De tus pacientes o de ti." });
kit.inner(`${p2}/05.png`, A, { title: "frágora nace dentro de una consulta de psicología", body: "Cada función empezó siendo algo que costaba en el día a día de esa consulta." });
kit.closing(`${p2}/06.png`, P, { title: "Tú pones el conocimiento. frágora se ocupa de todo lo demás" });

// ---------- Pieza 7: el recorrido de una nota (6 páginas) ----------
const p7 = `${IG}/p7-recorrido-de-una-nota`;
const recorrido = [
  ["La escribes", "La nota va ligada a la cita y se guarda sola mientras escribes. Si la IA no está disponible, tu nota se guarda igual."],
  ["Se guarda en Europa", "La aplicación funciona en servidores en Madrid y tus notas se guardan en Irlanda, dentro de la Unión Europea."],
  ["Solo la ves tú", "Cada profesional ve únicamente a sus pacientes. Los permisos de la base de datos impiden que nadie más entre en tus expedientes."],
  ["Si pides ayuda a la IA, no sabe de quién hablas", "Antes de enviarle nada, frágora cambia nombres, DNI, teléfonos, correos y direcciones por marcas como [Persona 1]. Y solo le llega el paciente en el que estás."],
  ["Si la borras, se borra", "Va primero a una papelera por si te has equivocado. Pasado el plazo, se elimina para siempre. Todo el detalle en fragora.health/seguridad"],
];
kit.cover(`${p7}/01.png`, P, { lab: "Privacidad", title: "El recorrido de una nota" });
recorrido.forEach(([title, body], i) => kit.inner(`${p7}/${String(i + 2).padStart(2, "0")}.png`, i % 2 ? A : CL, { n: i + 1, total: 6, title, body }));

// ---------- Pieza 8: las reglas de nuestra IA (7 páginas) ----------
const p8 = `${IG}/p8-reglas-de-nuestra-ia`;
const reglas = [
  ["Solo trabaja con lo que tú has escrito", "Cuando preguntas por un paciente, consulta únicamente su expediente. No mezcla casos."],
  ["Te dice de dónde lo saca", "Cada respuesta lleva la nota en la que se apoya. La abres con un toque."],
  ["Si no lo sabe, te lo dice", "Cuando en tus notas no hay suficiente, te avisa en lugar de rellenar el hueco con algo que suene bien."],
  ["Separa tus notas de la teoría", "Si te aporta conocimiento general, lo ves aparte de lo que sale de tu expediente."],
  ["Todo es un borrador", "Nada se guarda sin que lo veas. Lo editas, lo guardas o lo descartas."],
];
kit.cover(`${p8}/01.png`, CL, { lab: "Nuestra IA", title: "Las reglas de nuestra IA" });
reglas.forEach(([title, body], i) => kit.inner(`${p8}/${String(i + 2).padStart(2, "0")}.png`, i % 2 ? CL : A, { n: i + 1, total: 7, title, body }));
kit.closing(`${p8}/07.png`, P, { title: "Te ayuda a recordar. Decides tú", body: "Pensar el caso sigue siendo cosa tuya." });

// ---------- Pieza 9: una frase del oficio ----------
kit.quote(`${IG}/p9-frase-del-oficio.png`, A, "Lo que escribes después de una sesión es de lo más delicado que existe.");

// ---------- L1: imagen de la presentación (1200 x 627) ----------
kit.link(`${LI}/l1-presentacion.png`, P, { lab: "Nace dentro de una consulta", title: "Tu práctica clínica más sencilla", url: "fragora.health" });

(async () => {
  await render(kit.pieces, OUT, false);
  // L2: las páginas de la pieza 7 en un PDF para el documento de LinkedIn.
  const pages = fs.readdirSync(path.join(OUT, p7)).filter((f) => f.endsWith(".png")).sort().map((f) => path.join(OUT, p7, f));
  execFileSync("python3", ["-I", "-c", `
import sys
from PIL import Image
pages=[Image.open(f).convert("RGB") for f in sys.argv[2:]]
pages[0].save(sys.argv[1], save_all=True, append_images=pages[1:], resolution=144)
`, path.join(OUT, LI, "l2-recorrido-de-una-nota.pdf"), ...pages]);
  console.log(`${kit.pieces.length} imágenes y el PDF de L2`);
})();
