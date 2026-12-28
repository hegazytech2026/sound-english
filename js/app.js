/* Sound English · التطبيق */
(function () {
  'use strict';
  var C = window.CURRICULUM;
  var app = document.getElementById('app');
  var STORE_KEY = 'soundEnglish.v1';

  /* ---------- التخزين ---------- */
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
      return { done: s.done || {}, scores: s.scores || {}, last: s.last || null, plays: s.plays || 0 };
    } catch (e) { return { done: {}, scores: {}, last: null, plays: 0 }; }
  }
  function save(s) { try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) {} }
  var state = load();

  var ALL = [];
  C.units.forEach(function (u) { u.lessons.forEach(function (id) { ALL.push(id); }); });
  function total() { return ALL.length; }
  function doneCount() { return ALL.filter(function (id) { return state.done[id]; }).length; }
  function unitDone(u) { return u.lessons.filter(function (id) { return state.done[id]; }).length; }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }
  function nextLesson() {
    if (state.last && !state.done[state.last]) return state.last;
    for (var i = 0; i < ALL.length; i++) if (!state.done[ALL[i]]) return ALL[i];
    return ALL[0];
  }

  /* ---------- الأصوات ---------- */
  var TTS = {
    native: window.AndroidTTS || null,
    voices: [], arVoice: null, enVoice: null, uid: 0, pending: {}, speaking: false,
    init: function () {
      if (this.native) return;
      if (!('speechSynthesis' in window)) return;
      var self = this;
      var load = function () {
        self.voices = window.speechSynthesis.getVoices() || [];
        self.pick();
        if (self.arabicAvailable()) {
          var n = document.querySelector('.notice');
          if (n) n.remove();
        }
      };
      load();
      window.speechSynthesis.onvoiceschanged = load;
      setTimeout(load, 700);
    },
    pick: function () {
      var v = this.voices;
      this.arVoice = v.filter(function (x) { return /^ar/i.test(x.lang); })[0] || null;
      this.enVoice = v.filter(function (x) { return /^en[-_]US/i.test(x.lang); })[0] ||
        v.filter(function (x) { return /^en/i.test(x.lang); })[0] || null;
    },
    arabicAvailable: function () { return !!(this.native || this.arVoice); },
    speak: function (text, lang) {
      var self = this;
      if (!text) return Promise.resolve('empty');
      if (this.native) return this.speakNative(text, lang);
      if (!('speechSynthesis' in window)) return Promise.resolve('unsupported');
      if (lang === 'ar' && !this.arVoice) return Promise.resolve('no_ar');
      return new Promise(function (resolve) {
        var u = new SpeechSynthesisUtterance(text);
        var voice = lang === 'ar' ? self.arVoice : self.enVoice;
        if (voice) { u.voice = voice; u.lang = voice.lang; } else { u.lang = lang === 'ar' ? 'ar-EG' : 'en-US'; }
        u.rate = lang === 'ar' ? 0.92 : 0.82;
        u.pitch = 1;
        var done = false;
        var finish = function (r) { if (!done) { done = true; resolve(r); } };
        u.onend = function () { finish('ok'); };
        u.onerror = function () { finish('fail'); };
        try { window.speechSynthesis.speak(u); } catch (e) { finish('fail'); }
        setTimeout(function () { finish('ok'); }, Math.max(5000, text.length * 220));
      });
    },
    speakNative: function (text, lang) {
      var self = this;
      return new Promise(function (resolve) {
        var id = 'u' + (++self.uid);
        var done = false;
        self.pending[id] = function (r) { if (!done) { done = true; resolve(r); } };
        var res;
        try { res = self.native.speak(text, lang, id); } catch (e) { res = 'error'; }
        if (res !== 'ok') { delete self.pending[id]; resolve(res === 'no_ar' ? 'no_ar' : 'fail'); return; }
        setTimeout(function () { if (!done) { done = true; delete self.pending[id]; resolve('ok'); } },
          Math.max(6000, text.length * 230));
      });
    },
    stop: function () {
      if (this.native && this.native.stop) { try { this.native.stop(); } catch (e) {} }
      if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
      this.pending = {};
      this.speaking = false;
    }
  };
  /* ---------- تشغيل الشرح: ملف صوتي مدمج ← نص الشرح بالكلام الآلي ← قراءة الدرس كله ---------- */
  function audioKey(id) {
    var ls = C.lessons[id];
    if (ls && ls.letter) return 'l-' + String(ls.letter).toUpperCase();
    return id;
  }
  function speakText(key, btn, force) {
    var txt = (window.NARRATION || {})[key];
    if (!txt) return false;
    if (!force && btn && btn.classList.contains('playing')) { TTS.stop(); btn.classList.remove('playing'); return true; }
    TTS.stop();
    if (btn) btn.classList.add('playing');
    TTS.speak(txt, 'ar').then(function (r) {
      if (btn) btn.classList.remove('playing');
      if (r === 'no_ar' || r === 'unsupported') showToast('جهازك مش فيه صوت عربي متاح، والشرح المكتوب تحت كامل.');
    });
    return true;
  }
  function playExplain(id, blocks, btn) {
    var key = audioKey(id);
    var A = window.AUDIO;
    if (A && A.has(key)) {
      if (A.id === key) { A.stop(); if (btn) btn.classList.remove('playing'); return; }
      if (btn) btn.classList.add('playing');
      A.play(key, function (r) {
        if (r === 'error') {
          if (!speakText(key, btn, true)) playBlocks(blocks, btn);
          return;
        }
        if (btn) btn.classList.remove('playing');
      });
      return;
    }
    if (speakText(key, btn)) return;
    playBlocks(blocks, btn);
  }
  function playLetter(L, el) {
    var key = 'l-' + String(L).toUpperCase();
    var A = window.AUDIO;
    if (el) {
      el.classList.add('playing');
      setTimeout(function () { el.classList.remove('playing'); }, 1200);
    }
    if (A && A.has(key)) {
      if (A.id === key) { A.stop(); return; }
      A.play(key, function (r) { if (r === 'error') speakText(key, null, true); });
      return;
    }
    speakText(key, null, true);
  }

  window.__ttsDone = function (id) { var f = TTS.pending[id]; if (f) { delete TTS.pending[id]; f('ok'); } };
  TTS.init();

  var seqPlaying = false;
  function playBlocks(blocks, btn) {
    if (seqPlaying) { seqPlaying = false; TTS.stop(); if (btn) btn.classList.remove('playing'); return; }
    var idx = 0;
    seqPlaying = true;
    if (btn) btn.classList.add('playing');
    var step = function () {
      if (!seqPlaying || idx >= blocks.length) {
        seqPlaying = false;
        if (btn) btn.classList.remove('playing');
        return;
      }
      var b = blocks[idx++];
      var lang = b.en ? 'en' : 'ar';
      var text = b.en ? (b.say || b.en) : b.ar;
      TTS.speak(text, lang).then(function (r) {
        if (r === 'no_ar' || r === 'unsupported') {
          seqPlaying = false;
          if (btn) btn.classList.remove('playing');
          showToast('جهازك مش فيه صوت عربي متاح، والشرح المكتوب تحت كامل.');
          return;
        }
        step();
      });
    };
    step();
  }
  function speakOne(text, lang) { TTS.stop(); TTS.speak(text, lang).then(function (r) { if (r === 'no_ar') showToast('مفيش صوت عربي متاح على الجهاز، الشرح المكتوب موجود.'); }); }

  var toastTimer;
  function showToast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 4200);
  }

  /* ---------- أدوات ---------- */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* نص عربي فيه كلمات إنجليزي: نعزل كل مقطع لاتيني في <bdi> عشان علامات الترقيم ما تقفزش */
  function bidi(s) {
    var parts = String(s).split(/([A-Za-z][A-Za-z'\u2019\-]*(?:\s*\([A-Za-z][A-Za-z'\u2019\-]*\))?(?:\s+[A-Za-z][A-Za-z'\u2019\-]*)*)/);
    return parts.map(function (part, i) { return i % 2 ? '<bdi>' + esc(part) + '</bdi>' : esc(part); }).join('');
  }
  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; }
  function go(hash) { location.hash = hash; }

  function unitOf(lessonId) {
    for (var i = 0; i < C.units.length; i++) {
      if (C.units[i].lessons.indexOf(lessonId) >= 0) return C.units[i];
    }
    return C.units[0];
  }

  var ICONS = {
    sound: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v16H6.5A2.5 2.5 0 0 0 4 21.5V5.5z"/><path d="M8 7h7"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/>',
    headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="7" rx="2"/><rect x="17" y="13" width="4" height="7" rx="2"/>',
    abc: '<path d="M4 17l3-8 3 8"/><path d="M5 14h4"/><path d="M13 17V9h2.5a2.5 2.5 0 0 1 0 5H13"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/>',
    link: '<path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/>',
    long: '<path d="M4 12h16"/><path d="M14 6l6 6-6 6"/>',
    pen: '<path d="M15 4l5 5-9.5 9.5L4 20l1.5-6.5L15 4z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    home: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9z"/>',
    quiz: '<path d="M9 9a3 3 0 1 1 4.5 2.6c-.9.5-1.5 1.2-1.5 2.4"/><circle cx="12" cy="18" r="1"/><rect x="3" y="3" width="18" height="18" rx="5"/>',
    play: '<path d="M8 5l11 7-11 7V5z"/>',
    check: '<path d="M4 12l5 5L20 6"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    arrow: '<path d="M9 5l7 7-7 7"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z"/>'
  };
  function icon(name, cls) {
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || '') + '</svg>';
  }
  var MASCOT = '<svg class="mascot" viewBox="0 0 120 120" aria-hidden="true">' +
    '<defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c4b5fd"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>' +
    '<ellipse cx="60" cy="112" rx="34" ry="6" fill="#6d28d9" opacity=".18"/>' +
    '<path d="M26 58a34 34 0 0 1 68 0v14a34 34 0 0 1-68 0z" fill="url(#mg)"/>' +
    '<path d="M22 56a38 38 0 0 1 76 0" stroke="#7c3aed" stroke-width="6" fill="none" stroke-linecap="round"/>' +
    '<rect x="14" y="52" width="12" height="20" rx="6" fill="#7c3aed"/><rect x="94" y="52" width="12" height="20" rx="6" fill="#7c3aed"/>' +
    '<circle cx="47" cy="62" r="5" fill="#2e1065"/><circle cx="73" cy="62" r="5" fill="#2e1065"/>' +
    '<path d="M50 76q10 9 20 0" stroke="#2e1065" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<circle cx="36" cy="72" r="4" fill="#f472b6" opacity=".6"/><circle cx="84" cy="72" r="4" fill="#f472b6" opacity=".6"/>' +
    '</svg>';

  /* ---------- الشاشات ---------- */
  function renderHome() {
    var nid = nextLesson();
    var ls = C.lessons[nid];
    var d = doneCount(), t = total(), p = pct(d, t);
    var sections = C.sections.map(function (s) {
      var sp = s.ready ? p : 0;
      return '<button class="sec-card' + (s.ready ? '' : ' soon') + '" data-action="section" data-id="' + s.id + '">' +
        '<span class="sec-top"><span class="sec-ic">' + icon(s.icon) + '</span>' +
          (s.ready ? '<span class="ring sm" style="--p:' + sp + '"><i>' + sp + '%</i></span>' : '<span class="soon-tag">قريبًا</span>') +
        '</span>' +
        '<b>' + s.title + '</b><small>' + s.en + '</small>' +
        '</button>';
    }).join('');

    app.innerHTML =
      '<section class="hero">' +
        '<div class="hero-txt">' +
          '<span class="chip">مرحبا يا حجازي</span>' +
          '<h1>اتعلّم نطق الإنجليزي صح</h1>' +
          '<p>شرح صوتي بالعامية، أمثلة بنطق عربي، واختبار بعد كل درس.</p>' +
        '</div>' + MASCOT +
      '</section>' +
      '<section class="card current" data-action="lesson" data-id="' + nid + '">' +
        '<div class="cur-top"><span class="chip chip-light">كمّل من حيث وقفت</span><span class="cur-pct">' + p + '%</span></div>' +
        '<h2>' + esc(ls.title) + '</h2>' +
        '<p class="muted">' + bidi(ls.sub) + '</p>' +
        '<div class="bar"><i style="width:' + p + '%"></i></div>' +
        '<div class="cur-actions"><span class="mini">' + d + ' من ' + t + ' درس خلصتهم</span>' +
        '<span class="btn small">ابدأ الدرس ' + icon('arrow') + '</span></div>' +
      '</section>' +
      '<h2 class="sec-title">الأقسام</h2>' +
      '<div class="sec-grid">' + sections + '</div>' +
      '<section class="card tip">' + icon('headphones') +
        '<div><b>نصيحة سريعة</b><p class="muted">اسمع الشرح مرة وإنت بتقرا، ومرة تانية وإنت مغمض عينيك. التكرار هو السر.</p></div>' +
      '</section>';
  }

  function renderLessons() {
    var units = C.units.map(function (u) {
      var d = unitDone(u), t = u.lessons.length, p = pct(d, t);
      return '<section class="unit">' +
        '<header class="unit-head"><span class="unit-ic">' + icon(u.icon) + '</span>' +
          '<div><b>' + esc(u.title) + '</b><small>' + bidi(u.sub) + '</small></div>' +
          '<span class="unit-count">' + d + '/' + t + '</span></header>' +
        '<div class="bar thin"><i style="width:' + p + '%"></i></div>' +
        '<div class="rows">' + u.lessons.map(function (id, i) {
          var ls = C.lessons[id], done = !!state.done[id];
          var glyph = ls.letter
            ? '<span class="row-glyph">' + ls.letter + '</span>'
            : '<span class="row-glyph num-glyph">' + (i + 1) + '</span>';
          return '<button class="row' + (done ? ' done' : '') + '" data-action="lesson" data-id="' + id + '">' +
            glyph +
            '<span class="row-txt"><b>' + esc(ls.title) + '</b><small>' + bidi(ls.sub) + '</small></span>' +
            '<span class="row-side">' +
              (done ? '<span class="row-check">' + icon('check') + '</span>' : '') +
              '<span class="row-mins">' + ls.minutes + ' دقايق</span>' +
            '</span>' +
          '</button>';
        }).join('') + '</div>' +
      '</section>';
    }).join('');
    app.innerHTML = '<h1 class="page-title">دروسي</h1><p class="muted page-sub">قسم الصوتيات كامل: ' + total() + ' درس</p>' + units;
  }

  function renderLesson(id) {
    var ls = C.lessons[id];
    if (!ls) { go('#/lessons'); return; }
    state.last = id; save(state);
    var idx = ALL.indexOf(id);
    var next = idx >= 0 && idx < ALL.length - 1 ? ALL[idx + 1] : null;
    var done = !!state.done[id];
    var arOk = TTS.arabicAvailable();
    var blocks = ls.blocks.map(function (b) {
      if (b.en) {
        return '<div class="block en-block"><button class="say" data-action="say" data-text="' + esc(b.say || b.en) + '">' +
          icon('play') + '<span>' + esc(b.label || 'اسمع') + '</span></button>' +
          '<code>' + esc(b.en) + '</code></div>';
      }
      return '<p class="block ar">' + bidi(b.ar) + '</p>';
    }).join('');
    var examples = ls.examples.map(function (e) {
      var spoken = e.en.split('=')[0].replace(/[^A-Za-z' ]/g, ' ').trim();
      return '<button class="ex" data-action="say" data-text="' + esc(spoken) + '">' +
        '<b>' + esc(e.en) + '</b><span>' + bidi(e.ar) + '</span><small>' + bidi(e.mean) + '</small>' + icon('play') + '</button>';
    }).join('');
    var quizHtml = ls.quiz && ls.quiz.length ? quizBlock(ls.quiz, 'lesson-' + id) : '';

    app.innerHTML =
      '<button class="back" data-action="back">' + icon('back') + '<span>رجوع</span></button>' +
      '<header class="lesson-head">' +
        (ls.letter
          ? '<div class="lesson-glyph">' + ls.letter + '</div>'
          : '<div class="lesson-glyph icon-glyph">' + icon(unitOf(id).icon) + '</div>') +
        '<div class="lesson-head-txt">' +
          '<h1>' + esc(ls.title) + '</h1>' +
          '<p class="muted">' + bidi(ls.sub) + '</p>' +
          '<div class="lesson-tags"><span class="tag">' + esc(ls.level) + '</span><span class="tag">' + ls.minutes + ' دقايق</span>' +
          (done ? '<span class="tag ok">' + icon('check') + 'خلصته</span>' : '') + '</div>' +
        '</div>' +
      '</header>' +
      ((arOk || (window.AUDIO && window.AUDIO.has(audioKey(id)))) ? '' : '<div class="notice">الصوت العربي مش متاح على الجهاز ده. الشرح المكتوب تحت كامل، وتقدر تسمع الكلمات الإنجليزية.</div>') +
      '<button class="btn play-btn big" data-action="play-blocks">' + icon('play') + '<span>اسمع الشرح</span></button>' +
      '<p class="audio-note muted small">شرح صوتي بالعامية المصرية</p>' +
      '<div class="card">' + blocks + '</div>' +
      '<h2 class="sec-title">أمثلة</h2><div class="ex-grid">' + examples + '</div>' +
      (quizHtml ? '<h2 class="sec-title">جرّب نفسك</h2>' + quizHtml : '') +
      '<div class="lesson-foot">' +
        '<button class="btn ' + (done ? 'ghost' : '') + '" data-action="complete" data-id="' + id + '">' +
          (done ? 'خلصته قبل كده' : 'خلصت الدرس') + '</button>' +
        (next ? '<button class="btn ghost" data-action="lesson" data-id="' + next + '">الدرس اللي بعده ' + icon('arrow') + '</button>' : '') +
      '</div>';
    var playBtnEl = document.querySelector('.play-btn');
    playBtnEl.addEventListener('click', function () { playExplain(id, ls.blocks, playBtnEl); });
    bindQuiz('lesson-' + id);
  }

  function quizBlock(questions, key) {
    var q = questions[0];
    return '<section class="card quiz" data-quiz="' + key + '">' +
      '<p class="q">' + bidi(q.q) + '</p>' +
      (q.say ? '<button class="say small" data-action="say" data-text="' + esc(q.say) + '">' + icon('play') + '<span>اسمع الكلمة</span></button>' : '') +
      '<div class="opts">' + q.opts.map(function (o, i) {
        return '<button class="opt" data-opt="' + i + '">' + bidi(o) + '</button>';
      }).join('') + '</div>' +
      '<p class="fb" aria-live="polite"></p></section>';
  }
  function bindQuiz(key) {
    var box = document.querySelector('[data-quiz="' + key + '"]');
    if (!box) return;
    var lsId = key.replace('lesson-', '');
    var ls = C.lessons[lsId];
    if (!ls || !ls.quiz) return;
    var q = ls.quiz[0];
    box.querySelectorAll('.opt').forEach(function (b) {
      b.addEventListener('click', function () {
        if (box.dataset.answered) return;
        box.dataset.answered = '1';
        var i = Number(b.dataset.opt), ok = i === q.a;
        b.classList.add(ok ? 'good' : 'bad');
        if (!ok) box.querySelectorAll('.opt')[q.a].classList.add('good');
        var fb = box.querySelector('.fb');
        fb.textContent = ok ? 'صح' : 'الإجابة الصح: ' + q.opts[q.a];
        fb.className = 'fb ' + (ok ? 'good' : 'bad');
      });
    });
  }

  function renderComingSoon(id) {
    var s = C.sections.filter(function (x) { return x.id === id; })[0] || C.sections[0];
    app.innerHTML =
      '<button class="back" data-action="back">' + icon('back') + '<span>رجوع</span></button>' +
      '<section class="card soon-card">' + icon(s.icon, 'big') +
        '<h1>' + esc(s.title) + '</h1><p class="muted">' + esc(s.desc) + '</p>' +
        '<span class="soon-tag">قريبًا</span>' +
        '<p class="muted small">القسم ده لسه بيتجهز. قسم الصوتيات كامل ومتاح دلوقتي، وابدأ بيه عشان الأساس يبقى مظبوط.</p>' +
        '<button class="btn" data-action="go" data-href="#/lessons">روح لدروس الصوتيات</button>' +
      '</section>';
  }

  function renderEnglish() {
    var unit = C.units.filter(function (u) { return u.id === 'letters'; })[0];
    var letters = unit.lessons.map(function (id) {
      var ls = C.lessons[id], done = !!state.done[id];
      return '<div class="letter' + (done ? ' done' : '') + '" data-action="letter-say" data-letter="' + ls.letter + '" data-id="' + id + '">' +
        '<b>' + ls.letter + '</b><small>' + ls.letter.toLowerCase() + '</small>' +
        (done ? '<span class="tick">' + icon('check') + '</span>' : '') +
        '<button class="tile-go" data-action="lesson" data-id="' + id + '" aria-label="افتح الدرس">' + icon('arrow') + '</button>' +
      '</div>';
    }).join('');
    app.innerHTML =
      '<h1 class="page-title">الإنجليزي</h1><p class="muted page-sub">دوس على الحرف تسمع اسمه وصوته وتشوف أمثلته</p>' +
      '<div class="letters big">' + letters + '</div>' +
      '<section class="card tip">' + icon('bulb') +
        '<div><b>ابدأ من A</b><p class="muted">كل حرف درس قصير: اسمه، صوته، و٣ كلمات بأمثلة.</p></div>' +
      '</section>';
  }

  function renderInteractive() {
    var letters = C.units.filter(function (u) { return u.id === 'letters'; })[0].lessons.map(function (id) {
      var ls = C.lessons[id];
      return '<div class="letter" data-action="letter-say" data-letter="' + ls.letter + '">' + ls.letter +
        '<button class="tile-go" data-action="letter-quiz" data-letter="' + ls.letter + '" aria-label="اختبار الحرف">' + icon('quiz') + '</button></div>';
    }).join('');
    var sets = C.units.filter(function (u) { return u.id !== 'letters'; }).map(function (u) {
      return '<button class="row" data-action="unit-quiz" data-id="' + u.id + '">' +
        '<span class="row-num">' + icon(u.icon) + '</span>' +
        '<span class="row-txt"><b>' + esc(u.title) + '</b><small>اختبار على ' + u.lessons.length + ' درس</small></span>' +
        '<span class="row-meta">' + icon('arrow') + '</span></button>';
    }).join('');
    var best = state.scores.mixed ? state.scores.mixed + '/' + state.scores.mixedTotal : 'لسه';
    app.innerHTML =
      '<h1 class="page-title">تفاعلي</h1><p class="muted page-sub">دوس على الحرف تسمع صوته، والزرار الصغير يبدأ الاختبار</p>' +
      '<section class="card mixed" data-action="mixed-quiz">' +
        '<div><b>اختبار شامل</b><p class="muted small">10 أسئلة عشوائية من كل القسم</p></div>' +
        '<span class="score">' + best + '</span>' + icon('arrow') +
      '</section>' +
      '<h2 class="sec-title">حروف واختبار</h2><p class="muted small">دوس على الحرف تسمع اسمه وصوته، والزرار الصغير فيه 4 أسئلة</p>' +
      '<div class="letters">' + letters + '</div>' +
      '<h2 class="sec-title">اختبارات الوحدات</h2><div class="rows">' + sets + '</div>';
  }

  /* ---------- محرّك الاختبار ---------- */
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  var NAME_POOL = ['إيه', 'بي', 'سي', 'دي', 'إف', 'جي', 'إتش', 'آي', 'جيه', 'كيه', 'إل', 'إم', 'إن', 'أو', 'كيو', 'آر', 'إس', 'تي', 'يو', 'في', 'دبل يو', 'إكس', 'واي', 'زد'];

  function letterQuestions(letter) {
    var lsId = 'l' + letter.toLowerCase();
    var ls = C.lessons[lsId];
    var words = ls.examples;
    var others = C.units.filter(function (u) { return u.id === 'letters'; })[0].lessons
      .filter(function (id) { return id !== lsId; }).map(function (id) { return C.lessons[id]; });
    var pick2 = shuffle(others).slice(0, 2).map(function (l) { return l.examples[0].en; });
    var name = ls.sub.split(' · ')[0];
    var names = shuffle(NAME_POOL.filter(function (n) { return n !== name; })).slice(0, 2);
    var qs = [ls.quiz[0]];

    var o1 = shuffle([words[1].en, pick2[0], pick2[1]]);
    qs.push({ q: 'أنهي كلمة تبدأ بصوت حرف ' + letter + '؟', opts: o1, a: o1.indexOf(words[1].en), say: words[1].en });

    var o2 = shuffle([words[0].en, pick2[0], pick2[1]]);
    qs.push({ q: 'اسمع الكلمة واختار اللي سمعته', opts: o2, a: o2.indexOf(words[0].en), say: words[0].en, listen: true });

    var o3 = shuffle([name].concat(names));
    qs.push({ q: 'إيه اسم حرف ' + letter + ' بالإنجليزي؟', opts: o3, a: o3.indexOf(name) });

    return qs.map(function (q) { if (q.a < 0) q.a = 0; return q; });
  }

  function unitQuestions(unitId) {
    var u = C.units.filter(function (x) { return x.id === unitId; })[0];
    var qs = [];
    u.lessons.forEach(function (id) {
      var ls = C.lessons[id];
      if (ls.quiz && ls.quiz[0]) qs.push(ls.quiz[0]);
    });
    return shuffle(qs).slice(0, 6);
  }
  function mixedQuestions() {
    var qs = [];
    ALL.forEach(function (id) { var ls = C.lessons[id]; if (ls.quiz && ls.quiz[0]) qs.push(ls.quiz[0]); });
    return shuffle(qs).slice(0, 10);
  }

  var quizState = null;
  function startQuiz(questions, title, scoreKey) {
    if (!questions.length) { showToast('مفيش أسئلة كفاية هنا'); return; }
    quizState = { qs: questions, i: 0, right: 0, title: title, key: scoreKey };
    renderQuiz();
  }
  function renderQuiz() {
    var s = quizState;
    if (!s) { go('#/interactive'); return; }
    if (s.i >= s.qs.length) return renderQuizResult();
    var q = s.qs[s.i];
    app.innerHTML =
      '<button class="back" data-action="quiz-exit">' + icon('back') + '<span>خروج</span></button>' +
      '<div class="quiz-top"><span class="muted small">' + esc(s.title) + '</span><span class="qcount">سؤال ' + (s.i + 1) + ' من ' + s.qs.length + '</span></div>' +
      '<div class="bar thin"><i style="width:' + Math.round((s.i / s.qs.length) * 100) + '%"></i></div>' +
      '<section class="card quiz big" data-quiz="runner">' +
        '<p class="q">' + bidi(q.q) + '</p>' +
        (q.say ? '<button class="say small" data-action="say" data-text="' + esc(q.say) + '">' + icon('play') + '<span>اسمع</span></button>' : '') +
        '<div class="opts">' + q.opts.map(function (o, i) { return '<button class="opt" data-opt="' + i + '">' + bidi(o) + '</button>'; }).join('') + '</div>' +
        '<p class="fb" aria-live="polite"></p>' +
        '<button class="btn next hidden" data-action="quiz-next">السؤال اللي بعده ' + icon('arrow') + '</button>' +
      '</section>';
    var box = document.querySelector('[data-quiz="runner"]');
    if (q.listen) setTimeout(function () { speakOne(q.say, 'en'); }, 350);
    box.querySelectorAll('.opt').forEach(function (b) {
      b.addEventListener('click', function () {
        if (box.dataset.answered) return;
        box.dataset.answered = '1';
        var i = Number(b.dataset.opt), ok = i === q.a;
        if (ok) s.right++;
        b.classList.add(ok ? 'good' : 'bad');
        if (!ok) box.querySelectorAll('.opt')[q.a].classList.add('good');
        var fb = box.querySelector('.fb');
        fb.textContent = ok ? 'صح' : 'الإجابة الصح: ' + q.opts[q.a];
        fb.className = 'fb ' + (ok ? 'good' : 'bad');
        box.querySelector('.next').classList.remove('hidden');
      });
    });
  }
  function renderQuizResult() {
    var s = quizState;
    var p = pct(s.right, s.qs.length);
    if (s.key) {
      if (!state.scores[s.key] || s.right > state.scores[s.key]) {
        state.scores[s.key] = s.right;
        state.scores[s.key + 'Total'] = s.qs.length;
        save(state);
      }
    }
    app.innerHTML =
      '<section class="card result">' +
        '<div class="ring big" style="--p:' + p + '"><i>' + p + '%</i></div>' +
        '<h1>' + (p >= 80 ? 'عاش!' : p >= 50 ? 'كويس، كمّل' : 'محتاج مراجعة') + '</h1>' +
        '<p class="muted">جبت ' + s.right + ' من ' + s.qs.length + ' صح</p>' +
        '<div class="lesson-foot"><button class="btn" data-action="quiz-retry">جرّب تاني</button>' +
        '<button class="btn ghost" data-action="go" data-href="#/interactive">رجوع لتفاعلي</button></div>' +
      '</section>';
  }

  /* ---------- الراوتر ---------- */
  function route() {
    var h = location.hash.replace(/^#/, '') || '/';
    var parts = h.split('/').filter(Boolean);
    TTS.stop();
    if (window.AUDIO) window.AUDIO.stop();
    if (!parts.length) return renderHome();
    switch (parts[0]) {
      case 'lessons': return renderLessons();
      case 'lesson': return renderLesson(parts[1]);
      case 'section': return renderComingSoon(parts[1]);
      case 'english': return renderEnglish();
      case 'interactive': return renderInteractive();
      case 'letter': return startQuiz(letterQuestions(parts[1].toUpperCase()), 'اختبار حرف ' + parts[1].toUpperCase(), 'letter-' + parts[1].toUpperCase());
      case 'unit': return startQuiz(unitQuestions(parts[1]), 'اختبار ' + (C.units.filter(function (u) { return u.id === parts[1]; })[0] || {}).title, 'unit-' + parts[1]);
      case 'mixed': return startQuiz(mixedQuestions(), 'اختبار شامل', 'mixed');
      default: return renderHome();
    }
  }

  document.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-action]');
    if (!t) return;
    var a = t.dataset.action;
    if (a === 'lesson') { go('#/lesson/' + t.dataset.id); }
    else if (a === 'section') {
      var s = C.sections.filter(function (x) { return x.id === t.dataset.id; })[0];
      if (s && s.ready) go('#/lessons'); else go('#/section/' + t.dataset.id);
    }
    else if (a === 'go') { go(t.dataset.href); }
    else if (a === 'back') { history.length > 1 ? history.back() : go('#/'); }
    else if (a === 'say') { speakOne(t.dataset.text, 'en'); }
    else if (a === 'complete') {
      var id = t.dataset.id;
      state.done[id] = true; state.last = id; save(state);
      showToast('تمام، الدرس اتسجل');
      renderLesson(id);
    }
    else if (a === 'letter-say') { playLetter(t.dataset.letter, t); }
    else if (a === 'letter-quiz') { go('#/letter/' + t.dataset.letter); }
    else if (a === 'unit-quiz') { go('#/unit/' + t.dataset.id); }
    else if (a === 'mixed-quiz') { go('#/mixed'); }
    else if (a === 'quiz-next') { quizState.i++; renderQuiz(); }
    else if (a === 'quiz-retry') { quizState.i = 0; quizState.right = 0; renderQuiz(); }
    else if (a === 'quiz-exit') { go('#/interactive'); }
  });

  window.addEventListener('hashchange', route);
  document.addEventListener('visibilitychange', function () { if (document.hidden) { seqPlaying = false; TTS.stop(); if (window.AUDIO) window.AUDIO.stop(); } });
  window.appBack = function () {
    var h = location.hash;
    if (h && h !== '#/' && history.length > 1) { history.back(); return true; }
    return false;
  };
  route();

  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    navigator.serviceWorker.register('./sw.js').catch(function () {});
  }
})();
