# Synthesises three sound effects (no downloads): whoosh, hit, riser -> public/sfx/*.wav
import numpy as np, wave, os
SR = 44100
os.makedirs('public/sfx', exist_ok=True)
rng = np.random.default_rng(7)

def save(name, x, vol=0.9):
    x = x / (np.max(np.abs(x)) + 1e-9) * vol
    with wave.open(f'public/sfx/{name}.wav', 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())

def lowpass_sweep(noise, f0, f1):
    n = len(noise); out = np.zeros(n); y = 0.0
    for i in range(n):
        f = f0 + (f1 - f0) * i / n
        a = 1 - np.exp(-2 * np.pi * f / SR)
        y += a * (noise[i] - y)
        out[i] = y
    return out

# whoosh: 0.7 s of noise, filter opens then closes, bell-shaped volume
n = int(0.7 * SR); t = np.linspace(0, 1, n)
w = lowpass_sweep(rng.standard_normal(n), 300, 7000) * np.sin(np.pi * t) ** 2
save('whoosh', w, 0.8)

# hit: pitched-down sub boom + click + low rumble, 1.4 s
n = int(1.4 * SR); t = np.arange(n) / SR
freq = 110 * np.exp(-t * 7) + 38
body = np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-t * 3.0)
click = rng.standard_normal(n) * np.exp(-t * 70) * 0.5
rumble = lowpass_sweep(rng.standard_normal(n), 180, 180) * np.exp(-t * 2.2) * 1.5
save('hit', body + click + rumble, 0.95)

# riser: 2.0 s rising noise + rising tone
n = int(2.0 * SR); t = np.arange(n) / SR; u = t / 2.0
noise = lowpass_sweep(rng.standard_normal(n), 200, 9000) * (u ** 2)
tone = np.sin(2 * np.pi * np.cumsum(200 + 1000 * u ** 2) / SR) * (u ** 2) * 0.25
save('riser', noise + tone, 0.8)
print('sfx -> public/sfx/')
