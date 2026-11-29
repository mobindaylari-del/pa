import json,sys
sc=json.load(open(sys.argv[1] if len(sys.argv)>1 else "script_timed.json"))
KEY=["برگرد","اتاقت.","قفل","وایساد.","چهل","سه.","مرد.","هیچ","زیرزمین.","زیرزمین","قفل","بیرون.","داخل","الف،","ب.","فردا","هشتِ","مادر؟","دمپایی،","سوم،"]
t=1.6                      # vote card shows before the first line
lead={"bed":0.2,"door2":0.25,"reveal":0.6,"landlady":0.5,"choice":0.8,"morning":0.3}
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
        if name=="door" and "تق‌تق" in l["text"]: g=0.9     # the silence after the tapping stops
        if name=="door2" and "پله" in l["text"]: g=0.6
        lines[-1]["gap"]=g
        t+=l["dur"]+g
    scenes.append({"name":name,"s":round(max(0,st),3)})
scenes[0]["s"]=0.0
for i,s in enumerate(scenes):
    s["e"]=scenes[i+1]["s"] if i+1<len(scenes) else round(t+0.6,3)
total=scenes[-1]["e"]
def L(n): return [l for l in lines if l["scene"]==n]
S={s["name"]:s for s in scenes}
dl=L("door")
taps=[]; x=dl[1]["s"]
while x<dl[3]["e"]-0.1: taps.append(round(x,3)); x+=0.42
st=L("door2")[1]; steps=[]; x=st["s"]+0.05
while x<st["e"]+0.6: steps.append(round(x,3)); x+=0.55
s2=S["stairs2"]; hs=[]; x=s2["s"]+0.1
while x<s2["e"]: hs.append(round(x,3)); x+=0.5
cues={"knocks":[],"vib":[],"taps":taps,"steps":steps,"herosteps":hs,"chain":round(dl[2]["s"]+0.1,3),
      "feet":round(dl[4]["s"]-0.5,3),"tap":round(S["end"]["s"]+2.8,3),"choice":S["choice"]["s"]}
json.dump({"scenes":scenes,"lines":lines,"total":total,"cues":cues},open("timeline.json","w"),ensure_ascii=False,indent=1)
open("timeline.js","w").write("window.TL="+json.dumps({"scenes":scenes,"lines":lines,"total":total,"cues":cues},ensure_ascii=False)+";")
for s in scenes: print(s["name"],s["s"],s["e"])
print("total",total)
