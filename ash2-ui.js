/* BravoTen — KG1 (رياض الأطفال): درس «أَشْجَارٌ خَضْرَاء» (ص٦٩) — ٩ خطوات تفاعلية */
(function () {
  'use strict';

  var VER = '2';

  var SND = {
    cover: 'as2-s01.mp3', trees: 'as2-s02.mp3', st1: 'as2-s03.mp3',
    st2: 'as2-s04.mp3', st3: 'as2-s05.mp3', word: 'as2-s06.mp3',
    ask: 'as2-s07.mp3', act2: 'as2-s08.mp3', done: 'as2-s09.mp3'
  };
  var UNIT = 'الْوَحْدَةُ الثَّالِثَةُ';
  var LESSON = 'أَشْجَارٌ خَضْرَاء';
  var CHAPTER = 'صَفْحَة ٦٩';

  /* أنواع الأشجار — ترتيب الكتاب من اليمين */
  var TREES = [
    { key: 'palm', img: 'as2-palm.webp', name: 'نَخْلَة', line: 'هَذِهِ نَخْلَةٌ.' },
    { key: 'apple', img: 'as2-apple.webp', name: 'شَجَرَةُ تُفَّاح', line: 'هَذِهِ شَجَرَةُ تُفَّاحٍ.' },
    { key: 'banana', img: 'as2-banana.webp', name: 'شَجَرَةُ مَوْز', line: 'هَذِهِ شَجَرَةُ مَوْزٍ.' }
  ];

  /* ألوان نشاط ٢ زي مطبوعين في الكتاب */
  var COLORS = [
    { name: 'بُرْتُقَالِيّ', hex: '#e8801f' },
    { name: 'أَخْضَر', hex: '#3f9a3c' },
    { name: 'بُنِّيّ', hex: '#8b5a2b' }
  ];

  /* أجزاء الشجرة — ٣ مناطق دوس منفصلة */
  var REGIONS = [
    { key: 'fruit', mask: 'as2-m-fruit.webp', name: 'الثَّمَر' },
    { key: 'leaf', mask: 'as2-m-leaf.webp', name: 'الْوَرَق' },
    { key: 'trunk', mask: 'as2-m-trunk.webp', name: 'الْجِذْع' }
  ];

  var QOPTS = [
    { t: 'شَجَرَةُ تُفَّاح', ok: 1 },
    { t: 'نَخْلَة', ok: 0 },
    { t: 'شَجَرَةُ مَوْز', ok: 0 }
  ];

  var AR = '٠١٢٣٤٥٦٧٨٩';
  function toAr(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]); }); }
  function q(src) { return src + (src.indexOf('?') < 0 ? '?v=' + VER : ''); }

  var cur = null;
  function play(src) {
    if (!src) return;
    try {
      if (cur) { cur.pause(); cur.currentTime = 0; }
      cur = new Audio(q(src));
      cur.play().catch(function () {});
    } catch (e) {}
  }
  function stopAudio() { if (cur) { try { cur.pause(); cur.currentTime = 0; } catch (e) {} cur = null; } }

  var CSS = [
    '.p1wrap{max-width:760px;margin:0 auto}',
    '.p1top{display:flex;justify-content:space-between;align-items:center;font-weight:900;color:var(--ink);margin-bottom:6px}',
    '.p1top .p1lesson{font-size:1.02rem}',
    '.p1top .p1count{color:#283a68;font-size:1.05rem;font-weight:900;letter-spacing:.5px}',
    '.p1bar{height:10px;border-radius:99px;background:#dcd8ea;overflow:hidden;margin-bottom:14px;direction:ltr}',
    '.p1bar span{display:block;height:100%;background:linear-gradient(90deg,#e0a23a,#f6cf6b);transition:width .3s}',
    '.p1card{background:#fff;border:1px solid #eceaf4;border-radius:24px;box-shadow:0 12px 30px #283a680d;padding:16px;min-height:calc(58vh - 6px);display:flex;flex-direction:column;justify-content:center}',
    '.p1stage{text-align:center}',
    '.p1nav{display:flex;gap:10px;justify-content:space-between;margin-top:14px}',
    '.p1nav .btn{flex:1}',
    '.p1nav .btn[disabled]{opacity:.45}',
    '.p1nav.p1first #p1next{display:none}',
    '.p1chips{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:10px 0}',
    '.p1chip{background:#fdf3e3;color:#a5641a;border-radius:999px;padding:8px 16px;font-weight:900;font-size:1rem;font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif}',
    '.p1btn{border:0;border-radius:16px;padding:13px 20px;font-weight:900;font-size:1.02rem;background:linear-gradient(135deg,#f0a83c,#dd8b1e);color:#fff;box-shadow:0 4px 0 #b06f10;margin:6px;cursor:pointer}',
    '.p1btn.light{background:#fff;border:1px solid #efe6d6;color:var(--ink);box-shadow:none}',
    '.p1btn:active{transform:translateY(2px)}',
    '.p1bigtitle{font-family:\'BTNaskh\',serif;font-weight:400;font-size:1.9rem;line-height:1.35;color:#a5641a;margin:0;text-align:center}',
    '.p1fb{min-height:1.6em;font-weight:900;margin-top:8px;font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif}',
    '.p1fb.good{color:#15845d}.p1fb.bad{color:#a45c00}',
    '.p1opt{border:2px solid #efe6d6;background:#fff;border-radius:14px;padding:12px;font-weight:900;font-size:1.05rem;cursor:pointer;display:block;width:100%;margin:9px 0;font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif}',
    '.p1opt.on{border-color:#20a78e;background:#f1fdf9}',
    '.p1opt.bad{border-color:#ffb4b4;background:#fff5f5}',
    '@media (max-width:520px){.p1card{padding:12px}}',
    '.p1top{display:flex;justify-content:space-between;align-items:center;gap:10px;font-weight:900;color:var(--ink);margin-bottom:6px}',
    '.p1top .p1lesson{font-size:.9rem;line-height:1.3;flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.p1top .p1count{font-size:.9rem;white-space:nowrap;flex:0 0 auto}',
    '.as2Cover{background:linear-gradient(160deg,#eef8ec 0%,#fdf6e6 55%,#eaf4ff 100%);border-radius:22px;padding:10px 12px;justify-content:center;min-height:min(38vh,280px)}',
    '.as2Cover .p1bigtitle{margin:4px 0 2px;font-size:1.62rem;line-height:1.45;color:#2f7a34}',
    '.as2CoverArt{display:block;width:auto;max-width:78%;max-height:min(20vh,150px);margin:8px auto 0;border-radius:14px}',
    '.as2Line{font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif;font-size:1.06rem;line-height:2.05;color:#26305a;text-align:center;margin:8px 2px 0}',
    '.as2Photo{display:block;width:100%;max-height:min(46vh,370px);object-fit:cover;border-radius:16px;margin:0 auto}',
    '.as2Names{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:18px 0 2px}',
    '.as2Name{border:2px solid #e3ecd8;background:#fff;border-radius:16px;padding:14px 16px;font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif;font-weight:900;font-size:1.15rem;color:#2f7a34;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '.as2Name.on{border-color:#20a78e;background:#f1fdf9}',
    '.as2One{display:block;width:auto;max-width:100%;max-height:min(38vh,290px);margin:4px auto;border-radius:16px}',
    '.as2Word{font-family:\'BTNaskh\',serif;font-weight:400;font-size:3.1rem;line-height:1.4;color:#2f7a34;margin:6px 0 2px}',
    '.as2Q{font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif;font-weight:900;font-size:1rem;line-height:1.85;color:#1d3a4d;margin:8px 0 4px}',
    '.as2AskImg{display:block;width:100%;max-height:min(22vh,180px);object-fit:cover;border-radius:14px;margin:0 auto 6px}',
    '.as2Note{font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif;font-size:.9rem;line-height:1.8;color:#2f7a34;margin:0 0 4px;text-align:center}',
    '.as2Pick{display:flex;gap:14px;justify-content:center;margin:6px 0 2px}',
    '.as2Pick button{border:0;background:none;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:5px;-webkit-tap-highlight-color:transparent}',
    '.as2Pick button i{display:block;width:52px;height:52px;border-radius:50%;border:3px solid #fff;outline:2px solid #eceaf4}',
    '.as2Pick button.on i{outline:4px solid #20a78e;transform:scale(1.06)}',
    '.as2Pick button span{font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif;font-weight:900;font-size:.82rem;color:#26305a}',
    '.as2Canvas{position:relative;width:100%;height:min(52vh,410px);margin:2px auto 0;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '.as2Canvas img,.as2Canvas .as2Reg{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:center;display:block}',
    '.as2Reg{opacity:0;transition:opacity .2s;pointer-events:none;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-position:center;mask-position:center;-webkit-mask-size:contain;mask-size:contain}',
    '.as2Reg.on{opacity:1}',
    '.as2RegHint{font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif;font-size:.82rem;color:#a5641a;text-align:center;margin:2px 0 0}',
    '.as2Bravo{font-family:\'BTNaskh\',serif;font-weight:400;font-size:2.6rem;color:#15845d;margin:4px 0 2px}',
    '.as2DoneTree{position:relative;display:inline-block;width:100%;height:min(34vh,270px)}',
    '.as2DoneTree img,.as2DoneTree .as2Reg{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block}',
    '.p1wrap{display:flex;flex-direction:column;min-height:calc(100dvh - 139px)}',
    '.p1card{flex:1 1 auto}',
    '.p1nav{margin-top:auto}',
    '.p1wrap:has(+ .p1book){min-height:calc(100dvh - 214px)}',
  ].join('');

  function injectCSS() {
    if (document.getElementById('as2css')) return;
    var st = document.createElement('style');
    st.id = 'as2css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* ---------- stage builders ---------- */
  function stageCover() {
    return '<div class="p1stage as2Cover"><div class="p1chips"><span class="p1chip">' + UNIT + '</span><span class="p1chip">' + CHAPTER + '</span></div>'
      + '<h1 class="p1bigtitle">الدَّرْسُ الثَّانِي: ' + LESSON + '</h1>'
      + '<img class="as2CoverArt" src="' + q('as2-trees.webp') + '" alt="أَشْجَار">'
      + '<button class="p1btn" id="p1start" style="margin-top:6px">يلا نبدأ</button><p class="p1fb" id="p1fb"></p></div>';
  }

  function stageTrees() {
    var h = '<div class="p1stage"><img class="as2Photo" src="' + q('as2-trees.webp') + '" alt="أَنْوَاعُ الْأَشْجَارِ"><div class="as2Names">';
    TREES.forEach(function (t, i) {
      h += '<button class="as2Name" data-i="' + i + '">' + t.name + '</button>';
    });
    return h + '</div><p class="p1fb" id="p1fb"></p></div>';
  }

  function stageOne(i) {
    var t = TREES[i];
    return '<div class="p1stage"><img class="as2One" src="' + q(t.img) + '" alt="' + t.name + '">'
      + '<div class="as2Line">' + t.line + '</div>'
      + '<button class="p1btn light" id="p1csay" style="margin-top:8px">🔊 اسمع</button><p class="p1fb" id="p1fb"></p></div>';
  }

  function stageWord() {
    return '<div class="p1stage"><div class="as2Word">الْأَشْجَار</div>'
      + '<div class="as2Line">الْأَشْجَارُ خَضْرَاءُ، وَعَلَيْهَا ثَمَرٌ.</div>'
      + '<button class="p1btn light" id="p1csay" style="margin-top:8px">🔊 اسمع</button><p class="p1fb" id="p1fb"></p></div>';
  }

  function stageAsk() {
    var h = '<div class="p1stage"><img class="as2AskImg" src="' + q('as2-trees.webp') + '" alt="أَشْجَار">'
      + '<p class="as2Q">الشَّجَرَةُ الَّتِي فِي وَسَطِ الصُّورَةِ، مَا اسْمُهَا؟</p>'
      + '<button class="p1btn light" id="p1qrobot" style="padding:4px 10px;font-size:.8rem">🔊 اسمع السؤال</button><div style="width:100%;margin-top:6px">';
    QOPTS.forEach(function (o, i) { h += '<button class="p1opt" data-i="' + i + '" data-ans="' + o.ok + '">' + o.t + '</button>'; });
    return h + '</div><p class="p1fb" id="p1fb"></p></div>';
  }

  function stageAct2() {
    var h = '<div class="p1stage"><p class="as2Note">نَشَاطُ اثْنَيْنِ — أَلَوِّنُ شَجَرَةَ الْبُرْتُقَالِ بِالْأَلْوَانِ الْمُنَاسِبَةِ.</p><div class="as2Pick">';
    COLORS.forEach(function (c, i) {
      h += '<button data-i="' + i + '" data-hex="' + c.hex + '" aria-label="' + c.name + '"><i style="background:' + c.hex + '"></i><span>' + c.name + '</span></button>';
    });
    h += '</div><div class="as2Canvas" id="as2Canvas"><img src="' + q('as2-line.webp') + '" alt="شَجَرَةُ الْبُرْتُقَالِ">';
    REGIONS.forEach(function (r) {
      h += '<span class="as2Reg" data-r="' + r.key + '" data-hex="' + COLORS[0].hex + '" style="-webkit-mask-image:url(' + q(r.mask) + ');mask-image:url(' + q(r.mask) + ');background:' + COLORS[0].hex + '"></span>';
    });
    return h + '</div><p class="p1fb" id="p1fb"></p></div>';
  }

  function stageDone() {
    var h = '<div class="p1stage"><div class="as2Bravo">بَرَافُو!</div>'
      + '<div class="as2Line">لَوَّنْتَ شَجَرَةَ الْبُرْتُقَالِ.</div>'
      + '<div class="as2DoneTree" id="as2Done"><img src="' + q('as2-line.webp') + '" alt="شَجَرَةُ الْبُرْتُقَالِ">';
    REGIONS.forEach(function (r) {
      h += '<span class="as2Reg" data-r="' + r.key + '" style="-webkit-mask-image:url(' + q(r.mask) + ');mask-image:url(' + q(r.mask) + ');background:' + COLORS[0].hex + '"></span>';
    });
    return h + '</div><button class="p1btn light" id="p1csay" style="margin-top:8px">🔊 اسمع</button><p class="p1fb" id="p1fb"></p></div>';
  }

  var STAGES = {
    cover: stageCover, trees: stageTrees,
    st1: function () { return stageOne(0); },
    st2: function () { return stageOne(1); },
    st3: function () { return stageOne(2); },
    word: stageWord, ask: stageAsk, act2: stageAct2, done: stageDone
  };

  function render(c) {
    injectCSS();
    var pct = Math.round(((c.index + 1) / Math.max(1, c.total)) * 100);
    return '<div class="p1wrap">'
      + '<div class="p1top"><span class="p1lesson">' + LESSON + '</span><span class="p1count">' + toAr(c.index + 1) + ' من ' + toAr(c.total) + '</span></div>'
      + '<div class="p1bar"><span style="width:' + pct + '%"></span></div>'
      + '<article class="p1card as2Card p1card-' + (c.kind || '') + '" id="p1card">' + (STAGES[c.kind] ? STAGES[c.kind]() : '') + '</article>'
      + '<div class="p1nav' + (c.index === 0 ? ' p1first' : '') + '"><button class="p1btn light" id="p1prev"' + (c.index === 0 ? ' disabled' : '') + '>' + esc(c.prevLabel) + '</button>'
      + '<button class="p1btn" id="p1next">' + esc(c.index === c.total - 1 ? 'خَلَصْت ✓' : c.nextLabel) + '</button></div>'
      + '</div>';
  }

  function markDone() { var b = document.getElementById('p1next'); if (b) b.classList.add('p1glow'); }
  function fb(txt, good) {
    var e = document.getElementById('p1fb');
    if (!e) return;
    e.textContent = txt || '';
    e.className = 'p1fb ' + (good ? 'good' : 'bad');
  }

  /* ---------- hit-test: which region did the child tap? ---------- */
  var hitMaps = {};   /* key -> {w,h,data} */
  var hitReady = false;

  function buildHitMaps(cb) {
    hitReady = false; hitMaps = {};
    var left = REGIONS.length;
    REGIONS.forEach(function (r) {
      var im = new Image();
      im.onload = function () {
        var cv = document.createElement('canvas');
        cv.width = im.naturalWidth; cv.height = im.naturalHeight;
        var ctx = cv.getContext('2d');
        ctx.drawImage(im, 0, 0);
        hitMaps[r.key] = { w: im.naturalWidth, h: im.naturalHeight, data: ctx.getImageData(0, 0, cv.width, cv.height).data };
        if (--left === 0) { hitReady = true; if (cb) cb(); }
      };
      im.onerror = function () { if (--left === 0) { hitReady = true; if (cb) cb(); } };
      im.src = q(r.mask);
    });
  }

  function regionAt(canvas, px, py) {
    var rect = canvas.getBoundingClientRect();
    var cw = rect.width, ch = rect.height;
    var art = canvas.querySelector('img');
    if (!art || !art.naturalWidth) return null;
    var ar = art.naturalWidth / art.naturalHeight;
    var boxW = cw, boxH = cw / ar;
    if (boxH > ch) { boxH = ch; boxW = ch * ar; }
    var ox = (cw - boxW) / 2, oy = (ch - boxH) / 2;
    var x = px - ox, y = py - oy;
    if (x < 0 || y < 0 || x > boxW || y > boxH) return null;
    var order = ['trunk', 'leaf', 'fruit'];
    for (var i = 0; i < order.length; i++) {
      var m = hitMaps[order[i]];
      if (!m) continue;
      var mx = Math.floor((x / boxW) * m.w), my = Math.floor((y / boxH) * m.h);
      if (mx < 0 || my < 0 || mx >= m.w || my >= m.h) continue;
      var a = m.data[(my * m.w + mx) * 4 + 3];
      if (a > 128) return order[i];
    }
    return null;
  }

  function bind(c) {
    var prev = document.getElementById('p1prev'), next = document.getElementById('p1next');
    if (prev) prev.addEventListener('click', function () { stopAudio(); c.go(-1); });
    if (next) next.addEventListener('click', function () {
      stopAudio();
      if (c.index === c.total - 1) {
        var qs = new URLSearchParams(location.search);
        location.href = 'kg1.html?c=' + (qs.get('c') || 'kg1-ar') + '&u=' + (qs.get('u') || '1');
      } else c.go(1);
    });

    var kind = c.kind;
    var say = document.getElementById('p1csay');
    if (say) say.addEventListener('click', function () { play(SND[kind] || SND.cover); });

    if (kind === 'cover') {
      play(SND.cover);
      var st = document.getElementById('p1start');
      if (st) st.addEventListener('click', function () { stopAudio(); c.go(1); });
    }
    if (/^st[1-3]$/.test(kind)) { play(SND[kind]); markDone(); }
    if (kind === 'word') { play(SND.word); markDone(); }
    if (kind === 'done') { play(SND.done); }

    if (kind === 'trees') {
      play(SND.trees);
      var seen = [];
      [].slice.call(document.querySelectorAll('.as2Name')).forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.dataset.i;
          if (seen.indexOf(i) < 0) seen.push(i);
          b.classList.add('on');
          if (seen.length === TREES.length) { fb('بَرَافُو! نَخْلَة، وَتُفَّاح، وَمَوْز.', true); markDone(); }
          else fb('أَحْسَنْتَ، دُوسْ عَلَى الشَّجَرَةِ الْبَاقِيَة.', true);
        });
      });
    }

    if (kind === 'ask') {
      play(SND.ask);
      var rq = document.getElementById('p1qrobot');
      if (rq) rq.addEventListener('click', function () { play(SND.ask); });
      var qdone = 0;
      [].slice.call(document.querySelectorAll('.p1opt')).forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.dataset.ans === '1') {
            qdone = 1; b.classList.add('on');
            fb('بَرَافُو! الشَّجَرَةُ الَّتِي فِي وَسَطِ الصُّورَةِ شَجَرَةُ تُفَّاح.', true);
            markDone(); return;
          }
          if (qdone) return;
          b.classList.add('bad');
          setTimeout(function () { b.classList.remove('bad'); }, 450);
          fb('لَا، بُصَّ عَلَى الشَّجَرَةِ الَّتِي فِي وَسَطِ الصُّورَةِ.', false);
        });
      });
    }

    if (kind === 'act2') {
      play(SND.act2);
      var canvas = document.getElementById('as2Canvas');
      if (!canvas) return;
      var sel = COLORS[0].hex;
      var picks = [].slice.call(document.querySelectorAll('.as2Pick button'));
      picks.forEach(function (b) {
        b.addEventListener('click', function () {
          picks.forEach(function (x) { x.classList.remove('on'); });
          b.classList.add('on'); sel = b.dataset.hex;
        });
      });
      if (picks[0]) picks[0].classList.add('on');
      var done = {};
      function paint(key) {
        var el = canvas.querySelector('.as2Reg[data-r="' + key + '"]');
        if (!el) return;
        el.style.background = sel;
        el.classList.add('on');
        if (!done[key]) done[key] = 1;
        var n = Object.keys(done).length;
        if (n >= REGIONS.length) { fb('بَرَافُو! لَوَّنْتَ الثَّمَرَ وَالْوَرَقَ وَالْجِذْعَ.', true); markDone(); }
        else fb('حِلْو! كَمِّلِ الْبَاقِي.', true);
      }
      canvas.addEventListener('click', function (ev) {
        var rect = canvas.getBoundingClientRect();
        var px = ev.clientX - rect.left, py = ev.clientY - rect.top;
        var key = hitReady ? regionAt(canvas, px, py) : null;
        if (key) paint(key);
        else fb('دُوسْ جُوَّه الشَّجَرَة.', false);
      });
      buildHitMaps();
    }

    if (kind === 'done') {
      var dt = document.getElementById('as2Done');
      if (dt) {
        [].slice.call(dt.querySelectorAll('.as2Reg')).forEach(function (el) {
          el.style.background = el.dataset.hex || COLORS[0].hex;
          el.classList.add('on');
        });
      }
    }
  }

  window.BT_AS2 = { render: render, bind: bind, stop: stopAudio };
})();
