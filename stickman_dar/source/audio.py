# Original sound design, synthesised from scratch with numpy; timings come from events.json
import json,sys,wave,numpy as np
SR=48000;ev=json.load(open('events.json'));D=ev['dur'];n=int(D*SR);t=np.arange(n)/SR;R=np.random.default_rng(7)
def bp(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);g=1/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4);return np.fft.irfft(F*g,len(x))
def env(k):a=np.array(k,float);return np.interp(t,a[:,0],a[:,1])
dry=np.zeros((2,n));wet=np.zeros((2,n))
def put(s,at,g,pan=0,rv=.25):
    i=int(at*SR);s=s[:max(0,n-i)]
    if i<0 or not len(s):return
    for c,p in((0,1-pan),(1,1+pan)):dry[c,i:i+len(s)]+=s*g*p;wet[c,i:i+len(s)]+=s*g*p*rv
def nz(d,lo,hi,dec):m=int(d*SR);x=bp(R.standard_normal(m),lo,hi);x/=np.abs(x).max();return x*np.exp(-np.arange(m)/SR/dec)*np.minimum(1,np.arange(m)/90)
def tone(f0,f1,d,dec):m=int(d*SR);u=np.arange(m)/SR;return np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-u*30))/SR)*np.exp(-u/dec)*np.minimum(1,u/.002)
def breath(at,d,g,pan,lo=500,hi=2200):
    m=int(d*SR);x=bp(R.standard_normal(m),lo,hi);x/=np.std(x);put(x*np.sin(np.pi*np.linspace(0,1,m)**.6)**2,at,g,pan,.3)
T=ev['T'];hit=T['hit']
def boom(at,g,lo=34,d=1.1):put(tone(92,lo,d,d*.3),at,g,.25,.5);put(nz(.5,60,700,.11),at,g*.55,.25,.6);put(nz(.12,900,3600,.02),at,g*.18,.25,.4)
for i,h in enumerate(ev['heaves']):                                   # shoulders against the wood
    boom(h,.30+.03*i,46,.6);breath(h-.32,.42,.030,-.1,220,900);put(nz(.5,140,520,.2),h+.02,.10,.3)
breath(T['wind'],.7,.045,-.1,300,1300);boom(hit,1.0,30,1.6);put(nz(.9,120,1500,.22),hit,.35,.2,.7)
for i in range(16):put(nz(.06,900,4200,.012),hit+.12+R.random()*.9,.05*R.random()+.015,R.random()*.8-.1,.5)  # falling grit
for s in ev['crowd']:put(tone(105,52,.2,.05),s,.09,-.25);put(nz(.12,200,1600,.03),s,.05,-.25)
for s in ev['falls']:put(tone(88,44,.35,.09),s,.24,-.3,.4);put(nz(.25,150,1300,.06),s,.12,-.3,.4)
for k in range(3):breath(7.15+k*.95,.6,.016,-.35,350,1500)
for s in ev['hero']:put(tone(130,75,.12,.03),s,.13);put(nz(.09,700,3800,.018),s,.07)
put(nz(.05,1800,7000,.008),T['grip']-.03,.20,.2,.5);put(tone(620,540,.25,.05),T['grip'],.05,.2,.6)          # hand on iron
put(nz(.08,700,3000,.014),T['pull'],.30,.25,.6);boom(T['pull']+.02,.35,40,.8)                                # latch gives
# hinge creak: stick-slip pulses whose rate follows the real door speed
v=np.abs(np.interp(t,np.arange(len(ev['door']))/50,ev['door']));ph=np.cumsum(26+70*v+9*np.sin(2*np.pi*.9*t))/SR;p=(ph%1.0)
cr=np.exp(-p*9)*np.sin(2*np.pi*np.cumsum(410+190*v+40*np.sin(2*np.pi*1.7*t))/SR);cr=bp(cr,250,2600)*np.clip(v*2.2,0,1);cr/=np.abs(cr).max()
rum=bp(R.standard_normal(n),45,240);rum=rum/np.std(rum)*np.clip(v*1.6,0,1)
for c,q in((0,.85),(1,1.15)):dry[c]+=cr*.05*q+rum*.035*q;wet[c]+=cr*.07*q+rum*.02
MUSIC='--sfx' not in sys.argv   # --sfx: effects only, for adding a licensed track when publishing
def pad(fs,e,g):
    if not MUSIC:return
    for i,f in enumerate(fs):
        for c in(0,1):
            x=sum(np.sin(2*np.pi*f*h*(1+(.0012 if c else -.0012)*(i%2*2-1))*t+i*1.7+h+c)*(.55**(h-1))*(1+.15*np.sin(2*np.pi*(.13+.03*i)*t+h)) for h in(1,2,3,4))
            wet[c]+=x*e*g/len(fs);dry[c]+=x*e*g*.35/len(fs)
L0=T['pull']+.15
pad([49,73.42,98,116.54],env([[0,0],[1,.75],[5.2,1],[hit-.05,1.3],[hit+.05,.25],[8,.55],[T['pull'],.8],[L0+.4,0],[D,0]]),.13)
pad([103.83],env([[0,0],[3,0],[hit-.05,1],[hit+.05,0],[8.6,0],[T['pull'],.8],[L0+.2,0],[D,0]]),.05)
pad([98,146.83,196,246.94,293.66],env([[0,0],[L0,0],[T['let'],1],[14.5,1.05],[D-.5,1.15],[D,0]]),.16)
pad([392,493.88,587.33],env([[0,0],[L0+1,0],[T['let']+.6,.7],[15.4,1.1],[D,0]]),.055)
air=bp(R.standard_normal(n),900,5200);air=air/np.std(air)*env([[0,0],[L0,0],[T['let'],1],[D-.4,.8],[D,0]]);wet+=air*.012*MUSIC
def bell(f,at,g):
    if not MUSIC:return
    m=int(2.6*SR);u=np.arange(m)/SR;put(sum(a*np.sin(2*np.pi*f*h*u)*np.exp(-u*k) for h,a,k in((1,1,1.8),(2.01,.35,3),(3.98,.12,6)))*np.minimum(1,u/.006),at,g,0,1)
for f,a in((392,11.0),(493.88,11.6),(587.33,12.2),(783.99,12.75),(587.33,13.6),(659.26,14.1),(783.99,14.6),(987.77,15.2)):bell(f,a,.045)
# reverb
m=int(2.4*SR);out=np.zeros((2,n))
for c in(0,1):
    ir=bp(R.standard_normal(m),180,5200)*np.exp(-np.arange(m)/SR/.55);ir/=np.sqrt((ir**2).sum());L=n+m
    out[c]=dry[c]+.55*np.fft.irfft(np.fft.rfft(wet[c],L)*np.fft.rfft(ir,L),L)[:n]
for c in(0,1):   # phone speakers drop sub-bass: tame it and move its punch into audible harmonics
    low=bp(out[c],1,130);k=np.abs(low).max()+1e-9;h=bp(np.tanh(low/k*5),150,900)
    out[c]=out[c]-.72*low+.38*k*h
out*=env([[0,0],[.15,1],[D-.5,1],[D,0]]);out=np.tanh(out/np.abs(out).max()*1.5)*.8
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out.T*32767).astype('<i2').tobytes())
