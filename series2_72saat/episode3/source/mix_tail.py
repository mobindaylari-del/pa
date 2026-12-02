mus = reverb(mus, 2.5, 0.6, wet=0.35, bright=4500)
sf.write("vo_only.wav",vo.astype(np.float32),SR)
sf.write("bg_only.wav",(mus*0.55*duck+sfx*0.9*(1-0.6*act)).astype(np.float32),SR)
# ------------------------------------------------ MIX
mix = vo*1.0 + mus*0.55*duck + sfx*0.9*(1-0.6*act)
mix = hp(mix, 30)
# soft limiter
peak = np.abs(mix).max(); mix = mix/peak*0.98
mix = np.tanh(mix*1.4)/np.tanh(1.4)
mix = mix/np.abs(mix).max()*0.89
st = np.stack([mix, mix], 1)
# subtle stereo width on music/sfx via small delay
d = int(0.012*SR); w = (mus*0.55*duck + sfx*0.9)/peak*0.98*0.15
st[d:, 1] += w[:-d] * 0.5; st[:, 0] -= 0
st = st/np.abs(st).max()*0.89
sf.write("mix.wav", st.astype(np.float32), SR)
print("ok", TOTAL)

