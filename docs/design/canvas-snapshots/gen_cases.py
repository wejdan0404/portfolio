import json
D='/home/claude/design-wejdan/project/'
STAR='M12 0C12.55 7.1 16.9 11.45 24 12C16.9 12.55 12.55 16.9 12 24C11.45 16.9 7.1 12.55 0 12C7.1 11.45 11.45 7.1 12 0Z'
W='/_blob/d427025c7a06997581bbed0f5551e3f6'
HEAD='''<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>%s</title><script src="./support.js"></script></head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600&amp;family=IBM+Plex+Sans:wght@400;500;600&amp;family=Noto+Naskh+Arabic:wght@700&amp;display=swap" rel="stylesheet">
<style>
body{margin:0;background:#0E121C}
a{color:#BEDAF7}a:hover{color:#FFFFFF}
.wj-grain{position:absolute;inset:0;pointer-events:none;opacity:.07;mix-blend-mode:screen;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%%' height='100%%' filter='url(%%23n)'/></svg>")}
.wj-in{animation:wj-in .52s cubic-bezier(.2,.7,.2,1) both}
@keyframes wj-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion: reduce){.wj-in{animation:none}}
</style>
</helmet>
<div dir="rtl" style="font-family: 'IBM Plex Sans Arabic', 'IBM Plex Sans', sans-serif; color: #FFFFFF; background: #0E121C; width: 100%%">
<header style="max-width: 1360px; margin-inline: auto; padding-inline: clamp(24px, 5vw, 80px); box-sizing: border-box; height: 72px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(190,218,247,.14)">
<img src="'''+W+'''" alt="وجدان" style="width: 40px; height: auto">
<a href="HomeDark.dc.html" style="font-size: 16px; text-decoration: none; min-height: 44px; display: inline-flex; align-items: center">كل الأعمال ←</a>
</header>
'''
def hero(idx,title,lede,chips,status,facts):
    ch=''.join(f'<span style="padding: 6px 12px; border-radius: 999px; background: rgba(190,218,247,.1); color: #D1D2D5">{c}</span>' for c in chips)
    fa=''.join(f'<span><span style="font-weight: 600; color: #FFFFFF">{k}: </span>{v}</span>' for k,v in facts)
    return f'''<section style="max-width: 1360px; margin-inline: auto; padding-inline: clamp(24px, 5vw, 80px); box-sizing: border-box; padding-block: 48px 64px">
<div aria-hidden="true" style="display: inline-block; padding: 10px 18px; border-radius: 16px 16px 0 0; background: #181C26; border: 1px solid rgba(190,218,247,.18); border-bottom: 0; font-size: 14px; color: #BEDAF7">{idx} · {title}</div>
<div style="position: relative; overflow: hidden; border-radius: 0 28px 28px 28px; background: linear-gradient(160deg, #0F1220 0%, #1E243F 50%, rgba(97,114,181,.85) 100%); border: 1px solid rgba(190,218,247,.18); padding: 56px; display: flex; flex-direction: column; gap: 20px">
<div class="wj-grain"></div>
<svg aria-hidden="true" viewBox="0 0 24 24" style="position: absolute; top: 48px; inset-inline-end: 56px; width: 56px; height: 56px"><defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#BEDAF7"/></linearGradient></defs><path d="{STAR}" fill="url(#hg)"/></svg>
<h1 style="position: relative; margin: 0; font-size: 64px; line-height: 1.3; font-weight: 600">{title}</h1>
<p style="position: relative; margin: 0; font-size: 21px; line-height: 1.85; color: #D1D2D5; max-width: 34em">{lede}</p>
<div style="position: relative; display: flex; flex-wrap: wrap; gap: 8px; font-size: 14px; font-weight: 500">{ch}<span style="padding: 6px 12px; border-radius: 999px; border: 1px solid #BEDAF7; color: #BEDAF7">{status}</span></div>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 32px; padding-block: 24px; border-bottom: 1px solid rgba(190,218,247,.14); font-size: 15px; color: #A2A4A9">{fa}</div>
</section>
'''
def section(title, inner, bg='#0E121C', id_=''):
    return f'''<section {('id="'+id_+'"') if id_ else ''} style="position: relative; background: {bg}"><div style="max-width: 1360px; margin-inline: auto; padding-inline: clamp(24px, 5vw, 80px); box-sizing: border-box; padding-block: 96px; display: flex; flex-direction: column; gap: 32px"><h2 style="margin: 0; font-size: 40px; line-height: 1.45; font-weight: 600">{title}</h2>{inner}</div></section>
'''
def lst(items):
    return '<ol style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 16px; max-width: 52em">'+''.join(f'<li style="display: flex; gap: 16px"><span style="font-family: \'IBM Plex Sans\', sans-serif; font-weight: 600; color: #BEDAF7">0{i+1}</span><span style="font-size: 18px; line-height: 1.85; color: #D1D2D5">{t}</span></li>' for i,t in enumerate(items))+'</ol>'
def statusgrid(rows):
    cell=lambda c: f'<div style="padding: 24px; border-radius: 24px; background: #181C26; border: 1px solid rgba(190,218,247,.12); display: flex; flex-direction: column; gap: 12px"><span style="font-size: 14px; font-weight: 600; color: {c[1]}">{c[0]}</span><ul style="margin: 0; padding-inline-start: 18px; display: flex; flex-direction: column; gap: 8px; font-size: 16px; line-height: 1.75; color: #D1D2D5">'+''.join(f'<li>{x}</li>' for x in c[2])+'</ul></div>'
    return '<div style="display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 24px">'+''.join(cell(r) for r in rows)+'</div>'
OWN='<p style="margin: 0; padding: 24px; border-radius: 16px; border: 1px dashed rgba(190,218,247,.4); font-size: 18px; line-height: 1.85; color: #BEDAF7; max-width: 52em">[بكلمات وجدان: ماذا صمّمت وبنت بنفسها، ومتى، وكم استغرق — تُكتب منها لا منّا]</p>'
FOOT='''<section style="position: relative; overflow: hidden; background: linear-gradient(160deg, #0F1220 0%, #1E243F 50%, rgba(97,114,181,.85) 100%)"><div class="wj-grain"></div><div style="position: relative; max-width: 1360px; margin-inline: auto; padding-inline: clamp(24px, 5vw, 80px); box-sizing: border-box; padding-block: 96px; display: flex; justify-content: space-between; align-items: center"><span style="font-size: 15px; color: #D1D2D5">المشروع التالي</span><a href="#" style="font-size: 32px; font-weight: 600; color: #FFFFFF; text-decoration: none">%s ←</a></div></section>
</div>
</x-dc>
'''
def script(state, body, h):
    return f'''<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1440,"height":{h}}}}}'>
class Component extends DCLogic {{
  constructor(p){{ super(p); this.state = {json.dumps(state, ensure_ascii=False)}; }}
  renderVals() {{
{body}
  }}
}}
</script>
</body>
</html>
'''
BTN="'min-height: 44px; padding-inline: 18px; border-radius: 999px; font-family: inherit; font-size: 16px; cursor: pointer; border: 1px solid ' + (on ? '#BEDAF7' : 'rgba(190,218,247,.3)') + '; background: ' + (on ? '#BEDAF7' : 'transparent') + '; color: ' + (on ? '#0E121C' : '#FFFFFF')"

# ---------- STUDIO ----------
demo=f'''<div style="display: grid; grid-template-columns: repeat(12, minmax(0,1fr)); gap: 24px; align-items: start">
<div style="grid-column: span 5; display: flex; flex-direction: column; gap: 20px">
<p style="margin: 0; font-size: 18px; line-height: 1.85; color: #D1D2D5">في الاستوديو التنسيق ثابت ولا يتغيّر إلا الكلام. اكتب عنوانًا وشاهد القالب يصغّر الخط ليبقى النص في مساحته، وينبّهك إذا صغر كثيرًا.</p>
<label style="display: flex; flex-direction: column; gap: 8px; font-size: 15px; color: #BEDAF7">عنوان المنشور
<input type="text" value="{{{{headline}}}}" onInput="{{{{onType}}}}" maxlength="140" style="min-height: 52px; padding-inline: 16px; border-radius: 16px; border: 1px solid rgba(190,218,247,.3); background: #12161F; color: #FFFFFF; font-family: inherit; font-size: 18px"></label>
<div style="display: flex; gap: 8px; flex-wrap: wrap"><sc-for list="{{{{themes}}}}" as="t" hint-placeholder-count="2"><button type="button" onClick="{{{{t.pick}}}}" style="{{{{t.style}}}}">{{{{t.label}}}}</button></sc-for><sc-for list="{{{{presets}}}}" as="p" hint-placeholder-count="3"><button type="button" onClick="{{{{p.pick}}}}" style="{{{{p.style}}}}">{{{{p.label}}}}</button></sc-for></div>
<sc-if value="{{{{warn}}}}" hint-placeholder-val="{{{{false}}}}"><p role="status" style="margin: 0; padding: 12px 16px; border-radius: 12px; background: rgba(255,205,83,.1); border: 1px solid rgba(255,205,83,.4); color: #FFCD53; font-size: 15px">النص طويل: صغّر القالب الخط إلى {{{{pct}}}}٪ — جرّب جملة أقصر.</p></sc-if>
<p style="margin: 0; font-size: 14px; color: #A2A4A9">عرض توضيحي مبسّط داخل الدراسة، يحاكي سلوك القالب. الأداة الحقيقية منشورة على GitHub Pages.</p>
</div>
<div style="grid-column: 7 / span 6; border-radius: 20px; overflow: hidden; border: 1px solid rgba(190,218,247,.2); box-shadow: 0 40px 80px -40px rgba(97,114,181,.6); background: #12161F">
<div dir="ltr" style="height: 40px; display: flex; align-items: center; gap: 8px; padding-inline: 14px; background: #181C26; border-bottom: 1px solid rgba(190,218,247,.12)"><span style="width: 10px; height: 10px; border-radius: 999px; background: #40444D"></span><span style="width: 10px; height: 10px; border-radius: 999px; background: #40444D"></span><span style="width: 10px; height: 10px; border-radius: 999px; background: #40444D"></span><span style="flex: 1; margin-inline: 12px; height: 24px; border-radius: 8px; background: #0E121C; font-family: 'IBM Plex Sans', sans-serif; font-size: 12px; color: #A2A4A9; display: flex; align-items: center; padding-inline: 10px">wejdan0404.github.io/wejdan-studio</span></div>
<div style="padding: 32px; display: flex; justify-content: center"><div style="{{{{card}}}}">
<div style="display: flex; justify-content: space-between; align-items: center"><span style="font-size: 12px; color: {{{{sub}}}}">بحث تجربة المستخدم</span><img src="{{{{wSrc}}}}" alt="" style="width: 28px; height: auto"></div>
<div style="flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 16px; text-align: center">
<div aria-hidden="true" style="width: 120px; height: 120px; border-radius: 999px; background: {{{{halo}}}}; display: flex; align-items: center; justify-content: center"><svg viewBox="0 0 24 24" style="width: 48%; height: 48%"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{{{{starA}}}}"/><stop offset="1" stop-color="#BEDAF7"/></linearGradient></defs><path d="{STAR}" fill="url(#cg)"/></svg></div>
<p style="{{{{hStyle}}}}">{{{{headline}}}}</p>
</div>
<div style="font-size: 11px; color: {{{{sub}}}}; display: flex; justify-content: space-between"><span>Wejdan Almalki</span><span dir="ltr">@wejdan404ui</span></div>
</div></div>
</div>
</div>'''
body_studio='''    const PRE = ['البحث يجد الإنسان، والقرار يتبع الدليل.', 'خمسة مستخدمين يكشفون أغلب مشاكل الواجهة؟ ليس دائمًا.', 'عندما يكون النص أطول بكثير مما صُمّم له القالب، يصغر الخط حتى يبقى داخل المساحة ثم ينبّهك القالب لأن القراءة صارت أصعب على الجوال.'];
    const h = this.state.h; const dark = this.state.dark;
    const len = h.length; const pct = Math.max(55, Math.min(100, Math.round(100 * Math.min(1, 46 / Math.max(len, 1)) ** 0.5 * 1.0)));
    const size = Math.round(30 * pct / 100);
    const btn = on => ''' + BTN + ''';
    return {
      headline: h, pct: pct, warn: pct < 75,
      onType: (e) => this.setState({ h: (e && e.target ? e.target.value : h) }),
      themes: [{l:'داكن',v:true},{l:'فاتح',v:false}].map(t => { const on = t.v === dark; return { label: t.l, style: btn(on), pick: () => this.setState({ dark: t.v }) }; }),
      presets: PRE.map((p, i) => { const on = p === h; return { label: ['قصير','متوسط','طويل'][i], style: btn(on), pick: () => this.setState({ h: p }) }; }),
      card: 'width: 360px; height: 450px; box-sizing: border-box; padding: 28px; border-radius: 32px; display: flex; flex-direction: column; gap: 12px; position: relative; ' + (dark ? 'background: linear-gradient(160deg, #0F1220 0%, #1E243F 50%, rgba(97,114,181,.85) 100%); color: #FFFFFF' : 'background: #FFFFFF; color: #0E121C; outline: 16px solid rgba(190,218,247,.15)'),
      halo: dark ? 'radial-gradient(circle, rgba(97,114,181,.75) 0%, rgba(43,51,88,.55) 42%, rgba(0,0,0,0) 70%)' : 'radial-gradient(circle, rgba(190,218,247,.95) 0%, rgba(221,235,252,.6) 42%, rgba(0,0,0,0) 70%)',
      starA: '#FFFFFF', sub: dark ? '#D1D2D5' : '#50545C',
      wSrc: dark ? '/_blob/d427025c7a06997581bbed0f5551e3f6' : '/_blob/01e415d490d78df3c6d77739af2c1d2b',
      hStyle: 'margin: 0; font-family: "Noto Naskh Arabic", serif; font-weight: 700; line-height: 1.55; font-size: ' + size + 'px; max-height: 190px; overflow: hidden'
    };'''
studio=HEAD%'دراسة حالة — Wejdan Studio'+hero('01','Wejdan Studio','استوديو محتوى: 220 تصميمًا لمنشورات LinkedIn وX بهوية وجدان، بالعربي والإنجليزي، فاتح وداكن. تفتح التصميم، تضغط على النص نفسه وتعدّله، ثم تحمّله.',['أداة ويب','[السنة]','[فردي]'],'منفّذ · موقع منشور',[('المحتوى','220 تصميمًا · 11 فئة × 20'),('التصدير','PNG وPDF متعدد الصفحات'),('التقنية','HTML · CSS · JavaScript بلا إطار'),('الاستضافة','GitHub Pages، بلا خادم ولا تسجيل')]) \
 + section('جرّبها: النص يتغيّر، التنسيق ثابت', demo, '#0E121C') \
 + section('القرارات', lst(['<strong style="color:#FFFFFF">التنسيق ثابت، الكلام فقط يتغيّر:</strong> تبقى كل المنشورات ضمن الهوية مهما تغيّر المحتوى.','<strong style="color:#FFFFFF">يلائم النص مساحته تلقائيًا:</strong> ينبّه بلطف عندما يصغر الخط كثيرًا أو يُخفى سطر ثانوي.','<strong style="color:#FFFFFF">ملفات ثابتة فقط:</strong> لا خادم ولا حسابات ولا بناء؛ مكتبتان مرخّصتان MIT للتصدير.','<strong style="color:#FFFFFF">خط ثمانية لا يُضمَّن:</strong> يُستخدم إن كان مثبّتًا على الجهاز فقط، احترامًا لرخصته.']), '#12161F') \
 + section('ما المنفّذ وما المخطط', statusgrid([('منفّذ','#78E8AF',['220 تصميمًا في 11 فئة','تحرير النص على التصميم','تصدير PNG وPDF','دليل الهوية في /guide']),('تجريبي','#FFCD53',['[تُؤكّد من وجدان]']),('مخطط','#BEDAF7',['[تُؤكّد من وجدان]'])])) \
 + section('مساهمتي', OWN, '#12161F') + FOOT.replace('%s','رفيق') + script({'h':'البحث يجد الإنسان، والقرار يتبع الدليل.','dark':True}, body_studio, 3200)
open(D+'StudioCase.dc.html','w').write(studio)

# ---------- ITTISAQ ----------
demo_i='''<div style="display: grid; grid-template-columns: repeat(12, minmax(0,1fr)); gap: 24px; align-items: start">
<div style="grid-column: span 5; display: flex; flex-direction: column; gap: 24px">
<p style="margin: 0; font-size: 18px; line-height: 1.85; color: #D1D2D5">اتّساق لا يفرض اليوم. القواعد تقترح، ومع كل اقتراح سببه «ليش اليوم؟»، وأنت تقرّر. جاوب على سؤالين:</p>
<div style="display: flex; flex-direction: column; gap: 10px"><span style="font-size: 15px; color: #BEDAF7">كيف طاقتك اليوم؟</span><div style="display: flex; gap: 8px; flex-wrap: wrap"><sc-for list="{{energy}}" as="o" hint-placeholder-count="3"><button type="button" onClick="{{o.pick}}" style="{{o.style}}">{{o.label}}</button></sc-for></div></div>
<div style="display: flex; flex-direction: column; gap: 10px"><span style="font-size: 15px; color: #BEDAF7">كم وقتك؟</span><div style="display: flex; gap: 8px; flex-wrap: wrap"><sc-for list="{{time}}" as="o" hint-placeholder-count="2"><button type="button" onClick="{{o.pick}}" style="{{o.style}}">{{o.label}}</button></sc-for></div></div>
<p style="margin: 0; font-size: 14px; color: #A2A4A9">عرض توضيحي بقواعد مبسّطة وبنود عامة، وليس محرك التطبيق ولا بيانات صاحبته. صيغ الأسباب المقتبسة من الكود: «يوم رايق — نسخة صغيرة تكفي اليوم» و«رجعتي — وهذا أهم جزء».</p>
</div>
<div style="grid-column: 7 / span 6; border-radius: 28px; background: #181C26; border: 1px solid rgba(190,218,247,.16); padding: 28px; display: flex; flex-direction: column; gap: 12px; min-height: 460px; box-shadow: 0 40px 80px -40px rgba(97,114,181,.5)">
<div style="display: flex; justify-content: space-between; align-items: baseline"><span style="font-size: 22px; font-weight: 600">اليوم</span><span style="font-size: 14px; color: #A2A4A9">{{count}} اقتراحات · تقرّر أنت</span></div>
<sc-for list="{{items}}" as="it" hint-placeholder-count="4">
<div class="wj-in" style="{{it.style}}">
<div style="display: flex; justify-content: space-between; align-items: center; gap: 12px"><span style="font-size: 18px; font-weight: 600">{{it.t}}</span><span style="font-size: 13px; padding: 4px 10px; border-radius: 999px; background: rgba(190,218,247,.1); color: #BEDAF7">{{it.size}}</span></div>
<span style="font-size: 15px; color: #D1D2D5"><span style="color: #BEDAF7; font-weight: 600">ليش اليوم؟ </span>{{it.why}}</span>
<div style="display: flex; gap: 8px"><button type="button" onClick="{{it.ok}}" style="{{it.okStyle}}">{{it.okLabel}}</button><button type="button" onClick="{{it.later}}" style="min-height: 36px; padding-inline: 14px; border-radius: 999px; border: 1px solid rgba(190,218,247,.25); background: transparent; color: #D1D2D5; font-family: inherit; font-size: 14px">بعدين</button></div>
</div>
</sc-for>
</div>
</div>'''
body_i='''    const e = this.state.e, t = this.state.t, done = this.state.done, later = this.state.later;
    const btn = on => ''' + BTN + ''';
    const ALL = [
      { id: 'walk', t: 'مشي قصير', full: '20 دقيقة', small: '5 دقائق', why: { calm: 'يوم رايق — نسخة صغيرة تكفي اليوم', normal: 'عادة صيانة، تحافظ على الإيقاع', full: 'طاقتك عالية — نسخة كاملة' } },
      { id: 'read', t: 'قراءة', full: '10 صفحات', small: 'صفحتان', why: { calm: 'يوم رايق — نسخة صغيرة تكفي اليوم', normal: 'رجعتي — وهذا أهم جزء', full: 'وقت ممتد — نكمل الفصل' } },
      { id: 'desk', t: 'ترتيب المكتب', full: '15 دقيقة', small: 'سطح واحد', why: { calm: 'خطوة صغيرة تكفي', normal: 'صيانة أسبوعية مستحقة', full: 'صيانة أسبوعية مستحقة' } },
      { id: 'learn', t: 'درس تعلّم', full: '30 دقيقة', small: '10 دقائق', why: { calm: 'مؤجّل — اليوم للراحة', normal: 'هدف نمو هذا الشهر', full: 'هدف نمو هذا الشهر' } }
    ];
    const cap = t === 'short' ? (e === 'calm' ? 2 : 3) : (e === 'calm' ? 3 : 4);
    const list = ALL.filter(x => later.indexOf(x.id) < 0).slice(0, cap);
    return {
      energy: [['calm','رايقة/رايق'],['normal','عادي'],['full','مليانة طاقة']].map(o => { const on = o[0] === e; return { label: o[1], style: btn(on), pick: () => this.setState({ e: o[0], later: [] }) }; }),
      time: [['short','قليل'],['long','متوسط']].map(o => { const on = o[0] === t; return { label: o[1], style: btn(on), pick: () => this.setState({ t: o[0], later: [] }) }; }),
      count: list.length,
      items: list.map(x => { const d = done.indexOf(x.id) >= 0; return {
        t: x.t, size: (e === 'full' && t === 'long') ? x.full : x.small, why: x.why[e],
        style: 'padding: 18px; border-radius: 20px; display: flex; flex-direction: column; gap: 10px; border: 1px solid ' + (d ? '#78E8AF' : 'rgba(190,218,247,.14)') + '; background: ' + (d ? 'rgba(120,232,175,.08)' : '#12161F'),
        okLabel: d ? 'تمّ ✓' : 'أقبل', okStyle: 'min-height: 36px; padding-inline: 14px; border-radius: 999px; border: 0; font-family: inherit; font-size: 14px; cursor: pointer; background: ' + (d ? '#78E8AF' : '#BEDAF7') + '; color: #0E121C',
        ok: () => this.setState({ done: d ? done.filter(z => z !== x.id) : done.concat([x.id]) }),
        later: () => this.setState({ later: later.concat([x.id]) }) }; })
    };'''
itt=HEAD%'دراسة حالة — اتّساق'+hero('03','اتّساق','تطبيق ويب شخصي يرتّب اليوم والعادات والمشاريع بلا ضغط ولا لوم: الخطة تقترح وصاحبته تقرّر، والبيانات تبقى على الجهاز.',['تطبيق ويب PWA','[السنة]','[فردي]'],'منفّذ · استخدام شخصي · لا عرض حي حاليًا',[('التقنية','React 18 · TypeScript · Vite · PWA'),('البيانات','على الجهاز فقط (IndexedDB)، بلا خادم'),('المحرك','قواعد منفصلة عن الواجهة ومغطّاة باختبارات'),('الاسم','«اتّساق» اسم المستودع؛ التطبيق ما زال باسم «وجدان»')]) \
 + section('جرّبها: يوم يُرتَّب أمامك مع سببه', demo_i) \
 + section('القرارات', lst(['<strong style="color:#FFFFFF">اقتراح لا فرض:</strong> المحرك لا يملأ اليوم ولا يؤجّل شيئًا بنفسه؛ كل بند قبول أو «بعدين».','<strong style="color:#FFFFFF">لكل اقتراح سبب:</strong> «ليش اليوم؟» تشرح القاعدة التي أظهرت البند.','<strong style="color:#FFFFFF">لا فشل أحمر:</strong> العادة «ترتاح» بدل أن تفشل، والسلسلة مرنة واختيارية.','<strong style="color:#FFFFFF">الخصوصية أولًا:</strong> لا شبكة ولا حسابات؛ قفل اختياري بملف شخصي على الجهاز.']), '#12161F') \
 + section('ما المنفّذ وما المخطط', statusgrid([('منفّذ','#78E8AF',['محرك ترتيب اليوم مع «ليش اليوم؟»','خمسة تبويبات: اليوم · عاداتي · مساري · متعتي · أنا','قفل اختياري وملفات على الجهاز','مواقيت الصلاة كمراسي اختيارية']),('يحتاج إصلاحًا','#FFCD53',['النسخة المنشورة فارغة بسبب مسار البناء','الاسم داخل التطبيق لم يتغيّر بعد']),('مخطط','#BEDAF7',['نسخة للجميع','أربعة تبويبات بتصميم جديد','مساعد ذكي (في التصميم فقط)'])])) \
 + section('مساهمتي', OWN, '#12161F') + FOOT.replace('%s','مِسار') + script({'e':'calm','t':'short','done':[],'later':[]}, body_i, 3300)
open(D+'IttisaqCase.dc.html','w').write(itt)

# ---------- MASAR ----------
demo_m='''<div style="display: grid; grid-template-columns: repeat(12, minmax(0,1fr)); gap: 24px; align-items: center">
<div style="grid-column: span 4; display: flex; flex-direction: column; align-items: center; gap: 16px">
<div style="position: relative; width: 220px; height: 220px">
<svg viewBox="0 0 120 120" style="width: 100%; height: 100%; transform: rotate(-90deg)"><circle cx="60" cy="60" r="52" fill="none" stroke="rgba(190,218,247,.12)" stroke-width="8"/><circle cx="60" cy="60" r="52" fill="none" stroke="#BEDAF7" stroke-width="8" stroke-linecap="round" stroke-dasharray="326.7" stroke-dashoffset="{{off}}" style="transition: stroke-dashoffset .52s cubic-bezier(.2,.7,.2,1)"/></svg>
<div style="position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center"><span style="font-family: 'IBM Plex Sans', sans-serif; font-size: 44px; font-weight: 600">{{answered}}/3</span><span style="font-size: 14px; color: #A2A4A9">صحيح: {{right}}</span></div>
</div>
<p style="margin: 0; font-size: 14px; color: #A2A4A9; text-align: center; max-width: 22em">أسئلة منقولة كما هي من المشروع. المشروع نفسه يصفها: «تقييم تعليمي من إعداد جديد — ليس سؤال اختبار رسمي».</p>
</div>
<div style="grid-column: 6 / span 7; border-radius: 28px; background: #181C26; border: 1px solid rgba(190,218,247,.16); padding: 32px; display: flex; flex-direction: column; gap: 20px; min-height: 380px; box-shadow: 0 40px 80px -40px rgba(97,114,181,.5)">
<sc-if value="{{inQuiz}}" hint-placeholder-val="{{true}}">
<span style="font-size: 14px; color: #BEDAF7">السؤال {{n}} من 3</span>
<p style="margin: 0; font-size: 24px; line-height: 1.6; font-weight: 600">{{q}}</p>
<div style="display: flex; flex-direction: column; gap: 10px"><sc-for list="{{opts}}" as="o" hint-placeholder-count="3"><button type="button" onClick="{{o.pick}}" style="{{o.style}}">{{o.label}}</button></sc-for></div>
<sc-if value="{{showWhy}}" hint-placeholder-val="{{false}}"><p class="wj-in" style="margin: 0; padding-inline-start: 14px; border-inline-start: 2px solid #BEDAF7; font-size: 16px; line-height: 1.75; color: #D1D2D5">{{why}}</p><button type="button" onClick="{{next}}" style="align-self: flex-start; min-height: 44px; padding-inline: 22px; border-radius: 999px; border: 0; background: linear-gradient(180deg, #FFFFFF, #BEDAF7); color: #0E121C; font-family: inherit; font-size: 16px; font-weight: 600; cursor: pointer">{{nextLabel}}</button></sc-if>
</sc-if>
<sc-if value="{{finished}}" hint-placeholder-val="{{false}}">
<p class="wj-in" style="margin: 0; font-size: 28px; font-weight: 600">انتهى الاختبار القصير</p>
<p style="margin: 0; font-size: 17px; line-height: 1.85; color: #D1D2D5">في مِسار يُحفظ التقدّم على الجهاز، وتعود الأسئلة التي أخطأت فيها في المراجعة.</p>
<button type="button" onClick="{{reset}}" style="align-self: flex-start; min-height: 44px; padding-inline: 22px; border-radius: 999px; border: 1px solid #BEDAF7; background: transparent; color: #FFFFFF; font-family: inherit; font-size: 16px; cursor: pointer">أعد المحاولة</button>
</sc-if>
</div>
</div>'''
body_m='''    const Q = [
      { q: 'متى نضبط المرايا الأساسية؟', o: ['أثناء الالتفاف', 'والسيارة متوقفة قبل بدء السير', 'فقط عند الوقوف في إشارة'], c: 1, w: 'الضبط قبل التحرك يقلل التشتت.' },
      { q: 'أي جزء ليس مسارًا عاديًا للقيادة؟', o: ['المسار المرسوم', 'كتف الطريق', 'الطريق الرئيسي'], c: 1, w: 'الكتف لا يُستخدم للاختصار العادي.' },
      { q: 'هل ثلاثة مسارات تعني ثلاثة اتجاهات؟', o: ['نعم دائمًا', 'لا، قد تكون جميعها في اتجاه واحد', 'تعني ثلاث تقاطعات'], c: 1, w: 'المسارات والاتجاهات مفهومان مستقلان.' }
    ];
    const i = this.state.i, pick = this.state.pick, right = this.state.right;
    const answered = i + (pick >= 0 ? 1 : 0);
    const fin = i >= 3; const cur = Q[Math.min(i, 2)];
    return {
      inQuiz: !fin, finished: fin, n: Math.min(i + 1, 3), q: cur.q, why: cur.w, showWhy: pick >= 0,
      answered: Math.min(answered, 3), right: right, off: (326.7 * (1 - Math.min(answered, 3) / 3)).toFixed(1),
      nextLabel: i === 2 ? 'النتيجة' : 'التالي',
      opts: cur.o.map((label, k) => { const chosen = pick === k; const ok = k === cur.c; const reveal = pick >= 0;
        const bc = reveal && ok ? '#78E8AF' : (chosen ? '#F78383' : 'rgba(190,218,247,.2)');
        const bg = reveal && ok ? 'rgba(120,232,175,.1)' : (chosen ? 'rgba(247,131,131,.1)' : '#12161F');
        return { label: label + (reveal && ok ? '  ✓' : ''), style: 'min-height: 52px; padding: 12px 18px; border-radius: 16px; text-align: start; font-family: inherit; font-size: 17px; color: #FFFFFF; cursor: pointer; border: 1px solid ' + bc + '; background: ' + bg,
          pick: () => { if (pick >= 0) return; this.setState({ pick: k, right: right + (ok ? 1 : 0) }); } }; }),
      next: () => this.setState({ i: i + 1, pick: -1 }),
      reset: () => this.setState({ i: 0, pick: -1, right: 0 })
    };'''
mas=HEAD%'دراسة حالة — مِسار'+hero('04','مِسار','موقع عربي شخصي لمذاكرة القيادة النظرية في السعودية: مسار من 16 أسبوعًا، 48 درسًا، وأسئلة تقييم ومراجعة، والتقدّم محفوظ على الجهاز.',['موقع تعليمي PWA','[السنة]','[فردي]'],'منفّذ · المحتوى مسودة غير جاهزة للنشر',[('المحتوى','16 أسبوعًا · 48 درسًا · 48 سؤال تقييم · 36 سؤال مراجعة'),('التقنية','HTML · CSS · JavaScript بلا إطار، وبناء بـ Python'),('البيانات','IndexedDB على الجهاز، ويعمل دون اتصال'),('الصدق','المشروع يصرّح بأن المحتوى ليس معتمدًا من المرور')]) \
 + section('جرّبها: ثلاثة أسئلة من المشروع', demo_m) \
 + section('القرارات', lst(['<strong style="color:#FFFFFF">الصدق في حالة المحتوى:</strong> كل درس موسوم «غير جاهز للنشر» وكل سؤال «ليس سؤال اختبار رسمي».','<strong style="color:#FFFFFF">بلا إطار ولا تبعيات:</strong> وحدات مكتوبة يدويًا تُجمَّع بسكربت Python في ملف واحد.','<strong style="color:#FFFFFF">على الجهاز فقط:</strong> التقدم والملاحظات في IndexedDB، والخدمة لا تخزّن الملاحظات الشخصية.','<strong style="color:#FFFFFF">الكتب المحمية لا تُنشر:</strong> تُفهرس فقط مع الإشارة للمصدر.']), '#12161F') \
 + section('ما المنفّذ وما المخطط', statusgrid([('منفّذ','#78E8AF',['مسار 16 أسبوعًا و48 درسًا','اختبارات ومراجعة وبطاقات','حفظ التقدّم على الجهاز','يعمل دون اتصال']),('مسودة','#FFCD53',['محتوى الدروس كله «غير جاهز للنشر»','[ملاحظات الجودة تُراجع مع وجدان]']),('مخطط','#BEDAF7',['بنود قائمة التحسين في المشروع','قاعدة بيانات سحابية (مكتوبة وغير مطبّقة)'])])) \
 + section('مساهمتي', OWN, '#12161F') + FOOT.replace('%s','Wejdan Studio') + script({'i':0,'pick':-1,'right':0}, body_m, 3200)
open(D+'MasarCase.dc.html','w').write(mas)

c=json.load(open(D+'canvas.json'))
x=-2070-1560
for f,t,h in [('StudioCase.dc.html','DSN-02 — دراسة Wejdan Studio (محرّر حي)',3200),('IttisaqCase.dc.html','DSN-02 — دراسة اتّساق (يوم يُرتَّب مع سببه)',3300),('MasarCase.dc.html','DSN-02 — دراسة مِسار (اختبار بحلقة تقدّم)',3200)]:
    c['boards'][f]={"x":x,"y":0,"w":1440,"h":h,"title":t,"expand":"fill","is_interactive":True}; x-=1560
    if f not in c['order']: c['order'].insert(3,f)
json.dump(c,open(D+'canvas.json','w'),ensure_ascii=False)
print('ok')
