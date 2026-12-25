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
C=ev['cut'];B=ev['beat'];W=ev['walk'];FL=ev['floor']
def breath(at,d,g,pan,lo=500,hi=2200):
    m=int(d*SR);x=bp(R.standard_normal(m),lo,hi);x/=np.std(x);put(x*np.sin(np.pi*np.linspace(0,1,m)**.6)**2,at,g,pan,.3)
MUSIC='--sfx' not in sys.argv   # --sfx: effects only, for adding a licensed track when publishing
def pad(fs,e,g):
    if not MUSIC:return
    for i,f in enumerate(fs):
        for c in(0,1):
            x=sum(np.sin(2*np.pi*f*h*(1+(.0012 if c else -.0012)*(i%2*2-1))*t+i*1.7+h+c)*(.55**(h-1))*(1+.15*np.sin(2*np.pi*(.13+.03*i)*t+h)) for h in(1,2,3,4))
            wet[c]+=x*e*g/len(fs);dry[c]+=x*e*g*.35/len(fs)

hz=lambda m:440*2**((m-69)/12)
def pluck(m,at,g,pan=0,bright=.5,dec=1.6,det=0.):      # music-box tine: inharmonic partials + tiny pick click
    if not MUSIC:return
    f=hz(m)*(1+det);k=int(dec*1.8*SR);u=np.arange(k)/SR
    x=sum(q*np.sin(2*np.pi*f*r*u)*np.exp(-u*d/dec) for r,q,d in((1,1,3),(2.0,.42,4),(3.01,.3*bright,6),(5.4,.22*bright,11),(8.9,.09*bright,18)))
    x[:int(.004*SR)]*=np.linspace(0,1,int(.004*SR));put(x,at,g,pan,.5)
def keys(ms,at,g,pan=0,dec=2.6):                      # soft felt-piano chord/notes
    if not MUSIC:return
    for i,m in enumerate(ms):
        f=hz(m);k=int(dec*1.6*SR);u=np.arange(k)/SR;x=sum(np.sin(2*np.pi*f*h*u*(1+.0004*h*h))*.55**(h-1)*np.exp(-u*(1.1+.5*h)/dec*1.6) for h in range(1,7));put(x*np.minimum(1,u/.007),at+.012*i,g,pan,.6)
# ---- puppet waltz in A minor: loses a layer with every string ----
mel=[76,81,84,81, 75,81,83,81, 76,80,83,80, 76,81,84,88, 86,84,83,81, 80,83,76,80, 81,84,81,76, 81,80,81,69]
i=0
while i*B/4<C['hd']-.05:
    at=.1+i*B/4;m=mel[i%len(mel)];w=np.interp(at,[0,C['nh'],C['hd']],[0,0,-.022])*(1 if i%2 else .4)   # sags out of tune
    if at<C['nh'] or (at<C['fh'] and i%2==0) or (at<C['k0'] and i%4==0) or i%4==0:pluck(m,at,.12,.18,.6,1.0,w)
    if i%4==0 and at<C['fh']:pluck([57,52,56,57,53,52,57,52][(i//4)%8],at,.16,-.2,.35,1.3,w)
    if i%4==2 and at<C['nh']:
        for q in(60,64):pluck(q,at,.055,-.05,.3,.8,w)
    i+=1
# ---- learning to stand: single hesitant notes, then warm C major ----
for at,m in((10.35,64),(10.95,67),(11.55,71),(13.1,64),(13.55,67),(14.0,72)):keys([m],at,.13,.05)
keys([48,55,60,64],14.3,.10,-.05,3.4)
ch=[[48,55,64,67],[43,55,62,71],[45,57,60,64],[41,53,60,69]];tune=[(0,76),(.4,79),(.8,84),(1.2,83),(1.6,81),(2.0,79),(2.4,84),(2.8,88)]
for j in range(4):keys(ch[j],W+j*.8,.085,-.12,2.2);[pluck(ch[j][q%4]+12,W+j*.8+q*.2,.04,.25,.4,.8) for q in range(4)]
for d,m in tune:keys([m],W+d,.12,.12,2.4)
pad([130.81,196,261.63,329.63],env([[0,0],[13.9,0],[15.6,.7],[D-.6,1.1],[D,0]]),.10)
pad([110,164.81,220],env([[0,0],[1,.35],[C['nh'],.5],[C['hd']-.1,.9],[C['hd'],0],[D,0]]),.07)
# ---- effects ----
def snap(at,g,f):
    put(nz(.05,1600,7500,.009),at,.42*g,.05,.5);k=int(.7*SR);u=np.arange(k)/SR           # string breaks and sings
    put(sum(np.sin(2*np.pi*np.cumsum(f*h*(1-.25*np.minimum(1,u*2.2)))/SR)/h**1.3 for h in(1,2,3,4,5))*np.exp(-u*8),at,.14*g,.1,.6)
    put(nz(.28,700,4200,.09),at+.02,.10*g,.2,.4)
for k,f in(('nh',392),('fh',330),('k1',294),('k0',277),('hd',196)):snap(C[k],1.3 if k=='hd' else 1,f)
def creak(at,d,f0,f1,g):k=int(d*SR);u=np.linspace(0,1,k);p=np.cumsum(38+55*u)/SR%1;x=np.exp(-p*8)*np.sin(2*np.pi*np.cumsum(f0+(f1-f0)*u)/SR);put(bp(x,300,3000)*np.sin(np.pi*u)**.6,at,g,.1,.4)
for at,d in((3.72,.4),(4.5,.42),(5.88,.26),(6.66,.18),(8.12,.13)):creak(at,d,420,720,.16)   # taut string strains
for at in(4.12,4.92):put(nz(.12,500,2600,.03),at,.18,.1,.4)
# wooden joints: the troupe clacks on every beat; the hero stops at 3 s
at=.4*B
while at<D:
    q=float(env([[0,.5],[8.2,.5],[8.9,.16],[15,.12],[D,.06]])[int(at*SR)])
    for r in range(5):a=at+R.random()*.05;f=700+500*R.random();put(tone(f,f*.8,.06,.012),a,.055*q*2,R.random()*1.4-.7,.5);put(nz(.03,900,4500,.005),a,.05*q*2,R.random()*1.4-.7,.5)
    if at<3:put(tone(210,150,.09,.02),at+.1,.14,0,.3);put(nz(.05,500,2600,.01),at+.1,.10)
    at+=B
def thud(at,g):put(tone(190,82,.4,.09),at,.55*g,0,.4);put(nz(.35,140,1100,.07),at,.42*g,0,.5)
def clat(at,g,k=5):
    for r in range(k):a=at+R.random()*.16;f=420+500*R.random();put(tone(f,f*.75,.08,.016),a,.13*g,R.random()*.8-.4,.4)
thud(ev['kneel'],.6);clat(ev['kneel'],1);thud(FL,1.05);clat(FL,1.5,9);clat(FL+.2,.5,4);thud(ev['slam'],.75);clat(ev['slam'],.9)
breath(9.45,.7,.035,0,350,1700);breath(10.25,.6,.04,0,450,2100);breath(11.5,.45,.05,0,450,2300);breath(12.55,.6,.045,0,350,1700);breath(13.3,.8,.045,0,450,2100);breath(15.0,.7,.04,0,380,1800)
for s in ev['steps']:
    g=1 if s>W else .7;put(tone(240,130,.1,.025),s,.20*g);put(nz(.08,500,3000,.016),s,.13*g)
# reverb
m=int(2.4*SR);out=np.zeros((2,n))
for c in(0,1):
    ir=bp(R.standard_normal(m),180,5200)*np.exp(-np.arange(m)/SR/.55);ir/=np.sqrt((ir**2).sum());L=n+m
    out[c]=dry[c]+.55*np.fft.irfft(np.fft.rfft(wet[c],L)*np.fft.rfft(ir,L),L)[:n]
for c in(0,1):   # phone speakers drop sub-bass: tame it and move its punch into audible harmonics
    low=bp(out[c],1,130);k=np.abs(low).max()+1e-9;h=bp(np.tanh(low/k*5),150,900)
    out[c]=out[c]-.72*low+.38*k*h
out*=env([[0,0],[.15,1],[D-.6,1],[D,0]]);out=np.tanh(out/np.abs(out).max()*1.5)*.8
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out.T*32767).astype('<i2').tobytes())
