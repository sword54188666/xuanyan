# 玄言 · Ethan 的小站

Ethan 的个人网站，线上地址：https://xuanyan.loc.cc

## 结构

- `public/index.html` — 网站首页（单文件，图片已内嵌）
- `wrangler.jsonc` — Cloudflare Workers 部署配置

## 部署

本仓库已连接 Cloudflare Workers Builds：向 `main` 分支提交（push）后，
Cloudflare 会自动构建并部署到 xuanyan.loc.cc，无需手动上传。

- 构建命令：留空（纯静态页面）
- 部署命令：`npx wrangler deploy`

## 更新网站

修改 `public/index.html` 后提交到 `main` 分支即可，几十秒后线上生效。
