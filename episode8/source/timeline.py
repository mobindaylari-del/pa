import json,sys
sc=json.load(open(sys.argv[1] if len(sys.argv)>1 else "script_timed.json"))
KEY=["قایم","کمد!","قایم‌موشک","صدات","درنمیاد...","حقی","بابام","تو...","استکان؟","لیلا","پیدات","می‌برمش","حاضره.","کمده.","هدف","نمی‌بخشتت.","الف،","ب.","فردا","نهم،","هشتِ"]
t=1.7
lead={"hide":1.2,"walk":0.8,"door8":1.5,"living8":0.8,"search":3.6,"flash":1.4,"phone8":2.4,"paper":0.6,"hand":2.4,"choice":0.8}
pre={"end":0.2,"vote":1.7}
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
        lines[-1]["gap"]=g
        t+=l["dur"]+g
    scenes.append({"name":name,"s":round(max(0,st),3)})
scenes[0]["s"]=0.0
for i,s in enumerate(scenes):
    s["e"]=scenes[i+1]["s"] if i+1<len(scenes) else round(t+0.6,3)
total=scenes[-1]["e"]
def L(n): return [l for l in lines if l["scene"]==n]
S={s["name"]:s for s in scenes}
hs=S["hide"]["s"]; de=S["door8"]["s"]+0.45
KN=[]; k=hs+0.1
while k<de:
    KN+= [round(k,3),round(k+0.28,3),round(k+0.56,3)]; k+=1.6
cues={"knocks":KN,"vib":[],"tap":round(S["end"]["s"]+2.8,3),"choice":S["choice"]["s"]}
json.dump({"scenes":scenes,"lines":lines,"total":total,"cues":cues},open("timeline.json","w"),ensure_ascii=False,indent=1)
open("timeline.js","w").write("window.TL="+json.dumps({"scenes":scenes,"lines":lines,"total":total,"cues":cues},ensure_ascii=False)+";")
for s in scenes: print(s["name"],s["s"],s["e"])
print("total",total)
