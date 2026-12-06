// Recording browser: desktop 1280x800 @2x, saved practitioner session, fake cursor overlay.
const fs = require("fs"); const path = require("path");
const { chromium } = require("playwright");
const { startCapture } = require("./cap.js");
const CURSOR = `(() => { if (window.top !== window) return; addEventListener("DOMContentLoaded", () => {
  const c = document.createElement("div"); c.id = "__cur";
  c.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.6L10.5 19z" fill="#1E2A2E" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  Object.assign(c.style, { position: "fixed", left: "0", top: "0", zIndex: 2147483647, pointerEvents: "none", transform: "translate(-200px,-200px)", transition: "none" });
  const r = document.createElement("div"); Object.assign(r.style, { position: "fixed", width: "34px", height: "34px", marginLeft: "-17px", marginTop: "-17px", borderRadius: "50%", background: "rgba(29,91,110,.25)", zIndex: 2147483646, pointerEvents: "none", opacity: "0", transition: "opacity .25s, transform .25s" });
  document.documentElement.append(r, c);
  const p = JSON.parse(sessionStorage.getItem("__curpos") || "[-200,-200]"); c.style.transform = "translate(" + (p[0] - 5) + "px," + (p[1] - 3) + "px)";
  addEventListener("mousemove", (e) => { c.style.transform = "translate(" + (e.clientX - 5) + "px," + (e.clientY - 3) + "px)"; sessionStorage.setItem("__curpos", JSON.stringify([e.clientX, e.clientY])); }, true);
  addEventListener("mousedown", (e) => { r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px"; r.style.opacity = "1"; r.style.transform = "scale(1.3)"; setTimeout(() => { r.style.opacity = "0"; r.style.transform = "scale(1)"; }, 280); }, true);
}); })();`;
async function recBrowser({ width = 1280, height = 800, mobile = false, state } = {}) {
  const b = await chromium.launch({ proxy: { server: process.env.HTTPS_PROXY }, args: ["--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"] });
  const context = await b.newContext({ locale: "es-ES", timezoneId: "Europe/Madrid", viewport: { width, height }, deviceScaleFactor: 2, ...(mobile ? { isMobile: true, hasTouch: true } : {}), ...(state && fs.existsSync(state) ? { storageState: state } : {}) });
  if (!mobile) await context.addInitScript(CURSOR);
  else await context.addInitScript(`(() => { if (window.top !== window) return; addEventListener("pointerdown", (e) => { const r = document.createElement("div"); Object.assign(r.style, { position: "fixed", left: e.clientX + "px", top: e.clientY + "px", width: "44px", height: "44px", margin: "-22px 0 0 -22px", borderRadius: "50%", background: "rgba(29,91,110,.28)", border: "2px solid rgba(29,91,110,.55)", zIndex: 2147483647, pointerEvents: "none", transition: "transform .45s ease-out, opacity .45s ease-out" }); document.documentElement.append(r); requestAnimationFrame(() => { r.style.transform = "scale(1.6)"; r.style.opacity = "0"; }); setTimeout(() => r.remove(), 600); }, true); })();`);
  const page = await context.newPage();
  let pos = [width / 2, height / 2];
  const glide = async (x, y, ms = 700) => { const steps = Math.max(8, Math.round(ms / 16)); const [x0, y0] = pos; for (let i = 1; i <= steps; i++) { const k = i / steps; const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; await page.mouse.move(x0 + (x - x0) * e, y0 + (y - y0) * e); await page.waitForTimeout(16); } pos = [x, y]; };
  const tapOn = async (loc, { pause = 350 } = {}) => { await loc.scrollIntoViewIfNeeded(); const bb = await loc.boundingBox(); await page.waitForTimeout(pause); await page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2); };
  const clickOn = async (loc, { ms = 700, pause = 250 } = {}) => { await loc.scrollIntoViewIfNeeded(); const bb = await loc.boundingBox(); await glide(bb.x + bb.width / 2, bb.y + bb.height / 2, ms); await page.waitForTimeout(pause); await page.mouse.down(); await page.waitForTimeout(60); await page.mouse.up(); };
  const type = async (text, delay = 55) => { for (const ch of text) { await page.keyboard.type(ch); await page.waitForTimeout(delay + Math.random() * 40); } };
  return { b, context, page, glide, clickOn, tapOn, type, startCapture: (name) => startCapture(page, name) };
}
// SESION_STAGING: ruta a un storageState de Playwright con la sesión de la cuenta de demostración. Nunca se sube al repositorio.
module.exports = { recBrowser, STATE: process.env.SESION_STAGING };
