// Shared by the Astro shell and the standalone Siraj story.
(() => {
  if (window.__wjMetrics) return;
  window.__wjMetrics = true;
  const id = 'G-R72BF5DFC3';
  const production = location.origin === 'https://wejdan.info';
  const key = 'wj-analytics';
  const enabled = () => {
    try { return localStorage.getItem(key) === 'yes'; } catch { return false; }
  };
  const demos = new Map([
    ['https://wejdan.info/demos/arcadea/', 'arcadea'],
    ['https://pwa.mishkat.us/', 'mishkat'],
    ['https://wejdan0404.github.io/Khuzama/', 'khuzama'],
    ['https://wejdan0404.github.io/masar-bmw/', 'masar'],
    ['https://wejdan0404.github.io/wejdan-studio/', 'wejdan-studio'],
    ['https://wejdan0404.github.io/wejdan-studio/guide/', 'wejdan-studio']
  ]);
  let loaded = false, lastPage, lastDemo, lastTime = 0;
  const drafts = new WeakSet();
  const allowed = () => production && enabled() && !navigator.globalPrivacyControl;
  function tag() { window.dataLayer.push(arguments); }
  function emit(name, data = {}) {
    if (!allowed() || !loaded || !lastPage) return;
    tag('event', name, { ...data, page_location: lastPage, page_title: document.title,
      page_referrer: referrer, language: document.documentElement.lang });
  }
  let referrer = '';
  try { referrer = new URL(document.referrer).origin; } catch { /* direct */ }

  function view() {
    const control = document.querySelector('[data-usage]');
    if (control) {
      control.checked = enabled() && !navigator.globalPrivacyControl;
      control.disabled = !!navigator.globalPrivacyControl;
    }
    // Canonical paths exclude query strings, fragments, unknown routes and 404s.
    const url = document.querySelector('link[rel="canonical"]')?.href;
    if (!allowed() || !url || !url.startsWith(location.origin + '/')) { lastPage = undefined; return; }
    if (url === lastPage) return;
    if (!loaded) {
      window.dataLayer ||= [];
      tag('consent', 'default', {analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
      tag('js', new Date());
      tag('config', id, {send_page_view:false, allow_google_signals:false, allow_ad_personalization_signals:false,
        page_location:url, page_referrer:referrer});
      const script = document.createElement('script');
      script.async = true;
      script.referrerPolicy = 'no-referrer';
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
      document.head.append(script);
      loaded = true;
    }
    if (lastPage) referrer = lastPage;
    lastPage = url;
    emit('page_view');
    const path = new URL(url).pathname.replace(/^\/en\//, '/');
    const project = path.match(/^\/work\/([a-z0-9-]+)\/$/);
    if (project) emit('case_view', {project: project[1] === 'rafiq' ? 'siraj' : project[1]});
    if (path === '/cv/') emit('cv_view');
  }

  function sync() {
    if (!enabled() && loaded) {
      window['ga-disable-' + id] = true;
      tag('consent','update',{analytics_storage:'denied'});
      for (const cookie of ['_ga', '_ga_' + id.slice(2)]) {
        document.cookie = cookie + '=; Max-Age=0; path=/; domain=wejdan.info; Secure; SameSite=Lax';
      }
      loaded = false;
      location.reload();
      return;
    }
    view();
  }
  document.addEventListener('change', e => {
    if (!e.target.matches?.('[data-usage]')) return;
    try { localStorage.setItem(key, e.target.checked ? 'yes' : 'no'); } catch { e.target.checked = false; }
    sync();
  });
  window.addEventListener('storage', e => { if (e.key === key || e.key === null) sync(); });
  document.addEventListener('input', e => {
    const form = e.target.closest?.('#request form.cf');
    if (!form || !e.isTrusted || !allowed() || drafts.has(form) || e.target.name === 'botcheck') return;
    drafts.add(form);
    emit('service_request_start');
  });
  document.addEventListener('click', e => {
    const link = e.target.closest?.('a[href]');
    const project = demos.get(link?.href);
    if (!project || !e.isTrusted || !allowed()) return;
    const now = performance.now();
    if (link === lastDemo && now - lastTime < 800) return;
    lastDemo = link;
    lastTime = now;
    emit('demo_click', {project});
  });
  document.addEventListener('astro:page-load', view);
  window.addEventListener('pageshow', sync);
  view();
})();
