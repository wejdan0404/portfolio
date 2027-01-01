// Khuzama interactive case study (ported from the approved artifact).
export function initKhuzama(){
const KZ=document.getElementById('kz');if(!KZ||KZ.dataset.ready)return;KZ.dataset.ready='1';
const IMG=KZ.dataset.img;
const ac=new AbortController();
const on=(t,e,f,o)=>t.addEventListener(e,f,Object.assign({signal:ac.signal},typeof o==='object'?o:{capture:!!o}));
document.addEventListener('astro:before-swap',()=>ac.abort(),{once:true});
// overlays live on <body> so the rest of the page can be made inert while a sheet is open
const LAYER=document.getElementById('kzlayer');document.querySelectorAll('body > #kzlayer').forEach(el=>{if(el!==LAYER)el.remove()});document.body.appendChild(LAYER);

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||KZ.classList.contains('calm');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* tabs helper with arrow keys */
function tabs(box,items,label,render,start=0){
  box.innerHTML=items.map((it,i)=>`<button role="tab" id="${box.id}-${i}" aria-selected="${i===start}" tabindex="${i===start?0:-1}">${label(it,i)}</button>`).join('');
  const bs=[...box.children];
  const sel=i=>{bs.forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});render(items[i],i);};
  bs.forEach((b,i)=>{b.onclick=()=>sel(i);b.onkeydown=e=>{let k=e.key==='ArrowLeft'?1:e.key==='ArrowRight'?-1:0;if(k){e.preventDefault();const n=(i+k+bs.length)%bs.length;bs[n].focus();sel(n);bs[n].scrollIntoView({block:'nearest',inline:'nearest'})}}});
  sel(start);return sel;
}

/* timeline */
const D=[
['28–29 نوفمبر','الفكرة والقرارات الأولى وأول نسخة','في يومين تحوّلت الفكرة إلى ملف تصميم من 77 لوحة ونسخة أولى تعمل.',['الاسم «خُزامى» والهوية: لافندر بدرجات البنفسجي والأخضر، ورمز الغصن.','خلفية بيضاء وطابع iPhone: أهداف لمس 44 وأوراق تطلع من الأسفل.','تحليل 65 ميزة من 8 منافسين وترتيبها بأربع درجات.','مراجعة كل اللوحات بعشر عدسات، منها مبادئ نيلسن وإمكانية الوصول.','الحساب اختياري والضيفة هي الأساس، والدخول برقم الجوال أو Apple.']],
['30 نوفمبر','المنصة ونظام التصميم','يوم قرارات: على أي منصة يُبنى التطبيق، وأول نظام تصميم مكتوب.',['مقارنة ثلاث طرق: تطبيق ويب يُثبَّت، وiPhone أصلي، وFlutter.','القرار: الويب الآن، والمتجر هدف لاحق.','شاشات «ثبّتي خُزامى» و«استرجعي من نسخة» حتى لا تضيع البيانات.','توسعة ميزات المنتجات على الجوال.']],
['1 ديسمبر','مشكلة البيانات و«تقدّمي»','اكتشفت أن المشكلة ليست عدد المنتجات، بل عدد المكوّنات التي نعرفها.',['31 مكوّنًا معروفًا فقط في قاعدة البيانات.','فصار التصميم صادقًا عن «كم نعرف» قبل أي مصدر جديد.','إعادة تصميم «تقدّمي» والترحيب، وتوحيد التناسق بين الشاشات.']],
['2 ديسمبر','تدقيق اللوحات و«تحليل بشرتي»','يوم مراجعة للوحات الجديدة، وبناء «تقدّمي» بشكله الجديد.',['فحص آلي لكل اللوحات المضافة.','«تقدّمي» مع «تحليل بشرتي».']],
['3 ديسمبر','الرف والمشتريات والتبسيط','ميزات جديدة، وتبسيط ما زاد عن الحاجة، وأول اختبارات من البداية للنهاية.',['تصميم «الرف والمشتريات».','تبسيط ما زاد عن الحاجة.','أول اختبارات من البداية للنهاية.','تدقيق الملف ثم إعادة ترتيبه: من 188 إلى 205 لوحات في 13 صفحة.']],
['4 ديسمبر','أول كود حقيقي','بدأ مساران معًا: الكود في المستودع، والتصميم على نسخة مراجعة خاصة.',['أول مشروع برمجي حقيقي مع اختبارات.','قاعدة بيانات فيها 31,132 منتجًا من 102 مصدر.','قياس المسار بلوحة المفاتيح: نحو 80 ضغطة Tab.']],
['5 ديسمبر','اليوم الأكبر','أكثر يوم فيه عمل: 22 تقريرًا من الترحيب إلى التقييم إلى الخلفية والهوية.',['التقييم بلا رقم: حذف درجة 92 والحلقة من 100.','تدقيق التباين المحسوب لكل زوج ألوان.','17 قاعدة تعارض بمصادرها، ومراجعة روابطها.','الخلفية الأولى على Supabase، ودليل الهوية.','603 تعديلات لمخاطبة المستخدمة بالمؤنث.']],
['6 ديسمبر','React والموقع الحي','أهم يوم في التنفيذ: التطبيق صار موقعًا منشورًا مربوطًا بقاعدة بيانات حقيقية.',['النقل إلى React ونشره على GitHub Pages.','ربط Supabase بحماية على مستوى الصف، واختبارها بحسابين.','مسودة سياسة الخصوصية وفق PDPL.','26,403 منتجات منشورة بعد التنظيف.']],
['7–8 ديسمبر','نظام التصميم الرسمي','نظام تصميم كامل، و«تحليل بشرتي» في الكود.',['64 توكن لون، و22 عائلة مكوّنات، و57 أيقونة.','ملف التصميم: 253 لوحة في 23 صفحة.']],
['8–12 ديسمبر','العرض والتوثيق','تجهيز المشروع للعرض وتوثيقه كاملًا.',['نموذج تقديم المشروع.','توثيق شامل لكل ما حدث، يومًا بيوم.','خطة اختبار استخدام مع مستخدمات حقيقيات.']]
];
/* timeline: phone grows with the days */
const TM=[
{a:1,b:2,img:'f-question',st:'الفكرة',tr:[0,1,2]},
{a:3,b:3,img:'f-result',st:'التصميم',tr:[0,1]},
{a:4,b:4,img:'f-product',st:'التصميم',tr:[0,1]},
{a:5,b:5,img:'s-report',st:'التصميم',tr:[1]},
{a:6,b:6,img:'f-products',st:'التصميم',tr:[1,2]},
{a:7,b:7,img:'f-routine',st:'البناء',tr:[2]},
{a:8,b:8,img:'f-conflict',st:'البناء',tr:[0,1,2,3]},
{a:9,b:9,img:'h-home',st:'النشر',tr:[2]},
{a:10,b:11,img:'f-today',st:'نظام التصميم',tr:[1]},
{a:11,b:15,img:'f-track',st:'التوثيق',tr:[3]}];
const TR=['بحث','تصميم','كود','توثيق'];
$('#trail').innerHTML='<i></i>'.repeat(15);
$('#tlights').innerHTML=TR.map(t=>`<li><i aria-hidden="true"></i>${t}</li>`).join('');
const uniq=[...new Set(TM.map(m=>m.img))];
$('#timgs').innerHTML=uniq.map(n=>`<img src="${IMG}/${n}.webp" alt="" loading="lazy" decoding="async" data-n="${n}">`).join('');
$('#tdays').innerHTML=D.map((d,i)=>`<li class="td"><button aria-current="${i===0}" data-i="${i}"><small>اليوم ${TM[i].a===TM[i].b?TM[i].a:TM[i].a+'–'+TM[i].b} · ${esc(d[0])}</small><h3>${esc(d[1])}</h3><p>${esc(d[2])}</p><ul>${d[3].map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="ttags">${TM[i].tr.map(t=>`<span>${TR[t]}</span>`).join('')}</div></button></li>`).join('');
let tcur=-1;
function tset(i){if(i===tcur)return;tcur=i;const m=TM[i];
  $('#tdn').textContent=m.a===m.b?m.a:`${m.a}–${m.b}`;$('#tdl').textContent=`من 15 يومًا · ${D[i][0]}`;
  [...$('#trail').children].forEach((e,k)=>{e.className=k+1<m.a?'on':k+1<=m.b?'now':''});
  $('#tchip').textContent='مرحلة '+m.st;
  $$('#timgs img').forEach(im=>im.classList.toggle('on',im.dataset.n===m.img));
  [...$('#tlights').children].forEach((li,k)=>li.classList.toggle('on',m.tr.includes(k)));
  $$('#tdays button').forEach((b,k)=>b.setAttribute('aria-current',k===i))}
tset(0);
const tdesk=()=>innerWidth>860;
const tio=new IntersectionObserver(es=>{if(!tdesk())return;es.forEach(e=>{if(e.isIntersecting)tset(+e.target.dataset.i)})},{rootMargin:'-45% 0px -45% 0px'});
const tioM=new IntersectionObserver(es=>{if(tdesk())return;es.forEach(e=>{if(e.isIntersecting)tset(+e.target.dataset.i)})},{root:$('#tdays'),threshold:.6});
$$('#tdays button').forEach(b=>{tio.observe(b);tioM.observe(b);
  b.onclick=()=>{tset(+b.dataset.i);if(tdesk())b.scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'});else{const c=$('#tdays'),br=b.getBoundingClientRect(),cr=c.getBoundingClientRect();c.scrollBy({left:(br.left+br.width/2)-(cr.left+cr.width/2),behavior:calm()?'auto':'smooth'})}}});

/* priorities */
const P=[
['ضروري الآن',['سبب كل نتيجة','مصدر كل معلومة وتاريخها','حالة عدم اليقين بدل إجبار تصنيف','أسئلة متابعة مشروطة','فصل الوجه والشعر والجسم','ملخص لكل هدف: النتيجة والسبب والخطوة التالية','مؤشر تقدّم حقيقي','مراجعة الإجابات قبل النتيجة','قاموس مصطلحات قصير','صفحة المنهجية والخصوصية','حدود المعلومة وإحالة لمختص','طباعة مرتّبة','عربي كامل من اليمين لليسار','بدء بلا حساب','عدم جمع بيانات غير لازمة'],'دخلت النسخة الأولى كلها.'],
['بعد الاختبار',['تبديل الشرح بين مختصر وتفصيلي','حفظ النتيجة على الجهاز بلا حساب','مشاركة نسخة بلا معلومات حساسة','نموذج ملاحظات بلا هوية','صفحة «ماذا أفعل اليوم؟»','محتوى تعليمي قصير لكل خطوة','أسئلة موسمية عامة بلا موقع دقيق','إعادة الأسئلة ومقارنة النتيجتين','سجل تغيّر الإجابات','عرض المحتوى الثابت بلا إنترنت'],'تُختبر مع مستخدمات أولًا، ولا تُبنى قبل أن تثبت حاجتها. وصُمّمت منها صفحة «اليوم».',['صفحة «ماذا أفعل اليوم؟»']],
['عند الحاجة',['لصق قائمة المكوّنات والبحث بالاسم','تمييز ما يُترك على البشرة وما يُشطف','عرض المكوّن المجهول دون تحويله إلى خطر','روتين صباح ومساء وتكرار أسبوعي','فحص تعارض المكوّنات','رف المنتجات وسجل الاستخدام','بطاقة جودة البيانات والمصادر المتعارضة','مسح الباركود وقراءة الملصق','قاموس مكوّنات كامل وفلاتر العطر والكحول','تاريخ فتح المنتج وانتهائه','المقارنة والبدائل وتكلفة الروتين','ملف البشرة وصور التقدّم','التذكيرات'],'تنتظر حاجة واضحة أو مصدر بيانات مرخّصًا. والمعلَّم بنقطة منها صمّمته لاحقًا.',['لصق قائمة المكوّنات والبحث بالاسم','تمييز ما يُترك على البشرة وما يُشطف','عرض المكوّن المجهول دون تحويله إلى خطر','روتين صباح ومساء وتكرار أسبوعي','فحص تعارض المكوّنات','رف المنتجات وسجل الاستخدام','مسح الباركود وقراءة الملصق','تاريخ فتح المنتج وانتهائه','ملف البشرة وصور التقدّم']],
['لن أبنيه',['درجة «آمن لك» أو درجة سلامة عامة','تشخيص حالة جلدية أو وصف علاج','تحليل صور البشرة الحقيقية','اشتراكات وملفات حساسة إلزامية','كتالوج تجاري وروابط شراء وعمولات','مجتمع وتقييمات وتصويت','مساعد ذكاء اصطناعي حرّ للصحة'],'لأنها تَعِد بما لا يملكه التطبيق، أو تحمل ادعاءات صحية بلا إشراف.']];
tabs($('#pt'),P,p=>`${esc(p[0])} <small>${p[1].length}</small>`,(p,i)=>{const dn=p[3]||[];$('#pl').innerHTML=`<p class="pcount"><b>${p[1].length}</b> ${p[1].length>10?'بندًا':'بنود'}${dn.length?` · <span class="dn">●</span> ${dn.length} صُمّمت`:''}</p><ul class="pl ${i===3?'no':''}">${p[1].map((x,j)=>`<li style="--d:${j*30}ms" class="${dn.includes(x)?'dn2':''}">${esc(x)}${dn.includes(x)?'<span class="sr"> (صُمّمت)</span>':''}</li>`).join('')}</ul><p class="pnote">${esc(p[2])}</p>`});

/* features */
const FE=[
['الأسئلة','سؤال واحد في كل شاشة','f-question',['تبدأ بأسئلة قصيرة، سؤال واحد في الشاشة مع «السؤال 3 من N».','«ما أدري» موجودة دائمًا، وتُحسب: الخطوات تصير أعمّ بدل التخمين.','«ما معنى هذا؟» تشرح المصطلح في مكانه، وشاشة «راجعي إجاباتك» قبل النتيجة.']],
['النتيجة و«ليش؟»','سبب كل خطوة','f-result',['الروتين يظهر خطوة خطوة، وتحت كل خطوة «ليش؟».','«ليش؟» تعرض الإجابات التي أدّت للخطوة، ومصدرها، وحدودها.','تُطبع النتيجة على صفحة A4، كاملة أو بلا التفاصيل.']],
['اليوم','خطوات الصباح والمساء','f-today',['شاشة للتنفيذ فقط: خطوات اليوم وتأكيدها.','«روتين مخفّف» للأيام قليلة الطاقة.','فوات خطوة ليس تقصيرًا: لا ألوان تحذير ولا لوم.']],
['روتيني','الخطوات والمنتجات والأوقات','f-routine',['إدارة الخطوات ومنتجاتها وأيامها، صباحًا ومساءً.','«افحصي روتيني» يجمع تنبيهات المراجعة، ويوسم الخطوة التي فيها تعارض.','«عدّة السفر» تجهّز روتينًا مختصرًا للرحلة.']],
['المنتجات','بحث ومسح وقبل الشراء','f-products',['بحث يتجاهل الهمزات والتشكيل والتاء المربوطة.','مسح الباركود، و«قبل الشراء» لفحص المنتج مع الروتين.','«منتجاتي» بحالاتها: عندي، أبغى أشتريه، ما ناسبني.']],
['صفحة المنتج','المكوّنات بلا رقم','f-product',['ملخّص للمكوّنات ونقاط القوة، بلا درجة من 100.','مصدر البيانات وتاريخها، والحقل الناقص يظهر ناقصًا ولا يختفي.','ترتيب ثابت لكل منتج، فتتعوّد العين على مكان كل معلومة.']],
['تنبيه التعارض','قبل الإضافة لا بعدها','f-conflict',['ورقة تظهر قبل إضافة منتج قد يتعارض مع الروتين.','«قد يزيد التهيّج» مع المنتجين والمصدر ومستوى اليقين.','زرّان بالوزن نفسه، والقرار للمستخدمة.']],
['تقدّمي','الالتزام بلا ضغط','f-track',['الأيام التي تأكدت فيها الخطوات، بالأسبوع والشهر والسنة.','حذفتُ «الأيام المتتالية» لأنها تضغط على المستخدمة.','نسبة الإنجاز لا تعني صحة البشرة، والشاشة تقول ذلك.']],
['الحساب','اختياري بالكامل','f-account',['التطبيق يعمل كاملًا بلا حساب.','الدخول برقم الجوال ورمز من 6 أرقام، أو بحساب Apple.','تصدير البيانات، وحذف الحساب من داخل التطبيق.']]];
const fph=$('#fphone');
fph.innerHTML=FE.map((f,i)=>`<img src="${IMG}/${f[2]}.webp" alt="شاشة ${esc(f[0])} في خُزامى" loading="${i?'lazy':'eager'}" decoding="async" data-i="${i}">`).join('');
tabs($('#ftabs'),FE,f=>`<b>${esc(f[0])}</b><span>${esc(f[1])}</span>`,(f,i)=>{
  $('#fdesc').innerHTML=`<h3>${esc(f[0])}</h3><ul>${f[3].map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
  fph.querySelectorAll('img').forEach(im=>{const on=+im.dataset.i===i;im.classList.toggle('on',on);im.setAttribute('aria-hidden',!on)});
});

/* skin analysis steps */
const SK=[
['التعريف','ما الذي تقدّمه الميزة','صفحة تعرّف بالميزة: خريطة تفاعلية للبشرة، وفهم احتياجات العناية، ومتابعة التغيّرات، والتحكم في الصور. وتوضّح أن التحليل ليس تشخيصًا طبيًا.'],
['الخصوصية','قبل أي صورة','خمسة أسئلة تُجاب قبل البدء: لماذا الصورة، وأين تُعالج، وهل تُحفظ، وهل تُشارك، وكيف تُحذف البيانات.'],
['أسئلة قصيرة','عن البشرة','أسئلة اختيارية عن البشرة وما يهمّ في العناية بها، تساعد على فهم النتيجة.'],
['الكاميرا','إطار يوجّه الوجه','إطار يوجّه الوجه، ويتأكد من الإضاءة والزاوية والمسافة قبل الالتقاط.'],
['مراجعة الصورة','قبل التحليل','مراجعة الصورة وجودتها، مع إعادة التصوير أو تغيير الصورة.'],
['التحليل','خطوة بخطوة','فحص وضوح الصورة، ثم تحديد مناطق الوجه، ثم رصد الطبقات.'],
['التقرير','خريطة للوجه','الصورة وعليها علامات كل منطقة، مع عدد العلامات في كل طبقة.'],
['الطبقات','واحدة في كل مرة','تفعيل طبقة واحدة: المسام أو الاحمرار أو البقع أو الملمس أو غيرها.'],
['المنطقة','منطقة منطقة','اختيار منطقة يعرض علاماتها وحدها، وما تعنيه كل علامة.'],
['احتياجات العناية','من التقرير إلى الروتين','يربط ما ظهر في الصورة بخطوات العناية، ويقترح مراجعة الروتين.'],
['المقارنة','مع الوقت','صورتان من تاريخين، وشريط يُسحب بينهما لرؤية الفرق.'],
['التصدير والحذف','البيانات لصاحبتها','تصدير التقرير واختيار ما يدخل فيه، وحذف أي تحليل أو كلها.']];
const vid=$('#skvid'),vpl=$('#skpl'),sks=$('#sks');
const T0=i=>0.4+i*2.3;
const skbar=sks.querySelector('i');
SK.forEach((k,i)=>{const li=document.createElement('li');li.setAttribute('role','presentation');li.innerHTML=`<button role="tab" aria-selected="false" tabindex="-1"><em>${i+1}</em><span><b>${esc(k[0])}</b><small>${esc(k[1])}</small></span></button>`;sks.appendChild(li)});
const skb=[...sks.querySelectorAll('button')];let skc=-1;
const sksel=i=>{if(i===skc)return;skc=i;skb.forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1;b.classList.toggle('done',j<i)});
  skbar.style.setProperty('--p',(i/(SK.length-1))*(sks.offsetHeight-44)+'px');$('#skp').textContent=SK[i][2];
  if(innerWidth<=860){const br=skb[i].getBoundingClientRect(),sr=sks.getBoundingClientRect();sks.scrollBy({left:(br.left+br.width/2)-(sr.left+sr.width/2),behavior:calm()?'auto':'smooth'})}};
const vplay=on=>{if(on){vid.play().catch(()=>{})}else vid.pause()};
vid.addEventListener('play',()=>{vpl.textContent='إيقاف الفيديو';vpl.setAttribute('aria-pressed','true')});
vid.addEventListener('pause',()=>{vpl.textContent='تشغيل الفيديو';vpl.setAttribute('aria-pressed','false')});
vid.addEventListener('timeupdate',()=>{let k=0;SK.forEach((_,i)=>{if(vid.currentTime>=T0(i)-0.15)k=i});sksel(k)});
vpl.onclick=()=>vplay(vid.paused);
skb.forEach((b,i)=>{b.onclick=()=>{vid.currentTime=T0(i)+0.05;sksel(i)};b.onkeydown=e=>{const d=e.key==='ArrowDown'||e.key==='ArrowLeft'?1:e.key==='ArrowUp'||e.key==='ArrowRight'?-1:0;if(!d)return;e.preventDefault();const n=(i+d+skb.length)%skb.length;skb[n].focus();vid.currentTime=T0(n)+0.05;sksel(n)}});
new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&!calm())vplay(true);else if(!e.isIntersecting)vplay(false)})},{threshold:.5}).observe(vid);
sksel(0);

/* a11y live toggles */
$$('.live button').forEach(b=>b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';if(b.dataset.c==='calm')return setCalm(on);b.setAttribute('aria-pressed',on);KZ.classList.toggle(b.dataset.c,on)});

/* swatches + type scale + pages */
const S=[['بنفسجي عميق','#3F2B4E'],['لافندر','#77629A'],['أخضر زيتوني','#6E724F'],['كريمي ورقي','#EFE8DF'],['خلفية الشاشات','#FFFFFF'],['سطح البطاقات','#F7F5FA']];
$('#sw').innerHTML=S.map(s=>`<button data-h="${s[1]}" aria-label="نسخ ${s[0]} ${s[1]}"><i style="background:${s[1]}"></i><span>${s[0]}<small>${s[1]}</small></span></button>`).join('');
$$('#sw button').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.h);$('#copied').textContent='نُسخ '+b.dataset.h}catch(e){$('#copied').textContent=b.dataset.h}});
$('#ts').innerHTML=[34,28,22,20,17,15,13,12,11].map(n=>`<div><b>${n}</b><span style="font-size:${n}px;line-height:1.3">روتين يهتم بك</span></div>`).join('');
const PG=[["00 البداية",2],["كل الواجهات",23],["01 الأسس والخريطة",10],["02.1 الدخول والتسجيل",15],["02.2 الحساب والإعدادات",15],["02.3 المصادر والدعم والقانوني",5],["03 الدليل",15],["04 اليوم",3],["05 روتيني",12],["06.1 البحث والمسح",7],["06.2 صفحة المنتج والمصدر",13],["06.3 إضافة المنتجات ومنتجاتي",7],["07 الرف والمشتريات",9],["08.1 تقدّمي",9],["08.2 تحليل بشرتي",11],["09 السلامة والتنبيهات",4],["10 التابلت",20],["11.1 الويب: الدليل والنتيجة",14],["11.2 الويب: اليوم والروتين والسلامة",10],["11.3 الويب: المنتجات",17],["11.4 الويب: الحساب والإعدادات",14],["11.5 الويب: الرف والمشتريات",11],["12 القرارات والنطاق",7]];
const FG=[['الجوال',[3,4,5,6,7,8,9,10,11,12,13,14,15]],['الويب',[17,18,19,20,21]],['الأسس والمراجع',[0,1,2,22]],['التابلت',[16]]];
const fsum=g=>g[1].reduce((t,i)=>t+PG[i][1],0);
$('#fgrp').innerHTML=FG.map((g,k)=>{const n=fsum(g);return `<button aria-pressed="${k===0}" data-k="${k}"><span>${g[0]}</span><span class="tr2"><i data-w="${n/125*100}"></i></span><span class="v">${n}<small>· ${Math.round(n/253*100)}%</small></span></button>`}).join('');
const fpick=k=>{$$('#fgrp button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.k===k));const g=FG[k];$('#fsub').textContent=`صفحات ${g[0]}: ${fsum(g)} لوحة في ${g[1].length} ${g[1].length===1?'صفحة':g[1].length===2?'صفحتين':g[1].length<=10?'صفحات':'صفحة'}`;
  $('#pages').innerHTML=g[1].map((i,j)=>`<div style="--d:${j*35}ms"><p>${esc(PG[i][0])}</p><span><i style="width:${PG[i][1]/23*100}%"></i></span><b>${PG[i][1]}</b></div>`).join('')};
$$('#fgrp button').forEach(b=>b.onclick=()=>fpick(+b.dataset.k));fpick(0);

/* numbers */
const N=[[15,'يومًا من الفكرة إلى الإطلاق'],[253,'لوحة تصميم'],[350,'حالة فحص آلي للوحات'],[171,'اختبار وحدة في الكود'],[22,'تقريرًا في يوم واحد'],[31132,'منتجًا في قاعدة البيانات'],[26403,'منتجات منشورة بعد التنظيف'],[603,'تعديلًا لمخاطبة المستخدمة بالمؤنث']];
$('#nums').innerHTML=N.map(n=>`<div class="card"><b data-n="${n[0]}">${n[0].toLocaleString('en-US')}</b><span>${n[1]}</span></div>`).join('');


/* ===== shelf game ===== */
const GAME=$('#play'),GST=$('#gst'),SHV=$('#shelves');
const GP=[
{id:'cl1',n:'غسول لطيف',k:'pump',cat:'f',c:'#EFE8DF',cc:'#77629A',w:42,h:84,pr:59,inci:'Aqua, Glycerin, Coco-Glucoside, Sodium Lauroyl Sarcosinate, Panthenol, Allantoin'},
{id:'cl2',n:'غسول لطيف',k:'pump',cat:'f',c:'#EFE8DF',cc:'#77629A',w:42,h:84,pr:59,inci:'Aqua, Glycerin, Coco-Glucoside, Sodium Lauroyl Sarcosinate, Panthenol, Allantoin'},
{id:'tn',n:'تونر رذاذ',k:'spray',cat:'f',c:'#f2d6cf',cc:'#c98e86',w:38,h:88,pr:65,inci:'Aqua, Hamamelis Virginiana Water, Glycerin, Butylene Glycol, Parfum'},
{id:'n1',n:'سيروم نياسيناميد',k:'drop',cat:'f',c:'#e9eef7',cc:'#3F2B4E',w:34,h:56,pr:49,inci:'Aqua, Niacinamide, Zinc PCA, Glycerin, Pentylene Glycol'},
{id:'n2',n:'نياسيناميد مركّز',k:'drop',cat:'f',c:'#b8c9a8',cc:'#6E724F',w:38,h:62,pr:89,inci:'Aqua, Niacinamide, Butylene Glycol, Tamarindus Indica Seed Gum, Phenoxyethanol'},
{id:'vc',n:'سيروم فيتامين C',k:'drop',cat:'f',c:'#d08a3c',cc:'#3d2a1a',w:36,h:60,pr:120,inci:'Aqua, Ascorbic Acid, Ferulic Acid, Tocopherol, Propylene Glycol'},
{id:'re',n:'سيروم ريتينول',k:'drop',cat:'f',c:'#77629A',cc:'#3F2B4E',w:36,h:64,pr:95,inci:'Squalane, Caprylic/Capric Triglyceride, Retinol, Tocopherol, Bisabolol'},
{id:'ex',n:'مقشّر AHA/BHA',k:'tall',cat:'f',c:'#6E724F',cc:'#3F2B4E',w:38,h:104,pr:70,inci:'Aqua, Glycolic Acid, Salicylic Acid, Sodium Hydroxide, Propanediol'},
{id:'bp',n:'جل بنزويل بيروكسيد',k:'tube',cat:'f',c:'#ffffff',cc:'#c44d4d',w:38,h:92,pr:40,inci:'Aqua, Benzoyl Peroxide, Carbomer, Glycerin, Sodium Hydroxide'},
{id:'ml',n:'مرطب خفيف',k:'jar',cat:'f',c:'#dfe8f5',cc:'#7f97c4',w:54,h:36,pr:75,inci:'Aqua, Glycerin, Dimethicone, Ceramide NP, Sodium Hyaluronate'},
{id:'hc',n:'كريم مغذٍّ بالزيوت',k:'jar',cat:'f',c:'#f3e2b8',cc:'#a8834a',w:64,h:46,pr:85,inci:'Butyrospermum Parkii Butter, Cocos Nucifera Oil, Petrolatum, Lanolin, Cera Alba'},
{id:'sp1',n:'واقي شمس',k:'tube',cat:'f',c:'#fbe7a6',cc:'#e08a2e',w:40,h:90,pr:79,inci:'Aqua, Homosalate, Ethylhexyl Salicylate, Zinc Oxide, Glycerin'},
{id:'sp2',n:'واقي شمس للوجه',k:'pump',cat:'f',c:'#ffffff',cc:'#e08a2e',w:40,h:80,pr:95,inci:'Aqua, Homosalate, Octocrylene, Butyl Methoxydibenzoylmethane, Silica'},
{id:'mk',n:'ماسك طين',k:'jar',cat:'f',c:'#c7b9a4',cc:'#6E724F',w:60,h:40,pr:60,inci:'Kaolin, Bentonite, Aqua, Glycerin, Titanium Dioxide'},
{id:'fo',n:'زيت وجه',k:'drop',cat:'f',c:'#e2b65a',cc:'#5b3d12',w:30,h:52,pr:110,inci:'Simmondsia Chinensis Seed Oil, Squalane, Rosa Canina Fruit Oil, Tocopherol'},
{id:'mu',n:'مزيل مكياج',k:'tall',cat:'f',c:'#d6e9f2',cc:'#5b8fb0',w:42,h:110,pr:55,inci:'Aqua, Poloxamer 184, Disodium Cocoamphodiacetate, Glycerin'},
{id:'sh',n:'شامبو',k:'pump',cat:'h',c:'#c9d8f0',cc:'#3F2B4E',w:46,h:110,pr:48,inci:'Aqua, Sodium Laureth Sulfate, Cocamidopropyl Betaine, Parfum'},
{id:'co',n:'بلسم',k:'tube',cat:'h',c:'#e8c8d6',cc:'#8a4f6b',w:44,h:100,pr:48,inci:'Aqua, Cetearyl Alcohol, Behentrimonium Chloride, Parfum'},
{id:'ho',n:'زيت شعر',k:'spray',cat:'h',c:'#f0d9a8',cc:'#3F2B4E',w:38,h:84,pr:70,inci:'Argania Spinosa Kernel Oil, Cyclopentasiloxane, Dimethiconol'},
{id:'bl',n:'لوشن جسم',k:'pump',cat:'b',c:'#f6efe4',cc:'#6E724F',w:50,h:114,pr:55,inci:'Aqua, Glycerin, Paraffinum Liquidum, Cetyl Alcohol, Parfum'},
{id:'bs',n:'مقشّر جسم',k:'jar',cat:'b',c:'#e7c3b3',cc:'#a05a45',w:64,h:44,pr:65,inci:'Sucrose, Glycine Soja Oil, Butyrospermum Parkii Butter, Parfum'},
{id:'hd',n:'كريم يدين',k:'tube',cat:'b',c:'#d9e6c3',cc:'#6E724F',w:36,h:80,pr:35,inci:''}];
const BY=Object.fromEntries(GP.map(p=>[p.id,p]));
const ORDER=['sh','cl1','re','hc','n1','sp1','mu','vc','bs','ex','tn','bl','n2','cl2','ml','bp','ho','fo','mk','sp2','co','hd'];
const KN={pump:'عبوة بمضخة',drop:'قطّارة',tube:'أنبوب',jar:'علبة',tall:'زجاجة',spray:'بخّاخ'};
const TY={c:'تعارض',d:'مكرر',f:'قد لا يناسب',u:'غير معروف'};
const SKIN={oily:'دهنية',dry:'جافة',combo:'مختلطة',sens:'حساسة',idk:'ما أدري'};
const SC=['','الرف','السؤال','الفحص','القرار','النتيجة'];
const ICON={
c:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 2.5 20.5h19L12 3.5Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 10v4.5M12 17.6v.1" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
d:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="8" width="11" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.3"/><rect x="10" y="3" width="11" height="13" rx="2.5" fill="currentColor"/></svg>',
f:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c4 5 6.5 8.4 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 11.4 8 8 12 3Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>',
u:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 9.2a3 3 0 1 1 4.4 2.6c-.9.5-1.4 1.2-1.4 2.3M12 17.8v.1" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'};
const rich=s=>String(s).split(/([A-Za-z][A-Za-z0-9\/%.\-]*(?: [A-Za-z][A-Za-z0-9\/%.\-]*)*)/).map((x,i)=>i%2?`<span class="lat" lang="en">${esc(x)}</span>`:esc(x)).join('');
const nP=n=>n===0?'لا منتجات':n===1?'منتج واحد':n===2?'منتجان':n<=10?`${n} منتجات`:`${n} منتجًا`;
const nF=n=>n===1?'نتيجة واحدة':n===2?'نتيجتان':n<=10?`${n} نتائج`:`${n} نتيجة`;
const say=t=>{const s=$('#gsr');s.textContent='';setTimeout(()=>s.textContent=t,60)};
const st={scene:0,guess:[],skin:null,removed:new Map(),kept:new Set(),scanned:false,badges:false,flip:null,txt:false,ret:false};
const FIT={
oily:{p:['hc'],ti:'كريم مغذٍّ بالزيوت، وبشرة دهنية',bo:'قوامه ثقيل وفيه زبدة وزيوت، وقد يكون أثقل مما تحتاجه البشرة الدهنية.'},
combo:{p:['hc'],ti:'كريم مغذٍّ بالزيوت، وبشرة مختلطة',bo:'قد يكون ثقيلًا على المناطق الدهنية من الوجه.'},
dry:{p:['mk'],ti:'ماسك طين، وبشرة جافة',bo:'الطين (Kaolin وBentonite) يمتص الزيوت، وقد يزيد الجفاف في البشرة الجافة.'},
sens:{p:['tn'],ti:'تونر فيه عطر، وبشرة حساسة',bo:'فيه عطر (Parfum)، والعطر قد يزعج البشرة الحساسة.'},
idk:{p:[],ti:'الملاءمة: ما نقدر نحكم',bo:'بدون نوع البشرة ما نعرف وش يناسب، فما نحكم على أي منتج. هذا مقصود: نقص المعلومة يمنع الحكم.',idk:1}};
function finds(){
  const aad='الأكاديمية الأمريكية للأمراض الجلدية (AAD)';
  const fit=FIT[st.skin||'idk'];
  return [
  {id:'f1',t:'c',p:['re','ex'],ti:'سيروم ريتينول + مقشّر AHA/BHA',bo:'وجودهما في الروتين نفسه قد يزيد الجفاف والتهيّج.',src:aad,lv:'موثّق',lc:'ok'},
  {id:'f2',t:'c',p:['bp','ex'],ti:'جل بنزويل بيروكسيد + مقشّر AHA/BHA',bo:'وجودهما في الروتين نفسه قد يزيد الجفاف والتهيّج.',src:aad,lv:'موثّق',lc:'ok'},
  {id:'f3',t:'c',p:['re','bp'],ti:'سيروم ريتينول + جل بنزويل بيروكسيد',bo:'قد يزيد التهيّج. بعض المصادر تنصح بالفصل بينهما، وبعضها ما يرى ذلك ضروريًا.',src:'المصادر مختلفة',lv:'مع اختلاف بين المصادر',lc:'mix'},
  {id:'f4',t:'d',p:['cl1','cl2'],ti:'غسول لطيف، مرتين',bo:'نفس المنتج مرتين على الرف. عبوة وحدة تكفي حتى تخلص.',src:'قائمتا المكوّنات متطابقتان',price:1},
  {id:'f5',t:'d',p:['n1','n2'],ti:'سيروما نياسيناميد من علامتين',bo:'المادة الفعّالة نفسها (Niacinamide) والوظيفة نفسها. يكفي واحد، والثاني توفير.',src:'مقارنة المكوّنات الفعّالة',price:1},
  {id:'f6',t:'d',p:['sp1','sp2'],ti:'واقيا شمس للوجه',bo:'فيهما فلتر الشمس نفسه (Homosalate) والوظيفة نفسها. يكفي واحد.',src:'مقارنة المكوّنات الفعّالة',price:1},
  {id:'f7',t:'f',p:fit.p,ti:fit.ti,bo:fit.bo,idk:fit.idk,src:fit.idk?'':'إرشاد عام عن أنواع البشرة',lv:fit.idk?'':'توضيحي',lc:'ill',tl:fit.idk?'الملاءمة':''},
  {id:'f8',t:'u',p:['hd'],ti:'كريم يدين بلا قائمة مكوّنات',bo:'ما عندنا مكوّناته، فما نقدر نفحصه. وهذا ما يعني أنه سيئ، ولا أنه سليم.',src:'لا توجد بيانات مكوّنات'}];
}
function fstat(f){
  const mine=f.p.filter(p=>st.removed.get(p)===f.id);if(mine.length)return{s:'rm',x:mine};
  const other=f.p.filter(p=>st.removed.has(p));if(other.length)return{s:'auto',x:other};
  if(st.kept.has(f.id))return{s:'kept'};return{s:'open'};
}
function pflags(){
  const fl={};if(!st.scanned)return fl;
  finds().forEach(f=>{const s=fstat(f).s;if(s==='open'||s==='kept')f.p.forEach(p=>{fl[p]=fl[p]||[];if(!fl[p].includes(f.t))fl[p].push(f.t)})});
  return fl;
}
const per=()=>innerWidth>=861?11:innerWidth>=340?8:6;
const ORD=['الأول','الثاني','الثالث','الرابع','الخامس'];
function rows(){
  /* every product keeps its place; a removed one leaves an outline, so the shelf shows what was decided */
  const n=per(),R=[];for(let i=0;i<ORDER.length;i+=n)R.push(['الرف '+ORD[R.length],ORDER.slice(i,i+n)]);return R;
}
const shape=p=>`--c:${p.c};--cc:${p.cc};--w:${p.w};--h:${p.h}`;
function prod(id,fl){
  const p=BY[id];
  if(st.removed.has(id))return `<li class="gone"><span class="gp k-${p.k}" style="${shape(p)}"><span class="sh" aria-hidden="true"><span class="cp"></span><span class="bd"></span></span><span class="tg"><span class="sr">أُزيل من الرف: </span>${rich(p.n)}</span></span></li>`;
  const lab=`${p.n}، ${KN[p.k]}${fl.length?'. '+fl.map(t=>TY[t]).join('، '):''}`;
  return `<li><button class="gp k-${p.k}${st.flip===id?' flip':''}${st.scene===1&&st.guess.includes(id)?' pick':''}" data-id="${id}" aria-label="${esc(lab)}" aria-controls="inci" ${st.scene===1?` aria-pressed="${st.guess.includes(id)}"`:""} style="${shape(p)}"><span class="sh" aria-hidden="true"><span class="cp"></span><span class="bd"><span class="fr"></span><span class="bk">${esc(p.inci||'—')}</span></span>${fl.length?`<span class="bdg">${fl.map(t=>`<i class="b t-${t}${st.badges?' on':''}">${ICON[t]}</i>`).join('')}</span>`:''}</span><span class="tg" aria-hidden="true">${rich(p.n)}<span class="kd"> · ${KN[p.k]}</span></span><span class="chp" aria-hidden="true">${fl.map(t=>`<span class="c-${t}">${TY[t]}</span>`).join('')}</span></button></li>`;
}
function render(){
  const fl=pflags(),vis=st.txt||mq.matches;
  SHV.innerHTML=rows().map(([n,ids],i)=>`<div class="shl"><h3 class="${vis?'':'sr'}" id="gsh${i}">${esc(n)}</h3><ul aria-labelledby="gsh${i}">${ids.map(id=>prod(id,fl[id]||[])).join('')}</ul></div>`).join('');
  SHV.querySelectorAll('.gp').forEach(b=>{b.onclick=()=>{if(st.scene===1)pick(b);else flip(b)};b.onkeydown=e=>{const d=e.key==='ArrowLeft'?1:e.key==='ArrowRight'?-1:0;if(!d)return;const bs=[...b.closest('ul').querySelectorAll('.gp')],i=bs.indexOf(b),n=bs[i+d];if(n){e.preventDefault();n.focus()}}});
}
function flip(b){
  const id=b.dataset.id,p=BY[id],was=st.flip===id;
  SHV.querySelectorAll('.gp.flip').forEach(x=>x.classList.remove('flip'));
  st.flip=was?null:id;if(!was)b.classList.add('flip');
  $('#inci').innerHTML=`<b>مكوّنات ${rich(p.n)}</b>`+(p.inci?`<span class="lt" lang="en">${esc(p.inci)}</span>`:'<span>ما عندنا قائمة مكوّنات لهذا المنتج.</span>');
}
/* the purpose: guess two products that clash, then reach a shelf with no clash and no duplicate */
const GUESS_HINT='اختيار منتجين يضعهما في الخانتين، ومكوّناتهما تظهر تحت الرف.';
const GUESS_FULL='أسماء علمية بالإنجليزي، وأغلب الناس ما يعرفون وش تسوي. خُزامى تكشف الجواب بعد سؤال واحد.';
function pick(b){
  const id=b.dataset.id,i=st.guess.indexOf(id);
  if(i>=0){st.guess.splice(i,1);if(st.flip===id)flip(b)}
  else{if(st.guess.length===2)st.guess.pop();st.guess.push(id);if(st.flip!==id)flip(b)}
  SHV.querySelectorAll('.gp[data-id]').forEach(x=>{const on=st.guess.includes(x.dataset.id);x.classList.toggle('pick',on);x.setAttribute('aria-pressed',on)});
  const full=st.guess.length===2;
  $('#ip').textContent=full?GUESS_FULL:GUESS_HINT;guessBox();
  say(full?`التخمين: ${st.guess.map(g=>BY[g].n).join(' و')}. ${GUESS_FULL}`:st.guess.length?`في التخمين: ${BY[st.guess[0]].n}. يبقى منتج واحد.`:'التخمين فارغ.');
}
function verdict(){
  if(st.guess.length<2)return null;
  const has=t=>finds().find(f=>f.t===t&&f.p.length===2&&f.p.every(p=>st.guess.includes(p))),c=has('c'),d=has('d');
  if(c)return{k:'c',h:'صح، هذي ما تجتمع مع بعض',b:c.bo,s:c.src};
  if(d)return{k:'d',h:'قريب: هذي مكررة، مو متعارضة',b:d.bo,s:d.src};
  return{k:'',h:'التعارض في منتجات ثانية',b:'ما طلع بين هذين المنتجين تعارض في قواعد خُزامى. المتعارضة عليها العلامة الصفراء.',s:''};
}
function guessBox(){
  const G=$('#gguess'),v=st.scene===4?verdict():null;
  G.hidden=!(st.scene===1||v);if(G.hidden){G.innerHTML='';return}
  const slot=id=>{const p=BY[id];return p?`<span class="slot on"><span class="gp k-${p.k}" style="${shape(p)}"><span class="sh"><span class="cp"></span><span class="bd"><span class="fr"></span></span></span></span><small>${rich(p.n)}</small></span>`:'<span class="slot"><b>؟</b><small>منتج</small></span>'};
  G.className='gguess'+(v?' v v-'+(v.k||'n'):'');
  G.innerHTML=`<div class="slots" aria-hidden="true">${slot(st.guess[0])}<i>+</i>${slot(st.guess[1])}</div>`+(v?`<div class="gwhy"><p class="sr">التخمين: ${st.guess.map(g=>BY[g].n).join(' و')}.</p><p><b>${rich(v.b)}</b></p>${v.s?`<p><small>المصدر: ${rich(v.s)}</small></p>`:''}</div>`:'');
}
function goalBox(){
  const row=t=>finds().filter(f=>f.t===t).map(f=>st.scanned?fstat(f).s:'open');
  const chip=(t,name)=>{const a=row(t).sort((x,y)=>(x==='open')-(y==='open')||(x==='kept')-(y==='kept')),ok=a.filter(x=>x==='rm'||x==='auto').length,kept=a.filter(x=>x==='kept').length;
    return `<li class="g-${t}${ok===a.length?' full':''}"><i class="b on t-${t}" aria-hidden="true">${ICON[t]}</i><b>${name}</b><span class="dots" aria-hidden="true">${a.map(x=>`<i class="${x==='open'?'':x==='kept'?'k':'y'}"></i>`).join('')}</span><span class="sr">: انحلّ ${ok} من ${a.length}${kept?`، و${kept} باقٍ بعلمك`:''}</span></li>`};
  $('#ggoal').innerHTML=`<p>الهدف: رفّ بلا تعارض ولا تكرار</p><ul>${chip('c','تعارض')}${chip('d','مكرر')}</ul>`;
}
const mq=matchMedia('(max-width:340px)');
const applyTxt=()=>{GST.classList.toggle('txt',st.txt||mq.matches);$('#gtxt').setAttribute('aria-pressed',st.txt);render();};
on(mq,'change',applyTxt);
$('#gtxt').onclick=()=>{st.txt=!st.txt;applyTxt();say(st.txt?'العرض النصّي مفعّل: المنتجات قائمة بأسمائها.':'رجع عرض الرفوف.')};
let bucket=per();on(window,'resize',()=>{if(per()!==bucket){bucket=per();if(st.scene&&!$('#ksheet').classList.contains('on'))render()}});

/* scenes */
function head(n,h,p,focus){
  $('#gprog').innerHTML=`<span>${n} من 5 · ${SC[n]}</span><span aria-hidden="true">${[1,2,3,4,5].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</span>`;
  $('#ih').textContent=h;$('#ip').innerHTML=p;if(focus)$('#ih').focus({preventScroll:false});
}
function go(n,focus=true){
  st.scene=n;const C=$('#gctl');render();guessBox();goalBox();
  if(n===1){head(1,'على الرف منتجات ما تجتمع مع بعض. أي اثنين؟',st.guess.length===2?GUESS_FULL:GUESS_HINT,focus);
    C.innerHTML='<div class="gact"><button class="btn p" id="gn1">التالي: سؤال واحد ←</button></div>';$('#gn1').onclick=()=>go(2)}
  if(n===2){head(2,'سؤال واحد، مثل أسئلة خُزامى','كيف البشرة؟ الجواب يساعد على الحكم وش يناسب. و«ما أدري» جواب مقبول.',focus);
    C.innerHTML=`<div class="qs" role="group" aria-label="نوع البشرة">${Object.entries(SKIN).map(([k,v])=>`<button data-k="${k}" aria-pressed="${st.skin===k}">${v}</button>`).join('')}</div><p class="qn">الجواب يبقى في هذه الصفحة فقط، وما يُحفظ.</p><div class="gact"><button class="btn" id="gb1">→ رجوع</button></div>`;
    C.querySelectorAll('.qs button').forEach(b=>b.onclick=()=>{st.skin=b.dataset.k;if(st.ret){st.ret=false;st.kept.delete('f7');go(4)}else go(3)});
    $('#gb1').onclick=()=>{if(st.ret){st.ret=false;go(4)}else go(1)}}
  if(n===3){head(3,'وقت الفحص',`خُزامى تقرأ مكوّنات كل منتج، وتقارنها ببعض وبجواب «${SKIN[st.skin]}».`,focus);
    C.innerHTML='<div class="gact"><button class="btn" id="gb2">→ رجوع</button><button class="btn p" id="gscan">فحص الرف</button></div>';$('#gscan').onclick=scan;$('#gb2').onclick=()=>go(2)}
  if(n===4){const F=finds(),v=verdict();head(4,v?v.h:`على الرف ${nF(F.length)}`,`${v?`على الرف ${nF(F.length)}، و`:'كل نتيجة معها سببها. '}الضغط على أي نتيجة يوضّح ${v?'سببها و':''}منتجاتها على الرف. القرار لك: إزالة أو إبقاء.`,focus);
    C.innerHTML=flist(F);bindF()}
  if(n===5)summary(focus)
}
function scan(){
  const btn=$('#gscan');if(btn.getAttribute('aria-disabled'))return;btn.setAttribute('aria-disabled','true');
  st.scanned=true;st.badges=false;render();say('جاري فحص الرف…');
  const bs=[...SHV.querySelectorAll('.b')];
  if(calm()||GST.classList.contains('txt')){bs.forEach(b=>b.classList.add('on'));st.badges=true;go(4);return}
  const r=GST.getBoundingClientRect(),bar=$('#gscanbar');bar.style.setProperty('--sw',r.width+'px');bar.classList.remove('go');void bar.offsetWidth;bar.classList.add('go');
  bs.forEach(b=>{const x=b.getBoundingClientRect();setTimeout(()=>b.classList.add('on'),80+(r.right-x.right)/r.width*1100)});
  setTimeout(()=>{st.badges=true;go(4)},1550);
}
function flist(F){
  const leg=['c','d','f','u'].map(t=>`<span><i class="b on t-${t}">${ICON[t]}</i>${TY[t]}</span>`).join('');
  return `<div class="fwrap"><div class="legend" aria-hidden="true">${leg}</div><ul class="fl">${F.map(f=>{
    const s=fstat(f),done=s.s!=='open';
    const nm=ids=>ids.map(i=>BY[i].n).join('، ');
    const txt=s.s==='rm'?`✓ أُزيل: ${nm(s.x)}`:s.s==='auto'?`✓ انحلّ بعد إزالة ${nm(s.x)}`:s.s==='kept'?'✓ أُبقي بعلمك':'بانتظار القرار';
    const undo=(s.s==='rm'||s.s==='kept')?`<button data-u="${f.id}">تراجع</button>`:'';
    return `<li class="${done?'done':''}"><button class="fd" data-f="${f.id}" aria-haspopup="dialog"><i class="b on t-${f.t}" aria-hidden="true">${ICON[f.t]}</i><small class="c-${f.t}">${f.tl||TY[f.t]}${f.lv?' · '+f.lv:''}</small><b>${rich(f.ti)}</b></button><div class="fst"><span>${rich(txt)}</span>${undo}</div></li>`}).join('')}</ul></div>
  <div class="gact"><button class="btn p" id="gn5">عرض الرف بعد الفحص ←</button></div>`;
}
function bindF(){
  $$('#gctl .fd').forEach(b=>b.onclick=()=>openF(b.dataset.f));
  $$('#gctl [data-u]').forEach(b=>b.onclick=()=>{const fid=b.dataset.u,back=[...st.removed].filter(([,f])=>f===fid).map(([p])=>BY[p].n);clearF(fid);go(4,false);focusF(fid);say(back.length?`رجع ${back.join(' و')} إلى الرف.`:'أُلغي القرار.')});
  $('#gn5').onclick=()=>go(5);
}
const focusF=fid=>{const b=$(`#gctl .fd[data-f="${fid}"]`);b&&b.focus()};
function clearF(fid){[...st.removed].forEach(([p,f])=>{if(f===fid)st.removed.delete(p)});st.kept.delete(fid)}

/* sheet */
let curF=null;
function openF(fid){
  const f=finds().find(x=>x.id===fid);curF=fid;
  const stc=getComputedStyle(GST);
  GST.classList.toggle('fx',f.p.length>0);SHV.querySelectorAll('.gp').forEach(b=>b.classList.toggle('hl',f.p.includes(b.dataset.id)));
  if(f.p.length){const top=GST.getBoundingClientRect().top;if(top<70||top>innerHeight*.35)GST.scrollIntoView({block:'start',behavior:calm()?'auto':'smooth'})}
  setTimeout(()=>lines(f),calm()?0:350);
  $('#kty').innerHTML=`<i class="b t-${f.t}" aria-hidden="true">${ICON[f.t]}</i><span class="c-${f.t}">${f.tl||TY[f.t]}</span>`;
  $('#ksh').innerHTML=rich(f.ti);$('#kbo').innerHTML=rich(f.bo);
  $('#kmini').innerHTML=f.p.map(p=>`<span>${rich(BY[p].n)}${f.price?`<small>${BY[p].pr} ريال</small>`:''}</span>`).join('');
  $('#ksrc').innerHTML=f.src?`<span>المصدر: ${rich(f.src)}</span>${f.lv?`<span class="lv ${f.lc}">${f.lv}</span>`:''}`:'';
  $('#ksrc').hidden=!f.src;
  let A;
  if(f.idk)A=[['pick','اختيار نوع البشرة'],['keep','لاحقًا']];
  else if(f.p.length===1)A=[['rm:'+f.p[0],'إزالة من الرف'],['keep','إبقاء']];
  else if(f.id==='f4')A=[['rm:cl2','إزالة النسخة الزائدة'],['keep','إبقاء الاثنين']];
  else A=f.p.map(p=>['rm:'+p,'إزالة: '+BY[p].n]).concat([['keep','إبقاء الاثنين']]);
  A.push(['close','إغلاق بدون قرار']);
  $('#kbtn').innerHTML=A.map(([a,l])=>`<button data-a="${a}"${a==='close'?' class="lt2"':''}>${rich(l)}</button>`).join('');
  $$('#kbtn button').forEach(b=>b.onclick=()=>decide(fid,b.dataset.a));
  const k=$('#ksheet');[...document.body.children].forEach(el=>{if(el.id!=='kzlayer'&&el.tagName!=='SCRIPT'&&!el.classList.contains('wj-cursor')){el.inert=true;el.dataset.kzInert='1'}});
  k.hidden=false;requestAnimationFrame(()=>requestAnimationFrame(()=>k.classList.add('on')));$('#kscrim').classList.add('on');
  setTimeout(()=>$('#kbtn button').focus(),calm()?30:420);
}
function lines(f){
  const svg=$('#glines');svg.innerHTML='';if(f.p.length<2||GST.classList.contains('txt'))return;
  const r=GST.getBoundingClientRect(),pts=f.p.map(id=>{const e=SHV.querySelector(`.gp[data-id="${id}"] .bd`);if(!e)return null;const b=e.getBoundingClientRect();return[b.left+b.width/2-r.left,b.top+b.height*.45-r.top]}).filter(Boolean);
  if(pts.length<2)return;const[a,b]=pts,lift=Math.max(50,Math.abs(a[0]-b[0])*.18),cy=Math.min(a[1],b[1])-lift;
  const col=f.t==='c'?'var(--warn)':f.t==='d'?'var(--sky)':'var(--vio2)';
  svg.innerHTML=`<path d="M${a[0]} ${a[1]} Q${(a[0]+b[0])/2} ${cy} ${b[0]} ${b[1]}" stroke="${col}"/>`;
  const p=svg.firstChild;p.style.setProperty('--len',Math.ceil(p.getTotalLength())+1);
}
function closeSheet(after){
  const k=$('#ksheet');k.classList.remove('on');$('#kscrim').classList.remove('on');
  document.querySelectorAll('[data-kz-inert]').forEach(el=>{el.inert=false;delete el.dataset.kzInert});
  GST.classList.remove('fx');SHV.querySelectorAll('.hl').forEach(b=>b.classList.remove('hl'));$('#glines').innerHTML='';
  setTimeout(()=>{k.hidden=true},calm()?0:500);
  if(after)after();else focusF(curF);
}
function decide(fid,a){
  if(a==='close'){closeSheet();return}
  if(a==='pick'){closeSheet(()=>{st.ret=true;go(2)});return}
  clearF(fid);
  if(a==='keep'){st.kept.add(fid);closeSheet(()=>{go(4,false);focusF(fid);say('أُبقي بعلمك. القرار لك.')});return}
  const pid=a.slice(3),el=SHV.querySelector(`.gp[data-id="${pid}"]`);
  closeSheet(()=>{
    const done=()=>{st.removed.set(pid,fid);if(st.flip===pid)st.flip=null;go(4,false);focusF(fid);const n=ORDER.filter(id=>!st.removed.has(id)).length;say(`أُزيل ${BY[pid].n} من الرف. على الرف الآن ${nP(n)}.`)};
    if(el&&!calm()&&!GST.classList.contains('txt')){el.classList.add('out');setTimeout(done,680)}else done();
  });
}
$('#kscrim').onclick=()=>closeSheet();
on(window,'keydown',e=>{if(e.key==='Escape'&&$('#ksheet').classList.contains('on'))closeSheet()});

/* the three app screens behind the three steps: [label, index in FE, image, vertical crop %] */
const SAME=[['السؤال',0,'f-question',21],['السبب',1,'f-result',23],['التنبيه',6,'f-conflict',46]];
function summary(focus){
  const live=ORDER.filter(id=>!st.removed.has(id)).length,F=finds();
  const save=[...st.removed].reduce((s,[p,f])=>s+(F.find(x=>x.id===f)?.price?BY[p].pr:0),0);
  const kept=F.filter(f=>f.t==='c'&&fstat(f).s==='kept').length,open=F.filter(f=>fstat(f).s==='open').length;
  const p=st.removed.size?'كل منتج أُزيل كان له سبب مكتوب، وكل منتج بقي، بقي بقرارك.':'ما أُزيل شيء، والقرار لك. خُزامى تعطي السبب، وما تفرض.';
  head(5,st.removed.size?`22 صارت ${live}، وكل منتج راح له سبب`:'الرف بعد خُزامى',p,focus);
  $('#gctl').innerHTML=`<div class="sum">${save?`<div><b>${save} ريال</b><span>توفير من المكرر (أسعار توضيحية)</span></div>`:''}${kept?`<div><b>${kept}</b><span>${kept===1?'تعارض باقٍ بعلمك':kept===2?'تعارضان باقيان بعلمك':'تعارضات باقية بعلمك'}</span></div>`:''}${open?`<div><b>${open}</b><span>${open===1?'نتيجة بدون قرار':open===2?'نتيجتان بدون قرار':'نتائج بدون قرار'}</span></div>`:''}</div>
  <div class="same"><h3>نفس الخطوات داخل التطبيق</h3><ul>${SAME.map(([t,i,img,y])=>`<li><a href="#tour" data-f="${i}"><img src="${IMG}/${img}.webp" alt="" width="720" height="1627" loading="lazy" decoding="async" style="object-position:0 ${y}%"><b>${t}</b></a></li>`).join('')}</ul></div>
  <div class="gact"><button class="btn" id="gb4">→ رجوع للنتائج</button><button class="btn" id="gre">إعادة التجربة</button><button class="btn p" id="gbl">هذا خُزامى ←</button></div>`;
  $$('#gctl .same a').forEach(a=>a.onclick=()=>{const t=$('#ftabs-'+a.dataset.f);t&&t.click()});$('#gb4').onclick=()=>go(4);$('#gre').onclick=restart;$('#gbl').onclick=bloom;
}
function restart(){Object.assign(st,{guess:[],skin:null,scanned:false,badges:false,flip:null,ret:false});st.removed.clear();st.kept.clear();$('#inci').innerHTML='<span>مكوّنات أي منتج تظهر هنا عند الضغط عليه.</span>';go(1)}
function bloom(){
  const b=$('#bloom'),h=$('#time-h');
  if(calm()){h.scrollIntoView();h.focus({preventScroll:true});return}
  b.classList.add('on');setTimeout(()=>{$('#time').scrollIntoView({behavior:'auto'});h.focus({preventScroll:true});setTimeout(()=>b.classList.remove('on'),300)},1700);
}

let endRain=null;
/* calm toggle (synced with the a11y section toggle) */
function setCalm(on){KZ.classList.toggle('calm',on);LAYER.classList.toggle('calm',on);$$('[data-c=calm],#gcalm').forEach(b=>b.setAttribute('aria-pressed',on));if(on&&endRain)endRain()}
if(matchMedia('(prefers-reduced-motion: reduce)').matches)setCalm(true);
$('#gcalm').onclick=()=>setCalm($('#gcalm').getAttribute('aria-pressed')!=='true');

/* ingredient rain */
function rain(){
  const R=$('#rain'),cv=$('#rcv'),ctx=cv.getContext('2d'),cap=$('#rcap'),M=$('#gmain');
  R.hidden=false;M.classList.add('wait');
  const dpr=Math.min(2,devicePixelRatio||1),rc=GAME.getBoundingClientRect(),bar=GAME.querySelector('.gbar').getBoundingClientRect(),top=bar.bottom-rc.top+10,W=rc.width,H=Math.max(280,Math.min(rc.height-top,innerHeight-Math.max(0,rc.top)-top));
  R.style.setProperty('--rain-top',top+'px');
  R.style.height=H+'px';cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.direction='ltr';ctx.textAlign='left';
  const cs=getComputedStyle(KZ),C=[cs.getPropertyValue('--sky').trim(),cs.getPropertyValue('--vio').trim(),cs.getPropertyValue('--ink2').trim()];
  const EX=['Phenoxyethanol','Ethylhexylglycerin','Tocopheryl Acetate','Sodium Benzoate','Xanthan Gum','Disodium EDTA','Citric Acid','Caprylyl Glycol','Hydroxyacetophenone','Polysorbate 20','Cetyl Alcohol','Glyceryl Stearate','Hyaluronic Acid','Potassium Sorbate','Allantoin','Panthenol','Sodium PCA','Lactic Acid','Mandelic Acid','Adapalene','Azelaic Acid','Centella Asiatica Extract','Madecassoside','Peptides','Urea','Bakuchiol','Propanediol','Stearic Acid','Isopropyl Myristate','Dimethicone'];
  const WD=[...new Set(GP.flatMap(p=>p.inci?p.inci.split(', '):[]).concat(EX))];
  const BIN=5,hm=new Float32Array(Math.ceil(W/BIN)+2),N=Math.round(Math.min(260,Math.max(70,W*H/5500))),G=2600;
  const ws=[];
  for(let i=0;i<N;i++){const t=WD[(Math.random()*WD.length)|0],fs=11+Math.random()*Math.random()*16;ctx.font=`600 ${fs}px "IBM Plex Sans","IBM Plex Sans Arabic",sans-serif`;const w=ctx.measureText(t).width,x=0;ws.push({t,fs,w,x,y:-fs*2,v:0,d:Math.pow(i/N,.8)*1300,on:false,col:C[(Math.random()*2.3)|0],a:.45+Math.random()*.55,r:(Math.random()-.5)*.16})}
  let t0=null,raf=0,over=false;
  let last=0;const fr=ts=>{if(over)return;t0=t0||ts;const t=ts-t0,dt=Math.min(.05,last?(ts-last)/1000:1/60);last=ts;ctx.clearRect(0,0,W,H);
    /* Shortened 2026-12-14 (4.3 s → 3.0 s): the game stays hidden until the intro ends, which put mobile LCP above 4 s. */
    const fade=t<2400?1:Math.max(0,1-(t-2400)/600),drift=t<2400?0:(t-2400)*.05;
    for(const o of ws){if(t<o.d)continue;const h=o.fs*1.15;if(!o.st){o.st=1;let best=1e9;for(let k=0;k<4;k++){const x=Math.random()*Math.max(1,W-o.w),a=Math.floor(x/BIN),b=Math.ceil((x+o.w)/BIN);let m=0;for(let j=a;j<=b;j++)m=Math.max(m,hm[j]);if(m<best){best=m;o.x=x}}if(best>H*.5)o.dead=1}if(o.dead)continue;
      if(!o.on){o.v+=G*dt;o.y+=o.v*dt;const a=Math.floor(o.x/BIN),b=Math.ceil((o.x+o.w)/BIN);let m=0;for(let j=a;j<=b;j++)m=Math.max(m,hm[j]);const fl=H-m-h;if(o.y>=fl){o.on=true;if(o.y-fl<=h){o.y=fl;for(let j=a;j<=b;j++)hm[j]=Math.min(H*.6,H-o.y)}}}
      ctx.globalAlpha=o.a*fade;ctx.fillStyle=o.col;ctx.font=`600 ${o.fs}px "IBM Plex Sans","IBM Plex Sans Arabic",sans-serif`;ctx.save();ctx.translate(o.x,o.y+o.fs*.9-drift*(o.fs/14));ctx.rotate(o.on?o.r:0);ctx.fillText(o.t,0,0);ctx.restore()}
    if(t>400)cap.classList.add('on');if(t>2400)R.classList.add('out');
    if(t>=3000)return endRain();raf=requestAnimationFrame(fr)};
  raf=requestAnimationFrame(fr);
  const stop=e=>{if(e.type==='keydown'&&['Shift','Control','Alt','Meta'].includes(e.key))return;endRain()};
  endRain=()=>{if(over)return;over=true;cancelAnimationFrame(raf);R.hidden=true;M.classList.remove('wait');window.removeEventListener('keydown',stop,true);GAME.removeEventListener('pointerdown',stop);endRain=null};
  on(window,'keydown',stop,true);GAME.addEventListener('pointerdown',stop);
}
applyTxt();go(1,false);
/* The game comes after the explanation, so its short opening runs once, when the visitor reaches it. */
const rio=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;rio.disconnect();if(!calm()&&st.scene===1)rain()},{rootMargin:'0px 0px -65% 0px'});rio.observe(GAME);ac.signal.addEventListener('abort',()=>rio.disconnect());
ac.signal.addEventListener('abort',()=>{if(endRain)endRain()});

/* scroll: reveal, counters, bars, chapters */
const count=el=>{const t=+el.dataset.n;if(calm()){el.textContent=t.toLocaleString('en-US');return}let s=null;const step=ts=>{s=s||ts;const p=Math.min(1,(ts-s)/1100);el.textContent=Math.round(t*(1-(1-p)**3)).toLocaleString('en-US');if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('in');t.querySelectorAll('[data-n]').forEach(count);t.querySelectorAll('[data-w]').forEach(i=>i.style.width=i.dataset.w+'%');io.unobserve(t)}),{threshold:.15});
$$('.rv,#nums,.cnt,#fgrp,#cl').forEach(e=>io.observe(e));
const secs=[...KZ.querySelectorAll('section[id]')],links=$$('#chap a');
const onScroll=()=>{const h=document.documentElement;$('#bar').style.width=Math.max(0,Math.min(100,(h.scrollTop-KZ.offsetTop)/(KZ.offsetHeight-h.clientHeight)*100))+'%';let cur='';secs.forEach(s=>{if(s.getBoundingClientRect().top<230)cur=s.id});links.forEach(a=>{const on=a.hash==='#'+cur;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})};
on(window,'scroll',onScroll,{passive:true});onScroll();

}
