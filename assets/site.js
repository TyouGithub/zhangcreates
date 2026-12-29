/* ============================================================
   AIVISTA — site logic (JA / EN, JPY / USD)
   All content is inline (no fetch), so first paint is stable.
   ============================================================ */
(function () {
  'use strict';

  var EMAIL = 'jasper@zhangcreates.com';
  var LEAD_ENDPOINT = 'https://aivista-wb-api.aivista.workers.dev/api/lead';
  var GA_ID = 'G-36PLZMM0JV';

  /* ---------- Works (self-initiated samples) ---------- */
  var WORKS = [
    { id: '1256539933', dur: 44, scene: '16:9 · 44s', type: 'AI',
      poster: '/assets/samples/1256539933.jpg',
      cat: { ja: '生活雑貨・チタンタンブラー', en: 'Lifestyle · Titanium Tumbler' },
      title: { ja: '虹色チタンカップのある朝', en: 'A Rainbow Titanium Morning' },
      catch: {
        ja: '虹色に輝く純チタンマグの質感をマクロで捉え、朝のアイスドリンク、ギフト、友人とのガーデンティーまで。暮らしに寄り添う名脇役として商品の魅力を描きます。',
        en: 'Macro texture shots of an iridescent pure-titanium mug move from an iced morning drink to gifting and a garden tea with friends — a small, daily luxury that sells the material.'
      } },
    { id: '1256673085', dur: 99, scene: '16:9 · 99s', type: 'AI',
      poster: '/assets/samples/1256673085.jpg',
      cat: { ja: '家電・暖房機', en: 'Home Appliance · Heater' },
      title: { ja: '猫と過ごす、あたたかな冬リビング', en: 'A Warm Winter Room, with the Cat' },
      catch: {
        ja: 'ラグドール猫と暮らす冬のリビングで、速暖・安全・静音といった暖房機の特長を、読書やスキンケア、就寝前の日常シーンに溶け込ませて伝えます。',
        en: 'A ragdoll cat and a quiet living room turn fast warmth, safety and near-silent operation into real moments — reading, skincare, bedtime — so the benefits feel lived-in, not listed.'
      } },
    { id: '1256674098', dur: 59, scene: '16:9 · 59s', type: 'AI',
      poster: '/assets/samples/1256674098.jpg',
      cat: { ja: '食品・カップ麺', en: 'Food · Cup Noodles' },
      title: { ja: '帰省の食卓の、すっぱうまい一杯', en: 'The Taste of Coming Home' },
      catch: {
        ja: 'オフィスから新幹線での帰省、母と娘のキッチン、一家の食卓へ。カップ麺を「帰りたくなる味」として描き、湯気と麺の接写で食欲と情緒を両立しました。',
        en: 'From a desk lunch to the bullet train home and the family table, a cup of noodles becomes the flavor of reunion. Steaming close-ups carry both appetite and emotion in under a minute.'
      } },
    { id: '1256667856', dur: 47, scene: '16:9 · 47s', type: 'AI',
      poster: '/assets/samples/1256667856.jpg',
      cat: { ja: 'コスメ・フレグランス', en: 'Beauty · Fragrance' },
      title: { ja: '上海の街を花で染める香りの旅', en: 'A Scent That Turns Shanghai in Bloom' },
      catch: {
        ja: '外灘・外白渡橋・陸家嘴の摩天楼を生成AIの花々で彩り、白い服の女性が街を歩く映画のようなブランドフィルム。香りの世界観を映像化します。',
        en: 'The Bund, Waibaidu Bridge and the Lujiazui skyline burst into generative flowers as a woman in white walks through the city — a cinematic brand film that makes a fragrance’s world visible.'
      } },
    { id: '1256684956', dur: 74, scene: '16:9 · 74s', type: 'AI',
      poster: '/assets/samples/1256684956.jpg',
      cat: { ja: 'ペット用品・自動給水器', en: 'Pet Gear · Water Fountain' },
      title: { ja: '愛犬が水を飲む、その瞬間に', en: 'The Moment Your Dog Drinks' },
      catch: {
        ja: 'ゴールデンレトリバーの飲水クローズアップと、月のような注ぎ口から流れる水のマクロで、ペット用自動給水器の清潔さとデザインを伝えます。',
        en: 'An intimate close-up of a golden retriever drinking, cut with macro shots of water moving through a crescent spout — cleanliness, motion and design that pet owners can feel.'
      } },
    { id: '1256686252', dur: 94, scene: '16:9 · 94s', type: 'AI',
      poster: '/assets/samples/1256686252.jpg',
      cat: { ja: '家電・洗濯機', en: 'Home Appliance · Washer-Dryer' },
      title: { ja: '一滴の油ジミから始まる洗濯ドラマ', en: 'A Mini Drama from One Sauce Stain' },
      catch: {
        ja: '宅配麺を食べてセーターに付いた赤いシミをきっかけに、水流・洗浄・護色・静音・香り仕上げまでを物語仕立てで展開。家電の機能を感情移入できる演出で見せます。',
        en: 'A chili-oil stain on a cozy sweater sparks a short story — wash action, color care, stain lift, quiet spin and a fresh scent — turning a washer’s spec list into a plot viewers follow.'
      } }
  ];

  /* ---------- Price book ---------- */
  var PRICE = {
    JPY: { sym: '¥', curLabel: 'JPY',
      amount: { LIGHT: '29,800', FIRST: '49,800', MLIGHT: '158,000', MPRO: '228,000', MONTHLY: '228,000' },
      unitPlan: { ja: '円（不課税）', en: 'JPY (no JP tax)' },
      unitMonth: { ja: '円 / 月（不課税）', en: 'JPY / month (no JP tax)' } },
    USD: { sym: '$', curLabel: 'USD',
      amount: { LIGHT: '229', FIRST: '379', MLIGHT: '1,210', MPRO: '1,740', MONTHLY: '1,740' },
      unitPlan: { ja: '米ドル（不課税）', en: 'USD (no JP tax)' },
      unitMonth: { ja: '米ドル / 月（不課税）', en: 'USD / month (no JP tax)' } }
  };

  var NOTES = {
    ja: {
      JPY: [
        '※ 海外役務提供のため日本の消費税は不課税（消費税の加算なし）となり、適格請求書（インボイス）は発行できません。',
        '※ 30秒初回試作49,800円は、初回発注の1本のみに適用されます。15秒試作は29,800円です。',
        '※ 試作納品から30日以内に月額プランへ移行すると、初月 ¥10,000 OFF。四半期（3ヶ月）契約は10% OFF（Light ¥142,000／月、Pro ¥205,000／月）。初月は単月契約も可能です。',
        '※ 月額プランは月初に絵コンテをまとめて承認。当月枠の翌月繰越はありません。修正は試作1回、月額は各動画につき軽い修正1回。追加修正は本体価格の15% / 回（最低5,000円）です。',
        '※ お支払いは Wise による前払いです（Stripe は利用しません）。月額プランも毎月前払いです。',
        '※ 生成AIは、背景・演出に加えて人物のカットにも必要に応じて使用します（実在の人物ではなく、生成した人物です）。商品の形状・色・ロゴ・包装は変更しません。'
      ],
      USD: [
        '※ このページのUSD表示は参考価格です。実際のご請求はJPY建てとなり、Wiseが適用する為替レートで換算されます。',
        '※ 30秒初回試作$379は初回発注の1本のみ。15秒試作は$229です。',
        '※ 試作納品から30日以内に月額プランへ移行すると、初月 ¥10,000 OFF。四半期契約は10% OFFです。初月は単月契約も可能です。',
        '※ 月額プランは月初に絵コンテをまとめて承認。当月枠は繰り越しません。修正は試作1回、月額は各動画につき軽い修正1回です。',
        '※ お支払いは Wise による前払いです（Stripe は利用しません）。送金・決済手数料はお客様負担です。',
        '※ 生成AIは、背景・演出に加えて人物のカットにも必要に応じて使用します（実在の人物ではなく、生成した人物です）。商品の形状・色・ロゴ・包装は変更しません。'
      ]
    },
    en: {
      JPY: [
        'Prices are in JPY with no Japanese consumption tax added. This is an overseas service, so a qualified Japanese invoice number cannot be issued.',
        'The ¥49,800 30-second first trial applies to one video on your first order only. The 15-second trial is ¥29,800.',
        'Upgrade to a monthly plan within 30 days of trial delivery and take ¥10,000 off the first month. A 3-month quarterly commitment is 10% off (Light ¥142,000/mo, Pro ¥205,000/mo). The first month can be a single month.',
        'Monthly storyboards are approved together at month start. Unused monthly quota does not roll over. Trials include 1 revision; monthly plans include 1 light revision per video. Extra rounds cost 15% of the base price each (minimum ¥5,000).',
        'Payment is upfront via Wise (no Stripe). Monthly plans are also paid upfront each month.',
        'Generative AI is used for backgrounds, staging and, where needed, people shots. The people shown are AI-generated, not real individuals. Product shape, color, logo and packaging are never altered.'
      ],
      USD: [
        'USD figures are guide prices for international clients. Invoicing is issued in JPY and converted by Wise at its live rate if you pay in USD.',
        'The $379 30-second first trial applies to one video on your first order only. The 15-second trial is $229.',
        'Upgrade within 30 days of trial delivery for ¥10,000 off the first monthly invoice. Quarterly commitment is 10% off. The first month can be a single month.',
        'Monthly storyboards are approved together at month start. Unused quota does not roll over. Trials include 1 revision; monthly plans include 1 light revision per video.',
        'Payment is upfront via Wise (no Stripe). Processing and transfer fees are borne by the client.',
        'Generative AI is used for backgrounds, staging and, where needed, people shots. The people shown are AI-generated, not real individuals. Product shape, color, logo and packaging are never altered.'
      ]
    }
  };

  /* ---------- UI copy (JA is native; EN is rewritten for US/global clients) ---------- */
  var I18N = {
    ja: {
      metaTitle: 'AIVISTA — 商品写真を、指が止まるSNS広告動画に。',
      metaDesc: '商品写真と実写素材から、Instagram・TikTok・YouTube Shorts向けのショート動画を制作。生成AI×実写、15秒〜。企画・編集・日本語字幕（SRT）・サムネイルまで一貫対応。15秒試作29,800円、30秒初回試作49,800円、月額Pro 228,000円／月。',
      ogTitle: 'AIVISTA — 商品写真を、指が止まるショート動画に。',
      ogDesc: '生成AIと実写素材でつくる、日本のSNS広告向けショート動画。自主制作サンプルと料金はこちら。',
      promoBadge: '初回限定', promoText: '30秒初回試作 49,800円（不課税）', promoCta: '料金を見る →',
      navWorks: '制作サンプル', navServices: '制作内容', navWhy: '強み', navFlow: '制作の流れ', navPricing: '料金', navFaq: 'FAQ', navContact: 'お問い合わせ', navHome: 'ホーム', ctaTop: '無料相談',
      heroBadge: '日本のSNS広告向け AIショート動画制作',
      heroTitle: '商品写真を、<span class="hl">指が止まる広告</span>に。',
      heroDesc: '生成AIと実写素材を組み合わせ、Instagram・TikTok・YouTube ShortsなどのSNS広告向けショート動画を、企画から編集・日本語字幕・サムネイルまで一貫して制作します。15秒を基本に、掲載媒体と目的に合わせて尺を調整します。',
      heroCta1: '無料で見積もる', heroCta2: '制作サンプルを見る',
      heroChips: ['商品写真だけで開始', '初稿7営業日', '修正回数を事前明記', '日本語字幕・縦横対応'],
      heroStats: [ { dyn: 'works', l: '本の自主制作サンプル' }, { n: '7', l: '営業日で初稿を納品' }, { n: '15s〜', l: '案件に合わせ尺を調整' }, { n: '9:16 / 16:9', l: '縦型・横型に対応' } ],
      hvBadgeB: '6本', hvBadgeS: '自主制作サンプル',
      marquee: ['Instagram Reels', 'TikTok', 'YouTube Shorts', 'LINE広告', '楽天市場', 'Amazon 商品ページ', '商品LP', 'ブランドムービー'],
      worksKicker: 'WORKS', worksTitle: '制作サンプル',
      worksSub: 'すべてAIVISTAが自主制作した映像です。生活雑貨・家電・食品・コスメ・ペット用品など、幅広い商品ジャンルの演出をご覧いただけます。クライアント案件は、許諾をいただいた範囲でのみ公開しています。',
      workCount: '{n}本のサンプル', sampleTag: '自主制作',
      worksNote: '※ 掲載している映像はすべて自主制作の制作サンプルであり、特定の実在商品・クライアントの広告実績ではありません。人物カットは生成AIによるもので、実在の人物ではありません。',
      worksMore: 'サンプルを大きく見る', backHome: 'ホームに戻る',
      svcKicker: 'SERVICE', svcTitle: '制作内容',
      svcSub: '商品写真やお手持ちの実写素材をもとに、企画・構成から映像生成、編集、字幕、サムネイルまでワンストップで対応します。',
      svcItems: [
        { icon: 'film', t: 'SNS広告向けショート動画の企画・制作', d: '生成AIを活用したSNS広告向けショート動画の企画・制作（15秒を基本、案件に応じて尺調整）。目的に合わせた構成・絵コンテから、BGM・テロップまで仕上げます。', chips: ['15秒〜', '構成・絵コンテ', 'BGM / SE'] },
        { icon: 'ratio', t: '縦型9:16・横型16:9対応と納品', d: 'Instagram Reels・TikTok・YouTube Shorts・LINE広告・EC商品ページなど、掲載先に合わせた画幅と書き出しでお届けします。', chips: ['9:16 縦型', '16:9 横型', '1:1 スクエア'] },
        { icon: 'captions', t: '日本語字幕（SRT）とサムネイル制作', d: '日本のSNS文脈に合う自然な字幕・テロップと、クリックを意識したサムネイルをセットでご用意。SRTファイルも納品します。', chips: ['SRT納品', '日本語テロップ', 'サムネイル'] }
      ],
      svcExtraLabel: 'このほか対応可能',
      svcExtras: ['商品紹介・プロモーション動画', 'ブランド・企業紹介映像', 'EC商品ページ用動画', '生活雑貨・家電・食品・コスメ・ペット用品'],
      whyKicker: 'STRENGTH', whyTitle: 'AIVISTAが選ばれる理由',
      whyItems: [
        { icon: 'photo', t: '商品写真だけで始められる', d: '撮影やサンプル送付は不要。高解像度の商品写真・ロゴ・既存の動画素材を送るだけで制作を始められます。' },
        { icon: 'spark', t: 'AI × 実写のハイブリッド制作', d: '生成AIで背景・演出・人物カットを補い、商品の質感は実写素材で忠実に表現。コストと納期を抑えながら完成度を高めます。' },
        { icon: 'shield', t: '商品の見た目を変えない', d: '商品の形状・色・ロゴ・包装は変更しません。ブランドの世界観を保ったまま、背景と演出だけを彩ります。' },
        { icon: 'language', t: '日本語の企画・字幕', d: '日本のSNS文化と購買心理に合う構成・コピー・字幕を制作。やり取りは日本語・英語・中国語に対応します。' },
        { icon: 'receipt', t: '明確な料金と修正回数', d: '価格・修正回数・納期を着手前に明示。追加費用が膨らみにくく、安心して発注いただけます。' },
        { icon: 'clock', t: '小ロット・短納期に対応', d: '初稿は7営業日が目安。1本からの試作も、月8本／月12本の継続プランにも対応します。' }
      ],
      flowKicker: 'PROCESS', flowTitle: 'ご利用の流れ', flowSub: 'お問い合わせから納品まで、すべてオンラインで完結します。',
      flowSteps: [
        { t: 'お問い合わせ', d: 'メールで商品・希望の尺・素材の有無をお知らせください。' },
        { t: 'ヒアリング・お見積り', d: '目的・ターゲット・掲載媒体を確認し、14日間有効の見積りを提示します。' },
        { t: '構成・絵コンテ確認', d: '動画の流れ・字幕・演出を事前にすり合わせ、方向性を固定します。' },
        { t: '制作・初稿', d: '絵コンテ確定後、7営業日を目安に初稿を納品します。' },
        { t: 'フィードバック・修正', d: 'プラン所定の回数内で修正。集中フィードバック1回を1カウントとします。' },
        { t: '納品', d: '本編・日本語SRT字幕・サムネイルを各媒体サイズで納品。継続発注も歓迎です。' }
      ],
      priceKicker: 'PRICE', priceTitle: '制作料金の目安（消費税不課税）',
      priceSub: '試作2種と月額2種の公開料金です。月額 Pro（12本 ¥228,000／月）を推奨しています。',
      curLabel: '表示通貨',
      plans: [
        { id: 'LIGHT', name: 'LIGHT 15秒試作', len: '15秒 × 1本', desc: '低摩擦で始められる入口トライアル。', feats: ['15秒動画 1本', '日本語SRT・サムネイル込み', '修正1回', 'Wise前払い・不課税'], cta: '15秒試作を相談' },
        { id: 'FIRST', name: 'FIRST 30秒初回試作', len: '30秒 × 1本', badge: '初回1本限り', badgeCls: 'badge-first', desc: '初回発注限定。30秒の本格構成を試せます。', feats: ['30秒動画 1本', '日本語SRT・サムネイル込み', '修正1回', '初回発注のみ'], cta: '初回試作を相談' },
        { id: 'MLIGHT', name: '月額 Light', len: '月8本', desc: 'マスター3本＋バリエーション5本。1本あたり ¥19,750。', feats: ['マスター3本＋バリエーション5本', '各本 日本語SRT・サムネイル', '各本 軽い修正1回', '月初に絵コンテ一括承認'], cta: '月額 Light を相談' },
        { id: 'MPRO', name: '月額 Pro', len: '月12本', badge: 'おすすめ', badgeCls: 'badge-hot', hot: true, desc: '推奨プラン。マスター4本＋バリエーション8本、週3本納品。1本あたり ¥19,000。', feats: ['マスター4本＋バリエーション8本', '週3本納品', '各本 日本語SRT・サムネイル', '各本 軽い修正1回'], cta: '月額 Pro を相談' }
      ],
      monthly: { name: '月額 Pro（推奨）', desc: '月12本・¥228,000。試作から30日以内の移行で初月 ¥10,000 OFF。四半期契約は10% OFF（¥205,000／月）。', feats: ['週3本納品', 'Wise 月額前払い', '当月枠は繰越なし', '不課税'], cta: '月額 Pro を相談' },
      faqKicker: 'FAQ', faqTitle: 'よくあるご質問', faqSub: 'ご不明点はメールでお気軽に。ここにない内容も24時間以内を目安にお返事します。',
      faqItems: [
        { q: '必要な素材は何ですか？', a: '高解像度の商品写真（白背景・利用シーンがあると尚可）、ロゴ、ブランドカラー、参考にしたい動画をご用意ください。実写の動画素材があれば表現の幅が広がります。撮影や商品の発送は不要です。' },
        { q: 'すべてAIで作るのですか？人物は実在しますか？', a: '背景・演出・人物カットに生成AIを活用し、商品の質感は実写素材を優先するハイブリッド制作です。画面に登場する人物はすべて生成AIによるもので、実在の人物ではありません。' },
        { q: '商品の色や形、ロゴが変わったりしませんか？', a: '変更しません。商品の形状・色・ロゴ・包装は忠実に保持し、変化を加えるのは背景・光・演出の範囲に限定します。' },
        { q: '納期はどのくらいですか？', a: '絵コンテ確定後、初稿は7営業日、修正を含めた最終納品は10営業日程度が目安です。月額プランは月初に絵コンテをまとめて承認し、Proは週3本ペースで納品します。' },
        { q: '修正回数と追加料金を教えてください。', a: '試作は修正1回、月額プランは各動画につき軽い修正1回です。フィードバックはまとめて1回としてカウントします。所定回数を超える修正は本体価格の15% / 回（最低5,000円）、脚本や方向性の変更は別途お見積りとなります。' },
        { q: '月額プランのルールと割引を教えてください。', a: '月額 Light は月8本（マスター3本＋バリエーション5本）¥158,000、月額 Pro は月12本（マスター4本＋バリエーション8本）¥228,000です。試作納品から30日以内に月額へ移行すると初月 ¥10,000 OFF。四半期（3ヶ月）契約は10% OFF（Light ¥142,000／月、Pro ¥205,000／月）で、初月は単月契約も可能です。当月枠の翌月繰越はありません。' },
        { q: '支払い方法と請求書について教えてください。', a: 'お支払いは Wise による前払いです（Stripe は利用しません）。月額プランも毎月前払いです。海外役務提供のため日本の消費税は不課税で、適格請求書（インボイス）は発行できません。' },
        { q: '日本のSNS運用に詳しくなくても大丈夫ですか？', a: '掲載媒体・ターゲット・商品の強みをヒアリングし、日本のSNS文脈に合う構成・コピー・字幕をご提案します。やり取りは日本語・英語・中国語に対応します。' },
        { q: '商用利用や著作権はどうなりますか？', a: '納品動画は広告出稿・SNS投稿・ECページなどで商用利用いただけます。提供いただく商品素材・ロゴ・ブランドコンテンツの権利は、お客様側でご確認ください。BGMは商用利用可能な素材を使用します。AI生成コンテンツの権利は地域により異なり、第三者権利の完全な非侵害を保証するものではありません。' }
      ],
      contactTitle: 'まずは商品写真を1枚、送ってみませんか。',
      contactLead: 'ご希望の尺・掲載媒体・素材の有無をお知らせいただければ、無料でお見積りします。初回限定のお試しプランもご利用いただけます。',
      contactCta: 'メールで無料相談する', contactCopy: 'メールアドレスをコピー', copied: 'メールアドレスをコピーしました',
      contactMeta: '日本語・English・中文 対応 ｜ 中国・上海よりオンラインで完結',
      contactCardTitle: 'メールに書くとスムーズな内容',
      contactList: ['商品・サービス名（写真を添付）', '希望の尺・本数', '掲載媒体（Instagram / TikTok / YouTube Shorts など）', '素材の有無（商品写真・ロゴ・既存動画）', '希望納期・ご予算感（任意）'],
      footMenuTitle: 'メニュー', footSvcTitle: 'サービス', footContactTitle: 'お問い合わせ', footMailCta: 'メールで相談する →',
      footDesc: '商品の実写素材と生成AIで、日本のSNS広告向けショート動画を制作しています。企画・編集・日本語字幕・サムネイルまで一貫対応します。',
      footSample: '掲載されている映像は、すべて自主制作の制作サンプルです。',
      footAi: '生成AIは、背景・演出に加えて人物のカットにも必要に応じて使用します（実在の人物ではなく、生成した人物です）。商品の形状・色・ロゴ・包装は変更しません。',
      privacyNote: '当サイトではアクセス状況を匿名で集計するため Google Analytics を使用しています。個人を特定する情報は保存しません。',
      mbarPrice: '<b>月額 Pro ¥228,000</b>12本／月・不課税', mbarCta: '無料相談',
      lfTitle: '3項目だけで、そのまま相談できます',
      lfCompany: '会社名・屋号', lfEmail: 'メールアドレス', lfWant: '作りたい動画',
      lfSubmit: 'この内容で相談する', lfSending: '送信中…',
      lfOk: '受け付けました。1営業日以内に jasper@zhangcreates.com からご連絡します。',
      lfErrEmail: 'メールアドレスの形式をご確認ください。',
      lfFallback: 'この環境から直接送信できませんでした。メール作成画面を開きましたので、そのまま送信してください。',
      lfPriv: '入力内容はお見積りのご連絡にのみ使用します。営業リストへの転用や第三者提供はしません。',
      lfOpts: ['SNS広告（15秒前後）', '商品紹介・TVCM（30秒前後）', '採用・会社紹介', 'まずは相談したい'],
      mailMTitle: 'メールで無料相談', mailMSub: 'ご利用のメール方法で作成画面を開きます。件名と本文はあらかじめ入力されています。',
      mailMApp: 'メールアプリで開く', mailMGmail: 'Gmail で開く', mailMOutlook: 'Outlook.com で開く', mailMCopy: 'コピー', mailMDone: 'コピー済み', mailMSubject: '件名',
      mailMNote: 'Gmail / Outlook はブラウザでログイン中のアカウントで開きます。',
      mail: {
        subject: '【AIVISTA】動画制作のご相談',
        body: ['AIVISTA ご担当者様', '', 'SNS広告向け動画の制作について、以下の通り相談します。', '', '・商品・サービス名：', '・希望の尺・本数：', '・掲載媒体：Instagram / TikTok / YouTube Shorts / その他（　）', '・素材の有無：商品写真 / ロゴ / 既存動画 / なし', '・希望納期：', '・予算感：', '', '参考動画や商品写真があれば、添付またはリンクをお送りください。', '', 'よろしくお願いいたします。'],
        planSubject: '【AIVISTA】{plan} のご相談',
        planBody: ['ご希望プラン：{plan}', ''],
        planName: { LIGHT: '15秒試作 LIGHT（29,800円）', FIRST: '30秒初回試作 FIRST（49,800円）', MLIGHT: '月額 Light 8本（158,000円／月）', MPRO: '月額 Pro 12本（228,000円／月）', MONTHLY: '月額 Pro 12本（228,000円／月）' }
      }
    },

    en: {
      metaTitle: 'AIVISTA — Product Photos into Ads People Actually Watch',
      metaDesc: 'Short-form video ads for Instagram, TikTok and YouTube Shorts, built from your product photos and real footage with generative AI. Concept, edit, Japanese subtitles (SRT) and thumbnail included. 15s trial JPY 29,800 / $229; first-order 30s trial JPY 49,800 / $379; Monthly Pro JPY 228,000 / month.',
      ogTitle: 'AIVISTA — Product photos in. Ads people watch out.',
      ogDesc: 'Short social ads built from real product footage and generative AI. Watch the self-initiated samples and see transparent pricing.',
      promoBadge: 'First order', promoText: '30-second first trial $379 (no JP tax)', promoCta: 'See pricing →',
      navWorks: 'Samples', navServices: 'Services', navWhy: 'Why me', navFlow: 'Process', navPricing: 'Pricing', navFaq: 'FAQ', navContact: 'Contact', navHome: 'Home', ctaTop: 'Get a quote',
      heroBadge: 'SHORT-FORM VIDEO FOR SOCIAL ADS — JAPAN & BEYOND',
      heroTitle: 'Product photos in. <span class="hl">Ads people watch.</span>',
      heroDesc: 'I turn your product photos and real footage into short ads for Instagram, TikTok and YouTube Shorts — concept, edit, natural Japanese subtitles and a click-ready thumbnail, all handled by one person. Fifteen seconds by default, cut to fit the placement and the story.',
      heroCta1: 'Get a free quote', heroCta2: 'Watch the samples',
      heroChips: ['Start with photos only', 'First cut in 7 business days', 'Revisions agreed upfront', 'Japanese subs · 9:16 & 16:9'],
      heroStats: [ { dyn: 'works', l: 'self-initiated samples' }, { n: '7', l: 'business days to first cut' }, { n: '15s+', l: 'length tuned to the brief' }, { n: '9:16 / 16:9', l: 'vertical & horizontal' } ],
      hvBadgeB: '6 films', hvBadgeS: 'Self-initiated samples',
      marquee: ['Instagram Reels', 'TikTok', 'YouTube Shorts', 'LINE Ads', 'Rakuten', 'Amazon Product Pages', 'Product Landing Pages', 'Brand Films'],
      worksKicker: 'WORK', worksTitle: 'Production samples',
      worksSub: 'Every film below is a self-initiated sample, spanning lifestyle goods, appliances, food, beauty and pet products — so you can judge the look and finish before we talk. Client work is shown only where permission has been granted.',
      workCount: '{n} films', sampleTag: 'Self-initiated',
      worksNote: 'All videos shown are self-initiated production samples, not paid campaigns or results for a specific real product or client. Any people on screen are AI-generated, not real individuals.',
      worksMore: 'View samples full-size', backHome: 'Back to home',
      svcKicker: 'SERVICE', svcTitle: 'What I make',
      svcSub: 'From product photos or footage you already have, I handle concept, storyboard, AI-assisted visuals, edit, Japanese subtitles and thumbnail in one workflow.',
      svcItems: [
        { icon: 'film', t: 'Social-ad creative & production', d: 'AI-assisted short ads for social feeds — 15 seconds as the baseline, length adjusted to the brief. From the hook and storyboard through music, sound design and on-screen text.', chips: ['From 15s', 'Concept & storyboard', 'BGM / SFX'] },
        { icon: 'ratio', t: 'Vertical 9:16 & horizontal 16:9', d: 'Delivered in the ratio each placement needs — Reels, TikTok, Shorts, LINE Ads and Rakuten / Amazon product pages — with square 1:1 available too.', chips: ['9:16 Vertical', '16:9 Horizontal', '1:1 Square'] },
        { icon: 'captions', t: 'Japanese subtitles (SRT) & thumbnail', d: 'Natural Japanese captions and on-screen text written for how people actually read Japanese feeds, plus a thumbnail built to earn the click and an editable SRT file.', chips: ['SRT file', 'Japanese captions', 'Thumbnail'] }
      ],
      svcExtraLabel: 'Also available',
      svcExtras: ['Product & promo videos', 'Brand / company films', 'E-commerce page videos', 'Lifestyle, appliances, food, beauty, pet'],
      whyKicker: 'STRENGTH', whyTitle: 'Why brands work with me',
      whyItems: [
        { icon: 'photo', t: 'Start with photos only', d: 'No shipping products and no shoot to arrange. Send high-resolution images, a logo and any existing clips, and production can begin.' },
        { icon: 'spark', t: 'Hybrid AI × live-action', d: 'Generative AI builds backgrounds, staging and people shots, while the product’s real texture stays grounded in your footage — keeping cost and turnaround down without looking cheap.' },
        { icon: 'shield', t: 'Your product stays unchanged', d: 'Shape, color, logo and packaging are preserved exactly. Creative changes stay in backgrounds, lighting and staging — never on the product itself.' },
        { icon: 'language', t: 'Japan-ready storytelling', d: 'Hooks, scripts and captions tuned to Japanese social culture and buying psychology. We can communicate in Japanese, English or Chinese.' },
        { icon: 'receipt', t: 'Clear price & revisions', d: 'Price, revision count and timeline are agreed in writing before work starts, so the bill never drifts and you always know what is included.' },
        { icon: 'clock', t: 'Fast, from a single film', d: 'First cut in around seven business days. One-off trials are welcome, as are monthly plans of 8 or 12 films.' }
      ],
      flowKicker: 'PROCESS', flowTitle: 'How it works', flowSub: 'Everything runs online, from the first email to final delivery.',
      flowSteps: [
        { t: 'Inquiry', d: 'Email me the product, desired length and the materials you already have.' },
        { t: 'Brief & quote', d: 'We confirm the goal, audience and placement; you receive a written quote valid for 14 days.' },
        { t: 'Storyboard sign-off', d: 'Structure, captions and visual direction are aligned and locked before production.' },
        { t: 'Production & first cut', d: 'The first cut arrives in around seven business days after storyboard approval.' },
        { t: 'Feedback & revisions', d: 'Revisions within your plan; one consolidated round of feedback counts as one.' },
        { t: 'Delivery', d: 'Final film, Japanese SRT subtitles and thumbnail, exported at the size each platform needs.' }
      ],
      priceKicker: 'PRICE', priceTitle: 'Pricing guide (no JP tax)',
      priceSub: 'Two trial entries and two monthly plans. Monthly Pro (12 films, ¥228,000 / month) is the recommended plan.',
      curLabel: 'Currency',
      plans: [
        { id: 'LIGHT', name: 'LIGHT 15s trial', len: '15 seconds × 1 film', desc: 'A low-friction entry trial for a first social ad.', feats: ['1 × 15s film', 'Japanese SRT + thumbnail', '1 revision round', 'Wise upfront · no JP tax'], cta: 'Ask about the 15s trial' },
        { id: 'FIRST', name: 'FIRST 30s trial', len: '30 seconds × 1 film', badge: 'First order only', badgeCls: 'badge-first', desc: 'First-order only: a full 30-second structure at the trial price.', feats: ['1 × 30s film', 'Japanese SRT + thumbnail', '1 revision round', 'First order only'], cta: 'Claim the first trial' },
        { id: 'MLIGHT', name: 'Monthly Light', len: '8 films / month', desc: '3 masters + 5 variations. ¥19,750 per film.', feats: ['3 masters + 5 variations', 'Japanese SRT + thumbnail each', '1 light revision per film', 'Storyboards approved at month start'], cta: 'Ask about Monthly Light' },
        { id: 'MPRO', name: 'Monthly Pro', len: '12 films / month', badge: 'Recommended', badgeCls: 'badge-hot', hot: true, desc: 'Recommended plan. 4 masters + 8 variations, 3 films delivered weekly. ¥19,000 per film.', feats: ['4 masters + 8 variations', '3 films delivered weekly', 'Japanese SRT + thumbnail each', '1 light revision per film'], cta: 'Ask about Monthly Pro' }
      ],
      monthly: { name: 'Monthly Pro (recommended)', desc: '12 films · ¥228,000. Upgrade within 30 days of trial delivery for ¥10,000 off the first month. Quarterly commitment is 10% off (¥205,000 / month).', feats: ['3 films weekly', 'Wise monthly upfront', 'Quota does not roll over', 'No JP tax'], cta: 'Ask about Monthly Pro' },
      faqKicker: 'FAQ', faqTitle: 'Frequently asked questions', faqSub: 'Anything not covered here? Email me — I aim to reply within 24 hours.',
      faqItems: [
        { q: 'What materials do I need to provide?', a: 'High-resolution product photos (white-background plus lifestyle shots are ideal), your logo, brand colors and any reference videos. Existing live-action footage broadens the creative range. There is no need to ship the product or arrange a shoot.' },
        { q: 'Is the whole video made by AI? Are the people real?', a: 'I use generative AI for backgrounds, staging and some people shots, while prioritizing the real texture of your product — a hybrid approach. Every person on screen is AI-generated, not a real individual.' },
        { q: 'Will you change my product’s color, shape or logo?', a: 'No. Shape, color, logo and packaging are preserved exactly. Creative changes stay within backgrounds, lighting and staging.' },
        { q: 'How long does production take?', a: 'The first cut is usually ready in seven business days after storyboard approval, with final delivery around ten business days including the revision round. Monthly plans approve storyboards together at month start; Pro delivers three films each week.' },
        { q: 'How do revisions and extra charges work?', a: 'Both trial films include one revision round. Monthly plans include one light revision round per video. Please consolidate feedback into a single round, which counts as one. Extra rounds cost 15% of the base price each (minimum ¥5,000); script or direction changes are quoted separately.' },
        { q: 'What are the monthly plan rules and discounts?', a: 'Monthly Light is 8 films (3 masters + 5 variations) at ¥158,000. Monthly Pro is 12 films (4 masters + 8 variations) at ¥228,000. Upgrade within 30 days of trial delivery and take ¥10,000 off the first month. A 3-month quarterly commitment is 10% off (Light ¥142,000/mo, Pro ¥205,000/mo); the first month can be a single month. Unused monthly quota does not roll over.' },
        { q: 'How do I pay, and can I get an invoice?', a: 'Payment is upfront via Wise (no Stripe). Monthly plans are also paid upfront each month. This is an overseas service, so Japanese consumption tax is not levied and a qualified Japanese invoice cannot be issued; a regular invoice is provided.' },
        { q: 'We do not know Japanese social media well. Is that a problem?', a: 'Not at all. We first align on placement, audience and product strengths, then I propose structure, Japanese copy and subtitles tuned to local feeds. We can communicate throughout in Japanese, English or Chinese.' },
        { q: 'Can I use the videos commercially? Who owns the rights?', a: 'Delivered films can be used for paid ads, social posts and e-commerce pages. Please make sure you own the rights to the product materials, logos and brand content you provide. Music comes from commercially usable libraries. AI copyright rules vary by region, and complete non-infringement of third-party rights cannot be guaranteed.' }
      ],
      contactTitle: 'Start with one product photo.',
      contactLead: 'Tell me the length you want, where the film will run and what material you already have, and I will send a free quote. The first-order trial is available on your first film.',
      contactCta: 'Get a free quote by email', contactCopy: 'Copy email address', copied: 'Email address copied',
      contactMeta: 'Japanese · English · Chinese ｜ Fully remote from Shanghai, working across Japan time zones',
      contactCardTitle: 'What to include for a fast reply',
      contactList: ['Product or service name (attach photos)', 'Desired length and number of films', 'Placement (Instagram / TikTok / YouTube Shorts / etc.)', 'Available materials (photos, logo, footage)', 'Timeline and budget range (optional)'],
      footMenuTitle: 'MENU', footSvcTitle: 'SERVICES', footContactTitle: 'CONTACT', footMailCta: 'Email me →',
      footDesc: 'Short-form video for Japanese social ads, built from real product footage and generative AI. Concept, edit, Japanese subtitles and thumbnail in one place.',
      footSample: 'All videos on this site are self-initiated production samples.',
      footAi: 'Generative AI is used as needed for backgrounds, staging and people shots; the people shown are AI-generated, not real individuals. Product shape, color, logo and packaging are never altered.',
      privacyNote: 'This site uses Google Analytics to collect anonymous usage statistics. No personally identifiable information is stored.',
      mbarPrice: '<b>Monthly Pro $1,740</b>12 films / month · no JP tax', mbarCta: 'Get a quote',
      lfTitle: 'Three fields and you are done',
      lfCompany: 'Company', lfEmail: 'Email', lfWant: 'What you need',
      lfSubmit: 'Send request', lfSending: 'Sending…',
      lfOk: 'Got it. I will reply from jasper@zhangcreates.com within one business day.',
      lfErrEmail: 'Please check the email address.',
      lfFallback: 'Direct sending is blocked in this environment. I opened a mail draft — please just hit send.',
      lfPriv: 'Used only to send your quote. Never resold or shared.',
      lfOpts: ['Social ads (around 15s)', 'Product film / TVC (around 30s)', 'Recruiting / company profile', 'Just want to talk first'],
      mailMTitle: 'Email your request', mailMSub: 'Open a compose window in your preferred mail app. The subject and message are pre-filled.',
      mailMApp: 'Open in Mail app', mailMGmail: 'Open in Gmail', mailMOutlook: 'Open in Outlook.com', mailMCopy: 'Copy', mailMDone: 'Copied', mailMSubject: 'Subject',
      mailMNote: 'Gmail and Outlook open in your browser using the account you are signed into.',
      mail: {
        subject: '[AIVISTA] Video production inquiry',
        body: ['Hello AIVISTA,', '', 'I would like to discuss a short video for social ads. Details below:', '', '· Product or service:', '· Desired length / number of films:', '· Placement: Instagram / TikTok / YouTube Shorts / other (  )', '· What I have: product photos / logo / existing footage / none', '· Desired timeline:', '· Budget range:', '', 'I can attach reference videos or product photos, or send links.', '', 'Best regards,'],
        planSubject: '[AIVISTA] {plan} inquiry',
        planBody: ['Preferred plan: {plan}', ''],
        planName: { LIGHT: '15s trial LIGHT (JPY 29,800 / $229)', FIRST: '30s first trial FIRST (JPY 49,800 / $379)', MLIGHT: 'Monthly Light 8 films (JPY 158,000 / $1,210 per month)', MPRO: 'Monthly Pro 12 films (JPY 228,000 / $1,740 per month)', MONTHLY: 'Monthly Pro 12 films (JPY 228,000 / $1,740 per month)' }
      }
    }
  };

  /* ---------- state ---------- */
  var LANG = 'ja', CUR = 'JPY';
  var page = document.body.getAttribute('data-page') || 'home';

  function detect() {
    var q = new URLSearchParams(location.search);
    var l = q.get('lang');
    if (l === 'ja' || l === 'en') LANG = l;
    else {
      try { var sl = localStorage.getItem('zc-lang'); if (sl === 'ja' || sl === 'en') LANG = sl; } catch (e) {}
      if (l !== 'ja' && l !== 'en' && !sl) {
        var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'ja';
        LANG = String(nav).toLowerCase().indexOf('ja') === 0 ? 'ja' : 'en';
      }
    }
    var c = q.get('cur');
    if (c === 'JPY' || c === 'USD') CUR = c;
    else {
      try { var sc = localStorage.getItem('zc-cur'); if (sc === 'JPY' || sc === 'USD') CUR = sc; else CUR = LANG === 'en' ? 'USD' : 'JPY'; }
      catch (e) { CUR = LANG === 'en' ? 'USD' : 'JPY'; }
    }
  }
  function saveState() {
    try {
      localStorage.setItem('zc-lang', LANG);
      localStorage.setItem('zc-cur', CUR);
      var u = new URL(location.href);
      u.searchParams.set('lang', LANG); u.searchParams.set('cur', CUR);
      history.replaceState(null, '', u.toString());
    } catch (e) {}
  }
  function t() { return I18N[LANG]; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function icon(name) { return ICONS[name] || ''; }

  var ICONS = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>',
    ratio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 6v12M16 6v12"/></svg>',
    captions: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 13h3M14 13h3M7 10h2M13 10h4"/></svg>',
    photo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m4 18 5-4 4 3 3-2 4 3"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/><circle cx="12" cy="12" r="3.2"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3z"/><path d="m9 12 2 2 4-4"/></svg>',
    language: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18"/></svg>',
    receipt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2V3z"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  /* ---------- mail ---------- */
  function mailHref(planId) {
    var m = t().mail, subject = m.subject, bodyLines = m.body.slice();
    if (planId && m.planName[planId]) {
      var label = m.planName[planId];
      subject = m.planSubject.replace('{plan}', label);
      bodyLines = m.planBody.map(function (l) { return l.replace('{plan}', label); }).concat(bodyLines);
    }
    return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(bodyLines.join('\n'));
  }
  function syncMailLinks() {
    $$('.js-mail').forEach(function (a) { a.setAttribute('href', mailHref(a.getAttribute('data-plan') || '')); });
  }

  /* ---------- renderers ---------- */
  function renderMeta() {
    var d = t();
    document.documentElement.lang = LANG;
    document.documentElement.setAttribute('data-lang', LANG);
    var isShow = page === 'showcase';
    document.title = isShow ? (d.worksTitle + ' — AIVISTA') : d.metaTitle;
    setMeta('description', isShow ? d.worksSub : d.metaDesc);
    setMeta('og:title', isShow ? (d.worksTitle + ' — AIVISTA') : d.ogTitle);
    setMeta('og:description', isShow ? d.worksSub : d.ogDesc);
    var ogl = document.querySelector('meta[property="og:locale"]');
    if (ogl) ogl.setAttribute('content', LANG === 'ja' ? 'ja_JP' : 'en_US');
  }
  function setMeta(sel, val) {
    var el = document.querySelector('meta[name="' + sel + '"],meta[property="' + sel + '"]');
    if (el) el.setAttribute('content', val);
  }

  function renderText() {
    var d = t();
    $$('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k] !== undefined && typeof d[k] === 'string') el.innerHTML = d[k];
    });
    renderLeadForm();
    $$('.lang-sw button').forEach(function (b) {
      var on = b.getAttribute('data-lang') === LANG;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function renderChipsStatsMarquee() {
    var d = t();
    var hc = $('#heroChips');
    if (hc) hc.innerHTML = d.heroChips.map(function (c) { return '<span class="chip">' + icon('check') + esc(c) + '</span>'; }).join('');
    var hs = $('#heroStats');
    if (hs) hs.innerHTML = d.heroStats.map(function (s) {
      var val = s.dyn ? WORKS.length : s.n;
      return '<div class="st"><b>' + esc(val) + '</b><span>' + esc(s.l) + '</span></div>';
    }).join('');
    var mq = $('#mqTrack');
    if (mq) {
      var items = d.marquee.map(function (m) { return '<span class="mq-item">' + esc(m) + '</span>'; }).join('');
      mq.innerHTML = '<div class="mq-group">' + items + '</div><div class="mq-group" aria-hidden="true">' + items + '</div>';
    }
    var hv = $('#hvBadge');
    if (hv) hv.innerHTML = '<b>' + esc(d.hvBadgeB) + '</b><span>' + esc(d.hvBadgeS) + '</span>';
  }

  function workCard(w, i) {
    var d = t();
    return '<article class="card rv" data-vid="' + w.id + '" tabindex="0" role="button" aria-label="' + esc(w.title[LANG]) + '">' +
      '<div class="thumb">' +
        '<img class="poster" src="' + w.poster + '" alt="' + esc(w.title[LANG]) + '" loading="lazy" referrerpolicy="no-referrer">' +
        '<span class="badge-type">' + esc(d.sampleTag) + '</span>' +
        '<span class="badge-dur">' + esc(w.scene.split('·')[1] ? w.scene.split('·')[1].trim() : w.dur + 's') + '</span>' +
        '<div class="thumb-veil"></div>' +
        '<span class="play">' + icon('play') + '</span>' +
      '</div>' +
      '<div class="card-body">' +
        '<div class="card-kicker"><span class="card-cat">' + esc(w.cat[LANG]) + '</span><span class="card-no">' + String(i + 1).padStart(2, '0') + '</span></div>' +
        '<h3 class="card-title">' + esc(w.title[LANG]) + '</h3>' +
        '<p class="card-catch">' + esc(w.catch[LANG]) + '</p>' +
        '<div class="card-tags"><span class="tag tag-gold">' + esc(d.sampleTag) + '</span><span class="tag">16:9</span><span class="tag">AI</span></div>' +
      '</div></article>';
  }
  function featureRow(w, i) {
    var d = t();
    return '<article class="feature rv" data-vid="' + w.id + '">' +
      '<div class="f-media" role="button" tabindex="0" aria-label="' + esc(w.title[LANG]) + '">' +
        '<img src="' + w.poster + '" alt="' + esc(w.title[LANG]) + '" loading="lazy" referrerpolicy="no-referrer">' +
        '<div class="thumb-veil"></div><span class="play">' + icon('play') + '</span>' +
        '<span class="badge-dur">' + esc(Math.floor(w.dur / 60) + ':' + String(w.dur % 60).padStart(2, '0')) + '</span>' +
      '</div>' +
      '<div class="f-body">' +
        '<div class="f-kicker"><span class="f-no">' + String(i + 1).padStart(2, '0') + '</span><span class="f-cat">' + esc(w.cat[LANG]) + '</span></div>' +
        '<h3>' + esc(w.title[LANG]) + '</h3>' +
        '<p class="f-catch">' + esc(w.catch[LANG]) + '</p>' +
        '<div class="f-meta"><span class="tag tag-gold">' + esc(d.sampleTag) + '</span><span class="tag">16:9</span><span class="tag">' + w.dur + 's</span><span class="tag">AI</span></div>' +
        '<span class="f-play" role="button" tabindex="0">' + icon('play') + esc(LANG === 'ja' ? '再生する' : 'Play sample') + '</span>' +
      '</div></article>';
  }
  function renderWorks() {
    var d = t();
    var count = $('#workCount'); if (count) count.textContent = d.workCount.replace('{n}', WORKS.length);
    var grid = $('#worksGrid');
    if (grid) grid.innerHTML = WORKS.map(workCard).join('');
    var list = $('#featureList');
    if (list) list.innerHTML = WORKS.map(featureRow).join('');
    var note = $('#worksNote'); if (note) note.textContent = d.worksNote;
    var more = $('#worksMore'); if (more) more.textContent = d.worksMore;
    var back = $('#backHome'); if (back) back.textContent = d.backHome;
    var hmt = $('.hv-main-title'); if (hmt) hmt.textContent = WORKS[0].title[LANG];
    bindCardClicks();
    observeReveals(document);
  }

  function renderServices() {
    var d = t();
    var g = $('#svcGrid');
    if (g) g.innerHTML = d.svcItems.map(function (it, i) {
      return '<article class="svc-card rv" style="transition-delay:' + (i * 0.06) + 's"><span class="svc-no">0' + (i + 1) + '</span>' +
        '<div class="svc-ico">' + icon(it.icon) + '</div><h3>' + esc(it.t) + '</h3><p>' + esc(it.d) + '</p>' +
        '<div class="svc-chips">' + it.chips.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '</div></article>';
    }).join('');
    var ex = $('#svcExtras');
    if (ex) ex.innerHTML = '<span class="ex-label">' + esc(d.svcExtraLabel) + '</span>' + d.svcExtras.map(function (e) { return '<span class="ex">' + esc(e) + '</span>'; }).join('');
  }
  function renderWhy() {
    var g = $('#whyGrid'); if (!g) return;
    g.innerHTML = t().whyItems.map(function (it, i) {
      return '<article class="why-card rv" style="transition-delay:' + ((i % 3) * 0.06) + 's"><div class="why-ico">' + icon(it.icon) + '</div><h3>' + esc(it.t) + '</h3><p>' + esc(it.d) + '</p></article>';
    }).join('');
  }
  function renderFlow() {
    var g = $('#flowGrid'); if (!g) return;
    g.innerHTML = t().flowSteps.map(function (s, i) {
      return '<div class="step rv" style="transition-delay:' + (i * 0.05) + 's"><div class="step-dot">' + String(i + 1).padStart(2, '0') + '</div><h4>' + esc(s.t) + '</h4><p>' + esc(s.d) + '</p></div>';
    }).join('');
  }

  function planCard(p) {
    var d = t(), book = PRICE[CUR], unit = (p.id === 'MLIGHT' || p.id === 'MPRO') ? book.unitMonth[LANG] : book.unitPlan[LANG];
    var badge = p.badge ? '<span class="plan-badge ' + p.badgeCls + '">' + esc(p.badge) + '</span>' : '';
    var btn = p.hot ? 'btn-gold' : 'btn-outline-gold';
    return '<article class="plan' + (p.hot ? ' hot' : '') + ' rv">' + badge +
      '<div class="plan-name">' + esc(p.name) + '</div><div class="plan-len">' + esc(p.len) + '</div>' +
      '<div class="plan-price"><span class="cur">' + book.sym + '</span>' + esc(book.amount[p.id]) + '<span class="unit">' + esc(unit) + '</span></div>' +
      '<p class="plan-desc">' + esc(p.desc) + '</p>' +
      '<ul class="plan-feats">' + p.feats.map(function (f) { return '<li>' + icon('check') + '<span>' + esc(f) + '</span></li>'; }).join('') + '</ul>' +
      '<a class="btn ' + btn + ' js-mail" data-plan="' + p.id + '">' + esc(p.cta) + '</a></article>';
  }
  function renderPricing() {
    var d = t(), book = PRICE[CUR];
    var title = $('#priceTitle'); if (title) title.textContent = d.priceTitle;
    var cl = $('#curLabel'); if (cl) cl.textContent = d.curLabel;
    $$('#curSwitch button').forEach(function (b) { var on = b.getAttribute('data-cur') === CUR; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    var pg = $('#priceGrid'); if (pg) pg.innerHTML = d.plans.map(planCard).join('');
    var m = d.monthly, mu = book.unitMonth[LANG];
    var pm = $('#priceMonthly');
    if (pm) pm.innerHTML =
      '<div><h3>' + esc(m.name) + '</h3><p>' + esc(m.desc) + '</p><div class="m-feats">' + m.feats.map(function (f) { return '<span>' + icon('check') + esc(f) + '</span>'; }).join('') + '</div></div>' +
      '<div class="monthly-price">' + book.sym + esc(book.amount.MONTHLY) + '<small>' + esc(mu) + '</small></div>' +
      '<a class="btn btn-outline-gold js-mail" data-plan="MPRO">' + esc(m.cta) + '</a>';
    var pn = $('#priceNotes');
    if (pn) pn.innerHTML = NOTES[LANG][CUR].map(function (n) { return '<p>' + esc(n) + '</p>'; }).join('');
    var mb = $('#mbarPrice'); if (mb) mb.innerHTML = d.mbarPrice;
    var mc = $('#mbarCta'); if (mc) mc.textContent = d.mbarCta;
  }

  function renderFaq() {
    var list = $('#faqList'); if (!list) return;
    list.innerHTML = t().faqItems.map(function (f, i) {
      return '<div class="faq-item rv" style="transition-delay:' + ((i % 4) * 0.04) + 's"><button class="faq-q" type="button" aria-expanded="false"><span>' + esc(f.q) + '</span><span class="faq-ico">' + icon('plus') + '</span></button>' +
        '<div class="faq-a"><div class="faq-a-inner">' + esc(f.a) + '</div></div></div>';
    }).join('');
  }
  function renderContactFooter() {
    var d = t();
    var cl = $('#contactList');
    if (cl) cl.innerHTML = d.contactList.map(function (c) { return '<li>' + icon('check') + '<span>' + esc(c) + '</span></li>'; }).join('');
    var fm = $('#footMenu');
    if (fm) {
      var pre = page === 'showcase' ? '../' : '';
      fm.innerHTML = [['#works', d.navWorks], ['#services', d.navServices], ['#flow', d.navFlow], ['#pricing', d.navPricing], ['#faq', d.navFaq]]
        .map(function (x) { return '<a href="' + pre + x[0] + '">' + esc(x[1]) + '</a>'; }).join('');
    }
    var fs = $('#footSvc');
    if (fs) fs.innerHTML = d.svcItems.map(function (s) { return '<span class="li">' + esc(s.t) + '</span>'; }).join('');
    var fmail = $('#footMail'); if (fmail) { fmail.textContent = d.footMailCta; fmail.setAttribute('href', mailHref()); }
    var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- video modal ---------- */
  var modal, vidBox, vidTitle, vidDesc, vidLast = null;
  function openVideo(id) {
    if (!modal || !vidBox || !/^\d+$/.test(String(id || ''))) return;
    var w = null;
    for (var i = 0; i < WORKS.length; i++) if (WORKS[i].id === String(id)) { w = WORKS[i]; break; }
    if (!w) return;
    vidLast = document.activeElement || null;
    vidBox.innerHTML = '<iframe title="' + esc(w.title[LANG]) + '" src="https://player.vimeo.com/video/' + encodeURIComponent(w.id) + '?autoplay=1&title=0&byline=0&portrait=0&dnt=1" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    vidTitle.textContent = w.title[LANG];
    vidDesc.textContent = w.cat[LANG] + ' · ' + w.catch[LANG];
    modal.classList.add('show'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
    var vc = $('#vidClose'); if (vc) try { vc.focus({ preventScroll: true }); } catch (e) { vc.focus(); }
    if (window.ZCTrack) window.ZCTrack.play(w.id, w.title.ja || w.title.en || '');
  }
  function closeVideo() {
    if (!modal) return;
    modal.classList.remove('show'); modal.setAttribute('aria-hidden', 'true'); vidBox.innerHTML = '';
    if (!mailModal || !mailModal.classList.contains('show')) document.body.style.overflow = '';
    if (vidLast && typeof vidLast.focus === 'function') { try { vidLast.focus({ preventScroll: true }); } catch (e) {} vidLast = null; }
  }
  function bindCardClicks() {
    $$('[data-vid]').forEach(function (el) {
      if (el.__bound) return; el.__bound = true;
      el.addEventListener('click', function (e) {
        if (e.target.closest('a[href^="mailto:"]')) return;
        openVideo(el.getAttribute('data-vid'));
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openVideo(el.getAttribute('data-vid')); }
      });
    });
  }

  /* ---------- mail modal ---------- */
  var mailModal, mailLast = null;
  function openMailModal(href, trigger) {
    var to = EMAIL, subject = '', body = '';
    try {
      var u = new URL(href, location.href);
      if (u.protocol === 'mailto:') {
        if (u.pathname) to = decodeURIComponent(u.pathname.split(',')[0]) || EMAIL;
        subject = u.searchParams.get('subject') || '';
        body = u.searchParams.get('body') || '';
      }
    } catch (e) {}
    mailLast = trigger || null;
    $('#mailToAddr').textContent = to;
    var spv = $('#mailSubjectPreview');
    if (subject) { spv.style.display = ''; spv.innerHTML = '<b>' + esc(t().mailMSubject) + '：</b>' + esc(subject); } else spv.style.display = 'none';
    $('#mailAppBtn').href = href;
    var q = function (k, v) { return k + '=' + encodeURIComponent(v); };
    $('#mailGmailBtn').href = 'https://mail.google.com/mail/?view=cm&fs=1&' + q('to', to) + '&' + q('su', subject) + '&' + q('body', body);
    $('#mailOutlookBtn').href = 'https://outlook.live.com/mail/0/deeplink/compose?' + q('to', to) + '&' + q('subject', subject) + '&' + q('body', body);
    if (!mailModal) return;
    mailModal.classList.add('show'); mailModal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
    var mc = $('#mailClose'); if (mc) try { mc.focus({ preventScroll: true }); } catch (e) { mc.focus(); }
    if (window.ZCTrack) window.ZCTrack.event('mail_open', { to: to, page: (document.body.getAttribute('data-page') || '') });
  }
  function closeMailModal() {
    if (!mailModal) return;
    mailModal.classList.remove('show'); mailModal.setAttribute('aria-hidden', 'true');
    if (!modal || !modal.classList.contains('show')) document.body.style.overflow = '';
    if (mailLast && typeof mailLast.focus === 'function') { try { mailLast.focus({ preventScroll: true }); } catch (e) {} mailLast = null; }
  }
  function showToast(msg) {
    var tEl = $('#toast'); tEl.textContent = msg; tEl.classList.add('show');
    clearTimeout(showToast._tm); showToast._tm = setTimeout(function () { tEl.classList.remove('show'); }, 2000);
  }

  /* ---------- reveal / chrome ---------- */
  var revealIO = null;
  function observeReveals(root) {
    if (!('IntersectionObserver' in window)) { $$('.rv', root || document).forEach(function (el) { el.classList.add('in'); }); return; }
    if (!revealIO) {
      revealIO = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); } });
      }, { threshold: .08, rootMargin: '0px 0px -5% 0px' });
    }
    $$('.rv:not(.in)', root || document).forEach(function (el) { revealIO.observe(el); });
  }

  function initChrome() {
    var header = $('.site');
    var bar = $('#progressBar');
    var mbar = $('#mBar');
    function onScroll() {
      var y = window.scrollY || document.documentElement.scrollTop;
      if (header) header.classList.toggle('scrolled', y > 12);
      if (bar) { var h = document.documentElement, max = h.scrollHeight - h.clientHeight; bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')'; }
      if (mbar) mbar.classList.toggle('show', y > 560);
    }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

    if ('IntersectionObserver' in window) {
      var links = $$('.nav-links a[href^="#"]');
      var map = {}; links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (en.isIntersecting) { links.forEach(function (a) { a.classList.remove('active'); }); var a = map[en.target.id]; if (a) a.classList.add('active'); }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      ['works', 'services', 'why', 'flow', 'pricing', 'faq', 'contact'].forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
    }
    setTimeout(function () { $$('.rv').forEach(function (el) { el.classList.add('in'); }); }, 1400);
  }

  /* ── 留邮箱表单：三字段直送 Workit，失败则退回收件人的邮件草稿 ── */
  var LF_KEYS = ['sns15', 'film30', 'recruit', 'talk'];
  function renderLeadForm() {
    var sel = $('#lfWant'); if (!sel) return;
    var opts = t().lfOpts || [], cur = sel.value, html = '';
    for (var i = 0; i < opts.length; i++) {
      html += '<option value="' + (LF_KEYS[i] || i) + '">' + esc(opts[i]) + '</option>';
    }
    sel.innerHTML = html;
    if (cur) sel.value = cur;
    var f = $('#leadForm');
    if (f) {
      if (f.company) f.company.placeholder = LANG === 'en' ? 'Your brand / company' : '株式会社○○';
      if (f.email) f.email.placeholder = LANG === 'en' ? 'you@company.com' : 'you@example.co.jp';
    }
  }
  function lfMsg(txt, kind) {
    var m = $('#lfMsg'); if (!m) return;
    m.className = 'lf-msg' + (kind ? ' ' + kind : '');
    m.textContent = txt || '';
  }
  function initLeadForm() {
    var f = $('#leadForm'); if (!f || f.__lfBound) return; f.__lfBound = true;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = t(), btn = f.querySelector('.lf-submit');
      if (btn && btn.disabled) return;
      var email = (f.email.value || '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { lfMsg(d.lfErrEmail, 'err'); f.email.focus(); return; }
      var wantText = (f.want && f.want.options && f.want.selectedIndex >= 0) ? f.want.options[f.want.selectedIndex].textContent : f.want.value;
      var payload = {
        company: (f.company.value || '').trim(), email: email, want: f.want.value,
        hp: (f.hp.value || ''), page: page || 'home', lang: LANG, ref: (document.referrer || '').slice(0, 80)
      };
      if (btn) btn.disabled = true;
      lfMsg(d.lfSending, 'wait');
      var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var tm = ctl ? setTimeout(function () { ctl.abort(); }, 12000) : null;
      fetch(LEAD_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: JSON.stringify(payload), signal: ctl ? ctl.signal : undefined })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(function (j) { return !!(j && (j.ok === true || j.lead === true)); })
        .catch(function () { return false; })
        .then(function (ok) {
          if (tm) clearTimeout(tm);
          if (btn) btn.disabled = false;
          if (ok) {
            var want = payload.want;
            f.reset(); renderLeadForm(); lfMsg(d.lfOk, 'ok');
            if (window.ZCTrack) window.ZCTrack.event('lead_submit', { want: want, page: payload.page });
          } else {
            /* 没被真正接收就绝不报成功：退回到已预填的邮件草稿 */
            lfMsg(d.lfFallback, 'err');
            var b = payload.company ? ('会社名 / Company: ' + payload.company + '\n') : '';
            b += 'Email: ' + payload.email + '\n' + 'Want: ' + wantText;
            openMailModal('mailto:' + EMAIL + '?subject=' + encodeURIComponent(d.mail.subject) + '&body=' + encodeURIComponent(b), btn);
          }
        });
    });
  }

  function initEvents() {
    document.addEventListener('click', function (e) {
      var langBtn = e.target.closest('.lang-sw button');
      if (langBtn) {
        var l = langBtn.getAttribute('data-lang');
        if (l !== LANG) { LANG = l; CUR = LANG === 'en' ? 'USD' : 'JPY'; saveState(); renderAll(); if (window.ZCTrack) window.ZCTrack.event('lang_switch', { to: l }); }
        return;
      }
      var navBtn = e.target.closest('#navToggle');
      if (navBtn) {
        var mn = $('#mobileNav');
        if (mn) {
          var open = !mn.classList.contains('open');
          mn.classList.toggle('open', open); mn.setAttribute('aria-hidden', open ? 'false' : 'true');
          navBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        }
        return;
      }
      if (e.target.closest('#mobileNav a')) {
        var mn2 = $('#mobileNav'), nb2 = $('#navToggle');
        if (mn2) { mn2.classList.remove('open'); mn2.setAttribute('aria-hidden', 'true'); }
        if (nb2) nb2.setAttribute('aria-expanded', 'false');
      } else if (!e.target.closest('header.site')) {
        var mn3 = $('#mobileNav'), nb3 = $('#navToggle');
        if (mn3 && mn3.classList.contains('open')) { mn3.classList.remove('open'); mn3.setAttribute('aria-hidden', 'true'); if (nb3) nb3.setAttribute('aria-expanded', 'false'); }
      }
      var curBtn = e.target.closest('#curSwitch button');
      if (curBtn) { var nextCur = curBtn.getAttribute('data-cur'); if (nextCur && nextCur !== CUR) { CUR = nextCur; saveState(); renderPricing(); syncMailLinks(); if (window.ZCTrack) window.ZCTrack.event('cur_switch', { to: CUR }); } return; }

      var faqQ = e.target.closest('.faq-q');
      if (faqQ) {
        var item = faqQ.parentElement, ans = $('.faq-a', item), open = item.classList.contains('open');
        $$('.faq-item.open').forEach(function (o) { if (o !== item) { o.classList.remove('open'); $('.faq-q', o).setAttribute('aria-expanded', 'false'); $('.faq-a', o).style.maxHeight = '0px'; } });
        if (open) { item.classList.remove('open'); faqQ.setAttribute('aria-expanded', 'false'); ans.style.maxHeight = '0px'; }
        else { item.classList.add('open'); faqQ.setAttribute('aria-expanded', 'true'); ans.style.maxHeight = ans.scrollHeight + 'px'; }
        return;
      }

      var closeV = e.target.closest('#vidClose');
      if (closeV) { closeVideo(); return; }
      if (e.target === modal) { closeVideo(); return; }

      var closeM = e.target.closest('#mailClose');
      if (closeM) { closeMailModal(); return; }
      if (e.target === mailModal) { closeMailModal(); return; }

      var copy = e.target.closest('#mailCopy2');
      if (copy) {
        var addr = $('#mailToAddr').textContent.trim();
        function done() { copy.textContent = t().mailMDone; setTimeout(function () { copy.textContent = t().mailMCopy; }, 1600); showToast(t().copied); }
        function fb() { var ta = document.createElement('textarea'); ta.value = addr; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (err) { showToast(addr); } document.body.removeChild(ta); }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(addr).then(done).catch(fb); else fb();
        return;
      }

      var mailLink = e.target.closest('a[href^="mailto:"]');
      if (mailLink && !e.defaultPrevented && !e.target.closest('#mailModal')) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault(); openMailModal(mailLink.href || mailLink.getAttribute('href'), mailLink);
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (modal && modal.classList.contains('show')) closeVideo();
        if (mailModal && mailModal.classList.contains('show')) closeMailModal();
        var mn = $('#mobileNav'), nb = $('#navToggle');
        if (mn && mn.classList.contains('open')) { mn.classList.remove('open'); mn.setAttribute('aria-hidden', 'true'); if (nb) { nb.setAttribute('aria-expanded', 'false'); nb.focus(); } }
      }
    });
  }

  function initGA() {
    if (!/^G-[A-Z0-9]+$/.test(GA_ID)) return;
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', GA_ID, { anonymize_ip: true });
  }

  function renderAll() {
    renderMeta(); renderText(); renderChipsStatsMarquee(); renderWorks();
    renderServices(); renderWhy(); renderFlow(); renderPricing(); renderFaq(); renderContactFooter();
    syncMailLinks(); observeReveals(document);
  }

  function boot() {
    try {
      detect();
      modal = $('#vidModal'); vidBox = $('#vidBox'); vidTitle = $('#vidTitle'); vidDesc = $('#vidDesc');
      mailModal = $('#mailModal');
      initGA();
      renderAll();
      initEvents();
      initLeadForm();
      initChrome();
      saveState();
    } catch (err) {
      if (window && window.console) console.error('zc-site boot error:', err);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
