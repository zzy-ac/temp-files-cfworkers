// ===== 前端 HTML（极致压缩版） =====
const HTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>只有三天嗷！</title>
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect x='4' y='6' width='24' height='30' rx='4' fill='%233b82f6'/%3E%3Cpath d='M18 6H4V20L18 6Z' fill='%232563eb'/%3E%3Crect x='10' y='14' width='12' height='2' rx='1' fill='%23fff' opacity='.6'/%3E%3Crect x='10' y='20' width='8' height='2' rx='1' fill='%23fff' opacity='.6'/%3E%3Cpath d='M28 16L30.5 21L36 23.5L30.5 26L28 31L25.5 26L20 23.5L25.5 21L28 16Z' fill='%23fbbf24' stroke='%23fff' stroke-width='1.5' stroke-linejoin='round'/%3E%3C/svg%3E">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:#f5f7fa;color:#1f2937;min-height:100vh;padding:40px 16px}
.box{max-width:720px;margin:0 auto}
.hd{display:flex;align-items:center;gap:12px;margin-bottom:6px}
.hd svg{width:32px;height:32px;flex-shrink:0}
h1{font-size:22px;font-weight:600}
.sub{font-size:13px;color:#6b7280;margin:6px 0 24px}
.card{background:#fff;border-radius:12px;box-shadow:0 1px 3px rgba(0,0,0,.08);padding:20px;margin-bottom:16px}
.tt{font-size:14px;font-weight:600;margin-bottom:12px}
label{display:block;font-size:13px;font-weight:500;color:#374151;margin-bottom:6px}
input{width:100%;padding:10px 12px;font-size:14px;border:1px solid #d1d5db;border-radius:8px;outline:0}
input:focus{border-color:#3b82f6;box-shadow:0 0 0 3px rgba(59,130,246,.15)}
.hint{font-size:12px;color:#9ca3af;margin-top:4px}
#drop{border:2px dashed #cbd5e1;border-radius:10px;padding:28px 16px;text-align:center;cursor:pointer;background:#fafbfc;font-size:14px;color:#4b5563;transition:.15s}
#drop:hover,#drop.over{border-color:#3b82f6;background:#eff6ff}
#drop small{display:block;font-size:12px;color:#9ca3af;margin-top:4px}
#file{display:none}
button,a.btn{display:inline-flex;align-items:center;justify-content:center;padding:10px 16px;font-size:14px;font-weight:500;border:0;border-radius:8px;cursor:pointer;background:#3b82f6;color:#fff;text-decoration:none}
button:hover,a.btn:hover{background:#2563eb}
.s{background:#e5e7eb;color:#374151!important;padding:6px 10px;font-size:12px;border:0;cursor:pointer;border-radius:8px}
.s:hover{background:#d1d5db}
.d{background:#ef4444;color:#fff;padding:6px 10px;font-size:12px;border:0;cursor:pointer;border-radius:8px}
.d:hover{background:#dc2626}
#prog{display:none;margin-top:12px}
#bar{height:8px;background:#e5e7eb;border-radius:4px;overflow:hidden}
#fill{height:100%;width:0;background:#3b82f6;transition:width .1s}
#pct{font-size:12px;color:#6b7280;margin-top:6px;text-align:right}
#msg{display:none;padding:12px 14px;border-radius:8px;font-size:13px;margin-top:14px;word-break:break-all}
#msg.ok{display:block;background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0}
#msg.err{display:block;background:#fef2f2;color:#991b1b;border:1px solid #fecaca}
#res{display:none;margin-top:14px;padding-top:14px;border-top:1px solid #f3f4f6}
.row{display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap}
.row input{flex:1;min-width:200px;font-family:monospace;font-size:12px;background:#f9fafb}
.row a{display:inline-flex;text-decoration:none}
.row button,.row a button{width:64px;padding:8px 0}
.files{display:flex;flex-direction:column;gap:8px}
.item{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid #e5e7eb;border-radius:8px;background:#fafbfc}
.info{flex:1;min-width:0}
.name{font-size:13px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.meta{font-size:11px;color:#9ca3af;margin-top:2px}
.warn{color:#f59e0b!important}
.exp{color:#ef4444!important}
.acts{display:flex;gap:6px;flex-shrink:0;align-items:center}
.acts button{width:76px;padding:6px 0;font-size:12px;border:0;cursor:pointer;border-radius:8px}
.acts a{display:inline-flex;text-decoration:none}
.empty{text-align:center;padding:24px;color:#9ca3af;font-size:13px}
.head{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
@media(max-width:600px){
  .row input{flex:1 1 100%;min-width:100%;margin-bottom:4px}
  .row a,.row>button{flex:1}
  .row button,.row a button{width:100%}
  .item{flex-direction:column;align-items:stretch;gap:12px}
  .info{width:100%}
  .acts{width:100%;justify-content:space-between}
  .acts>*{flex:1}
  .acts button{width:100%}
}
</style>
</head>
<body>
<div class="box">
  <div class="hd">
    <svg viewBox="0 0 40 40" fill="none"><rect x="4" y="6" width="24" height="30" rx="4" fill="#3b82f6"/><path d="M18 6H4V20L18 6Z" fill="#2563eb"/><rect x="10" y="14" width="12" height="2" rx="1" fill="#fff" opacity=".6"/><rect x="10" y="20" width="8" height="2" rx="1" fill="#fff" opacity=".6"/><path d="M28 16L30.5 21L36 23.5L30.5 26L28 31L25.5 26L20 23.5L25.5 21L28 16Z" fill="#fbbf24" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>
    <h1>只有三天嗷！</h1>
  </div>
  <p class="sub">支持 25MB 以下文件，上传后 3 天自动清除</p>

  <div class="card">
    <label for="key">鉴权密钥（AUTH_KEY）</label>
    <input type="password" id="key" placeholder="用于上传/删除的密钥">
    <div class="hint">仅上传和删除需要，下载和列表不需要</div>
  </div>

  <div class="card">
    <div class="tt">上传文件</div>
    <div id="drop">点击选择文件，或拖拽文件到此处<small>最大 25MB · 3 天后自动删除</small><input type="file" id="file"></div>
    <div id="prog"><div id="bar"><div id="fill"></div></div><div id="pct">0%</div></div>
    <div id="msg"></div>
    <div id="res">
      <label>刚刚上传的文件</label>
      <div class="row">
        <input type="text" id="url" readonly>
        <button class="s" id="copy">复制</button>
        <a id="dl"><button class="s">下载</button></a>
        <button class="d" id="del">删除</button>
      </div>
    </div>
  </div>

  <div class="card">
    <div class="head"><div class="tt" style="margin:0">已上传文件（3 天内有效）</div><button class="s" id="refresh">刷新</button></div>
    <div id="list"><div class="empty">加载中...</div></div>
  </div>
</div>

<script>
(function () {
  var MAX = 26214400, TTL = 259200000, $ = function(id) { return document.getElementById(id); };
  var key = $('key');
  key.value = localStorage.getItem('auth_key') || '';
  key.oninput = function() { localStorage.setItem('auth_key', key.value.trim()); };

  function req(method, url, hdrs, body, cb) {
    var x = new XMLHttpRequest();
    x.open(method, url, true);
    for (var k in hdrs) x.setRequestHeader(k, hdrs[k]);
    x.onreadystatechange = function() {
      if (x.readyState === 4) cb(x.status, x.responseText);
    };
    x.send(body);
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function(c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function sz(b) { return b < 1024 ? b + ' B' : b < 1048576 ? (b/1024).toFixed(1) + ' KB' : (b/1048576).toFixed(2) + ' MB'; }
  function tm(t) { 
    var d = new Date(t), p = function(n){return n<10?'0'+n:n}; 
    return d.getFullYear()+'/'+p(d.getMonth()+1)+'/'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes()); 
  }
  function gen() {
    var c='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', s='!@#$%^&*_+-=', r='', i;
    for(i=0;i<8;i++) r+=c.charAt(Math.floor(Math.random()*c.length));
    if(Math.random()<0.5) {
      i=Math.floor(Math.random()*7); 
      r=r.slice(0,i)+s.charAt(Math.floor(Math.random()*s.length))+r.slice(i+1);
    }
    return r;
  }
  function rem(e) {
    var ms = e - new Date().getTime();
    if (ms <= 0) return '已过期';
    var h = Math.floor(ms/3600000);
    return h >= 24 ? '剩余 ' + Math.floor(h/24) + ' 天 ' + (h%24) + ' 小时' : '剩余 ' + h + ' 小时 ' + Math.floor((ms%3600000)/60000) + ' 分钟';
  }
  function msg(t, c) { $('msg').textContent = t; $('msg').className = c; }
  function u(k) { return location.origin + '/d/' + encodeURIComponent(k); }

  function load() {
    req('GET', '/api/list', {}, null, function(st, res) {
      var el = $('list');
      if (st < 200 || st >= 300) return el.innerHTML = '<div class="empty">加载失败</div>';
      try {
        var f = JSON.parse(res);
        if (!f.length) return el.innerHTML = '<div class="empty">暂无文件</div>';
        f.sort(function(a,b){return b.time-a.time});
        var h = '<div class="files">';
        for (var i=0; i<f.length; i++) {
          var e = f[i].expire || f[i].time + TTL, r = rem(e), n = esc(f[i].name || f[i].key);
          var cls = r === '已过期' ? 'exp' : r.indexOf('小时') > -1 ? 'warn' : '';
          h += '<div class="item"><div class="info"><div class="name" title="'+n+'">'+n+'</div>' +
               '<div class="meta">'+sz(f[i].size)+'</div>' +
               '<div class="meta">上传：'+tm(f[i].time)+' · 过期：'+tm(e)+'</div>' +
               '<div class="meta '+cls+'">'+r+'</div></div><div class="acts">' +
               '<a href="'+u(f[i].key)+'" download="'+n+'"><button class="s">下载</button></a>' +
               '<button class="s" data-copy="'+f[i].key+'">复制链接</button>' +
               '<button class="d" data-del="'+f[i].key+'" data-name="'+n+'">删除</button></div></div>';
        }
        el.innerHTML = h + '</div>';
      } catch(e) { el.innerHTML = '<div class="empty">数据异常</div>'; }
    });
  }

  $('list').onclick = function(ev) {
    var t = ev.target; if (t.tagName !== 'BUTTON') return;
    var cp = t.getAttribute('data-copy'), dl = t.getAttribute('data-del');
    if (cp) {
      var url = u(cp);
      try { var ta = document.createElement("textarea"); ta.value = url; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); }
      catch(e) { prompt('复制链接：', url); }
      t.textContent = '已复制'; setTimeout(function(){ t.textContent = '复制链接'; }, 1500);
    } else if (dl) {
      if (!key.value.trim()) return alert('请输入密钥');
      if (!confirm('确定删除 ' + t.getAttribute('data-name') + ' 吗？')) return;
      req('DELETE', location.origin + '/' + encodeURIComponent(dl), {'X-Auth-Key': key.value.trim()}, null, function(st) {
        if (st >= 200 && st < 300) load(); else alert('删除失败');
      });
    }
  };

  function upload(file) {
    $('res').style.display = 'none'; msg('', '');
    if (!key.value.trim()) return msg('请先填写鉴权密钥', 'err');
    if (file.size > MAX) return msg('文件超过 25MB', 'err');

    var k = gen(), url = location.origin + '/' + encodeURIComponent(k);
    var xhr = new XMLHttpRequest();
    xhr.open('PUT', url, true);
    xhr.setRequestHeader('X-Auth-Key', key.value.trim());
    xhr.setRequestHeader('X-File-Name', encodeURIComponent(file.name));
    xhr.setRequestHeader('X-File-Size', file.size);

    $('prog').style.display = 'block'; $('fill').style.width = '0%'; $('pct').textContent = '0%';
    xhr.upload.onprogress = function(e) {
      if (!e.lengthComputable) return;
      var p = Math.round(e.loaded / e.total * 100);
      $('fill').style.width = p + '%'; $('pct').textContent = p + '%';
    };
    xhr.onreadystatechange = function() {
      if (xhr.readyState === 4) {
        $('prog').style.display = 'none';
        if (xhr.status >= 200 && xhr.status < 300) {
          $('url').value = u(k); $('dl').href = u(k); $('dl').setAttribute('download', file.name);
          $('res').setAttribute('data-key', k); $('res').style.display = 'block';
          msg('上传成功（3 天后自动删除）', 'ok'); load();
        } else {
          msg('上传失败：' + (xhr.responseText || xhr.status), 'err');
        }
      }
    };
    xhr.onerror = function() { $('prog').style.display = 'none'; msg('上传失败：网络错误', 'err'); };
    xhr.send(file);
  }

  var dz = $('drop'), fi = $('file');
  dz.onclick = function() { fi.click(); };
  fi.onchange = function() { if (fi.files[0]) { upload(fi.files[0]); fi.value = ''; } };
  dz.ondragover = function(e) { e.preventDefault(); dz.classList.add('over'); };
  dz.ondragleave = function() { dz.classList.remove('over'); };
  dz.ondrop = function(e) { e.preventDefault(); dz.classList.remove('over'); var f = e.dataTransfer.files[0]; if (f) upload(f); };

  $('copy').onclick = function() {
    var v = $('url').value; if (!v) return;
    try { var ta = document.createElement("textarea"); ta.value = v; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); }
    catch(e) { $('url').select(); document.execCommand('copy'); }
    msg('链接已复制', 'ok');
  };

  $('del').onclick = function() {
    var k = $('res').getAttribute('data-key');
    if (!key.value.trim() || !k) return msg('无法删除', 'err');
    if (!confirm('确定删除刚上传的文件吗？')) return;
    req('DELETE', location.origin + '/' + encodeURIComponent(k), {'X-Auth-Key': key.value.trim()}, null, function(st) {
      if (st >= 200 && st < 300) { msg('已删除', 'ok'); $('res').style.display = 'none'; load(); }
      else msg('删除失败', 'err');
    });
  };

  $('refresh').onclick = load;
  load();
})();
</script>
</body>
</html>`;

// ===== Worker 后端逻辑 =====
const IDX = '__file_index__', MAX = 26214400, TTL = 259200, CORS = { 'Access-Control-Allow-Origin': '*' };
const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { 'Content-Type': 'application/json', ...CORS } });

async function getIdx(env) {
  try {
    const r = JSON.parse(await env.KV.get(IDX) || '[]');
    return Array.isArray(r) ? r.filter(f => f.expire > Date.now()) : [];
  } catch { return []; }
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url), path = url.pathname, m = req.method;

    if (m === 'OPTIONS') return new Response(null, { headers: { ...CORS, 'Access-Control-Allow-Methods': 'GET,PUT,DELETE,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type,X-Auth-Key,X-File-Name,X-File-Size' } });
    if (path === '/' && m === 'GET') return new Response(HTML, { headers: { 'Content-Type': 'text/html;charset=utf-8' } });
    if (path === '/api/list' && m === 'GET') return json(await getIdx(env));

    const isDl = m === 'GET' && path.startsWith('/d/');
    const key = decodeURIComponent(path.slice(isDl ? 3 : 1));

    if (isDl) {
      const meta = (await getIdx(env)).find(f => f.key === key);
      if (!meta) return new Response('File not found or expired', { status: 404 });
      const val = await env.KV.get(meta.key, { type: 'arrayBuffer' });
      if (!val) return new Response('File missing', { status: 404 });
      return new Response(val, { headers: { ...CORS, 'Content-Type': 'application/octet-stream', 'Content-Disposition': 'attachment; filename="' + encodeURIComponent(meta.name) + '"' } });
    }

    if (m === 'PUT' || m === 'DELETE') {
      if (req.headers.get('X-Auth-Key') !== env.AUTH_KEY) return new Response('Unauthorized', { status: 401 });
      if (!key) return new Response('Missing key', { status: 400 });

      if (m === 'PUT') {
        const len = +req.headers.get('Content-Length');
        if (len > MAX) return new Response('File too large', { status: 413 });
        const body = await req.arrayBuffer();
        if (body.byteLength > MAX) return new Response('File too large', { status: 413 });
        
        await env.KV.put(key, body, { expirationTtl: TTL });
        const list = await getIdx(env);
        let name = key; try { name = decodeURIComponent(req.headers.get('X-File-Name') || '') || key; } catch {}
        
        list.push({ key, name, size: body.byteLength, time: Date.now(), expire: Date.now() + TTL * 1000 });
        await env.KV.put(IDX, JSON.stringify(list), { expirationTtl: TTL });
        return json({ success: true, key, url: url.origin + '/d/' + encodeURIComponent(key) });
      }

      if (m === 'DELETE') {
        await env.KV.delete(key);
        await env.KV.put(IDX, JSON.stringify((await getIdx(env)).filter(f => f.key !== key)), { expirationTtl: TTL });
        return json({ success: true });
      }
    }
    return new Response('Not Allowed', { status: 405 });
  }
};
