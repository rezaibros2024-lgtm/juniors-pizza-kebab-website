/* Juniors Pizza & Kebab: shared behaviour for every page. */

/* ---------- 1. Google Analytics 4 (optional, free) ----------
   Paste your Measurement ID between the quotes, e.g. 'G-ABC123XYZ9'.
   While it is empty nothing is loaded and nothing is tracked. */
var GA4_ID = '';

/* ---------- 2. Photo pop-up, menu tabs ---------- */
(function(){
  var lb=document.getElementById('lb'),im=lb.querySelector('img');
  document.addEventListener('click',function(e){var t=e.target;
    if(t.matches&&t.matches('.mcard .ph img,.pp img,.hspp img,.kpp img,.fav-card img')){im.src=t.getAttribute('src');im.alt=t.alt||'';lb.classList.add('open');}
    else if(lb.contains(t)||t===lb){lb.classList.remove('open');}});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('open');});
  var nav=document.querySelector('.topnav');
  function setH(){if(nav)document.documentElement.style.setProperty('--navh',nav.offsetHeight+'px');}
  setH();window.addEventListener('resize',setH);
  var links=[].slice.call(document.querySelectorAll('.mtabs a'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+en.target.id);});var on=links.filter(function(a){return a.classList.contains('on');})[0];if(on){on.parentNode.scrollTo({left:on.offsetLeft-20,behavior:'smooth'});}}});},{rootMargin:'-35% 0px -60% 0px'});
    [].slice.call(document.querySelectorAll('.msec')).forEach(function(s){io.observe(s);});
  }
})();

/* ---------- 3. Click tracking ----------
   Only the type of click is sent. Names, phone numbers and order details never are. */
(function () {
  'use strict';
  if (!GA4_ID) { window.jpkTrack = function () {}; return; }
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA4_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  var g = document.createElement('script');
  g.async = true;
  g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA4_ID);
  document.head.appendChild(g);

  function track(name, params) { window.gtag('event', name, params || {}); }
  window.jpkTrack = track;

  function place(el) {
    var p = el.closest('.actbar,.topnav,.hero,.page-hero,#deals,.oa-dlg,.order-cta,.foot,.loyalty');
    return p ? (p.id || p.className.split(' ')[0]) : 'page';
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('a,button') : null;
    if (!el) { return; }
    var h = el.getAttribute('href') || '', w = { button_location: place(el) };
    if (h.indexOf('tel:') === 0) { track('call_click', w); }
    else if (h.indexOf('order.online') > -1) { track('pickup_order_click', w); }
    else if (h.indexOf('doordash.com') > -1) { track('delivery_click', w); }
    else if (h.indexOf('google.com/maps') > -1) { track('directions_click', w); }
    else if (h.indexOf('juniors-rewards') > -1) { track('loyalty_click', w); }
    else if (el.closest('.mtabs')) { track('menu_category_click', { category: el.textContent.trim() }); }
    else if (/#menu$/.test(h)) { track('view_menu_click', w); }
    else if (el.classList.contains('oa-add')) { track('menu_item_open', { item_name: (el.getAttribute('aria-label') || '').replace(/^Add | to your order$/g, '') }); }
    else if (el.classList.contains('oa-bar-btn')) { track('basket_open'); }
    else if (el.id === 'oa-wa' || el.id === 'oa-mail' || el.id === 'oa-fb' || el.id === 'oa-copy') { track('message_order_click', { method: el.id.slice(3) }); }
  }, true);

  var menu = document.querySelector('.menu2');
  if (menu && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      if (es.some(function (x) { return x.isIntersecting; })) { track('menu_view'); io.disconnect(); }
    }, { threshold: 0 });
    io.observe(menu);
  }
})();

/* ---------- 4. Keep the extra pages' prices in step with the homepage ----------
   The homepage menu is the only menu you edit. If a page was built before a price
   change, this corrects it on screen as soon as it loads. */
(function () {
  'use strict';
  var mine = document.querySelectorAll('[data-item]');
  if (!mine.length || !window.fetch || !window.DOMParser) { return; }

  function leaves(card) {
    return Array.prototype.filter.call(card.querySelectorAll('h3,p,b,i,span'), function (e) {
      return !e.children.length && !e.classList.contains('fav');
    });
  }
  function nameOf(card) {
    /* h3 first: pizza cards start with a "Fan favourite" badge, which is not the name. */
    var h = card.querySelector('h3') || card.querySelector('figcaption span') || card.querySelector('span');
    var t = '';
    if (h) { h.childNodes.forEach(function (n) { if (n.nodeType === 3) { t += n.nodeValue; } }); }
    return t.replace(/\s+/g, ' ').trim();
  }
  function run() {
    fetch('/').then(function (r) { if (!r.ok) { throw 0; } return r.text(); }).then(function (t) {
      var d = new DOMParser().parseFromString(t, 'text/html'), src = {}, changed = false;
      d.querySelectorAll('.msec').forEach(function (s) {
        s.querySelectorAll('.mcard,.kb,figure,.ln').forEach(function (c) { src[s.id + ':' + nameOf(c)] = c; });
      });
      if (!Object.keys(src).length) { return; }
      mine.forEach(function (c) {
        var o = src[c.getAttribute('data-item')];
        if (!o) { c.parentNode.removeChild(c); changed = true; return; }
        var a = leaves(c), b = leaves(o);
        if (a.length !== b.length) { return; }
        a.forEach(function (e, i) { if (e.textContent !== b[i].textContent) { e.textContent = b[i].textContent; changed = true; } });
      });
      if (changed && window.JPKOrder) { window.JPKOrder.refresh(); }
    }).catch(function () { /* offline: the built-in prices stay */ });
  }
  if (document.readyState === 'complete') { run(); } else { window.addEventListener('load', run); }
})();
