# mm-admin

- 前端使用 React、TypeScript、Ant Design 和 Vite。按 `package.json` 中的版本使用 pnpm，提交依赖变更时同步更新 `pnpm-lock.yaml`。
- `pnpm dev` 启动开发服务，`pnpm build` 执行类型检查并输出到 `dist/`，`pnpm lint` 运行 Oxlint。
- `wrangler.jsonc` 配置 Cloudflare Workers 静态资源和 SPA 路由回退。修改发布配置后，先执行 `pnpm build`，再执行 `pnpm exec wrangler deploy --dry-run`。
