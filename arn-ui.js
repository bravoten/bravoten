/* BravoTen — KG1 (رياض الأطفال): درس «رِحْلَةُ أَرْنُوبَ فِي الطَّبِيعَةِ» (ص٦٣) — ١٢ خطوة تفاعلية */
(function () {
  'use strict';

  var VER = '2';

  var SND = {
    cover: 'arn-s01.mp3', st1: 'arn-s02.mp3', st2: 'arn-s03.mp3', st3: 'arn-s04.mp3',
    st4: 'arn-s05.mp3', st5: 'arn-s06.mp3', st6: 'arn-s07.mp3', st7: 'arn-s08.mp3',
    act1: 'arn-s09.mp3', act2: 'arn-s10.mp3', act3: 'arn-s11.mp3', ask: 'arn-s12.mp3'
  };
  var UNIT = 'الْوَحْدَةُ الثَّالِثَةُ';
  var LESSON = 'رِحْلَةُ أَرْنُوبَ فِي الطَّبِيعَةِ';
  var CHAPTER = 'صَفْحَة ٦٣ • قِصَّةُ الِاسْتِمَاعِ ص ٩٥';

  /* نص القصة من كتاب الوزارة — صفحة ٩٥ */
  var ST = [
    { img: '', alt: '',
      t: 'فِي صَبَاحٍ مُشْمِسٍ، اسْتَيْقَظَ أَرْنُوبُ مِنْ نَوْمِهِ، وَهُوَ يَشْعُرُ بِالْفَرَحِ، فَقَرَّرَ أَنْ يَخْرُجَ مِنَ الْجُحْرِ، وَيَتَعَرَّفَ عَلَى الطَّبِيعَةِ مِنْ حَوْلِهِ.' },
    { img: 'arn-p1.webp', alt: 'أَرْنُوبُ يَلْبَسُ قُبَّعَتَهُ وَالشَّمْسُ تُشْرِقُ',
      t: 'لَبِسَ أَرْنُوبُ قُبَّعَتَهُ الصَّغِيرَةَ، وَقَفَزَ قَفْزَتَهُ الْأُولَى، فَرَأَى الشَّمْسَ جَمِيلَةً، قَالَ: «أَهْلًا بِالشَّمْسِ الْمُشْرِقَةِ».' },
    { img: '', alt: '',
      t: 'نَظَرَتْ إِلَيْهِ الشَّمْسُ وَابْتَسَمَتْ، وَقَالَتْ: «أَنَا أُدْفِئُ الْأَرْضَ، وَأُوقِظُ الزُّهُورَ».' },
    { img: '', alt: '',
      t: 'جَرَى أَرْنُوبُ بَيْنَ الزُّهُورِ الْجَمِيلَةِ، وَقَالَ: «مَا أَرْوَعَ أَلْوَانَكُمْ». رَدَّتْ زَهْرَةٌ حَمْرَاءُ: «نَحْنُ نُزَيِّنُ الْأَرْضَ، وَنَنْشُرُ الْعِطْرَ».' },
    { img: 'arn-p2.webp', alt: 'أَرْنُوبُ يَنْظُرُ إِلَى الْقَمَرِ وَالنُّجُومِ',
      t: 'وَفِي الْمَسَاءِ، نَظَرَ أَرْنُوبُ إِلَى السَّمَاءِ، فَرَأَى الْقَمَرَ يَلْمَعُ، وَالنُّجُومَ تَلْمَعُ بِجَانِبِهِ. قَالَ الْقَمَرُ: «أَنَا أُضِيءُ اللَّيْلَ عِنْدَمَا تَغِيبُ الشَّمْسُ». ابْتَسَمَ أَرْنُوبُ، وَقَالَ: «كَمْ أَنْتُمْ رَائِعُونَ!».' },
    { img: 'arn-p3.webp', alt: 'أَرْنُوبُ يَسْقِي الزَّهْرَةَ بِالْمَاءِ',
      t: 'وَفِي الْيَوْمِ التَّالِي قَرَّرَ أَرْنُوبُ أَنْ يَزْرَعَ زَهْرَةً. حَفَرَ حُفْرَةً صَغِيرَةً، وَضَعَ فِيهَا بَذْرَةً، وَسَقَاهَا بِالْمَاءِ. قَالَ بِسَعَادَةٍ: «أَنَا أُحِبُّ الزِّرَاعَةَ».' },
    { img: '', alt: '',
      t: 'وَبَعْدَ أَيَّامٍ، نَبَتَتْ زَهْرَةٌ صَغِيرَةٌ. قَالَ أَرْنُوبُ: «الطَّبِيعَةُ جَمِيلَةٌ، وَأَنَا أُحِبُّهَا».' }
  ];

  /* نشاط ١ — ترتيب الكتاب من اليمين للشمال: شمس، زهرة، حمامة */
  var COLS = [
    { art: 'arn-d1_sun.webp', fill: 'arn-d1_sun-fill.webp', col: '#ffcf3f', name: 'شَمْس' },
    { art: 'arn-d2_flower.webp', fill: 'arn-d2_flower-fill.webp', col: '#ff6f8f', name: 'زَهْرَة' },
    { art: 'arn-d3_dove.webp', fill: 'arn-d3_dove-fill.webp', col: '#8fb8e8', name: 'حَمَامَة' }
  ];

  /* نشاط ٢ — ترتيب الكتاب: حفر، نبتت، سقى — والصّح ١ ثم ٣ ثم ٢ */
  var STEPS3 = [
    { img: 'arn-s3.webp', name: 'حَفَرَ', num: 1 },
    { img: 'arn-s2.webp', name: 'نَبَتَتِ الزَّهْرَة', num: 3 },
    { img: 'arn-s1.webp', name: 'سَقَاهَا بِالْمَاء', num: 2 }
  ];

  /* نشاط ٣ — نهار / ليل */
  var ITEMS = [
    { t: 'شَمْس', where: 'day', sv: 'sun' },
    { t: 'زَهْرَة', where: 'day', sv: 'flower' },
    { t: 'قَمَر', where: 'night', sv: 'moon' },
    { t: 'نُجُوم', where: 'night', sv: 'stars' }
  ];


  var SVG = {
    sun: '<svg viewBox="0 0 44 44" class="arnSv" aria-hidden="true"><circle cx="22" cy="22" r="9" fill="#ffc93c"/><g stroke="#ffb400" stroke-width="2.6" stroke-linecap="round"><path d="M22 4v5M22 35v5M4 22h5M35 22h5M9.4 9.4l3.5 3.5M31.1 31.1l3.5 3.5M34.6 9.4l-3.5 3.5M12.9 31.1l-3.5 3.5"/></g></svg>',
    flower: '<svg viewBox="0 0 44 44" class="arnSv" aria-hidden="true"><g fill="#ff6f8f"><circle cx="22" cy="11" r="7"/><circle cx="33" cy="19" r="7"/><circle cx="29" cy="32" r="7"/><circle cx="15" cy="32" r="7"/><circle cx="11" cy="19" r="7"/></g><circle cx="22" cy="22" r="6" fill="#ffd54a"/></svg>',
    moon: '<svg viewBox="0 0 44 44" class="arnSv" aria-hidden="true"><path d="M27 6a15 15 0 1 0 10 26A12 12 0 0 1 27 6z" fill="#ffd54a" stroke="#e0b100" stroke-width="1.6"/></svg>',
    stars: '<svg viewBox="0 0 44 44" class="arnSv" aria-hidden="true"><g fill="#ffd54a" stroke="#e0b100" stroke-width="1"><path d="M14 6l2.6 6.2 6.6.6-5 4.4 1.5 6.5L14 20.3l-5.7 3.4 1.5-6.5-5-4.4 6.6-.6z"/><path d="M32 21l1.8 4.3 4.6.4-3.5 3 1 4.5-3.9-2.4-3.9 2.4 1-4.5-3.5-3 4.6-.4z"/><path d="M15 29l1.5 3.6 3.9.3-3 2.6.9 3.8-3.3-2-3.3 2 .9-3.8-3-2.6 3.9-.3z"/></g></svg>'
  };

  var QOPTS = [
    { t: 'حَفَرَ حُفْرَةً وَسَقَاهَا بِالْمَاءِ', ok: 1 },
    { t: 'نَامَ فِي الْجُحْرِ', ok: 0 },
    { t: 'قَطَعَ الْأَزْهَارَ', ok: 0 }
  ];

  var AR = '٠١٢٣٤٥٦٧٨٩';
  function toAr(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]); }); }
  function q(src) { return src + (src.indexOf('?') < 0 ? '?v=' + VER : ''); }

  var cfg = null, cur = null, timers = [];
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  function play(src) {
    if (!src) return;
    try {
      if (cur) { cur.pause(); cur.currentTime = 0; }
      cur = new Audio(q(src));
      cur.play().catch(function () {});
    } catch (e) {}
  }
  function stopAudio() { if (cur) { try { cur.pause(); cur.currentTime = 0; } catch (e) {} cur = null; } clearTimers(); }

  var CSS = [
    "@font-face{font-family:'BTNaskh';src:url('noto-naskh-bold.woff2') format('woff2');font-weight:400;font-display:swap}",
    '.p1wrap{max-width:760px;margin:0 auto}',
    '.p1top{display:flex;justify-content:space-between;align-items:center;font-weight:900;color:var(--ink);margin-bottom:6px}',
    '.p1top .p1lesson{font-size:1.02rem}',
    '.p1top .p1count{color:#283a68;font-size:1.05rem;font-weight:900;letter-spacing:.5px}',
    '.p1bar{height:10px;border-radius:99px;background:#dcd8ea;overflow:hidden;margin-bottom:14px;direction:ltr}',
    '.p1bar span{display:block;height:100%;background:linear-gradient(90deg,#20a78e,#7ad9c4);transition:width .3s}',
    '.p1card{background:#fff;border:1px solid #eceaf4;border-radius:24px;box-shadow:0 12px 30px #283a680d;padding:18px;min-height:calc(58vh - 6px);display:flex;flex-direction:column;justify-content:center}',
    '.p1stage{text-align:center}',
    '.p1hint{color:var(--muted);font-weight:700;margin:10px 0 0;font-size:.95rem}',
    '.p1nav{display:flex;gap:10px;justify-content:space-between;margin-top:14px}',
    '.p1nav .btn{flex:1}',
    '.p1nav .btn[disabled]{opacity:.45}',
    '.p1nav.p1first #p1next{display:none}',
    '.p1chips{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:12px 0}',
    '.p1chip{background:#e6f7f2;color:#0f7a63;border-radius:999px;padding:9px 18px;font-weight:900;font-size:1.05rem;font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif}',
    '.p1btn{border:0;border-radius:16px;padding:13px 20px;font-weight:900;font-size:1.02rem;background:linear-gradient(135deg,#7462e8,#5d49ca);color:#fff;box-shadow:0 4px 0 #4635a6;margin:6px;cursor:pointer}',
    '.p1btn.light{background:#fff;border:1px solid #e6e2f5;color:var(--ink);box-shadow:none}',
    '.p1btn:active{transform:translateY(2px)}',
    '.p1bigtitle{font-family:\'BTNaskh\',serif;font-weight:400;font-size:1.9rem;line-height:1.35;color:#5b2d8e;margin:0;text-align:center}',
    '.p1fb{min-height:1.6em;font-weight:900;margin-top:8px;font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif}',
    '.p1fb.good{color:#15845d}.p1fb.bad{color:#a45c00}',
    '.p1opt{border:2px solid #e6e2f5;background:#fff;border-radius:14px;padding:12px;font-weight:900;font-size:1.05rem;cursor:pointer;display:block;width:100%;margin:9px 0;font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif}',
    '.p1opt.on{border-color:#20a78e;background:#f1fdf9}',
    '.p1opt.bad{border-color:#ffb4b4;background:#fff5f5}',
    '.p1glow{animation:arnpulse 1.6s ease-in-out infinite}',
    '@keyframes arnpulse{50%{transform:scale(1.06)}}',
    /* الغلاف */
    '.arnCover{background:linear-gradient(160deg,#eaf7ff 0%,#f2f6e9 55%,#fff6e6 100%);border-radius:22px;padding:10px 12px;justify-content:center;min-height:min(38vh,280px)}',
    '.arnCover .p1bigtitle{margin:4px 0 2px;font-size:1.72rem;line-height:1.4;color:#1f6f8b}',
    '.arnCoverArt{display:block;width:auto;max-width:82%;max-height:min(19vh,142px);margin:4px auto 0;border-radius:14px;box-shadow:0 6px 16px #1f6f8b22}',
    '.arnSub{margin:0 0 2px;font-weight:900;color:#4b8f7a;font-size:1rem;letter-spacing:.5px;font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif}',
    '.arnOrn{font-size:1.2rem;color:#9ecfbd;margin:10px 0 0;letter-spacing:6px}',
    '.arnCover .p1chips{margin:0 0 4px}',
    '.arnCover .p1chip{font-size:.95rem;padding:7px 14px}',
    '.arnCover .p1fb{min-height:0;margin-top:2px}',
    /* القصة */
    '.arnPic{max-height:min(23vh,180px)!important;width:auto;max-width:100%;border-radius:16px;display:block;margin:6px auto 2px}',
    '.arnLine{font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif;font-size:1.02rem;line-height:2.02;color:#26305a;text-align:center;margin:8px 2px 0}',
    '.arnLine.arnBig{font-size:1.14rem;line-height:2.1;margin:16px 4px;color:#1d3a4d}',
    /* نشاط ١ */
    '.arnCols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0 0}',
    '.arnCol{position:relative;border:2px solid #e6e2f2;background:#fff;border-radius:18px;padding:6px 4px 4px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;-webkit-tap-highlight-color:transparent;overflow:hidden}',
    '.arnCol .arnArtWrap{position:relative;width:100%;height:min(16vh,120px);display:block}',
    '.arnCol .arnFill{position:absolute;inset:0;opacity:0;transition:opacity .35s;-webkit-mask-position:center;mask-position:center;-webkit-mask-size:contain;mask-size:contain;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}',
    '.arnCol .arnArt{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block}',
    '.arnCol.on .arnFill{opacity:1}',
    '.arnCol.on{border-color:#20a78e;box-shadow:0 0 0 3px #20a78e22}',
    '.arnCol .arnNm{font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif;font-weight:900;font-size:.92rem;color:#26305a}',
    '.arnCol .arnTk{position:absolute;top:3px;inset-inline-start:4px;width:22px;height:22px;border-radius:50%;background:#20a78e;color:#fff;font-weight:900;font-size:.8rem;display:none;place-items:center}',
    '.arnCol.on .arnTk{display:grid}',
    '.arnCol.bad{animation:arnshake .4s}',
    '@keyframes arnshake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}',
    /* نشاط ٢ */
    '.arnSteps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:8px 0 20px}',
    '.arnStep{position:relative;border:2px solid #e6e2f2;background:#fff;border-radius:16px;padding:4px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;-webkit-tap-highlight-color:transparent}',
    '.arnStep img{width:100%;height:auto;border-radius:12px;display:block}',
    '.arnStep .arnCirc{position:absolute;left:50%;bottom:-12px;transform:translateX(-50%);width:36px;height:36px;border-radius:50%;border:2.5px solid #58c6e8;display:grid;place-items:center;font-weight:900;color:#0f7a63;font-size:1.05rem;background:#fff;box-shadow:0 0 0 3px #fff,0 2px 6px #283a6822}',
    '.arnStep.on{border-color:#20a78e;background:#f4fdf9}',
    '.arnStep.bad{animation:arnshake .4s}',
    /* نشاط ٣ */
    '.arnBoard{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 0}',
    '.arnHalf{min-height:min(21vh,160px);border-radius:16px;border:2px solid #b9c9d6;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:6px 4px;gap:4px;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '.arnHalf.day{background:linear-gradient(180deg,#e8f6ff,#fff9e6)}',
    '.arnHalf.night{background:linear-gradient(180deg,#2b2f6b,#4a3f7a);border-color:#5a5f9e}',
    '.arnHalf .arnHlab{font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif;font-weight:900;font-size:.95rem;color:#1f6f8b}',
    '.arnHalf.night .arnHlab{color:#fff}',
    '.arnHalf .arnPlaced{display:flex;flex-wrap:wrap;gap:4px;justify-content:center}',
    '.arnHalf .arnPlaced span{display:grid;place-items:center;background:#fff;border-radius:12px;padding:3px 7px;box-shadow:0 1px 4px #1b235033}',
    '.arnHalf.bad{animation:arnshake .4s;border-color:#e0506e}',
    '.arnHalf.hit{border-color:#20a78e}',
    '.arnTray{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0 0}',
    '.arnItem{border:2px solid #e6e2f2;background:#fff;border-radius:14px;padding:5px 10px;cursor:pointer;display:flex;align-items:center;gap:5px;font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif;font-weight:900;font-size:.95rem;color:#26305a;-webkit-tap-highlight-color:transparent}',
    '.arnSv{width:24px;height:24px;display:inline-block;vertical-align:middle;flex:0 0 auto}',
    '.arnHalf .arnPlaced .arnSv{width:21px;height:21px}',
    '.arnItem.sel{border-color:#7462e8;box-shadow:0 0 0 3px #7462e822;background:#f7f5ff}',
    '.arnItem.gone{display:none}',
    '.arnQ{font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif;font-weight:900;font-size:1.02rem;line-height:1.9;color:#1d3a4d;margin:4px 0 2px}',
    '.arnNote{font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif;font-size:.85rem;line-height:1.75;color:#5d49ca;margin:6px 0 0}',
    '@media (max-width:520px){.p1card{padding:14px}}',
    '.p1wrap{display:flex;flex-direction:column;min-height:calc(100dvh - 139px)}',
    '.p1card{flex:1 1 auto}',
    '.p1nav{margin-top:auto}',
    '.p1wrap:has(+ .p1book){min-height:calc(100dvh - 214px)}',
  ].join('');

  function injectCSS2() {
    if (document.getElementById('arncss')) return;
    var st = document.createElement('style');
    st.id = 'arncss';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* ---------- stage builders ---------- */
  function stageCover() {
    return '<div class="p1stage arnCover"><div class="p1chips"><span class="p1chip">' + UNIT + '</span><span class="p1chip">' + CHAPTER + '</span></div>'
      + '<h1 class="p1bigtitle">' + LESSON + '</h1>'
      + '<p class="arnSub">قِصَّةُ اسْتِمَاع</p>'
      + '<img class="arnCoverArt" src="' + q('arn-p1.webp') + '" alt="أَرْنُوبُ فِي الطَّبِيعَةِ مَعَ الشَّمْسِ">'
      + '<button class="p1btn" id="p1start" style="margin-top:8px">يلا نسمع</button><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageStory(i) {
    var s = ST[i];
    var h = '<div class="p1stage">';
    if (s.img) h += '<img class="arnPic" src="' + q(s.img) + '" alt="' + esc(s.alt) + '">';
    h += '<div class="arnLine' + (s.img ? '' : ' arnBig') + '">' + esc(s.t) + '</div>';
    if (!s.img) h += '<div class="arnOrn">✿ ❀ ✿</div>';
    return h + '<button class="p1btn light" id="p1csay" style="margin-top:10px">🔊 اسمع</button><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageAct1() {
    var h = '<div class="p1stage"><p class="arnNote" style="margin:0 0 2px">نَشَاطُ ١ — أَلَوِّنُ الْأَشْيَاءَ الَّتِي شَاهَدَهَا أَرْنُوبُ فِي الطَّبِيعَةِ</p><div class="arnCols">';
    COLS.forEach(function (c, i) {
      h += '<button class="arnCol" data-i="' + i + '">'
        + '<span class="arnArtWrap">'
        + '<span class="arnFill" style="-webkit-mask-image:url(' + q(c.fill) + ');mask-image:url(' + q(c.fill) + ');background:' + c.col + '"></span>'
        + '<img class="arnArt" src="' + q(c.art) + '" alt="' + c.name + '">'
        + '</span>'
        + '<span class="arnTk">✓</span><span class="arnNm">' + c.name + '</span></button>';
    });
    return h + '</div><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageAct2() {
    var h = '<div class="p1stage"><p class="arnNote" style="margin:0 0 2px">نَشَاطُ ٢ — أُرَتِّبُ مَعَ مَجْمُوعَتِي الْخُطُوَاتِ الَّتِي قَامَ بِهَا أَرْنُوبُ لِزِرَاعَةِ الزَّهْرَةِ</p><div class="arnSteps">';
    STEPS3.forEach(function (s, i) {
      h += '<button class="arnStep" data-i="' + i + '"><img src="' + q(s.img) + '" alt="' + s.name + '"><span class="arnCirc"></span></button>';
    });
    return h + '</div><p class="arnFb p1fb" id="p1fb"></p></div>';
  }
  function stageAct3() {
    var h = '<div class="p1stage"><p class="arnNote" style="margin:0 0 2px">نَشَاطُ ٣ — أُشَارِكُ مَعَ أُسْرَتِي تَصْمِيمَ لَوْحَةٍ جَمِيلَةٍ عَنِ الطَّبِيعَةِ (شَمْس - قَمَر - أَزْهَار)</p>'
      + '<div class="arnBoard"><div class="arnHalf day" data-w="day"><span class="arnHlab">النَّهَار</span><span class="arnPlaced"></span></div>'
      + '<div class="arnHalf night" data-w="night"><span class="arnHlab">اللَّيْل</span><span class="arnPlaced"></span></div></div><div class="arnTray">';
    ITEMS.forEach(function (it, i) {
      h += '<button class="arnItem" data-i="' + i + '">' + SVG[it.sv] + it.t + '</button>';
    });
    return h + '</div><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageAsk() {
    var h = '<div class="p1stage"><p class="arnQ">مَا الَّذِي فَعَلَهُ أَرْنُوبُ لِتُنْبِتَ الزَّهْرَةُ؟</p>'
      + '<button class="p1btn light" id="p1qrobot" style="padding:4px 10px;font-size:.8rem">🔊 اسمع السؤال</button><div style="width:100%;margin-top:8px">';
    QOPTS.forEach(function (o, i) { h += '<button class="p1opt" data-i="' + i + '" data-ans="' + o.ok + '">' + o.t + '</button>'; });
    return h + '</div><p class="p1fb" id="p1fb"></p></div>';
  }

  var STAGES = {
    cover: stageCover,
    st1: function () { return stageStory(0); }, st2: function () { return stageStory(1); },
    st3: function () { return stageStory(2); }, st4: function () { return stageStory(3); },
    st5: function () { return stageStory(4); }, st6: function () { return stageStory(5); },
    st7: function () { return stageStory(6); },
    act1: stageAct1, act2: stageAct2, act3: stageAct3, ask: stageAsk
  };

  function render(c) {
    cfg = c; injectCSS2();
    var pct = Math.round(((c.index + 1) / Math.max(1, c.total)) * 100);
    var h = '<div class="p1wrap">'
      + '<div class="p1top"><span class="p1lesson">' + LESSON + '</span><span class="p1count">' + toAr(c.index + 1) + ' من ' + toAr(c.total) + '</span></div>'
      + '<div class="p1bar"><span style="width:' + pct + '%"></span></div>'
      + '<article class="p1card arnCard p1card-' + (c.kind || '') + '" id="p1card">' + (STAGES[c.kind] ? STAGES[c.kind]() : '') + '</article>'
      + '<div class="p1nav' + (c.index === 0 ? ' p1first' : '') + '"><button class="p1btn light" id="p1prev"' + (c.index === 0 ? ' disabled' : '') + '>' + esc(c.prevLabel) + '</button>'
      + '<button class="p1btn" id="p1next">' + esc(c.index === c.total - 1 ? 'خَلَصْت ✓' : c.nextLabel) + '</button></div>'
      + '</div>';
    return h;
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
    if (/^st[1-7]$/.test(kind)) { play(SND[kind]); markDone(); }

    if (kind === 'act1') {
      play(SND.act1);
      var done = 0;
      [].slice.call(document.querySelectorAll('.arnCol')).forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.classList.contains('on')) return;
          b.classList.add('on'); done++;
          if (done === COLS.length) {
            fb('بَرَافُو! لَوَّنْتَ الشَّمْسَ وَالزَّهْرَةَ وَالْحَمَامَةَ.', true);
            markDone();
          } else {
            fb('أَحْسَنْتَ، لَوِّنِ الْبَاقِي.', true);
          }
        });
      });
    }

    if (kind === 'act2') {
      play(SND.act2);
      var order = 0, taps = [];
      [].slice.call(document.querySelectorAll('.arnStep')).forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.dataset.i;
          if (taps.indexOf(i) >= 0) return;
          order++; taps.push(i);
          b.querySelector('.arnCirc').textContent = toAr(order);
          b.classList.add('on');
          if (order < STEPS3.length) { fb('كَمِّلِ التَّرْتِيبَ.', true); return; }
          var ok = true;
          taps.forEach(function (idx, k) { if (STEPS3[idx].num !== k + 1) ok = false; });
          if (ok) { fb('بَرَافُو! حَفَرَ، ثُمَّ سَقَاهَا بِالْمَاءِ، فَنَبَتَتِ الزَّهْرَةُ.', true); markDone(); }
          else {
            fb('لَا، فَكِّرْ: مَاذَا يَفْعَلُ أَرْنُوبُ أَوَّلًا؟', false);
            setTimeout(function () {
              order = 0; taps = [];
              [].slice.call(document.querySelectorAll('.arnStep')).forEach(function (x) {
                x.classList.remove('on'); x.querySelector('.arnCirc').textContent = '';
              });
            }, 1200);
          }
        });
      });
    }

    if (kind === 'act3') {
      play(SND.act3);
      var sel = -1, placed = 0;
      var items = [].slice.call(document.querySelectorAll('.arnItem'));
      var halves = [].slice.call(document.querySelectorAll('.arnHalf'));
      items.forEach(function (b) {
        b.addEventListener('click', function () {
          items.forEach(function (x) { x.classList.remove('sel'); });
          b.classList.add('sel'); sel = +b.dataset.i;
          fb('دُوسْ عَلَى النِّصْفِ الَّذِي يَنْتَمِي إِلَيْهِ.', true);
        });
      });
      halves.forEach(function (h) {
        h.addEventListener('click', function () {
          if (sel < 0) { fb('اخْتَرْ عُنْصُرًا أَوَّلًا مِنْ تَحْتُ.', false); return; }
          var it = ITEMS[sel], b = items[sel];
          if (it.where === h.dataset.w) {
            var s = document.createElement('span'); s.innerHTML = SVG[it.sv];
            h.querySelector('.arnPlaced').appendChild(s);
            b.classList.remove('sel'); b.classList.add('gone');
            sel = -1; placed++;
            h.classList.add('hit');
            setTimeout(function () { h.classList.remove('hit'); }, 400);
            if (placed === ITEMS.length) { fb('بَرَافُو! لَوْحَةُ النَّهَارِ وَاللَّيْلِ جَاهِزَةٌ.', true); markDone(); }
            else fb('صَحِيح! بَاقِي ' + toAr(ITEMS.length - placed) + '.', true);
          } else {
            h.classList.add('bad');
            setTimeout(function () { h.classList.remove('bad'); }, 500);
            fb('لَا، ' + it.t + ' مَكَانُهُ فِي النَّصْفِ الْآخَرِ.', false);
          }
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
            fb('بَرَافُو! حَفَرَ حُفْرَةً وَسَقَاهَا بِالْمَاءِ.', true);
            markDone(); return;
          }
          if (qdone) return;
          b.classList.add('bad');
          setTimeout(function () { b.classList.remove('bad'); }, 450);
          fb('لَا، عُدْ إِلَى الْقِصَّةِ: مَاذَا فَعَلَ أَرْنُوبُ لِلزَّهْرَةِ؟', false);
        });
      });
    }
  }

  window.BT_ARN = { render: render, bind: bind, stop: stopAudio };
})();
