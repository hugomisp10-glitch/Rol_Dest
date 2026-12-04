#!/usr/bin/env python3
"""Torna a app 100% autónoma: descarrega as bibliotecas e os tipos de letra para a pasta vendor/ e deixa de pedir seja o que for a terceiros.
Corre UMA VEZ, com internet:  python3 autonomizar.py     (depois publica a pasta toda, incluindo vendor/)
No fim corre o proteger.py, que passa a política de segurança a 'só o próprio site'."""
import glob,hashlib,os,re,subprocess,sys,urllib.request
UA="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
def get(u,ua=False):
    return urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":UA} if ua else {}),timeout=60).read()
os.makedirs("vendor/fonts",exist_ok=True)
LIBS={"d3.min.js":"https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js","topojson-client.min.js":"https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js","countries-110m.json":"https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json"}
for n,u in LIBS.items():
    open("vendor/"+n,"wb").write(get(u));print("descarregado",n)
html=open("index.html",encoding="utf-8").read()
m=re.search(r'href="(https://fonts\.googleapis\.com/css2[^"]+)"',html) or re.search(r'href="(https://fonts\.googleapis\.com/css2[^"]+)"',open("mapa.html",encoding="utf-8").read())
if m:
    css=get(m.group(1).replace("&amp;","&"),True).decode()
    def dl(x):
        u=x.group(1);fn=hashlib.sha1(u.encode()).hexdigest()[:12]+".woff2";open("vendor/fonts/"+fn,"wb").write(get(u));return "url(fonts/%s)"%fn
    css=re.sub(r"url\((https://fonts\.gstatic\.com/[^)]+)\)",dl,css)
    open("vendor/fonts.css","w",encoding="utf-8").write(css);print("tipos de letra guardados")
for f in glob.glob("*.html"):
    s=open(f,encoding="utf-8").read()
    s=re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com[^"]*">','<link rel="stylesheet" href="vendor/fonts.css">',s)
    for n,u in LIBS.items():s=s.replace(u,"vendor/"+n)
    s=re.sub(r' integrity="[^"]*" crossorigin="anonymous"','',s);s=re.sub(r',\{integrity:"[^"]*"\}','',s)
    open(f,"w",encoding="utf-8",newline="\n").write(s)
sw=open("sw.js",encoding="utf-8").read()
extra=['"vendor/%s"'%n for n in LIBS]+['"vendor/fonts.css"']+['"vendor/fonts/%s"'%x for x in sorted(os.listdir("vendor/fonts"))]
if "vendor/d3.min.js" not in sw:sw=sw.replace('"manifest.json",','"manifest.json",'+",".join(extra)+",",1)
sw=re.sub(r'OK=\[self\.location\.origin,[^\]]*\]','OK=[self.location.origin]',sw);sw=sw.replace('const V="roleta-v2"','const V="roleta-v3"')
open("sw.js","w",encoding="utf-8").write(sw)
subprocess.run([sys.executable,"proteger.py"],check=True)
print("\nPronto: a app já não contacta nenhum domínio externo.")
