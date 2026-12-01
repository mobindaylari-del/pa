import json,sys
sc=json.load(open(sys.argv[1] if len(sys.argv)>1 else "script_timed.json"))
KEY=["برو","کلوچه","منصور.","هفت","قایمش","صدا...","هر","بسه!","مهین...","نمی‌دونم","مامان!","مدرسه","باز","دره.","زور","لو","الف،","ب.","فردا","هشتم،","هشتِ"]
t=1.7
lead={"living":0.6,"bag7":3.0,"tap":2.4,"sms7":2.6,"street7":3.0,"bang":1.0,"chair":0.6,"choice":0.8}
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
TAPS=[]
tp=S["tap"]["s"]+0.45
while tp<L("tap")[1]["s"]-0.15:
    for k in range(4):
        if tp+k*0.34<L("tap")[1]["s"]-0.15: TAPS.append(round(tp+k*0.34,3))
    tp+=2.2
bs=S["bang"]["s"]; be=L("bang")[0]["e"]
KN=[round(bs+0.15+i*0.3,3) for i in range(3)]+[round(be+0.25+i*0.28,3) for i in range(3)]
cues={"knocks":KN,"taps":TAPS,"vib":[],"tap":round(S["end"]["s"]+2.8,3),"choice":S["choice"]["s"]}
json.dump({"scenes":scenes,"lines":lines,"total":total,"cues":cues},open("timeline.json","w"),ensure_ascii=False,indent=1)
open("timeline.js","w").write("window.TL="+json.dumps({"scenes":scenes,"lines":lines,"total":total,"cues":cues},ensure_ascii=False)+";")
for s in scenes: print(s["name"],s["s"],s["e"])
print("total",total)
