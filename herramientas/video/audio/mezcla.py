# Place narration sentences at given times over the music, duck the music under
# the voice and mux onto the silent video. Usage: python3 mezcla.py <name>
import subprocess, sys
PLANS = {
    "v1": ("out/v1-antes.mp4", "audio/nerea-v1.mp3", "audio/musica2-v1.wav",
           [(0.0, 2.6, 0.4), (2.8, 6.3, 6.95), (6.32, 14.86, 10.95), (14.9, 17.36, 26.4), (17.38, 20.78, 31.07), (20.8, 23.48, 35.62)]),
    "v2": ("out/v2-chat-mudo.mp4", "audio/nerea-v2.mp3", "audio/musica2-v2.wav",
           [(0.0, 2.92, 0.3), (2.92, 7.32, 3.6), (7.32, 10.68, 14.95), (10.68, 13.46, 19.55), (13.46, 16.5, 24.2)]),
    "v3": ("out/v3-reserva.mp4", "audio/nerea-v3.mp3", "audio/musica2-v3.wav",
           [(0.0, 2.6, 0.3), (2.6, 4.76, 3.1), (4.76, 9.64, 5.4), (9.64, 12.5, 12.75), (12.5, 14.58, 18.0), (14.58, 17.92, 23.9), (17.92, 20.11, 31.26)]),
}
name = sys.argv[1]
video, voice, music, segs = PLANS[name]
parts, labels = [], []
for i, (a, b, at) in enumerate(segs):
    ms = int(at * 1000)
    parts.append(f"[1:a]atrim=start={a}:end={b},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={b - a - 0.06:.2f}:d=0.06,adelay={ms}|{ms}[s{i}]")
    labels.append(f"[s{i}]")
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video], capture_output=True, text=True).stdout)
fc = ";".join(parts) + ";" + "".join(labels) + f"amix=inputs={len(segs)}:normalize=0,apad=whole_dur={dur:.3f}[vo];"
fc += "[vo]asplit=2[v1][vsc];[2:a]volume=0.42[m];"
fc += "[m][vsc]sidechaincompress=threshold=0.02:ratio=5:attack=25:release=450[md];"
fc += "[v1][md]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]"
out = f"out/{name}-nerea-musica.mp4"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", video, "-i", voice, "-i", music, "-filter_complex", fc,
                "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-shortest", out], check=True)
print("ok", out)
