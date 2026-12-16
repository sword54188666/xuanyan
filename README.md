# 玄言 · Ethan 的小站

xuanyan.loc.cc 的源码。基于开源项目 [leleo-home-page](https://github.com/leleo886/leleo-home-page)（MIT）定制：Vue + Vuetify。

## 部署

GitHub `main` 分支 → Cloudflare Workers Builds 自动部署：
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- 静态资源目录：`./dist`（见 wrangler.jsonc）

## 改内容

改 `src/config.js`（标题、标签、打字机、项目卡片等），提交后自动上线。
