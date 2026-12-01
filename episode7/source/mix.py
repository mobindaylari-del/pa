import json, numpy as np, soundfile as sf, librosa
from scipy.signal import fftconvolve, butter, sosfilt

SR = 48000
TL = json.load(open("timeline.json"))
TOTAL = TL["total"]
N = int((TOTAL + 0.2) * SR)
rng = np.random.default_rng(7)

def T(t): return int(round(t * SR))
def env_exp(n, tau): return np.exp(-np.arange(n) / (tau * SR))
def lp(x, f, order=2): return sosfilt(butter(order, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, order=2): return sosfilt(butter(order, f, 'high', fs=SR, output='sos'), x)
def bp(x, lo, hi, order=2): return sosfilt(butter(order, [lo, hi], 'band', fs=SR, output='sos'), x)
def add(buf, x, t, g=1.0):
    i = T(t)
    if i < 0: x = x[-i:]; i = 0
    j = min(len(buf), i + len(x))
    if j > i: buf[i:j] += g * x[:j - i]
def ir(sec, decay, bright=6000):
    n = int(sec * SR); x = rng.standard_normal(n) * env_exp(n, decay)
    x = lp(x, bright); x[:int(0.01*SR)] *= np.linspace(0, 1, int(0.01*SR)); return x / np.sqrt((x**2).sum())
def reverb(x, sec=2.0, decay=0.5, wet=0.3, bright=6000):
    y = fftconvolve(x, ir(sec, decay, bright))[:len(x)]
    return x * (1 - wet) + y * wet
def tone(f, dur, kind='sine', ph=0):
    t = np.arange(int(dur * SR)) / SR
    if callable(f): phase = 2*np.pi*np.cumsum(f(t))/SR
    else: phase = 2*np.pi*f*t
    if kind == 'sine': return np.sin(phase + ph)
    if kind == 'saw': return 2*((phase/(2*np.pi)) % 1) - 1
    if kind == 'sq': return np.sign(np.sin(phase))
def fade(x, a=0.01, b=0.05):
    na, nb = int(a*SR), int(b*SR); x = x.copy()
    if na: x[:na] *= np.linspace(0, 1, na)
    if nb: x[-nb:] *= np.linspace(1, 0, nb)
    return x

S = {s["name"]: s for s in TL["scenes"]}
L = {}
for l in TL["lines"]: L.setdefault(l["scene"], []).append(l)
C = TL["cues"]

# ------------------------------------------------ VOICE
vo = np.zeros(N)
for l in TL["lines"]:
    x, sr = sf.read(l["file"], dtype='float32')
    x = librosa.resample(x, orig_sr=sr, target_sr=SR)
    x = fade(x, 0.005, 0.03)
    if l.get("who") in ("phone","bphone"):
        x = bp(x, 380, 3200, 2); x = np.tanh(x*3)/3
    if l.get("who") == "bdoor":
        x = lp(x, 1300, 4); x = reverb(x, 0.6, 0.2, wet=0.25, bright=1500)
    v = x[np.abs(x) > 0.02*np.abs(x).max()]
    x = x * (0.12 / (np.sqrt((v**2).mean()) + 1e-9))   # per-line loudness match
    add(vo, x, l["s"])
# voice chain: HPF, gentle low-mid warmth, presence, compression, short room
vo = hp(vo, 70)
vo = vo + 0.25 * lp(bp(vo, 120, 300), 300)          # warmth
vo = vo + 0.18 * bp(vo, 2500, 5000)                 # presence
def compress(x, thr=0.25, ratio=3.5, att=0.003, rel=0.08):
    e = np.abs(x); g = np.ones_like(x); lvl = 0.0
    a1, r1 = np.exp(-1/(att*SR)), np.exp(-1/(rel*SR))
    out = np.empty_like(x)
    # vectorised-ish envelope via chunks
    env = np.empty_like(x)
    for i in range(len(x)):
        v = e[i]; c = a1 if v > lvl else r1; lvl = c*lvl + (1-c)*v; env[i] = lvl
    over = np.maximum(env / thr, 1.0)
    gain = over ** (1/ratio - 1)
    return x * gain
vo = compress(vo / (np.abs(vo).max() + 1e-9) * 0.9)
vo = reverb(vo, 0.8, 0.12, wet=0.10, bright=5000)
vo = vo / (np.abs(vo).max() + 1e-9) * 0.92

# voice activity envelope for ducking
act = np.zeros(N)
for l in TL["lines"]:
    act[T(l["s"]-0.08):T(l["e"]+0.12)] = 1.0
k = int(0.12*SR); act = np.convolve(act, np.ones(k)/k, mode='same')
duck = 1.0 - 0.62*act

# ------------------------------------------------ MUSIC
mus = np.zeros(N)
def pad(f0s, t0, t1, g=0.12, cutoff=700, det=0.004):
    dur = t1 - t0
    if dur <= 0: return
    x = np.zeros(int(dur*SR))
    for f in f0s:
        for d in (-det, 0, det):
            x += tone(f*(1+d), dur, 'saw', ph=rng.uniform(0, 6.28))
    x = lp(x, cutoff, 2)
    t = np.arange(len(x))/SR
    x *= 0.75 + 0.25*np.sin(2*np.pi*0.13*t + rng.uniform(0, 6))
    x = fade(x, min(1.2, dur/3), min(1.2, dur/3))
    add(mus, x/np.abs(x).max(), t0, g)
def pluck(f, dur=1.2, bright=0.5):
    n = int(dur*SR); p = int(SR/f)
    buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]
        buf[i % p] = bright*0.5*(buf[i % p] + buf[(i+1) % p]) + (1-bright)*buf[i % p]*0.996
    return fade(out, 0.002, 0.2)
PL = {}
def pl(f):
    if f not in PL: PL[f] = pluck(f, 1.4, 0.55)
    return PL[f]
def thump(f=55, dur=0.5):
    x = tone(lambda t: f*(1+1.5*np.exp(-t*30)), dur) * env_exp(int(dur*SR), 0.12)
    return fade(x, 0.002, 0.05)
def hz(n): return 440*2**((n-69)/12)

# ===== EP7 MUSIC =====
a0, a1 = 0.0, S["living"]["s"]
pad([hz(36), hz(43), hz(48)], a0, a1+0.6, g=0.15, cutoff=460)
eerie = tone(lambda t: hz(84)*(1+0.004*np.sin(2*np.pi*5*t)), a1)*0.5
add(mus, lp(fade(eerie, 1.0, 0.5), 3000), 0.0, 0.025)
q0, q1 = S["living"]["s"], S["bag7"]["s"]
pad([hz(50), hz(57), hz(62)], q0, q1+0.5, g=0.09, cutoff=900)
seq = [62, 65, 69, 65, 64, 65]; t = q0+0.4; i = 0
while t < q1-0.3:
    add(mus, pl(round(hz(seq[i % 6]), 2)), t, 0.09 if i % 3 == 0 else 0.055); t += 0.7; i += 1
b0, b1 = S["bag7"]["s"], S["tap"]["s"]
pad([hz(37), hz(44), hz(49)], b0-0.2, b1+0.4, g=0.16, cutoff=430)
t0, t1 = S["tap"]["s"], S["sms7"]["s"]
pad([hz(36), hz(43), hz(48)], t0-0.2, t1+0.4, g=0.17, cutoff=420)
eerie2 = tone(lambda t: hz(86)*(1+0.004*np.sin(2*np.pi*4*t)), t1-t0)*0.5
add(mus, lp(fade(eerie2, 1.0, 0.5), 3000), t0, 0.022)
s0, s1 = S["sms7"]["s"], S["bang"]["s"]
pad([hz(41), hz(48), hz(53)], s0, s1+0.4, g=0.13, cutoff=600)
bt = s0+0.3
while bt < s1-0.2:
    add(mus, thump(49), bt, 0.3); add(mus, thump(49), bt+0.2, 0.18); bt += 0.62
k0, k1 = S["bang"]["s"], S["chair"]["s"]
pad([hz(35), hz(42), hz(47)], k0-0.1, k1+0.4, g=0.2, cutoff=400)
c0, c1 = S["chair"]["s"], S["choice"]["s"]
pad([hz(38), hz(45), hz(50)], c0, c1, g=0.1, cutoff=500)
mb = [81, 84, 88, 86, 84, 81, 79, 81]; t = c0+0.3; i = 0
while t < c1-0.3:
    add(mus, pl(round(hz(mb[i % 8]), 2)), t, 0.05); t += 0.55; i += 1
c0, c1 = S["choice"]["s"], S["end"]["s"]
pad([hz(38), hz(45), hz(53)], c0+0.2, c1+0.5, g=0.12, cutoff=600)
tick = bp(rng.standard_normal(int(0.03*SR)), 2000, 7000)*env_exp(int(0.03*SR), 0.006)
tt = c0 + 0.5; k2 = 0
while tt < c1 - 0.1:
    add(mus, tick, tt, 0.18 if k2 % 2 == 0 else 0.11)
    if k2 % 4 == 0: add(mus, thump(46, 0.5), tt, 0.25)
    tt += 0.5; k2 += 1
seq2 = [62, 65, 69, 70, 69, 65]; tt = c0 + 1.0; k2 = 0
while tt < c1 - 0.5:
    add(mus, pl(round(hz(seq2[k2 % 6]), 2)), tt, 0.07); tt += 1.0; k2 += 1
e0 = S["end"]["s"]
pad([hz(50), hz(57), hz(62), hz(65)], e0, TOTAL+0.2, g=0.13, cutoff=1400)
for j, n in enumerate([62, 65, 69, 74, 72, 69, 74]):
    add(mus, pl(round(hz(n), 2)), e0+0.3+j*0.42, 0.16)
mus = reverb(mus, 2.5, 0.6, wet=0.35, bright=4500)

# ------------------------------------------------ SFX
sfx = np.zeros(N)
def whoosh(dur=0.6, lo=300, hi=4000, g=1.0):
    n = int(dur*SR); x = rng.standard_normal(n)
    e = np.sin(np.linspace(0, np.pi, n))**2
    y = np.zeros(n); seg = 1024
    for a in range(0, n, seg):
        f = lo + (hi-lo)*(a/n)
        y[a:a+seg] = bp(x[a:a+seg], max(60, f*0.6), min(20000, f*1.4), 1)
    return fade(y*e, 0.01, 0.05)*g
def impact(g=1.0, f=60):
    n = int(2.0*SR)
    x = tone(lambda t: f*(1+2*np.exp(-t*12)), 2.0)*env_exp(n, 0.45)
    x += lp(rng.standard_normal(n), 2500)*env_exp(n, 0.08)*0.6
    return reverb(fade(x, 0.001, 0.3), 2.5, 0.7, 0.35)*g
def clang(g=1.0, base=180):
    n = int(1.8*SR); x = np.zeros(n)
    for m, a, d in [(1, 1, .5), (2.76, .6, .35), (5.4, .45, .22), (8.93, .3, .15), (0.5, .5, .4), (13.3, .15, .08)]:
        x += a*tone(base*m, 1.8)*env_exp(n, d)
    hit = lp(rng.standard_normal(int(0.02*SR)), 4000)
    x[:len(hit)] += hit*1.5
    x += thump(70, 1.8)[:n]*0.8
    return reverb(fade(x, 0.0005, 0.2), 2.2, 0.55, 0.45)*g/3
def click(g=1.0, f=3000):
    n = int(0.02*SR); return bp(rng.standard_normal(n), f*0.5, min(f*2, 20000))*env_exp(n, 0.003)*g
def buzz(dur=0.9, g=1.0):
    n = int(dur*SR); t = np.arange(n)/SR
    x = np.sign(np.sin(2*np.pi*165*t))*0.5 + np.sin(2*np.pi*82*t)
    gate = ((t % 0.45) < 0.32).astype(float); gate = np.convolve(gate, np.ones(400)/400, 'same')
    return lp(x, 900)*gate*g
def ding(g=1.0):
    n = int(1.2*SR); x = np.zeros(n)
    for f, d, a in [(hz(84), 0.0, 1), (hz(91), 0.12, .8)]:
        s = int(d*SR); y = (tone(f, 1.2-d) + 0.3*tone(f*2.01, 1.2-d))*env_exp(n-s, 0.25)
        x[s:] += a*y
    return reverb(x, 1.0, 0.3, 0.2)*g
def hiss(dur=1.0, g=1.0):
    n = int(dur*SR); x = bp(rng.standard_normal(n), 2500, 9000)
    e = np.minimum(1, np.arange(n)/(0.05*SR))*env_exp(n, dur*0.6)
    return x*e*g
def step(g=1.0):
    n = int(0.09*SR); x = lp(rng.standard_normal(n), 900)*env_exp(n, 0.02) + thump(90, 0.09)[:n]*0.6
    return x*g
def paper(dur=0.35, g=1.0):
    n = int(dur*SR); x = bp(rng.standard_normal(n), 1500, 8000)
    am = np.abs(lp(rng.standard_normal(n), 30)); am /= am.max()
    return fade(x*am, 0.01, 0.05)*g
def marker(dur=0.3, g=1.0):
    n = int(dur*SR); t = np.arange(n)/SR
    x = bp(rng.standard_normal(n), 3000, 7000)*(0.6+0.4*np.sin(2*np.pi*14*t)) + 0.2*tone(lambda t: 1800+300*np.sin(2*np.pi*7*t), dur)
    return fade(x, 0.02, 0.06)*g

# ===== EP7 SFX =====
def chain(g=1.0, n=7, dur=0.7):
    out = np.zeros(int((dur+0.5)*SR))
    for k in range(n):
        s = int(rng.uniform(0, dur)*SR); f = rng.uniform(2400, 4200); x = (tone(f, 0.18)+0.5*tone(f*1.47, 0.18))
        x = x*env_exp(len(x), 0.03); x[:int(0.004*SR)] += hp(rng.standard_normal(int(0.004*SR)), 3000)*0.6
        if s+len(x) < len(out): out[s:s+len(x)] += x*rng.uniform(.4, 1)
    return reverb(out, 0.8, 0.25, 0.25)*g
def creak(dur=1.6, g=1.0):
    t = np.arange(int(dur*SR))/SR; f = 90+40*np.sin(2*np.pi*0.7*t)+rng.uniform(0, 8, len(t))
    x = np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*(0.5+0.5*np.sin(2*np.pi*13*t))
    return fade(bp(x, 300, 2500), 0.1, 0.4)*g
def walltap(g=1.0):
    n = int(0.22*SR); x = lp(rng.standard_normal(n), 900)*env_exp(n, 0.018) + thump(95, 0.22)[:n]*0.9
    return reverb(x, 0.9, 0.35, 0.3)*g
def doorbang(g=1.0):
    n = int(0.5*SR); x = lp(rng.standard_normal(n), 1400)*env_exp(n, 0.03) + thump(70, 0.5)[:n]*1.2
    return reverb(x, 1.0, 0.35, 0.25)*g
def clink(g=1.0):
    n = int(0.6*SR); x = (tone(3100, 0.6)+0.6*tone(4700, 0.6))[:n]*env_exp(n, 0.08)
    return reverb(x, 0.6, 0.3, 0.2)*g
LL = L["tap"]
add(sfx, impact(0.30, 46), 0.02)
for k in range(10): add(sfx, click(0.10, 4000), 0.35+k*0.11)
add(sfx, chain(0.14, 7, 0.4), S["vote"]["s"]+0.95); add(sfx, creak(1.4, 0.06), S["vote"]["s"]+1.2)
add(sfx, whoosh(0.6, 200, 2500, 0.15), S["living"]["s"]-0.25)
add(sfx, clink(0.08), S["living"]["s"]+0.5); add(sfx, clink(0.06), S["living"]["s"]+0.62)
add(sfx, whoosh(0.6, 200, 2500, 0.15), S["bag7"]["s"]-0.25); add(sfx, paper(0.35, 0.12), S["bag7"]["s"]+0.2)
for k in range(9): add(sfx, click(0.07, 2500), S["bag7"]["s"]+0.5+k*0.12)
add(sfx, whoosh(0.7, 150, 1500, 0.18), S["tap"]["s"]-0.3)
for tp in C["taps"]: add(sfx, walltap(0.5), tp)
add(sfx, impact(0.4, 48), LL[1]["s"]-0.05)
add(sfx, whoosh(0.6, 200, 2500, 0.15), S["sms7"]["s"]-0.25)
add(sfx, buzz(0.38, 0.07), S["sms7"]["s"]+0.6); add(sfx, buzz(0.3, 0.05), S["sms7"]["s"]+1.5)
add(sfx, whoosh(0.8, 150, 1500, 0.2), S["street7"]["s"]-0.35)
add(sfx, fade(lp(rng.standard_normal(int(3.2*SR)), 160)*(0.6+0.4*np.sin(2*np.pi*28*np.arange(int(3.2*SR))/SR)), 0.5, 0.8), S["street7"]["s"], 0.06)
add(sfx, thump(110, 0.3), S["street7"]["s"]+1.35, 0.35)
for k in range(5): add(sfx, step(0.10), S["street7"]["s"]+1.6+k*0.38)
for kn in C["knocks"]: add(sfx, doorbang(0.55), kn)
add(sfx, whoosh(0.5, 200, 2000, 0.12), S["chair"]["s"]-0.2)
add(sfx, impact(0.5, 44), L["chair"][1]["e"]+0.25)
add(sfx, impact(0.8, 42), S["choice"]["s"]-0.04)
add(sfx, whoosh(0.6, 300, 4000, 0.18), S["choice"]["s"]+0.2); add(sfx, whoosh(0.6, 300, 4000, 0.18), S["choice"]["s"]+0.3)
add(sfx, whoosh(0.9, 200, 3000, 0.2), S["end"]["s"]-0.3)
add(sfx, click(0.5, 2000), C["tap"]); add(sfx, ding(0.12), C["tap"]+0.05)

sf.write("vo_only.wav",vo.astype(np.float32),SR)
sf.write("bg_only.wav",(mus*0.55*duck+sfx*0.9*(1-0.6*act)).astype(np.float32),SR)
# ------------------------------------------------ MIX
mix = vo*1.0 + mus*0.55*duck + sfx*0.9*(1-0.6*act)
mix = hp(mix, 30)
# soft limiter
peak = np.abs(mix).max(); mix = mix/peak*0.98
mix = np.tanh(mix*1.4)/np.tanh(1.4)
mix = mix/np.abs(mix).max()*0.89
st = np.stack([mix, mix], 1)
# subtle stereo width on music/sfx via small delay
d = int(0.012*SR); w = (mus*0.55*duck + sfx*0.9)/peak*0.98*0.15
st[d:, 1] += w[:-d] * 0.5; st[:, 0] -= 0
st = st/np.abs(st).max()*0.89
sf.write("mix.wav", st.astype(np.float32), SR)
print("ok", TOTAL)
