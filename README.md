# 📂 只有三天嗷！(Only 3 Days)

一个基于 Cloudflare Workers + KV 构建的极简临时文件分享工具。单文件代码（前后端一体），无需服务器，部署即用。

支持最大 25MB 的文件，上传后 **3 天自动过期清除**。界面清爽，适配移动端，生成的下载链接极致简短。

## ✨ 功能特性

- **极简链接**：告别冗长的文件名拼接，自动生成 8 位短码（如 `/d/aB3!xY9z`）。
- **自动过期**：基于 Cloudflare KV 的 TTL 特性，文件上传 3 天后自动销毁，释放空间。
- **密钥保护**：上传和删除操作需要验证 `AUTH_KEY`，防止被恶意利用；下载和查看列表无需密钥。
- **丝滑上传**：支持点击/拖拽上传，实时显示进度条。
- **响应式设计**：PC 端与移动端完美适配，自带精致 SVG Logo 与 Favicon。
- **单文件部署**：前端 HTML、CSS、JS 全部内嵌在 Worker 中，无需搭建对象存储或配置静态托管。

## 🚀 部署指南

只需几步即可拥有你自己的文件分享站：

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)。
2. 进入 **Workers & Pages**，点击 **创建应用程序** -> **创建 Worker**。
3. 将本项目提供的完整代码复制并粘贴到 Worker 的代码编辑器中，点击 **部署**。
4. **配置环境变量**：
   - 返回 Worker 设置，进入 **设置 (Settings)** -> **变量 (Variables)**。
   - 添加一个环境变量，名称为 `AUTH_KEY`，值设置为你自己的高强度密码（用于上传和删除鉴权）。
5. **绑定 KV 命名空间**：
   - 在 **设置 (Settings)** -> **变量 (Variables)** -> **KV 命名空间绑定 (KV Namespace Bindings)** 中。
   - 变量名称填入 `KV`（必须大写）。
   - 选择一个现有的 KV 命名空间，或者去创建一个新的并绑定。
6. **重新部署**（如有需要）：完成绑定后，建议重新点击一次 Deploy 以确保配置生效。

## 🛠️ 使用方法

### 网页端操作
直接访问你的 Worker 域名（例如 `https://tempfiles.your-name.workers.dev`）。
- **上传**：输入 `AUTH_KEY`，将文件拖拽至虚线框内即可。
- **下载**：任何人点击“复制链接”或“下载”按钮即可获取文件。
- **删除**：输入 `AUTH_KEY` 后，可随时手动删除已上传的文件。

### 命令行 (CURL) 调用
如果你更喜欢用命令行，也可以直接通过 API 交互：

**上传文件：**
```bash
curl -X PUT "https://你的域名/自定义或随机短码" \
  -H "X-Auth-Key: 你的AUTH_KEY密码" \
  -H "X-File-Name: $(echo -n '测试文件.txt' | jq -sRr @uri)" \
  --data-binary "@/path/to/your/file.txt"
```
## ✨ 效果演示
<img width="816" height="858" alt="图片" src="https://github.com/user-attachments/assets/2cb4b10a-34ed-4038-ae95-01fc0729c761" />
