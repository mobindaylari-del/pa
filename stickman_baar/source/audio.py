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
T=ev['T'];H,N,G=T['he'],T['nb'],T['g']
# stone drag: noise pulsing with the hauling step, stops the moment the stone stops
def drag(ph,stop,g,pan):
    pulse=np.clip(.5+.5*np.cos(2*np.pi*(t+ph)/ev['P']),0,1)**1.5
    x=bp(R.standard_normal(n),90,900)+.35*bp(R.standard_normal(n),1200,3600);x/=np.std(x)
    x*=(.12+pulse)*np.interp(t,[0,.3,stop,stop+.1],[0,1,1,0])*g
    dry[0]+=x*(1-pan);dry[1]+=x*(1+pan);wet[0]+=x*.15;wet[1]+=x*.15
drag(0,H['strain'],.055,-.2);drag(.3,N['strain'],.022,.5)
crowd=bp(R.standard_normal((n)),70,420);crowd/=np.std(crowd)
crowd*=(.6+.4*np.sin(2*np.pi*t/1.4)*np.sin(2*np.pi*t/.9))*env([[0,.03],[5,.028],[6.2,.014],[12,.016],[D,.01]]);wet+=crowd;dry+=crowd*.4
for s in ev['steps']:
    a=s['t'];pan=-.05 if s['who']=='H' else .3;g=1 if s['who']=='H' else .45
    if s['light']:put(tone(130,75,.12,.03),a,.13*g,pan);put(nz(.09,700,3800,.018),a,.07*g,pan)
    else:put(tone(95,48,.25,.06),a,.26*g,pan);put(nz(.2,150,1400,.045),a,.10*g,pan)
def breath(at,d,g,pan,lo=500,hi=2200):
    m=int(d*SR);x=bp(R.standard_normal(m),lo,hi);x/=np.std(x);put(x*np.sin(np.pi*np.linspace(0,1,m)**.6)**2,at,g,pan,.3)
breath(3.05,.7,.030,0,250,1100);breath(3.95,.45,.018,0);breath(4.6,.5,.015,0);breath(6.45,1.0,.030,0,350,1700);breath(11.7,.8,.016,.25,350,1700)
put(tone(70,38,.5,.14),3.05,.4)                                   # the stone locks
for x,l,g,pan in((H,'he',1,0),(N,'nb',.8,.2),(G,'g',.35,.6)):
    put(nz(.22,1500,6000,.06),x['R']-.03,.09*g,pan)               # rope sliding out of the palm
    a=ev['land'][l];put(tone(120,50,.4,.09),a,.42*g,pan,.6);put(nz(.3,200,2600,.05),a,.22*g,pan,.6);put(nz(.15,300,2200,.03),a+.09,.09*g,pan,.5)
put(nz(.14,250,1500,.03),9.83,.12,.05);put(tone(150,95,.1,.03),9.83,.12,.05)  # hand on shoulder
# score: tense low drone -> opens to major when the hero lets go
MUSIC='--sfx' not in sys.argv   # --sfx: effects only, for adding a licensed track when publishing
def pad(fs,e,g):
    if not MUSIC:return
    for i,f in enumerate(fs):
        for c in(0,1):
            x=sum(np.sin(2*np.pi*f*h*(1+(.0012 if c else -.0012)*(i%2*2-1))*t+i*1.7+h+c)*(.55**(h-1))*(1+.15*np.sin(2*np.pi*(.13+.03*i)*t+h)) for h in(1,2,3,4))
            wet[c]+=x*e*g/len(fs);dry[c]+=x*e*g*.35/len(fs)
r=H['R']
pad([55,82.41,110,130.81],env([[0,0],[1,.8],[4.8,1],[r-.15,1.25],[r,0],[D,0]]),.13)
pad([116.54],env([[0,0],[3,0],[r-.15,.8],[r,0],[D,0]]),.05)       # semitone tension
pad([87.31,130.81,174.61,220,261.63],env([[0,0],[r+.35,0],[7.4,.8],[9.6,.7],[10.8,.45],[11.2,.45],[12.3,1],[D-.6,1.05],[D,0]]),.15)
pad([349.23,392,523.25],env([[0,0],[11.4,0],[12.6,.6],[14.6,1],[D,0]]),.05)
def bell(f,at,g):
    if not MUSIC:return
    m=int(2.6*SR);u=np.arange(m)/SR;put(sum(a*np.sin(2*np.pi*f*h*u)*np.exp(-u*k) for h,a,k in((1,1,1.8),(2.01,.35,3),(3.98,.12,6)))*np.minimum(1,u/.006),at,g,0,1)
for f,a in((349.23,6.75),(440,7.15),(523.25,7.6),(440,11.75),(523.25,12.05),(698.46,12.45),(587.33,G['R']+.1),(698.46,G['R']+.55)):bell(f,a,.045)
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
