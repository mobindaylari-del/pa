import sherpa_onnx, soundfile as sf, json, numpy as np, glob, re, librosa, os
M="../models/"
def mk(v):
    d=M+f"vits-piper-{v}"
    return sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(vits=sherpa_onnx.OfflineTtsVitsModelConfig(model=glob.glob(d+"/*.onnx")[0],tokens=d+"/tokens.txt",data_dir=d+"/espeak-ng-data",noise_scale=0.55,noise_scale_w=0.7),num_threads=8)))
V={"narr":mk("fa_IR-gyro-medium"),"landlady":mk("fa_IR-ganji_adabi-medium")}
w=M+"sherpa-onnx-whisper-medium/"
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=w+"medium-encoder.int8.onnx",decoder=w+"medium-decoder.int8.onnx",tokens=w+"medium-tokens.txt",language="fa",task="transcribe",num_threads=8,tail_paddings=2000)
SR=22050
def asr(x):
    a=librosa.resample(x,orig_sr=SR,target_sr=16000)
    a=np.concatenate([np.zeros(8000,np.float32),a,np.zeros(16000,np.float32)]).astype(np.float32)
    s=R.create_stream(); s.accept_waveform(16000,a); R.decode_stream(s); return s.result.text
def norm(s):
    s=s.replace("ي","ی").replace("ك","ک").replace("ؤ","و").replace("أ","ا").replace("آ","ا").replace("ُ","").replace("رُ","رو")
    s=re.sub(r"[ً-ٟ‌\s.،,:؟?!…\-]","",s); return s
def cer(a,b):
    a,b=norm(a),norm(b)
    d=list(range(len(b)+1))
    for i in range(1,len(a)+1):
        p=d[:]; d[0]=i
        for j in range(1,len(b)+1):
            d[j]=min(p[j]+1,d[j-1]+1,p[j-1]+(a[i-1]!=b[j-1]))
    return d[-1]/max(1,len(b))
ALT={"سیصد":"300","دو میلیون":"2 میلیون","هشتِ":"8","الف، یا ب":"الف یا ب"}
def trim(x):
    thr=0.02*np.abs(x).max(); idx=np.where(np.abs(x)>thr)[0]
    return x[max(0,idx[0]-150):idx[-1]+600]
def wlen(w): return len(re.sub(r"[‌ً-ٟ.،:؟!…]","",w))+2.5
OLD={(l.get("who","narr"),l["t"]):l for s0 in json.load(open("script_timed_v1.json")) for l in s0["lines"]}
sc=json.load(open("script.json")); k=0; log=open("best_log2.txt","w")
for s in sc:
    for l in s["lines"]:
        who=l.get("who","narr"); tts=V["landlady" if who=="landlady" else "narr"]
        if (who,l["t"]) in OLD:
            o=OLD[(who,l["t"])]; x,_=sf.read(o["file"],dtype="float32"); f=f"vo_final/{k:02d}.wav"; sf.write(f,x,SR)
            l.update(file=f,dur=o["dur"],words=o["words"],text=o["text"],who=who); k+=1; continue
        base=0.84 if who=="landlady" else 0.88
        dparts=l["d"].split("|"); tparts=l["t"].split("|")
        audio=[]; words=[]; t0=0.0
        for i,(dp,tp) in enumerate(zip(dparts,tparts)):
            ref=dp.replace("...","")
            refs=[ref]
            r2=ref
            for a,b in ALT.items(): r2=r2.replace(a,b)
            refs.append(r2)
            best=None
            for sp in [base, base-0.04, base, base+0.04, base-0.04, base]:
                x=trim(np.array(tts.generate(tp,sid=0,speed=sp).samples,dtype=np.float32))
                h=asr(x); c=min(cer(h,r) for r in refs)
                if best is None or c<best[0]: best=(c,x,h,sp)
                if best[0]<=0.1: break
            c,x,h,sp=best
            print(f"{k:02d}.{i} cer={c:.2f} sp={sp:.2f} | {ref} | {h}",file=log,flush=True)
            dur=len(x)/SR; ws=dp.split(); tot=sum(wlen(q) for q in ws); cc=0
            for q in ws:
                st=t0+dur*cc/tot; cc+=wlen(q); words.append([q,round(st,3),round(t0+dur*cc/tot,3)])
            audio.append(x); t0+=dur
            if i<len(dparts)-1:
                p=0.4 if dp.strip().endswith("...") else 0.22
                audio.append(np.zeros(int(p*SR),np.float32)); t0+=p
        x=np.concatenate(audio); f=f"vo_final/{k:02d}.wav"; sf.write(f,x,SR)
        l["file"]=f; l["dur"]=round(len(x)/SR,3); l["words"]=words; l["text"]=" ".join(p.strip() for p in dparts); l["who"]=who; k+=1
json.dump(sc,open("script_timed.json","w"),ensure_ascii=False,indent=1)
print("DONE",file=log,flush=True)
