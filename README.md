# Above Toys promo video (Remotion)
Branch main = V1, branch v2-cinematic = V2 (composition AboveToysV2, ~66 s).
Restore:
1. git clone https://github.com/vrslope04-sudo/abovetoys-video.git && cd abovetoys-video && git checkout v2-cinematic
2. npm install
3. Put the music file at public/BPM116.mp3 (116 BPM)
4. python3 -m venv ~/venv && ~/venv/bin/pip install pillow numpy edge-tts ; sudo apt install -y ffmpeg
5. ~/venv/bin/python gen_v2_vo.py   (narration, only if public/v2/vo*.mp3 are missing)
6. npx remotion render src/index.ts AboveToysV2 out/abovetoys-v2.mp4 --concurrency=2
