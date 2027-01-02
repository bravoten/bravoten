/* BravoTen — KG1 (رياض الأطفال): درس «الزُّهُورُ وَالْأَلْوَانُ» (ص٦٤) — ٩ خطوات تفاعلية */
(function () {
  'use strict';

  var VER = '4';

  var SND = {
    cover: 'flw-s01.mp3', col: 'flw-s02.mp3', st1: 'flw-s03.mp3',
    st2: 'flw-s04.mp3', st3: 'flw-s05.mp3', word: 'flw-s06.mp3',
    ask: 'flw-s07.mp3', act2: 'flw-s08.mp3', done: 'flw-s09.mp3'
  };
  var UNIT = 'الْوَحْدَةُ الثَّالِثَةُ';
  var LESSON = 'الزُّهُورُ وَالْأَلْوَانُ';
  var CHAPTER = 'صَفْحَة ٦٤';

  /* ألوان الدرس — أَحْمَر / أَصْفَر / أَزْرَق */
  var COLORS = [
    { name: 'أَحْمَر', hex: '#e04a3a' },
    { name: 'أَصْفَر', hex: '#f0c43c' },
    { name: 'أَزْرَق', hex: '#3a78c8' }
  ];

  /* نشاط ١ — صور الكتاب بالترتيب: وردة حمرا، عبّاد أصفر، لوتس أزرق */
  var PICS = [
    { img: 'flo-rose.webp', col: 'أَحْمَر' },
    { img: 'flo-sun.webp', col: 'أَصْفَر' },
    { img: 'flo-lotus.webp', col: 'أَزْرَق' }
  ];

  /* نشاط ٢ — الرسمات الخطية (الأصص والورق زي مطبوعين في الكتاب) */
  var ART = [
    { art: 'flo-l-rose.webp', fill: 'flo-l-rose-fill.webp' },
    { art: 'flo-l-sun.webp', fill: 'flo-l-sun-fill.webp' },
    { art: 'flo-l-lotus.webp', fill: 'flo-l-lotus-fill.webp' }
  ];

  var QOPTS = [
    { t: 'أَحْمَر', ok: 0 },
    { t: 'أَصْفَر', ok: 1 },
    { t: 'أَزْرَق', ok: 0 }
  ];

  var AR = '٠١٢٣٤٥٦٧٨٩';
  function toAr(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]); }); }
  function q(src) { return src + (src.indexOf('?') < 0 ? '?v=' + VER : ''); }

  var cfg = null, cur = null;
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
    '.p1glow{animation:zhrpulse 1.6s ease-in-out infinite}',
    '@keyframes zhrpulse{50%{transform:scale(1.06)}}',
    /* الغلاف */
    '.zhrCover{background:linear-gradient(160deg,#fff7e8 0%,#fdf0f2 55%,#eef6ff 100%);border-radius:22px;padding:10px 12px;justify-content:center;min-height:min(38vh,280px)}',
    '.zhrCover .p1bigtitle{margin:4px 0 2px;font-size:1.62rem;line-height:1.45;color:#a5641a}',
    '.zhrCoverArt{display:block;width:auto;max-width:64%;max-height:min(19vh,140px);margin:6px auto 0}',
    '.zhrSub{margin:0 0 2px;font-weight:900;color:#c07a2a;font-size:1rem;font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif}',
    /* زهرة واحدة */
    '.zhrOne{display:block;width:auto;max-width:100%;max-height:min(34vh,260px);margin:6px auto 4px}',
    '.zhrLine{font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif;font-size:1.06rem;line-height:2.05;color:#26305a;text-align:center;margin:8px 2px 0}',
    /* الألوان */
    '.zhrDots{display:flex;gap:14px;justify-content:center;margin:14px 0 6px}',
    '.zhrDot{border:0;background:none;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px;-webkit-tap-highlight-color:transparent}',
    '.zhrDots{flex-direction:column;gap:8px;margin:4px 0}',
    '.zhrDot{flex-direction:row;gap:14px;justify-content:center;align-items:center}',
    '.zhrDot i{flex:0 0 auto}',
    '.zhrDot i{display:block;width:clamp(104px,37vw,152px);height:clamp(104px,37vw,152px);border-radius:50%;box-shadow:0 6px 16px #0000002e;border:4px solid #fff;outline:2px solid #eceaf4}',
    '.zhrDot.on i{outline:4px solid #20a78e;transform:scale(1.06)}',
    '.zhrDot span{font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif;font-weight:900;font-size:1.35rem;color:#26305a;margin:0;min-width:96px;text-align:center}',
    /* كلمة */
    '.zhrWord{font-family:\'BTNaskh\',serif;font-weight:400;font-size:3.1rem;line-height:1.4;color:#a5641a;margin:6px 0 2px}',
    /* السؤال */
    '.zhrRow{display:flex;gap:8px;justify-content:center;align-items:flex-end;margin:6px 0 2px;direction:ltr}',
    '.zhrRow img{width:auto;max-width:31%;max-height:min(19vh,150px);display:block}',
    '.zhrQ{font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif;font-weight:900;font-size:1rem;line-height:1.85;color:#1d3a4d;margin:6px 0 4px}',
    /* نشاط ٢ */
    '.zhrNote{font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif;font-size:.88rem;line-height:1.8;color:#a5641a;margin:0 0 2px;text-align:center}',
    '.zhrArts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:6px 0 0}',
    '.zhrCell{position:relative;border:2px solid #efe6d6;background:#fff;border-radius:16px;padding:6px 4px;cursor:pointer;display:flex;align-items:flex-end;justify-content:center;height:min(30vh,224px);overflow:hidden;-webkit-tap-highlight-color:transparent}',
    '.zhrCell .zhrWrap{position:relative;width:100%;height:100%;display:block}',
    '.zhrCell img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:bottom center;display:block}',
    '.zhrCell .zhrFill{position:absolute;inset:0;opacity:0;transition:opacity .25s;pointer-events:none;-webkit-mask-position:bottom center;mask-position:bottom center;-webkit-mask-size:contain;mask-size:contain;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}',
    '.zhrCell .zhrFill.on{opacity:1}',
    '.zhrCell.hit{border-color:#20a78e;box-shadow:0 0 0 3px #20a78e22}',
    '.zhrCell[data-i="2"]{overflow:visible}',
    '.zhrCell[data-i="2"] .zhrWrap{transform:scale(1.15);transform-origin:bottom center}',
    '.zhrPick{display:flex;gap:12px;justify-content:center;margin:10px 0 2px}',
    '.zhrPick button{border:3px solid #fff;outline:2px solid #eceaf4;width:56px;height:56px;border-radius:50%;cursor:pointer;padding:0;-webkit-tap-highlight-color:transparent}',
    '.zhrPick button.on{outline:4px solid #20a78e;transform:scale(1.06)}',
    /* برافو */
    '.zhrBravo{font-family:\'BTNaskh\',serif;font-weight:400;font-size:2.6rem;color:#15845d;margin:4px 0 2px}',
    '.zhrThree{display:flex;gap:8px;justify-content:center;align-items:flex-end;margin:8px 0 2px}',
    '.zhrThree img{width:auto;max-width:30%;max-height:min(17vh,132px)}',
    '@media (max-width:520px){.p1card{padding:12px}}',
    '.p1wrap{display:flex;flex-direction:column;min-height:calc(100dvh - 139px)}',
    '.p1card{flex:1 1 auto}',
    '.p1nav{margin-top:auto}',
    '.p1wrap:has(+ .p1book){min-height:calc(100dvh - 214px)}',
  ].join('');

  function injectCSS() {
    if (document.getElementById('zhrcss')) return;
    var st = document.createElement('style');
    st.id = 'zhrcss';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function fillLayer(fill, hex, on) {
    return '<span class="zhrFill' + (on ? ' on' : '') + '" data-hex="' + hex + '" style="-webkit-mask-image:url(' + q(fill) + ');mask-image:url(' + q(fill) + ');background:' + hex + '"></span>';
  }

  /* ---------- stage builders ---------- */
  function stageCover() {
    return '<div class="p1stage zhrCover"><div class="p1chips"><span class="p1chip">' + UNIT + '</span><span class="p1chip">' + CHAPTER + '</span></div>'
      + '<h1 class="p1bigtitle">الدَّرْسُ الْأَوَّلُ: ' + LESSON + '</h1>'
      + '<img class="zhrCoverArt" src="' + q('flo-rose.webp') + '" alt="زَهْرَة">'
      + '<button class="p1btn" id="p1start" style="margin-top:6px">يلا نبدأ</button><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageCol() {
    var h = '<div class="p1stage"><div class="zhrDots">';
    COLORS.forEach(function (c, i) {
      h += '<button class="zhrDot" data-i="' + i + '"><i style="background:' + c.hex + '"></i><span>' + c.name + '</span></button>';
    });
    return h + '</div><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageOne(i) {
    var p = PICS[i];
    return '<div class="p1stage"><img class="zhrOne" src="' + q(p.img) + '" alt="زَهْرَة">'
      + '<div class="zhrLine">هَذِهِ زَهْرَةٌ. لَوْنُهَا ' + p.col + '.</div>'
      + '<button class="p1btn light" id="p1csay" style="margin-top:8px">🔊 اسمع</button><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageWord() {
    return '<div class="p1stage"><div class="zhrWord">الزُّهُور</div>'
      + '<div class="zhrLine">الزُّهُورُ جَمِيلَةٌ، وَلِكُلِّ زَهْرَةٍ لَوْنٌ.</div>'
      + '<button class="p1btn light" id="p1csay" style="margin-top:8px">🔊 اسمع</button><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageAsk() {
    var h = '<div class="p1stage"><div class="zhrRow">';
    PICS.forEach(function (p) { h += '<img src="' + q(p.img) + '" alt="زَهْرَة">'; });
    h += '</div><p class="zhrQ">الزَّهْرَةُ الَّتِي فِي وَسَطِ الصُّورَةِ، مَا لَوْنُهَا؟</p>'
      + '<button class="p1btn light" id="p1qrobot" style="padding:4px 10px;font-size:.8rem">🔊 اسمع السؤال</button><div style="width:100%;margin-top:6px">';
    QOPTS.forEach(function (o, i) { h += '<button class="p1opt" data-i="' + i + '" data-ans="' + o.ok + '">' + o.t + '</button>'; });
    return h + '</div><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageAct2() {
    var h = '<div class="p1stage"><p class="zhrNote">نَشَاطُ اثْنَيْنِ — أَلَوِّنُ الزُّهُورَ بِالْأَلْوَانِ.</p>'
      + '<div class="zhrPick">';
    COLORS.forEach(function (c, i) {
      h += '<button data-i="' + i + '" data-hex="' + c.hex + '" style="background:' + c.hex + '" aria-label="' + c.name + '"></button>';
    });
    h += '</div><div class="zhrArts">';
    ART.forEach(function (a, i) {
      h += '<div class="zhrCell" data-i="' + i + '"><span class="zhrWrap">'
        + '<img src="' + q(a.art) + '" alt="زَهْرَة">'
        + fillLayer(a.fill, COLORS[0].hex, false)
        + '</span></div>';
    });
    return h + '</div><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageDone() {
    var h = '<div class="p1stage"><div class="zhrBravo">بَرَافُو!</div>'
      + '<div class="zhrLine">لَوَّنْتَ الزُّهُورَ الثَّلَاثَةَ.</div><div class="zhrThree">';
    ART.forEach(function (a, i) {
      h += '<span style="position:relative;display:inline-block"><img src="' + q(a.art) + '" alt="زَهْرَة">'
        + '<span class="zhrFill" style="position:absolute;inset:0;-webkit-mask-image:url(' + q(a.fill) + ');mask-image:url(' + q(a.fill) + ');background:' + COLORS[i].hex + ';-webkit-mask-size:contain;mask-size:contain;-webkit-mask-position:center;mask-position:center;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat"></span></span>';
    });
    return h + '</div><button class="p1btn light" id="p1csay" style="margin-top:8px">🔊 اسمع</button><p class="p1fb" id="p1fb"></p></div>';
  }

  var STAGES = {
    cover: stageCover, col: stageCol,
    st1: function () { return stageOne(0); },
    st2: function () { return stageOne(1); },
    st3: function () { return stageOne(2); },
    word: stageWord, ask: stageAsk, act2: stageAct2, done: stageDone
  };

  function render(c) {
    cfg = c; injectCSS();
    var pct = Math.round(((c.index + 1) / Math.max(1, c.total)) * 100);
    return '<div class="p1wrap">'
      + '<div class="p1top"><span class="p1lesson">' + LESSON + '</span><span class="p1count">' + toAr(c.index + 1) + ' من ' + toAr(c.total) + '</span></div>'
      + '<div class="p1bar"><span style="width:' + pct + '%"></span></div>'
      + '<article class="p1card zhrCard p1card-' + (c.kind || '') + '" id="p1card">' + (STAGES[c.kind] ? STAGES[c.kind]() : '') + '</article>'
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

  function bind(c) {
    cfg = c;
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

    if (kind === 'col') {
      play(SND.col);
      var seen = 0, hit = [];
      [].slice.call(document.querySelectorAll('.zhrDot')).forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.classList.contains('on')) return;
          b.classList.add('on'); seen++; hit.push(+b.dataset.i);
          if (seen === COLORS.length) { fb('بَرَافُو! أَحْمَر، أَصْفَر، أَزْرَق.', true); markDone(); }
          else fb('أَحْسَنْتَ، دُوسْ عَلَى اللَّوْنِ الْبَاقِي.', true);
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
            fb('بَرَافُو! الزَّهْرَةُ الَّتِي فِي وَسَطِ الصُّورَةِ لَوْنُهَا أَصْفَر.', true);
            markDone(); return;
          }
          if (qdone) return;
          b.classList.add('bad');
          setTimeout(function () { b.classList.remove('bad'); }, 450);
          fb('لَا، بُصَّ عَلَى الزَّهْرَةِ الَّتِي فِي وَسَطِ الصُّورَةِ.', false);
        });
      });
    }

    if (kind === 'act2') {
      play(SND.act2);
      var sel = COLORS[0].hex;
      var picks = [].slice.call(document.querySelectorAll('.zhrPick button'));
      picks.forEach(function (b) {
        b.addEventListener('click', function () {
          picks.forEach(function (x) { x.classList.remove('on'); });
          b.classList.add('on'); sel = b.dataset.hex;
        });
      });
      if (picks[0]) picks[0].classList.add('on');
      var coloured = 0;
      [].slice.call(document.querySelectorAll('.zhrCell')).forEach(function (cell) {
        cell.addEventListener('click', function () {
          var f = cell.querySelector('.zhrFill');
          if (!f) return;
          f.style.background = sel;
          f.style.webkitMaskImage = 'url(' + q(ART[+cell.dataset.i].fill) + ')';
          f.style.maskImage = 'url(' + q(ART[+cell.dataset.i].fill) + ')';
          if (!f.classList.contains('on')) { f.classList.add('on'); coloured++; }
          cell.classList.add('hit');
          setTimeout(function () { cell.classList.remove('hit'); }, 400);
          if (coloured === ART.length) { fb('بَرَافُو! لَوَّنْتَ الزُّهُورَ الثَّلَاثَةَ.', true); markDone(); }
          else fb('حِلْو! كَمِّلِ الْبَاقِي.', true);
        });
      });
    }
  }

  window.BT_FLW = { render: render, bind: bind, stop: stopAudio };
})();
