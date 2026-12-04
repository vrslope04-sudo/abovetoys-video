# Narration for the test clip. Usage: python gen_v2_voice.py [voice]   e.g. en-GB-RyanNeural
import os, subprocess, sys
voice = sys.argv[1] if len(sys.argv) > 1 else 'en-AU-WilliamNeural'
text = "Some things are small. Some feelings aren't."
exe = os.path.join(os.path.dirname(sys.executable), 'edge-tts')
os.makedirs('public/v2', exist_ok=True)
subprocess.run([exe, '--voice', voice, '--rate=-12%', '--pitch=-4Hz', '--text', text,
                '--write-media', 'public/v2/vo-test.mp3'], check=True)
print('voice', voice, '-> public/v2/vo-test.mp3')
