import json,sys
cfg=json.load(open("tl.json"))
sc=json.load(open("script_timed.json"))
KEY=cfg.get("key",[]); lead=cfg.get("lead",{}); pre=cfg.get("pre",{}); post=cfg.get("post",{})
t=cfg.get("t0",0.6)
scenes=[]; lines=[]
for s in sc:
    name=s["scene"]
    if name=="choice": t+=0.3
    if name=="end": t+=0.3
    t+=lead.get(name,0.0)
    st=t-pre.get(name,0.0)-lead.get(name,0.0)
    for l in s["lines"]:
        words=[{"w":w,"s":round(t+a,3),"e":round(t+b,3),"k":(w in KEY)} for w,a,b in l["words"]]
        lines.append({"scene":name,"who":l.get("who","narr"),"text":l["text"],"s":round(t,3),"e":round(t+l["dur"],3),"gap":l["gap"],"file":l["file"],"words":words})
        g=l["gap"] if name=="end" else max(0.22,l["gap"]*0.62)
        lines[-1]["gap"]=g
        t+=l["dur"]+g
    t+=post.get(name,0.0)
    scenes.append({"name":name,"s":round(max(0,st),3)})
scenes[0]["s"]=0.0
for i,s in enumerate(scenes):
    s["e"]=scenes[i+1]["s"] if i+1<len(scenes) else round(t+cfg.get("tail",2.4),3)
total=scenes[-1]["e"]
S={s["name"]:s for s in scenes}
cues={k:(round(S[v[0]]["s"]+v[1],3) if isinstance(v,list) else v) for k,v in cfg.get("cues",{}).items()}
cues.setdefault("tap",round(S["end"]["s"]+2.6,3))
out={"scenes":scenes,"lines":lines,"total":total,"cues":cues}
json.dump(out,open("timeline.json","w"),ensure_ascii=False,indent=1)
open("timeline.js","w").write("window.TL="+json.dumps(out,ensure_ascii=False)+";")
for s in scenes: print(s["name"],s["s"],s["e"])
print("total",total)
