#!/usr/bin/env python3
"""Recalcula a Content-Security-Policy de cada página (hash SHA-256 exato do script inline) e garante seguro.js no <head>.
Se existir vendor/fonts.css (depois de correres autonomizar.py), a política deixa de aceitar QUALQUER domínio externo.
CORRE ESTE FICHEIRO SEMPRE QUE EDITARES O SCRIPT DE UMA PÁGINA:  python3 proteger.py"""
import base64,glob,hashlib,os,re
LOCAL=os.path.exists("vendor/fonts.css")
def csp(h):
    sh=" ".join("'sha256-%s'"%x for x in h)
    if LOCAL:
        return ("default-src 'self'; script-src 'self' "+sh+"; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; "
                "connect-src 'self'; manifest-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'")
    return ("default-src 'self'; script-src 'self' "+sh+" https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
            "font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://cdn.jsdelivr.net; manifest-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'")
for f in sorted(glob.glob("*.html")):
    s=open(f,encoding="utf-8").read()
    s=re.sub(r'\n?<meta http-equiv="Content-Security-Policy"[^>]*>','',s)
    s=re.sub(r'\n?<script src="seguro\.js"></script>','',s)
    hs=[base64.b64encode(hashlib.sha256(m.encode("utf-8")).digest()).decode() for m in re.findall(r'<script>(.*?)</script>',s,re.S)]
    if '<meta name="referrer"' not in s:s=s.replace('<meta charset="utf-8">','<meta charset="utf-8">\n<meta name="referrer" content="no-referrer">',1)
    s=s.replace('<meta name="referrer" content="no-referrer">','<meta name="referrer" content="no-referrer">\n<script src="seguro.js"></script>',1)
    s=s.replace('<meta charset="utf-8">','<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="%s">'%csp(hs),1)
    open(f,"w",encoding="utf-8",newline="\n").write(s);print(f,len(hs),"script(s) protegido(s)")
print("Modo:", "tudo local, sem domínios externos" if LOCAL else "com Google Fonts e jsDelivr")
