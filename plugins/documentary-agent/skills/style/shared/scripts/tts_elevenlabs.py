"""ElevenLabs voiceover with word timings (required by the Documentary Agent).

Usage:  python tts_elevenlabs.py script.json build/
script.json:
  {"style": 3, "phrases": [[text, pause_after_s, speed, voice, role], ...]}
  - voice: an ElevenLabs voice_id, or a role name from DEFAULT_VOICES for the style (e.g. "narrator")
  - speed: 0.7–1.2 (ElevenLabs voice_settings.speed)
Writes build/vo_raw.wav (24 kHz mono) and build/timings.json:
  {"duration": s, "phrases": [{"text","voice","role","s","e","words":[{"w","s","e"}]}]}

Auth: the key is read from $ELEVENLABS_API_KEY if set. In Claude Code on the web the key is stored as a
network secret for api.elevenlabs.io and injected by the proxy, so no variable is needed there.
"""
import sys, os, json, base64, subprocess, urllib.request, urllib.error, io
import numpy as np

API = 'https://api.elevenlabs.io/v1'
MODEL = os.environ.get('ELEVENLABS_MODEL', 'eleven_multilingual_v2')
SR = 24000
# ElevenLabs premade voices (available on every account). Change freely per project.
DEFAULT_VOICES = {
    1: {'narrator': 'Xb7hH8MSUJpSbSDYk0k2'},                                   # Alice: clear British female, documentary
    2: {'narrator': 'nPczCjzI2devNBz1zQrb'},                                   # Brian: deep, confident male explainer
    3: {'narrator': 'pFZP5JQG7iQjIQuC4Bku', 'friend': 'cgSgspJ2msm6clMCkdW9',  # Lily (storyteller) + Jessica (excited friend)
        'investor': 'JBFqnCBsd6RMkjVDRZzb', 'control': 'onwK4e9ZLuTAKqWW03F9',  # George (posh) + Daniel (calm, broadcast)
        'engineers': 'TX3LPaxmHKxFdv7VOQHJ'},                                  # Liam (energetic)
    4: {'narrator': 'XrExE9yKIg1WjnnlVkGX'},                                   # Matilda: calm, curious, warm
}

def headers():
    h = {'Content-Type': 'application/json', 'Accept': 'application/json'}
    if os.environ.get('ELEVENLABS_API_KEY'): h['xi-api-key'] = os.environ['ELEVENLABS_API_KEY']
    return h

def check():
    """Return (ok, message). Used by the agent before doing any work."""
    try:
        req = urllib.request.Request(API + '/user', headers=headers())
        with urllib.request.urlopen(req, timeout=20) as r:
            d = json.loads(r.read()); sub = d.get('subscription', {})
            left = sub.get('character_limit', 0) - sub.get('character_count', 0)
            return True, f"ElevenLabs connected ({sub.get('tier', 'plan')}, ~{left:,} characters left)"
    except urllib.error.HTTPError as e:
        return False, f'ElevenLabs refused the key (HTTP {e.code}). Check the API key and its Text to Speech permission.'
    except Exception as e:
        return False, f'ElevenLabs not reachable: {e}'

def synth(text, voice_id, speed=1.0):
    body = json.dumps({'text': text, 'model_id': MODEL,
                       'voice_settings': {'stability': .45, 'similarity_boost': .8, 'style': .35, 'use_speaker_boost': True, 'speed': max(.7, min(1.2, speed))}}).encode()
    req = urllib.request.Request(f'{API}/text-to-speech/{voice_id}/with-timestamps?output_format=mp3_44100_128', data=body, headers=headers(), method='POST')
    with urllib.request.urlopen(req, timeout=120) as r: return json.loads(r.read())

def decode_mp3(b):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', '-', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], input=b, capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)

def words_from_alignment(al, offset):
    """Turn ElevenLabs character timings into word timings."""
    chars, st, en = al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']
    words, cur, s0, e0 = [], '', None, None
    for c, s, e in zip(chars, st, en):
        if c.isalnum() or c in "'’-":
            if not cur: s0 = s
            cur += c; e0 = e
        elif cur:
            words.append({'w': cur, 's': offset + s0, 'e': offset + e0}); cur = ''
    if cur: words.append({'w': cur, 's': offset + s0, 'e': offset + e0})
    return words

def main():
    cfg = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
    ok, msg = check(); print(msg)
    if not ok: sys.exit(2)
    style = int(cfg.get('style', 1)); voices = DEFAULT_VOICES.get(style, DEFAULT_VOICES[1])
    audio, timings, cursor = [np.zeros(int(SR * .3))], [], .3
    for row in cfg['phrases']:
        text, pause, speed = row[0], row[1], row[2]
        voice = row[3] if len(row) > 3 else 'narrator'; role = row[4] if len(row) > 4 else 'narrator'
        vid = voices.get(voice, voices.get(role, voice))
        d = synth(text, vid, speed); a = decode_mp3(base64.b64decode(d['audio_base64']))
        al = d.get('normalized_alignment') or d.get('alignment')
        timings.append({'text': text, 'voice': vid, 'role': role, 's': cursor, 'e': cursor + len(a) / SR, 'words': words_from_alignment(al, cursor)})
        audio += [a, np.zeros(int(SR * pause))]; cursor += len(a) / SR + pause
    audio.append(np.zeros(int(SR * .8))); cursor += .8
    import soundfile as sf
    sf.write(f'{out}/vo_raw.wav', np.concatenate(audio), SR)
    json.dump({'duration': cursor, 'phrases': timings}, open(f'{out}/timings.json', 'w'), indent=1)
    print('duration', round(cursor, 2))

if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == '--check':
        ok, msg = check(); print(('✅ ' if ok else '❌ ') + msg); sys.exit(0 if ok else 2)
    main()
