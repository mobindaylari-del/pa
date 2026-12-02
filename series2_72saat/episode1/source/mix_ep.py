# ===== EP1 MUSIC =====
s = lambda n: S[n]["s"]; e = lambda n: S[n]["e"]
add(sfx, hum(e("shop")+0.3, 0.012), 0.0)                       # mall fluorescent hum
drone(0.0, e("shop"), [38, 45, 50], g=0.10, cutoff=420)
eer = tone(lambda t: hz(86)*(1+0.004*np.sin(2*np.pi*5*t)), e("shop"))*0.5
add(mus, lp(fade(eer, 1.0, 0.8), 3000), 0.0, 0.018)
add(sfx, impact(0.28, 44), L["hook"][2]["e"]+0.15)              # title hit
add(sfx, chime(0.30), s("shop")+0.05)                           # PA ding-dong
drone(s("locked"), e("alert")+0.3, [37, 44, 49], g=0.13, cutoff=380)
for k in range(12):                                             # lights die far→near
    add(sfx, clunk(0.10+0.012*k), s("locked")+0.15+k*0.18)
add(sfx, alert_tone(1.5, 0.10), s("alert")+0.05); add(sfx, alert_tone(1.0, 0.06), L["alert"][2]["s"]-0.2)
add(sfx, rain_amb(e("turn")-s("glass")+0.4, 0.035), s("glass"))
drone(s("glass"), s("turn")+0.2, [36, 43, 48, 51], g=0.11, cutoff=360)
for k in range(4): add(sfx, heartbeat(0.35), s("glass")+0.4+k*0.85)
slam = s("turn")+0.55
add(sfx, glass_hit(0.75), slam); add(sfx, impact(0.6, 42), slam); add(sfx, screech(1.5, 0.22), slam+0.02)
add(sfx, alarm_bell(e("panic")-s("panic"), 0.10), s("panic"))
for k in range(14): add(sfx, step(0.16), s("panic")+0.1+k*0.17)
add(sfx, power_down(1.4, 0.22), s("power")+0.2); add(sfx, clunk(0.3), s("power")+0.35)
drone(s("power"), s("choice"), [33, 40, 45], g=0.12, cutoff=320)
add(sfx, click(0.25, 2500), s("kemal")+0.15)
pulse = s("kemal")+0.6
while pulse < s("toy"):
    add(mus, thump(46, 0.4), pulse, 0.08); pulse += 1.1
for k, t in enumerate([0.3, 1.1, 1.9, 2.7]): add(sfx, pop(0.06), s("live")+t)
for k in range(5): add(sfx, step(0.11), s("moradi")+0.05+k*0.22)
add(sfx, rattle(0.6, 0.06), s("moradi")+0.9)
music_box([79, 76, 72, 74, 71, 67, 69, 72], s("toy")+0.2, 0.42, 0.05)
add(sfx, impact(0.25, 50), L["toy"][0]["s"]-0.05)
add(sfx, keys(0.8, 0.10), s("risk")+0.25)
add(sfx, impact(0.35, 40), L["risk"][0]["e"]+0.1)
c0 = s("choice")
drone(c0, e("choice")+0.3, [38, 45, 50, 53], g=0.13, cutoff=700)
for k in range(int((e("choice")-c0)/0.95)): add(sfx, heartbeat(0.22), c0+0.5+k*0.95)
add(sfx, whoosh(0.5, 300, 4000, 0.18), c0-0.3)
drone(s("end"), TOTAL+0.2, [41, 48, 53, 57], g=0.11, cutoff=1100)
for j, n in enumerate([65, 69, 72, 76]): add(mus, pl(round(hz(n), 2)), s("end")+0.6+j*0.7, 0.10)
