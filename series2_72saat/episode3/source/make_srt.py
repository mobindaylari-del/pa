import json
TL=json.load(open("timeline.json"))
def ts(t):
    h=int(t//3600); m=int(t%3600//60); s=t%60
    return f"{h:02d}:{m:02d}:{int(s):02d},{int((s-int(s))*1000):03d}"
out=[]
for i,l in enumerate([l for l in TL["lines"] if l["text"].strip()],1):
    who={"you":"تو: ","kemal":"آقا کمال: ","hatice":"خانم معلم: ","bardia":"بردیا: ","moradi":"آقای مرادی: ","elnaz":"الناز: ","kiyan":"کیان: ","pa":"بلندگو: "}.get(l["who"],"")
    out.append(f"{i}\n{ts(l['s'])} --> {ts(l['e']+min(l['gap'],0.5)*0.85)}\n{who}{l['text']}\n")
open("subtitles_fa.srt","w").write("\n".join(out))
print(len(out))
