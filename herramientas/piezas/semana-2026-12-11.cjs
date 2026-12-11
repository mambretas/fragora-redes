// Semana del 11 al 20 de diciembre de 2026 (plan de contenidos v4, aprobado por Ed el 11 de diciembre).
// Piezas nuevas: misión, visión, los tres valores, «para quién es», última página de la pieza 1 con
// invitación, dos historias y el documento de LinkedIn con misión, visión y valores.
// Uso: KIT=/ruta/a/fulcrum/marketing-site/social node herramientas/piezas/semana-2026-12-11.cjs
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const KIT = process.env.KIT || path.resolve(__dirname, "../../../fulcrum/marketing-site/social");
const { C, LOGO, DOMAIN, base, curves, glow, inline, render } = require(path.join(KIT, "kit-base.cjs"));
const kit = require(path.join(KIT, "kit-por-red.cjs"));
kit.pieces.length = 0;

const OUT = path.resolve(__dirname, "../../2026-12");
const IG = "instagram";
const LI = "linkedin";
const P = kit.T("petroleo"), A = kit.T("arena"), CL = kit.T("claro");
const PREACCESO = "fragora.health/preacceso";

// Imagen con etiqueta, barra dorada, título y texto, como las tarjetas del kit de marca.
const footer = (t) => `<div style="position:absolute;left:96px;right:96px;bottom:84px;display:flex;align-items:center;justify-content:space-between">
  ${inline(t.dark ? LOGO.primaryWhite : LOGO.primary).replace("<svg ", `<svg style="height:52px;width:auto" `)}
  <span style="font-size:24px;font-weight:600;letter-spacing:.08em;color:${t.label}">${DOMAIN.toUpperCase()}</span></div>`;
const feature = (file, t, { label, title, body }) => kit.add(file, 1080, 1350, base(1080, 1350, t.bg, `
  ${glow(85, 8, 900, t.glow)}${curves(1080, 1350, t.line, t.dark ? 0.3 : 0.4, 3)}
  <div style="position:absolute;left:96px;right:96px;top:230px">
    <p style="font-size:26px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${t.label}">${label}</p>
    <div style="width:64px;height:6px;border-radius:3px;background:${C.gold};margin:30px 0 40px"></div>
    <h1 class="serif" style="font-size:96px;line-height:1.04;color:${t.dark ? "#fff" : t.ink}">${title}</h1>
    <p style="margin-top:40px;font-size:36px;line-height:1.45;color:${t.body};max-width:840px">${body}</p>
  </div>${footer(t)}`));

const IDENTIDAD = {
  mision: { label: "Nuestra misión", title: "Ocuparnos de todo lo que rodea a la sesión", body: "Para que tu tiempo vuelva a tus pacientes o a ti.", t: P },
  vision: { label: "Nuestra visión", title: "La herramienta que una psicóloga le recomienda a otra", body: "Queremos ser la herramienta de confianza de la consulta privada de psicología en España.", t: A },
  privacidad: { label: "Lo que nos mueve", title: "Privacidad sin atajos", body: "Te contamos qué pasa con cada nota, dónde se guarda y quién puede verla.", t: P },
  facil: { label: "Lo que nos mueve", title: "Hacerlo fácil", body: "Pocas pantallas, cosas claras y nada que aprender a base de manuales.", t: A },
  control: { label: "Lo que nos mueve", title: "Tú tienes el control", body: "frágora recuerda, ordena y propone. Quien decide eres tú.", t: CL },
};

// ---------- Instagram: cuadrícula ----------
feature(`${IG}/p7-mision.png`, IDENTIDAD.mision.t, IDENTIDAD.mision);
feature(`${IG}/p8-vision.png`, IDENTIDAD.vision.t, IDENTIDAD.vision);
feature(`${IG}/p4-privacidad-sin-atajos.png`, IDENTIDAD.privacidad.t, IDENTIDAD.privacidad);
feature(`${IG}/p5-hacerlo-facil.png`, IDENTIDAD.facil.t, IDENTIDAD.facil);
feature(`${IG}/p6-tu-tienes-el-control.png`, IDENTIDAD.control.t, IDENTIDAD.control);

const p3 = `${IG}/p3-para-quien-es`;
kit.cover(`${p3}/01.png`, P, { lab: "Si pasas consulta", title: "Para quién es frágora" });
kit.inner(`${p3}/02.png`, CL, { title: "Para quien pasa consulta por cuenta propia", body: "Presencial, online o mixta, y sin un equipo detrás que lleve la agenda o los cobros." });
kit.inner(`${p3}/03.png`, A, { title: "Para quien está abriendo consulta", body: "Para empezar ordenada desde el primer paciente y no tener que cambiar después." });
kit.inner(`${p3}/04.png`, CL, { title: "Para quien ya tiene años de notas", body: "Puedes traer tus notas antiguas y no empezar cada expediente de cero." });
kit.closing(`${p3}/05.png`, P, { title: "Si te reconoces, pide acceso", link: PREACCESO });

// Pieza 1: la última página pasa a invitar a pedir acceso (cierres aprobados).
kit.closing(`${IG}/p1-que-es-fragora/05.png`, P, { title: "Nace dentro de una consulta", body: "Una de sus fundadoras es psicóloga sanitaria en ejercicio. Lo que escribes está protegido y la última palabra es tuya.", link: `Pide acceso en ${PREACCESO}` });

// ---------- Historias con enlace ----------
kit.story(`${IG}/historia-2026-12-11-pide-acceso.png`, P, { lab: "Preacceso abierto", title: "Ya puedes pedir acceso a frágora" });
kit.story(`${IG}/historia-2026-12-18-pide-acceso.png`, A, { lab: "Si pasas consulta", title: "Pide tu plaza en frágora" });

// ---------- LinkedIn: misión, visión y valores en PDF ----------
const li = `${LI}/mision-vision-valores`;
kit.cover(`${li}/01.png`, P, { lab: "Lo que nos mueve", title: "Misión, visión y valores de frágora" });
feature(`${li}/02.png`, IDENTIDAD.mision.t, IDENTIDAD.mision);
feature(`${li}/03.png`, IDENTIDAD.vision.t, IDENTIDAD.vision);
feature(`${li}/04.png`, IDENTIDAD.privacidad.t, IDENTIDAD.privacidad);
feature(`${li}/05.png`, IDENTIDAD.facil.t, IDENTIDAD.facil);
feature(`${li}/06.png`, IDENTIDAD.control.t, IDENTIDAD.control);
kit.closing(`${li}/07.png`, P, { title: "Nace dentro de una consulta", body: "Si pasas consulta y quieres probarla, pide acceso.", link: PREACCESO });

(async () => {
  await render(kit.pieces, OUT, false);
  const pages = fs.readdirSync(path.join(OUT, li)).filter((f) => f.endsWith(".png")).sort().map((f) => path.join(OUT, li, f));
  execFileSync("python3", ["-I", "-c", `
import sys
from PIL import Image
pages=[Image.open(f).convert("RGB") for f in sys.argv[2:]]
pages[0].save(sys.argv[1], save_all=True, append_images=pages[1:], resolution=144)
`, path.join(OUT, LI, "mision-vision-valores.pdf"), ...pages]);
  console.log(`${kit.pieces.length} imágenes y el PDF de misión, visión y valores`);
})();
