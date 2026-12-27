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
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
  if (origin && allowedOrigins(env).includes(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }
  return headers;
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

function b64ToUtf8(b64) {
  return new TextDecoder().decode(b64ToBytes(b64));
}

function b64urlFromBytes(bytes) {
  return bytesToB64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function b64urlToBytes(s) {
  let v = String(s || '').replace(/-/g, '+').replace(/_/g, '/');
  while (v.length % 4) v += '=';
  return b64ToBytes(v);
}

function timingSafeEqual(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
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

async function verifyPassword(user, password) {
  if (!user) return false;
  if (user.pwdHash) {
    const parts = String(user.pwdHash).split('$');
    if (parts.length === 4 && parts[0] === 'pbkdf2') {
      const iter = Number(parts[1]);
      const salt = b64ToBytes(parts[2]);
      const expected = b64ToBytes(parts[3]);
      const key = await crypto.subtle.importKey(
        'raw',
        new TextEncoder().encode(String(password || '')),
        'PBKDF2',
        false,
        ['deriveBits']
      );
      const bits = await crypto.subtle.deriveBits(
        { name: 'PBKDF2', salt, iterations: iter, hash: 'SHA-256' },
        key,
        expected.length * 8
      );
      return timingSafeEqual(new Uint8Array(bits), expected);
    }
  }
  if (typeof user.pwd === 'string') return user.pwd === password;
  return false;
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

function ghHeaders(env) {
  return {
    Authorization: 'Bearer ' + env.GITHUB_PAT,
    Accept: 'application/vnd.github+json',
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

async function readGithubFile(env) {
  const res = await fetch(ghContentsUrl(env) + '?t=' + Date.now(), {
    headers: ghHeaders(env),
  });
  if (res.status === 404) return { error: 'notfound', status: 404 };
  if (res.status === 401 || res.status === 403) return { error: 'unauthorized', status: res.status };
  if (!res.ok) return { error: 'github', status: res.status };
  const meta = await res.json();
  let text = '';
  if (meta.content && meta.encoding === 'base64') {
    text = b64ToUtf8(meta.content);
  } else if (meta.download_url) {
    const raw = await fetch(meta.download_url, { headers: { 'User-Agent': 'aivista-wb-api' } });
    if (!raw.ok) return { error: 'github', status: raw.status };
    text = await raw.text();
  }
  let value = null;
  if (text && text.trim()) value = JSON.parse(text);
  return { value, sha: meta.sha || null };
}

async function writeGithubFile(env, value, sha, message) {
  const body = {
    message: message || 'sync aivista data',
    content: utf8ToB64(JSON.stringify(value)),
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

async function handleLogin(request, env) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json(request, env, 400, { ok: false, error: '用户名或密码错误' });
  }
  const username = String((body && body.username) || '').trim();
  const password = String((body && body.password) || '');
  if (!username || !password) {
    return json(request, env, 401, { ok: false, error: '用户名或密码错误' });
  }
  if (!env.GITHUB_PAT || !env.SESSION_SECRET) {
    return json(request, env, 500, { ok: false, error: '服务未配置' });
  }
  const file = await readGithubFile(env);
  if (file.error) {
    return json(request, env, file.status === 404 ? 404 : 502, { ok: false, error: '无法读取云端数据' });
  }
  const users = (file.value && file.value.users) || {};
  const uid = findUidIn(users, username);
  const user = uid ? users[uid] : null;
  const ok = user ? await verifyPassword(user, password) : false;
  if (!ok) return json(request, env, 401, { ok: false, error: '用户名或密码错误' });
  const token = await signSession(
    { uid, role: user.role || '', exp: Date.now() + SESSION_TTL_MS },
    env.SESSION_SECRET
  );
  return json(request, env, 200, { ok: true, token, uid, value: file.value, sha: file.sha });
}

async function handleGetData(request, env) {
  const auth = await requireSession(request, env);
  if (auth.error) return auth.error;
  const file = await readGithubFile(env);
  if (file.error) {
    return json(request, env, file.status === 404 ? 404 : 502, { ok: false, error: '无法读取云端数据' });
  }
  return json(request, env, 200, { ok: true, value: file.value, sha: file.sha });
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
  if (!body || typeof body.value !== 'object' || body.value == null) {
    return json(request, env, 400, { ok: false, error: '请求格式错误' });
  }
  const wrote = await writeGithubFile(env, body.value, body.sha || null, body.message || '');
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
      return new Response(null, { status: 204, headers: corsHeaders(request, env) });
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
      return json(request, env, 404, { ok: false, error: 'not found' });
    } catch (e) {
      return json(request, env, 500, { ok: false, error: '服务异常' });
    }
  },
};
