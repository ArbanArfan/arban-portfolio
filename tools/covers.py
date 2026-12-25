import asyncio,base64,io,sys
from playwright.async_api import async_playwright
from PIL import Image
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page();pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:m.type=='error' and print(m.text))
    await pg.goto('http://127.0.0.1:5199/tools/covers.html');await pg.wait_for_function('window.ready',timeout=60000)
    ims=[]
    for n in await pg.evaluate('names'):
      u=await pg.evaluate("n=>shoot(n,900,680)",n);im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1])));bb=im.getbbox();im=im.crop((max(0,bb[0]-6),max(0,bb[1]-6),min(900,bb[2]+6),min(680,bb[3]+6)));print(n,bb);im.save(f'app/images/3d-{n}.webp',quality=86,method=6);ims.append(im)
    s=Image.new('RGB',(5*360,3*280),'#ffd9c2')
    for i,im in enumerate(ims):
      t=im.copy();t.thumbnail((330,260));s.paste('#223066' if i%2 else '#ffd9c2',((i%5)*360,(i//5)*280,(i%5)*360+360,(i//5)*280+280));s.paste(t,((i%5)*360+15,(i//5)*280+10),t)
    s.save('/home/claude/pf/cut/covers.png');await b.close()
asyncio.run(main())
