# AI 星球 · AI 会员套餐选购指南

[进入商城查看套餐和起购价](https://aixingqiu.pages.dev/?utm_source=github&utm_medium=referral&utm_campaign=readme)

已经取消续订，能立即充值吗？兑换码能跨区使用吗？先按账号状态和付款地区筛选，再比较价格。

| 选购指南 | 下单前核对 |
| --- | --- |
| [ChatGPT Plus 与 Pro](https://aixingqiu.pages.dev/chatgpt/?utm_source=github&utm_medium=referral) | 是否已恢复 Free 个人账号，所选档位是否正确 |
| [Gemini Pro 与 Ultra](https://aixingqiu.pages.dev/gemini/?utm_source=github&utm_medium=referral) | 当前会员状态、试用记录及付款资料要求 |
| [Grok 月卡与兑换码](https://aixingqiu.pages.dev/grok/?utm_source=github&utm_medium=referral) | 付款地区、现有订阅到期时间 |
| [Claude 直充与兑换码](https://aixingqiu.pages.dev/claude/?utm_source=github&utm_medium=referral) | 交付方式、兑换地区及库存 |

AI 星球是第三方商城。价格和库存为快照，付款前请核对 16688 结算页的数量、实付金额及售后条件。请勿在公开 Issue 中发送订单号、密码或验证码。

## 网站部署

商城使用 React、TypeScript 与 Vite。构建时生成四个静态指南、站点地图和抓取说明。生产站点由 Cloudflare Pages 手动上传 dist 目录内容部署，需保留 public 下的网站验证文件和首页验证标记。

## 本地启动与构建

```bash
# 安装依赖
pnpm install

# 本地开发预览
pnpm dev

# 生产构建（输出 dist/ 可直接部署到 Vercel / Cloudflare Pages / 任意静态服务器）
pnpm build
```

## 同步 16688 Open API 库存（可选）

```bash
APP_ID="你的app_id" APP_SECRET="你的app_secret" pnpm run sync:16688
```
