#!/usr/bin/env python3
"""Fixa as bibliotecas externas com Subresource Integrity (SRI).
Corre uma vez, com internet:  python3 gerar-sri.py
Descarrega d3, topojson e os contornos dos países, calcula o hash SHA-384 e acrescenta `integrity` ao mapa.html.
Se alguém alterar esses ficheiros na CDN, o navegador recusa-os em vez de os executar."""
import base64,hashlib,re,urllib.request
def sri(u):
    d=urllib.request.urlopen(u,timeout=30).read()
    return "sha384-"+base64.b64encode(hashlib.sha384(d).digest()).decode()
s=open("mapa.html",encoding="utf-8").read()
def scripts(m):
    u=m.group(1);return '<script src="%s" integrity="%s" crossorigin="anonymous"></script>'%(u,sri(u))
s=re.sub(r'<script src="(https://cdn\.jsdelivr\.net/[^"]+)"(?: integrity="[^"]*" crossorigin="anonymous")?></script>',scripts,s)
def fetches(m):
    u=m.group(1);return 'fetch("%s",{integrity:"%s"})'%(u,sri(u))
s=re.sub(r'fetch\("(https://cdn\.jsdelivr\.net/[^"]+)"(?:,\{integrity:"[^"]*"\})?\)',fetches,s)
open("mapa.html","w",encoding="utf-8").write(s)
print("mapa.html atualizado com hashes SRI.")
