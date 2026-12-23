"""Cut, caption, mix and check a video. Needs ffmpeg and numpy. Your original files are never changed.

  python video/edit.py plan talk.mp4                      find the good parts, write talk.cuts.json
  python video/edit.py cut talk.cuts.json --out cut.mp4   make the video from that list
  python video/edit.py captions cut.mp4 --out cap.mp4     big moving captions, from cut.words.json
  python video/edit.py mix cap.mp4 --music song.mp3 --sfx pop.wav@2.4 --out final.mp4
  python video/edit.py check final.mp4                    black parts, silence, loudness, a picture sheet

Add --help after a command to see its choices. EDITING.md explains the list of cuts.
"""
import argparse, json, os, re, subprocess
from common import FFMPEG, facts, load, need_ffmpeg, need_file, run, save, sound, stop

HERE = os.path.dirname(os.path.abspath(__file__))
X264 = ['-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart']
RATE = 48000
PICTURES = ('.png', '.jpg', '.jpeg', '.webp')


def out_name(o, ending):
    name = o.out or os.path.splitext(o.file)[0] + ending
    if os.path.exists(name) and os.path.abspath(name) == os.path.abspath(o.file):
        stop('Give --out another name, so that your original stays safe.')
    return name


# ---- plan: which parts are worth keeping ----
def plan(o):
    import numpy as np
    f = facts(o.file)
    if not f['picture'] or not f['sound']:
        stop('This needs a video that has sound.')
    x = sound(o.file, 16000); n = len(x) // 160
    level = 20 * np.log10(np.sqrt((x[:n * 160].reshape(n, 160) ** 2).mean(1)) + 1e-6)   # one number every 10 ms
    level = np.convolve(level, np.ones(5) / 5, 'same')
    low, high = np.percentile(level, 10), np.percentile(level, 95)
    talk = level > max(low, high - 60) + .35 * (high - max(low, high - 60))
    if high - low < 6:
        print('Loud and quiet parts are nearly the same here, so check the list by eye.')
    spots = np.flatnonzero(talk)
    if not len(spots):
        stop('No speech was found.')
    breaks = np.flatnonzero(np.diff(spots) > o.max_pause * 100)
    starts, ends = np.r_[spots[0], spots[breaks + 1]], np.r_[spots[breaks], spots[-1]] + 1
    words_file = os.path.splitext(o.file)[0] + '.words.json'
    words = load(words_file) if os.path.isfile(words_file) else []
    pieces = []
    for a, b in zip(starts / 100, ends / 100):
        if b - a < .12:      # a click or a breath
            continue
        a, b = max(0, a - o.keep / 2), min(f['seconds'], b + o.keep / 2)
        piece = {'clip': os.path.abspath(o.file), 'from': round(float(a), 3), 'to': round(float(b), 3), 'zoom': 1}
        if words:
            piece['says'] = ' '.join(w['word'] for w in words if a <= (w['start'] + w['end']) / 2 < b)
        pieces.append(piece)
    fps = o.fps or min((24, 25, 30, 50, 60), key=lambda r: abs(r - f['fps']))
    name = o.out or os.path.splitext(o.file)[0] + '.cuts.json'
    save(name, {'fps': fps, 'size': list(f['size']), 'pieces': pieces, 'over': []})
    kept = sum(p['to'] - p['from'] for p in pieces)
    print(f"{name}\n{len(pieces)} pieces, {kept:.1f} of {f['seconds']:.1f} seconds kept" + ('' if words else '\nRun listen.py first and the list will also show what each piece says.'))


# ---- cut: the list becomes a video ----
def cut(o):
    import numpy as np
    job = load(o.file); fps = job['fps']; name = o.out or 'cut.mp4'
    W, H = (int(v) for v in o.size.lower().split('x')) if o.size else job['size']
    W, H = W - W % 2, H - H % 2
    if not job['pieces']:
        stop('The list has no pieces.')
    known, voices = {}, {}
    def about(clip):
        if clip not in known:
            need_file(clip)
            if os.path.abspath(clip) == os.path.abspath(name):
                stop('Give --out another name, so that your original stays safe.')
            known[clip] = facts(clip)
        return known[clip]
    # Sound and picture are counted in the same whole frames, so the lips stay in time after any number of cuts.
    track, voice, last = [], [], 1
    for k, p in enumerate(job['pieces'], 1):
        f = about(p['clip']); count = round((p['to'] - p['from']) * fps)
        if count < 1 or p['from'] < 0 or not f['picture'] or p['from'] >= f['seconds']:
            stop(f'Piece {k} is empty, or outside its clip.')
        zoom = p.get('zoom', 1)
        if o.punch and k > 1 and zoom == 1 and p['clip'] == job['pieces'][k-2]['clip']:
            zoom = o.punch if last == 1 else 1
        last = zoom
        track += [(p['clip'], p['from'] + n / fps, zoom) for n in range(count)]
        need, x = round(len(track) * RATE / fps) - sum(map(len, voice)), np.zeros(0, np.float32)
        if f['sound']:
            if p['clip'] not in voices:
                voices[p['clip']] = sound(p['clip'], RATE)
            x = voices[p['clip']][round(p['from'] * RATE):][:need]
        x = np.pad(x, (0, need - len(x))); e = min(RATE // 125, need // 2)      # 8 ms fades stop clicks at the cut
        if e:
            x[:e] *= np.linspace(0, 1, e); x[-e:] *= np.linspace(1, 0, e)
        voice.append(x)
    for p in job.get('over', []):       # another picture on top, while the voice goes on
        about(p['clip']); a, b = round(p['at'] * fps), min(len(track), round(p['to'] * fps))
        if a < 0 or b <= a:
            stop(f"The picture over {p['at']} to {p['to']} seconds is outside the video.")
        track[a:b] = [(p['clip'], p.get('from', 0) + n / fps, p.get('zoom', 1)) for n in range(b - a)]
    runs = []                           # frames that follow each other in one clip are read together
    for clip, t, zoom in track:
        r = runs[-1] if runs else None
        if r and r[0] == clip and r[2] == zoom and abs(r[1] + r[3] / fps - t) < .5 / fps:
            r[3] += 1
        else:
            runs.append([clip, t, zoom, 1])
    wav = name + '.sound.f32'; np.concatenate(voice).astype(np.float32).tofile(wav)
    frame = W * H * 3 // 2
    maker = subprocess.Popen([FFMPEG, '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-s', f'{W}x{H}', '-r', str(fps), '-colorspace', 'bt709', '-color_range', 'tv', '-i', '-',
        '-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-i', wav, *X264, '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', name], stdin=subprocess.PIPE)
    try:
        for clip, t, zoom, count in runs:
            f = known[clip]; still = clip.lower().endswith(PICTURES); zw, zh = round(W * zoom / 2) * 2, round(H * zoom / 2) * 2
            tone = 'zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,' if f.get('hdr') else ''
            chain = f'{tone}fps={fps},scale={zw}:{zh}:force_original_aspect_ratio=increase:flags=lanczos:out_color_matrix=bt709:out_range=tv,crop={W}:{H},format=yuv420p'
            reader = subprocess.Popen([FFMPEG, '-v', 'error', *(['-loop', '1'] if still else ['-ss', f'{t:.4f}']), '-i', clip, '-map', '0:v:0', '-vf', chain,
                                       '-frames:v', str(count), '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
            old = None
            for _ in range(count):
                data = reader.stdout.read(frame)
                old = data if len(data) == frame else old      # a clip that ends early holds its last frame
                if old is None:
                    stop(f'No picture at {t:.2f} seconds of {clip}')
                maker.stdin.write(old)
            reader.stdout.close(); reader.wait()
        maker.stdin.close()
        if maker.wait():
            stop('ffmpeg could not write the video.')
    finally:
        if maker.poll() is None:
            maker.kill(); maker.wait()
        os.remove(wav)
    print(f"{name}, {len(track) / fps:.2f} seconds, {len(job['pieces'])} pieces")


# ---- captions ----
def captions(o):
    f = facts(o.file); W, H = f['size']; words = load(o.words or os.path.splitext(o.file)[0] + '.words.json')
    clean = lambda w: re.sub(r'[{}\\\n]', '', w)
    stamp = lambda s: '%d:%02d:%05.2f' % (s // 3600, s // 60 % 60, s % 60)
    keys = {re.sub(r'\W', '', k).lower() for k in o.key.split(',') if k.strip()}
    colour = lambda h: '&H00%s%s%s&' % (h[4:6], h[2:4], h[0:2])
    if not re.fullmatch('[0-9a-fA-F]{6}', o.color.lstrip('#')):
        stop('Write the colour like FFD400.')
    groups = []
    for w in words:
        g = groups[-1] if groups else None
        if g and len(g) < o.group and w['start'] - g[-1]['end'] < .35 and g[-1]['word'][-1:] not in '.?!,।':
            g.append(w)
        else:
            groups.append([w])
    size, rows = round(min(W, H) * o.size), []
    for i, g in enumerate(groups):
        end = min(groups[i+1][0]['start'] if i + 1 < len(groups) else 1e9, g[-1]['end'] + .5)
        text = ' '.join((r'{\c%s}%s{\c&H00FFFFFF&}' % (colour(o.color.lstrip('#')), clean(w['word'])) if re.sub(r'\W', '', w['word']).lower() in keys else clean(w['word'])) for w in g)
        letters = len(' '.join(w['word'] for w in g)); fit = min(100, round(100 * W * .88 / max(1, letters * size * .7)))   # a long word gets smaller
        pop = r'{\an5\pos(%d,%d)\fscx%d\fscy%d\t(0,90,\fscx%d\fscy%d)\t(90,160,\fscx%d\fscy%d)}' % (W // 2, H * o.y, *[round(fit * k) for k in (.8, .8, 1.06, 1.06, 1, 1)])
        rows.append(f"Dialogue: 0,{stamp(g[0]['start'])},{stamp(max(end, g[0]['start'] + .1))},Big,,0,0,0,,{pop}{text}")
    head = f'''[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 2
ScaledBorderAndShadow: yes
YCbCr Matrix: TV.709

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Big,FONTNAME,{size},&H00FFFFFF,&H00FFFFFF,&H00101010,&H64000000,0,0,0,0,100,100,0,0,1,{max(2, size // 12)},{max(1, size // 30)},5,40,40,40,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
'''.replace('FONTNAME', o.font)
    name = os.path.abspath(out_name(o, '-captions.mp4')); ass = os.path.splitext(name)[0] + '.ass'
    with open(ass, 'w', encoding='utf-8') as file:
        file.write(head + '\n'.join(rows) + '\n')
    # ffmpeg's filter text dislikes the ":" and spaces of Windows paths, so it starts in that folder with a short name.
    safe = 'captions-tmp.ass'; folder = os.path.dirname(name); os.replace(ass, os.path.join(folder, safe))
    fonts = os.path.relpath(os.path.join(HERE, 'fonts'), folder) if os.path.splitdrive(HERE)[0].lower() == os.path.splitdrive(folder)[0].lower() else os.path.join(HERE, 'fonts')
    fonts = fonts.replace('\\', '/').replace(':', r'\\:').replace("'", r"\\\'").replace(' ', r'\ ')
    try:
        run([FFMPEG, '-v', 'error', '-y', '-i', os.path.abspath(o.file), '-vf', f'ass={safe}:fontsdir={fonts}', *X264, '-c:a', 'copy', name], cwd=folder)
    finally:
        os.replace(os.path.join(folder, safe), ass)
    print(f'{name}, {len(groups)} captions\nThe caption file is {ass}')


# ---- mix: voice, music and effects ----
def mix(o):
    f = facts(o.file); inputs, parts, names = ['-i', o.file], [], []
    if o.voice:
        need_file(o.voice); inputs += ['-i', o.voice]
    if o.voice or f['sound']:
        parts.append(f"[{1 if o.voice else 0}:a:0]aresample={RATE},aformat=channel_layouts=stereo,highpass=f=75,apad[voice]"); names.append('[voice]')
    if o.music:
        need_file(o.music); n = inputs.count('-i'); inputs += ['-stream_loop', '-1', '-i', o.music]; T = f['seconds']
        parts.append(f"[{n}:a:0]aresample={RATE},aformat=channel_layouts=stereo,loudnorm=I={o.music_level}:TP=-3,aresample={RATE},atrim=0:{T:.3f},afade=t=in:d=0.4,afade=t=out:st={max(0, T - 1.5):.3f}:d=1.5[song]")
        if names:       # the music steps back while somebody speaks
            parts[0] = parts[0].replace('[voice]', ',asplit=2[voice][guide]')
            parts.append('[song][guide]sidechaincompress=threshold=0.02:ratio=5:attack=40:release=450[bed]'); names.append('[bed]')
        else:
            names.append('[song]')
    for k, item in enumerate(o.sfx):
        path, _, rest = item.rpartition('@'); at, _, gain = rest.partition(',')
        try:
            at, gain = float(at), float(gain or -8)
        except ValueError:
            stop(f'Write an effect like pop.wav@2.4 or pop.wav@2.4,-10. This was: {item}')
        need_file(path); n = inputs.count('-i'); inputs += ['-i', path]
        parts.append(f'[{n}:a:0]aresample={RATE},aformat=channel_layouts=stereo,volume={gain}dB,adelay={round(at * 1000)}:all=1[fx{k}]'); names.append(f'[fx{k}]')
    if not names:
        stop('There is no sound to mix. Add --voice, --music or --sfx.')
    graph = ';'.join(parts) + f";{''.join(names)}amix=inputs={len(names)}:duration=longest:normalize=0,atrim=0:{f['seconds']:.3f}[all]"
    # Loudness takes two passes: first measure the whole film, then move it to the target in one even step.
    log = subprocess.run([FFMPEG, '-hide_banner', '-nostats', *inputs, '-filter_complex', graph + f';[all]loudnorm=I={o.loudness}:TP=-1.5:LRA=11:print_format=json[o]', '-map', '[o]', '-f', 'null', '-'], capture_output=True).stderr.decode('utf-8', 'replace')
    found = re.search(r'\{[^{}]*"input_i"[^{}]*\}', log)
    if not found:
        stop(log.strip()[-1200:])
    m = json.loads(found[0])
    if m['input_i'] == '-inf':
        stop('The mix is silent.')
    level = f";[all]loudnorm=I={o.loudness}:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,aresample={RATE}[o]"
    name = out_name(o, '-mixed.mp4')
    run([FFMPEG, '-v', 'error', '-y', *inputs, '-filter_complex', graph + level, '-map', '0:v:0', '-map', '[o]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', name])
    print(f"{name}, loudness target {o.loudness} LUFS")


# ---- check: look and listen before anyone else does ----
def check(o):
    f = facts(o.file); bad = []
    if not f['picture']:
        stop('This file has no picture.')
    print(f"{f['size'][0]} x {f['size'][1]}, {f['fps']:.2f} frames a second, {f['seconds']:.2f} seconds, " + ('with sound' if f['sound'] else 'NO SOUND'))
    cmd = [FFMPEG, '-hide_banner', '-nostats', '-i', o.file, '-vf', 'blackdetect=d=0.15:pix_th=0.06,freezedetect=n=-60dB:d=2']
    log = subprocess.run(cmd + (['-af', 'silencedetect=n=-45dB:d=1.2,ebur128=peak=true'] if f['sound'] else []) + ['-f', 'null', '-'], capture_output=True).stderr.decode('utf-8', 'replace')
    for a, b in re.findall(r'black_start:([\d.]+) black_end:([\d.]+)', log):
        bad.append(f'Black picture from {float(a):.2f} to {float(b):.2f}')
    for a in re.findall(r'freeze_start: ([\d.]+)', log):
        bad.append(f'The picture stands still from {float(a):.2f}')
    for b, d in re.findall(r'silence_end: ([\d.]+) \| silence_duration: ([\d.]+)', log):
        bad.append(f'Silence from {float(b) - float(d):.2f} to {float(b):.2f}')
    loud, peak = re.findall(r'I:\s+(-?[\d.]+) LUFS', log), re.findall(r'Peak:\s+(-?[\d.]+) dBFS', log)
    if loud:
        print(f'Loudness {loud[-1]} LUFS, highest peak {peak[-1] if peak else "?"} dBFS')
        if not -17 <= float(loud[-1]) <= -12:
            bad.append('Loudness is far from -14 LUFS. Run mix.')
        if peak and float(peak[-1]) > -.5:
            bad.append('The sound may crackle: the peak is above -0.5 dBFS.')
    sheet = os.path.splitext(o.file)[0] + '-sheet.jpg'; tall = f['size'][1] > f['size'][0]; cols, rows = (8, 2) if tall else (4, 4)
    run([FFMPEG, '-v', 'error', '-y', '-i', o.file, '-vf', f"fps={16 / max(.1, f['seconds']):.6f},scale={240 if tall else 480}:-2,tile={cols}x{rows}", '-frames:v', '1', '-update', '1', sheet])
    print(f'Picture sheet: {sheet}')
    print('\n'.join(['Look at these:'] + ['  ' + b for b in bad]) if bad else 'Nothing suspicious was found. Still watch it once with sound.')


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); s = p.add_subparsers(dest='do', required=True)
    c = s.add_parser('plan'); c.add_argument('file'); c.add_argument('--out'); c.add_argument('--max-pause', type=float, default=.6, help='a longer pause is cut'); c.add_argument('--keep', type=float, default=.3, help='seconds of quiet left at a cut'); c.add_argument('--fps', type=int)
    c = s.add_parser('cut'); c.add_argument('file'); c.add_argument('--out'); c.add_argument('--size', help='for example 1080x1920'); c.add_argument('--punch', type=float, default=0, help='1.08 comes a little closer at every second jump cut')
    c = s.add_parser('captions'); c.add_argument('file'); c.add_argument('--words'); c.add_argument('--out'); c.add_argument('--group', type=int, default=2, help='most words at once'); c.add_argument('--y', type=float, default=.66, help='0 is the top, 1 the bottom'); c.add_argument('--size', type=float, default=.12); c.add_argument('--key', default='', help='words in colour, with commas'); c.add_argument('--color', default='FFD400'); c.add_argument('--font', default='Montserrat Black')
    c = s.add_parser('mix'); c.add_argument('file'); c.add_argument('--voice', help='replaces the sound of the video'); c.add_argument('--music'); c.add_argument('--music-level', type=float, default=-26); c.add_argument('--sfx', action='append', default=[], help='pop.wav@2.4 or pop.wav@2.4,-10'); c.add_argument('--loudness', type=float, default=-14); c.add_argument('--out')
    c = s.add_parser('check'); c.add_argument('file')
    o = p.parse_args(); need_ffmpeg(); need_file(o.file)
    {'plan': plan, 'cut': cut, 'captions': captions, 'mix': mix, 'check': check}[o.do](o)
