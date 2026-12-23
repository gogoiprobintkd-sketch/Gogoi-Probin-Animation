"""Small helpers shared by listen.py, speak.py and edit.py."""
import json, os, shutil, subprocess, sys

sys.stdout.reconfigure(encoding='utf-8')
FFMPEG = os.environ.get('FFMPEG_PATH') or 'ffmpeg'
FFPROBE = os.environ.get('FFPROBE_PATH') or (os.path.join(os.path.dirname(FFMPEG), 'ffprobe') if os.path.dirname(FFMPEG) else 'ffprobe')


def stop(message):
    print(message)
    sys.exit(1)


def need_ffmpeg():
    if not shutil.which(FFMPEG) or not shutil.which(FFPROBE):
        stop('ffmpeg was not found. README.md in the main folder says how to install it.')


def need_file(path):
    if not os.path.isfile(path):
        stop(f'File not found: {path}')


def run(command, **more):
    """Run a program and return what it printed. Stop with its own words when it fails."""
    result = subprocess.run(command, capture_output=True, **more)
    if result.returncode:
        stop(result.stderr.decode('utf-8', 'replace').strip()[-1500:] or f'{command[0]} failed')
    return result.stdout


def sound(path, rate):
    """The sound of any audio or video file as one channel of numbers from -1 to 1."""
    import numpy as np
    raw = run([FFMPEG, '-v', 'error', '-i', path, '-map', '0:a:0', '-af', 'aresample=async=1:first_pts=0',
               '-ac', '1', '-ar', str(rate), '-f', 'f32le', '-'])
    return np.frombuffer(raw, np.float32).copy()


def facts(path):
    """Size, frame rate, length and sound of a media file."""
    info = json.loads(run([FFPROBE, '-v', 'error', '-show_streams', '-show_format', '-of', 'json', path]))
    out = {'seconds': float(info['format'].get('duration') or 0), 'sound': False, 'picture': False}
    for s in info['streams']:
        if s['codec_type'] == 'audio':
            out['sound'] = True
        if s['codec_type'] == 'video' and not s.get('disposition', {}).get('attached_pic') and not out['picture']:
            top, bottom = (s.get('avg_frame_rate') or '0/1').split('/')
            turn = next((abs(int(d['rotation'])) for d in s.get('side_data_list', []) if 'rotation' in d), 0)
            size = (s['width'], s['height']) if turn % 180 == 0 else (s['height'], s['width'])
            out.update(picture=True, size=size, fps=float(top) / (float(bottom) or 1),
                       hdr=s.get('color_transfer') in ('arib-std-b67', 'smpte2084'))
    return out


def load(path):
    need_file(path)
    with open(path, encoding='utf-8') as f:
        return json.load(f)


def save(path, data):
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
