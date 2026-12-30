"""Слага номер на версията към CSS и JS във всички страници, за да не смесва браузърът стари и нови файлове.
Пуска се след всяка промяна в .js или .css: python3 version.py"""
import glob, hashlib, re
for page in glob.glob("*.html"):
    html = open(page, encoding="utf-8").read()
    def stamp(match):
        name = match[2]
        if name == "content.js":  # сменя се от панела
            return match[0]
        return f'{match[1]}="{name}?v={hashlib.sha1(open(name, "rb").read()).hexdigest()[:8]}"'
    new = re.sub(r'(src|href)="([\w-]+\.(?:js|css))(?:\?v=\w+)?"', stamp, html)
    if new != html:
        open(page, "w", encoding="utf-8").write(new)
