// Vertical reel compositor (1080x1920, 30 fps) for real staging captures.
// node compose.cjs spec.js out.mp4
const fs = require("fs"); const path = require("path"); const { execFileSync } = require("child_process");
const { chromium } = require("playwright");
const { C, LOGO, base, curves, glow, inline, THEMES } = require(process.env.KIT_BASE || path.join(__dirname, "../../../fulcrum/marketing-site/social/kit-base.cjs"));
const W = 1080, H = 1920, FPS = 30, XF = 0.45;
const spec = require(path.resolve(process.argv[2]));
const OUTFILE = path.resolve(process.argv[3]);
const logo = (svg, h) => inline(svg).replace("<svg ", `<svg style="height:${h}px;width:auto;display:block" `);

// Extract frames of each take once.
function frames(src, width) {
  const dir = path.join(__dirname, "raw", path.basename(src, ".mp4") + "_f" + width);
  if (!fs.existsSync(path.join(dir, "done"))) {
    fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    execFileSync("ffmpeg", ["-loglevel", "error", "-i", path.join(__dirname, src), "-vf", `fps=${FPS},scale=${width}:-2`, "-q:v", "3", path.join(dir, "%05d.jpg")]);
    fs.writeFileSync(path.join(dir, "done"), "");
  }
  return { dir, n: fs.readdirSync(dir).filter((f) => f.endsWith(".jpg")).length };
}
// Output-local time -> source time through [start, end, speed] segments.
function remap(segs, t) {
  let acc = 0;
  for (const [s, e, sp = 1] of segs) { const d = (e - s) / sp; if (t <= acc + d) return s + (t - acc) * sp; acc += d; }
  const l = segs[segs.length - 1]; return l[1];
}
const segDur = (segs) => segs.reduce((a, [s, e, sp = 1]) => a + (e - s) / sp, 0);

let T = 0;
const scenes = spec.scenes.map((sc, i) => {
  const dur = sc.type === "screen" ? segDur(sc.segments) + (sc.hold || 0) : sc.dur;
  const out = { ...sc, i, start: T, dur };
  if (sc.type === "screen") out.fr = frames(sc.src, sc.device === "phone" ? 1170 : 2160);
  T += dur - (i < spec.scenes.length - 1 ? XF : 0);
  return out;
});
const TOTAL = T;

const sceneHtml = scenes.map((s) => {
  const t = THEMES[s.theme || "claro"];
  const deco = `${glow(85, 8, 1500, t.glow)}${curves(W, H, t.line, t.dark ? 0.3 : 0.4, 3)}`;
  if (s.type === "card") return `<section class="sc" id="s${s.i}" style="background:${t.bg}">${deco}
    <div style="position:absolute;left:100px;right:140px;top:${s.top || 560}px">
      <p class="lab" style="font-size:32px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${t.label}">${s.label}</p>
      <div class="bar" style="width:72px;height:7px;border-radius:4px;background:${C.gold};margin:36px 0 52px"></div>
      <h1 class="serif ttl" style="font-size:${s.size || 96}px;line-height:1.08;color:${t.dark ? "#fff" : t.ink}">${s.title}</h1>
      ${s.sub ? `<p class="sub" style="margin-top:44px;font-size:38px;line-height:1.4;color:${t.body}">${s.sub}</p>` : ""}
    </div>
    <div style="position:absolute;left:100px;bottom:200px">${logo(t.dark ? LOGO.primaryWhite : LOGO.primary, 52)}</div></section>`;
  if (s.type === "outro") return `<section class="sc" id="s${s.i}" style="background:${C.petroleo}">${glow(50, 40, 1400, "rgba(120,170,186,.25)")}${curves(W, H, C.line, 0.3, 3)}
    <div style="position:absolute;inset:0 0 160px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:56px">
      <div class="ol">${logo(LOGO.stackedWhite, 380)}</div>
      ${s.line ? `<p class="ou" style="font-size:42px;color:#fff;text-align:center;max-width:820px;line-height:1.3" class="serif">${s.line}</p>` : ""}
      <p class="ou" style="font-size:34px;font-weight:600;letter-spacing:.12em;color:${C.labelOnDark}">FRAGORA.HEALTH</p></div></section>`;
  // screen
  const phone = s.device === "phone";
  const winW = phone ? 520 : 1000, winH = phone ? Math.round(520 * 844 / 390) : (s.winH || 1040);
  const top = phone ? 520 : 600;
  const SB = 54;
  const frame = phone
    ? `<div style="position:absolute;left:${(W - winW) / 2 - 14}px;top:${top - 14}px;width:${winW + 28}px;height:${winH + SB + 28}px;border-radius:70px;background:#16191b;box-shadow:0 40px 80px rgba(10,30,36,.35)"></div>
       <div style="position:absolute;left:${(W - winW) / 2}px;top:${top}px;width:${winW}px;height:${winH + SB}px;border-radius:56px;overflow:hidden;background:#fff">
         <div style="height:${SB}px;display:flex;align-items:center;justify-content:space-between;padding:6px 44px 0 52px;font-weight:700;font-size:19px;color:#132329"><span>9:41</span><span style="display:flex;gap:6px"><i style="width:18px;height:11px;border-radius:2px;background:#132329"></i><i style="width:26px;height:12px;border-radius:4px;background:#132329"></i></span></div>
         <div style="position:absolute;top:12px;left:50%;transform:translateX(-50%);width:128px;height:36px;border-radius:20px;background:#000"></div>
         <div class="win" style="position:relative;width:${winW}px;height:${winH}px;overflow:hidden"><img class="v"></div></div>`
    : `<div style="position:absolute;left:${(W - winW) / 2}px;top:${top - 46}px;width:${winW}px;height:${winH + 46}px;border-radius:22px;background:#fff;box-shadow:0 40px 90px rgba(10,30,36,.28);overflow:hidden">
         <div style="height:46px;background:#EEF1F0;display:flex;align-items:center;gap:9px;padding:0 18px"><i style="width:13px;height:13px;border-radius:50%;background:#E4776B"></i><i style="width:13px;height:13px;border-radius:50%;background:#E8BE5A"></i><i style="width:13px;height:13px;border-radius:50%;background:#79BF73"></i><span style="margin-left:18px;flex:1;height:26px;border-radius:13px;background:#fff;font-size:15px;color:#7a8588;display:flex;align-items:center;padding-left:14px">app.fragora.health</span></div>
         <div class="win" style="position:relative;width:${winW}px;height:${winH}px;overflow:hidden"><img class="v"></div></div>`;
  return `<section class="sc" id="s${s.i}" style="background:${t.bg}">${deco}
    <div style="position:absolute;left:90px;right:90px;top:${phone ? 150 : 150}px;height:${phone ? 360 : 360}px" class="caps">
      ${s.captions.map((c, k) => `<div class="cap" data-k="${k}" style="position:absolute;inset:0;opacity:0">
        <p style="font-size:30px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${t.label}">${c.label}</p>
        <div style="width:64px;height:6px;border-radius:3px;background:${C.gold};margin:26px 0 34px"></div>
        <h2 class="serif" style="font-size:${c.size || 66}px;line-height:1.1;color:${t.dark ? "#fff" : t.ink}">${c.text}</h2></div>`).join("")}
    </div>${frame}
    <div style="position:absolute;left:0;right:0;bottom:${phone ? 70 : 120}px;display:flex;justify-content:center;opacity:.9">${logo(t.dark ? LOGO.primaryWhite : LOGO.primary, 40)}</div></section>`;
}).join("");

const META = scenes.map((s) => ({ type: s.type, start: s.start, dur: s.dur, segs: s.segments, hold: s.hold || 0, dir: s.fr?.dir, n: s.fr?.n, cam: s.camera || [], caps: (s.captions || []).map((c) => c.t), device: s.device, srcW: s.srcW || (s.device === "phone" ? 390 : 1280), srcH: s.srcH || (s.device === "phone" ? 844 : 800) }));

const script = `<script>
const S = ${JSON.stringify(META)}; const FPS = ${FPS}; const XF = ${XF};
const clamp = (x) => Math.max(0, Math.min(1, x)); const ease = (x) => { x = clamp(x); return x < .5 ? 4*x*x*x : 1 - Math.pow(-2*x+2, 3)/2; };
const out = (x) => 1 - Math.pow(1 - clamp(x), 3);
function remap(segs, t) { let acc = 0; for (const [s, e, sp = 1] of segs) { const d = (e - s) / sp; if (t <= acc + d) return s + (t - acc) * sp; acc += d; } return segs[segs.length-1][1]; }
function cam(keys, t) { if (!keys.length) return { x: .5, y: .5, z: 1 }; if (t <= keys[0].t) return keys[0]; for (let i = 1; i < keys.length; i++) { const a = keys[i-1], b = keys[i]; if (t <= b.t) { const k = ease((t - a.t) / Math.max(.01, b.t - a.t)); return { x: a.x + (b.x-a.x)*k, y: a.y + (b.y-a.y)*k, z: a.z + (b.z-a.z)*k }; } } return keys[keys.length-1]; }
window.renderAt = async (t) => {
  const waits = [];
  S.forEach((s, i) => {
    const el = document.getElementById("s" + i); const lt = t - s.start;
    const vis = lt >= 0 && lt <= s.dur;
    el.style.display = vis ? "block" : "none"; if (!vis) return;
    el.style.opacity = i === 0 ? 1 : out(lt / XF); el.style.zIndex = i;
    if (s.type === "card") {
      const a = out((lt - .1) / .5); el.querySelector(".lab").style.opacity = a; const bar = el.querySelector(".bar"); bar.style.transformOrigin = "left"; bar.style.transform = "scaleX(" + a + ")";
      const ttl = el.querySelector(".ttl"); const b = out((lt - .3) / .6); ttl.style.opacity = b; ttl.style.transform = "translateY(" + (1-b)*24 + "px)";
      const sub = el.querySelector(".sub"); if (sub) { const c = out((lt - .9) / .6); sub.style.opacity = c; }
    } else if (s.type === "outro") {
      const p = out((lt - .1) / .7); const ol = el.querySelector(".ol"); ol.style.opacity = p; ol.style.transform = "scale(" + (.94 + .06*p) + ")";
      el.querySelectorAll(".ou").forEach((o, k) => o.style.opacity = out((lt - .6 - k*.3) / .5));
    } else {
      const st = remap(s.segs, Math.min(lt, s.dur - s.hold)); const idx = Math.max(1, Math.min(s.n, Math.round(st * FPS) + 1));
      const img = el.querySelector("img.v"); const src = "file://" + s.dir + "/" + String(idx).padStart(5, "0") + ".jpg";
      if (img.dataset.src !== src) { img.dataset.src = src; img.src = src; waits.push(img.decode().catch(() => {})); }
      const win = el.querySelector(".win"); const ww = win.clientWidth, wh = win.clientHeight;
      const c = cam(s.cam, lt); const base = ww / s.srcW; const sc = base * c.z;
      let tx = ww / 2 - c.x * s.srcW * sc, ty = wh / 2 - c.y * s.srcH * sc;
      tx = Math.min(0, Math.max(ww - s.srcW * sc, tx)); ty = Math.min(0, Math.max(wh - s.srcH * sc, ty));
      Object.assign(img.style, { position: "absolute", left: 0, top: 0, width: s.srcW + "px", height: s.srcH + "px", transformOrigin: "0 0", transform: "translate(" + tx + "px," + ty + "px) scale(" + sc + ")" });
      let cur = 0; s.caps.forEach((ct, k) => { if (lt >= ct) cur = k; });
      el.querySelectorAll(".cap").forEach((cp, k) => { const since = lt - s.caps[k]; const nxt = s.caps[k+1]; const d0 = k === 0 ? 0 : .22; let o = k === cur ? out((since - d0) / .4) : 0; if (k === cur - 1) o = 1 - out((lt - s.caps[cur]) / .2); cp.style.opacity = o; cp.style.transform = "translateY(" + (k === cur ? (1 - out((since - d0)/.4)) * 20 : 0) + "px)"; });
    }
  });
  await Promise.all(waits);
};
</script>`;

const html = base(W, H, C.canvas, `<style>.sc{position:absolute;inset:0;overflow:hidden;display:none}img.v{display:block;max-width:none}</style>${sceneHtml}${script}`);
(async () => {
  const fdir = path.join(__dirname, "out", path.basename(OUTFILE, ".mp4") + "_frames");
  fs.rmSync(fdir, { recursive: true, force: true }); fs.mkdirSync(fdir, { recursive: true });
  const htmlFile = path.join(fdir, "..", path.basename(OUTFILE, ".mp4") + ".html"); fs.writeFileSync(htmlFile, html);
  const b = await chromium.launch({ args: ["--allow-file-access-from-files"] });
  const page = await b.newPage({ viewport: { width: W, height: H } });
  await page.goto("file://" + htmlFile); await page.evaluate(() => document.fonts.ready);
  const n = Math.ceil(TOTAL * FPS);
  const only = process.env.ONLY ? process.env.ONLY.split(",").map(Number) : null;
  for (let f = 0; f < n; f++) {
    if (only && !only.includes(f)) continue;
    await page.evaluate((t) => window.renderAt(t), f / FPS);
    await page.screenshot({ path: path.join(fdir, `f${String(f).padStart(5, "0")}.jpg`), type: "jpeg", quality: 90 });
  }
  await b.close();
  if (only) { console.log("muestras", only); return; }
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", path.join(fdir, "f%05d.jpg"), "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", OUTFILE]);
  fs.rmSync(fdir, { recursive: true, force: true });
  console.log(`${OUTFILE} ${TOTAL.toFixed(1)} s, ${n} fotogramas`);
})();
