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
RADIO_SCENES=globals().get("RADIO_SCENES",[]); DOOR_SCENES=globals().get("DOOR_SCENES",[])
RADIO=set(RADIO_SCENES); DOOR=set(DOOR_SCENES); RADIO_WHO=globals().get("RADIO_WHO","kemal"); DOOR_WHO=globals().get("DOOR_WHO","kiyan")
# ------------------------------------------------ VOICE
vo = np.zeros(N)
for l in TL["lines"]:
    x, sr = sf.read(l["file"], dtype='float32')
    x = librosa.resample(x, orig_sr=sr, target_sr=SR)
    x = fade(x, 0.005, 0.03)
    if l.get("who") == "pa":
        x = bp(x, 280, 4200, 2); x = reverb(x, 2.4, 0.7, wet=0.5, bright=3500)
    if l["scene"] in RADIO and l.get("who") == RADIO_WHO:
        x = bp(x, 420, 3000, 2); x = np.tanh(x*4)/4; x = x + bp(rng.standard_normal(len(x)), 1000, 5000)*0.012
    if l["scene"] in DOOR and l.get("who") == DOOR_WHO:
        x = lp(x, 1500, 4); x = reverb(x, 0.6, 0.25, wet=0.3, bright=1600)
    v = x[np.abs(x) > 0.02*np.abs(x).max()]
    if len(v) == 0: continue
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

mus = np.zeros(N); sfx = np.zeros(N)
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

def drillsnd(dur=2.0, g=1.0):
    t = np.arange(int(dur*SR))/SR; x = np.sign(np.sin(2*np.pi*(180+20*np.sin(2*np.pi*3*t))*t))*0.4 + bp(rng.standard_normal(len(t)), 1500, 6000)*0.6
    return fade(x, 0.05, 0.2)*g
def rumble(dur=3.0, g=1.0, rise=True):
    n = int(dur*SR); env = np.linspace(0.2, 1, n)**1.5 if rise else np.ones(n)
    x = lp(rng.standard_normal(n), 90)*env + 0.4*lp(rng.standard_normal(n), 250)*env
    return fade(x, 0.3, 0.4)*g
def rattle(dur=1.5, g=1.0):
    out = np.zeros(int(dur*SR))
    for k in range(int(dur*14)):
        s = int(rng.uniform(0, dur-0.05)*SR); m = int(0.04*SR); out[s:s+m] += bp(rng.standard_normal(m), 2500, 8000)*env_exp(m, 0.008)*rng.uniform(.3, 1)
    return out*g
def crash(g=1.0):
    n = int(3.5*SR); x = lp(rng.standard_normal(n), 400)*env_exp(n, 0.9) + bp(rng.standard_normal(n), 800, 5000)*env_exp(n, 0.5)*0.6
    for k in range(30):
        s = int(rng.uniform(0, 2.5)*SR); m = int(0.25*SR)
        if s+m < n: x[s:s+m] += (lp(rng.standard_normal(m), 900)*env_exp(m, 0.04) + thump(rng.uniform(40, 90), 0.25)[:m])*rng.uniform(.4, 1)
    return reverb(x, 1.5, 0.5, 0.3)*g
def siren(dur=6.0, g=1.0):
    t = np.arange(int(dur*SR))/SR; f = 650+250*np.sin(2*np.pi*0.35*t)
    x = np.sin(2*np.pi*np.cumsum(f)/SR)
    return fade(lp(x, 1500), 1.0, 1.0)*g
def wind(dur=6.0, g=1.0):
    n = int(dur*SR); x = bp(rng.standard_normal(n), 200, 1200)*(0.6+0.4*np.sin(2*np.pi*0.2*np.arange(n)/SR))
    return fade(x, 1.0, 1.0)*g
