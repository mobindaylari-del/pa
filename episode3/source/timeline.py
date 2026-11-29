import json,sys
sc=json.load(open(sys.argv[1] if len(sys.argv)>1 else "script_timed.json"))
KEY=["نشونش","دمپاییِ","شوهرمه.","ولایت.","پایینه.","تازه","دو","میلیون","سؤال","فهمیدی؟","آشغالا","صدایی","پاشا...","وایتکس","بهروزم.","بابامه.","زیرزمین","دروغ","راستشو","الف،","ب.","فردا","هشتِ","چهارم،"]
t=1.7
lead={"sole":0.7,"trust":0.2,"night":0.5,"vent":0.3,"bleach":0.3,"knock":1.4,"peephole":0.3,"bag":0.3,"choice":0.8,"lockdoor":0.5}
pre={"end":0.2}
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
        if name=="landlady": g=max(g,0.42)
        if name=="vent" and "صدایی" in l["text"]: g=1.6
        if name=="ask": g=2.4
        lines[-1]["gap"]=g
        t+=l["dur"]+g
    scenes.append({"name":name,"s":round(max(0,st),3)})
scenes[0]["s"]=0.0
for i,s in enumerate(scenes):
    s["e"]=scenes[i+1]["s"] if i+1<len(scenes) else round(t+0.6,3)
total=scenes[-1]["e"]
def L(n): return [l for l in lines if l["scene"]==n]
S={s["name"]:s for s in scenes}
k=S["knock"]["s"]; knocks=[k+0.15,k+0.5,k+0.85]
vl=L("vent")[2]
cues={"knocks":[round(x,3) for x in knocks],"vib":[],"meow":round(vl["e"]+0.25,3),"answer":round(vl["e"]+0.85,3),
      "tap":round(S["end"]["s"]+2.8,3),"choice":S["choice"]["s"]}
json.dump({"scenes":scenes,"lines":lines,"total":total,"cues":cues},open("timeline.json","w"),ensure_ascii=False,indent=1)
open("timeline.js","w").write("window.TL="+json.dumps({"scenes":scenes,"lines":lines,"total":total,"cues":cues},ensure_ascii=False)+";")
for s in scenes: print(s["name"],s["s"],s["e"])
print("total",total)
