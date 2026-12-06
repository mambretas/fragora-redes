# Light, soft and a little upbeat: ~104 BPM, I-V-vi-IV, soft drums, warm bass,
# electric-piano stabs and a small bell melody. Generated from scratch, no samples.
# Usage: python3 musica2.py out.wav seconds
import sys, wave
import numpy as np

SR = 44100
out = sys.argv[1]
DUR = float(sys.argv[2])
n = int(SR * DUR)
L = np.zeros(n)
R = np.zeros(n)
BPM = 104
BEAT = 60 / BPM
BAR = 4 * BEAT
m2f = lambda m: 440 * 2 ** ((m - 69) / 12)
rng = np.random.default_rng(7)

def add(sig, at, pan=0.5, gain=1.0):
    s = int(at * SR)
    if s >= n:
        return
    e = min(n, s + len(sig))
    L[s:e] += sig[: e - s] * gain * (1 - pan) * 2 ** 0.5 / 2 * 1.41
    R[s:e] += sig[: e - s] * gain * pan * 2 ** 0.5 / 2 * 1.41

def onepole(x, fc):
    # Vectorised enough: process in blocks with a running state.
    a = np.exp(-2 * np.pi * fc / SR)
    y = np.empty_like(x)
    acc = 0.0
    b = 1 - a
    for i in range(len(x)):
        acc = b * x[i] + a * acc
        y[i] = acc
    return y

# ----- instruments -----
def kick():
    t = np.arange(int(0.35 * SR)) / SR
    f = 48 + 70 * np.exp(-t * 28)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 9) * 0.42

def snare():
    t = np.arange(int(0.22 * SR)) / SR
    noise = rng.standard_normal(len(t))
    noise = noise - onepole(noise, 1800)  # high-pass-ish: keep the air, lose the thump
    body = np.sin(2 * np.pi * 190 * t) * np.exp(-t * 30) * 0.4
    return (noise * np.exp(-t * 18) * 0.18 + body * 0.5) * 0.8

def shaker(acc=1.0):
    t = np.arange(int(0.07 * SR)) / SR
    noise = rng.standard_normal(len(t))
    noise = noise - onepole(noise, 6000)
    env = np.minimum(1, t / 0.006) * np.exp(-t * 60)
    return noise * env * 0.05 * acc

def bass(m, length):
    t = np.arange(int(length * SR)) / SR
    f = m2f(m)
    v = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(4 * np.pi * f * t)
    env = np.minimum(1, t / 0.01) * np.exp(-t * 2.2)
    return np.tanh(v * 1.4) * env * 0.22

def epiano(m, length):
    # Two-operator FM: soft bell-like attack, warm body (Rhodes-ish).
    t = np.arange(int(length * SR)) / SR
    f = m2f(m)
    idx = 1.6 * np.exp(-t * 5)
    v = np.sin(2 * np.pi * f * t + idx * np.sin(2 * np.pi * f * t))
    env = np.minimum(1, t / 0.004) * np.exp(-t * 2.6)
    return v * env * 0.07

def bell(m, length=1.2):
    t = np.arange(int(length * SR)) / SR
    f = m2f(m)
    v = np.sin(2 * np.pi * f * t + 0.9 * np.exp(-t * 6) * np.sin(2 * np.pi * 3.5 * f * t))
    env = np.minimum(1, t / 0.003) * np.exp(-t * 3.2)
    return v * env * 0.05

def pad(chord, length):
    t = np.arange(int(length * SR)) / SR
    v = np.zeros(len(t))
    for m in chord:
        f = m2f(m)
        v += np.sin(2 * np.pi * f * 0.998 * t) + np.sin(2 * np.pi * f * 1.002 * t)
    env = np.minimum(1, t / 0.6) * np.minimum(1, (length - t) / 0.6)
    return v * env * 0.012

# C - G - Am - F  (voicings around middle C)
chords = [
    ([60, 64, 67, 71], 36),  # Cmaj7
    ([59, 62, 67, 69], 43),  # G6/B-ish
    ([57, 60, 64, 67], 45),  # Am7
    ([57, 60, 65, 69], 41),  # Fmaj7 (A in the top)
]
melody = [  # (beat offset in bar, midi) on bars 3,4 of each 4-bar phrase
    (0, 76), (1.5, 79), (2, 81), (3, 79),
    (0, 77), (1, 76), (1.5, 74), (2.5, 72),
]

bar_count = int(np.ceil(DUR / BAR)) + 1
for b in range(bar_count):
    t0 = b * BAR
    if t0 >= DUR:
        break
    chord, root = chords[b % 4]
    intro = b == 0
    add(pad(chord, BAR + 0.4), t0, 0.5)
    # electric piano: offbeat stabs on the "and" of 1 and 3, plus a pickup
    for beat in (0.5, 1.5 if b % 2 else 2.5, 3.0):
        for j, m in enumerate(chord):
            add(epiano(m, 1.3), t0 + beat * BEAT + j * 0.008, 0.35 + 0.1 * j)
    if not intro:
        # bass: root on 1, octave on the "and" of 2, fifth on 3, root on the "and" of 4
        for beat, off in ((0, 0), (1.5, 12), (2, 7), (3.5, 0)):
            add(bass(root + off, BEAT * 0.9), t0 + beat * BEAT, 0.5)
        # drums
        add(kick(), t0, 0.5)
        add(kick(), t0 + 2 * BEAT, 0.5)
        if b % 2:
            add(kick(), t0 + 2.75 * BEAT, 0.5, 0.6)
        add(snare(), t0 + 1 * BEAT, 0.55)
        add(snare(), t0 + 3 * BEAT, 0.55)
        for s in range(8):
            add(shaker(1.0 if s % 2 else 0.6), t0 + s * BEAT / 2, 0.7)
    # little bell melody on the 3rd and 4th bar of each phrase
    if b % 4 in (2, 3) and b > 1:
        half = melody[:4] if b % 4 == 2 else melody[4:]
        for beat, m in half:
            add(bell(m), t0 + beat * BEAT, 0.62)

# warmth, a little room, fades, level
L, R = onepole(L, 7000), onepole(R, 7000)
for d, g in ((0.11, 0.16), (0.23, 0.1), (0.41, 0.06)):
    di = int(d * SR)
    L[di:] += g * R[:-di]
    R[di:] += g * L[:-di]
fade = np.ones(n)
fi, fo = int(0.8 * SR), int(2.8 * SR)
fade[:fi] = np.linspace(0, 1, fi)
fade[-fo:] = np.linspace(1, 0, fo) ** 1.4
L *= fade
R *= fade
# gentle saturation tames the drum peaks so the chords and bass come forward
peak = max(np.abs(L).max(), np.abs(R).max())
L, R = np.tanh(L / peak * 2.2) / np.tanh(2.2), np.tanh(R / peak * 2.2) / np.tanh(2.2)
peak = max(np.abs(L).max(), np.abs(R).max())
L, R = L / peak * 0.6, R / peak * 0.6
data = (np.stack([L, R], axis=1) * 32767).astype(np.int16)
with wave.open(out, "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(data.tobytes())
print("ok", out, DUR)
