# LinkedIn subtitles for «Antes de entrar»: Nerea's words placed where the mix put each sentence.
W = [("Faltan",0,.4),("diez",.48,.64),("minutos",.72,1.12),("para",1.2,1.28),("tu",1.36,1.44),("próxima",1.48,1.84),("sesión.",1.92,2.4),
("Abres",2.88,3.12),("la",3.2,3.24),("ficha",3.28,3.52),("de",3.6,3.64),("Lucía",3.68,4.08),("y",4.24,4.28),("le",4.32,4.4),("pides",4.48,4.72),("a",4.76,4.8),("frágora",4.88,5.24),("que",5.28,5.36),("te",5.4,5.44),("la",5.52,5.56),("prepare.",5.6,6.2),
("En",6.4,6.48),("unos",6.56,6.72),("segundos",6.8,7.2),("lee",7.36,7.52),("sus",7.6,7.76),("notas",7.84,8.16),("y",8.24,8.32),("te",8.4,8.48),("propone",8.56,8.8),("un",8.88,8.92),("guion:",8.96,9.68),("lo",9.76,9.84),("que",9.88,9.92),("ha",9.96,10),("cambiado,",10.08,10.8),("qué",10.88,10.96),("preguntarle",11.04,11.68),("y",11.84,11.92),("lo",11.96,12),("que",12.08,12.16),("todavía",12.24,12.56),("no",12.64,12.72),("sabes,",12.8,13.28),("con",13.36,13.44),("cada",13.6,13.84),("fuente",13.92,14.16),("a",14.24,14.28),("mano.",14.32,14.76),
("A",14.96,15.04),("la",15.08,15.12),("hora,",15.2,15.6),("entras",15.72,16),("a",16.027,16.053),("la",16.08,16.16),("sala",16.24,16.48),("con",16.56,16.64),("un",16.68,16.72),("clic.",16.8,17.28),
("Y",17.44,17.52),("Lucía,",17.64,18.16),("desde",18.24,18.36),("su",18.4,18.48),("móvil,",18.56,19.04),("solo",19.08,19.28),("tiene",19.36,19.6),("que",19.64,19.68),("tocar",19.76,20),("un",20.04,20.08),("botón.",20.16,20.68),
("Llegas",20.88,21.28),("a",21.333,21.387),("cada",21.44,21.6),("sesión",21.68,22.16),("con",22.24,22.4),("el",22.44,22.48),("hilo",22.56,22.72),("en",22.76,22.8),("la",22.84,22.88),("mano.",22.96,23.52)]
SEGS = [(0.0, 2.6, 0.4), (2.8, 6.3, 6.95), (6.32, 14.86, 10.95), (14.9, 17.36, 26.4), (17.38, 20.78, 31.07), (20.8, 23.48, 35.62)]
def place(t):
    for a, b, at in SEGS:
        if a <= t <= b:
            return at + (t - a)
    for a, b, at in SEGS:  # a word that ends just past its sentence's cut
        if b < t <= b + 0.1:
            return at + (t - a)
    raise ValueError(t)
cues, cur = [], []
for w in W:
    # A pause before this word, or a line that would be too long, starts a new cue.
    if cur and (place(w[1]) - place(cur[-1][2]) > 0.4 or len(" ".join(x[0] for x in cur + [w])) > (40 if w[0][-1] in ".:" else 32)):
        cues.append(cur); cur = []
    cur.append(w)
    if w[0][-1] in ".:" or (w[0][-1] == "," and len(" ".join(x[0] for x in cur)) > 14):
        cues.append(cur); cur = []
if cur: cues.append(cur)
fmt = lambda s: f"{int(s//3600):02}:{int(s%3600//60):02}:{int(s%60):02},{int(round(s%1*1000)):03}"
out = []
for i, c in enumerate(cues, 1):
    s, e = place(c[0][1]), place(c[-1][2]) + 0.25
    nxt = place(cues[i][0][1]) if i < len(cues) else 1e9
    e = min(e, nxt - 0.02)
    out.append(f"{i}\n{fmt(s)} --> {fmt(e)}\n{' '.join(x[0] for x in c)}\n")
open("audio/v1-subs.srt", "w").write("\n".join(out))
print(len(cues), "subtítulos")
