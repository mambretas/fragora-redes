// Screen capture via CDP screencast: frames with timestamps -> constant 30 fps mp4.
const fs = require("fs"); const path = require("path"); const { execFileSync } = require("child_process");
async function startCapture(page, name, { width, height } = {}) {
  const dir = path.join(__dirname, "raw", name);
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const cdp = await page.context().newCDPSession(page);
  const frames = [];
  const marks = [];
  cdp.on("Page.screencastFrame", async (f) => {
    const file = path.join(dir, `f${String(frames.length).padStart(5, "0")}.jpg`);
    fs.writeFileSync(file, Buffer.from(f.data, "base64"));
    frames.push({ file, t: f.metadata.timestamp });
    cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
  });
  const vp = page.viewportSize();
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: (width || vp.width) * 2, maxHeight: (height || vp.height) * 2, everyNthFrame: 1 });
  const t0 = Date.now() / 1000;
  return {
    mark: (label) => marks.push({ label, t: Date.now() / 1000 - t0 }),
    stop: async () => {
      await new Promise((r) => setTimeout(r, 600));
      await cdp.send("Page.stopScreencast");
      const end = Date.now() / 1000;
      const lines = [];
      for (let i = 0; i < frames.length; i++) {
        const next = i + 1 < frames.length ? frames[i + 1].t : end;
        lines.push(`file '${frames[i].file}'`, `duration ${Math.max(0.001, next - frames[i].t).toFixed(4)}`);
      }
      lines.push(`file '${frames[frames.length - 1].file}'`);
      const list = path.join(dir, "list.txt"); fs.writeFileSync(list, lines.join("\n"));
      const out = path.join(__dirname, "raw", `${name}.mp4`);
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", list, "-vf", "fps=30,scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", out]);
      const offset = frames.length ? frames[0].t - t0 : 0;
      fs.writeFileSync(path.join(__dirname, "raw", `${name}.marks.json`), JSON.stringify({ offset, marks: marks.map((m) => ({ ...m, t: m.t - offset })) }, null, 1));
      return { out, frames: frames.length, marks };
    },
  };
}
module.exports = { startCapture };
