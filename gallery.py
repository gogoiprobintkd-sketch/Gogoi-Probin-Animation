# Writes index.html (the gallery page) and the gallery table in README.md from one list.
import html, pathlib

ROOT = pathlib.Path(__file__).parent
STYLES = [
    ("gamosa", "Gamosa", "Assam", "Red weaving on white cotton, one thread at a time."),
    ("kutch", "Kutch embroidery", "Gujarat", "Satin stitch, chain stitch and mirrors on dark cloth."),
    ("madhubani", "Madhubani", "Bihar", "Double ink lines, with every gap filled."),
    ("kani-shawl", "Kani shawl", "Kashmir", "Slanting twill, jewel colours and paisleys."),
    ("warli", "Warli", "Maharashtra", "Rice paste figures on a mud wall."),
    ("sanjhi", "Sanjhi", "Mathura", "Stacked sheets of cut paper with a lamp behind."),
    ("gond", "Gond", "Madhya Pradesh", "Bright shapes filled with rows of dashes and dots."),
    ("tholu-bommalata", "Tholu Bommalata", "Andhra Pradesh", "Leather puppets against a lamp-lit cloth."),
    ("kolam", "Kolam", "Tamil Nadu", "Rice flour lines on a washed red floor."),
    ("parchin-kari", "Parchin Kari", "Agra", "Coloured stone set in carved marble."),
    ("blue-pottery", "Blue pottery", "Jaipur", "Cobalt and turquoise on glazed tiles."),
    ("pattachitra", "Pattachitra", "Odisha", "Earth colours, black line and white pearls."),
    ("bamboo-and-cane", "Bamboo and cane", "Northeast India", "Everything woven from split bamboo and cane."),
    ("painted-night", "Painted night", "Original oil paint style", "Faces and scenery repainted with brush strokes. A clip from the film on Birsa Munda."),
    ("rangoli-rain", "Rangoli sketch: rain poem", "Original explainer style", "A hand draws the story in coloured powder."),
    ("rangoli-photosynthesis", "Rangoli sketch: photosynthesis", "Original explainer style", "The first half of a lesson for children."),
]
WIDE = {"painted-night", "rangoli-rain", "rangoli-photosynthesis"}
BASE = "https://gogoiprobintkd-sketch.github.io/Gogoi-Probin-Animation/"

def card(s):
    i, name, place, line = map(html.escape, s)
    return (f'<figure id="{i}"><video controls playsinline preload="none" loop poster="gallery/posters/{i}.jpg" src="gallery/videos/{i}.mp4" aria-label="{name}"></video>'
            f'<figcaption><h2>{name}</h2><p class="place">{place}</p><p>{line}</p></figcaption></figure>')

tall = "\n".join(card(s) for s in STYLES if s[0] not in WIDE)
wide = "\n".join(card(s) for s in STYLES if s[0] in WIDE)
page = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Probin Gogoi: animation styles made in code</title>
<meta name="description" content="Fifteen animation styles drawn in code, thirteen of them from Indian craft traditions. Watch a 30-second film in each.">
<meta property="og:image" content="{BASE}gallery/styles.jpg">
<style>
@font-face{{font-family:Montserrat;src:url(core/Montserrat-900.woff2);font-weight:900}}
:root{{--night:#160b2b;--ink:#fff6e6;--soft:#cbbde6;--gold:#ffc22e;--pink:#ff4f8b}}
*{{box-sizing:border-box;margin:0}}
body{{background:var(--night);color:var(--ink);font:17px/1.5 system-ui,sans-serif;padding:0 clamp(16px,4vw,56px) 72px}}
header{{max-width:1500px;margin:auto;padding:56px 0 40px;border-bottom:6px double var(--pink)}}
h1{{font:900 clamp(34px,6vw,76px)/1.02 Montserrat,sans-serif;letter-spacing:-.02em;max-width:14ch}}
header p{{max-width:60ch;margin-top:18px;color:var(--soft)}}
a{{color:var(--gold)}} a:focus-visible,video:focus-visible{{outline:3px solid var(--gold);outline-offset:3px}}
main{{max-width:1500px;margin:auto}}
.tall,.wide{{display:grid;gap:44px 26px;margin-top:44px}}
.tall{{grid-template-columns:repeat(auto-fill,minmax(250px,1fr))}}
.wide{{grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))}}
video{{display:block;width:100%;background:#000;aspect-ratio:9/16;object-fit:cover}}
.wide video{{aspect-ratio:16/9}}
h2{{font:900 22px/1.15 Montserrat,sans-serif;margin-top:14px}}
.place{{color:var(--gold)}} figcaption p:last-child{{color:var(--soft)}}
footer{{max-width:1500px;margin:64px auto 0;padding-top:24px;border-top:6px double var(--pink);color:var(--soft)}}
footer p+p{{margin-top:10px}}
</style>
</head>
<body>
<header>
<h1>Animation styles made in code</h1>
<p>Made by Probin Gogoi with Claude. Thirteen styles come from Indian craft traditions and tell the same fish story, so you can compare the materials. Press play on any film. Each one runs 30 seconds, with sound.</p>
<p><a href="https://github.com/gogoiprobintkd-sketch/Gogoi-Probin-Animation">Get the code on GitHub</a></p>
</header>
<main>
<section class="tall" aria-label="Craft styles">
{tall}
</section>
<section class="wide" aria-label="Original styles">
{wide}
</section>
</main>
<footer>
<p>Free to use with credit, under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Please write: “Animation style by Probin Gogoi, made with Claude”.</p>
<p>Sound recordings and fonts are listed in <a href="https://github.com/gogoiprobintkd-sketch/Gogoi-Probin-Animation/blob/main/CREDITS.md">the credits</a>.</p>
</footer>
<script>
const all=[...document.querySelectorAll('video')];
all.forEach(v=>v.addEventListener('play',()=>all.forEach(o=>o!==v&&o.pause())));
</script>
</body>
</html>
"""
(ROOT / "index.html").write_text(page, encoding="utf-8", newline="\n")

def cell(s, w):
    return f'<td width="{w}%" align="center"><a href="{BASE}#{s[0]}"><img src="gallery/posters/{s[0]}.jpg" width="100%" alt="{html.escape(s[1])}"></a><br><b>{html.escape(s[1])}</b><br>{html.escape(s[2])}<br><a href="gallery/videos/{s[0]}.mp4">Video file</a></td>'
def table(L, n):
    return "<table>\n" + "\n".join("<tr>" + "".join(cell(s, 100 // n) for s in L[i:i + n]) + "</tr>" for i in range(0, len(L), n)) + "\n</table>"
block = f"[**Watch all the films in the gallery**]({BASE})\n\n" + table([s for s in STYLES if s[0] not in WIDE], 5) + "\n\n" + table([s for s in STYLES if s[0] in WIDE], 3)
p = ROOT / "README.md"; t = p.read_text(encoding="utf-8")
a, b = "<!-- gallery -->", "<!-- /gallery -->"
assert a in t and b in t
p.write_text(t.split(a)[0] + a + "\n" + block + "\n" + b + t.split(b)[1], encoding="utf-8", newline="\n")
