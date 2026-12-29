/* BravoTen — KG1 (رياض الأطفال): درس حرف النُّون — خطوات تفاعلية (شاشة لكل خطوة) */
(function () {
  'use strict';

  var VER = '14';

  var SND = {
    cover: 'zhr-s01.mp3', learn: 'zhr-s02.mp3', flowers: 'zhr-s03.mp3',
    colours: 'zhr-s04.mp3', colourin: 'zhr-s05.mp3', game: 'zhr-s06.mp3',
    importance: 'zhr-s07.mp3', draw: 'zhr-s08.mp3', craft: 'zhr-s09.mp3',
    cert: 'zhr-s10.mp3', summary: 'zhr-s11.mp3',
    robot: 'zhr-q1.mp3',
    n01: 'zhr-n01.mp3', n02: 'zhr-n02.mp3', n03: 'zhr-n03.mp3', n04: 'zhr-n04.mp3',
    n05: 'zhr-n05.mp3', n06: 'zhr-n06.mp3', n07: 'zhr-n07.mp3', n08: 'zhr-n08.mp3',
    n09: 'zhr-n09.mp3', n10: 'zhr-n10.mp3', n11: 'zhr-n11.mp3', n12: 'zhr-n12.mp3'
  };

  /* كلمات الدرس — كلها من صفحتي ٦٤ و٦٥ */
  var WORDS = [
    { w: 'وَرْدَة', img: 'zhr-rose.webp', snd: SND.n01 },
    { w: 'عَبَّاد الشَّمْس', img: 'zhr-sun.webp', snd: SND.n02 },
    { w: 'لَوْتِس', img: 'zhr-lotus.webp', snd: SND.n03 }
  ];

  /* لعبة الوصل (نشاط ١ و٢ ص٦٤): كل زهرة بلونها */
  var PAIRS = [
    { w: 'وَرْدَة', img: 'zhr-rose.webp', dot: 'zhr-c-red.webp', colour: 'أَحْمَر', snd: SND.n01, csnd: SND.n06 },
    { w: 'عَبَّاد الشَّمْس', img: 'zhr-sun.webp', dot: 'zhr-c-yellow.webp', colour: 'أَصْفَر', snd: SND.n02, csnd: SND.n07 },
    { w: 'لَوْتِس', img: 'zhr-lotus.webp', dot: 'zhr-c-blue.webp', colour: 'أَزْرَق', snd: SND.n03, csnd: SND.n08 }
  ];

  /* نشاط ٣ ص٦٥: أهمية الزهور في حياتنا */
  var LIFE = [
    { w: 'عِطْر', img: 'zhr-perfume.webp', snd: SND.n09 },
    { w: 'زُهُور', img: 'zhr-vase.webp', snd: SND.n05 },
    { w: 'زَهْرَة', img: 'zhr-gift.webp', snd: SND.n04 }
  ];

var AR = '٠١٢٣٤٥٦٧٨٩';
  function toAr(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]); }); }
  function q(src) { return src + (src.indexOf('?') < 0 ? '?v=' + VER : ''); }

  var cfg = null, cur = null, timers = [];
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  function play(src) {
    if (!src || !cfg || cfg.muted()) return null;
    try {
      if (cur) { cur.pause(); cur = null; }
      cur = new Audio(q(src));
      cur.preload = 'auto';
      cur.play().catch(function () {});
      return cur;
    } catch (e) { return null; }
  }
  function stopAudio() { if (cur) { try { cur.pause(); cur.currentTime = 0; } catch (e) {} cur = null; } clearTimers(); try { document.body.classList.remove('lam'); } catch (e) {} }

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
  var EXTRA = [
    'body.lam .p1words.p1wrow{grid-template-columns:1fr!important;gap:11px;max-width:330px;margin:0 auto}',
    'body.lam .p1wrow .p1wcard{display:flex;align-items:center;justify-content:flex-start;gap:14px;padding:9px 16px;border-width:2px}',
    'body.lam .p1wrow .p1wcard img{height:min(12.5vh,100px)!important;width:auto!important;max-width:38%!important;max-height:none!important;object-fit:contain;margin:0;border-radius:10px}',
    'body.lam .p1wrow .p1wcard b{font-size:1.5rem;margin:0;line-height:1.3}',
    'body.lam .p1wrow .p1wcard .p1tick{top:auto;bottom:5px;left:5px;width:24px;height:24px;font-size:.9rem}',
    'body.lam .p1certimg{max-height:min(27vh,205px)}',
    'body.lam .p1certimg.p1boardimg{width:92%;height:auto;max-height:none;margin:6px auto 0}',
    'body.lam .p1certimg.p1boardimg{width:auto;height:min(16vh,120px);max-height:none;margin:4px auto 0}',
    'body.lam .p1newword img{height:44px!important}',
    'body.lam .p1card-cert .p1hint{font-size:.86rem;line-height:1.5}'
  ].join('');
  var ZEXTRA = [
    '.p1fillgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px;max-width:none;margin:0}',
    '.p1fillflower{position:relative;display:flex;justify-content:center;align-items:flex-start;background:none;border:0;padding:0;cursor:pointer;border-radius:14px;outline:3px solid transparent;outline-offset:1px}',
    '.p1fillflower.sel{outline-color:#f39c12;background:rgba(255,214,102,.16)}',
    '.p1fillflower img{height:min(18vh,152px);width:auto;max-width:100%;display:block}',
    '.p1fillflower.p1lotus img{transform:translateY(19%)}',
    '.p1fillflower .p1done{position:absolute;left:50%;top:0;transform:translateX(-50%);height:min(18vh,152px);width:auto!important;max-width:none!important;opacity:0;transition:opacity .35s}',
    '.p1fillflower.p1lotus .p1done{transform:translateX(-50%) translateY(19%)}',
    '.p1fillflower.on .p1done{opacity:1}',
    '.p1fillflower.on .p1line{opacity:0}',
    '.p1dotrow{display:flex;gap:16px;justify-content:center;margin-top:14px}',
    '.p1filldot{background:none;border:0;padding:0;cursor:pointer;width:78px;height:78px;border-radius:50%;outline:3px solid transparent;outline-offset:2px}',
    '.p1filldot img{width:100%;height:100%;display:block}',
    '.p1filldot.bad{outline-color:#e74c3c}',
    '.p1linkwrap{position:relative;margin:0 auto;width:100%}',
    '.p1linksvg{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:3;overflow:visible}',
    '.p1linkrow,.p1linkdots{display:flex;align-items:center;justify-content:space-around}',
    '.p1linkfl{flex:1 1 0;background:none;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;border-radius:14px;outline:3px solid transparent;outline-offset:1px;transition:outline-color .15s}',
    '.p1linkfl img{height:min(16.5vh,142px);width:auto;max-width:100%;display:block;margin:0 auto}',
    '.p1linkfl.p1lotus img{transform:translateY(19%)}',
    '.p1linkfl.sel{outline-color:#f39c12;background:rgba(255,214,102,.16)}',
    '.p1linkfl.on{outline-color:#22a06b}',
    '.p1linkdots{margin-top:28px}',
    '.p1linkdot{flex:1 1 0;display:flex;justify-content:center;background:none;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '.p1linkdot img{width:76px;height:76px;display:block;border-radius:50%;transition:transform .15s}',
    '.p1linkdot.on img{transform:scale(1.06);box-shadow:0 0 0 4px #22a06b}',
    '.p1linkdot.bad img{animation:zshake .35s}',
    '@keyframes zshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}',
    '.p1pick img{border-radius:50%;overflow:hidden}',
    '.p1card-colourin .p1stage,.p1card-game .p1stage{flex:1 1 auto;display:flex;flex-direction:column;justify-content:space-evenly;align-items:center;gap:0;padding:2px 0}',
    '.p1card-colourin .p1fillgrid{max-width:none}',
    '.p1card-craft .p1boardimg{width:100%!important;height:auto!important;max-height:min(46vh,380px)!important;max-width:100%!important}',
    '.p1card-craft img{max-height:min(24vh,190px)}',
    '.p1card-craft .p1hint{font-size:.82rem;line-height:1.45}',
    '.p1freedraw{position:relative;margin:0 auto;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center}',
    '.p1freedraw img{pointer-events:none;user-select:none;-webkit-user-drag:none}',
    '.p1freedraw canvas{position:absolute;left:0;top:0;width:100%;height:100%;touch-action:none;border-radius:12px}',
    '.p1card-summary .p1a-sum{width:min(300px,86vw)!important;height:auto!important;max-height:none!important}',
    '.p1card-summary .p1stage{justify-content:center;gap:10px}',
    '.p1card:has(.p1certimg) .p1stage{justify-content:center;gap:10px}',
    '.p1card-cert .p1stage{flex:1 1 auto;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:10px}',
    '.p1card:has(.p1certimg) .p1certimg{width:auto!important;max-width:100%!important;height:auto!important;max-height:min(20vh,170px)!important}',
    '.p1card-craft .p1stage .p1certimg.p1boardimg{width:100%!important;height:auto!important;max-height:min(46vh,380px)!important;max-width:100%!important}',
    'body.lam .p1wrow .p1wcard img{align-self:flex-end}',
    'body.lam .p1wrow .p1wcard img[src*="lotus"]{height:min(16vh,130px)!important}'
  ].join('');
  function injectCSS() {
    if (document.getElementById('p1bcss')) return;
    var st = document.createElement('style');
    st.id = 'p1bcss'; st.textContent = CSS + EXTRA + ZEXTRA;
    document.head.appendChild(st);
  }

  /* ---------- stage builders ---------- */
  var UNIT = 'الطَّبِيعَةُ مِن حَوْلِي';
  function stageCover() {
    return '<div class="p1stage p1coverstage">'
      + '<img class="p1a-big p1glow" src="' + q('zhr-title.webp') + '" alt="الزُّهُور وَالأَلْوَان" style="max-height:min(24vh,200px);width:auto;max-width:100%">'
      + '<p class="p1hint">' + UNIT + '</p>'
      + '<button class="p1btn p1start" id="p1start">يلا نبدأ 🚀</button></div>';
  }
  function stageLearn() {
    return '<div class="p1stage">'
      + '<img class="p1a-big" src="' + q('zhr-title.webp') + '" alt="الزُّهُور وَالأَلْوَان" style="max-height:min(17vh,140px);width:auto;max-width:100%">'
      + '<div class="p1chips"><span class="p1chip">' + UNIT + '</span><span class="p1chip alt">الدَّرْسُ الأَوَّل</span></div>'
      + '<p class="p1hint" style="margin:6px 0 0">أَتَعَرَّفُ الزُّهُورَ الجَمِيلَةَ وَأَلْوَانَهَا</p>'
      + '<div style="display:flex;align-items:center;justify-content:center;gap:6px;margin-top:4px">'
      + '<img src="' + q('zhr-robot.webp') + '" alt="سؤال الروبوت" style="height:min(12vh,92px);width:auto;border-radius:10px">'
      + '<button class="p1btn light" id="p1qrobot" style="font-size:.76rem;padding:7px 10px">🔊 سؤال الروبوت</button></div>'
      + '<div class="p1ans"><button class="p1shw p1sndbtn" data-ans="1" data-snd="' + SND.n12 + '">الزُّهُور وَالأَلْوَان</button>'
      + '<button class="p1shw p1sndbtn" data-ans="0" data-snd="' + SND.n10 + '">زَهْرِيَّة</button></div>'
      + '<p class="p1fb" id="p1fb"></p></div>';
  }
  function stageFlowers() {
    var h = '<div class="p1stage"><div class="p1words p1wrow">';
    WORDS.forEach(function (w, i) {
      h += '<button class="p1wcard p1wpic" data-i="' + i + '" data-snd="' + w.snd + '"><span class="p1tick">✓</span>'
        + '<img src="' + q(w.img) + '" alt="' + esc(w.w) + '"><b>' + esc(w.w) + '</b></button>';
    });
    h += '</div><p class="p1hint">دُوس عَلَى كُلّ زَهْرَة واسْمَع اسْمها</p><p class="p1fb" id="p1fb"></p></div>';
    return h;
  }
  function stageColours() {
    var h = '<div class="p1stage"><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;max-width:320px;margin:0 auto">';
    [['zhr-c-red.webp', 'أَحْمَر', SND.n06], ['zhr-c-yellow.webp', 'أَصْفَر', SND.n07], ['zhr-c-blue.webp', 'أَزْرَق', SND.n08]].forEach(function (c) {
      h += '<button class="p1pick" data-snd="' + c[2] + '" aria-label="' + c[1] + '"><img src="' + q(c[0]) + '" alt="' + c[1] + '"><b>' + c[1] + '</b></button>';
    });
    h += '</div><img src="' + q('zhr-rose.webp') + '" alt="وَرْدَة" style="height:min(17vh,132px);width:auto;margin:6px auto 2px;display:block">'
      + '<p class="p1hint" style="margin:0">لَوْن الوَرْدَة إيه؟</p>'
      + '<div class="p1ans"><button class="p1shw p1sndbtn" data-ans="1" data-snd="' + SND.n06 + '">أَحْمَر</button>'
      + '<button class="p1shw p1sndbtn" data-ans="0" data-snd="' + SND.n07 + '">أَصْفَر</button>'
      + '<button class="p1shw p1sndbtn" data-ans="0" data-snd="' + SND.n08 + '">أَزْرَق</button></div>'
      + '<p class="p1fb" id="p1fb"></p></div>';
    return h;
  }
  function stageColourIn() {
    var F = [['zhr-roseline.webp', 'zhr-rose.webp', 'red', 'وَرْدَة'],
             ['zhr-sunline.webp', 'zhr-sun.webp', 'yellow', 'عَبَّاد الشَّمْس'],
             ['zhr-lotusline.webp', 'zhr-lotus.webp', 'blue', 'لَوْتِس']];
    var h = '<div class="p1stage"><p class="p1hint" style="margin:0 0 6px">دُوس عَلَى الزَّهْرَة، وبَعْدَها عَلَى لَوْنها</p>'
      + '<div class="p1fillgrid">';
    F.forEach(function (f) {
      h += '<button class="p1fillflower' + (f[2] === 'blue' ? ' p1lotus' : '') + '" data-colour="' + f[2] + '" data-snd="' + SND['n0' + (f[2] === 'red' ? 1 : f[2] === 'yellow' ? 2 : 3)] + '" aria-label="' + f[3] + '">'
        + '<img class="p1line" src="' + q(f[0]) + '" alt="' + f[3] + '">'
        + '<img class="p1done" src="' + q(f[1]) + '" alt="' + f[3] + '"></button>';
    });
    h += '</div><div class="p1dotrow">';
    [['red', 'zhr-c-red.webp', 'أَحْمَر', SND.n06], ['yellow', 'zhr-c-yellow.webp', 'أَصْفَر', SND.n07], ['blue', 'zhr-c-blue.webp', 'أَزْرَق', SND.n08]].forEach(function (d) {
      h += '<button class="p1filldot" data-colour="' + d[0] + '" data-snd="' + d[3] + '" aria-label="' + d[2] + '"><img src="' + q(d[1]) + '" alt="' + d[2] + '"></button>';
    });
    h += '</div><p class="p1chip" id="p1fcnt" style="margin:6px auto 0;display:inline-block">٠ من ٣</p>'
      + '<p class="p1fb" id="p1fb"></p></div>';
    return h;
  }
  function stageGame() {
    var h = '<div class="p1stage"><p class="p1hint" style="margin:0 0 8px">وَصِّل كُلّ زَهْرَة بِلَوْنها</p>'
      + '<div class="p1linkwrap" id="p1lw"><svg class="p1linksvg" id="p1lsvg" xmlns="http://www.w3.org/2000/svg"></svg>'
      + '<div class="p1linkrow">';
    PAIRS.forEach(function (p, i) {
      h += '<button class="p1linkfl' + (p.colour === 'أَزْرَق' ? ' p1lotus' : '') + '" data-i="' + i + '" data-colour="' + p.colour + '" data-snd="' + p.snd + '" aria-label="' + esc(p.w) + '">'
        + '<img src="' + q(p.img) + '" alt="' + esc(p.w) + '"></button>';
    });
    h += '</div><div class="p1linkdots">';
    [0, 2, 1].forEach(function (k) {
      var p = PAIRS[k];
      h += '<button class="p1linkdot" data-colour="' + p.colour + '" data-snd="' + p.csnd + '" aria-label="' + p.colour + '">'
        + '<img src="' + q(p.dot) + '" alt="' + p.colour + '"></button>';
    });
    h += '</div></div>'
      + '<p class="p1chip" id="p1fcnt" style="margin:12px auto 0;display:inline-block">٠ من ٣</p>'
      + '<p class="p1fb" id="p1fb"></p></div>';
    return h;
  }
  function stageImportance() {
    var h = '<div class="p1stage"><div class="p1words p1wrow">';
    LIFE.forEach(function (w, i) {
      h += '<button class="p1wcard p1wpic" data-i="' + i + '" data-snd="' + w.snd + '"><span class="p1tick">✓</span>'
        + '<img src="' + q(w.img) + '" alt="' + esc(w.w) + '"><b>' + esc(w.w) + '</b></button>';
    });
    h += '</div><p class="p1hint">الزُّهُور بِتِدِّي رِيحَة حِلْوَة، وِبِنْحُطُّهَا فِي البَيْت، وِبِنْهْدِيهَا</p><p class="p1fb" id="p1fb"></p></div>';
    return h;
  }
  function stageDraw() {
    return '<div class="p1stage p1drawstage">'
      + '<div class="p1freedraw" id="p1fd" style="width:100%;max-width:280px">'
      + '<img src="' + q('zhr-flower.webp') + '" alt="زَهْرَة" style="width:64%;height:auto;display:block;opacity:.92">'
      + '<canvas id="p1canvas"></canvas></div>'
      + '<div class="p1drawctl"><button class="p1btn" id="p1clearbtn">🧽 امسح</button>'
      + '<p class="p1hint" id="p1dhint">ارْسُم حَوالِيْن الزَّهْرَة بِإِصْبَعَك</p></div>'
      + '<p class="p1fb" id="p1fb"></p></div>';
  }
  function stageCraft() {
    return '<div class="p1stage"><img class="p1certimg p1boardimg" src="' + q('zhr-craft.webp') + '" alt="زَهْرِيَّة من خامات البيئة" style="width:100%;height:auto;max-height:none">'
      + '<p class="p1hint" style="font-weight:900;font-size:1.02rem;line-height:1.65;margin-top:10px">اسْتَخْدِمْ خَامَاتِ البِيئَةِ فِي صُنْعِ زَهْرِيَّةٍ.</p>'
      + '<button class="p1btn light" id="p1csay" style="margin-top:6px">🔊 اسمع</button><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageCert() {
    return '<div class="p1stage"><img class="p1certimg" src="' + q('zhr-title.webp') + '" alt="شهادة: تعلّمت الزهور والألوان" style="max-height:min(26vh,210px);width:auto;max-width:100%">'
      + '<p class="p1hint" style="font-weight:900;font-size:1.02rem;line-height:1.65">مَبْرُوك يَا بَطَل. خَلَّصْت دَرْس الزُّهُور وَالأَلْوَان.</p>'
      + '<button class="p1btn light" id="p1csay" style="margin-top:6px">🔊 اسمع</button><p class="p1fb" id="p1fb"></p></div>';
  }
  function stageSummary() {
    return '<div class="p1stage"><img class="p1a-sum" src="' + q('zhr-title.webp') + '" alt="الزُّهُور وَالأَلْوَان" style="max-height:min(15vh,130px);width:auto;max-width:100%">'
      + '<div class="p1chips"><span class="p1chip">' + UNIT + '</span></div>'
      + '<p class="p1jline" style="font-weight:900">الوَرْدَة حَمْرَاء • عَبَّاد الشَّمْس أَصْفَر • اللَّوْتِس أَزْرَق</p>'
      + '<p class="p1hint">الزُّهُور جَمِيلَة، وأَنَا أُحِبُّهَا</p></div>';
  }

  var STAGES = {
    cover: stageCover, learn: stageLearn, flowers: stageFlowers, colours: stageColours,
    colourin: stageColourIn, game: stageGame, importance: stageImportance,
    draw: stageDraw, craft: stageCraft, cert: stageCert, summary: stageSummary
  };

  function render(c) {
    cfg = c; injectCSS();
    try { document.body.classList.add('lam'); } catch (e) {}
    var pct = Math.round(((c.index + 1) / Math.max(1, c.total)) * 100);
    var h = '<div class="p1wrap">'
      + '<div class="p1top"><span class="p1lesson">الزُّهُورُ وَالأَلْوَان</span><span class="p1count">' + toAr(c.index + 1) + ' من ' + toAr(c.total) + '</span></div>'
      + '<div class="p1bar"><span style="width:' + pct + '%"></span></div>'
      + '<article class="p1card p1card-' + (c.kind || '') + '" id="p1card">' + (STAGES[c.kind] ? STAGES[c.kind]() : '') + '</article>'
      + '<div class="p1nav' + (c.index === 0 ? ' p1first' : '') + '"><button class="p1btn light" id="p1prev"' + (c.index === 0 ? ' disabled' : '') + '>' + esc(c.prevLabel) + '</button>'
      + '<button class="p1btn" id="p1next">' + esc(c.nextLabel) + '</button></div>'
      + '</div>'
      + '<button class="p1book" id="p1book"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style="vertical-align:-3px;margin-inline-end:6px"><path fill="none" stroke="#fff" stroke-width="1.9" stroke-linejoin="round" d="M12 6.6C10.4 5.4 8.3 4.8 6 4.8c-1 0-1.9.1-2.7.3v13.6c.8-.2 1.7-.3 2.7-.3 2.3 0 4.4.6 6 1.8 1.6-1.2 3.7-1.8 6-1.8 1 0 1.9.1 2.7.3V5.1c-.8-.2-1.7-.3-2.7-.3-2.3 0-4.4.6-6 1.8z"/><path fill="none" stroke="#fff" stroke-width="1.9" d="M12 6.6v13.6"/></svg>افتح صفحة الكتاب</button>'
      + '<div class="p1modal" id="p1modal"><div class="p1sheet"><button class="p1close" id="p1close">✕ إغلاق</button>'
      + '<img src="' + q('zhr-p64.webp') + '" alt="صفحة ٦٤ من كتاب الوزارة">'
      + '<img src="' + q('zhr-p65.webp') + '" alt="صفحة ٦٥ من كتاب الوزارة">'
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

    if (kind === 'learn') {
      play(SND.learn);
      var rq = document.getElementById('p1qrobot');
      if (rq) rq.addEventListener('click', function () { play(SND.robot); });
      [].slice.call(document.querySelectorAll('.p1ans .p1sndbtn')).forEach(function (b) {
        b.addEventListener('click', function () {
          play(b.dataset.snd);
          b.classList.add('on');
          if (b.dataset.ans === '1') { fb('برافو! الدرس اسمه الزُّهُور وَالأَلْوَان', true); markDone(); }
          else fb('لأ — الدرس اسمه الزُّهُور وَالأَلْوَان', false);
        });
      });
    }

    if (kind === 'flowers' || kind === 'importance') {
      var wcards = [].slice.call(document.querySelectorAll('.p1wcard')), n = 0;
      play(kind === 'flowers' ? SND.flowers : SND.importance);
      wcards.forEach(function (b) {
        b.addEventListener('click', function () {
          play(b.dataset.snd);
          if (!b.classList.contains('done')) { b.classList.add('done'); n++; }
          if (n >= wcards.length) { fb('برافو! عرفتهم كلهم', true); markDone(); }
          else fb('تمام — ' + toAr(n) + ' من ' + toAr(wcards.length), true);
        });
      });
    }

    if (kind === 'colours') {
      play(SND.colours);
      var picks = [].slice.call(document.querySelectorAll('.p1pick'));
      picks.forEach(function (b) {
        b.addEventListener('click', function () { play(b.dataset.snd); });
      });
      [].slice.call(document.querySelectorAll('.p1ans .p1sndbtn')).forEach(function (b) {
        b.addEventListener('click', function () {
          play(b.dataset.snd);
          b.classList.add('on');
          if (b.dataset.ans === '1') { fb('برافو! الوَرْدَة لونها أَحْمَر', true); markDone(); }
          else fb('لأ — الوَرْدَة لونها أَحْمَر', false);
        });
      });
    }

    if (kind === 'colourin') {
      play(SND.colourin);
      var sel = null, dn = 0;
      var fls = [].slice.call(document.querySelectorAll('.p1fillflower'));
      var dts = [].slice.call(document.querySelectorAll('.p1filldot'));
      fls.forEach(function (f) {
        f.addEventListener('click', function () {
          if (f.classList.contains('on')) return;
          fls.forEach(function (x) { x.classList.remove('sel'); });
          f.classList.add('sel');
          sel = f;
          play(f.dataset.snd);
          fb('دوس على لونها', true);
        });
      });
      dts.forEach(function (d) {
        d.addEventListener('click', function () {
          play(d.dataset.snd);
          if (!sel) { fb('دوس على الزهرة الأول', false); return; }
          if (sel.dataset.colour === d.dataset.colour) {
            sel.classList.remove('sel');
            sel.classList.add('on');
            sel = null;
            dn++;
            var ce = document.getElementById('p1fcnt');
            if (ce) ce.textContent = toAr(dn) + ' من ' + toAr(fls.length);
            if (dn >= fls.length) { fb('برافو! لوّنت الزهور كلها صح', true); markDone(); }
            else fb('صح — ' + toAr(dn) + ' من ' + toAr(fls.length), true);
          } else {
            d.classList.add('bad');
            setTimeout(function () { d.classList.remove('bad'); }, 500);
            fb('اللون ده مش بتاعها، جرّب لون تاني', false);
          }
        });
      });
    }

    if (kind === 'game') {
      play(SND.game);
      var gfl = [].slice.call(document.querySelectorAll('.p1linkfl'));
      var gdt = [].slice.call(document.querySelectorAll('.p1linkdot'));
      var svg = document.getElementById('p1lsvg');
      var wrap = document.getElementById('p1lw');
      var selF = null, gn = 0, links = [];
      var LINE = { 'أَحْمَر': '#e0483d', 'أَصْفَر': '#e8a800', 'أَزْرَق': '#2f6fd0' };
      function redraw() {
        if (!svg || !wrap) return;
        var wr = wrap.getBoundingClientRect();
        var s = '';
        links.forEach(function (L) {
          var a = L.f.getBoundingClientRect(), b = L.d.getBoundingClientRect();
          var x1 = a.left - wr.left + a.width / 2, y1 = a.bottom - wr.top - 3;
          var x2 = b.left - wr.left + b.width / 2, y2 = b.top - wr.top + 3;
          s += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1)
            + '" stroke="' + L.c + '" stroke-width="8" stroke-linecap="round"/>';
        });
        svg.innerHTML = s;
      }
      gfl.forEach(function (z) {
        z.addEventListener('click', function () {
          if (z.classList.contains('on')) return;
          play(z.dataset.snd);
          gfl.forEach(function (x) { x.classList.remove('sel'); });
          z.classList.add('sel');
          selF = z;
          fb('دوس على لونها', true);
        });
      });
      gdt.forEach(function (d) {
        d.addEventListener('click', function () {
          play(d.dataset.snd);
          if (!selF) { fb('دوس على الزهرة الأول', false); return; }
          if (selF.dataset.colour === d.dataset.colour) {
            selF.classList.remove('sel');
            selF.classList.add('on');
            d.classList.add('on');
            links.push({ f: selF, d: d, c: LINE[selF.dataset.colour] || '#22a06b' });
            selF = null;
            gn++;
            redraw();
            var ce = document.getElementById('p1fcnt');
            if (ce) ce.textContent = toAr(gn) + ' من ' + toAr(gfl.length);
            if (gn >= gfl.length) { fb('برافو! وصّلت كل الزهور بلونها', true); markDone(); }
            else fb('صح — ' + toAr(gn) + ' من ' + toAr(gfl.length), true);
          } else {
            d.classList.add('bad');
            setTimeout(function () { d.classList.remove('bad'); }, 400);
            fb('اللون ده مش بتاعها، جرّب لون تاني', false);
          }
        });
      });
      setTimeout(redraw, 60);
    }

    if (kind === 'draw') { bindFree(c); }

    if (kind === 'craft') {
      play(SND.craft);
      var csay = document.getElementById('p1csay');
      if (csay) csay.addEventListener('click', function () { play(SND.craft); });
      markDone();
    }

    if (kind === 'cert') {
      play(SND.cert);
      var csay2 = document.getElementById('p1csay');
      if (csay2) csay2.addEventListener('click', function () { play(SND.cert); });
      markDone();
    }

    if (kind === 'summary') {
      play(SND.summary);
      markDone();
    }
  }

  /* ---------- رسم الحرف: من اليمين للشمال (النُّون) ---------- */
  function bindFree(c) {
    play(SND.draw);
    var box = document.getElementById('p1fd'), cv = document.getElementById('p1canvas');
    if (!box || !cv) return;
    var ctx = cv.getContext('2d'), drawing = false, drew = false;
    function size() {
      var r = box.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
      cv.width = Math.max(1, Math.round(r.width * dpr));
      cv.height = Math.max(1, Math.round(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#e8590c';
    }
    size();
    window.addEventListener('resize', size);
    function pt(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    cv.addEventListener('pointerdown', function (e) {
      e.preventDefault(); drawing = true;
      try { cv.setPointerCapture(e.pointerId); } catch (err) {}
      var p = pt(e); ctx.beginPath(); ctx.moveTo(p.x, p.y);
    });
    cv.addEventListener('pointermove', function (e) {
      if (!drawing) return;
      e.preventDefault();
      var p = pt(e); ctx.lineTo(p.x, p.y); ctx.stroke();
      if (!drew) { drew = true; markDone(); fb('برافو! كمّل حوالين الزهرة', true); }
    });
    cv.addEventListener('pointerup', function () { drawing = false; });
    cv.addEventListener('pointercancel', function () { drawing = false; });
    var cb = document.getElementById('p1clearbtn');
    if (cb) cb.addEventListener('click', function () {
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.restore();
      fb('امسحنا — ارسم تاني', true);
    });
  }

  function bindDraw(c) {
    var box = document.getElementById('p1drawbox'), ink = document.getElementById('p1ink'),
        pen = document.getElementById('p1pen'), hint = document.getElementById('p1dhint'),
        btn = document.getElementById('p1drawbtn');
    var traced = false, last = 0, drawing = false, demo = false;

    function reveal(p) {
      if (p <= 0) { ink.style.webkitMaskImage = 'none'; ink.style.maskImage = 'none'; ink.style.opacity = '0'; }
      else { ink.style.opacity = '1'; }
      var a = Math.max(0, p * 100 - 10).toFixed(1), b = Math.min(100, p * 100).toFixed(1);
      var g = 'linear-gradient(to left, #000 ' + a + '%, rgba(0,0,0,0) ' + b + '%)';
      ink.style.webkitMaskImage = g; ink.style.maskImage = g;
      pen.style.left = (100 - p * 100) + '%'; pen.style.top = '50%';
    }
    reveal(0);

    btn.addEventListener('click', function () {
      btn.disabled = true; demo = true;
      play(SND.draw);
      hint.textContent = 'بُصّ على الحرف وهو بيتكتب…';
      var t0 = null, dur = 2100;
      requestAnimationFrame(function step(now) {
        if (t0 === null) t0 = now;
        var p = Math.min(1, (now - t0) / dur);
        reveal(p);
        if (p < 1 && demo) { requestAnimationFrame(step); }
        else if (demo) {
          demo = false;
          timers.push(setTimeout(function () {
            reveal(0); last = 0;
            hint.textContent = 'دورك: امشي على الحرف من اليمين للشمال';
            play(SND.trace); pen.style.display = 'block'; pen.classList.add('p1glow');
          }, 500));
        }
      });
    });

    function prog(e) {
      var r = box.getBoundingClientRect();
      return Math.max(0, Math.min(1, (r.right - e.clientX) / r.width));
    }
    box.addEventListener('pointerdown', function (e) {
      if (btn.disabled === false || demo) return;
      drawing = true; window.__dbg.down++;
      var p = prog(e);
      if (p > last) { last = p; reveal(p); }
    });
    function finish() {
      if (traced || last <= 0.85) return;
      traced = true; drawing = false; reveal(1);
      pen.classList.remove('p1glow');
      play(SND.traced);
      fb('برافو! ده حَرْف النُّون', true);
      if (c.fx && c.fx.ok) c.fx.ok();
      markDone();
    }
    window.__dbg = {down: 0, move: 0, up: 0, leave: 0, last: 0};
    document.addEventListener('pointermove', function (e) {
      if (!drawing) return;
      window.__dbg.move++;
      var p = prog(e);
      if (p > last) { last = p; reveal(p); window.__dbg.last = last; }
      if (last > 0.9) finish();
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) {
      document.addEventListener(ev, function () { if (drawing) { window.__dbg.up++; drawing = false; finish(); } });
    });
  }

  /* ---------- لعبة نشاط ٤: البحث في منظر الغابة ---------- */
  function bindHunt(c) {
    play(SND.hunt);
    var zones = [].slice.call(document.querySelectorAll('.p1mazezone'));
    var need = zones.length, got = 0, hint = document.getElementById('p1rhint');
    zones.forEach(function (z) {
      z.addEventListener('click', function () {
        if (z.classList.contains('on')) return;
        play(z.dataset.snd);
        z.classList.add('on');
        got++;
        var ce = document.getElementById('p1fcnt');
        if (ce) ce.textContent = toAr(got) + ' من ' + toAr(need);
        if (got >= need) {
          if (hint) hint.textContent = 'لقيت التلاتة: النَّمِر والنَّعَامَة والنَّسْر';
          if (c.fx && c.fx.ok) c.fx.ok();
          fb('برافو! التلاتة بيبدأوا بحَرْف النُّون', true);
          markDone();
        } else {
          fb('صح — ' + toAr(got) + ' من ' + toAr(need), true);
        }
      });
    });
  }


  window.BT_ZHR = {
    render: render,
    bind: bind,
    stop: stopAudio
  };
})();
