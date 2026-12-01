import json
TL=json.load(open("timeline.json"))
def ts(t):
    h=int(t//3600); m=int(t%3600//60); s=t%60
    return f"{h:02d}:{m:02d}:{int(s):02d},{int((s-int(s))*1000):03d}"
out=[]
for i,l in enumerate(TL["lines"],1):
    who={"landlady":"مهین خانم: ","you":"تو: ","behrouz":"بهروز: ","bphone":"بهروز (تلفن): ","bdoor":"بهروز (پشتِ در): ","lphone":"لیلا (پشتِ در): ","mansour":"منصور: ","leila":"لیلا: ","kamran":"کامران: ","eng":"کارشناس: ","phone":"پشتِ تلفن: "}.get(l["who"],"")
    out.append(f"{i}\n{ts(l['s'])} --> {ts(l['e']+min(l['gap'],0.5)*0.85)}\n{who}{l['text']}\n")
open("subtitles_fa.srt","w").write("\n".join(out))
print(len(out))
