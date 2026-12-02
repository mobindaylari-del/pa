# usage: python3 el_build.py  (run inside build dir; reads units.json)
import json, numpy as np, soundfile as sf, librosa, re, os
CFG=json.load(open("units.json"))
EL=CFG["el"]; UNITS=CFG["units"]; SPLIT=CFG.get("split",{}); PICK=CFG.get("pick",{}); PITCH=CFG.get("pitch",{})
SR=44100
sc=json.load(open("script.json")); S={s["scene"]:s for s in sc}
def wlen(w): return len(re.sub(r"[‌ً-ٟ.،:؟!…|«»]","",w))+2.0
def words_for(x,text):
    v=librosa.effects.split(x,top_db=32,frame_length=512,hop_length=128)
    spans=[(p/SR,q/SR) for p,q in v]; tot=sum(q-p for p,q in spans)
    def mp(t):
        for p,q in spans:
            if t<=q-p: return p+t
            t-=q-p
        return spans[-1][1]
    ws=text.split(); W=sum(wlen(w) for w in ws); c=0; out=[]
    for w in ws:
        s0=tot*c/W; c+=wlen(w); e0=tot*c/W
        out.append([w,round(mp(s0)+0.005,3),round(mp(e0-0.005),3)])
    return out
for unit,lines in UNITS.items():
    f=EL+unit+"_"+PICK.get(unit,"a")+".wav"
    y,_=librosa.load(f,sr=SR)
    if unit in PITCH: y=librosa.effects.pitch_shift(y,sr=SR,n_steps=PITCH[unit])
    iv=librosa.effects.split(y,top_db=38,frame_length=1024,hop_length=256)
    n=len(lines)
    if unit in SPLIT:
        segs=[]; st=iv[0][0]
        for c in SPLIT[unit]:
            if isinstance(c,list): e,s2=int(c[0]*SR),int(c[1]*SR)
            else:
                c=int(c*SR); e=max([b for a,b in iv if b<=c] or [c]); s2=min([a for a,b in iv if a>=c] or [c])
            segs.append((st,e)); st=s2
        segs.append((st,iv[-1][1]))
    else:
        gaps=[(iv[i][1],iv[i+1][0]) for i in range(len(iv)-1) if (iv[i+1][0]-iv[i][1])/SR>0.15]
        bounds=sorted(sorted(gaps,key=lambda g:-(g[1]-g[0]))[:n-1])
        segs=[]; st=iv[0][0]
        for g in bounds: segs.append((st,g[0])); st=g[1]
        segs.append((st,iv[-1][1]))
    print(os.path.basename(f),[(round(a/SR,2),round(b/SR,2)) for a,b in segs])
    assert len(segs)==n,(unit,len(segs),n)
    for (scene,li),(a,b) in zip(lines,segs):
        a=max(0,a-int(0.03*SR)); b=min(len(y),b+int(0.06*SR)); x=y[a:b].copy()
        x[:int(0.01*SR)]*=np.linspace(0,1,int(0.01*SR)); x[-int(0.03*SR):]*=np.linspace(1,0,int(0.03*SR))
        l=S[scene]["lines"][li]; l.update(audio=x,text=l["d"],words=words_for(x,l["d"]))
for key,f in CFG.get("extra",{}).items():
    scene,li=key.split(":"); li=int(li); x,_=librosa.load(f,sr=SR); l=S[scene]["lines"][li]; l.update(audio=x,text=l["d"],words=words_for(x,l["d"]))
for key,d in CFG.get("silent",{}).items():
    scene,li=key.split(":"); li=int(li); l=S[scene]["lines"][li]; l.update(audio=np.zeros(int(d*SR)),text=l["d"],words=[])
os.makedirs("vo_el",exist_ok=True); k=0
for s in sc:
    for l in s["lines"]:
        x=l.pop("audio"); f=f"vo_el/{k:02d}.wav"; sf.write(f,x,SR); k+=1
        l.update(file=f,dur=round(len(x)/SR,3))
json.dump(sc,open("script_timed.json","w"),ensure_ascii=False,indent=1)
print("lines",k)
