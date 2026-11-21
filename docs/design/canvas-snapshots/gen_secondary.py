import json, sys
sys.path.insert(0,'/home/claude/scripts')
import importlib.util
spec=importlib.util.spec_from_file_location('g','/home/claude/scripts/gen_cases.py')
# reuse helpers without re-running file writes: copy the needed strings instead
D='/home/claude/design-wejdan/project/'
STAR='M12 0C12.55 7.1 16.9 11.45 24 12C16.9 12.55 12.55 16.9 12 24C11.45 16.9 7.1 12.55 0 12C7.1 11.45 11.45 7.1 12 0Z'
W='/_blob/d427025c7a06997581bbed0f5551e3f6'
def head(title):
    return f'''<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>{title}</title><script src="./support.js"></script></head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600&amp;family=IBM+Plex+Sans:wght@400;500;600&amp;display=swap" rel="stylesheet">
<style>
body{{margin:0;background:#0E121C}}
a{{color:#BEDAF7}}a:hover{{color:#FFFFFF}}
.wj-grain{{position:absolute;inset:0;pointer-events:none;opacity:.07;mix-blend-mode:screen;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}}
</style>
</helmet>
<div dir="rtl" style="font-family: 'IBM Plex Sans Arabic', 'IBM Plex Sans', sans-serif; color: #FFFFFF; background: #0E121C; width: 100%">
<header style="max-width: 1360px; margin-inline: auto; padding-inline: clamp(24px, 5vw, 80px); box-sizing: border-box; height: 72px; display: flex; align-items: center; justify-content: space-between">
<img src="{W}" alt="وجدان" style="width: 40px; height: auto">
<nav style="display: flex; gap: 32px; font-size: 16px; font-weight: 500"><a href="HomeDark.dc.html" style="color:#D1D2D5;text-decoration:none">الأعمال</a><a href="AboutPage.dc.html" style="color:#D1D2D5;text-decoration:none">عنّي</a><a href="ServicesPage.dc.html" style="color:#D1D2D5;text-decoration:none">الخدمات</a><a href="ContactPage.dc.html" style="color:#D1D2D5;text-decoration:none">تواصل</a></nav>
<span style="width:96px"></span>
</header>
'''
def hero(kicker,title,lede,extra=''):
    return f'''<section style="max-width: 1360px; margin-inline: auto; padding-inline: clamp(24px, 5vw, 80px); box-sizing: border-box; padding-block: 32px 48px">
<div style="position: relative; overflow: hidden; border-radius: 28px; background: linear-gradient(160deg, #0F1220 0%, #1E243F 50%, rgba(97,114,181,.85) 100%); border: 1px solid rgba(190,218,247,.18); padding: 56px; display: flex; flex-direction: column; gap: 20px">
<div class="wj-grain"></div>
<svg aria-hidden="true" viewBox="0 0 24 24" style="position: absolute; top: 48px; inset-inline-end: 56px; width: 48px; height: 48px"><defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#BEDAF7"/></linearGradient></defs><path d="{STAR}" fill="url(#hg)"/></svg>
<p style="position: relative; margin: 0; font-size: 15px; font-weight: 500; color: #BEDAF7">{kicker}</p>
<h1 style="position: relative; margin: 0; font-size: 56px; line-height: 1.35; font-weight: 600; max-width: 14em">{title}</h1>
<p style="position: relative; margin: 0; font-size: 20px; line-height: 1.85; color: #D1D2D5; max-width: 38em">{lede}</p>
{extra}
</div>
</section>
'''
def sec(title,inner,bg='#0E121C'):
    return f'''<section style="background:{bg}"><div style="max-width: 1360px; margin-inline: auto; padding-inline: clamp(24px, 5vw, 80px); box-sizing: border-box; padding-block: 80px; display: flex; flex-direction: column; gap: 32px"><h2 style="margin: 0; font-size: 40px; line-height: 1.45; font-weight: 600">{title}</h2>{inner}</div></section>
'''
def card(k,t,d):
    return f'<div style="padding: 28px; border-radius: 28px; background: linear-gradient(180deg,#181C26,#12161F); border: 1px solid rgba(190,218,247,.16); display: flex; flex-direction: column; gap: 10px"><span style="font-family: \'IBM Plex Sans\', sans-serif; font-size: 13px; color: #BEDAF7">{k}</span><h3 style="margin: 0; font-size: 22px; font-weight: 600">{t}</h3><p style="margin: 0; font-size: 17px; line-height: 1.85; color: #D1D2D5">{d}</p></div>'
def grid(cards,n=4): return f'<div style="display: grid; grid-template-columns: repeat({n}, minmax(0,1fr)); gap: 24px">'+''.join(cards)+'</div>'
NOTE=lambda t: f'<p style="margin: 0; padding: 14px 18px; border-radius: 14px; border: 1px dashed rgba(190,218,247,.4); color: #BEDAF7; font-size: 15px; line-height: 1.75">{t}</p>'
FOOT='''<footer style="max-width: 1360px; margin-inline: auto; padding-inline: clamp(24px, 5vw, 80px); box-sizing: border-box; padding-block: 32px; display: flex; justify-content: space-between; border-top: 1px solid rgba(190,218,247,.15); font-size: 14px; color: #A2A4A9"><span>وجدان · 2026</span><span dir="ltr">wejdan4458@gmail.com</span></footer>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1440,"height":%d}}'>
class Component extends DCLogic { renderVals() { return {}; } }
</script>
</body>
</html>
'''
fact=lambda k,v: f'<div style="display:flex;flex-direction:column;gap:4px"><span style="font-size:15px;font-weight:600">{k}</span><span style="font-size:15px;color:#A2A4A9">{v}</span></div>'
# ---------- ABOUT
about=head('عنّي')+hero('عنّي','عن وجدان.','أنا وجدان، حاصلة على بكالوريوس تفاعل الإنسان مع الحاسب (<bdi>HCI</bdi>) من جامعة أم القرى، كلية الحاسبات، قسم هندسة البرمجيات. أهتم بتصميم واجهات وتجارب المستخدم، وأبحاث تجربة المستخدم، وتصميم المنتجات، والتفاعل بين الإنسان والذكاء الاصطناعي، وتجربة العميل (<bdi>CX</bdi>). وأحب أن تبدأ التجربة بفهم الإنسان قبل تصميم الواجهة.',
 '<div style="position:relative;display:flex;flex-wrap:wrap;gap:40px;padding-top:12px">'+fact('الجامعة','جامعة أم القرى')+fact('التخصص','تفاعل الإنسان مع الحاسب')+fact('التخرّج','2026')+fact('المعدل','3.59 من 4.00 · ممتاز مع مرتبة الشرف الثانية')+'</div>') \
 + sec('كيف أشتغل.','<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px;max-width:72em"><p style="margin:0;font-size:19px;line-height:1.85;color:#D1D2D5">أستخدم البحث والاختبار لتوجيه قرارات التصميم، وأوضح إذا كان المشروع ما اختُبر. أختار الأسلوب المناسب للسؤال، وأوثّق القرارات عشان الفريق يقدر يكمل عليها.</p><p style="margin:0;font-size:19px;line-height:1.85;color:#D1D2D5">أصمم بالعربي والإنجليزي من البداية، وأراعي اتجاه الكتابة في كل مكوّن.</p></div>'
   +'<svg aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none" style="width:100%;height:64px"><defs><linearGradient id="ag" x1="1" x2="0"><stop offset="0" stop-color="#BEDAF7"/><stop offset="1" stop-color="#6172B5" stop-opacity=".2"/></linearGradient></defs><path d="M1190 70 C 900 0, 300 0, 40 60" fill="none" stroke="url(#ag)" stroke-width="2"/></svg>'
   +grid([card('01','البحث يوجّه التصميم','أربط القرارات بنتائج البحث، وأوضح إذا ما توفر دليل.'),card('02','العربي بنفس الدقة','أراعي اتجاه الكتابة من البداية، مو كخطوة أضيفها في النهاية.'),card('03','الأنظمة قبل الشاشات','أرتّب الألوان والخطوط والمكوّنات أول، عشان تكون الشاشات متناسقة وسهلة التطوير.'),card('04','الزينة لخدمة الوضوح','كل عنصر في الواجهة لازم يساعد على وضوح الفكرة.')])) \
 + sec('التالي',grid([card('→','وش أقدمه','ثلاث خدمات، ومعيار واحد: مخرجات واضحة وصادقة.'),card('→','الأعمال','أربعة مشاريع، كل مشروع موسوم بحالته.'),card('→','السيرة الذاتية','النسخة الجديدة قيد التحديث.')],3),'#12161F') + FOOT%2300
open(D+'AboutPage.dc.html','w').write(about)
# ---------- SERVICES
def svc(n,title,lede,bullets,out,work):
    b=''.join(f'<li>{x}</li>' for x in bullets)
    return f'''<article style="position:relative;overflow:hidden;padding:40px;border-radius:28px;background:linear-gradient(180deg,#181C26,#12161F);border:1px solid rgba(190,218,247,.16);display:grid;grid-template-columns:7fr 5fr;gap:32px">
<div style="display:flex;flex-direction:column;gap:16px"><span style="font-family:'IBM Plex Sans',sans-serif;font-size:13px;color:#BEDAF7">{n}</span><h3 style="margin:0;font-size:30px;line-height:1.45;font-weight:600">{title}</h3><p style="margin:0;font-size:18px;line-height:1.85;color:#D1D2D5">{lede}</p><ul style="margin:0;padding-inline-start:20px;display:flex;flex-direction:column;gap:8px;font-size:16px;line-height:1.75;color:#D1D2D5">{b}</ul></div>
<div style="display:flex;flex-direction:column;gap:16px;justify-content:space-between"><div style="padding:20px;border-radius:20px;background:rgba(190,218,247,.06);border:1px solid rgba(190,218,247,.12)"><span style="font-size:14px;color:#BEDAF7">المخرج</span><p style="margin:6px 0 0;font-size:17px;line-height:1.8">{out}</p></div>{work}<span style="align-self:flex-start;padding:6px 12px;border-radius:999px;border:1px solid #BEDAF7;color:#BEDAF7;font-size:14px">متاحة للمشاريع الحرة</span></div></article>'''
link=lambda t,h: f'<a href="{h}" style="font-size:16px;font-weight:600;text-decoration:none">مثال من الأعمال: {t} ←</a>'
services=head('الخدمات')+hero('الخدمات','ثلاث خدمات أقدر أقدمها لمنتجك.','حاصلة على بكالوريوس تفاعل الإنسان مع الحاسب من جامعة أم القرى. أصمم بالعربي والإنجليزي، وأختبر التجربة مع المستخدمين، وأوثّق قرارات التصميم عشان يكون واضح وش اللي انبنى عليه القرار.') \
 + '<section style="max-width:1360px;margin-inline:auto;padding-inline:clamp(24px,5vw,80px);box-sizing:border-box;padding-block:32px 80px;display:flex;flex-direction:column;gap:24px">' \
 + svc('01','تصميم تجربة وواجهة المستخدم','أصمم واجهات وتفاعلات للتطبيقات والمواقع بالعربي والإنجليزي، من أول مخطط.',['تدفقات منتج متكاملة للويب والجوّال','تصميم التفاعل والنماذج الأولية في <bdi>Figma</bdi>','تصميم عربي وإنجليزي من أول نموذج','مراجعة إمكانية الوصول وفق <bdi>WCAG 2.2 AA</bdi> ضمن نطاق العمل'],'تصاميم مبنية على فهم المستخدم، مو على الشكل وحده.',link('رفيق','RafiqDark.dc.html')) \
 + svc('02','بحث تجربة المستخدم وتقييمها','اختبار سهولة الاستخدام، وتقييم الواجهات، وتحليل النتائج. أوضح الطريقة وحجم العينة وحدود كل نتيجة.',['مقابلات شبه منظّمة','اختبار موجّه مع مؤشرات المهام ومقياس <bdi>SUS</bdi>','تقييم إرشادي (نيلسن) ومقارنة تنافسية','تحليل موضوعي يفصل الدليل عن الرأي'],'ملخص واضح للنتائج ومصادرها، يسهل الرجوع له والعمل عليه.',NOTE('لا يوجد بين المشاريع الأربعة المعروضة مشروع فيه اختبار منشور مع مستخدمين بعد، لذلك لا نضع مثالًا هنا.')) \
 + svc('03','أنظمة التصميم وتجربة المنتج','أنظمة ومكونات قابلة لإعادة الاستخدام، مع تدفقات وتوثيق يساعد الفريق يكمل بعد التسليم.',['متغيرات التصميم: اللون، الخط، المسافات، الحواف والظلال','مكتبات مكونات بحالات موثّقة ومتغيّرات','هندسة المعلومات وأنماط تدفقات قابلة للتكرار','توثيق واضح للمصممين والمطورين'],'نظام تصميم مرتب يقدر الفريق يوسعه ويكمل عليه.',link('Wejdan Studio','StudioCase.dc.html')) \
 + '</section>' + sec('طريقة العمل',grid([card('01','ملاحظة','جلسات موجَّهة، تحليل مهام، تقييم إرشادي.'),card('02','تحليل','ترميز موضوعي يفصل الدليل عن الرأي.'),card('03','قرار','نتائج موجزة قابلة للتنفيذ، لا تقرير طويل يُهمَل.')],3),'#12161F') \
 + sec('',NOTE('لا أسعار في هذه الصفحة. التفاصيل والتكلفة تُتّفق عليها بالبريد حسب نطاق المشروع.')) + FOOT%2600
open(D+'ServicesPage.dc.html','w').write(services)
# ---------- CONTACT (neutral voice)
row=lambda k,v,n,ltr=True: f'<div style="display:grid;grid-template-columns:160px 1fr 1fr;gap:24px;padding-block:20px;border-bottom:1px solid rgba(190,218,247,.12);align-items:baseline"><span style="font-size:15px;color:#A2A4A9">{k}</span><span {"dir=\"ltr\"" if ltr else ""} style="font-family:\'IBM Plex Sans\',sans-serif;font-size:18px;text-align:start">{v}</span><span style="font-size:15px;color:#A2A4A9">{n}</span></div>'
contact=head('تواصل')+'''<section style="position:relative;overflow:hidden;background:linear-gradient(160deg,#0F1220 0%,#1E243F 50%,rgba(97,114,181,.85) 100%)"><div class="wj-grain"></div>
<div aria-hidden="true" style="position:absolute;top:50%;transform:translateY(-50%);inset-inline-end:6%;width:380px;height:380px;border-radius:999px;background:radial-gradient(circle,rgba(97,114,181,.75) 0%,rgba(43,51,88,.55) 42%,rgba(0,0,0,0) 70%);display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" style="width:48%;height:48%"><defs><linearGradient id="cs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#BEDAF7"/></linearGradient></defs><path d="'''+STAR+'''" fill="url(#cs)"/></svg></div>
<div style="position:relative;max-width:1360px;margin-inline:auto;padding-inline:clamp(24px,5vw,80px);box-sizing:border-box;padding-block:120px;display:flex;flex-direction:column;gap:24px;max-width:1360px">
<p style="margin:0;font-size:15px;color:#BEDAF7">تواصل</p>
<h1 style="margin:0;font-size:64px;line-height:1.3;font-weight:600;max-width:9em">للتواصل، البريد أسهل طريق.</h1>
<p style="margin:0;font-size:20px;line-height:1.85;color:#D1D2D5;max-width:30em">أقرا كل رسالة بنفسي. الرسائل القصيرة ترد عليها قصيرة، والمشاريع المفصّلة ترد عليها مفصّلة.</p>
<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;padding-block:20px;border-block:1px solid rgba(190,218,247,.2);max-width:52%"><span dir="ltr" style="font-family:'IBM Plex Sans',sans-serif;font-size:36px;font-weight:600">wejdan4458@gmail.com</span><button type="button" style="min-height:48px;padding-inline:22px;border-radius:999px;border:1px solid rgba(190,218,247,.5);background:rgba(14,18,28,.35);color:#FFFFFF;font-family:inherit;font-size:16px">نسخ البريد</button></div>
</div></section>
''' + sec('في أماكن ثانية','<div style="max-width:60em">'+row('لينكدإن','linkedin.com/in/wejdan-uiux','رابط الحساب غير مؤكد حاليًا.')+row('X','@Wejdan404ui','الحساب في X.')+row('GitHub','github.com/wejdan0404','المشاريع البرمجية.')+row('الموقع','wejdan.info','الملف والأعمال.')+'</div>'+NOTE('العنوان صار بصيغة محايدة («للتواصل…») بدل «تواصلي معي»، حسب قاعدة الصوت المحايد في دليل الهوية.')) + FOOT%1700
open(D+'ContactPage.dc.html','w').write(contact)
# ---------- CV
cv=head('السيرة الذاتية')+hero('السيرة الذاتية','السيرة الذاتية قيد التحديث.','النسخة الجديدة قيد الإعداد. حتى تُنشر، تكفي رسالة قصيرة بالبريد وتصلك نسخة مناسبة.',
 '<div style="position:relative;display:flex;gap:16px;align-items:center;flex-wrap:wrap;padding-top:8px"><a href="#" style="display:inline-flex;align-items:center;min-height:48px;padding-inline:24px;border-radius:999px;background:linear-gradient(180deg,#FFFFFF,#BEDAF7);color:#0E121C;font-weight:600;text-decoration:none">اطلب نسخة بالبريد</a><span dir="ltr" style="font-family:\'IBM Plex Sans\',sans-serif;font-size:18px">wejdan4458@gmail.com</span></div>') \
 + sec('ما سيكون في الملف',grid([card('01','التعليم','بكالوريوس تفاعل الإنسان مع الحاسب، جامعة أم القرى، 2026.'),card('02','الأعمال','المشاريع الأربعة المعروضة بحالاتها.'),card('03','[بانتظار وجدان]','الخبرة والتدريب كما تكتبها في ملفها.')],3)+NOTE('زر التحميل يظهر هنا عندما يصل ملف PDF من وجدان.')) + FOOT%1500
open(D+'CVPage.dc.html','w').write(cv)
c=json.load(open(D+'canvas.json'))
y=9200
for f,t,h in [('AboutPage.dc.html','DSN-03 — عنّي',2300),('ServicesPage.dc.html','DSN-03 — الخدمات (المشاريع الأربعة فقط، بلا أسعار)',2600),('ContactPage.dc.html','DSN-03 — تواصل (صوت محايد)',1700),('CVPage.dc.html','DSN-03 — السيرة الذاتية',1500)]:
    pass
x=0
for f,t,h in [('AboutPage.dc.html','DSN-03 — عنّي',2300),('ServicesPage.dc.html','DSN-03 — الخدمات (المشاريع الأربعة فقط، بلا أسعار)',2600),('ContactPage.dc.html','DSN-03 — تواصل (صوت محايد)',1700),('CVPage.dc.html','DSN-03 — السيرة الذاتية',1500)]:
    c['boards'][f]={"x":x,"y":9300,"w":1440,"h":h,"title":t,"expand":"fill","is_interactive":True}; x+=1560
    if f not in c['order']: c['order'].append(f)
json.dump(c,open(D+'canvas.json','w'),ensure_ascii=False)
print('ok')
