# Generates one mp3 per scene with Edge TTS and records each duration in public/durations.json
# Needs: pip install edge-tts   and   ffprobe (apt install ffmpeg)
import json, subprocess
VOICE = "en-AU-NatashaNeural"   # alternatives: en-AU-WilliamNeural, en-GB-SoniaNeural
out = {}
for line in open("narration.txt", encoding="utf-8"):
    line = line.strip()
    if not line:
        continue
    sid, text = line.split("|", 1)
    mp3 = f"public/voice/{sid}.mp3"
    subprocess.run(["edge-tts", "--voice", VOICE, "--rate=-5%", "--text", text, "--write-media", mp3], check=True)
    d = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp3]).decode().strip()
    out[sid] = float(d)
    print(sid, d)
json.dump(out, open("public/durations.json", "w"), indent=1)
print("done -> public/durations.json")
