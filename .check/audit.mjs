import { chromium } from "playwright";
import sharp from "sharp";
import fs from "node:fs";
const BASE="http://localhost:4321";
const [,, shard="0", total="1"]=process.argv;
const OUT="out/"+(process.env.SIDE||"after"); fs.mkdirSync(OUT,{recursive:true});
const slugs=["","about","work","services","contact","cv","privacy","404","work/siraj","work/khuzama","work/arcadea","work/wejdan-studio","work/mental-health-platforms","work/mishkat","work/nusuk-accessibility","work/masar","work/vui","work/wraf"];
const only=(process.env.ONLY||"").split(",").filter(Boolean);
const jobs=[];
for(const s of slugs) for(const l of ["ar","en"]) for(const w of [1440,390]) for(const t of ["dark","light","auto"]) {
  if(t==="auto"&&(w!==1440||l!=="ar"))continue;
  if(only.length && !only.includes(s||"home")) continue;
  jobs.push({s,l,w,t});
}
const mine=jobs.filter((_,i)=>i%(+total)===+shard);
const lin=c=>{c/=255;return c<=.03928?c/12.92:((c+.055)/1.055)**2.4};
const L=p=>.2126*lin(p[0])+.7152*lin(p[1])+.0722*lin(p[2]);
const cr=(a,b)=>{const x=L(a),y=L(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const raw=async b=>{const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});return {d:data,w:info.width,h:info.height}};
const px=(im,x,y)=>{x=Math.max(0,Math.min(im.w-1,Math.round(x)));y=Math.max(0,Math.min(im.h-1,Math.round(y)));const i=(y*im.w+x)*3;return [im.d[i],im.d[i+1],im.d[i+2]]};
const HIDE=`*,*::before,*::after,::placeholder{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;-webkit-text-stroke-color:transparent!important;text-decoration-color:transparent!important;caret-color:transparent!important;transition:none!important} svg text,svg tspan{fill:transparent!important;stroke:transparent!important} .__clip{background-image:none!important}`;
// in-page helpers
const INIT=()=>{
  const cv=document.createElement("canvas");cv.width=cv.height=1;const cx=cv.getContext("2d",{willReadFrequently:true});
  const rgba=c=>{cx.clearRect(0,0,1,1);cx.fillStyle="#000";cx.fillStyle=c;cx.fillRect(0,0,1,1);const d=cx.getImageData(0,0,1,1).data;return [d[0],d[1],d[2],d[3]/255]};
  const sel=e=>{let a=[];for(let n=e,i=0;n&&n.nodeType===1&&i<4&&n!==document.body;n=n.parentElement,i++){let c=(typeof n.className==="string"?n.className:n.getAttribute("class")||"").trim().split(/\s+/).filter(x=>x&&!/^astro-/.test(x)&&!/[:\[\]]/.test(x)).slice(0,2).join(".");a.unshift(n.tagName.toLowerCase()+(n.id?"#"+n.id:"")+(c?"."+c:""));}return a.join(">")};
  const opac=e=>{let o=1;for(let n=e;n&&n.nodeType===1;n=n.parentElement)o*=+getComputedStyle(n).opacity;return o};
  const vis=e=>{for(let n=e;n&&n.nodeType===1;n=n.parentElement){const c=getComputedStyle(n);if(c.display==="none"||c.visibility==="hidden")return false}return true};
  const clip=(e,r)=>{let b={l:Math.max(0,r.left),t:Math.max(0,r.top),r:Math.min(innerWidth,r.right),b:Math.min(innerHeight,r.bottom)};for(let n=e;n&&n!==document.documentElement&&n!==document.body&&n.nodeType===1;n=n.parentElement){const c=getComputedStyle(n);const X=c.overflowX!=="visible"||c.clipPath!=="none",Y=c.overflowY!=="visible"||c.clipPath!=="none";if(X||Y){const q=n.getBoundingClientRect();if(X){b.l=Math.max(b.l,q.left);b.r=Math.min(b.r,q.right)}if(Y){b.t=Math.max(b.t,q.top);b.b=Math.min(b.b,q.bottom)}}}return b};
  window.__q={rgba,sel,opac,vis,clip};
  window.__collect=(root)=>{
    const out=[];const w=document.createTreeWalker(root||document.body,NodeFilter.SHOW_TEXT);
    const push=(e,rects,txt,cs,extra)=>{for(const r of rects){if(r.width<2||r.height<4)continue;const b=clip(e,r);if(b.r-b.l<Math.min(6,r.width*.5)||b.b-b.t<r.height*.6)continue;
      const mx=(b.l+b.r)/2,my=(b.t+b.b)/2;const top=document.elementsFromPoint(mx,my);const t0=top.find(x=>getComputedStyle(x).pointerEvents!=="none")||top[0];
      let ok=!t0||e.contains(t0)||t0.contains(e)||e.closest("svg")!=null||getComputedStyle(e).pointerEvents==="none";
      if(!ok)continue;
      const svgT=e.namespaceURI.includes("svg");
      const col=svgT?cs.fill:(cs.webkitTextFillColor||cs.color);
      let cl=false;const tr=rgba(cs.webkitTextFillColor||cs.color)[3]<.05;for(let n=e,i=0;n&&i<4&&n.nodeType===1&&(i===0||tr);n=n.parentElement,i++){const q=getComputedStyle(n);if((q.webkitBackgroundClip||q.backgroundClip||"").includes("text")){cl=true;n.classList.add("__clip");break}}
      let o=opac(e)*(svgT?+cs.fillOpacity:1);let k=1;if(svgT){try{k=Math.abs(e.getScreenCTM().a)||1}catch{}}
      const fs=parseFloat(cs.fontSize)*k;
      out.push({x:b.l,y:b.t,w:b.r-b.l,h:b.b-b.t,c:cl?[0,0,0,1]:rgba(col),o,fs,fw:+cs.fontWeight||400,s:sel(e),t:txt.trim().replace(/\s+/g," ").slice(0,60),cl,key:Math.round(r.left+scrollX)+","+Math.round(r.top+scrollY)+","+txt.trim().slice(0,12),hid:!!e.closest('[aria-hidden="true"]'),dis:!!e.closest(':disabled,[aria-disabled="true"]'),...extra});}};
    for(let n;n=w.nextNode();){const e=n.parentElement;if(!e||!n.data.trim()||/^(SCRIPT|STYLE|NOSCRIPT|TITLE|DESC|OPTION)$/i.test(e.tagName))continue;if(!vis(e)||e.closest(".sr-only,.visually-hidden,.skip-link"))continue;if(e.checkVisibility&&!e.checkVisibility())continue;
      const g=document.createRange();g.selectNodeContents(n);push(e,[...g.getClientRects()],n.data,getComputedStyle(e),{});}
    for(const e of document.querySelectorAll("input,textarea,select")){if(!vis(e)||/hidden|radio|checkbox|range|submit|button/.test(e.type||""))continue;const r=e.getBoundingClientRect();const ph=!e.value&&e.placeholder;const cs=getComputedStyle(e,ph?"::placeholder":null);push(e,[{left:r.left+8,right:r.right-8,top:r.top+r.height*.3,bottom:r.top+r.height*.7,width:r.width-16,height:r.height*.4}],(ph?"[placeholder] "+e.placeholder:"[value] "+(e.value||e.name)),{...{fontSize:cs.fontSize,fontWeight:cs.fontWeight,color:cs.color,webkitTextFillColor:cs.color,backgroundClip:""},},{});}
    // ::before/::after text content
    return out;
  };
  window.__ui=()=>{const out=[];
    for(const e of document.querySelectorAll('input,select,textarea,[role="switch"],[role="checkbox"],[role="radio"],[role="slider"],button,a[href],summary,[role="tab"],[tabindex="0"]')){
      if(!vis(e)||e.closest(".skip-link,.wj-cursor"))continue;const r=e.getBoundingClientRect();if(r.width<6||r.height<6)continue;const b=clip(e,r);if(b.r-b.l<r.width*.95||b.b-b.t<r.height*.95)continue;
      const mx=(b.l+b.r)/2,my=(b.t+b.b)/2;const t0=document.elementFromPoint(mx,my);if(t0&&!(e.contains(t0)||t0.contains(e)))continue;
      const cs=getComputedStyle(e);const hasTxt=(e.innerText||"").trim().length>0;
      const svg=[...e.querySelectorAll("svg")].filter(s=>vis(s)&&s.getBoundingClientRect().width>5).map(s=>{const q=s.getBoundingClientRect();return [q.left,q.top,q.width,q.height,opac(s)]});
      const bw=parseFloat(cs.borderTopWidth)||0,bb=parseFloat(cs.borderBottomWidth)||0;
      out.push({k:/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName)?"field":e.getAttribute("role")||e.tagName.toLowerCase(),ty:e.type||"",x:r.left,y:r.top,w:r.width,h:r.height,bw,bb,bc:rgba(cs.borderTopColor),bbc:rgba(cs.borderBottomColor),bg:rgba(cs.backgroundColor),hasTxt,svg,s:sel(e),t:(e.getAttribute("aria-label")||e.innerText||"").trim().slice(0,40),dis:e.disabled||e.getAttribute("aria-disabled")==="true",o:opac(e),key:sel(e)+Math.round(r.left+scrollX)+","+Math.round(r.top+scrollY)});
    }return out};
  window.__gfx=()=>{const out=[];for(const s of document.querySelectorAll('svg')){if(!vis(s)||s.closest('.wj-cursor'))continue;const meaningful=!s.closest('[aria-hidden="true"]');if(!meaningful)continue;const q=s.getBoundingClientRect();if(q.bottom<0||q.top>innerHeight||q.width<8)continue;for(const e of s.querySelectorAll("path,line,polyline,circle,rect,ellipse,polygon")){if(!vis(e))continue;const r=e.getBoundingClientRect();if(r.width+r.height<8||r.bottom<0||r.top>innerHeight)continue;const cs=getComputedStyle(e);out.push({s:sel(e),f:cs.fill,st:cs.stroke,sw:cs.strokeWidth,o:opac(e)})}}return out};
};
const measure=(items,bg,sh,seen,acc)=>{for(const i of items){if(seen.has(i.key))continue;seen.add(i.key);
  if(i.o<.02)continue;
  const pts=[];const nx=Math.min(24,Math.max(4,Math.round(i.w/6))),ny=5;
  for(let a=0;a<nx;a++)for(let b=0;b<ny;b++){const x=i.x+i.w*(a+.5)/nx,y=i.y+i.h*(b+.5)/ny;pts.push([x,y,px(bg,x,y)])}
  let fg=i.c.slice(0,3),al=i.c[3]*i.o,rs;
  if(i.cl){ // gradient text: strongest pixels
    let best=[];for(let x=i.x;x<i.x+i.w;x+=1)for(let y=i.y;y<i.y+i.h;y+=1){const p=px(sh,x,y),q=px(bg,x,y);best.push(cr(p,q))}best.sort((a,b)=>b-a);const r=best[Math.floor(best.length*.06)]||21;rs=[r,r,r];fg=[0,0,0];}
  else rs=pts.map(([x,y,p])=>{const f=[0,1,2].map(k=>fg[k]*al+p[k]*(1-al));return cr(f,p)}).sort((a,b)=>a-b);
  const lo=rs[Math.floor(rs.length*.1)],mid=rs[Math.floor(rs.length*.5)];
  const big=i.fs>=24||(i.fs>=18.66&&i.fw>=700);const need=big?3:4.5;
  const m=pts[Math.floor(pts.length/2)][2];
  acc.n++; if(lo<need-.02)acc.fails.push({s:i.s,t:i.t,lo:+lo.toFixed(2),mid:+mid.toFixed(2),need,fs:+i.fs.toFixed(1),fw:i.fw,fg:fg.map(Math.round).join(","),al:+al.toFixed(2),bg:m.join(","),hid:i.hid,dis:i.dis,cl:i.cl,st:acc.state,box:[i.x,i.y,i.w,i.h].map(Math.round),scr:acc.scr});
}};
const ring=(im,i,off)=>{const ps=[];for(let a=0;a<=20;a++){ps.push(px(im,i.x+i.w*a/20,i.y+off),px(im,i.x+i.w*a/20,i.y+i.h-1-off));}for(let a=1;a<8;a++)ps.push(px(im,i.x+off,i.y+i.h*a/8),px(im,i.x+i.w-1-off,i.y+i.h*a/8));return ps};
const med=a=>a.sort((x,y)=>x-y)[Math.floor(a.length/2)];
async function shot(p){return raw(await p.screenshot({animations:"disabled",caret:"hide",scale:"css"}))}
async function scan(p,acc,seen,uiSeen,opts={}){
  const items=await p.evaluate(()=>__collect());const ui=opts.ui===false?[]:await p.evaluate(()=>__ui());
  const sh=await shot(p);
  const h=await p.addStyleTag({content:HIDE});
  await p.evaluate(()=>{});
  const bg=await shot(p);
  await h.evaluate(e=>e.remove());
  measure(items,bg,sh,seen,acc);
  for(const u of ui){if(uiSeen.has(u.key))continue;uiSeen.add(u.key);acc.nui++;
    const inside=med(ring(bg,u,3).map(L)),edge=ring(bg,u,.5),out=ring(bg,{x:u.x-3,y:u.y-3,w:u.w+6,h:u.h+6},0);
    const cE=Math.max(...[0,1,2,3].map(o=>med(ring(bg,{x:u.x-1,y:u.y-1,w:u.w+2,h:u.h+2},o).map((e,k)=>cr(e,out[k]))))),cI=med(ring(bg,u,4).map((e,k)=>cr(e,out[k])));
    const bbest=Math.max(cE,cI);
    let ic=null;if(u.svg.length&&!u.hasTxt){ic=0;for(const [x,y,w,hh] of u.svg){const c=[];for(let a=0;a<w;a+=1)for(let b=0;b<hh;b+=1)c.push(px(sh,x+a,y+b));const base=c[0];const v=c.map(z=>cr(z,base)).sort((a,b)=>b-a);ic=Math.max(ic,v[Math.floor(v.length*.03)]||1)}}
    const custom=/radio|checkbox/.test(u.ty);
    if(((u.k==="field"&&!custom)||/switch|slider/.test(u.k))&&bbest<2.98&&!u.dis)u.o>.05&&acc.ui.push({kind:"field",s:u.s,t:u.t,r:+bbest.toFixed(2),scr:acc.scr,box:[u.x,u.y,u.w,u.h].map(Math.round)});
    if(ic!==null&&ic<2.98&&!u.dis)acc.ui.push({kind:"icon",s:u.s,t:u.t,r:+ic.toFixed(2),scr:acc.scr,box:[u.x,u.y,u.w,u.h].map(Math.round)});
  }
  return {sh,bg};
}
const b=await chromium.launch({channel:"chrome"});
const run=async j=>{
  const t0=Date.now();
  const path=j.s==="404"?(j.l==="ar"?"/404.html":"/en/404/"):(j.l==="ar"?"/":"/en/")+(j.s?j.s+"/":"");
  const ctx=await b.newContext({viewport:{width:j.w,height:900},reducedMotion:"reduce",colorScheme:"light",deviceScaleFactor:1,hasTouch:j.w<500});
  await ctx.route(u=>!u.href.startsWith(BASE),r=>r.abort());
  await ctx.addInitScript(t=>{if(t!=="auto")try{localStorage.setItem("wj-theme",t)}catch{}},j.t);
  const p=await ctx.newPage();p.setDefaultTimeout(4000);const id=`${j.s||"home"}|${j.l}|${j.w}|${j.t}`;const acc={id,n:0,nui:0,fails:[],ui:[],foc:[],hov:[],state:"base",scr:0,err:[]};
  const dead=new Promise(r=>setTimeout(()=>{acc.err.push("TIMEOUT "+acc.state+" "+acc.via);r()},100000));
  const work=(async()=>{try{
    p.on("pageerror",e=>acc.err.push(String(e).slice(0,120)));
    await p.goto(BASE+path,{waitUntil:"load",timeout:20000});await p.evaluate(INIT);
    await p.evaluate(()=>document.querySelectorAll("img").forEach(i=>{i.loading="eager"}));
    await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
    await p.addStyleTag({content:"html{scroll-behavior:auto!important}.wj-cursor{display:none!important}"});
    acc.theme=await p.evaluate(()=>document.documentElement.dataset.theme||"(none)");
    const seen=new Set(),uiSeen=new Set();const H=await p.evaluate(()=>document.documentElement.scrollHeight);acc.H=H;
    acc.over=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    const lum=[];const strips=[];
    for(let y=0;y<H;y+=600){await p.evaluate(v=>scrollTo(0,v),y);await p.waitForTimeout(140);acc.scr=y;const {sh,bg}=await scan(p,acc,seen,uiSeen);let s=0;for(let a=0;a<20;a++)for(let c=0;c<20;c++)s+=L(px(bg,(a+.5)*sh.w/20,(c+.5)*sh.h/20));lum.push(+(s/400).toFixed(2));if(y+900>=H)break}
    acc.lum=lum;
    await p.evaluate(()=>scrollTo(0,0));
    await p.screenshot({path:`${OUT}/full-${id.replace(/[\/|]/g,"_")}.jpg`,fullPage:true,type:"jpeg",quality:55,animations:"disabled",scale:"css"}).catch(()=>{});
    // hover + focus on unique controls
    if(j.w===1440){
      const sigs=await p.evaluate(()=>{const m={};let k=0;for(const e of document.querySelectorAll('a[href],button,summary,input,select,textarea,[role="tab"],[tabindex="0"]')){if(!__q.vis(e)||e.closest(".skip-link")||e.disabled)continue;const r=e.getBoundingClientRect();if(r.width<6)continue;const s=__q.sel(e).replace(/#[\w-]+/g,"");if(m[s])continue;m[s]=1;e.setAttribute("data-ck",k);k++;}return k});
      acc.sigs=sigs;
      for(let k=0;k<Math.min(sigs,70);k++){const el=p.locator(`[data-ck="${k}"]`);
        try{
          await el.evaluate(e=>e.scrollIntoView({block:"center",behavior:"instant"}));await p.waitForTimeout(50);
          await p.mouse.move(0,0);const box=await el.boundingBox({timeout:500});if(!box||box.y<0||box.y+box.height>900)continue;
          const c={x:Math.max(0,box.x-12),y:Math.max(0,box.y-12)};c.width=Math.min(1440-c.x,box.width+24);c.height=Math.min(900-c.y,box.height+24);
          const info=await el.evaluate(e=>({s:__q.sel(e),t:(e.getAttribute("aria-label")||e.innerText||"").trim().slice(0,40)}));
          const base=await raw(await p.screenshot({clip:c,scale:"css",animations:"disabled",caret:"hide"}));
          await p.keyboard.press("Shift");await el.evaluate(e=>e.focus({focusVisible:true,preventScroll:true}));await p.waitForTimeout(60);
          const f=await raw(await p.screenshot({clip:c,scale:"css",animations:"disabled",caret:"hide"}));
          let ch=0,ok=0;for(let i=0;i<f.d.length;i+=3){const A=[base.d[i],base.d[i+1],base.d[i+2]],B=[f.d[i],f.d[i+1],f.d[i+2]];if(Math.abs(A[0]-B[0])+Math.abs(A[1]-B[1])+Math.abs(A[2]-B[2])>24){ch++;if(cr(A,B)>=2.95)ok++}}
          const per=2*(box.width+box.height);if(ok<per*.8)acc.foc.push({...info,changed:ch,ok,per:Math.round(per)});
          await el.evaluate(e=>e.blur());
          await el.hover({timeout:700,force:true});await p.waitForTimeout(350);
          acc.state="hover";acc.scr=await p.evaluate(()=>scrollY);const n0=acc.fails.length;const it=(await el.evaluate(e=>__collect(e)));
          const sh=await shot(p);const h=await p.addStyleTag({content:HIDE});const bg=await shot(p);await h.evaluate(e=>e.remove());
          const hs=new Set();const a2={n:0,fails:[],state:"hover",scr:acc.scr};measure(it.filter(x=>!/^\[/.test(x.t)),bg,sh,hs,a2);acc.hov.push(...a2.fails);
        }catch(e){acc.err.push("c "+k+" "+String(e).slice(0,60))}
      }
      acc.state="base";
    }
    // press every button once: tabs, accordions, dialogs, chips
    if(j.w===1440||process.env.PRESS){
      await p.mouse.move(0,0);
      const nb=await p.evaluate(()=>{let k=0;for(const e of document.querySelectorAll('main button,main summary,main [role="tab"],main input[type="radio"],main input[type="checkbox"]')){if((e.type==="submit"&&e.form)||e.closest("[data-theme-toggle]"))continue;e.setAttribute("data-pk",k++)}return k});acc.nb=nb;
      acc.state="press";
      const lim=Date.now()+55000;
      if(j.s==="work/siraj"&&j.l==="ar"){for(let i=0;i<9;i++){const ok=await p.evaluate(i=>{try{go(i);document.querySelector("#app").scrollIntoView();return true}catch{return false}},i).catch(()=>false);acc.scenes=(acc.scenes||0)+(ok?1:0);await p.waitForTimeout(700);acc.via="scene"+i;acc.scr=0;const n0=acc.fails.length;await scan(p,acc,seen,uiSeen);for(const x of acc.fails.slice(n0))x.via="scene"+i;await p.screenshot({path:`${OUT}/scene-${j.t}-${i}.jpg`,type:"jpeg",quality:55})}}
      for(let k=0;k<nb&&Date.now()<lim;k++){const el=p.locator(`[data-pk="${k}"]`);
        try{if(!(await el.isVisible()))continue;await el.evaluate(e=>{e.scrollIntoView({block:"center",behavior:"instant"});e.click()});await p.waitForTimeout(220);
          if(!p.url().startsWith(BASE+path))break;
          acc.scr=await p.evaluate(()=>scrollY);acc.via=k;const n0=acc.fails.length;await scan(p,acc,seen,uiSeen);for(const x of acc.fails.slice(n0))x.via=k;
          if(await p.evaluate(()=>!!document.querySelector("dialog[open]")))await p.keyboard.press("Escape");
        }catch(e){acc.err.push("p "+k+" "+String(e).slice(0,60))}
      }
    }
  }catch(e){acc.err.push("FATAL "+String(e).slice(0,200))}})();
  await Promise.race([work,dead]);
  await Promise.race([ctx.close(),new Promise(r=>setTimeout(r,5000))]);acc.ms=Date.now()-t0;fs.writeFileSync(`${OUT}/r-${id.replace(/[\/|]/g,"_")}.json`,JSON.stringify(acc));
  console.log(id,"texts",acc.n,"fails",acc.fails.length,"ui",acc.ui.length,"foc",acc.foc.length,"hov",acc.hov.length,"err",acc.err.length,acc.ms+"ms");
};
let q=[...mine];await Promise.all([0,1,2].map(async()=>{for(;q.length;)await run(q.shift())}));
await Promise.race([b.close(),new Promise(r=>setTimeout(r,4000))]);process.exit(0);
