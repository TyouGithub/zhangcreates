/* ================================================================
   AIVISTA · 官网到访统计（zhangcreates.com）
   上报到自建中转：Cloudflare Worker（aivista-analytics）
   ----------------------------------------------------------------
   为什么要自己写：GA4 在国内打不开、也拿不到「哪家公司 IP 在哪个样片上停留」，
   工作台的获客面板需要的是「谁点进来了、从哪来、看了哪支片子」。
   隐私：不收集姓名，不写 Cookie，visitor 只是浏览器本地随机串；
        IP 由国家/网络判定，仅用于判断是哪家公司，工作台内可见。
   ----------------------------------------------------------------
   字段口径：
     event      page_view | sample_play
     lang       浏览器语言（中转按它区分日本/中国/其他，别改）
     source     会话上下文，固定格式 key=value;...（工作台解析出页面/语言/币种/来源/UTM）
*/

(function () {
  'use strict';

  var ENDPOINT = 'https://aivista-analytics.aivista.workers.dev/';
  var VID_KEY = 'zc-vid';
  var sent = {};             // 本次会话内已上报的事件，避免刷新刷量（中转另有 2 分钟去重）

  function ls(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }

  function visitorId() {
    var v = ls(VID_KEY);
    if (!v) {
      v = 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      try { localStorage.setItem(VID_KEY, v); } catch (e) {}
    }
    return v;
  }

  function osName() {
    var ua = navigator.userAgent || '';
    if (/iPhone|iPod/.test(ua)) return 'iOS';
    if (/iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'iPadOS';
    if (/Android/.test(ua)) return 'Android';
    if (/Windows/.test(ua)) return 'Windows';
    if (/Mac OS X/.test(ua)) return 'macOS';
    if (/Linux/.test(ua)) return 'Linux';
    return 'Other';
  }

  function browserName() {
    var ua = navigator.userAgent || '';
    if (/Edg\//.test(ua)) return 'Edge';
    if (/OPR\/|Opera/.test(ua)) return 'Opera';
    if (/Chrome\/|CriOS/.test(ua)) return 'Chrome';
    if (/Firefox\/|FxiOS/.test(ua)) return 'Firefox';
    if (/Safari\//.test(ua)) return 'Safari';
    // 日本常见的应用内浏览器
    if (/Line\//.test(ua)) return 'LINE';
    if (/Instagram/.test(ua)) return 'Instagram';
    return 'Other';
  }

  function q(name) {
    try {
      var v = new URLSearchParams(location.search).get(name);
      return v ? String(v).slice(0, 40) : '';
    } catch (e) { return ''; }
  }

  function pageName() {
    var p = (document.body && document.body.getAttribute('data-page')) || '';
    if (p) return p;
    return location.pathname.replace(/\/+$/, '').split('/').pop() || 'home';
  }

  /* 站点语言/币种：优先用站点自己存下的，还没存时按站点同一套规则推
     （site.js：浏览器语言以 ja 开头为日语，其余英语；英语默认 USD） */
  function siteLang() {
    var l = ls('zc-lang');
    if (l === 'ja' || l === 'en') return l;
    return String(navigator.language || '').toLowerCase().indexOf('ja') === 0 ? 'ja' : 'en';
  }
  function siteCur() {
    var c = ls('zc-cur');
    if (c === 'JPY' || c === 'USD') return c;
    return siteLang() === 'en' ? 'USD' : 'JPY';
  }

  function refHost() {
    var r = document.referrer || '';
    if (!r) return 'direct';
    try {
      var h = new URL(r).host.replace(/^www\./, '');
      if (h === location.host.replace(/^www\./, '')) return 'internal';
      return h.slice(0, 60);
    } catch (e) { return 'other'; }
  }

  /* 中转只认 page_view / sample_play 两种事件，其它维度只能塞进 source（300 字上限）。
     这里统一成 key=value; 的短串，工作台按分号拆开，人也能直接读懂。 */
  function sourceTag() {
    var parts = [
      'page=' + pageName(),
      'pg=' + siteLang(),
      'cur=' + siteCur(),
      'ref=' + refHost()
    ];
    var utm = [q('utm_source'), q('utm_medium'), q('utm_campaign')].filter(Boolean).join('/');
    if (utm) parts.push('utm=' + utm);
    var gclid = q('gclid') || q('fbclid');
    if (gclid) parts.push('ad=1');
    return parts.join(';').slice(0, 290);
  }

  function post(payload) {
    if (!ENDPOINT) return;
    var body = JSON.stringify(payload);
    try {
      if (navigator.sendBeacon) {
        // text/plain 避免触发预检；中转端按 JSON 解析
        var ok = navigator.sendBeacon(ENDPOINT, new Blob([body], { type: 'text/plain;charset=UTF-8' }));
        if (ok) return;
      }
    } catch (e) {}
    try {
      fetch(ENDPOINT, { method: 'POST', body: body, keepalive: true, mode: 'cors', credentials: 'omit',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' } });
    } catch (e) {}
  }

  function base() {
    return {
      visitor: visitorId(),
      os: osName(),
      browser: browserName(),
      lang: (navigator.language || 'unknown').slice(0, 16),
      tz: (function () { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { return ''; } })(),
      source: sourceTag()
    };
  }

  function track(event, extra) {
    var key = event + '|' + ((extra && extra.video_id) || '');
    if (sent[key]) return;
    sent[key] = 1;
    var p = base();
    p.event = event;
    if (extra) { p.video_id = extra.video_id || ''; p.video_title = extra.video_title || ''; }
    post(p);
    // GA4 并行记一份（能开 GA 的客户/自己在美国、日本网络下看趋势用）
    if (window.gtag) {
      try {
        window.gtag('event', 'zc_' + event, {
          video_id: (extra && extra.video_id) || '',
          page: pageName(),
          site_lang: ls('zc-lang') || '',
          currency: ls('zc-cur') || ''
        });
      } catch (e) {}
    }
  }

  // 对外暴露：site.js 在打开视频弹窗 / 邮件弹窗 / 切语言时调用
  window.ZCTrack = {
    pageview: function () { track('page_view'); },
    play: function (id, title) { track('sample_play', { video_id: String(id || ''), video_title: String(title || '').slice(0, 180) }); },
    event: function (name, extra) {
      if (window.gtag) {
        try { window.gtag('event', 'zc_' + name, extra || {}); } catch (e) {}
      }
    }
  };

  function start() { track('page_view'); }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
