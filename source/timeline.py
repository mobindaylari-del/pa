import json,sys
sc=json.load(open(sys.argv[1] if len(sys.argv)>1 else "script_timed.json"))
KEY=["دو","میلیون","زیرزمین","هیچ‌وقت","غیرممکن","سیصد","سه","دو","دقیقه.","دقیقه‌ی","بامداد.","فلز","لرزید.","الف،","ب.","فردا","هشتِ","زیرزمین","بخواب،","مادر."]
t=0.55
lead={"cat":1.0,"stairs":0.5,"message":0.8,"choice":0.8}
scenes=[]; lines=[]
pre={"phone":0.15,"building":0.05,"choice":0.1,"end":0.2,"clock":0.15,"stairs":0.0}
for s in sc:
    name=s["scene"]
    if name=="choice": t+=0.3   # white flash gap
    t+=lead.get(name,0.0)
    if name=="end": t+=0.3
    st=t-pre.get(name,0.0)-lead.get(name,0.0)
    for l in s["lines"]:
        words=[{"w":w,"s":round(t+a,3),"e":round(t+b,3),"k":(w in KEY)} for w,a,b in l["words"]]
        lines.append({"scene":name,"who":l.get("who","narr"),"text":l["text"],"s":round(t,3),"e":round(t+l["dur"],3),"gap":l["gap"],"file":l["file"],"words":words})
        g=l["gap"] if name=="end" else max(0.22,l["gap"]*0.62)
        if name=="landlady": g=max(g,0.42)
        if name=="stairs" and "فلز" in l["text"]: g=1.3
        lines[-1]["gap"]=g
        t+=l["dur"]+g
    scenes.append({"name":name,"s":round(max(0,st),3)})
scenes[0]["s"]=0.0
for i,s in enumerate(scenes):
    s["e"]=scenes[i+1]["s"] if i+1<len(scenes) else round(t+0.6,3)
total=scenes[-1]["e"]
def L(n): return [l for l in lines if l["scene"]==n]
def W(n,w):
    for l in L(n):
        for x in l["words"]:
            if w in x["w"]: return x
S={s["name"]:s for s in scenes}
c=S["cat"]["s"]; knocks=[c+0.08,c+0.42,c+0.80]
st=L("stairs"); knocks.append(S["stairs"]["s"]+0.12)
le=st[-1]["e"]; knocks+= [le+0.05, le+0.45, le+0.85]
lz=W("basement","لرزید"); m=S["message"]["s"]
vib=[[lz["s"]+0.1,lz["s"]+1.0],[m+0.1,m+0.8]]
cues={"knocks":[round(k,3) for k in knocks],"vib":[[round(a,3),round(b,3)] for a,b in vib],"tap":round(S["end"]["s"]+2.8,3),"choice":S["choice"]["s"]}
json.dump({"scenes":scenes,"lines":lines,"total":total,"cues":cues},open("timeline.json","w"),ensure_ascii=False,indent=1)
open("timeline.js","w").write("window.TL="+json.dumps({"scenes":scenes,"lines":lines,"total":total,"cues":cues},ensure_ascii=False)+";")
for s in scenes: print(s["name"],s["s"],s["e"])
print("total",total)
