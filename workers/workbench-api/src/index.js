const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;

function allowedOrigins(env) {
  return String(env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function corsHeaders(request, env) {
  const origin = request.headers.get('Origin') || '';
  const headers = {
    'Access-Control-Allow-Methods': 'GET,POST,PUT,OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization,Content-Type',
    'Access-Control-Expose-Headers': 'X-Data-Sha',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
  if (origin && allowedOrigins(env).includes(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }
  return headers;
}

function isLeadOrigin(origin, env) {
  const o = String(origin || '');
  if (!o) return false;
  if (o === 'https://zhangcreates.com' || o === 'https://www.zhangcreates.com') return true;
  if (allowedOrigins(env).includes(o)) return true;
  try {
    const u = new URL(o);
    if (u.hostname === 'localhost' || u.hostname === '127.0.0.1') return true;
  } catch (e) {}
  return false;
}

function leadCorsHeaders(request, env) {
  const origin = request.headers.get('Origin') || '';
  const headers = {
    'Access-Control-Allow-Methods': 'POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization,Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
  if (origin && isLeadOrigin(origin, env)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }
  return headers;
}

function jsonLead(request, env, status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...leadCorsHeaders(request, env),
    },
  });
}

function json(request, env, status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(request, env),
    },
  });
}

function b64ToBytes(b64) {
  const bin = atob(String(b64 || '').replace(/\s/g, ''));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function bytesToB64(bytes) {
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}

function utf8ToB64(str) {
  return bytesToB64(new TextEncoder().encode(String(str == null ? '' : str)));
}

function b64urlFromBytes(bytes) {
  return bytesToB64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function b64urlToBytes(s) {
  let v = String(s || '').replace(/-/g, '+').replace(/_/g, '/');
  while (v.length % 4) v += '=';
  return b64ToBytes(v);
}

function timingSafeEqualStr(a, b) {
  const left = String(a == null ? '' : a);
  const right = String(b == null ? '' : b);
  if (left.length !== right.length) return false;
  let diff = 0;
  for (let i = 0; i < left.length; i++) diff |= left.charCodeAt(i) ^ right.charCodeAt(i);
  return diff === 0;
}

function findUidIn(users, input) {
  const u0 = users || {};
  const k = String(input || '').trim().toLowerCase().replace(/\s/g, '');
  if (!k) return null;
  if (u0[k]) return k;
  for (const id in u0) {
    const u = u0[id] || {};
    const name = String(u.name || '').replace(/\s/g, '').toLowerCase();
    const nick = String(u.nick || '').replace(/\s/g, '').toLowerCase();
    const en = String(u.en || u.enName || '').replace(/\s/g, '').toLowerCase();
    if (name === k || nick === k || en === k) return id;
  }
  return null;
}

function shaFromEtag(etag) {
  let s = String(etag || '').trim();
  if (s.slice(0, 2).toUpperCase() === 'W/') s = s.slice(2).trim();
  if (s.charAt(0) === '"' && s.charAt(s.length - 1) === '"') s = s.slice(1, -1);
  return s;
}

/* Fast balanced-brace scan: pull only the users object out of 1.2MB data.json. */
function extractUsersFromRaw(text) {
  const src = String(text || '');
  const key = '"users"';
  let from = 0;
  while (from < src.length) {
    const at = src.indexOf(key, from);
    if (at < 0) return {};
    let i = at + key.length;
    while (i < src.length && (src[i] === ' ' || src[i] === '\n' || src[i] === '\r' || src[i] === '\t')) i++;
    if (src[i] !== ':') {
      from = at + key.length;
      continue;
    }
    i++;
    while (i < src.length && (src[i] === ' ' || src[i] === '\n' || src[i] === '\r' || src[i] === '\t')) i++;
    if (src[i] !== '{') {
      from = at + key.length;
      continue;
    }
    const start = i;
    let depth = 0;
    let inStr = false;
    let esc = false;
    for (; i < src.length; i++) {
      const c = src[i];
      if (inStr) {
        if (esc) {
          esc = false;
          continue;
        }
        if (c === '\\') {
          esc = true;
          continue;
        }
        if (c === '"') inStr = false;
        continue;
      }
      if (c === '"') {
        inStr = true;
        continue;
      }
      if (c === '{') depth++;
      else if (c === '}') {
        depth--;
        if (depth === 0) {
          try {
            const users = JSON.parse(src.slice(start, i + 1));
            return users && typeof users === 'object' ? users : {};
          } catch (e) {
            return {};
          }
        }
      }
    }
    return {};
  }
  return {};
}

async function hmacKey(secret) {
  return crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(String(secret || '')),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

async function signSession(payload, secret) {
  const body = b64urlFromBytes(new TextEncoder().encode(JSON.stringify(payload)));
  const key = await hmacKey(secret);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body));
  return body + '.' + b64urlFromBytes(new Uint8Array(sig));
}

async function verifySession(token, secret) {
  const raw = String(token || '');
  const dot = raw.lastIndexOf('.');
  if (dot < 1) return null;
  const body = raw.slice(0, dot);
  const sig = raw.slice(dot + 1);
  const key = await hmacKey(secret);
  const ok = await crypto.subtle.verify(
    'HMAC',
    key,
    b64urlToBytes(sig),
    new TextEncoder().encode(body)
  );
  if (!ok) return null;
  let payload;
  try {
    payload = JSON.parse(new TextDecoder().decode(b64urlToBytes(body)));
  } catch (e) {
    return null;
  }
  if (!payload || !payload.uid || !payload.exp || Date.now() > Number(payload.exp)) return null;
  return payload;
}

function ghHeaders(env, accept) {
  return {
    Authorization: 'Bearer ' + env.GITHUB_PAT,
    Accept: accept || 'application/vnd.github+json',
    'User-Agent': 'aivista-wb-api',
    'X-GitHub-Api-Version': '2022-11-28',
  };
}

function ghContentsUrl(env) {
  return (
    'https://api.github.com/repos/' +
    env.GH_OWNER +
    '/' +
    env.GH_REPO +
    '/contents/' +
    env.GH_FILE
  );
}

async function fetchGithubRaw(env) {
  const res = await fetch(ghContentsUrl(env) + '?t=' + Date.now(), {
    headers: ghHeaders(env, 'application/vnd.github.raw+json'),
  });
  if (res.status === 404) return { error: 'notfound', status: 404 };
  if (res.status === 401 || res.status === 403) return { error: 'unauthorized', status: res.status };
  if (!res.ok) return { error: 'github', status: res.status };
  return { res, sha: shaFromEtag(res.headers.get('ETag')) };
}

async function writeGithubFile(env, contentB64, sha, message) {
  const body = {
    message: message || 'sync aivista data',
    content: String(contentB64 || ''),
  };
  if (sha) body.sha = sha;
  const res = await fetch(ghContentsUrl(env), {
    method: 'PUT',
    headers: { ...ghHeaders(env), 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (res.status === 409 || res.status === 422) return { error: 'conflict', status: 409 };
  if (res.status === 401 || res.status === 403) return { error: 'unauthorized', status: res.status };
  if (!res.ok && res.status !== 201) return { error: 'github', status: res.status };
  const meta = await res.json().catch(() => null);
  const newSha = meta && meta.content && meta.content.sha ? meta.content.sha : null;
  return { sha: newSha };
}

function bearerToken(request) {
  const h = request.headers.get('Authorization') || '';
  const m = h.match(/^Bearer\s+(.+)$/i);
  return m ? m[1].trim() : '';
}

async function requireSession(request, env) {
  if (!env.SESSION_SECRET) return { error: json(request, env, 500, { ok: false, error: '服务未配置' }) };
  const payload = await verifySession(bearerToken(request), env.SESSION_SECRET);
  if (!payload) return { error: json(request, env, 401, { ok: false, error: '登录已过期，请重新登录' }) };
  return { payload };
}

async function loadUsers(env) {
  const raw = await fetchGithubRaw(env);
  if (raw.error) return raw;
  const text = await raw.res.text();
  return { users: extractUsersFromRaw(text), sha: raw.sha };
}

async function handleLogin(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json(request, env, 400, { ok: false, error: '请输入姓名' });
  }
  const username = String((body && body.username) || '').trim();
  if (!username) {
    return json(request, env, 400, { ok: false, error: '请输入姓名' });
  }
  if (!env.GITHUB_PAT || !env.SESSION_SECRET) {
    return json(request, env, 500, { ok: false, error: '服务未配置' });
  }
  const file = await loadUsers(env);
  if (file.error) {
    return json(request, env, file.status === 404 ? 404 : 502, { ok: false, error: '无法读取云端数据' });
  }
  const users = file.users || {};
  const uid = findUidIn(users, username);
  const user = uid ? users[uid] : null;
  if (!user) return json(request, env, 401, { ok: false, error: '用户名或密码错误' });

  if (body && body.step === 'salt') {
    const hash = String(user.pwdHash || '');
    if (hash.indexOf('pbkdf2$') === 0) {
      const parts = hash.split('$');
      const iter = Number(parts[1]) || 150000;
      const salt = parts[2] || '';
      return json(request, env, 200, { ok: true, uid, hasHash: true, iter, salt });
    }
    return json(request, env, 200, { ok: true, uid, hasHash: false });
  }

  let ok = false;
  if (user.pwdHash) {
    ok = timingSafeEqualStr(body && body.pwdHash, user.pwdHash);
  } else if (typeof user.pwd === 'string') {
    ok = String((body && body.password) || '') === user.pwd;
  }
  if (!ok) return json(request, env, 401, { ok: false, error: '用户名或密码错误' });

  const token = await signSession(
    { uid, role: user.role || '', exp: Date.now() + SESSION_TTL_MS },
    env.SESSION_SECRET
  );
  return json(request, env, 200, { ok: true, token, uid, sha: file.sha });
}

async function handleGetData(request, env) {
  const auth = await requireSession(request, env);
  if (auth.error) return auth.error;
  const raw = await fetchGithubRaw(env);
  if (raw.error) {
    return json(request, env, raw.status === 404 ? 404 : 502, { ok: false, error: '无法读取云端数据' });
  }
  return new Response(raw.res.body, {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'X-Data-Sha': raw.sha || '',
      ...corsHeaders(request, env),
    },
  });
}

function clipField(value, max) {
  return String(value == null ? '' : value).trim().slice(0, max);
}

function normalizeLeadEmail(value) {
  const email = String(value == null ? '' : value).trim().toLowerCase();
  if (!email || email.length > 200) return '';
  if (email.indexOf('@') < 1 || email.indexOf('.') < 0) return '';
  return email;
}

async function readJsonBody(request) {
  const text = await request.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch (e) {
    return null;
  }
}

async function loadGithubData(env) {
  const raw = await fetchGithubRaw(env);
  if (raw.error) return raw;
  const text = await raw.res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch (e) {
    return { error: 'parse', status: 502 };
  }
  if (!data || typeof data !== 'object') return { error: 'parse', status: 502 };
  return { data, sha: raw.sha };
}

function sortLeadsNewest(leads) {
  return leads.slice().sort(function (a, b) {
    return String((b && b.ts) || '').localeCompare(String((a && a.ts) || ''));
  });
}

async function handlePostLead(request, env) {
  const body = await readJsonBody(request);
  if (!body || typeof body !== 'object') {
    return jsonLead(request, env, 400, { ok: false, error: 'invalid_email' });
  }
  const email = normalizeLeadEmail(body.email);
  if (!email) {
    return jsonLead(request, env, 400, { ok: false, error: 'invalid_email' });
  }
  if (!env.GITHUB_PAT) {
    return jsonLead(request, env, 500, { ok: false, error: '服务未配置' });
  }

  const lead = {
    id: 'wl-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
    email,
    name: clipField(body.name, 120),
    company: clipField(body.company, 160),
    want: clipField(body.want, 80),
    message: clipField(body.message != null ? body.message : body.note, 2000),
    page: clipField(body.page, 300),
    lang: clipField(body.lang, 20),
    ref: clipField(body.ref, 300),
    country: (request.cf && request.cf.country) || '',
    ts: new Date().toISOString(),
    st: 'new',
    clientId: '',
  };

  for (let attempt = 0; attempt < 3; attempt++) {
    const file = await loadGithubData(env);
    if (file.error) {
      return jsonLead(request, env, file.status === 404 ? 404 : 502, { ok: false, error: '无法读取云端数据' });
    }
    const data = file.data;
    if (!Array.isArray(data.webLeads)) data.webLeads = [];
    data.webLeads.unshift(lead);
    const wrote = await writeGithubFile(
      env,
      utf8ToB64(JSON.stringify(data)),
      file.sha,
      'lead: 官网咨询表单 (' + email + ')'
    );
    if (wrote.error === 'conflict') continue;
    if (wrote.error) {
      return jsonLead(request, env, 502, { ok: false, error: '无法写入云端数据' });
    }
    return jsonLead(request, env, 200, { ok: true, id: lead.id });
  }
  return jsonLead(request, env, 409, { ok: false, error: 'conflict' });
}

async function handleGetLeads(request, env) {
  const auth = await requireSession(request, env);
  if (auth.error) return auth.error;
  const file = await loadGithubData(env);
  if (file.error) {
    return json(request, env, file.status === 404 ? 404 : 502, { ok: false, error: '无法读取云端数据' });
  }
  const leads = Array.isArray(file.data.webLeads) ? sortLeadsNewest(file.data.webLeads) : [];
  return json(request, env, 200, { ok: true, count: leads.length, leads });
}

async function handlePutData(request, env) {
  const auth = await requireSession(request, env);
  if (auth.error) return auth.error;
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json(request, env, 400, { ok: false, error: '请求格式错误' });
  }
  if (!body || typeof body !== 'object') {
    return json(request, env, 400, { ok: false, error: '请求格式错误' });
  }
  let contentB64 = typeof body.contentB64 === 'string' ? body.contentB64 : '';
  if (!contentB64 && body.value != null) {
    const text = typeof body.value === 'string' ? body.value : JSON.stringify(body.value);
    contentB64 = utf8ToB64(text);
  }
  if (!contentB64) {
    return json(request, env, 400, { ok: false, error: '请求格式错误' });
  }
  const wrote = await writeGithubFile(env, contentB64, body.sha || null, body.message || '');
  if (wrote.error === 'conflict') {
    return json(request, env, 409, { ok: false, error: 'conflict' });
  }
  if (wrote.error) {
    return json(request, env, 502, { ok: false, error: '无法写入云端数据' });
  }
  return json(request, env, 200, { ok: true, sha: wrote.sha });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') {
      const headers = url.pathname === '/api/lead' ? leadCorsHeaders(request, env) : corsHeaders(request, env);
      return new Response(null, { status: 204, headers });
    }
    try {
      if (request.method === 'GET' && url.pathname === '/api/health') {
        return json(request, env, 200, { ok: true });
      }
      if (request.method === 'POST' && url.pathname === '/api/login') {
        return handleLogin(request, env);
      }
      if (request.method === 'GET' && url.pathname === '/api/data') {
        return handleGetData(request, env);
      }
      if (request.method === 'PUT' && url.pathname === '/api/data') {
        return handlePutData(request, env);
      }
      if (request.method === 'POST' && url.pathname === '/api/lead') {
        return handlePostLead(request, env);
      }
      if (request.method === 'GET' && url.pathname === '/api/leads') {
        return handleGetLeads(request, env);
      }
      return json(request, env, 404, { ok: false, error: 'not_found' });
    } catch (e) {
      if (url.pathname === '/api/lead') {
        return jsonLead(request, env, 500, { ok: false, error: '服务异常' });
      }
      return json(request, env, 500, { ok: false, error: '服务异常' });
    }
  },
};
