import json,sys
sc=json.load(open(sys.argv[1] if len(sys.argv)>1 else "script_timed.json"))
KEY=["راستشو","دیدم.","دیدی؟","زیرزمین","جواب","هیچ‌وقت","ولایت.","بابا؟","بهروز.","منه.","بیرون.","قفل‌ساز","خالی","گرم","امضا","رئیس","خالی","قول","بردش؟","باباشه،","قایم","کی","الف،","ب.","فردا","هشتِ","پنجم،"]
t=1.7
lead={"recap":0.3,"knock4":1.3,"mahin":0.2,"cut":2.7,"room":0.6,"call":0.6,"where":0.2,"choice":0.8}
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
        if name=="knock4" and "بهروز" in l["text"]: g=2.0
        if name=="room" and "گرم" in l["text"]: g=1.8
        lines[-1]["gap"]=g
        t+=l["dur"]+g
    scenes.append({"name":name,"s":round(max(0,st),3)})
scenes[0]["s"]=0.0
for i,s in enumerate(scenes):
    s["e"]=scenes[i+1]["s"] if i+1<len(scenes) else round(t+0.6,3)
total=scenes[-1]["e"]
def L(n): return [l for l in lines if l["scene"]==n]
S={s["name"]:s for s in scenes}
k=S["knock4"]["s"]; taps=[round(k+0.15+i*0.42,3) for i in range(3)]
cues={"knocks":[],"vib":[],"taps":taps,"cut":round(S["cut"]["s"]+1.45,3),"tap":round(S["end"]["s"]+2.8,3),"choice":S["choice"]["s"]}
json.dump({"scenes":scenes,"lines":lines,"total":total,"cues":cues},open("timeline.json","w"),ensure_ascii=False,indent=1)
open("timeline.js","w").write("window.TL="+json.dumps({"scenes":scenes,"lines":lines,"total":total,"cues":cues},ensure_ascii=False)+";")
for s in scenes: print(s["name"],s["s"],s["e"])
print("total",total)
