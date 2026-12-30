(function(){
  'use strict';

  var WORKS = [
    {id:'1256539933', no:'01', dur:'00:44', ratio:'16:9', img:'assets/samples/1256539933.jpg',
      cat:{ja:'LIFESTYLE / 雑貨', en:'LIFESTYLE'},
      title:{ja:'虹色チタンカップのある朝', en:'Morning with an Iridescent Titanium Cup'},
      desc:{ja:'朝の光と金属の質感を微距で捉え、商品の佇まいだけで視線を止める1本。', en:'Macro reflections and morning light turning a single product photo into a quiet film.'}},
    {id:'1256673085', no:'02', dur:'01:39', ratio:'16:9', img:'assets/samples/1256673085.jpg',
      cat:{ja:'HOME / 冬家電・ペット', en:'HOME APPLIANCE & PET'},
      title:{ja:'冬日和のぬくもり', en:'Warmth of a Winter Afternoon'},
      desc:{ja:'やわらかな自然光と部屋の温度感で、家電と暮らしの心地よさを記憶に残すシネマ映像。', en:'Soft winter light and cozy room atmosphere bringing a home heater and pet life into one warm story.'}},
    {id:'1256684956', no:'03', dur:'01:14', ratio:'16:9', img:'assets/samples/1256684956.jpg',
      cat:{ja:'PET / ペット家電', en:'PET APPLIANCE'},
      title:{ja:'静かな水音と、暮らしの設計', en:'Quiet Water & Daily Architecture'},
      desc:{ja:'透明な水流の微距とペットの自然な仕草で、機能性と安心感を直感的に伝える構成。', en:'Crisp macro water flow and natural pet moments conveying product quality at a glance.'}},
    {id:'1256667856', no:'04', dur:'00:47', ratio:'16:9', img:'assets/samples/1256667856.jpg',
      cat:{ja:'BEAUTY / フレグランス', en:'FRAGRANCE & BRAND FILM'},
      title:{ja:'都市と花海の境界で', en:'Between the City and the Bloom'},
      desc:{ja:'実写の空気感と生成AIのスケール感を融合させ、香りの世界観を立ち上げるブランド映像。', en:'Merging real-world camera atmosphere with generative floral scale for fragrance storytelling.'}},
    {id:'1256674098', no:'05', dur:'00:59', ratio:'16:9', img:'assets/samples/1256674098.jpg',
      cat:{ja:'FOOD / 食品', en:'FOOD & CULINARY'},
      title:{ja:'湯気と余韻を、一杯に', en:'Steam and Flavor in Every Bowl'},
      desc:{ja:'立ち上る湯気とシズル感を際立たせ、食卓の臨場感で食欲を刺激する食品プロモーション。', en:'Tactile steam and rich tabletop appetite appeal built to drive clicks for food brands.'}},
    {id:'1256686252', no:'06', dur:'01:34', ratio:'16:9', img:'assets/samples/1256686252.jpg',
      cat:{ja:'HOME / 洗濯家電', en:'HOME APPLIANCE'},
      title:{ja:'水のうねりと、衣類の質感', en:'Inside the Vortex: Fabric in Motion'},
      desc:{ja:'実写では撮りにくいドラム内部の視点で、洗浄力と衣類への優しさをダイナミックに演出。', en:'Impossible inside-the-drum camera perspective showcasing water power and gentle fabric care.'}}
  ];

  var I18N = {
    ja: {
      navWorks:'作品', navNumbers:'数字', navPricing:'料金', navFaq:'FAQ', navContact:'相談する',
      faqTitle:'よくあるご質問',
      ctaTop:'無料相談', scrollHint:'SCROLL TO EXPLORE',
      h1a:'商品写真を、', h1b:'指が止まる広告に。',
      hDesc:'生成AIと編集技術で、既存の商品写真から日本向けSNS広告ショート動画を制作。企画・編集・日本語字幕（SRT）・サムネイルまで一貫対応。',
      cta1:'無料で見積もる', cta2:'作品を見る',
      v1h:'静止画のままでは、\nタイムラインは止まらない。', v1p:'最初の1.5秒で質感と物語が伝わらなければ、広告は流れて終わる。',
      v2h:'撮影なしで、\n映画の空気をまとう。', v2p:'商品そのものの形・色・ロゴは変えず、光と空間だけを映像として再構築する。',
      v3h:'15秒から、\n数字に残るクリエイティブを。', v3p:'企画・編集・自然な日本語字幕・サムネイルまで。すべて同じチームで一貫制作。',
      wPlay:'映像を再生する', wAll:'全6作品を一覧で見る',
      n1l:'初稿納品まで', n1v:'7', n1u:'営業日', n1d:'絵コンテ確認後から起算。修正1回込みで10営業日。',
      n2l:'15秒試作（不課税）', n2v:'29,800', n2u:'円', n2d:'30秒初回試作は49,800円。海外役務提供のため消費税不課税。',
      n3l:'SNS媒体最適化', n3v:'9:16 / 16:9', n3u:'', n3d:'Instagram・TikTok・YouTube Shorts向け。日本語SRT・サムネ同梱。',
      pKicker:'PRICING', pTitle:'明快な料金体系（消費税不課税）',
      pNote:'※ 海外役務提供のため日本の消費税は不課税（加算なし）となり、適格請求書（インボイス）は発行できません。\n※ 試作納品から30日以内に月額プランへ移行すると、初月 ¥10,000 OFF。\n※ 四半期（3ヶ月）契約で10% OFF（月額 Light ¥142,000／月、月額 Pro ¥205,000／月）。初月は単月契約も可能で、強制ロックインはありません。\n※ 月額プランは月初に絵コンテをまとめて承認。当月枠の翌月繰越はありません。お支払いは Wise による前払い（Stripe は利用しません）。',
      cTitle:'商品写真1枚から、\n始められます。',
      cDesc:'用途・尺・ご予算が決まっていなくても構いません。商品URLか写真をお送りいただければ、24時間以内に方向性と概算をご返信します。',
      fMail:'メールアドレス', fType:'ご相談内容', fNote:'商品URL・メモ（任意）', fBtn:'無料で相談を送る',
      fOpt1:'15秒試作 LIGHT（29,800円）', fOpt2:'30秒初回試作 FIRST（49,800円）', fOpt3:'月額 Light 8本（158,000円／月）', fOpt4:'月額 Pro 12本（228,000円／月）', fOpt5:'代理店・パートナー協業のご相談',
      fOk:'送信しました。24時間以内にご返信いたします。', fErr:'送信に失敗しました。直接 jasper@zhangcreates.com までご連絡ください。',
      fErrMail:'メールアドレスをご入力ください。'
    },
    en: {
      navWorks:'Works', navNumbers:'Numbers', navPricing:'Pricing', navFaq:'FAQ', navContact:'Contact',
      faqTitle:'Frequently asked questions',
      ctaTop:'Inquire', scrollHint:'SCROLL TO EXPLORE',
      h1a:'Product photos in.', h1b:'Cinema ads out.',
      hDesc:'Short-form social ad films built from your existing product photos — combining generative AI, editorial pacing, natural Japanese SRT subtitles and thumbnails.',
      cta1:'Get a free quote', cta2:'Watch works',
      v1h:'Static photos\nnever stop the thumb.', v1p:'If light, texture and rhythm do not land in the first 1.5 seconds, the ad disappears.',
      v2h:'Cinema craft,\nzero location shoot.', v2p:'Your product shape, color and logo stay untouched — only the atmosphere and world come alive.',
      v3h:'Built for social ads\nfrom 15 seconds up.', v3p:'Concept, cut, Japanese subtitles and thumbnail — produced end-to-end by one dedicated team.',
      wPlay:'Play film', wAll:'View full showcase',
      n1l:'First cut delivery', n1v:'7', n1u:'business days', n1d:'Counted from storyboard approval. 10 business days including 1 revision round.',
      n2l:'15s trial (no JP tax)', n2v:'¥29,800', n2u:'', n2d:'First-order 30s trial ¥49,800. Overseas service — no JP consumption tax.',
      n3l:'Every social ratio', n3v:'9:16 / 16:9', n3u:'', n3d:'Tailored for Instagram, TikTok & YouTube Shorts with SRT subtitles & thumbnail.',
      pKicker:'PRICING', pTitle:'Transparent plans (no JP tax)',
      pNote:'* Overseas service — exempt from Japanese consumption tax (no qualified invoice).\n* Upgrade to a monthly plan within 30 days of trial delivery and take ¥10,000 off the first month.\n* A 3-month quarterly commitment is 10% off (Light ¥142,000/mo, Pro ¥205,000/mo). The first month can be a single month; there is no forced lock-in.\n* Monthly storyboards are approved together at month start. Unused monthly quota does not roll over. Payment is upfront via Wise (no Stripe).',
      cTitle:'Start with a single\nproduct photo.',
      cDesc:'No brief required. Send your product link or photo and receive a creative direction and estimate within 24 hours.',
      fMail:'Email address', fType:'Project type', fNote:'Product URL or note (optional)', fBtn:'Send inquiry',
      fOpt1:'15s Trial LIGHT (¥29,800)', fOpt2:'30s First Trial FIRST (¥49,800)', fOpt3:'Monthly Light · 8 films (¥158,000/mo)', fOpt4:'Monthly Pro · 12 films (¥228,000/mo)', fOpt5:'Agency / Partner Collaboration',
      fOk:'Received. I will reply within 24 hours.', fErr:'Could not send. Please email jasper@zhangcreates.com directly.',
      fErrMail:'Please enter a valid email address.'
    }
  };


  var FAQ_DATA = {
    ja: [
        { q: '必要な素材は何ですか？', a: '高解像度の商品写真（白背景・利用シーンがあると尚可）、ロゴ、ブランドカラー、参考にしたい動画をご用意ください。実写の動画素材があれば表現の幅が広がります。撮影や商品の発送は不要です。' },
        { q: 'すべてAIで作るのですか？人物は実在しますか？', a: '背景・演出・人物カットに生成AIを活用し、商品の質感は実写素材を優先するハイブリッド制作です。画面に登場する人物はすべて生成AIによるもので、実在の人物ではありません。' },
        { q: '商品の色や形、ロゴが変わったりしませんか？', a: '変更しません。商品の形状・色・ロゴ・包装は忠実に保持し、変化を加えるのは背景・光・演出の範囲に限定します。' },
        { q: '納期はどのくらいですか？', a: '絵コンテ確定後、初稿は7営業日、修正を含めた最終納品は10営業日程度が目安です。月額プランは月初に絵コンテをまとめて承認し、Proは週3本ペースで納品します。本数や構成の複雑さで前後するため、ご希望の納期がある場合は事前にお知らせください。' },
        { q: '修正回数と追加料金を教えてください。', a: '試作（15秒・30秒）は修正1回、月額プランは各動画につき軽い修正1回です。フィードバックはまとめて1回としてカウントします。所定回数を超える修正は本体価格の15% / 回（最低5,000円）、脚本や方向性の変更は別途お見積りとなります。' },
        { q: '月額プランのルールと割引を教えてください。', a: '月額 Light は月8本（マスター3本＋バリエーション5本）¥158,000、月額 Pro は月12本（マスター4本＋バリエーション8本）¥228,000です。試作納品から30日以内に月額へ移行すると初月 ¥10,000 OFF。四半期（3ヶ月）契約は10% OFF（Light ¥142,000／月、Pro ¥205,000／月）で、初月は単月契約も可能です。当月枠の翌月繰越はありません。' },
        { q: '支払い方法と請求書について教えてください。', a: 'お支払いは Wise による前払いです（Stripe は利用しません）。月額プランも毎月前払いです。海外役務提供のため日本の消費税は不課税で、適格請求書（インボイス）は発行できません。' },
        { q: '日本のSNS運用に詳しくなくても大丈夫ですか？', a: '掲載媒体・ターゲット・商品の強みをヒアリングし、日本のSNS文脈に合う構成・コピー・字幕をご提案します。やり取りは日本語・英語・中国語に対応します。' },
        { q: '商用利用や著作権はどうなりますか？', a: '納品動画は広告出稿・SNS投稿・ECページなどで商用利用いただけます。提供いただく商品素材・ロゴ・ブランドコンテンツの権利は、お客様側でご確認ください。BGMは商用利用可能な素材を使用します。AI生成コンテンツの権利は地域により異なり、第三者権利の完全な非侵害を保証するものではありません。' }
      ],
    en: [
        { q: 'What materials do I need to provide?', a: 'High-resolution product photos (white-background plus lifestyle shots are ideal), your logo, brand colors and any reference videos. Existing live-action footage broadens the creative range. There is no need to ship the product or arrange a shoot.' },
        { q: 'Is the whole video made by AI? Are the people real?', a: 'I use generative AI for backgrounds, staging and some people shots, while prioritizing the real texture of your product — a hybrid approach. Every person on screen is AI-generated, not a real individual.' },
        { q: 'Will you change my product’s color, shape or logo?', a: 'No. Shape, color, logo and packaging are preserved exactly. Creative changes stay within backgrounds, lighting and staging.' },
        { q: 'How long does production take?', a: 'The first cut is usually ready in seven business days after storyboard approval, with final delivery around ten business days including the revision round. Monthly plans approve storyboards together at month start; Pro delivers three films each week. Volume and complexity can shift the schedule — tell me your deadline and I will do my best to accommodate a rush.' },
        { q: 'How do revisions and extra charges work?', a: 'Both trial films include one revision round. Monthly plans include one light revision round per video. Please consolidate feedback into a single round, which counts as one. Extra rounds cost 15% of the base price each (minimum ¥5,000); script or direction changes are quoted separately.' },
        { q: 'What are the monthly plan rules and discounts?', a: 'Monthly Light is 8 films (3 masters + 5 variations) at ¥158,000. Monthly Pro is 12 films (4 masters + 8 variations) at ¥228,000. Upgrade within 30 days of trial delivery and take ¥10,000 off the first month. A 3-month quarterly commitment is 10% off (Light ¥142,000/mo, Pro ¥205,000/mo); the first month can be a single month. Unused monthly quota does not roll over.' },
        { q: 'How do I pay, and can I get an invoice?', a: 'Payment is upfront via Wise (no Stripe). Monthly plans are also paid upfront each month. This is an overseas service, so Japanese consumption tax is not levied and a qualified Japanese invoice cannot be issued; a regular invoice is provided.' },
        { q: 'We do not know Japanese social media well. Is that a problem?', a: 'Not at all. We first align on placement, audience and product strengths, then I propose structure, Japanese copy and subtitles tuned to local feeds. We can communicate throughout in Japanese, English or Chinese.' },
        { q: 'Can I use the videos commercially? Who owns the rights?', a: 'Delivered films can be used for paid ads, social posts and e-commerce pages. Please make sure you own the rights to the product materials, logos and brand content you provide. Music comes from commercially usable libraries. AI copyright rules vary by region, and complete non-infringement of third-party rights cannot be guaranteed.' }
      ]
  };

  var PLANS = {
    jpy: [
      {id:'LIGHT', len:{ja:'15s 試作', en:'15s trial'}, price:'¥29,800', unit:{ja:'（不課税）', en:'(no JP tax)'}, tag:{ja:'入口', en:'ENTRY'}, desc:{ja:'15秒×1本＋日本語SRT＋サムネイル。修正1回。低摩擦で試せる入口プラン。', en:'1×15s film + Japanese SRT + thumbnail. 1 revision. Low-friction entry trial.'}},
      {id:'FIRST', len:{ja:'30s 初回試作', en:'30s first trial'}, price:'¥49,800', unit:{ja:'（不課税）', en:'(no JP tax)'}, tag:{ja:'初回限定', en:'FIRST'}, desc:{ja:'30秒×1本＋日本語SRT＋サムネイル。修正1回。初回発注のみ。', en:'1×30s film + Japanese SRT + thumbnail. 1 revision. First order only.'}},
      {id:'M-LIGHT', len:{ja:'月8本', en:'8 films / mo'}, price:'¥158,000', unit:{ja:'／月（不課税）', en:'/ month (no JP tax)'}, tag:{ja:'', en:''}, desc:{ja:'マスター3本＋フック／字幕／CTAバリエーション5本。各本SRT・サムネ・軽い修正1回。¥19,750／本。', en:'3 masters + 5 hook/subtitle/CTA variations. SRT, thumbnail, 1 light revision each. ¥19,750/film.'}},
      {id:'M-PRO', len:{ja:'月12本', en:'12 films / mo'}, price:'¥228,000', unit:{ja:'／月（不課税）', en:'/ month (no JP tax)'}, tag:{ja:'推奨', en:'RECOMMENDED'}, hot:true, desc:{ja:'マスター4本＋バリエーション8本。週3本納品。各本SRT・サムネ・軽い修正1回。¥19,000／本。', en:'4 masters + 8 variations, 3 films weekly. SRT, thumbnail, 1 light revision each. ¥19,000/film.'}}
    ],
    usd: [
      {id:'LIGHT', len:{ja:'15s 試作', en:'15s trial'}, price:'$220', unit:{ja:'（不課税）', en:'(no JP tax)'}, tag:{ja:'入口', en:'ENTRY'}, desc:{ja:'15秒×1本＋日本語SRT＋サムネイル。修正1回。低摩擦で試せる入口プラン。', en:'1×15s film + Japanese SRT + thumbnail. 1 revision. Low-friction entry trial.'}},
      {id:'FIRST', len:{ja:'30s 初回試作', en:'30s first trial'}, price:'$360', unit:{ja:'（不課税）', en:'(no JP tax)'}, tag:{ja:'初回限定', en:'FIRST'}, desc:{ja:'30秒×1本＋日本語SRT＋サムネイル。修正1回。初回発注のみ。', en:'1×30s film + Japanese SRT + thumbnail. 1 revision. First order only.'}},
      {id:'M-LIGHT', len:{ja:'月8本', en:'8 films / mo'}, price:'$1,170', unit:{ja:'／月（不課税）', en:'/ month (no JP tax)'}, tag:{ja:'', en:''}, desc:{ja:'マスター3本＋フック／字幕／CTAバリエーション5本。各本SRT・サムネ・軽い修正1回。¥19,750／本。', en:'3 masters + 5 hook/subtitle/CTA variations. SRT, thumbnail, 1 light revision each. ¥19,750/film.'}},
      {id:'M-PRO', len:{ja:'月12本', en:'12 films / mo'}, price:'$1,690', unit:{ja:'／月（不課税）', en:'/ month (no JP tax)'}, tag:{ja:'推奨', en:'RECOMMENDED'}, hot:true, desc:{ja:'マスター4本＋バリエーション8本。週3本納品。各本SRT・サムネ・軽い修正1回。¥19,000／本。', en:'4 masters + 8 variations, 3 films weekly. SRT, thumbnail, 1 light revision each. ¥19,000/film.'}}
    ]
  };

  var LEAD_ENDPOINT = 'https://aivista-wb-api.aivista.workers.dev/api/lead';
  var lang = (new URLSearchParams(location.search).get('lang') === 'en') ? 'en' : 'ja';
  var cur = 'jpy';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var plainMode = reduced || new URLSearchParams(location.search).has('plain');

  function qs(s){ return document.querySelector(s); }
  function qsa(s){ return Array.prototype.slice.call(document.querySelectorAll(s)); }

  // Clock
  function tickClock(){
    var el = qs('#clock');
    if(!el) return;
    try{
      el.textContent = new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Tokyo', hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false}).format(new Date()) + ' JST';
    }catch(e){}
  }
  tickClock(); setInterval(tickClock, 1000);

  // Render Works scenes & Plans
  function renderWorks(){
    var host = qs('#worksScenes');
    if(!host) return;
    var t = I18N[lang];
    host.innerHTML = WORKS.map(function(w, idx){
      var alt = idx % 2 === 1 ? ' alt' : '';
      return '<section class="sc sc-work' + alt + '" data-scene="w' + idx + '" data-chapter="works">' +
        '<div class="wk-grid">' +
          '<div class="wk-media" data-vid="' + w.id + '" role="button" tabindex="0" aria-label="' + w.title[lang] + '">' +
            '<img src="' + w.img + '" alt="' + w.title[lang] + '" loading="eager" decoding="async">' +
            '<span class="wk-play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>' +
            '<span class="wk-tc">' + w.no + ' / 06 · ' + w.ratio + ' · ' + w.dur + '</span>' +
          '</div>' +
          '<div class="wk-copy">' +
            '<div class="wk-meta"><span class="wk-no">' + w.no + '</span><span>' + w.cat[lang] + '</span></div>' +
            '<h2>' + w.title[lang] + '</h2>' +
            '<p>' + w.desc[lang] + '</p>' +
            '<div class="wk-acts">' +
              '<button type="button" class="link-u" data-vid="' + w.id + '">' + t.wPlay + ' →</button>' +
              '<a class="link-m js-nav" href="./showcase/?lang=' + lang + '">' + t.wAll + '</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
    }).join('');
  }

  function renderPlans(){
    var host = qs('#planGrid');
    if(!host) return;
    host.innerHTML = PLANS[cur].map(function(p){
      var tag = (p.tag && p.tag[lang]) || '';
      return '<div class="pl-col' + (p.hot ? ' hot' : '') + '">' +
        '<div class="pl-top"><span class="pl-id">' + p.id + '</span>' + (tag ? '<span class="pl-tag">' + tag + '</span>' : '') + '</div>' +
        '<div class="pl-len">' + p.len[lang] + '</div>' +
        '<div class="pl-pr"><b>' + p.price + '</b><span>' + p.unit[lang] + '</span></div>' +
        '<p class="pl-desc">' + p.desc[lang] + '</p>' +
      '</div>';
    }).join('');
  }


  function escHtml(v){ return String(v||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function renderFaq(){
    var host = qs('#faqList');
    if(!host) return;
    var items = FAQ_DATA[lang] || FAQ_DATA.ja;
    host.innerHTML = items.map(function(f, idx){
      return '<div class="fq-item">' +
        '<button type="button" class="fq-q" aria-expanded="false"><span>' + escHtml(f.q) + '</span><i>+</i></button>' +
        '<div class="fq-a"><p>' + escHtml(f.a) + '</p></div>' +
      '</div>';
    }).join('');
  }

  function applyLang(){
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    var t = I18N[lang];
    qsa('[data-k]').forEach(function(el){
      var k = el.getAttribute('data-k');
      if(t[k] !== undefined){
        if(t[k].indexOf('\n') !== -1){
          el.innerHTML = t[k].replace(/\n/g, '<br>');
        }else{
          el.textContent = t[k];
        }
      }
    });
    qsa('.lang-btn').forEach(function(b){
      var on = b.dataset.lang === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    renderWorks();
    renderPlans();
    renderFaq();
    if(!plainMode) bindScenes();
  }

  // Video Modal
  function openVid(id){
    if(!/^\d{5,15}$/.test(String(id || ''))) return;
    var m = qs('#vidModal'), f = qs('#vidFrame');
    if(!m || !f) return;
    f.innerHTML = '<iframe src="https://player.vimeo.com/video/' + id + '?autoplay=1&title=0&byline=0&portrait=0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    m.classList.add('open');
    m.setAttribute('aria-hidden', 'false');
  }
  function closeVid(){
    var m = qs('#vidModal'), f = qs('#vidFrame');
    if(!m || !f) return;
    m.classList.remove('open');
    m.setAttribute('aria-hidden', 'true');
    f.innerHTML = '';
  }

  document.addEventListener('click', function(e){
    var v = e.target.closest('[data-vid]');
    if(v){ e.preventDefault(); openVid(v.getAttribute('data-vid')); return; }
    if(e.target.closest('#vidClose') || e.target === qs('#vidModal')){ closeVid(); return; }
    var lb = e.target.closest('.lang-btn');
    if(lb){ lang = lb.dataset.lang; applyLang(); return; }
    var cb = e.target.closest('.cur-btn');
    if(cb){
      cur = cb.dataset.cur;
      qsa('.cur-btn').forEach(function(b){ b.classList.toggle('on', b.dataset.cur === cur); });
      renderPlans();
      return;
    }
    var fq = e.target.closest('.fq-q');
    if(fq){
      var item = fq.parentElement, open = item.classList.contains('open');
      qsa('.fq-item.open').forEach(function(o){ o.classList.remove('open'); var b=o.querySelector('.fq-q'); if(b) b.setAttribute('aria-expanded','false'); });
      if(!open){ item.classList.add('open'); fq.setAttribute('aria-expanded','true'); }
      return;
    }
    var jump = e.target.closest('[data-jump]');
    if(jump){
      e.preventDefault();
      var p = parseFloat(jump.getAttribute('data-jump'));
      var maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo({top: Math.round(p * maxY), behavior: reduced ? 'auto' : 'smooth'});
    }
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape') closeVid();
  });

  // Inquiry form (same Cloudflare Worker endpoint as production)
  var form = qs('#leadForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var btn = qs('#fSubmit'), msg = qs('#fMsg');
      var email = (qs('#fEmail').value || '').trim();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){
        msg.textContent = I18N[lang].fErrMail; msg.className = 'f-msg err';
        qs('#fEmail').focus();
        return;
      }
      btn.disabled = true;
      msg.textContent = '...'; msg.className = 'f-msg';
      var ctrl = new AbortController();
      var tm = setTimeout(function(){ ctrl.abort(); }, 12000);
      fetch(LEAD_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        signal: ctrl.signal,
        body: JSON.stringify({
          email: email,
          company: (qs('#fNote').value || '').trim(),
          want: qs('#fNeed').value,
          message: (qs('#fNote').value || '').trim(),
          note: (qs('#fNote').value || '').trim(),
          hp: '',
          page: 'home',
          lang: lang,
          ref: (document.referrer || '').slice(0, 80)
        })
      }).then(function(r){
        clearTimeout(tm);
        return r.json().then(function(j){
          if(!(r.ok && j && (j.lead === true || j.ok === true))) throw new Error('lead');
          msg.textContent = I18N[lang].fOk; msg.className = 'f-msg ok';
          form.reset();
        });
      }).catch(function(){
        clearTimeout(tm);
        msg.textContent = I18N[lang].fErr; msg.className = 'f-msg err';
      }).finally(function(){ btn.disabled = false; });
    });
  }

  // ── 3D SCROLL CHOREOGRAPHY (NOKTOA-inspired fixed stage + scroll timeline) ──
  var scenes = [];
  var targetP = 0, curP = 0, mx = 0, my = 0, tmx = 0, tmy = 0;
  var TW = 0.016; // 单个转场的半窗（进度单位）：一个转场总长约 0.036 进度 ≈ 40vh 滚动

  function bindScenes(){
    var defs = [
      {sel:'[data-scene="hero"]',    s:0.00, e:0.11, ch:'top'},
      {sel:'[data-scene="v1"]',      s:0.10, e:0.18, ch:'vision'},
      {sel:'[data-scene="v2"]',      s:0.17, e:0.25, ch:'vision'},
      {sel:'[data-scene="v3"]',      s:0.24, e:0.32, ch:'vision'},
      {sel:'[data-scene="w0"]',      s:0.31, e:0.38, ch:'works'},
      {sel:'[data-scene="w1"]',      s:0.37, e:0.44, ch:'works'},
      {sel:'[data-scene="w2"]',      s:0.43, e:0.50, ch:'works'},
      {sel:'[data-scene="w3"]',      s:0.49, e:0.56, ch:'works'},
      {sel:'[data-scene="w4"]',      s:0.55, e:0.62, ch:'works'},
      {sel:'[data-scene="w5"]',      s:0.61, e:0.68, ch:'works'},
      {sel:'[data-scene="n1"]',      s:0.67, e:0.74, ch:'numbers'},
      {sel:'[data-scene="n2"]',      s:0.73, e:0.80, ch:'numbers'},
      {sel:'[data-scene="pricing"]', s:0.78, e:0.86, ch:'pricing'},
      {sel:'[data-scene="faq"]',     s:0.85, e:0.93, ch:'faq'},
      {sel:'[data-scene="contact"]', s:0.92, e:1.02, ch:'contact'}
    ];
    scenes = defs.map(function(d){ return {el: qs(d.sel), s:d.s, e:d.e, ch:d.ch}; }).filter(function(x){ return !!x.el; });
    for(var i = 0; i < scenes.length; i++){ scenes[i].el.style.willChange = 'auto'; }
    navEls = qsa('[data-ch]');
    pb = qs('#pbar');
    scHint = qs('#scrollHint');
    // 转场切点：相邻两场景区间的重叠中点。转场只发生在这条线两侧 ±TW 内。
    cuts = [];
    for(var k = 0; k < scenes.length - 1; k++){
      scenes[k].bx = (scenes[k].e + scenes[k + 1].s) / 2;
      cuts.push(scenes[k].bx);
    }
    // 每个场景内部再拆成「内容层」：标题/正文/图片各自错开，翻页时按层级依次离开、依次落位
    for(var m = 0; m < scenes.length; m++){
      var el0 = scenes[m].el, wrap = null, ch0 = el0.children;
      for(var c0 = 0; c0 < ch0.length; c0++){
        if(ch0[c0].getAttribute('aria-hidden') !== 'true'){ wrap = ch0[c0]; break; }
      }
      scenes[m].layers = wrap ? Array.prototype.slice.call(wrap.children) : [];
    }
  }

  var maxY = 1, vh = 800;
  function measureScroll(){
    vh = window.innerHeight || 800;
    maxY = Math.max(1, document.documentElement.scrollHeight - vh);
  }
  function updateScroll(){
    targetP = Math.max(0, Math.min(1, (window.scrollY || 0) / maxY));
  }
  window.addEventListener('scroll', updateScroll, {passive:true});
  window.addEventListener('resize', function(){
    clearTimeout(measureScroll._t);
    measureScroll._t = setTimeout(function(){ measureScroll(); updateScroll(); }, 120);
  }, {passive:true});
  window.addEventListener('mousemove', function(e){
    tmx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
    tmy = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
  }, {passive:true});

  // ── WebGL2 Volumetric Cinema Shader (#gl) ──
  // 章节色：越往下滚，背景的温度跟着章节走（只改色相/明度重心，不加亮度）
  var TONES = [
    [0.00, 0.030, 0.052, 0.104],
    [0.14, 0.026, 0.042, 0.078],
    [0.34, 0.098, 0.068, 0.046],
    [0.68, 0.132, 0.048, 0.040],
    [0.80, 0.048, 0.068, 0.098],
    [0.90, 0.044, 0.047, 0.064],
    [1.00, 0.082, 0.028, 0.030]
  ];
  function toneAt(p){
    var i = 0;
    while(i < TONES.length - 2 && p > TONES[i + 1][0]) i++;
    var a = TONES[i], b = TONES[i + 1];
    var k = Math.max(0, Math.min(1, (p - a[0]) / Math.max(1e-4, b[0] - a[0])));
    k = k * k * (3 - 2 * k);
    return [a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, a[3] + (b[3] - a[3]) * k];
  }

  var gl, prog, uTime, uRes, uProg, uMouse, uTone, uVel;
  function initGL(){
    var canvas = qs('#gl');
    if(!canvas) return false;
    gl = canvas.getContext('webgl2', {alpha:false, antialias:false, powerPreference:'high-performance'}) ||
         canvas.getContext('webgl', {alpha:false, antialias:false});
    if(!gl) return false;

    var vs = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}';
    var fs = [
      'precision highp float;',
      'uniform float uT; uniform vec2 uR; uniform float uP; uniform vec2 uM;',
      'uniform vec3 uTone; uniform float uVel;',
      'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}',
      'float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);',
      '  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}',
      'float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p*=2.04;a*=0.5;}return v;}',
      'void main(){',
      '  vec2 uv = (gl_FragCoord.xy - 0.5*uR) / min(uR.x, uR.y);',
      '  vec2 cam = uv - uM * 0.06;',
      '  float z = uP * 5.0;',
      '  float t = uT * 0.12;',
      '  float n1 = fbm(cam * 1.9 + vec2(t, -z * 0.55));',
      '  float n2 = fbm(cam * 3.1 - vec2(t * 0.7, z * 0.85) + n1 * 0.8);',
      '  // 章节底色：深墨 + 章节色，噪波只调制明度',
      '  vec3 ink = vec3(0.009, 0.016, 0.030);',
      '  vec3 col = mix(ink, uTone, 0.48 + 0.40 * n1);',
      '  col += uTone * pow(max(0.0, n2 - 0.30), 2.0) * 1.05;',
      '  // 两团缓慢漂移的柔光，替代原来等距的同心圆环',
      '  vec2 f1 = cam - vec2(0.34 * cos(uP * 2.6 + 0.6), 0.20 * sin(uP * 1.9));',
      '  vec2 f2 = cam - vec2(-0.32 * cos(uP * 1.9 + 2.2), 0.26 * sin(uP * 3.1 + 1.0));',
      '  col += uTone * smoothstep(0.95, 0.0, length(f1)) * (0.60 + 0.55 * n2);',
      '  col += uTone * smoothstep(0.66, 0.0, length(f2)) * 0.44;',
      '  // 滚动越快，画面里的尘光越亮（与转场同一拍）',
      '  float d = clamp(pow(max(0.0, n1 * n2 * 2.4 - 0.45), 2.2), 0.0, 1.0);',
      '  col += vec3(0.82, 0.87, 1.0) * d * clamp(uVel, 0.0, 1.0) * 0.85;',
      '  // 顶部一点环境光，画面才不是纯渐变',
      '  col *= 1.0 + 0.10 * smoothstep(-0.2, 0.95, uv.y);',
      '  // 细颗粒 + 暗角',
      '  col += (hash(gl_FragCoord.xy + fract(uT)*100.0) - 0.5) * 0.024;',
      '  col *= smoothstep(1.62, 0.26, length(uv));',
      '  gl_FragColor = vec4(col, 1.0);',
      '}'
    ].join('\n');

    function compile(type, src){
      var sh = gl.createShader(type);
      gl.shaderSource(sh, src); gl.compileShader(sh);
      return sh;
    }
    prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    uTime = gl.getUniformLocation(prog, 'uT');
    uRes  = gl.getUniformLocation(prog, 'uR');
    uProg = gl.getUniformLocation(prog, 'uP');
    uMouse= gl.getUniformLocation(prog, 'uM');
    uTone = gl.getUniformLocation(prog, 'uTone');
    uVel  = gl.getUniformLocation(prog, 'uVel');

    function resizeGL(){
      var dpr = Math.min(window.devicePixelRatio || 1, 1.25) * 0.7;
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    resizeGL();
    window.addEventListener('resize', resizeGL, {passive:true});
    return true;
  }

  var t0 = performance.now();
  var lastP = 0, vel = 0, lastNow = 0, glAcc = 1, lastCh = '', pbVal = -1, hintVal = -1;
  var navEls = [], pb = null, scHint = null, cuts = [], seam = null, seamOp = -1, seamSc = -1;

  function renderLoop(now){
    if(!lastNow){ lastNow = now; }
    var dt = Math.min(0.05, (now - lastNow) / 1000) || 0.0167;
    lastNow = now;

    // 平滑改成「按时间」而不是「按帧」，120Hz/60Hz/掉帧时手感一致
    // 跟手程度自适应：小幅滚动保持柔和，大幅滚动/快速拨动时立刻追上，避免"拖着走"的橡皮感
    var dP0 = Math.abs(targetP - curP);
    var kBase = 0.085 + Math.min(0.30, dP0 * 9);
    var kP = 1 - Math.pow(1 - kBase, dt * 60);
    var kM = 1 - Math.pow(1 - 0.06,  dt * 60);
    var kV = 1 - Math.pow(1 - 0.16,  dt * 60);

    curP += (targetP - curP) * kP;
    if(Math.abs(targetP - curP) < 0.00006){ curP = targetP; }
    var dP = Math.abs(curP - lastP) / dt;          // 每秒推进的进度，不受帧率影响
    vel += (Math.min(0.75, dP * 1.5) - vel) * kV;
    lastP = curP;
    mx += (tmx - mx) * kM;
    my += (tmy - my) * kM;

    // 进度条：值没变就不写
    var pv = Math.round(curP * 10000) / 10000;
    if(pv !== pbVal){
      pbVal = pv;
      if(pb) pb.style.transform = 'scaleX(' + pv.toFixed(4) + ')';
    }

    // WebGL 氛围：作图上限约 30fps（这是慢速环境光，肉眼无差），把余量留给滚动
    glAcc += dt;
    if(gl && !document.hidden && glAcc >= 0.032){
      glAcc = 0;
      var tn = toneAt(curP);
      gl.uniform1f(uTime, (now - t0) * 0.001);
      gl.uniform2f(uRes, gl.canvas.width, gl.canvas.height);
      gl.uniform1f(uProg, curP);
      gl.uniform2f(uMouse, mx, my);
      gl.uniform3f(uTone, tn[0], tn[1], tn[2]);
      gl.uniform1f(uVel, vel);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    // ── Choreograph scenes: editorial page advance ──
    // 三段合起来才是「设计」：整块前进（roll）+ 内部按层级错开（stagger）+ 切点上一条发丝缝线（seam）
    var activeCh = 'top';
    var H = vh;
    for(var i = 0; i < scenes.length; i++){
      var sc = scenes[i];
      var isFirst = (i === 0), isLast = (i === scenes.length - 1);
      var bIn  = isFirst ? -9 : scenes[i - 1].bx;
      var bOut = isLast ? 9 : sc.bx;
      var op, scv, ty, zi = 5, u = -1, dir = 0;

      if(!isFirst && curP < bIn + TW){
        u   = Math.max(0, Math.min(1, (curP - (bIn - TW)) / (TW * 2)));
        var ei = u * u * (3 - 2 * u);
        op  = Math.min(1, u / 0.38);
        scv = 1.05 - 0.05 * ei;
        ty  = (1 - ei) * H * 0.58;
        zi  = 6; dir = 1;
      }else if(!isLast && curP > bOut - TW){
        u   = Math.max(0, Math.min(1, (curP - (bOut - TW)) / (TW * 2)));
        var eo = u * u * (3 - 2 * u);
        op  = 1 - Math.max(0, (u - 0.30) / 0.55);
        scv = 1 + 0.14 * eo;
        ty  = -eo * H * 0.58;
        zi  = 8; dir = -1;
      }else{
        op = 1; scv = 1; ty = 0;
      }
      if(op < 0) op = 0;

      if(op > 0.45) activeCh = sc.ch;

      var px = -mx * 10, py = -my * 8;
      var tx = Math.round(px * 10) / 10, tt = Math.round((ty + py) * 10) / 10, ts = Math.round(scv * 1000) / 1000;
      var to = Math.round(op * 1000) / 1000;

      if(sc._s !== ts || sc._tx !== tx || sc._ty !== tt){
        sc._s = ts; sc._tx = tx; sc._ty = tt;
        sc.el.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,' + tt.toFixed(1) + 'px,0) scale(' + ts.toFixed(3) + ')';
      }
      if(sc._o !== to){
        sc._o = to;
        sc.el.style.opacity = to.toFixed(3);
        var vis = to > 0.01 ? 'visible' : 'hidden';
        if(sc._v !== vis){
          sc._v = vis;
          sc.el.style.visibility = vis;
          sc.el.style.willChange = vis === 'visible' ? 'transform,opacity' : 'auto';
        }
        var pe = to > 0.4 ? 'auto' : 'none';
        if(sc._pe !== pe){ sc._pe = pe; sc.el.style.pointerEvents = pe; }
      }
      if(sc._z !== zi){ sc._z = zi; sc.el.style.zIndex = String(zi); }

      // ── 内容层错开：错位量只在转场中段达到峰值、两端归零 ──
      // 标题先走、正文跟、图片最后落，形成「扇形分离」而不是整块平移；幅度按层号封顶，不会两屏互撞。
      var L = sc.layers;
      if(L && L.length > 1){
        var amp = u >= 0 ? 4 * u * (1 - u) : 0;
        for(var k = 0; k < L.length; k++){
          var lay = L[k];
          if(!lay._st) lay._st = { ty: null };
          var lag = dir * k * 18 * amp;           // 远离接缝方向错开：退场层向上多走、入场层向下多留
          var lagR = Math.round(lag * 10) / 10;
          if(lay._st.ty !== lagR){
            lay._st.ty = lagR;
            lay.style.transform = lagR === 0 ? '' : 'translate3d(0,' + lagR.toFixed(1) + 'px,0)';
          }
        }
      }
    }

    // ── 发丝缝线：只在切点附近出现，从中间向两侧拉开再收掉，给「翻过去」一个明确的瞬间 ──
    var act = 0;
    for(var cI = 0; cI < cuts.length; cI++){
      var dd = Math.abs(curP - cuts[cI]) / TW;
      if(dd < 1 && 1 - dd > act) act = 1 - dd;
    }
    act = act * act;
    var sOp = Math.round(act * 0.72 * 1000) / 1000, sSc = Math.round((0.18 + 0.82 * act) * 1000) / 1000;
    if(seam && (sOp !== seamOp || sSc !== seamSc)){
      seamOp = sOp; seamSc = sSc;
      seam.style.opacity = sOp.toFixed(3);
      seam.style.transform = 'scaleX(' + sSc.toFixed(3) + ')';
    }

    // 导航高亮：只在高亮项真的变了时才动 DOM
    if(activeCh !== lastCh){
      lastCh = activeCh;
      for(var n = 0; n < navEls.length; n++){
        navEls[n].classList.toggle('on', navEls[n].getAttribute('data-ch') === activeCh);
      }
    }

    var hv = curP > 0.03 ? 0 : 1;
    if(hv !== hintVal){ hintVal = hv; if(scHint) scHint.style.opacity = String(hv); }

    requestAnimationFrame(renderLoop);
  }


  // Smooth curtain transition for cross-page navigation (/ <-> /showcase/)
  document.addEventListener('click', function(e){
    var a = e.target.closest('a.js-nav');
    if(!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    var v = qs('#veil');
    if(v){ v.classList.add('on'); setTimeout(function(){ location.href = a.href; }, 220); }
    else { location.href = a.href; }
  });

  function jumpInitialHash(){
    var map = {'#works':0.33, '#numbers':0.70, '#pricing':0.82, '#faq':0.89, '#contact':0.97};
    var p = map[location.hash];
    if(p !== undefined){
      var maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo(0, Math.round(p * maxY));
      targetP = p; curP = p;
    }
  }

  // 诊断用：地址后面加 ?perf 会在左下角显示实时帧率，不带参数完全不出现
  if(/[?&]perf(=|&|$)/.test(location.search)){
    var pf = document.createElement('div');
    pf.style.cssText = 'position:fixed;z-index:9999;left:12px;bottom:12px;padding:5px 10px;font:600 13px/1.4 ui-monospace,monospace;color:#7CFFB2;background:rgba(0,0,0,.72);border:1px solid rgba(255,255,255,.22);border-radius:4px;pointer-events:none';
    document.body.appendChild(pf);
    var fCnt = 0, fT0 = performance.now(), worst = 0, lastT = 0;
    (function tickFps(t){
      if(lastT){ var d = t - lastT; if(d > worst) worst = d; }
      lastT = t; fCnt++;
      if(t - fT0 > 500){
        pf.textContent = Math.round(fCnt * 1000 / (t - fT0)) + ' fps · worst ' + Math.round(worst) + 'ms';
        fCnt = 0; worst = 0; fT0 = t;
      }
      requestAnimationFrame(tickFps);
    })(performance.now());
  }

  applyLang();
  if(plainMode){
    document.documentElement.classList.add('plain');
  }else{
    initGL();
    bindScenes();
    seam = document.createElement('i');
    seam.setAttribute('aria-hidden', 'true');
    seam.style.cssText = 'position:fixed;left:0;right:0;top:50%;height:1px;z-index:7;pointer-events:none;' +
      'transform:scaleX(0.18);transform-origin:50% 50%;opacity:0;' +
      'background:linear-gradient(90deg,rgba(243,245,247,0) 0%,rgba(243,245,247,.55) 34%,rgba(201,56,43,.85) 50%,rgba(243,245,247,.55) 66%,rgba(243,245,247,0) 100%);';
    document.body.appendChild(seam);
    measureScroll();
    jumpInitialHash();
    updateScroll();
    // Snap initial scene immediately
    curP = targetP;
    requestAnimationFrame(renderLoop);
  }
})();
