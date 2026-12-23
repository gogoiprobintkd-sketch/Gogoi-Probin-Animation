"""Read a script aloud with a free AI voice (Kokoro). Works offline after the first download of about 350 MB.

  python video/speak.py script.txt --out voice.wav
  python video/speak.py script.txt --voice hm_omega --speed 0.95 --out voice.wav
  python video/speak.py --voices

One line in the script is one breath. An empty line is a longer pause.
Writes voice.wav and voice.lines.json, which says when each line starts and ends.

Hindi sounds best in Hindi letters. Hinglish in Roman letters works with English sounds,
so change the spelling of a word that comes out wrong ("rohz" for "roz") and keep the good spelling for captions.
"""
import argparse, os, re, shutil, subprocess, sys, urllib.request
from common import need_file, save, stop

HOME = os.environ.get('KOKORO_DIR') or os.path.join(os.path.expanduser('~'), '.cache', 'kokoro-onnx')
FROM = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'
FILES = {'kokoro-v1.0.onnx': 325532387, 'voices-v1.0.bin': 28214398}   # name and exact size


def get_model():
    os.makedirs(HOME, exist_ok=True)
    for name, size in FILES.items():
        path = os.path.join(HOME, name)
        if os.path.isfile(path) and os.path.getsize(path) == size:
            continue
        print(f'Downloading {name} ({size // 1000000} MB) to {HOME}')
        part = path + '.part'
        if shutil.which('curl'):      # curl goes on where a broken download stopped
            subprocess.run(['curl', '-L', '--fail', '--connect-timeout', '15', '--retry', '4', '--retry-all-errors', '-C', '-', '-#' if sys.stderr.isatty() else '-sS', '-o', part, FROM + name])
        else:
            try:
                urllib.request.urlretrieve(FROM + name, part)
            except OSError as e:
                stop(f'The download failed: {e}')
        if not os.path.isfile(part) or os.path.getsize(part) != size:
            stop(f'{name} did not arrive complete. Run this again.')
        os.replace(part, path)
    return [os.path.join(HOME, name) for name in FILES]


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('script', nargs='?'); p.add_argument('--out', default='voice.wav'); p.add_argument('--voice', default='hf_beta')
    p.add_argument('--speed', type=float, default=.9); p.add_argument('--gap', type=float, default=.25, help='seconds between lines')
    p.add_argument('--voices', action='store_true')
    o = p.parse_args()
    try:
        import numpy as np, soundfile as sf
        from kokoro_onnx import Kokoro
    except ImportError:
        stop('Install the tools first: python -m pip install -r video/requirements.txt')
    if not o.voices:
        if not o.script:
            stop('Give a text file, or --voices to see the names.')
        need_file(o.script)
    kokoro = Kokoro(*get_model())
    names = sorted(kokoro.get_voices())
    if o.voices:
        print('First letter: h Hindi, a American, b British, others are more languages. Second letter: f female, m male.\n' + ' '.join(names)); raise SystemExit
    if o.voice not in names:
        stop(f'No voice called {o.voice}. Use --voices to see the names.')
    with open(o.script, encoding='utf-8') as f:
        lines = [l.strip() for l in f.read().strip().splitlines()]
    pieces, said, now, rate = [], [], 0.0, 24000
    for line in lines:
        if not line:
            quiet = np.zeros(int(.45 * rate), np.float32); pieces.append(quiet); now += len(quiet) / rate; continue
        lang = 'hi' if re.search('[\u0900-\u097f]', line) else 'en-gb' if o.voice[0] == 'b' else 'en-us'
        voice, rate = kokoro.create(line, voice=o.voice, speed=o.speed, lang=lang)
        loud = np.where(abs(voice) > .012)[0]
        if not len(loud):
            stop(f'No sound came out for this line: {line}')
        voice = voice[max(0, loud[0] - int(.03 * rate)):loud[-1] + int(.14 * rate)].astype(np.float32).copy()
        fade = int(.03 * rate); voice[-fade:] *= np.linspace(1, 0, fade)
        said.append({'line': line, 'start': round(now, 3), 'end': round(now + len(voice) / rate, 3)})
        quiet = np.zeros(int(o.gap * rate), np.float32); pieces += [voice, quiet]; now += (len(voice) + len(quiet)) / rate
    if not said:
        stop('The script is empty.')
    sf.write(o.out, np.concatenate(pieces), rate)
    save(os.path.splitext(o.out)[0] + '.lines.json', said)
    print(f'{o.out}, {now:.1f} seconds, {len(said)} lines')
