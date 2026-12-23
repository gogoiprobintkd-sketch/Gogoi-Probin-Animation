#!/usr/bin/env node
// Draws any style in this repo with an installed Chrome, Edge or Chromium. No packages to install.
//   node render.mjs list
//   node render.mjs stills/gond                         one picture        -> out/stills-gond/0000.jpg
//   node render.mjs films/gond --frames 0,300,600       chosen frames
//   node render.mjs films/gond --video                  the whole film     -> out/films-gond.mp4 (needs ffmpeg)
//   node render.mjs films/gond --preview                plays live in your own browser
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { spawn, spawnSync } from 'node:child_process';
const ROOT = import.meta.dirname, args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf('--' + n); return i < 0 ? d : args[i + 1]; };
const names = d => fs.readdirSync(path.join(ROOT, d)).filter(f => f.endsWith('.js')).map(f => d + '/' + f.slice(0, -3));
const ALL = [...names('stills'), ...names('films'), ...names('craft'), 'rangoli/rain-poem', 'rangoli/photosynthesis', 'painted-night'];
const id = (args[0] || '').replace(/\.js$/, '');
if (!ALL.includes(id)) { console.log((id && id != 'list' ? `No style called "${id}".\n` : '') + 'Styles:\n  ' + ALL.join('\n  ')); process.exit(id && id != 'list' ? 1 : 0); }
const kind = id.split('/')[0], name = id.split('/')[1];
const FPS = 60, LEN = { films: 1800, craft: 600, "painted-night": 6, stills: 1 }[kind] || (name == "photosynthesis" ? 3600 : 1800);
const video = args.includes('--video'), preview = args.includes('--preview');
const range = s => s.split(',').flatMap(p => { const [a, b = a] = p.split('-').map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a + i); });
const frames = range(video ? opt('frames', `0-${LEN - 1}`) : opt('frames', '0')), workers = Math.min(+opt('workers', Math.max(1, Math.min(4, os.cpus().length >> 1))), frames.length);
// A video needs ffmpeg. Look for it now, not after 1,800 frames are drawn.
const FFMPEG = process.env.FFMPEG_PATH || 'ffmpeg';
if (video && spawnSync(FFMPEG, ['-version'], { stdio: 'ignore' }).status !== 0) {
  const how = { win32: 'winget install --id Gyan.FFmpeg -e', darwin: 'brew install ffmpeg' }[process.platform] || 'sudo apt install ffmpeg   (Debian and Ubuntu; other systems: use their own package manager)';
  console.log(`Making a video needs ffmpeg, a free program, and it was not found. No frames were drawn.\nInstall it:\n  ${how}\nThen open a new terminal and run the same command again.\nOther ways to get it: https://ffmpeg.org/download.html\nAlready have it? Set FFMPEG_PATH to its program file.`);
  process.exit(1);
}
if (frames.some(Number.isNaN)) { console.log('Write frames like 0-599 or 0,30,60.'); process.exit(1); }

const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const catcher = `<script>if(location.search)for(const t of['error','unhandledrejection'])addEventListener(t,e=>fetch('/err',{method:'POST',body:(e.message||e.reason&&e.reason.stack)+' '+(e.filename||'')+' line '+e.lineno}).then(()=>fetch('/done',{method:'POST'})))</script>`;
const page = () => {
  const head = `<!doctype html><meta charset=utf-8><base href="/${kind}/"><style>*{margin:0;background:#000}canvas{display:block;max-width:100vw;max-height:100vh}</style>${catcher}`, js = s => `<script>${s}</script>`;
  if (kind == 'films') return `${head}<canvas id=c width=1080 height=1920></canvas><script src=/core/lib.js></script><script src=/core/kit.js></script><script src=/core/fish.js></script>${js('let DR=0;' + read(id + '.js') + '\n' + read('core/engine.js'))}`;
  if (kind == 'craft') return `${head}<canvas id=c width=1920 height=1080></canvas><script src=/core/lib.js></script><script src=${name}.js></script>`;
  if (kind == 'rangoli') return `${head}<canvas id=c></canvas><script src=rs-lib.js></script><script src=${name}.js></script>`;
  if (kind == 'painted-night') return `${head}<script src=rs-lib.js></script><script src=head.glsl.js></script>${js('{' + ['engine', 'places', 'props', 'demo'].map(f => read(`painted-night/${f}.js`)).join('\n') + '}')}`;
  const kit = !['gamosa', 'kutch', 'madhubani', 'warli', 'sanjhi'].includes(name);   // the first five bring their own helpers
  return `${head}<canvas id=c width=1920 height=1080></canvas><script src=/core/lib.js></script>${kit ? '<script src=/core/kit.js></script>' : ''}<script>const c=document.getElementById('c').getContext('2d')</script><script src=${name}.js></script>` +
    js(`if(location.search)requestAnimationFrame(()=>document.getElementById('c').toBlob(async b=>{await fetch('/f/0',{method:'POST',body:b});await fetch('/done',{method:'POST'})},'image/jpeg',.95))`);
};
const TYPE = { '.js': 'text/javascript', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const out = path.resolve(opt('out', path.join(ROOT, 'out', id.replace('/', '-')))), kids = []; let done = 0, got = 0, bad = 0, over = 0;
if (!preview) fs.mkdirSync(out, { recursive: true });
const finish = () => {
  if (over++) return; kids.forEach(k => k.kill()); srv.close();
  if (got < frames.length) bad = 1; console.log(`${got} of ${frames.length} frames -> ${out}`);
  if (video && !bad) {
    const mp4 = out + '.mp4', audio = opt('audio');
    const r = spawnSync(FFMPEG, ['-v', 'error', '-y', '-framerate', String(FPS), '-start_number', String(frames[0]), '-i', path.join(out, '%04d.jpg'), ...(audio ? ['-i', audio, '-c:a', 'aac', '-shortest'] : []), '-vf', 'scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-crf', '19', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', mp4], { stdio: 'inherit' });
    if (r.status !== 0) { bad = 1; console.log('ffmpeg did not finish. The frames are still in ' + out); } else console.log(mp4);
  }
  setTimeout(() => process.exit(bad), 300);
};
const srv = http.createServer((q, r) => {
  const u = new URL(q.url, 'http://x').pathname;
  if (q.method == 'POST') {
    const b = []; q.on('data', d => b.push(d)); q.on('end', () => {
      const B = Buffer.concat(b), m = u.match(/^\/f\/(\d+)$/);
      if (m) { fs.writeFileSync(path.join(out, m[1].padStart(4, '0') + '.jpg'), B); got++; } else if (u == '/err') { bad = 1; console.log('PAGE ERROR', B.toString()); } else if (u == '/done' && ++done == workers) finish();
      r.end('ok');
    }); return;
  }
  if (u == '/') { r.setHeader('content-type', 'text/html'); return r.end(page()); }
  const f = path.join(ROOT, path.normalize(decodeURIComponent(u)));
  if (!f.startsWith(ROOT + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.statusCode = 404; return r.end(); }
  r.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); r.end(fs.readFileSync(f));
});
const browser = () => {
  const L = [process.env.BROWSER_PATH, ...['PROGRAMFILES', 'PROGRAMFILES(X86)', 'LOCALAPPDATA'].flatMap(k => process.env[k] ? ['Google/Chrome/Application/chrome.exe', 'Microsoft/Edge/Application/msedge.exe'].map(p => path.join(process.env[k], p)) : []),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge'];
  const b = L.find(p => p && fs.existsSync(p)); if (!b) { console.log('No Chrome, Edge or Chromium found. Set BROWSER_PATH to its program file.'); process.exit(1); } return b;
};
srv.listen(0, '127.0.0.1', () => {
  const url = `http://127.0.0.1:${srv.address().port}/`;
  if (preview) return console.log(kind == 'rangoli' || kind == 'painted-night' ? 'This style has no live preview. Render some frames instead.' : `Open ${url}  (Ctrl+C to stop)`);
  const tmp = fs.mkdtempSync(path.join(process.env.STYLE_TMP || os.tmpdir(), 'styles-')), B = browser();
  process.on('exit', () => { try { fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {} });
  const size = Math.ceil(frames.length / workers);
  for (let i = 0; i < workers; i++) kids.push(spawn(B, ['--headless=new', '--user-data-dir=' + path.join(tmp, 'p' + i), '--no-first-run', '--disable-extensions', '--window-size=1920,1080', `${url}?list=${frames.slice(i * size, (i + 1) * size).join(',') || frames[0]}`], { stdio: 'ignore' }));
  let last = -1; setInterval(() => { if (got == last) { console.log('No new frame for two minutes, stopping.'); bad = 1; finish(); } last = got; }, 120000).unref();
});
