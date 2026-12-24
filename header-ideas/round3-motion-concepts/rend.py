import sys,base64
from playwright.sync_api import sync_playwright
ks=[int(a) for a in sys.argv[1:]]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':720})
    pg.goto('http://localhost:8541/index.html')
    for k in ks:
        pg.evaluate(f'setup({k})');d=pg.evaluate(f'DUR[{k}]');n=int(d*30)
        for f in range(n):
            pg.evaluate(f'render({f/30})')
            pg.screenshot(path=f'/tmp/mx/fr/c{k:02d}_{f:04d}.jpg',type='jpeg',quality=88)
        open(f'/tmp/mx/fr/done{k:02d}','w').write(str(n))
    b.close()
