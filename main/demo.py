# Bina demo.html: hanya kod game dalam demo.json dimasukkan, kemudian kod dimampatkan.
# Guna: python3 demo.py   (perlu node dan terser; TERSER=<laluan ke terser/bin/terser> kalau bukan dalam PATH)
import json, os, re, shutil, subprocess, sys

D = json.load(open('demo.json'))
html = open('index.html').read().replace('/*FONT*/', open('font.css').read()).replace('/*KILAT*/', open('kilat.css').read())
nama = re.findall(r'<script src="(\w+\.js)"></script>', html)
nama = list(dict.fromkeys(nama))
kod = {n: open(n).read() for n in nama}
senarai = set(re.findall(r'(\w\w):', re.search(r'const NM=\{(.*?)\};', kod['core.js']).group(1)))
salah = [g for g in D['game'] if g not in senarai]
if salah:
    sys.exit('Tiada game dengan id: ' + ', '.join(salah))

DATA = {'suara.js', 'suara2.js', 'suara3.js', 'suara4.js', 'suara5.js', 'aset.js', 'gambar.js', 'ikon.js', 'potret.js'}


def game_dalam(s):
    return (set(re.findall(r"EK\.buat\('(\w\w)'", s)) | set(re.findall(r'EK\.G\.(\w\w)=', s))) & senarai


LAIN = {'hias', 'G', 'NM', 'PG', 'show', 'simpanFail', 'sediaSimpan'}
BANTU = {'hutan2.js': 'hn'}  # fail alat milik satu game
beri = {n: set(re.findall(r'EK\.(\w+)\s*=(?!=)', s)) - LAIN for n, s in kod.items() if n not in DATA}
guna = {n: set(re.findall(r'EK\.(\w+)', s)) - LAIN for n, s in kod.items() if n not in DATA}
buang = {n for n, s in kod.items() if n not in DATA and game_dalam(s) and not game_dalam(s) & set(D['game'])}
buang |= {n for n, g in BANTU.items() if g not in D['game']}
if not D['worksheet']:
    buang.add('lembaran.js')
if not D['cerita']:
    buang.add('cerita.js')
buang.add('hias.js')  # model peta pulau; demo guna paparan ikon
# fail yang memberi alat kepada fail lain mesti kekal
while True:
    perlu = set().union(*(guna[n] for n in guna if n not in buang))
    ada = set().union(*(beri[n] for n in beri if n not in buang))
    balik = {n for n in buang if beri[n] & (perlu - ada)}
    if not balik:
        break
    for n in balik:
        print('kekal kerana dipakai:', n, sorted(beri[n] & (perlu - ada)))
    buang -= balik

terser = os.environ.get('TERSER') or shutil.which('terser')
if not terser:
    sys.exit('terser tak dijumpai. Pasang dengan: npm i -g terser')


def padat(n, s):
    if n in DATA:
        return s
    return subprocess.run([terser, '--compress', 'passes=2', '--mangle'], input=s, text=True, capture_output=True, check=True).stdout


mula = 'EK.hias=EK.hias||{};EK.DEMO=%s;' % json.dumps(D, separators=(',', ':'))
# game tak dipilih yang failnya masih diperlukan: ambil bahagian alat sahaja, buang gamenya
for n in [n for n in kod if n not in DATA and n not in buang and game_dalam(kod[n]) and not game_dalam(kod[n]) & set(D['game'])]:
    m = re.search(r"\n(?:EK\.hias\.\w\w=|EK\.buat\()", kod[n])
    pendek = kod[n][:m.start()] + '\n}' if m else ''
    if m and beri[n] <= set(re.findall(r'EK\.(\w+)\s*=(?!=)', pendek)):
        try:
            padat(n, pendek)
            kod[n] = pendek
            print('alat sahaja:', n)
        except subprocess.CalledProcessError:
            print('AMARAN: kod penuh', n, 'masih disertakan')
    else:
        print('AMARAN: kod penuh', n, 'masih disertakan')
siap = {n: padat(n, s) for n, s in kod.items() if n not in buang}
siap['core.js'] += '\n' + mula
siap['landskap.js'] += '\n' + padat('demo.js', open('demo.js').read())
lihat = set()


def isi(m):
    n = m[1]
    if n in buang or n in lihat:
        return ''
    lihat.add(n)
    return '<script>\n' + siap[n] + '</script>'


html = re.sub(r'<script src="(\w+\.js)"></script>', isi, html)
html = re.sub(r'<link rel="(manifest|apple-touch-icon|icon)"[^>]*>', '', html)
html = html.replace('<head>', '<head><meta name="robots" content="noindex">', 1) if '<head>' in html else html
open('demo.html', 'w').write(html)
print('demo.html', len(html) // 1024, 'KB; game:', ', '.join(D['game']))
print('kod tidak disertakan:', len(buang), 'fail')
