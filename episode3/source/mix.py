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

# ===== EP3 MUSIC =====
a0, a1 = 0.0, S["night"]["s"]
pad([hz(38), hz(45), hz(50)], a0, a1+0.6, g=0.13, cutoff=560)
for t in np.arange(0.5, S["trust"]["s"], 1.0):
    add(mus, thump(52), t, 0.24); add(mus, thump(52), t+0.22, 0.14)
for t in np.arange(S["trust"]["s"], a1, 0.7):
    add(mus, thump(50), t, 0.32); add(mus, thump(50), t+0.2, 0.2)
n0, n1 = S["night"]["s"], S["bleach"]["s"]
pad([hz(36), hz(43), hz(48)], n0-0.3, n1+0.5, g=0.18, cutoff=420)
eerie = tone(lambda t: hz(84)*(1+0.004*np.sin(2*np.pi*5*t)), n1-n0)*0.5
add(mus, lp(fade(eerie, 1.5, 0.5), 3000), n0, 0.022)
m0, m1 = S["bleach"]["s"], S["choice"]["s"]
pad([hz(41), hz(48), hz(53)], m0, m1, g=0.12, cutoff=600)
seq = [65, 68, 72, 75, 72, 68, 65, 63]; step_ = 60/88/2; i = 0; t = m0+0.3
while t < S["knock"]["s"]-0.2:
    add(mus, pl(round(hz(seq[i % 8]), 2)), t, 0.09 if i % 4 else 0.13); t += step_; i += 1
bt = S["knock"]["s"]+1.2; per = 0.9
while bt < m1-0.4:
    add(mus, thump(48), bt, 0.32); add(mus, thump(48), bt+0.2, 0.2); per = max(0.6, per*0.98); bt += per
rs = S["ask"]["e"]-2.4; rd = m1-rs
ns = rng.standard_normal(int(rd*SR)); ramp = np.linspace(0, 1, len(ns))**2
add(mus, fade(bp(ns, 400, 6000)*ramp + 0.12*tone(lambda t: 200+1600*(t/rd)**2, rd, 'saw')*ramp, 0.5, 0.01), rs, 0.08)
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

# ===== EP3 SFX =====
def woodtap(g=1.0):
    n = int(0.14*SR); x = bp(rng.standard_normal(n), 250, 2200)*env_exp(n, 0.014) + thump(120, 0.14)[:n]*0.6
    return reverb(x, 1.0, 0.3, 0.3)*g
def meow(base=650, dur=0.7, g=1.0, muffled=False):
    t = np.arange(int(dur*SR))/SR; f = base*(1+0.45*np.sin(np.pi*t/dur)**1.5 - 0.25*(t/dur))
    ph = 2*np.pi*np.cumsum(f)/SR; x = np.sin(ph)+0.5*np.sin(2*ph)+0.25*np.sin(3*ph)+0.12*np.sin(4*ph)
    x *= np.sin(np.pi*t/dur)**0.6; x = bp(x, 300, 5000)
    if muffled: x = reverb(lp(x, 700), 1.5, 0.5, 0.5)
    return x*g
def rustle(dur=0.6, g=1.0):
    n = int(dur*SR); x = hp(rng.standard_normal(n), 1800)
    am = np.abs(lp(rng.standard_normal(n), 25)); am /= am.max()+1e-9
    return fade(x*am, 0.02, 0.1)*g
def errtone(g=1.0):
    return fade(np.concatenate([tone(330, 0.16, 'sq')*0.4, tone(220, 0.3, 'sq')*0.4]), 0.005, 0.05)*g
add(sfx, impact(0.30, 46), 0.02)
for k in range(10): add(sfx, click(0.10, 4000), 0.35+k*0.11)
vL = L["vote"]; add(sfx, whoosh(0.5, 300, 3000, 0.18), vL[1]["s"]-0.6); add(sfx, rustle(0.4, 0.06), vL[1]["s"]-0.2)
add(sfx, impact(0.35, 50), S["sole"]["s"])
tL = L["trust"]; add(sfx, lp(errtone(0.12), 2000), tL[0]["e"]-0.6)
wL = L["warn"]; add(sfx, impact(0.3, 44), wL[3]["e"]+0.02)
add(sfx, whoosh(0.6, 150, 1500, 0.2), S["lockdoor"]["s"]-0.3)
lk = bp(rng.standard_normal(int(0.08*SR)), 2000, 8000)*env_exp(int(0.08*SR), 0.01); add(sfx, lk, S["lockdoor"]["s"]+0.25, 0.4); add(sfx, thump(150, 0.15), S["lockdoor"]["s"]+0.3, 0.3)
n0, n1 = S["night"]["s"], S["vent"]["e"]
add(sfx, fade(lp(rng.standard_normal(int((n1-n0)*SR)), 300), 1.0, 1.0), n0, 0.06)
add(sfx, whoosh(0.8, 200, 3000, 0.22), n0-0.35); add(sfx, rustle(1.2, 0.08), n0+0.8)
add(sfx, thump(90, 0.4), L["night"][1]["e"]-0.2, 0.25)
add(sfx, meow(640, 0.75, 0.22), C["meow"]); add(sfx, meow(300, 0.9, 0.35, True), C["answer"])
add(sfx, impact(0.4, 42), C["answer"]+0.4)
add(sfx, whoosh(0.8, 200, 3000, 0.22), S["bleach"]["s"]-0.35)
for k in range(5): add(sfx, fade(tone(1800+k*120, 0.05)*env_exp(int(0.05*SR), 0.01), 0.002, 0.01), S["bleach"]["s"]+0.8+k*1.1, 0.04)
for kt in C["knocks"]: add(sfx, woodtap(0.8), kt)
add(sfx, whoosh(0.4, 400, 3000, 0.12), S["peephole"]["s"]-0.15)
add(sfx, rustle(0.8, 0.1), S["bag"]["s"]+0.1)
aL = L["ask"]; add(sfx, rustle(0.5, 0.1), aL[0]["e"]+0.25); add(sfx, thump(110, 0.3), aL[0]["e"]+1.05, 0.45)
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
