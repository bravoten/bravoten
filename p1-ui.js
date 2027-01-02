/* BravoTen — الصف الأول الابتدائي: درس حرف الألف — خطوات تفاعلية (شاشة لكل خطوة) */
(function () {
  'use strict';

  var SND = {
    cover: 'p1-s00.mp3', letter: 'p1-s01.mp3', name: 'p1-s02.mp3',
    draw: 'p1-s03a.mp3', trace: 'p1-s03b.mp3', traced: 'p1-s03c.mp3',
    vowels: 'p1-s04.mp3', va: 'p1-v-va.mp3', vu: 'p1-v-vu.mp3', vi: 'p1-v-vi.mp3',
    places: 'p1-s05.mp3', words: 'p1-s06.mp3', fish: 'p1-s07.mp3',
    chant: 'p1-w5.mp3', story: 'p1-w4.mp3', summary: 'p1-s10.mp3', home: 'p1-s11.mp3'
  };

  var WORDS = [
    { img: 'p1-word-asad.webp', w: 'أَسَد', snd: 'p1-w2-4.mp3' },
    { img: 'p1-word-umm.webp', w: 'أُمّ', snd: 'p1-w2-3.mp3' },
    { img: 'p1-word-ishara.webp', w: 'إِشَارَة', snd: 'p1-w2-2.mp3' },
    { img: 'p1-word-kas.webp', w: 'كَأْس', snd: 'p1-w2-1.mp3' },
    { img: 'p1-word-arnab.webp', w: 'أَرْنَب', snd: 'p1-w2-6.mp3' },
    { img: 'p1-word-udhun.webp', w: 'أُذُن', snd: 'p1-w2-8.mp3' }
  ];

  /* سمك نشاط ٢ من صفحة الكتاب: إحداثيات كنسبة من صورة الشريط */
  var FISH = [
    { img: 'p1-fish4.webp', ok: 1, name: 'أَ' },
    { img: 'p1-fish7.webp', ok: 0, name: 'ج' },
    { img: 'p1-fish8.webp', ok: 1, name: 'إِ' },
    { img: 'p1-fish6.webp', ok: 0, name: 'ص' },
    { img: 'p1-fish5.webp', ok: 1, name: 'أَ' },
    { img: 'p1-fish3.webp', ok: 0, name: 'ج' }
  ];


  var CHANT = [
    ['أَلِفٌ أَرْنَبٌ', 0.40],
    ['عِنْدَ الْمَلْعَبْ', 2.56],
    ['مَعَهُ كُرَةٌ', 5.04],
    ['جَاءَ لِيَلْعَبْ', 7.24]
  ];

  var AR = '٠١٢٣٤٥٦٧٨٩';
  function toAr(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]); }); }

  var cfg = null, cur = null, timers = [];

  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  var VER = '42';
  function play(src) {
    if (!src || !cfg || cfg.muted()) return null;
    try {
      if (cur) { cur.pause(); cur = null; }
      cur = new Audio(src + (src.indexOf('?') < 0 ? '?v=' + VER : ''));
      cur.preload = 'auto';
      cur.play().catch(function () {});
      return cur;
    } catch (e) { return null; }
  }
  function stopAudio() { if (cur) { try { cur.pause(); cur.currentTime = 0; } catch (e) {} cur = null; } clearTimers(); }

  /* ---------- CSS ---------- */
  var CSS = [
    "@font-face{font-family:'BTNaskh';src:url('noto-naskh-bold.woff2') format('woff2');font-weight:700;font-display:swap}",
    "@font-face{font-family:'BTAmiri';src:url('amiri-bold.woff2') format('woff2');font-weight:700;font-display:swap}",
    '.p1vcard b,.p1wcard b,.p1line,.p1form,.p1ex b,.p1chip,.p1big{font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif}',
    '.p1wrap{max-width:760px;margin:0 auto}',
    '.p1top{display:flex;justify-content:space-between;align-items:center;font-weight:900;color:var(--ink);margin-bottom:6px}',
    '.p1top .p1lesson{font-size:1.02rem}',
    '.p1top .p1count{color:#283a68;font-size:1.05rem;font-weight:900;letter-spacing:.5px}',
    '.p1bar{height:10px;border-radius:99px;background:#dcd8ea;overflow:hidden;margin-bottom:14px;direction:ltr}',
    '.p1bar span{display:block;height:100%;background:linear-gradient(90deg,#20a78e,#7ad9c4);transition:width .3s}',
    '.p1card{background:#fff;border:1px solid #eceaf4;border-radius:24px;box-shadow:0 12px 30px #283a680d;padding:18px;min-height:58vh;display:flex;flex-direction:column;justify-content:center}',
    '.p1stage{text-align:center}',
    '.p1hint{color:var(--muted);font-weight:700;margin:10px 0 0;font-size:.95rem}',
    '.p1nav{display:flex;gap:10px;justify-content:space-between;margin-top:14px}',
    '.p1nav .btn{flex:1}',
    '.p1nav .btn[disabled]{opacity:.45}',
    '.p1nav.p1first #p1next{display:none}',
    '.p1start{font-size:1.15rem;padding:15px 28px;margin-top:14px}',
    '.p1bigimg{width:min(300px,72vw);height:auto;display:inline-block}',
    '.p1bigletter{display:inline-block;font-family:\'BTNaskh\',serif;font-weight:700;font-size:clamp(170px,42vw,270px);line-height:1.15;color:#1789ad}',
    '.p1a-big{height:clamp(240px,56vh,420px);width:auto;display:inline-block}',
    '.p1a-cover{height:clamp(190px,38vh,330px)}',
    '.p1a-name{height:clamp(140px,24vh,210px);margin-bottom:10px}',
    '.p1a-card{height:min(25vh,223px);width:auto;max-width:100%;object-fit:contain;display:block;margin:0 auto}',
    '.p1a-sum{height:clamp(180px,27vh,240px);width:auto;display:block;margin:0 auto 4px}',
    '.p1a-sum+.p1chips{margin:4px 0}',
    '.p1a-sum+.p1chips .p1chip{font-size:1rem;padding:4px 14px}',
    '.p1hklab{margin:2px 0 4px;font-weight:900;color:#4b3fb0;font-size:.95rem}',
    '.p1hks{display:flex;gap:14px;justify-content:center;align-items:center;margin:0 0 6px}',
    '.p1hkp{flex:1 1 0;min-width:0;background:#eef1ff;border-radius:20px;display:flex;align-items:center;justify-content:center;padding:5px 2px}',
    '.p1hkp img{display:block;width:auto}',
    '.p1hkp.f img{height:152px}',
    '.p1hkp.d img{height:176px}',
    '.p1hkp.k img{height:156px}',
    '.p1bigbtn{background:none;border:0;padding:0;cursor:pointer;display:inline-block}',
    '.p1big{font-family:"Segoe UI",Tahoma,Arial,sans-serif;font-size:clamp(120px,42vw,260px);line-height:1;font-weight:700;color:#1f6f8b;background:none;border:0;padding:0;cursor:pointer;display:inline-block}',
    '.p1big:active{transform:scale(.97)}',
    '.p1glow{animation:p1pulse 1.6s ease-in-out infinite}',
    '@keyframes p1pulse{50%{transform:scale(1.06)}}',
    '.p1coverstage{position:relative}',
    '.p1bear{position:absolute;top:0;inset-inline-end:2px;font-size:clamp(44px,12vw,64px);line-height:1}',
    '.p1chips{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:12px 0}',
    '.p1chip{background:#e6f7f2;color:#0f7a63;border-radius:999px;padding:9px 18px;font-weight:900;font-size:1.15rem}',
    '.p1chip.alt{background:#eef1ff;color:#4b3fb0}',
    '.p1btn{border:0;border-radius:16px;padding:13px 20px;font-weight:900;font-size:1.02rem;background:linear-gradient(135deg,#7462e8,#5d49ca);color:#fff;box-shadow:0 4px 0 #4635a6;margin:6px}',
    '.p1btn.light{background:#fff;border:1px solid #e6e2f5;color:var(--ink);box-shadow:none}',
    '.p1btn:active{transform:translateY(2px)}',
    '.p1svg{width:min(240px,62vw);height:auto;display:block;margin:6px auto 0;touch-action:none}',
    '.p1svg path{fill:none;stroke:#1f6f8b;stroke-width:26;stroke-linecap:round}',
    '.p1svg .guide{stroke:#d7e6ee;stroke-width:26}',
    '.p1svg .ink{stroke:#20a78e;stroke-width:26}',
    '.p1svg .hz{stroke:#1f6f8b;stroke-width:12}',
    '.p1svg circle{fill:#20a78e}',
    '.p1vowels{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}',
    '.p1vcard{border:0;background:transparent;border-radius:20px;padding:12px 4px;cursor:pointer;min-width:0;overflow:hidden;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}',
    '.p1stage .p1fb:empty{display:none}',
    '.p1vcard b{display:block;font-family:\'BTNaskh\',serif;font-size:clamp(84px,25vw,158px);line-height:1.55;color:#1f6f8b;padding-top:.1em}',
    '.p1vcard small{color:var(--muted);font-weight:800}',
    '.p1vcard.on{background:#f1fdf9;box-shadow:inset 0 0 0 2px #20a78e}',
    '.p1places{display:grid;gap:6px}',
    '.p1place{border:1px solid #eceaf4;border-radius:18px;padding:7px;background:#fbfcff}',
    '.p1place .p1phead{display:flex;align-items:center;gap:10px;justify-content:flex-end;font-weight:900}',
    '.p1form{font-size:1.55rem;color:#1f6f8b;background:#eaf4f9;border-radius:12px;padding:0 12px}',
    '.p1ex{display:flex;align-items:center;gap:8px;justify-content:flex-end;margin-top:6px;flex-wrap:wrap}',
    '.p1ex img{width:48px;height:auto;border-radius:10px}',
    '.p1ex b{font-size:1.3rem}',
    '.p1snd{border:0;background:#eef1ff;color:#4b3fb0;border-radius:10px;padding:6px 10px;font-weight:900;cursor:pointer}',
    '.p1words{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}',
    '@media(min-width:640px){.p1words{grid-template-columns:repeat(3,1fr)}}',
    '.p1wcard{position:relative;border:2px solid #e6e2f5;background:#fff;border-radius:18px;padding:8px;cursor:pointer}',
    '.p1wcard img{width:100%;height:auto;max-height:92px;object-fit:contain;border-radius:12px;display:block}',
    '.p1wcard b{display:block;font-size:1.25rem;margin-top:6px}',
    '.p1wcard.done{border-color:#20a78e;background:#f1fdf9}',
    '.p1wcard .p1tick{position:absolute;top:6px;left:6px;width:28px;height:28px;border-radius:50%;background:#20a78e;color:#fff;font-weight:900;display:none;place-items:center}',
    '.p1wcard.done .p1tick{display:grid}',
    '.p1fishbox{position:relative;border-radius:18px;overflow:hidden;background:#eef8fd}',
    '.p1fishbox img{width:100%;height:auto;display:block}',
    '.p1fishbox .p1sway{animation:p1sway 6s ease-in-out infinite}',
    '@keyframes p1sway{50%{transform:translateX(6px)}}',
    '.p1fisher{text-align:center;margin-bottom:2px}',
    '.p1fisher img{width:132px;height:auto;display:inline-block}',
    '.p1fishgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:356px;margin:0 auto}',
    '.p1stage:has(.p1fishgrid){padding-top:2px}',
    '.p1card-fish,.p1card:has(.p1fishgrid){min-height:auto;padding-top:14px;padding-bottom:14px}',
    '.p1fz{border:0;padding:0;background:#e8f5fb;border-radius:14px;cursor:pointer;overflow:hidden;aspect-ratio:1.06;display:block}',
    '.p1fz img{width:100%;height:100%;object-fit:contain;display:block}',
    '.p1fz.hit{animation:p1pop .5s forwards}',
    '@keyframes p1pop{60%{transform:scale(1.25)}100%{transform:scale(.2);opacity:0}}',
    '.p1fz.bad{animation:p1shake .4s}',
    '@keyframes p1shake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}',
    '.p1chant{display:flex;flex-direction:column;gap:0;margin:0;width:100%}',
    '.p1card-chant .p1stage{display:flex;flex-direction:column;align-items:center;gap:6px}',
    '.p1card-chant .p1btn{margin:2px 0 0}',
    '.p1cline{display:block;width:100%;margin:0;text-align:center;font-family:\'BTNaskh\',serif;font-size:clamp(34px,16vw,62px);line-height:1.45;color:#0d2b36;opacity:.4;transition:opacity .25s}',
    '.p1cline.on{opacity:1}',
    '.p1card-chant,.p1card:has(.p1chant){min-height:auto;background:#eaf6fa;border-color:#eaf6fa;padding:10px 10px;gap:6px}',
    '.p1card-vowels,.p1card:has(.p1vowels){min-height:auto;padding-top:10px;padding-bottom:10px}',
    '.p1line{display:none;font-family:\'BTAmiri\',\'BTNaskh\',serif;font-size:clamp(34px,10vw,56px);font-weight:700;color:#8a94a6;transition:.2s;line-height:2.05;padding:4px 0}',
    '.p1line.on{display:block;color:#14324a}',
    '.p1storyimg{width:100%;max-width:520px;max-height:min(30vh,270px);height:auto;object-fit:contain;border-radius:0;display:block;margin:0 auto}',
    '.p1q{font-weight:900;font-size:1.15rem;color:#14324a;margin:10px 0 0}',
    '.p1opts{display:grid;gap:8px;margin-top:12px}',
    '.p1opt{border:2px solid #e6e2f5;background:#fff;border-radius:14px;padding:12px;font-weight:900;font-size:1.05rem;cursor:pointer}',
    '.p1opt.ok{border-color:#20a78e;background:#f1fdf9}',
    '.p1opt.no{border-color:#ffb4b4;background:#fff5f5}',
    '.p1fb{min-height:1.6em;font-weight:900;margin-top:8px}',
    '.p1fb.good{color:#15845d}.p1fb.bad{color:#a45c00}',
    '.p1book{position:static;display:block;margin:8px auto 10px;z-index:30;border:0;border-radius:999px;background:#192744;color:#fff;font-weight:900;padding:12px 16px;box-shadow:0 8px 22px #19274433;cursor:pointer}',
    '.p1modal{position:fixed;inset:0;z-index:40;background:#0e1526cc;display:none;align-items:center;justify-content:center;padding:12px}',
    '.p1modal.open{display:flex}',
    '.p1modal .p1sheet{background:#fff;border-radius:18px;max-width:min(860px,100%);max-height:92vh;overflow:auto;padding:12px;position:relative}',
    '.p1modal img{width:100%;height:auto;border-radius:12px;margin-bottom:10px;display:block}',
    '.p1drawbox{position:relative;display:inline-block;line-height:0;margin:0 auto;touch-action:none;-webkit-user-select:none;user-select:none}',
    '.p1drawbox .p1dink{display:block;height:clamp(280px,56vh,380px);width:auto}',
    '.p1drawstage{gap:4px}',
    '.p1drawctl{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:6px}',
    '.p1drawctl .p1hint{margin:0;font-size:.85rem}',
    '.p1drawstage .p1fb:empty{display:none}',
    '@media (max-width:520px){.p1drawbox .p1dink{height:min(56vh,380px)}.p1drawstage .p1hint{font-size:.8rem}.p1card{padding:14px}}',
    '.p1drawstage .p1hint{margin:4px 0 0;font-size:.9rem}',
    '.p1drawstage .p1fb{margin-top:2px;min-height:1.2em;font-size:.95rem}',
    '#p1drawbtn{padding:8px 18px;min-height:0;font-size:.98rem}',
    '.p1drawbox .p1dghost{position:absolute;left:0;top:0;height:100%;width:100%;opacity:.5}',
    '.p1drawbox .p1dink{position:relative;z-index:1}',
    '.p1drawbox .p1pen{position:absolute;left:50%;top:0;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:#20a78e;box-shadow:0 0 0 6px #20a78e33;z-index:2;pointer-events:none}',
    '.p1drawbox .p1pen.p1glow{animation:p1pulse 1.4s ease-in-out infinite}',
    '.p1modal .p1close{position:sticky;top:0;float:left;border:0;background:#192744;color:#fff;border-radius:12px;padding:8px 12px;font-weight:900;cursor:pointer;z-index:2}',
    '.p1wrap{display:flex;flex-direction:column;min-height:calc(100dvh - 139px)}',
    '.p1card{flex:1 1 auto}',
    '.p1nav{margin-top:auto}',
    '.p1wrap:has(+ .p1book){min-height:calc(100dvh - 214px)}',
  ].join('');
  function injectCSS() {
    if (document.getElementById('p1css')) return;
    var st = document.createElement('style');
    st.id = 'p1css'; st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* ---------- stage builders ---------- */
  function stageCover() {
    return '<div class="p1stage p1coverstage"><div class="p1bear">🧸</div>'
      + '<img class="p1a-big p1a-cover p1glow" src="p1-a-alif.png?v=43" alt="حرف الألف">'
      + '<p class="p1hint">دوس على «يلا نبدأ» وخلّينا نتعلّم حرف الأَلِف</p>'
      + '<button class="p1btn p1start" id="p1start">يلا نبدأ 🚀</button></div>';
  }
  function stageLetter() {
    return '<div class="p1stage"><button class="p1bigbtn p1glow" id="p1letter" aria-label="حرف الألف"><img class="p1a-big" src="p1-a-alif.png?v=43" alt="حرف الألف"></button>'
      + '<p class="p1hint">دوس على الحرف تسمعه</p><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageName() {
    return '<div class="p1stage"><img class="p1a-big p1a-name" src="p1-a-alif.png?v=43" alt="حرف الألف">'
      + '<div class="p1chips"><span class="p1chip">اسمه: أَلِف</span><span class="p1chip alt">صوته: أَ</span></div>'
      + '<p class="p1hint">افتح بقّك وقول: أَ</p>'
      + '<div><button class="p1btn" id="p1say">🔊 اسمع</button><button class="p1btn light" id="p1said">قلتها ✓</button></div></div>';
  }
  function stageDraw() {
    return '<div class="p1stage p1drawstage">'
      + '<div class="p1drawbox" id="p1drawbox">'
      + '<img class="p1dghost" src="p1-a-alif-ghost.png?v=43" alt="">'
      + '<img class="p1dink" id="p1ink" src="p1-a-alif.png?v=43" alt="حرف الألف">'
      + '<span class="p1pen" id="p1pen" style="display:none"></span>'
      + '</div>'
      + '<div class="p1drawctl"><button class="p1btn" id="p1drawbtn">✏️ ارسم معايا</button>'
      + '<p class="p1hint" id="p1dhint">دوس «ارسم معايا» تشوف الحرف بيتكتب</p></div>'
      + '<p class="p1fb" id="p1fb"></p></div>';
  }
  function stageVowels() {
    return '<div class="p1stage">'
      + '<div class="p1vowels">'
      + '<button class="p1vcard" data-snd="' + SND.va + '"><img class="p1a-card" src="p1-hk-fatha.png?v=32" alt="أَ"><small>الفتحة</small></button>'
      + '<button class="p1vcard" data-snd="' + SND.vu + '"><img class="p1a-card" src="p1-hk-damma.png?v=32" alt="أُ"><small>الضمة</small></button>'
      + '<button class="p1vcard" data-snd="' + SND.vi + '"><img class="p1a-card" src="p1-hk-kasra.png?v=32" alt="إِ"><small>الكسرة</small></button>'
      + '</div>'
      + '<button class="p1btn light" id="p1vsay">🔊 اسمع الشرح</button>'
      + '<p class="p1hint">دوس على كل كارت تسمع الصوت</p><p class="p1fb" id="p1fb"></p></div>';
  }
  function stagePlaces() {
    return '<div class="p1stage">'
      + '<div class="p1places">'
      + '<div class="p1place"><div class="p1phead"><span class="p1form">أَ</span><span>في أول الكلمة</span></div>'
      + '<div class="p1ex"><img src="p1-word-asad.webp?v=23" alt="أسد"><b>أَسَد</b><button class="p1snd" data-snd="p1-w2-4.mp3">🔊</button></div>'
      + '<div class="p1ex"><img src="p1-word-umm.webp?v=23" alt="أم"><b>أُمّ</b><button class="p1snd" data-snd="p1-w2-3.mp3">🔊</button></div></div>'
      + '<div class="p1place"><div class="p1phead"><span class="p1form">إِ</span><span>في أول الكلمة (كسرة)</span></div>'
      + '<div class="p1ex"><img src="p1-word-ishara.webp?v=23" alt="إشارة"><b>إِشَارَة</b><button class="p1snd" data-snd="p1-w2-2.mp3">🔊</button></div></div>'
      + '<div class="p1place"><div class="p1phead"><span class="p1form">ـأ</span><span>في وسط الكلمة</span></div>'
      + '<div class="p1ex"><img src="p1-word-kas.webp?v=23" alt="كأس"><b>كَأْس</b><button class="p1snd" data-snd="p1-w2-1.mp3">🔊</button></div></div>'
      + '</div>'
      + '<button class="p1btn light" id="p1psay" style="margin-top:12px">🔊 اسمع الشرح</button></div>';
  }
  function stageWords() {
    var h = '<div class="p1stage"><div class="p1words">';
    WORDS.forEach(function (w, i) {
      h += '<button class="p1wcard" data-i="' + i + '" data-snd="' + w.snd + '"><span class="p1tick">✓</span>'
        + '<img src="' + w.img + '?v=23" alt="' + esc(w.w) + '" loading="lazy"><b>' + esc(w.w) + '</b></button>';
    });
    h += '</div><p class="p1hint">دوس على كل كلمة تسمعها</p><p class="p1fb" id="p1fb"></p></div>';
    return h;
  }
  function stageFish() {
    var h = '<div class="p1stage"><div class="p1fisher"><img src="p1-fisherman.webp?v=42" alt="نشاط الصياد من صفحة الكتاب"></div><div class="p1fishgrid">';
    FISH.forEach(function (f, i) {
      h += '<button class="p1fz" data-i="' + i + '" data-ok="' + f.ok + '" aria-label="سمكة عليها ' + f.name + '"><img src="' + f.img + '?v=42" alt=""></button>';
    });
    h += '</div><p class="p1hint">دوس على السمك اللي عليه حرف الأَلِف</p><p class="p1fb" id="p1fb"></p></div>';
    return h;
  }

  function stageChant() {
    return '<div class="p1stage"><div class="p1chant">'
      + '<p class="p1cline on">أَلِفٌ أَرْنَبٌ ..<br>عِنْدَ الْمَلْعَبْ</p>'
      + '<p class="p1cline">مَعَهُ كُرَةٌ ..<br>جَاءَ يَلْعَبُ</p>'
      + '</div><button class="p1btn" id="p1csay">🔊 اسمع وأنشد</button></div>';
  }

  function stageStory() {
    return '<div class="p1stage"><img class="p1storyimg" src="p1-story.webp?v=42" alt="الأسد والأرنب">'
      + '<p class="p1q">مين اللي في صورة القصة؟</p>'
      + '<button class="p1btn light" id="p1stsay" style="margin-top:8px">🔊 اسمع سؤال القصة</button>'
      + '<div class="p1opts" id="p1opts">'
      + '<button class="p1opt" data-ok="1">الأسد والأرنب</button>'
      + '<button class="p1opt" data-ok="0">القطة والكلب</button>'
      + '<button class="p1opt" data-ok="0">السمكة والعصفور</button>'
      + '</div><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageSummary() {
    return '<div class="p1stage"><img class="p1a-sum" src="p1-a-alif.png?v=43" alt="حرف الألف">'
      + '<div class="p1chips"><span class="p1chip">صوته: أَ</span></div>'
      + '<p class="p1hklab">حركاته</p>'
      + '<div class="p1hks"><div class="p1hkp f"><img src="p1-hk2-fatha.png?v=42" alt="أَ"></div>'
      + '<div class="p1hkp d"><img src="p1-hk2-damma.png?v=42" alt="أُ"></div>'
      + '<div class="p1hkp k"><img src="p1-hk2-kasra.png?v=42" alt="إِ"></div></div>'
      + '<p style="font-weight:900;font-size:1.1rem">لقيته في: أَسَد · أُمّ · إِشَارَة</p>'
      + '<p class="p1hint">يلا نجرّب الأسئلة</p></div>';
  }

  var STAGES = {
    cover: stageCover, letter: stageLetter, name: stageName, draw: stageDraw,
    vowels: stageVowels, places: stagePlaces, words: stageWords, fish: stageFish,
    chant: stageChant, story: stageStory, summary: stageSummary
  };

  function render(c) {
    cfg = c; injectCSS();
    var pct = Math.round(((c.index + 1) / Math.max(1, c.total)) * 100);
    var h = '<div class="p1wrap">'
      + '<div class="p1top"><span class="p1lesson">حرف الأَلِف</span><span class="p1count">' + toAr(c.index + 1) + ' من ' + toAr(c.total) + '</span></div>'
      + '<div class="p1bar"><span style="width:' + pct + '%"></span></div>'
      + '<article class="p1card p1card-' + (c.kind || '') + '" id="p1card">' + (STAGES[c.kind] ? STAGES[c.kind]() : '') + '</article>'
      + '<div class="p1nav' + (c.index === 0 ? ' p1first' : '') + '"><button class="p1btn light" id="p1prev"' + (c.index === 0 ? ' disabled' : '') + '>' + esc(c.prevLabel) + '</button>'
      + '<button class="p1btn" id="p1next">' + esc(c.nextLabel) + '</button></div>'
      + '</div>'
      + '<button class="p1book" id="p1book"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style="vertical-align:-3px;margin-inline-end:6px"><path fill="none" stroke="#fff" stroke-width="1.9" stroke-linejoin="round" d="M12 6.6C10.4 5.4 8.3 4.8 6 4.8c-1 0-1.9.1-2.7.3v13.6c.8-.2 1.7-.3 2.7-.3 2.3 0 4.4.6 6 1.8 1.6-1.2 3.7-1.8 6-1.8 1 0 1.9.1 2.7.3V5.1c-.8-.2-1.7-.3-2.7-.3-2.3 0-4.4.6-6 1.8z"/><path fill="none" stroke="#fff" stroke-width="1.9" d="M12 6.6v13.6"/></svg>افتح صفحة الكتاب</button>'
      + '<div class="p1modal" id="p1modal"><div class="p1sheet"><button class="p1close" id="p1close">✕ إغلاق</button>'
      + '<img src="p1-page17.webp" alt="صفحة ١٧ من كتاب الوزارة"><img src="p1-page18.webp" alt="صفحة ١٨ من كتاب الوزارة"><img src="p1-page19.webp" alt="صفحة ١٩ من كتاب الوزارة">'
      + '</div></div>';
    return h;
  }

  function markDone() {
    var b = document.getElementById('p1next');
    if (b) b.classList.add('p1glow');
  }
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
    if (next) next.addEventListener('click', function () { stopAudio(); c.go(1); });
    var bk = document.getElementById('p1book'), md = document.getElementById('p1modal'), cl = document.getElementById('p1close');
    if (bk && md) bk.addEventListener('click', function () { md.classList.add('open'); });
    if (cl && md) cl.addEventListener('click', function () { md.classList.remove('open'); });

    var kind = c.kind;

    if (kind === 'cover') {
      play(SND.cover);
      var st = document.getElementById('p1start');
      if (st) st.addEventListener('click', function () { stopAudio(); c.go(1); });
    }

    if (kind === 'letter') {
      var L = document.getElementById('p1letter');
      L.addEventListener('click', function () {
        L.classList.remove('p1glow');
        play(SND.letter);
        fb('ده حرف الأَلِف', true);
        markDone();
      });
    }

    if (kind === 'name') {
      var say = document.getElementById('p1say'), said = document.getElementById('p1said');
      say.addEventListener('click', function () { play(SND.name); });
      said.addEventListener('click', function () {
        said.textContent = 'قلتها ✓';
        fb('برافو! قولها كمان مرة', true);
        markDone();
      });
    }

    if (kind === 'draw') { bindDraw(c); }

    if (kind === 'vowels') {
      var cards = [].slice.call(document.querySelectorAll('.p1vcard')), done = 0;
      var vsay = document.getElementById('p1vsay');
      vsay.addEventListener('click', function () { play(SND.vowels); });
      cards.forEach(function (b) {
        b.addEventListener('click', function () {
          play(b.dataset.snd || SND.vowels);
          if (!b.classList.contains('on')) { b.classList.add('on'); done++; }
          if (done >= 3) { fb('برافو! عرفت الحركات التلاتة', true); markDone(); }
          else fb('كمّل باقي الكروت', true);
        });
      });
    }

    if (kind === 'places') {
      var psay = document.getElementById('p1psay');
      psay.addEventListener('click', function () { play(SND.places); });
      [].slice.call(document.querySelectorAll('.p1snd')).forEach(function (b) {
        b.addEventListener('click', function () { play(b.dataset.snd); });
      });
    }

    if (kind === 'words') {
      var cards = [].slice.call(document.querySelectorAll('.p1wcard')), n = 0;
      cards.forEach(function (b) {
        b.addEventListener('click', function () {
          play(b.dataset.snd);
          if (!b.classList.contains('done')) { b.classList.add('done'); n++; }
          if (n >= cards.length) { fb('برافو! سمعت كل الكلمات', true); markDone(); }
          else fb('تمام — ' + toAr(n) + ' من ' + toAr(cards.length), true);
        });
      });
    }

    if (kind === 'fish') { bindFish(c); }

    if (kind === 'chant') {
      var lines = [].slice.call(document.querySelectorAll('.p1cline'));
      var btn = document.getElementById('p1csay');
      btn.addEventListener('click', function () {
        play(SND.chant);
        var t = [0.40, 5.04];
        lines.forEach(function (l) { l.classList.remove('on'); });
        lines[0].classList.add('on');
        t.forEach(function (sec, i) {
          timers.push(setTimeout(function () {
            lines.forEach(function (x) { x.classList.remove('on'); });
            if (lines[i]) lines[i].classList.add('on');
            if (i === t.length - 1) markDone();
          }, sec * 1000));
        });
      });
    }

    if (kind === 'story') {
      var stsay = document.getElementById('p1stsay');
      stsay.addEventListener('click', function () { play(SND.story); });
      var opts = [].slice.call(document.querySelectorAll('.p1opt'));
      opts.forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.dataset.ok === '1') {
            b.classList.add('ok');
            opts.forEach(function (x) { x.disabled = true; });
            fb('صح! الأسد والأرنب', true);
            if (c.fx && c.fx.ok) c.fx.ok();
            markDone();
          } else {
            b.classList.add('no'); b.disabled = true;
            fb('جرّب تاني', false);
          }
        });
      });
    }

    if (kind === 'summary') { play(SND.summary); }
  }

  /* ---------- drawing + tracing ---------- */
  function bindDraw(c) {
    var box = document.getElementById('p1drawbox'), ink = document.getElementById('p1ink'),
        pen = document.getElementById('p1pen'), hint = document.getElementById('p1dhint'),
        btn = document.getElementById('p1drawbtn');
    var traced = false, last = 0, drawing = false, demo = false;

    function reveal(p) {
      if (p <= 0) { ink.style.webkitMaskImage = 'none'; ink.style.maskImage = 'none'; ink.style.opacity = '0'; }
      else { ink.style.opacity = '1'; }
      var a = Math.max(0, p * 100 - 10).toFixed(1), b = Math.min(100, p * 100).toFixed(1);
      var g = 'linear-gradient(#000 ' + a + '%, rgba(0,0,0,0) ' + b + '%)';
      ink.style.webkitMaskImage = g; ink.style.maskImage = g;
      pen.style.top = (p * 100) + '%';
    }
    reveal(0);

    btn.addEventListener('click', function () {
      btn.disabled = true; demo = true;
      play(SND.draw);
      hint.textContent = 'بُصّ على الحرف وهو بيتكتب…';
      var t0 = null, dur = 2300;
      requestAnimationFrame(function step(now) {
        if (t0 === null) t0 = now;
        var p = Math.min(1, (now - t0) / dur);
        reveal(p);
        if (p < 1 && demo) { requestAnimationFrame(step); }
        else if (demo) {
          demo = false;
          timers.push(setTimeout(function () {
            reveal(0); last = 0;
            hint.textContent = 'دورك: امشي على الحرف من فوق لتحت';
            play(SND.trace); pen.style.display = 'block'; pen.classList.add('p1glow');
          }, 500));
        }
      });
    });

    function prog(e) {
      var r = box.getBoundingClientRect();
      return Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
    }
    box.addEventListener('pointerdown', function (e) {
      if (btn.disabled === false || demo) return;
      drawing = true;
      box.setPointerCapture && box.setPointerCapture(e.pointerId);
      var p = prog(e);
      if (p > last) { last = p; reveal(p); }
    });
    box.addEventListener('pointermove', function (e) {
      if (!drawing) return;
      var p = prog(e);
      if (p > last) { last = p; reveal(p); }
      if (last > 0.93 && !traced) {
        traced = true; reveal(1);
        pen.classList.remove('p1glow');
        play(SND.traced);
        fb('برافو! ده صوت أَ', true);
        if (c.fx && c.fx.ok) c.fx.ok();
        markDone();
      }
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      box.addEventListener(ev, function () { drawing = false; });
    });
  }

  /* ---------- fish game ---------- */
  function bindFish(c) {
    var zones = [].slice.call(document.querySelectorAll('.p1fz'));
    var need = zones.filter(function (z) { return z.dataset.ok === '1'; }).length;
    var got = 0;
    play(SND.fish);
    zones.forEach(function (z) {
      z.addEventListener('click', function () {
        if (z.classList.contains('hit')) return;
        if (z.dataset.ok === '1') {
          z.classList.add('hit');
          got++;
          if (c.fx && c.fx.ok) c.fx.ok();
          if (got >= need) { fb('برافو! مسكت كل السمك اللي عليه أَلِف', true); markDone(); }
          else fb('صح — ' + toAr(got) + ' من ' + toAr(need), true);
        } else {
          z.classList.add('bad');
          setTimeout(function () { z.classList.remove('bad'); }, 500);
          fb('جرّب تاني، دي مش أَلِف', false);
        }
      });
    });
  }

  window.BT_P1 = {
    render: render,
    bind: bind,
    stop: stopAudio,
    home: function () {
      return '<div class="p1home" style="margin-top:16px;background:#f1fdf9;border:1px solid #cdeee3;border-radius:18px;padding:16px;text-align:center">'
        + '<div style="font-size:2rem">🏠</div><b style="display:block;font-size:1.1rem;margin:4px 0">نشاط للبيت</b>'
        + '<p style="margin:4px 0 10px">دور مع بابا أو ماما في البيت على <b>تلات حاجات</b> بتبدأ بصوت <b>أَ</b>.</p>'
        + '<button class="p1btn light" id="p1homesay">🔊 اسمع</button></div>';
    },
    bindHome: function () {
      var b = document.getElementById('p1homesay');
      if (b) b.addEventListener('click', function () { play(SND.home); });
    }
  };
})();
