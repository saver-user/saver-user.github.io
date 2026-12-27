# 郑梓豪 · 个人接单作品集与在线估价主页

纯静态 HTML / CSS / JS 项目，零外部构建依赖，直接双击 `index.html` 即可本地预览，推到 GitHub Pages 或 Vercel 即可在 3 分钟内免费拥有一个可发给甲方的个人接单官网。

## 3 分钟免费上线到 GitHub Pages

1. 在 GitHub（`github.com/saver-user`）新建公开仓库，例如 `saver-user.github.io`（可直接获得 `https://saver-user.github.io` 短网址，发 V2EX / 电鸭 / 小红书极佳）。
2. 在本目录打开终端执行：

```bash
git init
git add index.html styles.css app.js assets README.md
git commit -m "feat: freelance AI & full-stack portfolio"
git branch -M main
git remote add origin https://github.com/saver-user/saver-user.github.io.git
git push -u origin main
```

3. 打开仓库 `Settings -> Pages -> Source` 选择 `Deploy from a branch` (`main` / `/root`)，等待 1 分钟即可访问。

## 或者直接拖入 Cloudflare Pages / Vercel

直接将本文件夹（忽略 `.taste-skill` 临时目录）导入 Vercel 或 Cloudflare Pages，框架选 `Other`，构建命令留空，输出目录填 `.`，即可自动 HTTPS 部署。
