import asyncio, json
from playwright.async_api import async_playwright
AXE=open('/tmp/axe/node_modules/axe-core/axe.min.js').read()
PAGES=['ar/','en/','ar/work','en/work','ar/work/rafiq','ar/work/ittisaq','ar/work/wejdan-studio','ar/work/masar','ar/about','en/services','ar/contact','ar/cv','ar/work/petcare','en/work/petcare','ar/work/wraf','en/work/wraf','ar/work/vui','en/work/vui','ar/work/mishkat','en/work/mishkat','ar/work/arcadea','en/work/arcadea','ar/work/nusuk-accessibility','en/work/nusuk-accessibility','ar/work/flynas-redesign','en/work/flynas-redesign','ar/work/mental-health-platforms','en/work/mental-health-platforms','ar/work/fairmont-training','en/work/fairmont-training','ar/work/smart-farm-srs','en/work/smart-farm-srs']
async def main():
    out={}
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for theme in ['dark','light']:
            for u in PAGES:
                pg=await b.new_page(viewport={'width':1440,'height':900})
                await pg.goto('http://localhost:4321/'+u, wait_until='networkidle')
                if theme=='light': await pg.evaluate("()=>{document.documentElement.dataset.theme='light'}")
                await pg.wait_for_timeout(1500)
                await pg.add_script_tag(content=AXE)
                r=await pg.evaluate("async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});return r.violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,ex:v.nodes.slice(0,3).map(x=>x.target.join(' ')+' :: '+(x.failureSummary||'').split('\\n').slice(1,2).join(''))}))}")
                out[f'{theme} {u}']=r
                await pg.close()
        await b.close()
    json.dump(out,open('/tmp/axe/result.json','w'),ensure_ascii=False,indent=1)
    for k,v in out.items(): print(k, [(x['id'],x['impact'],x['n']) for x in v])
asyncio.run(main())
