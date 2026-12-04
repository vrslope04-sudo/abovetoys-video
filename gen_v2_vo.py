# Generates vo1..vo7.mp3 with the chosen voice and checks that each line fits before the next one starts.
import json, os, subprocess, sys

VOICE = sys.argv[1] if len(sys.argv) > 1 else 'en-AU-WilliamNeural'
BEAT = 60 / 116

# name, text, start beat, beat where the next line starts
LINES = [
    ('vo1', "Some things are small. Some feelings aren't.", 1, 21),
    ('vo2', "Every curve. Every badge. Every detail, true to the original.", 21, 43),
    ('vo3', "Or build something that moves. Piece by piece.", 43, 65),
    ('vo4', "Fast. Fearless. Made for play.", 65, 81),
    ('vo5', "Maisto. Bruder. Bburago. Carrera. Solido. BB Junior.", 81, 97),
    ('vo6', "Aussie owned. Free delivery over ninety-nine dollars. Pay later with Afterpay.", 97, 113),
    ('vo7', "Above Toys. Where the fun begins.", 113, 128),
]

exe = os.path.join(os.path.dirname(sys.executable), 'edge-tts')
os.makedirs('public/v2', exist_ok=True)
for name, text, start, end in LINES:
    mp3 = f'public/v2/{name}.mp3'
    subprocess.run([exe, '--voice', VOICE, '--rate=-12%', '--pitch=-4Hz', '--text', text, '--write-media', mp3], check=True)
    d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3]).decode().strip())
    beats = d / BEAT
    room = end - start
    flag = 'OK' if beats <= room - 0.5 else '<-- TOO LONG for its slot'
    print(f'{name}: {d:4.1f}s = {beats:4.1f} beats (slot {room} beats) {flag}')
print('voice:', VOICE)
