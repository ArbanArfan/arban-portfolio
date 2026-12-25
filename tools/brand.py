"""Rebuilds the icons and the share image. Needs the dev server from tools/vite.config.ts."""
import asyncio,base64,re
from playwright.async_api import async_playwright
from PIL import Image
P='public/';d=lambda f,m:f'data:{m};base64,'+base64.b64encode(open(f,'rb').read()).decode()
path=re.search(r'fill="#fff" d="([^"]+)" transform="([^"]+)"',open('app/components/Mark.tsx').read());K,T=path[1],path[2]
svg=lambda r:f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="{r}" fill="#ff6426"/><path fill="#fff" d="{K}" transform="{T}"/></svg>'
open(P+'favicon.svg','w').write(svg(24))
og=f'''<!doctype html><style>@font-face{{font-family:O;src:url({d('app/fonts/outfit-latin-wght-normal.woff2','font/woff2')});font-weight:100 900}}*{{margin:0;box-sizing:border-box}}body{{width:1200px;height:630px;font-family:O;color:#12183a;background:#fff;position:relative;overflow:hidden}}
.d{{position:absolute;right:-70px;top:70px;width:680px;height:680px;border-radius:50%;background:linear-gradient(#ff8a55,#ff6426 55%)}}.r{{position:absolute;right:-130px;top:10px;width:800px;height:800px;border-radius:50%;border:2px solid #ff642644}}
.p{{position:absolute;right:62px;bottom:0;height:596px}}.k,.c,.b{{position:absolute;filter:drop-shadow(0 18px 18px #12183a44)}}.k{{height:170px;right:470px;bottom:34px}}.c{{height:112px;right:560px;top:64px}}.b{{height:130px;right:24px;top:52px}}
h1{{position:absolute;left:72px;top:176px;font-size:104px;line-height:1;letter-spacing:-.04em;font-weight:600}}p{{position:absolute;left:76px;top:416px;font-size:44px;font-weight:600;color:#cb3c07;letter-spacing:-.02em}}small{{position:absolute;left:76px;top:478px;font-size:30px;color:#565d7e}}</style>
<div class="r"></div><div class="d"></div><img class="p" src="{d('app/images/arban-arfan-cutout.webp','image/webp')}"><img class="c" src="{d('app/images/3d-code.webp','image/webp')}"><img class="k" src="{d('app/images/3d-knight.webp','image/webp')}"><img class="b" src="{d('app/images/3d-backend.webp','image/webp')}"><h1>Arban<br>Arfan</h1><p>Software Engineer</p><small>Lahore, Pakistan</small>'''
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=await b.new_page(viewport={'width':1200,'height':630});await pg.set_content(og);await pg.wait_for_timeout(600);await pg.screenshot(path=P+'og-image.png')
    pg=await b.new_page(viewport={'width':512,'height':512});await pg.set_content('<style>*{margin:0}svg{display:block;width:512px;height:512px}</style>'+svg(0));await pg.screenshot(path=P+'icon-512.png');await b.close()
asyncio.run(main())
i=Image.open(P+'icon-512.png').convert('RGB');i.resize((192,192),1).save(P+'icon-192.png');i.resize((180,180),1).save(P+'apple-touch-icon.png');i.save(P+'favicon.ico',sizes=[(16,16),(32,32),(48,48)])
o=Image.open(P+'og-image.png').convert('RGB');o.quantize(256,method=2).save(P+'og-image.png') if False else o.save(P+'og-image.png')
