import sys,base64
from playwright.sync_api import sync_playwright
ks=[int(a) for a in sys.argv[1:]]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':720});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else 0)
    pg.goto('http://localhost:8541/index.html');n=pg.evaluate('NC');print(n)
    for k in ks:
        pg.evaluate(f'setup({k})');d=pg.evaluate(f'DUR[{k}]')
        for j,f in enumerate([.2,.4,.62,1.0]):
            pg.evaluate(f'render({d*f})' if f<1 else f'render({d})');pg.screenshot(path=f'/tmp/mx/q{k}_{j}.jpg',type='jpeg',quality=80)
    print(errs);b.close()
