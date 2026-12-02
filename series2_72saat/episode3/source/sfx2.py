# ===== series-2 SFX helpers =====
def chime(g=1.0):  # mall PA ding-dong
    n = int(2.2*SR); x = np.zeros(n)
    for f, d in [(hz(76), 0.0), (hz(72), 0.45)]:
        s = int(d*SR); m = n-s; y = (tone(f, m/SR) + 0.25*tone(f*2, m/SR) + 0.1*tone(f*3.01, m/SR))*env_exp(m, 0.55)
        x[s:] += y
    return reverb(fade(x, 0.003, 0.3), 2.2, 0.7, 0.4)*g
def alert_tone(dur=1.6, g=1.0):  # emergency broadcast two-tone
    t = np.arange(int(dur*SR))/SR
    x = (np.sin(2*np.pi*853*t) + np.sin(2*np.pi*960*t))*0.5
    gate = ((t % 0.5) < 0.38).astype(float); gate = np.convolve(gate, np.ones(300)/300, 'same')
    return fade(x*gate, 0.01, 0.05)*g
def alarm_bell(dur=3.0, g=1.0):
    t = np.arange(int(dur*SR))/SR; f = 700 + 500*((t*2.2) % 1)
    x = np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*0.4 + np.sin(2*np.pi*np.cumsum(f)/SR)*0.6
    return fade(lp(x, 3500), 0.02, 0.2)*g
def glass_hit(g=1.0):
    n = int(1.6*SR); x = bp(rng.standard_normal(n), 2500, 11000)*env_exp(n, 0.18)
    for k in range(18):
        s = int(rng.uniform(0.0, 0.9)*SR); m = int(0.05*SR)
        if s+m < n: x[s:s+m] += bp(rng.standard_normal(m), 4000, 12000)*env_exp(m, 0.01)*rng.uniform(.3, 1)
    x += thump(65, 1.6)[:n]*1.2
    return reverb(fade(x, 0.0005, 0.3), 1.6, 0.5, 0.3)*g
def screech(dur=1.4, g=1.0):
    t = np.arange(int(dur*SR))/SR
    x = sum(np.sin(2*np.pi*np.cumsum(f0*(1+0.02*np.sin(2*np.pi*7*t)))/SR) for f0 in (1310, 1393, 1475, 2620))
    return fade(lp(x, 6000)*np.exp(-t*1.4), 0.005, 0.3)*g/4
def heartbeat(g=1.0):
    x = np.zeros(int(0.9*SR)); a = thump(48, 0.3); b = thump(42, 0.35)
    x[:len(a)] += a; s = int(0.22*SR); x[s:s+len(b)] += b*0.8
    return lp(x, 160)*g
def rain_amb(dur, g=1.0):
    n = int(dur*SR); x = lp(hp(rng.standard_normal(n), 600), 7000)*(0.8+0.2*np.sin(2*np.pi*0.1*np.arange(n)/SR))
    return fade(x, 0.4, 0.4)*g
def clunk(g=1.0):
    n = int(0.6*SR); x = thump(80, 0.6)[:n] + lp(rng.standard_normal(n), 1800)*env_exp(n, 0.02)*0.8
    return reverb(x, 1.4, 0.5, 0.35)*g
def power_down(dur=1.4, g=1.0):
    t = np.arange(int(dur*SR))/SR; f = 120*np.exp(-t*1.6)+30
    x = np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*0.5 + np.sin(2*np.pi*np.cumsum(f*2)/SR)*0.5
    return fade(lp(x, 900), 0.005, 0.3)*g
def hum(dur, g=1.0):
    t = np.arange(int(dur*SR))/SR; x = np.sin(2*np.pi*100*t)*0.6 + np.sin(2*np.pi*200*t)*0.25 + np.sin(2*np.pi*300*t)*0.1
    return fade(x, 0.3, 0.3)*g
def music_box(notes, t0, step=0.42, g=0.08):
    for j, n in enumerate(notes):
        y = (tone(hz(n), 1.4) + 0.4*tone(hz(n)*4.02, 1.4))*env_exp(int(1.4*SR), 0.35)
        add(mus, fade(y, 0.002, 0.2), t0+j*step, g)
def pop(g=1.0):
    n = int(0.12*SR); y = tone(lambda t: 900+1400*np.exp(-t*40), 0.12)*env_exp(n, 0.03)
    return fade(y, 0.001, 0.03)*g
def keys(dur=0.7, g=1.0):
    out = np.zeros(int(dur*SR))
    for k in range(9):
        s = int(rng.uniform(0, dur-0.1)*SR); m = int(0.09*SR); f = rng.uniform(3000, 6500)
        out[s:s+m] += (tone(f, 0.09)+0.5*tone(f*1.5, 0.09))*env_exp(m, 0.02)*rng.uniform(.3, 1)
    return out*g
def static(dur, g=1.0):
    n = int(dur*SR); x = bp(rng.standard_normal(n), 800, 6000)*(0.5+0.5*np.abs(lp(rng.standard_normal(n), 20))*4)
    return fade(x, 0.02, 0.05)*g
def drone(t0, t1, notes, g=0.12, cutoff=500):
    pad([hz(n) for n in notes], t0, t1, g=g, cutoff=cutoff)
