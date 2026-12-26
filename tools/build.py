"""Gabungkan game jadi satu file: dist/pejabat2030.html (bisa dibuka langsung di HP)."""
import base64, glob, json, os, re
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
b64 = lambda p, m: f'data:{m};base64,' + base64.b64encode(open(p, 'rb').read()).decode()
read = lambda p: open(p, encoding='utf-8').read()
embed = {os.path.basename(p)[:-5]: b64(p, 'image/webp') for p in glob.glob('assets/*/*.webp')}
html = read('index.html')
css = read('css/style.css').replace('../assets/font/pixel.ttf', b64('assets/font/pixel.ttf', 'font/ttf'))
html = html.replace('<link rel="stylesheet" href="css/style.css">', f'<style>\n{css}</style>')
html = html.replace('<script src="js/audio.js"></script>', f'<script>window.EMBED={json.dumps(embed)};</script>\n<script src="js/audio.js"></script>')
html = re.sub(r'<script src="(js/\w+\.js)"></script>', lambda m: f'<script>\n{read(m[1])}</script>', html)
os.makedirs('dist', exist_ok=True)
open('dist/pejabat2030.html', 'w', encoding='utf-8').write(html)
