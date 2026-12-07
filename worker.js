// ===== 前端 HTML 页面（直接内嵌） =====
const FRONTEND_HTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>只有三天嗷！</title>
<!-- 新增的 SVG Favicon -->
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect x='4' y='6' width='24' height='30' rx='4' fill='%233b82f6'/%3E%3Cpath d='M18 6H4V20L18 6Z' fill='%232563eb'/%3E%3Crect x='10' y='14' width='12' height='2' rx='1' fill='%23ffffff' opacity='0.6'/%3E%3Crect x='10' y='20' width='8' height='2' rx='1' fill='%23ffffff' opacity='0.6'/%3E%3Cpath d='M28 16L30.5 21L36 23.5L30.5 26L28 31L25.5 26L20 23.5L25.5 21L28 16Z' fill='%23fbbf24' stroke='%23ffffff' stroke-width='1.5' stroke-linejoin='round'/%3E%3C/svg%3E">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:#f5f7fa;color:#1f2937;min-height:100vh;padding:40px 16px}
.container{max-width:720px;margin:0 auto}
.header{display:flex;align-items:center;gap:12px;margin-bottom:6px}
.logo{width:32px;height:32px;flex-shrink:0}
h1{font-size:22px;font-weight:600}
.sub{font-size:13px;color:#6b7280;margin:6px 0 24px}
.card{background:#fff;border-radius:12px;box-shadow:0 1px 3px rgba(0,0,0,.08);padding:20px;margin-bottom:16px}
.title{font-size:14px;font-weight:600;margin-bottom:12px}
label{display:block;font-size:13px;font-weight:500;color:#374151;margin-bottom:6px}
input{width:100%;max-width:100%;box-sizing:border-box;padding:10px 12px;font-size:14px;border:1px solid #d1d5db;border-radius:8px;outline:0}
input:focus{border-color:#3b82f6;box-shadow:0 0 0 3px rgba(59,130,246,.15)}
.hint{font-size:12px;color:#9ca3af;margin-top:4px}
#drop{border:2px dashed #cbd5e1;border-radius:10px;padding:28px 16px;text-align:center;cursor:pointer;background:#fafbfc;font-size:14px;color:#4b5563;transition:.15s}
#drop:hover,#drop.over{border-color:#3b82f6;background:#eff6ff}
#drop small{display:block;font-size:12px;color:#9ca3af;margin-top:4px}
#file{display:none}
button{display:inline-flex;align-items:center;justify-content:center;padding:10px 16px;font-size:14px;font-weight:500;border:0;border-radius:8px;cursor:pointer;background:#3b82f6;color:#fff}
button:hover{background:#2563eb}
button.s{background:#e5e7eb;color:#374151;padding:6px 10px;font-size:12px}
button.s:hover{background:#d1d5db}
button.d{background:#ef4444}
button.d:hover{background:#dc2626}
#prog{display:none;margin-top:12px}
#bar{height:8px;background:#e5e7eb;border-radius:4px;overflow:hidden}
#fill{height:100%;width:0;background:#3b82f6;transition:width .1s}
#pct{font-size:12px;color:#6b7280;margin-top:6px;text-align:right}
#msg{display:none;padding:12px 14px;border-radius:8px;font-size:13px;margin-top:14px;word-break:break-all}
#msg.ok{display:block;background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0}
#msg.err{display:block;background:#fef2f2;color:#991b1b;border:1px solid #fecaca}
#res{display:none;margin-top:14px;padding-top:14px;border-top:1px solid #f3f4f6}
.row{display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap}
.row input{flex:1;min-width:200px;font-family:ui-monospace,monospace;font-size:12px;background:#f9fafb;color:#374151}
.row a{display:flex;text-decoration:none}
.row button.s, .row button.d, .row a button { width:64px; padding:8px 0; font-size:12px; text-align:center; }

.files{display:flex;flex-direction:column;gap:8px}
.item{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid #e5e7eb;border-radius:8px;background:#fafbfc}
.info{flex:1;min-width:0}
.name{font-size:13px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.meta{font-size:11px;color:#9ca3af;margin-top:2px}
.meta.warn{color:#f59e0b}
.meta.exp{color:#ef4444}
.acts{display:flex;gap:6px;flex-shrink:0;align-items:center}
.acts button.s, .acts button.d { width:76px; padding:6px 0; font-size:12px; text-align:center; }
.acts a { display:flex; text-decoration:none; }

@media (max-width: 600px) {
  .row input { flex: 1 1 100%; min-width: 100%; margin-bottom: 4px; }
  .row a, .row > button { flex: 1; }
  .row button.s, .row button.d, .row a button { width: 100%; }

  .item { flex-direction: column; align-items: stretch; gap: 12px; }
  .info { width: 100%; }
  .acts { width: 100%; justify-content: space-between; }
  .acts > * { flex: 1; }
  .acts button.s, .acts button.d { width: 100%; }
}

.empty{text-align:center;padding:24px;color:#9ca3af;font-size:13px}
.head{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
</style>
</head>
<body>
<div class="container">
  <div class="header">
    <svg class="logo" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="6" width="24" height="30" rx="4" fill="#3b82f6" />
      <path d="M18 6H4V20L18 6Z" fill="#2563eb" />
      <rect x="10" y="14" width="12" height="2" rx="1" fill="#ffffff" opacity="0.6"/>
      <rect x="10" y="20" width="8" height="2" rx="1" fill="#ffffff" opacity="0.6"/>
      <path d="M28 16L30.5 21L36 23.5L30.5 26L28 31L25.5 26L20 23.5L25.5 21L28 16Z" fill="#fbbf24" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="round"/>
    </svg>
    <h1>只有三天嗷！</h1>
  </div>
  <p class="sub">支持 25MB 以下文件，上传后 3 天自动清除</p>

  <div class="card">
    <label for="key">鉴权密钥（AUTH_KEY）</label>
    <input type="password" id="key" placeholder="用于上传/删除的密钥">
    <div class="hint">仅上传和删除需要，下载和列表不需要</div>
  </div>

  <div class="card">
    <div class="title">上传文件</div>
    <div id="drop">点击选择文件，或拖拽文件到此处<small>最大 25MB · 3 天后自动删除</small><input type="file" id="file"></div>
    <div id="prog"><div id="bar"><div id="fill"></div></div><div id="pct">0%</div></div>
    <div id="msg"></div>
    <div id="res">
      <label>刚刚上传的文件</label>
      <div class="row">
        <input type="text" id="url" readonly>
        <button class="s" id="copy" type="button">复制</button>
        <a id="dl"><button class="s" type="button">下载</button></a>
        <button class="d" id="del" type="button">删除</button>
      </div>
    </div>
  </div>

  <div class="card">
    <div class="head"><div class="title" style="margin:0">已上传文件（3 天内有效）</div><button class="s" id="refresh" type="button">刷新</button></div>
    <div id="list"><div class="empty">加载中...</div></div>
  </div>
</div>

<script>
(function () {
  const MAX = 25 * 1024 * 1024, TTL = 3 * 864e5, $ = id => document.getElementById(id);
  const keyInput = $('key');
  keyInput.value = localStorage.getItem('auth_key') || '';
  keyInput.oninput = () => localStorage.setItem('auth_key', keyInput.value.trim());

  const fileUrl = k => location.origin + '/d/' + encodeURIComponent(k);
  const authHeaders = () => ({ 'X-Auth-Key': keyInput.value.trim() });
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const formatSize = b => b < 1024 ? b + ' B' : b < 1048576 ? (b / 1024).toFixed(1) + ' KB' : (b / 1048576).toFixed(2) + ' MB';
  const formatTime = t => new Date(t).toLocaleString('zh-CN', { hour12: false });

  function generateShortCode() {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const symbols = '!@#$%^&*_+-=';
    let code = '';
    for (let i = 0; i < 8; i++) code += chars.charAt(Math.floor(Math.random() * chars.length));
    if (Math.random() < 0.5) {
      const sym = symbols.charAt(Math.floor(Math.random() * symbols.length));
      const pos = Math.floor(Math.random() * 7);
      code = code.slice(0, pos) + sym + code.slice(pos + 1);
    }
    return code;
  }

  function remain(e) {
    const ms = e - Date.now();
    if (ms <= 0) return '已过期';
    const h = Math.floor(ms / 36e5);
    return h >= 24 ? '剩余 ' + Math.floor(h / 24) + ' 天 ' + (h % 24) + ' 小时' : '剩余 ' + h + ' 小时 ' + Math.floor(ms % 36e5 / 6e4) + ' 分钟';
  }
  function msg(t, c) { const m = $('msg'); m.textContent = t; m.className = c; }

  async function load() {
    const el = $('list');
    try {
      const files = await (await fetch('/api/list')).json();
      el.innerHTML = files.length ? '<div class="files">' + files.sort((a, b) => b.time - a.time).map(f => {
        const e = f.expire || f.time + TTL, r = remain(e), n = f.name || f.key;
        const cls = r === '已过期' ? 'exp' : r.indexOf('小时') > -1 ? 'warn' : '';
        return '<div class="item"><div class="info">' +
          '<div class="name" title="' + esc(f.name) + '">' + esc(n) + '</div>' +
          '<div class="meta">' + formatSize(f.size) + '</div>' +
          '<div class="meta">上传：' + formatTime(f.time) + ' · 过期：' + formatTime(e) + '</div>' +
          '<div class="meta ' + cls + '">' + r + '</div></div>' +
          '<div class="acts">' +
            '<a href="' + fileUrl(f.key) + '" download="' + esc(n) + '"><button class="s" type="button">下载</button></a>' +
            '<button class="s" data-copy="' + esc(f.key) + '" type="button">复制链接</button>' +
            '<button class="d" data-del="' + esc(f.key) + '" data-name="' + esc(n) + '" type="button">删除</button>' +
          '</div></div>';
      }).join('') + '</div>' : '<div class="empty">暂无文件</div>';
    } catch (e) {
      el.innerHTML = '<div class="empty">加载失败：' + esc(e.message) + '</div>';
    }
  }

  $('list').onclick = async ev => {
    const btn = ev.target.closest('button');
    if (!btn) return;
    const cp = btn.dataset.copy, dl = btn.dataset.del;
    if (cp) {
      const u = fileUrl(cp);
      try { await navigator.clipboard.writeText(u); } catch (e) { prompt('复制链接：', u); }
      btn.textContent = '已复制';
      setTimeout(() => { btn.textContent = '复制链接'; }, 1500);
    } else if (dl) {
      if (!keyInput.value.trim()) return alert('请先填写鉴权密钥');
      if (!confirm('确定删除 ' + btn.dataset.name + ' 吗？')) return;
      const r = await fetch(location.origin + '/' + encodeURIComponent(dl), { method: 'DELETE', headers: authHeaders() });
      if (r.ok) load(); else alert('删除失败：' + await r.text());
    }
  };

  function upload(file) {
    $('res').style.display = 'none';
    $('res').dataset.key = '';
    msg('', '');
    if (!keyInput.value.trim()) return msg('请先填写鉴权密钥', 'err');
    if (file.size > MAX) return msg('文件超过 25MB，无法上传', 'err');

    const key = generateShortCode();
    const url = location.origin + '/' + encodeURIComponent(key);
    const xhr = new XMLHttpRequest();
    xhr.open('PUT', url, true);
    xhr.setRequestHeader('X-Auth-Key', keyInput.value.trim());
    xhr.setRequestHeader('X-File-Name', encodeURIComponent(file.name));
    xhr.setRequestHeader('X-File-Size', file.size);

    $('prog').style.display = 'block';
    $('fill').style.width = '0%';
    $('pct').textContent = '0%';
    xhr.upload.onprogress = e => {
      if (!e.lengthComputable) return;
      const p = Math.round(e.loaded / e.total * 100);
      $('fill').style.width = p + '%';
      $('pct').textContent = p + '%';
    };
    xhr.onload = () => {
      $('prog').style.display = 'none';
      if (xhr.status >= 200 && xhr.status < 300) {
        const u = fileUrl(key);
        $('url').value = u;
        $('dl').href = u;
        $('dl').download = file.name;
        $('res').dataset.key = key;
        $('res').style.display = 'block';
        msg('上传成功（3 天后自动删除）', 'ok');
        load();
      } else {
        msg('上传失败：' + (xhr.responseText || 'HTTP ' + xhr.status), 'err');
      }
    };
    xhr.onerror = () => { $('prog').style.display = 'none'; msg('上传失败：网络错误', 'err'); };
    xhr.send(file);
  }

  const dz = $('drop'), fi = $('file');
  dz.onclick = () => fi.click();
  fi.onchange = () => { if (fi.files[0]) { upload(fi.files[0]); fi.value = ''; } };
  dz.ondragover = e => { e.preventDefault(); dz.classList.add('over'); };
  dz.ondragleave = () => dz.classList.remove('over');
  dz.ondrop = e => { e.preventDefault(); dz.classList.remove('over'); const f = e.dataTransfer.files[0]; if (f) upload(f); };

  $('copy').onclick = async () => {
    const v = $('url').value;
    if (!v) return;
    try { await navigator.clipboard.writeText(v); } catch (e) { $('url').select(); document.execCommand('copy'); }
    msg('链接已复制', 'ok');
  };

  $('del').onclick = async () => {
    const k = $('res').dataset.key;
    if (!keyInput.value.trim() || !k) return msg('无法删除：缺少密钥或文件信息', 'err');
    if (!confirm('确定删除刚上传的文件吗？')) return;
    const r = await fetch(location.origin + '/' + encodeURIComponent(k), { method: 'DELETE', headers: authHeaders() });
    if (r.ok) { msg('已删除', 'ok'); $('res').style.display = 'none'; $('res').dataset.key = ''; load(); }
    else msg('删除失败：' + await r.text(), 'err');
  };

  $('refresh').onclick = load;
  load();
})();
</script>
</body>
</html>`;

// ===== Worker 后端逻辑 =====
const INDEX_KEY = '__file_index__';
const MAX_SIZE = 25 * 1024 * 1024;
const TTL = 3 * 24 * 60 * 60;
const CORS = { 'Access-Control-Allow-Origin': '*' };
const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { 'Content-Type': 'application/json', ...CORS } });

async function getIndex(env) {
  try {
    const arr = JSON.parse(await env.KV.get(INDEX_KEY) || '[]');
    return Array.isArray(arr) ? arr.filter(f => f.expire > Date.now()) : [];
  } catch { return []; }
}
const saveIndex = (env, arr) => env.KV.put(INDEX_KEY, JSON.stringify(arr), { expirationTtl: TTL });

export default {
  async fetch(request, env) {
    const url = new URL(request.url), path = url.pathname, method = request.method;

    if (method === 'OPTIONS') {
      return new Response(null, { headers: {
        ...CORS,
        'Access-Control-Allow-Methods': 'GET, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, X-Auth-Key, X-File-Name, X-File-Size',
      }});
    }
    if (path === '/' && method === 'GET') {
      return new Response(FRONTEND_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    }
    if (path === '/api/list' && method === 'GET') return json(await getIndex(env));

    if (method === 'GET' && path.startsWith('/d/')) {
      let key = '';
      try { key = decodeURIComponent(path.slice(3)); } catch { return new Response('Invalid key', { status: 400 }); }
      
      const list = await getIndex(env);
      const meta = list.find(f => f.key === key);
      if (!meta) return new Response('File not found or expired', { status: 404 });

      const value = await env.KV.get(meta.key, { type: 'arrayBuffer' });
      if (!value) return new Response('File data missing', { status: 404 });

      return new Response(value, {
        headers: {
          ...CORS,
          'Content-Type': 'application/octet-stream',
          'Content-Disposition': "attachment; filename*=UTF-8''" + encodeURIComponent(meta.name || meta.key),
        },
      });
    }

    let key;
    try { key = decodeURIComponent(path.slice(1)); } catch { key = path.slice(1); }

    if (method === 'PUT' || method === 'DELETE') {
      if (request.headers.get('X-Auth-Key') !== env.AUTH_KEY) return new Response('Unauthorized', { status: 401 });
      if (!key) return new Response('Missing file key', { status: 400 });
    }

    if (method === 'PUT') {
      if (+request.headers.get('Content-Length') > MAX_SIZE) return new Response('File too large. Max 25MB.', { status: 413 });
      const body = await request.arrayBuffer();
      if (body.byteLength > MAX_SIZE) return new Response('File too large. Max 25MB.', { status: 413 });
      await env.KV.put(key, body, { expirationTtl: TTL });

      const now = Date.now();
      let name = key;
      try { name = decodeURIComponent(request.headers.get('X-File-Name') || '') || key; } catch {}
      const list = await getIndex(env);
      list.push({ key, name, size: body.byteLength, time: now, expire: now + TTL * 1000 });
      await saveIndex(env, list);
      return json({ success: true, key, url: url.origin + '/d/' + encodeURIComponent(key) });
    }

    if (method === 'DELETE') {
      await env.KV.delete(key);
      await saveIndex(env, (await getIndex(env)).filter(f => f.key !== key));
      return json({ success: true });
    }

    return new Response('Method Not Allowed', { status: 405 });
  },
};