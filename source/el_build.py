import json, numpy as np, soundfile as sf, librosa, re, sys
EL="elevenlabs_takes/"
# unit -> (file, [(scene, line_idx_in_scene)])
UNITS=[("hook_b",[("hook",i) for i in range(5)]),
       ("phone_b",[("phone",0)]),
       ("bsign_b",[("building",0),("sign",0)]),
       ("land_a",[("landlady",i) for i in range(4)]),
       ("you_b",[("you",0)]),
       ("land2_a",[("landlady2",0)]),
       ("sav_b",[("savings",0),("savings",1)]),
       ("clockcat_b",[("clock",0),("cat",0)]),
       ("stairs_a",[("stairs",0),("stairs",1),("basement",0)]),
       ("message_a",[("message",0)]),
       ("choice_a",[("choice",i) for i in range(5)]+[("end",0)])]
REPLACE={("choice",3):"alef_b"}
OVR=json.loads(sys.argv[1]) if len(sys.argv)>1 else {}
SR=44100
sc=json.load(open("script.json")); S={s["scene"]:s for s in sc}
def wlen(w): return len(re.sub(r"[‌ً-ٟ.،:؟!…|]","",w))+2.0
k=0; out={}
for unit,lines in UNITS:
    unit=OVR.get(unit,unit)
    try: y,_=librosa.load(EL+unit+".mp3",sr=SR)
    except Exception as e: print("MISSING",unit); continue
    iv=librosa.effects.split(y,top_db=38,frame_length=1024,hop_length=256)
    gaps=[(iv[i][1],iv[i+1][0]) for i in range(len(iv)-1) if (iv[i+1][0]-iv[i][1])/SR>0.15]
    n=len(lines)
    bounds=sorted(sorted(gaps,key=lambda g:-(g[1]-g[0]))[:n-1])
    segs=[]; st=iv[0][0]
    for g in bounds: segs.append((st,g[0])); st=g[1]
    segs.append((st,iv[-1][1]))
    print(unit,[(round(a/SR,2),round(b/SR,2)) for a,b in segs])
    for (scene,li),(a,b) in zip(lines,segs):
        a=max(0,a-int(0.03*SR)); b=min(len(y),b+int(0.06*SR))
        x=y[a:b].copy()
        if (scene,li) in REPLACE:
            z,_=librosa.load(EL+REPLACE[(scene,li)]+".mp3",sr=SR); zi=librosa.effects.split(z,top_db=38,frame_length=1024,hop_length=256)
            x=z[max(0,zi[0][0]-int(0.03*SR)):min(len(z),zi[-1][1]+int(0.06*SR))].copy(); x[:int(0.01*SR)]*=np.linspace(0,1,int(0.01*SR)); x[-int(0.03*SR):]*=np.linspace(1,0,int(0.03*SR))
        l=S[scene]["lines"][li]; text=l["d"].replace("|"," ").replace("  "," ").strip()
        # word timing over speech-only time
        v=librosa.effects.split(x,top_db=32,frame_length=512,hop_length=128)
        spans=[(p/SR,q/SR) for p,q in v]; tot=sum(q-p for p,q in spans)
        def mp(t):
            for p,q in spans:
                if t<=q-p: return p+t
                t-=q-p
            return spans[-1][1]
        ws=text.split(); W=sum(wlen(w) for w in ws); c=0; words=[]
        for w in ws:
            s0=tot*c/W; c+=wlen(w); e0=tot*c/W
            words.append([w,round(mp(s0)+0.005,3),round(mp(e0-0.005),3)])
        f=f"vo_el/{k:02d}.wav"; sf.write(f,x,SR); k+=1
        l.update(file=f,dur=round(len(x)/SR,3),words=words,text=text,who=l.get("who","narr"))
json.dump(sc,open("script_timed.json","w"),ensure_ascii=False,indent=1)
