# Deterministic full-page screenshots: eager + decoded images, fonts ready, motion off, explorer at default state.
import asyncio,sys
from playwright.async_api import async_playwright
OUT=sys.argv[1]
P=sys.argv[2].split(',') if len(sys.argv)>2 else ['ar/','en/','ar/work','ar/work/rafiq','ar/work/ittisaq','ar/work/wejdan-studio','en/work/masar','ar/about','ar/services','ar/contact','ar/cv']
SETTLE="""async()=>{
 document.querySelectorAll('img').forEach(i=>{i.loading='eager';i.decoding='sync'});
 await Promise.all([...document.images].map(i=>(i.complete?Promise.resolve():new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,5000)})).then(()=>i.decode().catch(()=>{}))));
 await document.fonts.ready;
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
}"""
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for w,h in [(1440,900),(390,844)]:
      for u in P:
        pg=await b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce')
        await pg.goto('http://localhost:4321/'+u,wait_until='networkidle')
        await pg.mouse.move(0,0)
        await pg.evaluate(SETTLE); await pg.wait_for_timeout(500); await pg.evaluate(SETTLE)
        await pg.screenshot(path=f"{OUT}/{u.strip('/').replace('/','-') or 'root'}-{w}.png",full_page=True,animations='disabled',caret='hide')
        await pg.close()
    await b.close()
asyncio.run(m())
