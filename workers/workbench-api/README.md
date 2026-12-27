# AIVISTA workbench API

1. `cd workers/workbench-api && npx wrangler secret put GITHUB_PAT`
2. `npx wrangler secret put SESSION_SECRET`（至少 32 位随机字符串）
3. `npx wrangler deploy`
4. 确认 `GET https://aivista-wb-api.zhangcreates.workers.dev/api/health` 返回 `{ "ok": true }`
5. 工作台用姓名 + 密码登录，浏览器不再保存 GitHub PAT
