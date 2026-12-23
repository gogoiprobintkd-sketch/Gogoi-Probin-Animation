"""Hear a recording and write down every word with its time. Works offline after the first download.

  python video/listen.py talk.mp4
  python video/listen.py talk.mp4 --lang hi --script script.txt

Writes talk.words.json (every word with its start and end) and talk.srt (subtitles).

  --lang hi       the spoken language: hi, en, ta ... Left out, Whisper decides
  --model small   base is quick, small is a good start, medium hears names and numbers better
  --script FILE   what was meant to be said. The words get its spelling and the times of the voice
"""
import argparse, functools, os, re, unicodedata
from difflib import SequenceMatcher
from common import need_ffmpeg, need_file, save, sound, stop


def roman(text):
    """Hindi letters to simple Roman letters. Good for matching and reading, not perfect spelling."""
    vowels = {'AA': 'aa', 'I': 'i', 'II': 'ee', 'U': 'u', 'UU': 'oo', 'VOCALIC R': 'ri', 'CANDRA E': 'e', 'CANDRA O': 'o'}
    letters = {'CA': 'cha', 'CHA': 'chha', 'TTA': 'ta', 'TTHA': 'tha', 'DDA': 'da', 'DDHA': 'dha', 'NNA': 'na', 'NGA': 'na',
               'NYA': 'na', 'SSA': 'sha', 'VA': 'va', 'DDDHA': 'rha', 'RRA': 'ra'}
    out, open_a = '', False   # open_a: the last consonant still has its silent "a"
    for ch in unicodedata.normalize('NFC', text):
        name = unicodedata.name(ch, '')
        if not name.startswith('DEVANAGARI'):
            out += ch; open_a = False; continue
        kind, _, rest = name.removeprefix('DEVANAGARI ').partition(' ')
        if kind == 'LETTER':
            if rest in ('A', 'AA', 'I', 'II', 'U', 'UU', 'E', 'AI', 'O', 'AU') or rest in vowels:
                out += vowels.get(rest, rest.lower()); open_a = False
            else:
                out += letters.get(rest, rest.lower()); open_a = True
        elif kind == 'VOWEL':
            rest = rest.removeprefix('SIGN ')
            out = (out[:-1] if open_a else out) + vowels.get(rest, rest.lower()); open_a = False
        elif rest == 'VIRAMA':
            out = out[:-1] if open_a else out; open_a = False
        elif rest in ('ANUSVARA', 'CANDRABINDU'):
            out += 'n'; open_a = False
        elif kind == 'DIGIT':
            out += str(unicodedata.digit(ch)); open_a = False
    # The last "a" of a Hindi word is not spoken: "ghara" is said "ghar".
    return re.sub(r'(?<=[a-z]{2})(?<![aeiou])a\b', '', out) if out != text else text


def plain(word):
    return re.sub(r'[^\w]', '', roman(word).lower())


@functools.lru_cache(maxsize=None)
def alike(a, b):
    return 1.0 if a == b else SequenceMatcher(None, a, b, autojunk=False).ratio()


def follow_script(script, heard):
    """Give every word of the script a time. Words that were heard keep theirs, the others share the gap."""
    a, b = [plain(w) for w in script], [plain(w['word']) for w in heard]
    rows, cols = len(a) + 1, len(b) + 1
    score = [[0.0] * cols for _ in range(rows)]
    step = [[0] * cols for _ in range(rows)]
    for i in range(1, rows):
        for j in range(1, cols):
            choices = (score[i-1][j-1] + alike(a[i-1], b[j-1]) - .5, score[i-1][j], score[i][j-1])
            step[i][j] = max(range(3), key=choices.__getitem__)
            score[i][j] = choices[step[i][j]]
    times, i, j = [None] * len(a), len(a), len(b)
    while i and j:
        if step[i][j] == 0:
            if alike(a[i-1], b[j-1]) > .55:
                times[i-1] = (heard[j-1]['start'], heard[j-1]['end'])
            i, j = i - 1, j - 1
        elif step[i][j] == 1:
            i -= 1
        else:
            j -= 1
    found = sum(t is not None for t in times)
    k = 0
    while k < len(times):
        if times[k]:
            k += 1; continue
        z = k
        while z < len(times) and not times[z]:
            z += 1
        left = times[k-1][1] if k else heard[0]['start']
        right = times[z][0] if z < len(times) else max(left, heard[-1]['end'])
        each = max(0, right - left) / (z - k)
        for n in range(k, z):
            times[n] = (left + each * (n - k), left + each * (n - k + 1))
        k = z
    print(f'{found} of {len(script)} script words were heard.' + ('' if found > .75 * len(script) else ' That is low: check the script, --lang or a bigger --model.'))
    return [{'word': w, 'start': round(t[0], 3), 'end': round(t[1], 3)} for w, t in zip(script, times)]


def subtitles(words):
    """Group words into lines of up to 42 letters. A pause or a full stop starts a new line."""
    clock = lambda s: '%02d:%02d:%02d,%03d' % (s // 3600, s // 60 % 60, s % 60, round(s % 1 * 1000) % 1000)
    lines = []
    for w in words:
        last = lines[-1] if lines else None
        if last and len(' '.join(x['word'] for x in last)) + len(w['word']) < 42 and w['start'] - last[-1]['end'] < .6 and last[-1]['word'][-1] not in '.?!।':
            last.append(w)
        else:
            lines.append([w])
    return '\n'.join(f"{n}\n{clock(l[0]['start'])} --> {clock(l[-1]['end'])}\n{' '.join(x['word'] for x in l)}\n" for n, l in enumerate(lines, 1))


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('file'); p.add_argument('--lang'); p.add_argument('--model', default='small'); p.add_argument('--script')
    o = p.parse_args()
    need_ffmpeg(); need_file(o.file)
    if o.script:
        need_file(o.script)
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        stop('Install the tools first: python -m pip install -r video/requirements.txt')
    # The numbers go in directly, because Whisper's own file reader breaks with some versions of PyAV.
    audio = sound(o.file, 16000)
    print(f'Listening with the {o.model} model. The first time, it is downloaded.')
    parts, info = WhisperModel(o.model, device='cpu', compute_type='int8').transcribe(
        audio, language=o.lang, word_timestamps=True, vad_filter=True, condition_on_previous_text=False)
    words = [{'word': roman(w.word.strip()), 'start': round(w.start, 3), 'end': round(w.end, 3)} for s in parts for w in s.words or [] if w.word.strip()]
    if not words:
        stop('No speech was heard.')
    if o.script:
        with open(o.script, encoding='utf-8') as f:
            script = f.read().split()
        words = follow_script(script, words) if script else stop('The script is empty.')
    base = os.path.splitext(o.file)[0]
    save(base + '.words.json', words)
    with open(base + '.srt', 'w', encoding='utf-8') as f:
        f.write(subtitles(words))
    print(f'{len(words)} words, language {info.language}\n{base}.words.json\n{base}.srt')
