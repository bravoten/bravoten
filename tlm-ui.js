/* BravoTen — KG1 (رياض الأطفال): درس «أَنَا تَعَلَّمْت» (ص٦١) — ١١ خطوة تفاعلية */
(function () {
  'use strict';

  var VER = '1';

  var SND = {
    cover: 'tlm-s01.mp3', act1: 'tlm-s02.mp3', act2: 'tlm-s03.mp3', act2b: 'tlm-s04.mp3',
    act3: 'tlm-s05.mp3', act4: 'tlm-s06.mp3', letters: 'tlm-s07.mp3', words: 'tlm-s08.mp3',
    yourturn: 'tlm-s09.mp3', ask: 'tlm-q1.mp3', q1: 'tlm-q1.mp3', summary: 'tlm-s10.mp3'
  };
  var UNIT = 'أَنَا وَأُسْرَتِي';
  var LESSON = 'أَنَا تَعَلَّمْت';
  var CHAPTER = 'صَفْحَةُ ٦١';

  /* من كتاب الوزارة — صفحة ٦١ */
  var LET = ['أ', 'ب', 'م', 'ح', 'ج', 'د'];
  var LETN = ['الْأَلِف', 'الْبَاء', 'الْمِيم', 'الْحَاء', 'الْجِيم', 'الدَّال'];
  var PICS = [
    { img: 'tlm-hisan.webp', w: 'حِصَان', ok: 'ح', alt: 'ب' },
    { img: 'tlm-jamal.webp', w: 'جَمَل', ok: 'ج', alt: 'م' },
    { img: 'tlm-dub.webp', w: 'دُبّ', ok: 'د', alt: 'ج' },
    { img: 'tlm-bina.webp', w: 'بِنَايَة', ok: 'ب', alt: 'ت' },
    { img: 'tlm-asad.webp', w: 'أَسَد', ok: 'أ', alt: 'ب' }
  ];
  var WORDS = [
    { w: 'كَأْس', l: 'أ', n: 'الْأَلِف' },
    { w: 'لُعْبَة', l: 'ب', n: 'الْبَاء' },
    { w: 'مَوْز', l: 'م', n: 'الْمِيم' },
    { w: 'تِمْسَاح', l: 'ح', n: 'الْحَاء' }
  ];
  var PEOPLE = [
    { w: 'جَدَّة', ok: 'ج', alt: 'ح' },
    { w: 'جَدّ', ok: 'ج', alt: 'د' },
    { w: 'أُمّ', ok: 'أ', alt: 'م' },
    { w: 'أَب', ok: 'أ', alt: 'ب' }
  ];
  var ASKOPTS = [
    { t: 'ح', ok: 1 },
    { t: 'ج', ok: 0 },
    { t: 'ب', ok: 0 }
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
    "@font-face{font-family:'BTAmiri';src:url('amiri-bold.woff2') format('woff2');font-weight:700;font-display:swap}",
    '.p1vcard b,.p1wcard b,.p1line,.p1form,.p1ex b,.p1chip,.p1big{font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif}',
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
    '.p1wstrip{width:100%;max-width:520px;border-radius:14px;border:1px solid #e6eef5;display:block;margin:0 auto 10px}',
    '.p1words6{grid-template-columns:repeat(3,1fr)}',
    /* شاشة الفوز: ضغط الكارت عشان تدخل في ٣٩٠×٨٤٤ (على درس التَّاء بس) */
    'body.lam article.card.reward{padding:8px 10px 8px;min-height:0}',
    'body.lam article.card.reward .actions{display:flex;flex-direction:row;flex-wrap:wrap;gap:6px;margin-top:8px}',
    'body.lam article.card.reward .actions .btn{flex:1 1 30%;min-width:0;padding:7px 6px;font-size:.8rem;margin:0}',
    'body.lam article.card.reward img{max-height:40px;width:auto}',
    'body.lam article.card.reward .stars{margin:0}',
    'body.lam article.card.reward h2{font-size:.92rem;margin:0}',
    'body.lam article.card.reward p{margin:0;font-size:.78rem;line-height:1.2}',
    '.p1wcard.p1wtext{padding:12px 6px;justify-content:center;align-items:center}',
    '.p1wcard.p1wtext b{font-size:1.15rem}',
    '.p1wcard.p1wsilent{opacity:.5}',
    '.p1newword{display:flex;align-items:center;justify-content:center;gap:10px;background:#fff7e6;border:2px solid #f3d9a4;border-radius:18px;padding:7px 12px;margin:8px auto 6px;max-width:330px}',
    '.p1newword b{font-family:\'BTNaskh\',"Segoe UI",Tahoma,sans-serif;font-weight:400;font-size:1.55rem;color:#8a5a00}',
    '.p1nwlab{font-size:.8rem;font-weight:900;color:#a06a00;background:#ffe9b8;border-radius:99px;padding:3px 10px;white-space:nowrap}',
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
    '.p1place{border:1px solid #eceaf4;border-radius:18px;padding:7px 7px 12px;background:#fbfcff}',
    '.p1place .p1phead{display:flex;align-items:center;gap:10px;justify-content:flex-end;font-weight:900}',
    '.p1form{font-size:1.55rem;color:#1f6f8b;background:#eaf4f9;border-radius:12px;padding:0 12px}',
    '.p1ex{display:flex;align-items:center;gap:8px;justify-content:flex-end;margin-top:6px;flex-wrap:wrap}',
    '.p1ex img{width:48px;height:auto;border-radius:10px}',
    '.p1ex b{font-size:1.3rem;line-height:1.9;display:inline-block;padding-bottom:3px;white-space:nowrap}',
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
    '.p1card-chant .p1chant{gap:14px;padding:6px 2px}',
    '.p1card-chant .p1cline{font-size:clamp(17px,5.2vw,26px);line-height:2.1;margin:0;letter-spacing:0}',
    '.p1card-vowels,.p1card:has(.p1vowels){min-height:auto;padding-top:10px;padding-bottom:10px}',
    '.p1line{display:none;font-family:\'BTNaskh\',\'BTAmiri\',serif;font-size:clamp(34px,10vw,56px);font-weight:700;color:#8a94a6;transition:.2s;line-height:2.05;padding:4px 0}',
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
    '.p1drawbox{position:relative;display:inline-block;line-height:0;margin:0 auto;max-width:100%;touch-action:none;-webkit-user-select:none;user-select:none}',
    '.p1drawbox .p1dink{display:block;width:100%;max-width:100%;height:auto}',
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
    '.p1modal .p1close{position:sticky;top:0;float:left;border:0;background:#192744;color:#fff;border-radius:12px;padding:8px 12px;font-weight:900;cursor:pointer;z-index:2}'
  ]
  .concat([
    '.p1stext{font-family:\'BTNaskh\',serif;font-weight:400;font-size:1.02rem;line-height:1.95;color:#14324a;background:#fbfcff;border:1px solid #e6eef6;border-radius:14px;padding:10px 12px;margin:10px 0 0;text-align:center}',
    '.p1card-story .p1storyimg{max-height:min(26vh,225px)}',
    '.p1card-story .p1storyimg{max-height:min(15vh,130px);object-fit:contain}', '.p1card-story .p1stext{font-size:.86rem;line-height:1.62;padding:7px 9px;margin-top:6px}', '.p1card-story .p1q{font-size:.98rem;margin:8px 0 0}', '.p1card-story .p1opt{padding:7px 8px;font-size:.9rem;margin-top:6px}', '.p1card-story .p1btn.light{padding:6px 12px;font-size:.9rem;margin-top:4px!important}',
    '.p1card-story .p1opt{font-size:.98rem;padding:10px}',
    '.p1card-story .p1q{font-size:1.05rem;margin-top:12px}',
    '@font-face{font-family:BTNaskh;src:url("noto-naskh-bold.woff2") format("woff2");font-weight:400;font-display:swap}',
    '.p1vcard b,.p1wcard b,.p1line,.p1form,.p1ex b,.p1chip,.p1big,.p1cline,.p1bigletter{font-weight:400}',
    '.p1fishgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;max-width:356px;margin:8px auto 0}',
    '@media(min-width:640px){.p1fishgrid{grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;max-width:620px}}',
    '.p1fishgrid .p1fspot{position:relative;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;border:2px solid #e3eef7;background:#fff;border-radius:16px;padding:6px;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '.p1fishgrid .p1fspot img{width:auto!important;height:auto!important;max-width:62%!important;max-height:62%!important;object-fit:contain;display:block;border-radius:0}',
    '.p1fspot.on{box-shadow:inset 0 0 0 4px #20a78e;background:#20a78e26}',
    '.p1fspot.on::after{content:"✓";position:absolute;right:4px;top:0;transform:none;font-size:22px;font-weight:900;color:#0f7a63;text-shadow:0 0 8px #fff}',
    '.p1fspot.bad{animation:p1shake .4s}',
    '.p1v4{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:12px 0}',
    '@media(min-width:640px){.p1v4{grid-template-columns:repeat(4,minmax(0,1fr))}}',
    '.p1v4 .p1vcard{padding:12px 6px;gap:6px;border-radius:18px;background:#fff;border:1px solid #e6eef6;min-height:186px;justify-content:center;overflow:visible}',
    '.p1v4 .p1vcard img{width:auto;max-width:100%;display:block;border-radius:0}',
    '.p1v4 .p1vcard small{font-size:.8rem;font-weight:800}',
    /* ضبط أحجام الشاشات الطويلة عشان كل خطوة تدخل ٣٩٠×٨٤٤ من غير سكرول */
    '.p1card-vowels .p1v4 img{height:118px!important}',
    '.p1card-vowels .p1v4 .p1vcard{min-height:150px}',
    '.p1card-vowels .p1v4{margin:8px 0}',
    '.p1card-story .p1storyimg{width:100%!important;max-width:100%!important;max-height:min(21vh,178px)!important;object-fit:contain}',
    '.p1card-story .p1stext{font-size:.78rem;line-height:1.5;padding:6px 8px;margin-top:4px}',
    '.p1card-story .p1q{font-size:.92rem;margin:6px 0 0}',
    '.p1card-story .p1opts{display:flex!important;gap:6px!important;margin-top:8px}',
    '.p1card-story .p1opt{flex:1 1 0;min-width:0;padding:6px 4px;font-size:.82rem}',
    '.p1card-story .p1opt{padding:6px 8px;font-size:.85rem}',
    '.p1card-story .p1btn.light{padding:5px 10px;font-size:.85rem}',
    '.p1card-summary .p1a-sum{height:clamp(120px,18vh,160px)}',
    '.p1card-summary .p1hkp img{height:104px!important}',
    '.p1card-summary .p1hks{gap:8px;margin-bottom:4px}',
    '.p1card-summary p{margin:3px 0}',
    '.p1card-summary .p1hklab{margin:0 0 2px}',
    '.p1card-summary .p1btn{padding:9px 16px;font-size:.95rem}',
    '.p1card-summary .p1hint{font-size:.82rem}',
    '.p1card-summary .p1a-sum{width:min(92px,26vw)!important;margin-bottom:2px!important}',
    '.p1card-summary .p1chips{margin:2px 0 4px}',
    '.p1card-summary .p1hks{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;max-width:340px;margin:4px auto 2px}',
    '.p1card-summary .p1hkp{min-height:96px;padding:4px}',
    '.p1card-summary .p1hkp img{height:84px!important}',
    '.p1card-summary .p1newword{padding:4px 8px;margin:4px auto 2px;gap:6px}',
    '.p1card-summary .p1newword b{font-size:1.25rem}',
    '.p1card-summary .p1newword img{height:30px!important}',
    '.p1card-summary .p1nwlab{font-size:.72rem;padding:2px 8px}',
    '.p1card-summary .p1jline{font-size:.92rem;margin:2px 0}',
    '.p1card-vowels .p1v4 .p1vcard{min-height:132px}',
    '@media(max-width:639px){.p1fishgrid .p1fspot{height:auto!important}}',
    '@media(max-width:639px){.p1fishgrid .p1fspot{height:auto!important;min-height:0!important;border-radius:50%!important}.p1fishgrid .p1fspot img{max-height:78%!important;max-width:78%!important}}',
    '.p1card-vowels .p1v4 .p1vcard{padding:5px 4px;min-height:0;gap:2px}',
    '.p1card-vowels .p1v4 img.p1hklet{height:84px!important;width:auto}',
    '.p1card-vowels .p1v4 img.p1hkw{height:34px!important;width:auto;border-radius:8px}',
    '.p1card-vowels .p1v4 img{height:96px!important}',
    '.p1card-vowels .p1v4{margin:2px 0;gap:8px}',
    '.p1card-places .p1places{gap:4px}',
    '.p1card-places .p1place{padding:5px 7px 7px}',
    '.p1card-places .p1ex{margin-top:3px}',
    '.p1card-summary .p1hks{margin:2px auto}',
    '.p1card-summary .p1btn{padding:7px 14px}',
    '.p1hks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;max-width:320px;margin:10px auto}',
    '@media(min-width:640px){.p1hks{grid-template-columns:repeat(4,minmax(0,1fr));max-width:620px}}',
    '.p1hkp{display:flex;align-items:center;justify-content:center;min-height:150px;background:#fff;border:1px solid #e6eef6;border-radius:16px;padding:8px}',
    '.p1hkp img{width:auto;max-width:100%;display:block}',
    '.p1bigbtn .p1a-big{height:auto;width:min(280px,74vw);max-height:46vh;object-fit:contain}',
    '.p1a-big{object-fit:contain}',
    '.p1a-cover{height:auto;width:min(250px,66vw)}',
    '.p1a-name{height:auto;width:min(170px,45vw);margin-bottom:10px}',
    '.p1a-sum{height:auto;width:min(150px,40vw);display:block;margin:0 auto 4px}',
    '.p1drawboxh .p1dink{width:min(280px,74vw);height:auto}',
    '.p1drawboxh .p1penh{top:50%;left:100%;margin:-11px 0 0 -11px}',
    '.p1drawstage .p1drawboxh{line-height:0}',
    '.p1pcs{display:flex;gap:16px;justify-content:center;align-items:center;margin:4px 0}',
    '.p1pc{border:0;background:none;padding:0;cursor:pointer;flex:0 0 auto;width:min(78px,21vw)}',
    '.p1pc img{width:100%;height:auto;display:block;transition:transform .25s,opacity .25s}',
    '.p1pc.on{opacity:.4;transform:scale(.88)}',
    '.p1jout .p1a-sum{width:min(150px,40vw);margin-top:2px}',
    '.p1jgoal{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin:0 0 2px}',
    '.p1jgoal img{height:56px;width:auto;border-radius:10px}',
    '.p1jgoal .p1chip{white-space:nowrap;font-size:.95rem;padding:6px 12px}',
    '.p1jout{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin:4px 0 0}',
    '.p1jout img{height:44px;width:auto;border-radius:8px}',
    '.p1jout .p1chips{margin:0}',
    '.p1jout .p1chip{font-size:.95rem;padding:6px 12px}',
    '.p1jaddstage .p1fb{margin-top:4px;min-height:1.2em;font-size:.95rem}',
    '.p1card:has(.p1fishgrid){min-height:min(47vh,392px)!important;padding-top:10px!important;padding-bottom:10px!important}',
    '.p1stage:has(.p1fishgrid){flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0;width:100%}',
    '.p1fishgrid{grid-template-columns:repeat(4,minmax(0,1fr))!important;grid-auto-rows:auto!important;gap:6px!important;max-width:100%!important;margin:0 auto!important;flex:0 0 auto}',
    '.p1fishgrid .p1fspot{padding:0!important;border-radius:50%!important;aspect-ratio:1/1!important;min-height:0!important;height:auto!important;width:100%!important;justify-self:center!important}',
    '@media(min-width:640px){.p1fishgrid{grid-template-columns:repeat(4,minmax(0,1fr))!important;grid-auto-rows:1fr!important}}',
    '.p1fishgrid .p1fspot.on::after{font-size:20px!important}',
    '.p1card-fish .p1fishgrid{grid-auto-rows:auto!important}',
    '.p1card-fish .p1fishgrid .p1fspot img{max-height:78%!important;max-width:78%!important}'
    ,'.p1card-summary .p1hks{gap:5px!important}'
    ,'.p1card-summary .p1hkp{min-height:80px!important;padding:3px!important}'
    ,'.p1card-summary .p1hkp img{height:70px!important}'
    ,'.p1card-summary .p1newword{padding:3px 8px!important;margin:3px auto 2px!important}'
    ,'.p1card-summary .p1chips{margin:0 0 2px!important}'
    ,'.p1card-summary .p1jline{margin:0!important}'
    ,'.p1card-summary .p1btn{padding:6px 12px!important}'
    ,'.p1card-summary .p1newword img{height:26px!important}'
  ]).concat([
    ".p1maze{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;max-width:320px;margin:2px auto 0}",
    ".p1mshot{position:relative;border:3px solid #e7e9f2;border-radius:16px;background:#fff;padding:3px;display:flex;align-items:center;justify-content:center;height:min(15vh,112px);overflow:hidden}",
    ".p1mshot img{width:100%;height:100%;object-fit:contain}",
    ".p1mshot.on{border-color:#22a06b;background:#eafaf3}",
    ".p1mshot.bad{border-color:#e0483d;background:#fdeceb}",
    ".p1mshot small{position:absolute;bottom:1px;inset-inline-start:3px;background:rgba(0,0,0,.55);color:#fff;font-size:.58rem;padding:1px 6px;border-radius:8px}",
    ".p1shadowimg{height:min(24vh,196px);width:auto;margin:0 auto;display:block}",
    ".p1certimg{width:100%;max-height:min(14vh,104px);object-fit:contain;display:block;margin:0 auto 4px;border-radius:10px}",
    ".p1colrow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;max-width:340px;margin:0 auto}",
    ".p1twocol{display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:320px;margin:0 auto}",
    ".p1pick{background:#fff;border:3px solid #e7e9f2;border-radius:16px;padding:4px;display:flex;flex-direction:column;align-items:center;gap:2px}",
    ".p1pick img{width:100%;height:min(17vh,132px);object-fit:contain}",
    ".p1pick.on{border-color:#22a06b;background:#eafaf3}",
    ".p1pick b{font-size:1rem;font-family:'BTNaskh',\"Segoe UI\",Tahoma,sans-serif}",
    ".p1wcard.p1wpic img{height:min(9vh,62px);width:auto;max-width:100%;object-fit:contain;border-radius:8px;margin:0 auto 2px;display:block}",
    ".p1chip.p1sndbtn{cursor:pointer;border:0;background:#eef7f4;color:#0f7a63}",
    ".p1card-shapes .p1chips{gap:6px}",
    ".p1card-shapes .p1sndbtn{padding:7px 13px;white-space:nowrap}",
    ".p1colrow5 .p1pick{padding:3px}",
    ".p1colrow5 .p1pick img{height:min(10vh,80px)}",
    ".p1colrow5 .p1pick b{font-size:.8rem}",
    ".p1hunt{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;max-width:330px;margin:2px auto 0}",
    "body.lam .p1hunt{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;max-width:340px;margin:10px auto 0}",
    ".p1shapegrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;max-width:334px;margin:0 auto}",
    ".p1shapecard{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:3px;background:#fff;border:2px solid #d9e8f0;border-radius:16px;padding:5px 5px 4px}",
    ".p1shapecard img{width:100%;height:auto;display:block;border-radius:10px;background:#fff}",
    ".p1shwrow{display:flex;gap:5px;flex-wrap:wrap;justify-content:center;align-items:center}",
    ".p1shw{border:0;background:#eef7f4;color:#0f7a63;font-family:'BTNaskh',\"Segoe UI\",Tahoma,sans-serif;font-size:1.02rem;line-height:1.15;padding:3px 10px;border-radius:12px;cursor:pointer;white-space:nowrap}",
    "body.lam .p1tile img{height:min(30vh,232px);width:100%;object-fit:contain;border-radius:18px}",
    ".p1tile{padding:0;border:0;background:none;cursor:pointer;line-height:0}",
    ".p1tile img{width:100%;height:auto;display:block;border-radius:14px;border:3px solid transparent}",
    ".p1tile.on img{border-color:#22a06b}",
    ".p1tile.bad img{border-color:#e0483d}",
    ".p1tile.tried img{border-color:#c2c8d8;opacity:.7}",
    ".p1revealwrap{position:relative;display:inline-block;width:min(250px,68vw);line-height:0;cursor:pointer;margin:0 auto}",
    ".p1revealwrap img{width:100%;height:auto;display:block;border-radius:14px}",
    ".p1revealwrap.done{width:min(180px,50vw)}",
    ".p1revealwrap img{transition:opacity .25s ease}",
    ".p1names{display:flex;gap:10px;justify-content:center;margin-top:10px;flex-wrap:wrap}",
    ".p1name{font-size:1.2rem;padding:8px 18px;border:2px solid #cfe3dc;background:#eef7f4}",
    ".p1name.on{background:#e6f7ee;border-color:#22a06b;color:#0f7a63}",
    ".p1name.bad{border-color:#e0483d;color:#a4261d}",
    ".p1colrow4{grid-template-columns:repeat(4,minmax(0,1fr));max-width:356px;gap:5px}",
    ".p1colrow4 .p1pick{padding:3px;border-width:2px}",
    ".p1colrow4 .p1pick img{height:min(15vh,120px)}",
    ".p1colrow4 .p1pick b{font-size:.9rem}",
    ".p1shapecard .p1shlab{font-size:.82rem;color:#0f7a63;background:#eef7f4;border-radius:999px;padding:1px 11px;font-weight:900;margin:1px 0 2px}",
    ".p1shapestage .p1shapecard img{max-height:min(9.5vh,82px);width:auto;margin:0 auto}",
    ".p1ans{display:flex;gap:10px;justify-content:center;margin-top:8px;flex-wrap:wrap}",
    ".p1ans .p1shw{font-size:1.15rem;padding:7px 20px;border:2px solid #cfe3dc}",
    ".p1ans .p1shw.on{background:#e6f7ee;border-color:#22a06b}",
    ".p1cgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;max-width:326px;margin:0 auto}",
    ".p1cpic{border:3px solid #e7e9f2;background:#fff;border-radius:18px;padding:6px;line-height:0;cursor:pointer;-webkit-tap-highlight-color:transparent}",
    ".p1cpic img{width:100%;height:auto;max-height:min(14vh,112px);object-fit:contain;display:block;border-radius:12px}",
    ".p1cpic.on{border-color:#22a06b;background:#eafaf3}",
    ".p1cpic.bad{border-color:#e0483d;background:#fdeeec}",
    '.p1mazewrap{position:relative;display:inline-block;width:100%;max-width:340px;line-height:0}',
    '.p1mazewrap img{width:100%;height:auto;display:block;border-radius:12px}',
    '.p1mazezone{position:absolute;background:transparent;border:0;padding:0;border-radius:14px;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '.p1mazezone.on{box-shadow:0 0 0 3px #2e9e5b inset;background:rgba(46,158,91,.16)}',
    '.p1mazezone.bad{box-shadow:0 0 0 3px #d33 inset;background:rgba(211,51,51,.14)}',
  ]).join('');
  var AEXTRA = [
    '.p1bigtitle{font-family:\'BTNaskh\',serif;font-weight:900;font-size:1.9rem;line-height:1.35;color:#5b2d8e;margin:0;text-align:center}',
    '.p1bigtitle.sm{font-size:1.5rem}',
    '.p1duo{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;max-width:330px;margin:0 auto}',
    '.p1duocell{display:flex;flex-direction:column;align-items:center;gap:2px}',
    '.p1duocell img{height:96px;width:auto;max-width:100%;object-fit:contain}',
    '.p1duocell b{font-family:\'BTNaskh\',serif;font-size:.95rem;color:#283a68}',
    '.p1card2{background:#fff;border:1.5px solid #d9d5ea;border-radius:16px;padding:6px 4px;display:flex;flex-direction:column;align-items:center;gap:2px;line-height:1.2}',
    '.p1card2 img{height:118px;width:100%;max-width:100%;object-fit:contain;display:block}',
    '.p1card2 b{font-family:\'BTNaskh\',serif;font-size:.92rem;color:#283a68}',
    '.p1card2.on{border-color:#7ad9a8;background:#e9f7ef}',
    '.p1photo2{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;max-width:330px;margin:6px auto 0}',
    '.p1photo2 img{width:100%;height:auto;border-radius:12px;display:block}',
    '.p1askimg{height:min(26vh,205px);width:auto;margin:0 auto;display:block;border-radius:12px}',
    '.p1pairs{display:flex;flex-direction:column;gap:9px;width:100%;max-width:340px;margin:0 auto}',
    '.p1pair{display:flex;flex-direction:row;align-items:center;gap:10px;background:#fbf9ff;border:1.5px solid #e6e2f2;border-radius:16px;padding:6px 8px}',
    '.p1pair img{width:128px;flex:0 0 128px;height:auto;border-radius:10px;display:block}',
    '.p1pair.on{border-color:#7ad9a8;background:#eefaf2}',
    '.p1pairkeys{display:flex;flex-direction:column;gap:7px}',
    '.p1key{background:#fff;border:1.5px solid #d9d5ea;border-radius:14px;padding:3px;width:88px;height:72px;display:flex;align-items:center;justify-content:center;cursor:pointer}',
    '.p1key img{height:58px;width:auto;max-width:100%;object-fit:contain;border-radius:8px}',
    '.p1key.dim{opacity:.45}',
    '.p1key.bad{animation:p1shake .4s}',
    '.p1phrase{display:flex;align-items:center;gap:8px;background:#fff;border:1.5px solid #d9d5ea;border-radius:16px;padding:8px 12px;width:100%;max-width:330px;direction:rtl}',
    '.p1phrase img{height:58px;width:auto;object-fit:contain}',
    '.p1phrase .p1heart{font-size:1.15rem;line-height:1}',
    '.p1phrase b{font-family:\'BTNaskh\',serif;font-size:1rem;color:#283a68}',
    '.p1phrase.on{border-color:#7ad9a8;background:#e9f7ef}',
    '.p1stage{justify-content:flex-start;padding-top:2px}',
    '.p1circrow{display:flex;flex-direction:column;gap:7px;width:100%;max-width:205px;margin:0 auto}',
    '.p1circ{background:#fff;border:1.5px solid #d9d5ea;border-radius:16px;padding:6px;line-height:0}',
    '.p1circ img{width:100%;height:auto;border-radius:10px;display:block}'
    ,'.p1circrow .p1circ{display:flex;justify-content:center}',
    '.p1circ.on{border-color:#e8a800;box-shadow:0 0 0 4px #ffe9a8 inset;border-radius:50%}',
    '.p1circ.bad{animation:p1shake .4s}'
,
    '.p1scene{position:relative;display:block;border-radius:14px;overflow:hidden;line-height:0}',
    '.p1scene img{width:100%;height:auto;display:block}',
    '.p1zone{position:absolute;background:transparent;border:2px solid transparent;border-radius:12px;padding:0}',
    '.p1zone.done{border-color:#ffcf3f;background:rgba(255,255,255,.14)}',
    '.p1treelabels{position:relative;height:44px;margin-top:8px;width:100%;flex:0 0 auto}',
    '.p1treelab{position:absolute;top:0;transform:translateX(-50%);white-space:nowrap;font-family:\'BTNaskh\',serif;font-weight:700;font-size:.8rem;padding:7px 9px;border-radius:12px;border:1.5px solid #d9d5ea;background:#fff;color:#283a68;line-height:1.3}',
    '.p1treelab.done{background:#e9f7ef;border-color:#7ad9a8;color:#1d7a4d}',
    '.p1colour{position:relative;display:inline-block;line-height:0;max-width:100%}',
    '.p1colour img.p1lineart{display:block;max-height:min(32vh,262px);width:auto;max-width:100%}',
    '.p1colour canvas{position:absolute;left:0;top:0;touch-action:none}',
    '.p1treebox{position:relative;display:inline-block;line-height:0}',
    '.p1treebox img{display:block;max-height:min(30vh,235px);width:auto;max-width:100%}',
    '.p1tdot{position:absolute;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:3px dashed #fff;background:rgba(255,255,255,.45);padding:0;box-shadow:0 2px 6px rgba(0,0,0,.18)}',
    '.p1tdot.on{background:#39b54a;border-style:solid;border-color:#2b8f39}',
    '.p1tdot.bad{background:#e0483d;border-color:#b3322a}',
    '.p1partrow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:10px;width:100%}',
    '.p1part{display:flex;flex-direction:column;align-items:center;gap:2px;background:#fff;border:1.5px solid #d9d5ea;border-radius:14px;padding:6px 3px;line-height:1.2}',
    '.p1part img{height:44px;width:auto;object-fit:contain}',
    '.p1part b{font-family:\'BTNaskh\',serif;font-size:.78rem;color:#283a68}',
    '.p1part.sel{border-color:#e8a800;box-shadow:0 0 0 3px #ffe9a8}',
    '.p1part.on{background:#e9f7ef;border-color:#7ad9a8}',
    '.p1drawrow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%;max-width:340px;margin:0 auto}',
    '.p1drcard{background:#fdf6ec;border:1.5px solid #f0d9b8;border-radius:14px;padding:6px 4px;display:flex;flex-direction:column;align-items:center;gap:4px;line-height:1.2}',
    '.p1drcard img{height:76px;width:100%;max-width:100%;object-fit:contain;display:block}',
    '.p1drcard b{font-family:\'BTNaskh\',serif;font-size:.78rem;color:#283a68}',
    '.p1drcard.on{border-color:#7ad9a8;background:#e9f7ef}',
    '.p1drcard.bad{animation:p1shake .4s}',
    '.p1dotrow{display:flex;gap:10px;justify-content:center;align-items:center;margin-top:6px;flex-wrap:nowrap}',
    '.p1card{display:flex;flex-direction:column}',
    '.p1card>.p1stage{flex:1 1 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}',
    '.p1tdot{animation:p1pulse 1.8s ease-in-out infinite}',
    '@keyframes p1pulse{0%,100%{box-shadow:0 2px 6px rgba(0,0,0,.18),0 0 0 0 rgba(255,255,255,.55)}50%{box-shadow:0 2px 6px rgba(0,0,0,.18),0 0 0 7px rgba(255,255,255,0)}}',
'.p1colrows{display:flex;flex-direction:column;gap:8px;width:100%;max-width:330px;margin:0 auto}',
    '.p1colrow{display:flex;align-items:center;gap:10px;background:#fff;border:1.5px solid #d9d5ea;border-radius:14px;padding:7px 12px;direction:rtl;line-height:1.2}',
    '.p1colrow img{height:38px;width:38px;object-fit:contain;flex:0 0 38px}',
    '.p1colrow span{font-family:\'BTNaskh\',serif;font-weight:700;font-size:1.02rem;color:#283a68}',
    '.p1colrow.done{border-color:#7ad9a8;background:#e9f7ef}',
    '.p1pick{padding:8px 4px;display:flex;flex-direction:column;align-items:center;gap:4px;min-height:0}',
    '.p1pick img{height:56px;width:auto;max-width:100%;object-fit:contain;margin:0 auto;display:block}',
    '.p1pick b{font-size:.9rem}',
    '.p1dotrow .p1filldot{width:46px;height:46px;flex:0 0 46px;border-radius:50%;background:#fff;border:1.5px solid #e6e2f2}',
    '.p1dotrow .p1filldot img{width:100%;height:100%;object-fit:contain;padding:2px}',
    '.p1wrap{display:flex;flex-direction:column;min-height:calc(100dvh - 139px)}',
    '.p1card{flex:1 1 auto}',
    '.p1nav{margin-top:auto}',
    '.p1wrap:has(+ .p1book){min-height:calc(100dvh - 214px)}',
  ].join('');var AEXTRA = [
    '.p1bigtitle{font-family:\'BTNaskh\',serif;font-weight:900;font-size:1.9rem;line-height:1.35;color:#5b2d8e;margin:0;text-align:center}',
    '.p1bigtitle.sm{font-size:1.5rem}',
    '.p1duo{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;max-width:330px;margin:0 auto}',
    '.p1duocell{display:flex;flex-direction:column;align-items:center;gap:2px}',
    '.p1duocell img{height:96px;width:auto;max-width:100%;object-fit:contain}',
    '.p1duocell b{font-family:\'BTNaskh\',serif;font-size:.95rem;color:#283a68}',
    '.p1card2{background:#fff;border:1.5px solid #d9d5ea;border-radius:16px;padding:6px 4px;display:flex;flex-direction:column;align-items:center;gap:2px;line-height:1.2}',
    '.p1card2 img{height:118px;width:100%;max-width:100%;object-fit:contain;display:block}',
    '.p1card2 b{font-family:\'BTNaskh\',serif;font-size:.92rem;color:#283a68}',
    '.p1card2.on{border-color:#7ad9a8;background:#e9f7ef}',
    '.p1photo2{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;max-width:330px;margin:6px auto 0}',
    '.p1photo2 img{width:100%;height:auto;border-radius:12px;display:block}',
    '.p1askimg{height:min(26vh,205px);width:auto;margin:0 auto;display:block;border-radius:12px}',
    '.p1pairs{display:flex;flex-direction:column;gap:9px;width:100%;max-width:340px;margin:0 auto}',
    '.p1pair{display:flex;flex-direction:row;align-items:center;gap:10px;background:#fbf9ff;border:1.5px solid #e6e2f2;border-radius:16px;padding:6px 8px}',
    '.p1pair img{width:128px;flex:0 0 128px;height:auto;border-radius:10px;display:block}',
    '.p1pair.on{border-color:#7ad9a8;background:#eefaf2}',
    '.p1pairkeys{display:flex;flex-direction:column;gap:7px}',
    '.p1key{background:#fff;border:1.5px solid #d9d5ea;border-radius:14px;padding:3px;width:88px;height:72px;display:flex;align-items:center;justify-content:center;cursor:pointer}',
    '.p1key img{height:58px;width:auto;max-width:100%;object-fit:contain;border-radius:8px}',
    '.p1key.dim{opacity:.45}',
    '.p1key.bad{animation:p1shake .4s}',
    '.p1phrase{display:flex;align-items:center;gap:8px;background:#fff;border:1.5px solid #d9d5ea;border-radius:16px;padding:8px 12px;width:100%;max-width:330px;direction:rtl}',
    '.p1phrase img{height:58px;width:auto;object-fit:contain}',
    '.p1phrase .p1heart{font-size:1.15rem;line-height:1}',
    '.p1phrase b{font-family:\'BTNaskh\',serif;font-size:1rem;color:#283a68}',
    '.p1phrase.on{border-color:#7ad9a8;background:#e9f7ef}',
    '.p1stage{justify-content:flex-start;padding-top:2px}',
    '.p1circrow{display:flex;flex-direction:column;gap:7px;width:100%;max-width:205px;margin:0 auto}',
    '.p1circ{background:#fff;border:1.5px solid #d9d5ea;border-radius:16px;padding:6px;line-height:0}',
    '.p1circ img{width:100%;height:auto;border-radius:10px;display:block}'
    ,'.p1circrow .p1circ{display:flex;justify-content:center}',
    '.p1circ.on{border-color:#e8a800;box-shadow:0 0 0 4px #ffe9a8 inset;border-radius:50%}',
    '.p1circ.bad{animation:p1shake .4s}'
,
    '.p1scene{position:relative;display:block;border-radius:14px;overflow:hidden;line-height:0}',
    '.p1scene img{width:100%;height:auto;display:block}',
    '.p1zone{position:absolute;background:transparent;border:2px solid transparent;border-radius:12px;padding:0}',
    '.p1zone.done{border-color:#ffcf3f;background:rgba(255,255,255,.14)}',
    '.p1treelabels{position:relative;height:44px;margin-top:8px;width:100%;flex:0 0 auto}',
    '.p1treelab{position:absolute;top:0;transform:translateX(-50%);white-space:nowrap;font-family:\'BTNaskh\',serif;font-weight:700;font-size:.8rem;padding:7px 9px;border-radius:12px;border:1.5px solid #d9d5ea;background:#fff;color:#283a68;line-height:1.3}',
    '.p1treelab.done{background:#e9f7ef;border-color:#7ad9a8;color:#1d7a4d}',
    '.p1colour{position:relative;display:inline-block;line-height:0;max-width:100%}',
    '.p1colour img.p1lineart{display:block;max-height:min(32vh,262px);width:auto;max-width:100%}',
    '.p1colour canvas{position:absolute;left:0;top:0;touch-action:none}',
    '.p1treebox{position:relative;display:inline-block;line-height:0}',
    '.p1treebox img{display:block;max-height:min(30vh,235px);width:auto;max-width:100%}',
    '.p1tdot{position:absolute;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:3px dashed #fff;background:rgba(255,255,255,.45);padding:0;box-shadow:0 2px 6px rgba(0,0,0,.18)}',
    '.p1tdot.on{background:#39b54a;border-style:solid;border-color:#2b8f39}',
    '.p1tdot.bad{background:#e0483d;border-color:#b3322a}',
    '.p1partrow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:10px;width:100%}',
    '.p1part{display:flex;flex-direction:column;align-items:center;gap:2px;background:#fff;border:1.5px solid #d9d5ea;border-radius:14px;padding:6px 3px;line-height:1.2}',
    '.p1part img{height:44px;width:auto;object-fit:contain}',
    '.p1part b{font-family:\'BTNaskh\',serif;font-size:.78rem;color:#283a68}',
    '.p1part.sel{border-color:#e8a800;box-shadow:0 0 0 3px #ffe9a8}',
    '.p1part.on{background:#e9f7ef;border-color:#7ad9a8}',
    '.p1drawrow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%;max-width:340px;margin:0 auto}',
    '.p1drcard{background:#fdf6ec;border:1.5px solid #f0d9b8;border-radius:14px;padding:6px 4px;display:flex;flex-direction:column;align-items:center;gap:4px;line-height:1.2}',
    '.p1drcard img{height:76px;width:100%;max-width:100%;object-fit:contain;display:block}',
    '.p1drcard b{font-family:\'BTNaskh\',serif;font-size:.78rem;color:#283a68}',
    '.p1drcard.on{border-color:#7ad9a8;background:#e9f7ef}',
    '.p1drcard.bad{animation:p1shake .4s}',
    '.p1dotrow{display:flex;gap:10px;justify-content:center;align-items:center;margin-top:6px;flex-wrap:nowrap}',
    '.p1card{display:flex;flex-direction:column}',
    '.p1card>.p1stage{flex:1 1 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}',
    '.p1tdot{animation:p1pulse 1.8s ease-in-out infinite}',
    '@keyframes p1pulse{0%,100%{box-shadow:0 2px 6px rgba(0,0,0,.18),0 0 0 0 rgba(255,255,255,.55)}50%{box-shadow:0 2px 6px rgba(0,0,0,.18),0 0 0 7px rgba(255,255,255,0)}}',
'.p1colrows{display:flex;flex-direction:column;gap:8px;width:100%;max-width:330px;margin:0 auto}',
    '.p1colrow{display:flex;align-items:center;gap:10px;background:#fff;border:1.5px solid #d9d5ea;border-radius:14px;padding:7px 12px;direction:rtl;line-height:1.2}',
    '.p1colrow img{height:38px;width:38px;object-fit:contain;flex:0 0 38px}',
    '.p1colrow span{font-family:\'BTNaskh\',serif;font-weight:700;font-size:1.02rem;color:#283a68}',
    '.p1colrow.done{border-color:#7ad9a8;background:#e9f7ef}',
    '.p1pick{padding:8px 4px;display:flex;flex-direction:column;align-items:center;gap:4px;min-height:0}',
    '.p1pick img{height:56px;width:auto;max-width:100%;object-fit:contain;margin:0 auto;display:block}',
    '.p1pick b{font-size:.9rem}',
    '.p1dotrow .p1filldot{width:46px;height:46px;flex:0 0 46px;border-radius:50%;background:#fff;border:1.5px solid #e6e2f2}',
    '.p1dotrow .p1filldot img{width:100%;height:100%;object-fit:contain;padding:2px}'
  ].join('');
  var AEXTRA2 = [
    '.p1quad{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;max-width:330px;margin:0 auto}',
    '.p1quad .p1card2{width:100%;padding:4px;border-radius:14px;background:#fff;border:2px solid #ece8f6;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0}',
    '.p1quad .p1card2 img{width:100%!important;height:66px!important;max-height:66px!important;object-fit:contain!important}',
    '.p1quad .p1card2 .p1wlbl{font-family:\'BTNaskh\',serif;font-weight:900;font-size:.9rem;line-height:1.2;color:#4a3a6b}',
    '.p1mazewrap{position:relative;width:100%;max-width:340px;margin:0 auto;border-radius:16px;overflow:hidden;background:#fff}',
    '.p1mazewrap img{display:block;width:100%;height:auto}',
    '.p1hot{position:absolute;width:21%;aspect-ratio:1/1;transform:translate(-50%,-50%);border-radius:50%;background:transparent;border:3px dashed rgba(122,92,190,0);padding:0;cursor:pointer}',
    '.p1hot.on{border:3px solid #35b56a;background:rgba(53,181,106,.18);box-shadow:0 0 0 4px rgba(53,181,106,.16)}',
    '.p1hot .p1tick{position:absolute;inset:0;display:none;align-items:center;justify-content:center;font-size:1.4rem;color:#2e9b58;font-weight:900}',
    '.p1hot.on .p1tick{display:flex}',
    '.p1home4{display:grid!important;grid-template-columns:1fr 1fr!important;gap:6px!important;width:100%!important;max-width:320px!important;margin:0 auto!important}',
    '.p1home4 img{width:100%!important;height:118px!important;max-height:118px!important;object-fit:contain!important;background:#fff!important;border-radius:12px!important;border:2px solid #efeaf8;margin:0 auto!important;padding:2px!important}',
    '.p1coverimg{display:block!important;width:auto!important;max-width:62%!important;height:118px!important;max-height:118px!important;object-fit:contain!important;margin:4px auto!important}',
    '.p1ans{display:flex!important;flex-direction:row!important;justify-content:center!important;align-items:flex-start!important;gap:8px!important;width:100%!important}',
    '.p1ans .p1sndbtn{flex:0 0 30%!important;max-width:30%!important}',
    '.p1ans .p1sndbtn img{height:72px!important;max-height:72px!important;width:100%!important;object-fit:contain!important}',
    '.p1ans .p1sndbtn{padding:5px!important;background:#fff!important;border:2px solid #ece8f6!important;border-radius:14px!important;appearance:none!important;-webkit-appearance:none!important;box-shadow:none!important;cursor:pointer}',
    '.p1need .p1card2 img{height:96px!important;max-height:96px!important}',
    '.p1trio .p1card2 img{height:74px!important;object-fit:contain!important}',
    '.p1stage{gap:4px!important}',
    '.p1trio{display:flex!important;flex-direction:row!important;gap:6px!important;justify-content:center!important;align-items:flex-start!important;width:100%!important}',
    '.p1trio .p1card2{flex:1 1 0!important;min-width:0!important;max-width:33%!important}',
    '.p1home4 img{object-fit:contain!important;background:#fff!important}',
    '.p1storytxt{font-family:\'BTNaskh\',serif;font-weight:700;font-size:.62rem;line-height:1.6;color:#4a3a6b;text-align:right;max-width:330px;margin:4px auto 0;direction:rtl}',
    '.p1trio .p1card2 img{height:108px!important;max-height:108px!important;width:100%!important;object-fit:contain!important}',
    '.p1trio .p1card2{padding:5px!important;border-radius:14px!important;background:#fff!important;border:2px solid #ece8f6!important}',
    '.p1trio{margin-top:10px!important}'
  ];


  var AEXTRA3 = [
    '.p1duo2{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;max-width:330px;margin:0 auto}',
    '.p1duo2 .p1card2{width:100%;padding:6px;border-radius:16px;background:#fff;border:2px solid #ece8f6;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0}',
    '.p1duo2 .p1card2 img{width:100%!important;height:150px!important;max-height:150px!important;object-fit:contain!important}',
    '.p1duo2 .p1card2 b{font-family:"BTNaskh",serif;font-weight:900;font-size:1.02rem;color:#283a68;margin-top:2px}',
    '.p1likes{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;max-width:330px;margin:0 auto}',
    '.p1likes .p1card2{width:100%;padding:5px;border-radius:14px;background:#fff;border:2px solid #ece8f6;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0}',
    '.p1likes .p1card2 img{width:100%!important;height:94px!important;max-height:94px!important;object-fit:contain!important}',
    '.p1likes .p1card2 b{font-family:"BTNaskh",serif;font-weight:900;font-size:.92rem;color:#4a3a6b}',
    '.p1sceneimg{width:100%;max-width:320px;height:auto;max-height:min(26vh,205px);object-fit:contain;display:block;margin:0 auto;border-radius:14px}',
    '.p1heartbtn{background:none;border:0;padding:0;cursor:pointer;display:block;margin:6px auto 0}',
    '.p1heartbtn img{width:min(110px,30vw);height:auto;display:block}',
    '.p1cols{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;max-width:330px;margin:0 auto}',
    '.p1cbtn{border:2px solid #ece8f6;border-radius:14px;background:#fff;padding:4px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0}',
    '.p1cbtn img{width:100%!important;height:72px!important;object-fit:contain;display:block}',
    '.p1cbtn b{font-family:"BTNaskh",serif;font-weight:900;font-size:.88rem;color:#283a68}',
    '.p1cbtn.on{border-color:#7ad9a8;background:#e9f7ef}',
    '.p1figs{display:flex;gap:12px;justify-content:center;margin-top:6px}',
    '.p1figs img{height:min(15vh,112px);width:auto;display:block}',
    '.p1certbox{border:3px double #d8b96a;border-radius:18px;padding:10px 12px;background:#fffdf5;margin:0 auto;max-width:318px}',
    '.p1certbox .p1certt{font-family:"BTNaskh",serif;font-weight:900;font-size:1.32rem;color:#8a6a1f;margin:0 0 4px}',
    '.p1certbox .p1certn{font-family:"BTNaskh",serif;font-size:1.02rem;color:#283a68;margin:0;line-height:1.7}',
    '.p1robotrow{display:flex;align-items:center;justify-content:center;gap:10px;margin:2px 0 4px}',
    '.p1robotrow img{height:min(19vh,142px);width:auto;display:block}',
    '.p1mirrorbtn{background:none;border:0;padding:0;cursor:pointer;display:block;margin:0 auto;line-height:0}',
    '.p1mirrorbtn img{width:min(300px,80vw);height:auto;max-height:min(32vh,262px);object-fit:contain;display:block;border-radius:14px}',
    '.p1quad .p1card2 img{height:80px!important;max-height:80px!important}',
    '.p1ans .p1sndbtn img{height:92px!important;max-height:92px!important}',
    '.p1likes .p1card2 img{height:104px!important;max-height:104px!important}',
    '.p1sceneimg{max-height:min(30vh,238px)!important}',
    '.p1heartbtn img{width:min(108px,30vw)!important}',
    '.p1cols{grid-template-columns:1fr!important;max-width:300px!important;gap:7px!important}',
    '.p1cbtn{flex-direction:row-reverse!important;justify-content:center!important;gap:8px!important;padding:3px 6px!important}',
    '.p1cbtn img{width:auto!important;height:88px!important;max-width:78%!important}',
    '.p1cbtn b{font-size:.95rem!important;white-space:nowrap}',
    '.p1figs img{height:min(15vh,112px)!important}',
    '.p1coverimg{height:150px!important;max-height:150px!important}',
    '.p1duo2 .p1card2 img{height:164px!important;max-height:164px!important}'
  ];


  var BYT2 = [
    '.p1match{display:grid;grid-template-columns:1fr 1fr;gap:7px;width:100%;max-width:326px;margin:0 auto;align-content:start}',
    '.p1mcol{display:flex;flex-direction:column;gap:7px}',
    '.p1mitem{background:#fff;border:2px solid #d9d5ea;border-radius:16px;padding:0;overflow:hidden;display:flex;flex-direction:column;align-items:center;cursor:pointer;font-family:inherit;-webkit-tap-highlight-color:transparent}',
    '.p1mitem img{width:100%;height:auto;aspect-ratio:1/1;object-fit:cover;display:block;border-radius:0;max-height:none}',
    '.p1mitem b{font-family:\'BTNaskh\',serif;font-size:.66rem;line-height:1.15;color:#283a68;padding:2px 1px 3px;display:block;text-align:center;white-space:nowrap}',
    '.p1mitem.sel{border-color:#7b6ce0;box-shadow:0 0 0 3px #7b6ce044}',
    '.p1mitem.on{border-color:#20a78e;background:#e9f7ef}',
    '.p1mitem.bad{border-color:#e05a5a;background:#fdecec}',
    '.p1card-times .p1stage,.p1card-words .p1stage{justify-content:flex-start!important}',
    '.p1card-home .p1stage,.p1card-colour .p1stage{justify-content:center!important}',
    '.p1card-times .p1stage{padding-top:2px}',
    '.p1card-words .p1quad{grid-template-columns:1fr 1fr!important;gap:9px!important;max-width:100%!important;align-content:start!important}',
    '.p1card-words .p1quad .p1card2{padding:0!important;overflow:hidden!important;border-radius:16px!important}',
    '.p1card-words .p1quad .p1card2 img{width:100%!important;height:auto!important;aspect-ratio:1/1!important;object-fit:cover!important;max-height:none!important;border-radius:0!important}',
    '.p1card-words .p1wlbl{font-size:.78rem!important;padding:3px 2px 4px!important;display:block!important}',
    '.p1card-colour .p1likes{grid-template-columns:repeat(3,1fr)!important;gap:8px!important;max-width:100%!important;align-content:start!important}',
    '.p1card-colour .p1likes .p1card2{padding:0!important;overflow:hidden!important;border-radius:16px!important}',
    '.p1card-colour .p1likes .p1card2 img{width:100%!important;height:auto!important;aspect-ratio:1/1!important;object-fit:contain!important;max-height:none!important;border-radius:0!important;background:#fdeaf0}',
    '.p1card-draw img{width:100%!important;max-width:342px!important;height:auto!important;max-height:200px!important;object-fit:contain!important;border-radius:12px!important}',
    '.p1card-home .p1homeimg{width:100%!important;max-width:342px!important;height:auto!important;max-height:none!important;border-radius:14px!important}',
    '.p1card-summary .p1a-sum{width:min(300px,82vw)!important;max-height:none!important;height:auto!important}',
    '.p1card-pick .p1stage{justify-content:flex-start!important}',
    '.p1card-colour .p1figs img,.p1card-colour .p1likes .p1card2 img{max-height:min(30vh,215px)!important}',
    '.p1card-home .p1homeimg{max-height:min(34vh,240px)!important}'
  ];

  var MYCSS = [
    '#p1card.p1card-cover .p1stage img.p1coverimg{width:auto!important;max-width:92%!important;height:auto!important;max-height:min(34vh,218px)!important;margin:6px auto!important;border-radius:14px!important;object-fit:contain!important}',
    '#p1card.p1card-words .p1stage{height:calc(50vh)!important}',
    '.p1card-song .p1stage,.p1card-repeat .p1stage,.p1card-summary .p1stage,.p1card-picture .p1stage,.p1card-ask .p1stage,.p1card-line1 .p1stage,.p1card-line2 .p1stage,.p1card-line3 .p1stage,.p1card-line4 .p1stage{height:auto!important;justify-content:center!important}',
    '.p1lineimg{max-height:min(30vh,228px)!important}',
    '.p1songline{font-family:\'BTNaskh\',serif;font-size:2rem;line-height:2;font-weight:700;color:#283a68;text-align:center;margin:4px 0}',
    '.p1orn{font-size:1.5rem;line-height:1;color:#c9b8e6;margin:2px 0}',
    '.p1songimg{display:block;margin:2px auto 6px;width:auto;max-width:70%;max-height:min(15vh,118px);height:auto;object-fit:contain}',
    '.p1lab.on{background:#d7f2e4!important;border-color:#20a78e!important;transform:scale(1.06)}',
    '.p1lineimg{width:auto;max-width:min(320px,84vw);max-height:min(30vh,190px);height:auto;object-fit:contain;display:block;margin:0 auto}',
    '.p1wgrid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;width:100%;max-width:320px;margin:0 auto}',
    '.p1wcard{background:#fff;border:2px solid #d9d5ea;border-radius:14px;padding:8px 3px;font-family:\'BTNaskh\',serif;font-size:.98rem;font-weight:700;color:#283a68;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '.p1wcard.on{border-color:#20a78e;background:#e9f7ef}',
    '.p1rows{display:flex;flex-direction:column;gap:7px;width:100%;max-width:340px;margin:0 auto}',
    '.p1row{background:#fff;border:2px solid #d9d5ea;border-radius:14px;padding:9px 10px;font-family:\'BTNaskh\',serif;font-size:1rem;line-height:1.5;color:#283a68;text-align:center;cursor:default}',
    'button.p1row{cursor:pointer}',
    '.p1row.on{border-color:#20a78e;background:#e9f7ef}',
    '.p1opt{display:block;width:100%;max-width:340px;margin:0 auto 7px;padding:10px 12px;border-radius:14px;border:2px solid #d9d5ea;background:#fff;font-family:\'BTNaskh\',serif;font-size:.95rem;line-height:1.6;color:#283a68;cursor:pointer}',
    '.p1opt.on{border-color:#20a78e;background:#e9f7ef}',
    '.p1opt.bad{border-color:#e05a5a;background:#fdecec}',
    '.p1chips2{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:6px}'
  ];


  var AEXTRA4 = [
    '.p1dot{display:inline-block;width:30px;height:30px;border-radius:50%;margin:0 auto 4px;box-shadow:inset 0 -3px 6px #0002}',
    '.p1card-colour .p1cols{display:grid!important;grid-template-columns:repeat(4,1fr)!important;max-width:100%!important;gap:8px!important}',
    '.p1card-colour .p1cbtn{flex-direction:column!important;padding:8px 2px!important;gap:3px!important;justify-content:center!important}',
    '.p1card-colour .p1cbtn b{font-size:.72rem!important}',
    '.p1card-colour .p1figs img{height:min(30vh,215px)!important;max-height:215px!important}',
    '.p1card-cover .p1coverimg{height:min(28vh,205px)!important;max-height:205px!important}',
    '.p1card-a3 .p1likes{grid-template-columns:repeat(3,1fr)!important;gap:9px!important;max-width:100%!important}',
    '.p1card-a3 .p1likes .p1card2{padding:0!important;overflow:hidden!important;border-radius:16px!important;display:flex!important;flex-direction:column!important;gap:0!important;height:auto!important}',
    '.p1card-a3 .p1likes .p1card2 img{width:100%!important;height:auto!important;aspect-ratio:1/1!important;max-height:none!important;flex:0 0 auto!important;object-fit:cover!important;border-radius:0!important}',
    '.p1card-a3 .p1likes .p1ltick{display:flex!important;align-items:center!important;justify-content:center!important;width:44px!important;height:44px!important;margin:9px auto 10px!important;border-radius:50%!important;border:3px solid #e8c25a!important;background:#fff!important;color:#d8a72a!important;font-weight:900!important;font-size:1.15rem!important;flex:0 0 auto!important}',
    '.p1card-a3 .p1likes .p1card2.on .p1ltick{background:#20a78e!important;border-color:#20a78e!important;color:#fff!important}',
    '.p1card-a2 .p1duo2{grid-template-columns:1fr!important;max-width:298px!important;gap:10px!important;margin:0 auto!important}',
    '.p1card-a2 .p1duo2 .p1card2{height:auto!important;min-height:0!important;padding:6px!important;justify-content:center!important}',
    '.p1card-a2 .p1duo2 .p1card2 img{width:100%!important;height:auto!important;max-height:none!important;object-fit:contain!important}',
    '.p1card-a2 .p1stage{justify-content:center!important}',
    '.p1card-learn .p1duo2{max-width:100%!important;gap:12px!important}',
    '.p1card-learn .p1duo2 .p1card2{padding:6px!important;height:auto!important;min-height:0!important}',
    '.p1card-learn .p1duo2 .p1card2 img{height:min(30vh,232px)!important;max-height:none!important;width:auto!important;max-width:100%!important}',
    '.p1card-learn .p1stage{justify-content:center!important}',
    '.p1card-words .p1quad .p1card2 img{height:min(15vh,112px)!important;max-height:none!important;width:auto!important;max-width:100%!important}'
  ];


  var EKHX2 = [
    '.p1card-times .p1likes{grid-template-columns:repeat(3,1fr)!important;gap:7px!important;max-width:100%!important}',
    '.p1card-times .p1likes .p1card2 img{width:100%!important;height:auto!important;aspect-ratio:auto!important;object-fit:contain!important}',
    '.p1card-ask .p1likes,.p1card-pick .p1likes{grid-template-columns:repeat(3,1fr)!important;gap:7px!important;max-width:100%!important}',
    '.p1card-ask .p1likes .p1card2,.p1card-pick .p1likes .p1card2{padding:4px!important;height:auto!important;min-height:0!important;display:flex!important;align-items:center!important;justify-content:center!important}',
    '.p1card-ask .p1likes .p1card2 img{height:min(23vh,166px)!important;max-height:none!important;width:auto!important;max-width:100%!important;object-fit:contain!important}',
    '.p1card-pick .p1likes{align-items:start!important}',
    '.p1card-pick .p1likes .p1card2{width:100%!important}',
    '.p1card-pick .p1likes .p1card2 img{height:auto!important;width:100%!important;max-width:100%!important;object-fit:contain!important;border-radius:10px!important}'
  ];
  var EKHX = [
    '.p1card-learn .p1likes{grid-template-columns:repeat(3,1fr)!important;gap:8px!important;max-width:100%!important}',
    '.p1card-learn .p1likes .p1card2{padding:4px!important;height:auto!important;display:flex!important;flex-direction:column!important;align-items:center!important;gap:4px!important}',
    '.p1card-learn .p1likes .p1card2 img{height:min(25vh,178px)!important;max-height:none!important;width:auto!important;max-width:100%!important;object-fit:contain!important}',
    '.p1card-learn .p1likes .p1card2 b{font-size:.82rem!important;font-weight:900}',
    '.p1card-times .p1likes .p1card2 img{aspect-ratio:auto!important;object-fit:contain!important;height:min(17vh,126px)!important}',
    '.p1card-times .p1likes .p1card2{padding:5px!important}',
    '.p1card-draw .p1duo2{grid-template-columns:1fr!important;max-width:330px!important;gap:8px!important}',
    '.p1card-draw .p1duo2 .p1card2 img{width:100%!important;height:auto!important;max-height:none!important;object-fit:contain!important}',
    '.p1card-learn .p1likes .p1card2,.p1card-words .p1likes .p1card2,.p1card-words .p1quad .p1card2,.p1card-ask .p1likes .p1card2{padding:0!important;overflow:hidden!important;border-radius:16px!important;gap:0!important;align-items:stretch!important;justify-content:flex-start!important;background:#fdeaf0!important;border-color:#f7d9e4!important}',
    '.p1card-learn .p1likes .p1card2 img,.p1card-words .p1likes .p1card2 img,.p1card-words .p1quad .p1card2 img,.p1card-ask .p1likes .p1card2 img{width:100%!important;height:auto!important;max-height:none!important;aspect-ratio:1/1!important;object-fit:cover!important;border-radius:0!important;flex:0 0 auto!important}',
    '.p1card-learn .p1likes .p1card2 b,.p1card-words .p1likes .p1card2 b,.p1card-words .p1quad .p1card2 b{display:block!important;padding:5px 2px 7px!important;line-height:1.3!important}',
    '.p1card-learn .p1likes,.p1card-ask .p1likes,.p1card-pick .p1likes,.p1card-times .p1likes,.p1card-words .p1quad,.p1card-words .p1likes{align-items:start!important}',
    '.p1card-learn .p1likes,.p1card-ask .p1likes{grid-template-columns:repeat(3,1fr)!important;gap:8px!important;max-width:100%!important;margin:0 auto!important}',
    '.p1card-learn .p1stage{justify-content:flex-start!important}.p1card-learn .p1likes{align-content:start!important;align-self:start!important;flex:0 0 auto!important;height:auto!important}',
    '.p1card-ask .p1ans.p1likes{grid-template-columns:repeat(3,1fr)!important;gap:8px!important;max-width:100%!important;margin:0 auto!important;align-items:start!important}',
    '.p1card-ask .p1ans.p1likes .p1card2{align-self:start!important;height:auto!important;padding:0!important;overflow:hidden!important;border-radius:16px!important;background:#fdeaf0!important;border-color:#f7d9e4!important}',
    '.p1card-ask .p1ans.p1likes .p1card2 img{width:100%!important;height:auto!important;max-height:none!important;aspect-ratio:1/1!important;object-fit:cover!important;border-radius:0!important}',
    '.p1card-learn .p1likes .p1card2,.p1card-ask .p1likes .p1card2,.p1card-pick .p1likes .p1card2,.p1card-times .p1likes .p1card2,.p1card-words .p1quad .p1card2,.p1card-words .p1likes .p1card2{align-self:start!important;height:auto!important}',
    '.p1card-times .p1likes .p1card2 img,.p1card-pick .p1likes .p1card2 img{width:100%!important;height:auto!important;max-height:none!important;aspect-ratio:1/1!important;object-fit:cover!important;border-radius:12px!important}',
    '.p1stage img.p1coverimg{width:calc(100% + 28px)!important;max-width:calc(100% + 28px)!important;height:auto!important;min-height:0!important;max-height:none!important;margin:6px -14px!important;border-radius:0!important;object-fit:cover!important;background:#fdeaf0!important;flex:0 0 auto!important}'
  ];
  var BYTFIX = [
    '.p1card-colour .p1likes{grid-template-columns:repeat(3,1fr)!important;gap:8px!important;max-width:100%!important;align-items:start!important}',
    '.p1card-colour .p1likes .p1card2{padding:0!important;overflow:hidden!important;border-radius:16px!important;background:#fdeaf0!important;border-color:#f7d9e4!important;height:auto!important;align-self:start!important}',
    '.p1card-colour .p1likes .p1card2 img{width:100%!important;height:auto!important;aspect-ratio:1/1!important;object-fit:cover!important;border-radius:0!important;max-height:none!important}',
    '.p1card-pick .p1likes .p1card2{padding:0!important;overflow:hidden!important;border-radius:16px!important;background:#fdeaf0!important;border-color:#f7d9e4!important}',
    '.p1card-pick .p1likes .p1card2 img{width:100%!important;height:auto!important;aspect-ratio:1/1!important;object-fit:cover!important;border-radius:0!important;max-height:none!important}',
    '.p1stage img.p1homeimg{width:auto!important;max-width:100%!important;height:92px!important;margin:4px auto!important;border-radius:12px!important;object-fit:contain!important;display:block!important}'
  ];
  var GDX = [
    '.p1card-learn .p1likes.p1duo{grid-template-columns:repeat(2,1fr)!important;max-width:344px!important}',
    '.p1trows{display:flex;flex-direction:column;gap:7px;width:100%;max-width:344px;margin:0 auto}',
    '.p1trow{display:flex;flex-direction:row-reverse;align-items:center;gap:9px;background:#fff;border:2px solid #d9d5ea;border-radius:16px;padding:4px 8px;cursor:pointer;font-family:inherit;-webkit-tap-highlight-color:transparent;width:100%}',
    '.p1trow img{width:74px;height:74px;object-fit:cover;border-radius:12px;flex:0 0 auto;display:block}',
    '.p1trow b{font-family:\'BTNaskh\',serif;font-size:.92rem;line-height:1.35;color:#283a68;text-align:right;flex:1}',
    '.p1trow.on{border-color:#20a78e;background:#e9f7ef}',
    '.p1trow.bad{border-color:#e05a5a;background:#fdecec}',
    '.p1card-colour .p1bigart img{width:auto!important;max-width:100%!important;height:auto!important;max-height:min(42vh,290px)!important;object-fit:contain!important;display:block!important;margin:0 auto!important;border-radius:14px!important;background:#fdeaf0!important}',
    '.p1stage img.p1homeimg{height:auto!important;max-height:min(30vh,215px)!important;width:auto!important;max-width:100%!important;margin:6px auto!important;display:block!important;border-radius:12px!important;object-fit:contain!important}',
    '.p1card-draw .p1card2{background:#fff}',
    '.p1card-learn .p1stage,.p1card-words .p1stage{justify-content:center!important}',
    '.p1card-words .p1stage,.p1card-pick .p1stage{margin:auto 0!important}',
    '.p1card-words .p1stage{display:flex!important;flex-direction:column!important;justify-content:center!important;flex:1 1 auto!important;height:auto!important;min-height:0!important}',
    '.p1card-words .p1quad{flex:0 0 auto!important}',
    '#p1card.p1card-words .p1stage,#p1card.p1card-pick .p1stage{display:flex!important;flex-direction:column!important;justify-content:center!important;height:calc(58vh - 6px)!important}',
    '#p1card.p1card-words .p1stage>.p1hint{flex:0 0 auto!important}',
    '#p1card.p1card-cover,#p1card.p1card-colour,#p1card.p1card-home,#p1card.p1card-summary{background:#fdeaf0!important;border-color:#f7d9e4!important}',
    '.p1trows{gap:8px!important}',
    '.p1trow{background:#fdeaf0!important;border-color:#f7d9e4!important;padding:6px 10px!important}',
    '.p1trow img{width:92px!important;height:92px!important;border-radius:14px!important}',
    '.p1trow b{font-size:1rem!important}',
    '.p1card-colour .p1bigart img{max-height:min(46vh,320px)!important}',
    '.p1card-learn .p1likes.p1duo{align-content:center!important;align-self:center!important}',
    '.p1card-words .p1quad{align-content:center!important;align-self:center!important}'
  ];


  var TLMCSS = [
    '.p1let{display:inline-grid;place-items:center;min-width:52px;height:52px;padding:0 8px;border-radius:14px;border:2px solid #d9d5ea;background:#fff;font-family:\'BTNaskh\',serif;font-size:1.7rem;font-weight:700;color:#283a68;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '.p1let.on{border-color:#20a78e;background:#e9f7ef;color:#15845d}',
    '.p1lets{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;width:100%;max-width:338px;margin:0 auto}',
    '.p1lets .p1let{min-width:44px;height:48px;font-size:1.5rem;padding:0 3px}',
    '.p1pic{display:block;margin:0 auto;width:auto;max-width:100%;max-height:min(26vh,190px);object-fit:contain}',
    '.p1pic-s{width:64px;height:64px;object-fit:contain;border-radius:12px;background:#fff;flex:0 0 auto}',
    '.p1word{font-family:\'BTNaskh\',serif;font-size:1.75rem;font-weight:700;color:#283a68;line-height:1.5}',
    '.p1word-s{font-family:\'BTNaskh\',serif;font-size:1.25rem;font-weight:700;color:#283a68;line-height:1.4}',
    '.p1roww{display:flex;flex-direction:row-reverse;align-items:center;gap:10px;background:#f7f8fc;border:2px solid #e6e3f2;border-radius:16px;padding:8px 10px;width:100%;max-width:336px;margin:0 auto}',
    '.p1roww.on{border-color:#20a78e;background:#e9f7ef}',
    '.p1roww .p1word{flex:1;text-align:right}',
    '.p1tagname{font-family:\'BTNaskh\',serif;font-size:1.02rem;font-weight:700;color:#5140bb}',
    '.p1dots2{display:flex;gap:6px;justify-content:center;margin:8px 0 2px}',
    '.p1dots2 i{width:9px;height:9px;border-radius:50%;background:#dcd8ea;display:block}',
    '.p1dots2 i.on{background:#20a78e}',
    '.p1card-cover{background:#fff!important;border-color:#eceaf4!important}',
    '.p1card-act1 .p1stage,.p1card-act4 .p1stage,.p1card-letters .p1stage{justify-content:center!important}',
    '.p1card-act2b .p1stage{justify-content:center!important}',
    '.p1card-act2b .p1roww{padding:3px 8px;gap:7px;margin-bottom:0;border-radius:13px}',
    '.p1card-act2b .p1pic-s{width:44px;height:44px;border-radius:10px}',
    '.p1card-act2b .p1word-s{font-size:1.02rem}',
    '.p1card-act2b .p1let{min-width:34px!important;height:34px!important;font-size:1.1rem!important;border-radius:10px!important}',
    '.p1card-act2b .p1stage>.p1hint{margin-bottom:4px!important}',
    '.p1card-act2b .p1btn{margin-top:4px!important;padding:7px 12px!important}',
    '.p1card-cover .p1coverimg{max-height:min(24vh,180px)!important;width:auto!important;max-width:96%!important}',
    '.p1foot{font-family:\'BTNaskh\',serif;font-size:1rem;line-height:1.85;color:#283a68;text-align:center;margin:8px 0 0;max-width:330px}'
  ];

  var CSSALL = CSS + (typeof AEXTRA === 'string' ? AEXTRA : AEXTRA.join('')) + AEXTRA2.join('') + AEXTRA3.join('') + AEXTRA4.join('') + EKHX.join('') + EKHX2.join('') + BYTFIX.join('') + GDX.join('');

  function injectCSS2() {
    if (document.getElementById('tlmcss')) return;
    var st = document.createElement('style');
    st.id = 'tlmcss';
    st.textContent = CSSALL + MYCSS.join('') + TLMCSS.join('');
    document.head.appendChild(st);
  }

  /* ---------- stage builders ---------- */
  function stageCover() {
    return '<div class="p1stage"><div class="p1chips"><span class="p1chip">' + UNIT + '</span><span class="p1chip">' + CHAPTER + '</span></div>'
      + '<h1 class="p1bigtitle">' + LESSON + '</h1>'
      + '<img class="p1coverimg" src="' + q('tlm-letters.webp') + '" alt="حروف الدرس من كتاب الوزارة">'
      + '<button class="p1btn" id="p1start" style="margin-top:8px">يلا نبدأ</button><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageAct1() {
    var h = '<div class="p1stage"><p class="p1hint" style="margin:0 0 8px;font-weight:900;font-size:.84rem;line-height:1.6">نَشَاطُ ١ — أُلَوِّنُ الْحُرُوفَ الَّتِي تَعَلَّمْتُهَا</p><div class="p1lets">';
    LET.forEach(function (l, i) { h += '<button class="p1let" data-i="' + i + '">' + l + '</button>'; });
    return h + '</div><button class="p1btn light" id="p1csay" style="margin-top:12px">🔊 اسمع</button><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageAct2() {
    var h = '<div class="p1stage"><p class="p1hint" style="margin:0 0 6px;font-weight:900;font-size:.84rem;line-height:1.6">نَشَاطُ ٢ — أَنْطِقُ، وَأَخْتَارُ الْحَرْفَ الْأَوَّلَ لِكُلِّ صُورَةٍ</p>'
      + '<img class="p1pic" id="p1pic" src="' + q(PICS[0].img) + '" alt="' + PICS[0].w + '">'
      + '<div class="p1dots2" id="p1dots">';
    PICS.forEach(function () { h += '<i></i>'; });
    h += '</div><div class="p1lets" id="p1opts">';
    h += '<button class="p1let" data-ans="' + (PICS[0].ok === PICS[0].alt ? 1 : 0) + '" data-k="a">' + PICS[0].ok + '</button>';
    h += '<button class="p1let" data-ans="' + (PICS[0].ok === PICS[0].alt ? 0 : 1) + '" data-k="b">' + PICS[0].alt + '</button>';
    return h + '</div><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageAct2b() {
    var h = '<div class="p1stage"><p class="p1hint" style="margin:0 0 6px;font-weight:900;font-size:.84rem;line-height:1.6">نَشَاطُ ٢ — نُرَاجِعُ الْإِجَابَاتِ</p>';
    PICS.forEach(function (p) {
      h += '<div class="p1roww"><img class="p1pic-s" src="' + q(p.img) + '" alt="' + p.w + '"><span class="p1word-s">' + p.w + '</span><span class="p1let on" style="min-width:44px;height:44px;font-size:1.4rem">' + p.ok + '</span></div>';
    });
    return h + '<button class="p1btn light" id="p1csay" style="margin-top:8px">🔊 اسمع</button><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageAct3() {
    var h = '<div class="p1stage"><p class="p1hint" style="margin:0 0 6px;font-weight:900;font-size:.84rem;line-height:1.6">نَشَاطُ ٣ — أُمَيِّزُ الْحَرْفَ فِي الْكَلِمَةِ</p>';
    WORDS.forEach(function (w) {
      h += '<div class="p1roww"><span class="p1word">' + w.w + '</span><button class="p1let" data-i="' + w.l + '" style="min-width:44px;height:44px;font-size:1.4rem">' + w.l + '</button><span class="p1tagname">فِيهَا</span></div>';
    });
    return h + '<button class="p1btn light" id="p1csay" style="margin-top:8px">🔊 اسمع</button><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageAct4() {
    var h = '<div class="p1stage"><p class="p1hint" style="margin:0 0 6px;font-weight:900;font-size:.84rem;line-height:1.6">نَشَاطُ ٤ — أَخْتَارُ الْحَرْفَ الْأَوَّلَ مِنْ أَفْرَادِ أُسْرَتِي</p><div class="p1rows" style="gap:8px">';
    PEOPLE.forEach(function (p, i) {
      h += '<div class="p1roww" data-i="' + i + '"><span class="p1word-s">' + p.w + '</span><span style="display:flex;gap:6px">'
        + '<button class="p1let" data-i="' + i + '" data-ans="1" style="min-width:42px;height:42px;font-size:1.3rem">' + p.ok + '</button>'
        + '<button class="p1let" data-i="' + i + '" data-ans="0" style="min-width:42px;height:42px;font-size:1.3rem">' + p.alt + '</button>'
        + '</span></div>';
    });
    return h + '</div><button class="p1btn light" id="p1csay" style="margin-top:8px">🔊 اسمع</button><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageLetters() {
    var h = '<div class="p1stage"><p class="p1hint" style="margin:0 0 8px;font-weight:900;font-size:.86rem">نَقْرَأُ الْحُرُوفَ مَعًا</p><div class="p1lets">';
    LET.forEach(function (l) { h += '<span class="p1let on" style="cursor:default">' + l + '</span>'; });
    return h + '</div><button class="p1btn light" id="p1csay" style="margin-top:14px">🔊 اسمع</button><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageWords() {
    var h = '<div class="p1stage"><p class="p1hint" style="margin:0 0 8px;font-weight:900;font-size:.86rem;line-height:1.6">نَقْرَأُ الْكَلِمَاتِ مَعًا</p><div class="p1wgrid" style="grid-template-columns:1fr 1fr;max-width:320px">';
    PICS.concat(WORDS.map(function (w) { return { w: w.w }; })).forEach(function (x) {
      h += '<div class="p1wcard" style="cursor:default">' + x.w + '</div>';
    });
    return h + '</div><button class="p1btn light" id="p1csay" style="margin-top:10px">🔊 اسمع</button><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageYourturn() {
    return '<div class="p1stage"><p class="p1hint" style="margin:0 0 4px;font-weight:900;font-size:.9rem">دِلْوِقْتِي دَوْرُك</p>'
      + '<img class="p1pic" src="' + q('tlm-letters.webp') + '" alt="حروف الدرس">'
      + '<div class="p1rows" style="margin-top:8px"><div class="p1row">قُلْ أَوَّلَ حَرْفٍ مِنِ اسْمِكَ</div></div>'
      + '<button class="p1btn light" id="p1csay" style="margin-top:10px">🔊 اسمع</button><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageAsk() {
    var h = '<div class="p1stage"><p class="p1hint" style="margin:0 0 2px;font-weight:900;font-size:.9rem;line-height:1.6">مَا الْحَرْفُ الْأَوَّلُ فِي كَلِمَةِ «حِصَان»؟</p>'
      + '<button class="p1btn light" id="p1qrobot" style="padding:4px 10px;font-size:.8rem">🔊 اسمع السؤال</button><div style="width:100%;margin-top:8px">';
    ASKOPTS.forEach(function (o, i) { h += '<button class="p1opt" data-i="' + i + '" data-ans="' + o.ok + '">' + o.t + '</button>'; });
    return h + '</div><p class="p1chip" id="p1fcnt" style="margin:6px auto 0;display:inline-block">٠ من ١</p><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageSummary() {
    var h = '<div class="p1stage"><h2 class="p1bigtitle sm">' + LESSON + '</h2>'
      + '<div class="p1bigw sm" style="font-size:1.5rem;color:#20a78e">بَرَافُو عَلَيْك!</div>'
      + '<div class="p1lets" style="margin-top:10px">';
    LET.forEach(function (l) { h += '<span class="p1let on" style="cursor:default">' + l + '</span>'; });
    return h + '</div><div class="p1chips"><span class="p1chip">' + UNIT + '</span></div><p class="p1fb" id="p1fb"></p></div>';
  }

  var STAGES = {
    cover: stageCover, act1: stageAct1, act2: stageAct2, act2b: stageAct2b,
    act3: stageAct3, act4: stageAct4, letters: stageLetters, words: stageWords,
    yourturn: stageYourturn, ask: stageAsk, summary: stageSummary
  };

  function render(c) {
    cfg = c; injectCSS2();
    var pct = Math.round(((c.index + 1) / Math.max(1, c.total)) * 100);
    var h = '<div class="p1wrap">'
      + '<div class="p1top"><span class="p1lesson">' + LESSON + '</span><span class="p1count">' + toAr(c.index + 1) + ' من ' + toAr(c.total) + '</span></div>'
      + '<div class="p1bar"><span style="width:' + pct + '%"></span></div>'
      + '<article class="p1card p1card-' + (c.kind || '') + '" id="p1card">' + (STAGES[c.kind] ? STAGES[c.kind]() : '') + '</article>'
      + '<div class="p1nav' + (c.index === 0 ? ' p1first' : '') + '"><button class="p1btn light" id="p1prev"' + (c.index === 0 ? ' disabled' : '') + '>' + esc(c.prevLabel) + '</button>'
      + '<button class="p1btn" id="p1next">' + esc(c.nextLabel) + '</button></div>'
      + '</div>'
      + '<button class="p1book" id="p1book">افتح صفحة الكتاب</button>'
      + '<div class="p1modal" id="p1modal"><div class="p1sheet"><button class="p1close" id="p1close">✕ إغلاق</button>'
      + '<img src="' + q('tlm-p61.webp') + '" alt="صفحة ٦١ من كتاب الوزارة">'
      + '</div></div>';
    return h;
  }

  function markDone() { var b = document.getElementById('p1next'); if (b) b.classList.add('p1glow'); }
  function fb(txt, good) {
    var e = document.getElementById('p1fb');
    if (!e) return;
    e.textContent = txt || '';
    e.className = 'p1fb ' + (good ? 'good' : 'bad');
  }
  function cnt(n, of) { var e = document.getElementById('p1fcnt'); if (e) e.textContent = toAr(n) + ' من ' + toAr(of); }

  function bind(c) {
    cfg = c;
    var prev = document.getElementById('p1prev'), next = document.getElementById('p1next');
    if (prev) prev.addEventListener('click', function () { stopAudio(); c.go(-1); });
    if (next) next.addEventListener('click', function () { stopAudio(); c.go(1); });
    var bk = document.getElementById('p1book'), md = document.getElementById('p1modal'), cl = document.getElementById('p1close');
    if (bk && md) bk.addEventListener('click', function () { md.classList.add('open'); });
    if (cl && md) cl.addEventListener('click', function () { md.classList.remove('open'); });

    var kind = c.kind;
    var say = document.getElementById('p1csay');
    if (say) say.addEventListener('click', function () { play(SND[kind] || SND.summary); });

    if (kind === 'cover') {
      play(SND.cover);
      var st = document.getElementById('p1start');
      if (st) st.addEventListener('click', function () { stopAudio(); c.go(1); });
    }
    if (kind === 'act1') {
      play(SND.act1);
      var n = 0;
      [].slice.call(document.querySelectorAll('.p1let[data-i]')).forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.classList.contains('on')) return;
          b.classList.add('on'); n++;
          if (n >= 6) { fb('برافو! دِي الْحُرُوف اللي اتْعَلَّمْنَاهَا', true); markDone(); }
        });
      });
    }
    if (kind === 'act2') {
      play(SND.act2);
      var i = 0, solved = 0;
      var dots = [].slice.call(document.querySelectorAll('#p1dots i'));
      var paint = function () {
        dots.forEach(function (d, k) { d.classList.toggle('on', k < solved); });
      };
      var show = function () {
        var p = PICS[i];
        var im = document.getElementById('p1pic'); if (im) { im.src = q(p.img); im.alt = p.w; }
        var btns = [].slice.call(document.querySelectorAll('#p1opts .p1let'));
        if (btns[0]) { btns[0].textContent = p.ok; btns[0].dataset.ans = '1'; btns[0].classList.remove('on'); }
        if (btns[1]) { btns[1].textContent = p.alt; btns[1].dataset.ans = '0'; btns[1].classList.remove('on'); }
        fb('', true);
      };
      paint();
      [].slice.call(document.querySelectorAll('#p1opts .p1let')).forEach(function (b) {
        b.addEventListener('click', function () {
          if (solved >= PICS.length) return;
          if (b.dataset.ans === '1') {
            b.classList.add('on'); solved++; paint();
            fb(PICS[i].w + ' — أَوَّل حَرْف ' + PICS[i].ok, true);
            if (solved >= PICS.length) { markDone(); return; }
            i++; setTimeout(show, 550);
          } else {
            fb('لأ — فَكَّر تَانِي', false);
          }
        });
      });
    }
    if (kind === 'act2b') { play(SND.act2b); markDone(); }
    if (kind === 'act3') {
      play(SND.act3);
      var sw3 = 0;
      [].slice.call(document.querySelectorAll('.p1let[data-i]')).forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.classList.contains('on')) return;
          b.classList.add('on'); sw3++;
          fb('برافو! الْحَرْف فِيهَا', true);
          if (sw3 >= 4) markDone();
        });
      });
    }
    if (kind === 'act4') {
      play(SND.act4);
      var done = {}, nd = 0;
      [].slice.call(document.querySelectorAll('.p1let[data-ans]')).forEach(function (b) {
        b.addEventListener('click', function () {
          var k = b.dataset.i;
          if (done[k]) return;
          if (b.dataset.ans === '1') {
            done[k] = 1; nd++; b.classList.add('on');
            var row = document.querySelector('.p1roww[data-i="' + k + '"]'); if (row) row.classList.add('on');
            fb('برافو!', true);
            if (nd >= 4) markDone();
          } else { fb('لأ — فَكَّر تَانِي', false); }
        });
      });
    }
    if (kind === 'letters' || kind === 'words' || kind === 'yourturn') { play(SND[kind]); markDone(); }
    if (kind === 'ask') {
      play(SND.ask);
      var rq = document.getElementById('p1qrobot');
      if (rq) rq.addEventListener('click', function () { play(SND.q1); });
      var seenq = {}, nq = 0, qdone = 0;
      [].slice.call(document.querySelectorAll('.p1opt')).forEach(function (b) {
        b.addEventListener('click', function () {
          if (!seenq[b.dataset.i]) { seenq[b.dataset.i] = 1; nq++; cnt(nq, 1); }
          if (b.dataset.ans === '1') { qdone = 1; b.classList.add('on'); fb('برافو! حِصَان أَوَّل حَرْف فِيهَا حَاء', true); markDone(); return; }
          if (qdone) return;
          b.classList.add('bad'); setTimeout(function () { b.classList.remove('bad'); }, 450);
          fb('لأ — فَكَّر تَانِي: إِيهْ أَوَّل حَرْف فِي حِصَان؟', false);
        });
      });
    }
    if (kind === 'summary') { play(SND.summary); markDone(); }
  }

  window.BT_TLM = { render: render, bind: bind, stop: stopAudio };
})();
