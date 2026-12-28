/* ============ MAIDA — main.js (v3) ============ */
(function(){
  if (window.Plyr) {
    document.querySelectorAll('video.plyr').forEach(function(v){
      new Plyr(v, {controls:['play-large','play','progress','current-time','duration','mute','volume','settings','fullscreen'], ratio:'16:9', resetOnEnd:true, hideControls:true});
    });
  }
  // language switcher
  var btns = document.querySelectorAll('.lang-btn');
  function setLang(l){
    if (!document.querySelector('.lang-block[data-lang="'+l+'"]')) l = 'hinglish';
    document.querySelectorAll('.lang-block').forEach(function(b){ b.hidden = (b.dataset.lang !== l); });
    btns.forEach(function(b){ b.classList.toggle('active', b.dataset.lang === l); b.setAttribute('aria-pressed',String(b.dataset.lang===l)); });
    document.querySelectorAll('.lang-title,.lang-sub').forEach(function(el){
      var v = el.getAttribute('data-'+l); if (v) el.textContent = v;
    });
    setChrome(l);
    try { localStorage.setItem('maida-lang', l); } catch(e){}
    try { history.replaceState(null,'',location.pathname+'?lang='+l+location.hash); } catch(e){}
  }
  // chrome labels (top bar, tagline, nav) live in plain text on the study pages,
  // so they are translated here instead of in every page file. Hindi only:
  // the pages are authored in English, which is also the English setting.
  var CHROME = {
    bold: {'Free NCERT/CBSE Learning Resources':'मुफ़्त NCERT/CBSE स्टडी मटीरियल'},
    head: {'Study notes + chapter resources':'नोट्स + चैप्टर रिसोर्स','Study-page links':'स्टडी पेज लिंक','Selected study notes':'चुने हुए नोट्स','Notes':'नोट्स','Notes + Text-box Walkthrough':'नोट्स + टेक्स्ट-बॉक्स वॉकथ्रू','Video Lectures + Notes':'वीडियो लेक्चर + नोट्स','Chapter-by-chapter study material':'हर चैप्टर का स्टडी मटीरियल','Edition-labelled study pages':'संस्करण-लेबल वाले स्टडी पेज','Edition-labelled study material':'संस्करण-लेबल वाला स्टडी मटीरियल','Edition-labelled study notes':'संस्करण-लेबल वाले नोट्स','NCERT textbook study material':'NCERT किताब का स्टडी मटीरियल','NCERT/CBSE aligned study material':'NCERT/CBSE आधारित स्टडी मटीरियल'},
    nav: {'Home':'होम','Class 9':'कक्षा 9','Class 10':'कक्षा 10','Class 11':'कक्षा 11','Class 12':'कक्षा 12','All Classes':'सभी कक्षाएँ','About':'परिचय'}
  };
  function setChrome(l){
    var els = [].slice.call(document.querySelectorAll('.topbar-inner > span, .masthead .tagline, .nav nav > a'));
    els.forEach(function(el){
      if (el.hasAttribute('data-hinglish') || el.classList.contains('lang-sub')) return;
      if (!el.__maidaChrome) el.__maidaChrome = el.innerHTML;
      var orig = el.__maidaChrome, out = orig;
      if (l === 'hi') {
        if (el.tagName === 'A') {
          out = CHROME.nav[orig.trim()] || orig;
        } else if (el.classList.contains('tagline')) {
          var m = orig.match(/^([\s\S]*?)(<br\s*\/?>|•)\s*(Class 6-12[\s\S]*)$/);
          if (m) { var h = CHROME.head[m[1].trim()]; if (h) out = h + m[2] + (m[3].indexOf('Free forever') > -1 ? 'कक्षा 6-12 • हमेशा मुफ़्त' : 'कक्षा 6-12'); }
        } else {
          var mb = orig.match(/^<b>([\s\S]*?)<\/b>([\s\S]*)$/);
          if (mb) {
            var bh = CHROME.bold[mb[1].trim()];
            if (bh) out = '<b>' + bh + '</b>' + mb[2].replace(/Class 6-12/, 'कक्षा 6-12');
          } else {
            var mt = orig.match(/^([\s\S]*?)(\s*[-—•]\s*)(Hindi, English, Hinglish)$/);
            if (mt) { var hh = CHROME.head[mt[1].trim()]; if (hh) out = hh + ' ' + mt[2].trim() + ' हिंदी, अंग्रेज़ी, हिंग्लिश'; }
            else {
              var mi = orig.match(/^([\s\S]*?)\s+in\s+(Hindi, English, Hinglish)$/);
              if (mi) { var hi2 = CHROME.head[mi[1].trim()] || mi[1].trim(); out = hi2 + ' - हिंदी, अंग्रेज़ी, हिंग्लिश'; }
            }
          }
        }
      }
      if (el.innerHTML !== out) el.innerHTML = out;
    });
    document.documentElement.setAttribute('data-maida-lang', l);
    document.querySelectorAll('.crumb a').forEach(function(a){
      if (!a.__maidaChrome) a.__maidaChrome = a.textContent;
      var t = a.__maidaChrome.trim();
      a.textContent = (l === 'hi' && CHROME.nav[t]) ? CHROME.nav[t] : a.__maidaChrome;
    });
    document.querySelectorAll('.crumb').forEach(function(c){
      var w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) {
        if (n.__maidaOrig === undefined) n.__maidaOrig = n.nodeValue;
        n.nodeValue = (l === 'hi') ? n.__maidaOrig.replace(/Chapter\s+(\d+)/, 'चैप्टर $1') : n.__maidaOrig;
      }
    });
    var heroBtn = {'Watch on YouTube':'YouTube par dekho','Notes':'नोट्स'};
    document.querySelectorAll('.featured-actions a.btn').forEach(function(a){
      if (!a.__maidaChrome) a.__maidaChrome = a.textContent;
      var t = a.__maidaChrome.trim();
      a.textContent = (l === 'hi' && heroBtn[t]) ? heroBtn[t] : a.__maidaChrome;
    });
    document.querySelectorAll('.m-jump-btn').forEach(function(b){
      b.textContent = (l === 'hi') ? 'सेक्शन' : 'Sections';
    });
  }
  var savedLang = new URLSearchParams(location.search).get('lang') || (function(){try{return localStorage.getItem('maida-lang')}catch(e){return null}})() || 'hinglish';
  if (btns.length) {
    btns.forEach(function(b){ b.addEventListener('click', function(){ setLang(b.dataset.lang); }); });
    setLang(savedLang);
  } else {
    setChrome(savedLang);
  }
  // navbar active
  var path = location.pathname;
  document.querySelectorAll('.nav nav a').forEach(function(a){
    var href = a.getAttribute('href').split('#')[0];
    if (href && href !== '/' && href !== '/src/site/' && path.indexOf(href) === 0) a.style.color = 'var(--amber)';
    else if ((href === '/' || href === '/src/site/') && (path === href || path === href + 'index.html')) a.style.color = 'var(--amber)';
  });
})();

/* ============================================================
   Reading tools v1: progress bar, section jump menu,
   previous/next chapter links, homepage search + continue.
   Runs on every page; each feature no-ops when its page
   does not need it.
   ============================================================ */
(function () {
  'use strict';

  function onReady(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var CH = null, CHpending = [];
  function withCatalogue(cb) {
    if (CH) { cb(CH); return; }
    CHpending.push(cb);if(CHpending.length>1)return;
    try {
      var x = new XMLHttpRequest();
      x.open('GET', '/assets/data/chapters.json', true);
      x.onreadystatechange = function () {
        if (x.readyState !== 4) return;
        try { CH = x.status === 200 ? JSON.parse(x.responseText) : []; }
        catch (e) { CH = []; }
        var callbacks=CHpending;CHpending=[];callbacks.forEach(function(fn){fn(CH)});
      };
      x.send();
    } catch (e) { var callbacks=CHpending;CHpending=[];callbacks.forEach(function(fn){fn([])}); }
  }

  function currentChapter() {
    var m = location.pathname.match(/^\/src\/site\/class-(\d+)\/(.+)\/ch-(\d+)\/?$/);
    return m ? { c: m[1], g: m[2], n: parseInt(m[3], 10) } : null;
  }
  function isHome() {
    return /^\/src\/site\/?(index\.html)?$/.test(location.pathname);
  }
  function subjLabel(s) { return s.replace(/-/g, ' '); }

  /* ---------- 1. reading progress bar (every page) ---------- */
  function progressBar() {
    var bar = document.createElement('div');
    bar.className = 'm-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    var ticking = false;
    function update() {
      ticking = false;
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, h.scrollTop / max) : 0) + ')';
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ---------- 2. section jump menu (chapter pages) ---------- */
  function jumpMenu() {
    function collectTargets() {
      var out = [], i, j, hs = null;
      var blocks = document.querySelectorAll('.lang-block');
      for (i = 0; i < blocks.length; i++) {
        if (blocks[i].hasAttribute('hidden')) continue;
        hs = blocks[i].querySelectorAll('.note-sec h3');
        if (hs.length) break;
        hs = null;
      }
      if (!hs) hs = document.querySelectorAll('.note-sec h3');
      for (j = 0; j < hs.length; j++) {
        if (!hs[j].id) hs[j].id = 'm-sec-' + (hs[j].closest('.lang-block')?hs[j].closest('.lang-block').dataset.lang:'all') + '-' + j;
        out.push({ id: hs[j].id, label: hs[j].textContent.trim() });
      }
      var extra = [['walkthrough', 'Walkthrough'], ['short-notes', 'Short notes'], ['practice', 'Practice']];
      for (i = 0; i < extra.length; i++) {
        if (document.getElementById(extra[i][0])) out.push({ id: extra[i][0], label: extra[i][1] });
      }
      return out;
    }
    if (!collectTargets().length) return;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'm-jump-btn';
    btn.textContent = (document.documentElement.getAttribute('data-maida-lang') === 'hi') ? 'सेक्शन' : 'Sections';
    btn.setAttribute('aria-haspopup', 'true');
    var bar = document.createElement('div');
    bar.className = 'm-jump-bar';
    bar.appendChild(btn);
    var navEl = document.querySelector('header.nav') || document.querySelector('.nav');
    if (navEl && navEl.parentNode) navEl.parentNode.insertBefore(bar, navEl.nextSibling);
    else document.body.insertBefore(bar, document.body.firstChild);
    document.body.classList.add('m-has-jump');

    var veil = null, panel = null;
    function close() {
      if (veil) veil.remove();
      if (panel) panel.remove();
      veil = panel = null;
      document.removeEventListener('keydown', onKey);btn.setAttribute('aria-expanded','false');btn.focus();
    }
    function onKey(e) { if(e.key==='Escape'){close();return}if(e.key==='Tab'&&panel){var f=panel.querySelectorAll('button,a[href]');if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}} }
    function open() {
      var items = collectTargets();
      veil = document.createElement('div');
      veil.className = 'm-jump-veil';
      veil.addEventListener('click', close);
      panel = document.createElement('div');
      panel.className = 'm-jump-panel';
      panel.setAttribute('role', 'dialog');
      panel.setAttribute('aria-label', 'Page sections');panel.setAttribute('aria-modal','true');
      var html = '<div class="m-jump-head">Is page mein<button type="button" class="m-jump-close" aria-label="Close">&#10005;</button></div><div class="m-jump-list">';
      for (var i = 0; i < items.length; i++) {
        html += '<a class="m-jump-item" href="#' + esc(items[i].id) + '" data-t="' + esc(items[i].id) + '">' + esc(items[i].label) + '</a>';
      }
      panel.innerHTML = html + '</div>';
      document.body.appendChild(veil);
      document.body.appendChild(panel);
      panel.querySelector('.m-jump-close').addEventListener('click', close);
      panel.addEventListener('click', function (e) {
        var a = e.target.closest ? e.target.closest('.m-jump-item') : null;
        if (!a) return;
        e.preventDefault();
        var el = document.getElementById(a.getAttribute('data-t'));
        close();
        if (el) el.scrollIntoView();
      });
      document.addEventListener('keydown', onKey);btn.setAttribute('aria-expanded','true');panel.querySelector('button').focus();
    }
    btn.addEventListener('click', open);

    /* keep the pill out of the way while reading: hide on scroll down,
       show again on scroll up or when scrolling stops */
    var lastY = window.scrollY || 0;
    window.addEventListener('scroll', function () {
      var y = window.scrollY || 0;
      if (y > lastY + 4 && y > 120 && !panel) btn.classList.add('m-jump-hidden');
      else if (y < lastY - 4 || y <= 120) btn.classList.remove('m-jump-hidden');
      lastY = y;
    }, { passive: true });
  }

  /* ---------- 3. previous / next chapter ---------- */
  function prevNext() {
    var cur = currentChapter();
    if (!cur) return;
    withCatalogue(function (all) {
      var prev = null, next = null, i;
      for (i = 0; i < all.length; i++) {
        var e = all[i];
        if (e.c !== cur.c || e.g !== cur.g) continue;
        if (e.n < cur.n && (!prev || e.n > prev.n)) prev = e;
        if (e.n > cur.n && (!next || e.n < next.n)) next = e;
      }
      if (!prev && !next) return;
      var nav = document.createElement('nav');
      nav.className = 'm-pnx wrap';
      nav.setAttribute('aria-label', 'Chapter navigation');
      var html = '';
      if (prev) {
        html += '<a class="m-pnx-link" href="' + esc(prev.u) + '"><span class="m-pnx-k">&larr; Pichla chapter</span><span class="m-pnx-t">Ch ' + prev.n + ' - ' + esc(prev.t) + '</span></a>';
      } else {
        html += '<a class="m-pnx-link" href="/src/site/class-' + esc(cur.c) + '/' + esc(cur.g.split('/')[0]) + '/"><span class="m-pnx-k">&larr; Subject index</span><span class="m-pnx-t">' + esc(subjLabel(cur.g.split('/')[0])) + '</span></a>';
      }
      if (next) {
        html += '<a class="m-pnx-link m-pnx-next" href="' + esc(next.u) + '"><span class="m-pnx-k">Agla chapter &rarr;</span><span class="m-pnx-t">Ch ' + next.n + ' - ' + esc(next.t) + '</span></a>';
      } else {
        html += '<a class="m-pnx-link m-pnx-next" href="/src/site/class-' + esc(cur.c) + '/' + esc(cur.g.split('/')[0]) + '/"><span class="m-pnx-k">Subject index &rarr;</span><span class="m-pnx-t">' + esc(subjLabel(cur.g.split('/')[0])) + '</span></a>';
      }
      nav.innerHTML = html;
      var foot = document.querySelector('footer.foot');
      if (foot && foot.parentNode) foot.parentNode.insertBefore(nav, foot);
      else document.body.appendChild(nav);
    });
  }

  /* ---------- 4. homepage: chapter search + continue reading ---------- */
  function norm(s) { return String(s).toLowerCase().replace(/[^a-z0-9\u0900-\u097F]+/g, ' '); }
  function homeTools() {
    if (!isHome()) return;
    var hero = document.querySelector('.hero-inner');
    if (!hero) return;

    var cont = null;
    try {
      var last = JSON.parse(localStorage.getItem('maida-last-ch') || 'null');
      if (last && last.u && last.t && /^\/src\/site\//.test(last.u)) {
        cont = document.createElement('a');
        cont.className = 'm-cont';
        cont.href = last.u;
        cont.innerHTML = '<span class="m-cont-k">Aage padho &rarr;</span> ' + esc(last.t);
      }
    } catch (e) {}

    var box = document.createElement('div');
    box.className = 'm-find';
    box.innerHTML = '<input id="m-find-q" type="search" autocomplete="off" placeholder="Chapter khojo - jaise waves, motion, ya class 9 maths" aria-label="Chapter khojo">' +
      '<div class="m-find-res" id="m-find-res" hidden></div>';
    var anchor = hero.querySelector('h1') || hero.querySelector('.hero-sub') || hero.querySelector('.hero-stats');
    if (anchor && anchor.parentNode === hero) hero.insertBefore(box, anchor.nextSibling);
    else hero.appendChild(box);
    if (cont) hero.insertBefore(cont, box);

    var q = box.querySelector('#m-find-q'), res = box.querySelector('#m-find-res');
    withCatalogue(function (all) {
      q.addEventListener('input', function () {
        var v = norm(q.value).trim();
        if (v.length < 2) { res.hidden = true; res.innerHTML = ''; return; }
        var toks = v.split(/\s+/), hits = [], i, j;
        for (i = 0; i < all.length; i++) {
          var e = all[i];
          var hay = norm(e.t) + ' ' + norm(subjLabel(e.g)) + ' class ' + e.c + ' ch ' + e.n;
          var ok = true;
          for (j = 0; j < toks.length; j++) if (hay.indexOf(toks[j]) < 0) { ok = false; break; }
          if (ok) hits.push(e);
          if (hits.length >= 8) break;
        }
        if (!hits.length) {
          res.innerHTML = '<div class="m-find-none">Kuch nahi mila - spelling ya class number badal kar dekho.</div>';
          res.hidden = false;
          return;
        }
        var h = '';
        for (i = 0; i < hits.length; i++) {
          h += '<a class="m-find-item" href="' + esc(hits[i].u) + '">' +
            '<span class="m-find-badge">' + esc(hits[i].c) + '</span>' +
            '<span class="m-find-sub">' + esc(subjLabel(hits[i].g)) + ' &middot; Ch ' + hits[i].n + '</span>' +
            '<span class="m-find-title">' + esc(hits[i].t) + '</span></a>';
        }
        res.innerHTML = h;
        res.hidden = false;
      });
    });
  }

  /* ---------- 5. remember last chapter ---------- */
  function recordVisit() {
    var cur = currentChapter();
    if (!cur) return;
    try {
      var h1 = document.querySelector('.ch-hero h1') || document.querySelector('h1');
      var t = h1 ? h1.textContent.trim().slice(0, 80) : '';
      localStorage.setItem('maida-last-ch', JSON.stringify({ u: location.pathname, t: t }));
    } catch (e) {}
  }

  /* ---------- 0. stylesheet freshness: self-heal a stale cached style.css ---------- */
  function ensureCss() {
    var found = false, i, j;
    for (i = 0; i < document.styleSheets.length; i++) {
      var sh = document.styleSheets[i];
      if (!sh.href || sh.href.indexOf('/assets/css/style.css') < 0) continue;
      try {
        var rs = sh.cssRules;
        for (j = 0; j < rs.length; j++) {
          if (rs[j].selectorText === '.m-jump-btn') { found = true; break; }
        }
      } catch (e) { found = true; }
      if (found) break;
    }
    if (!found) {
      var l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = '/assets/css/style.css?v=rt1';
      document.head.appendChild(l);
      return 'reloaded-css';
    }
    return 'css-ok';
  }

  onReady(function () {
    try { progressBar(); } catch (e) {}
    try { jumpMenu(); } catch (e) {}
    try { prevNext(); } catch (e) {}
    try { homeTools(); } catch (e) {}
    try { recordVisit(); } catch (e) {}
    if (document.readyState === 'complete') { try { ensureCss(); } catch (e) {} }
    else window.addEventListener('load', function () { try { ensureCss(); } catch (e) {} });
  });
})();

/* Content-preserving discovery and click-to-load video controls. */
(function(){
 'use strict';document.documentElement.classList.add('m-enhanced');
 document.querySelectorAll('.m-video').forEach(function(box){
  var button=box.querySelector('.m-video-load'),tpl=box.querySelector('template');
  if(!button||!tpl)return;
  button.addEventListener('click',function(){
   var frame=tpl.content.querySelector('iframe').cloneNode(true);
   frame.loading='eager';box.replaceChildren(frame);frame.focus();
  },{once:true});
 });
 var cards=document.querySelector('.cards');
 var isIndex=/^\/src\/site\/class-\d+\/.+\/$/.test(location.pathname)&&!location.pathname.includes('/ch-')&&!location.pathname.includes('/walkthrough/');
 if(isIndex&&cards){
  var entries=Array.prototype.slice.call(cards.children).filter(function(x){return x.classList.contains('card')});
  if(entries.length>3){
   cards.classList.add('m-index-list');
   entries.forEach(function(card){
    var topics=card.querySelector('.card-topics'),meta=card.querySelector('.card-meta');
    if(!topics&&!meta)return;
    var detail=document.createElement('details');detail.className='m-index-details';
    var summary=document.createElement('summary');summary.textContent='Topics aur details';detail.append(summary);
    if(topics)detail.append(topics);if(meta)detail.append(meta);card.append(detail);
   });
   var tools=document.createElement('div');tools.className='m-index-tools';
   tools.innerHTML='<label for="m-index-q">Is list mein khojo</label><input id="m-index-q" type="search" placeholder="Chapter ka naam ya topic" autocomplete="off"><p class="m-index-status" role="status" aria-live="polite"></p>';
   cards.before(tools);var input=tools.querySelector('input'),status=tools.querySelector('[role="status"]');
   var empty=document.createElement('p');empty.className='m-index-empty';empty.textContent='Koi matching chapter nahi. Doosra naam ya topic try karo.';empty.hidden=true;cards.after(empty);
   function filter(){var terms=input.value.toLowerCase().trim().split(/\s+/).filter(Boolean),n=0;
    entries.forEach(function(e){var text=e.textContent.toLowerCase();var show=terms.every(function(t){return text.includes(t)});e.hidden=!show;if(show)n++});
    status.textContent=n+' / '+entries.length+' entries dikh rahe hain. Coverage har chapter par dekhein.';empty.hidden=n!==0;
   }
   input.addEventListener('input',filter);filter();
  }
 }
 var dest=document.querySelector('#notes')||document.querySelector('.hero')||document.querySelector('.ch-hero');
 if(dest){if(!dest.id)dest.id='main-content';var skip=document.createElement('a');skip.className='m-skip';skip.href='#'+dest.id;skip.textContent='Main content par jao';document.body.prepend(skip);dest.setAttribute('tabindex','-1')}
})();

/* ============ MAIDA - chrome i18n pass (2026-12-28) ============
   Translates the strings that live in plain text on chapter pages
   (hero meta line, tag pills, section headings, video-card hints)
   so Hindi/Hinglish mode does not greet a reader in English.
   Additive: no page needs editing; pages may opt in with data-hi. */
(function(){
  var MAP = {
    'video available': ['वीडियो उपलब्ध','Video available'],
    'long + short notes': ['लंबे + छोटे नोट्स','Long + short notes'],
    'hindi • english • hinglish': ['हिंदी • अंग्रेज़ी • हिंग्लिश','Hindi • English • Hinglish'],
    'selected foundations': ['चुनिंदा बुनियाद','Chuninda basics'],
    'both sections': ['दोनों सेक्शन','Dono section'],
    'concept shorts — neet': ['कॉन्सेप्ट शॉर्ट्स — NEET','Concept Shorts — NEET'],
    'interactive visual walkthrough': ['इंटरैक्टिव विज़ुअल वॉकथ्रू','Interactive visual walkthrough'],
    'quick revision': ['क्विक रिवीज़न','Quick revision'],
    'video player kholo': ['वीडियो प्लेयर खोलो','Video player kholo'],
    'youtube sirf tap karne par load hoga': ['YouTube सिर्फ़ टैप करने पर लोड होगा','YouTube sirf tap karne par load hoga'],
    'sections': ['सेक्शन','Sections'],
    'watch on youtube': ['YouTube पर देखो','Watch on YouTube'],
    'youtube par dekho': ['YouTube पर देखो','YouTube par dekho']
  };
  function norm(t){ return t.replace(/\s+/g,' ').trim().toLowerCase(); }
  function hi(t,l){ return l==='hi' ? t[0] : t[1]; }
  function fixText(raw, l){
    if (l === 'en') return null;
    var k = norm(raw), m;
    var WORD={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12};
    var HIN={1:'एक',2:'दो',3:'तीन',4:'चार',5:'पाँच',6:'छह',7:'सात',8:'आठ',9:'नौ',10:'दस',11:'ग्यारह',12:'बारह'};
    function cnt(tok,l){ var n=WORD[tok]||parseInt(tok,10); return l==='hi' ? (HIN[n]||tok) : (tok); }
    if ((m = k.match(/^all (\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) sections?$/))) return l==='hi' ? ('सभी '+cnt(m[1],l)+' सेक्शन') : ('Saare '+cnt(m[1],l)+' section');
    if ((m = k.match(/^foundation practice\s*[-–]\s*(\d+) questions$/))) return l==='hi' ? ('फ़ाउंडेशन अभ्यास - '+m[1]+' प्रश्न') : ('Foundation practice - '+m[1]+' questions');
    if ((m = k.match(/^chapter notes\s*[-–]\s*ncert (.+) to (.+)$/))) return l==='hi' ? ('चैप्टर नोट्स - NCERT '+m[1]+' से '+m[2]) : ('Chapter notes - NCERT '+m[1]+' se '+m[2]);
    if ((m = k.match(/^(.+?):\s*both\s+sections?,\s*ncert\s*([\d.]+)\s+to\s+([\d.]+)$/))) {
      return l==='hi' ? ('दोनों सेक्शन, NCERT '+m[2]+' से '+m[3]) : ('Dono section, NCERT '+m[2]+' se '+m[3]);
    }
    if ((m = k.match(/^(.+?):\s*(all|both)\s+(\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\s+sections?,\s*ncert\s*([\d.]+)\s+to\s+([\d.]+)$/))) {
      return l==='hi'
        ? ((m[2]==='both'?'दोनों सेक्शन':('सभी '+cnt(m[3],l)+' सेक्शन'))+', NCERT '+m[4]+' से '+m[5])
        : ((m[2]==='both'?'Dono section':('Saare '+cnt(m[3],l)+' section'))+', NCERT '+m[4]+' se '+m[5]);
    }
    if ((m = k.match(/^(.+?):\s*(all|both)\s+(\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\s+sections?$/))) {
      return l==='hi'
        ? (m[2]==='both'?'दोनों सेक्शन':('सभी '+cnt(m[3],l)+' सेक्शन'))
        : (m[2]==='both'?'Dono section':('Saare '+cnt(m[3],l)+' section'));
    }
    if (MAP[k]) return hi(MAP[k], l);
    return null;
  }
  var SEL = '.ch-hero p:not(.crumb):not(.lang-sub), .ch-tags .pill, h2, .m-video-hint, .m-video small, .m-jump-btn, .featured-actions a.btn';
  function apply(l){
    document.querySelectorAll('[data-hi],[data-hinglish]').forEach(function(el){
      if (el.classList.contains('lang-block')) return;
      if (el.__maidaOrig === undefined) el.__maidaOrig = el.innerHTML;
      var v = el.getAttribute('data-'+l);
      el.innerHTML = (v !== null && v !== '') ? v : el.__maidaOrig;
    });
    document.querySelectorAll(SEL).forEach(function(el){
      if (el.hasAttribute('data-hi') || el.hasAttribute('data-hinglish')) return;
      if (el.__maidaOrigT === undefined) el.__maidaOrigT = el.textContent;
      var out = fixText(el.__maidaOrigT, l);
      var want = (out === null) ? el.__maidaOrigT : out;
      if (el.textContent !== want) el.textContent = want;
    });
    document.documentElement.setAttribute('data-maida-chrome-lang', l);
  }
  function lang(){
    return document.documentElement.getAttribute('data-maida-lang')
      || new URLSearchParams(location.search).get('lang') || 'hinglish';
  }
  function boot(){ try { apply(lang()); } catch(e){} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', boot);
  document.addEventListener('click', function(e){
    var b = e.target && e.target.closest ? e.target.closest('.lang-btn') : null;
    if (b && b.dataset.lang) setTimeout(function(){ apply(b.dataset.lang); }, 0);
  });
})();
