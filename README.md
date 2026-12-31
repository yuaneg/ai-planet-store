# AI 星球 · 独立品牌 AI 会员商城

将 16688 店铺（`S741393`）作为底层收款、担保交易与自动发货引擎，前端完全重塑为拥有独立品牌形象、原创封面视觉、结构化商品详情与营销落地页的现代官网商城。

## 核心特性

- **独立品牌官网与营销落地页**：顶部年末 9.5 折实时倒计时、高信任感首屏、四大 AI 生态快捷入口、四步极速交付说明、常见问题 FAQ。
- **重塑商品体系（14 款核心订阅与兑换码）**：
  - 完整覆盖 ChatGPT（4 款）、Gemini（3 款）、Grok（3 款）、Claude（4 款），自动剔除成品号/邮箱/接码类商品，保持品牌纯粹度。
  - 原创定制矢量封面卡片，告别原始店铺杂乱图标与违禁变形词。
  - 保留并结构化呈现真实的充值地区、适用账号门槛、前置步骤（如关闭 Google 支付资料 / 仅限白号）与 30 天质保边界。
  - 缺货商品（如当前 Claude 系列）自动禁用购买并标注「暂时缺货」。
- **内嵌 16688 结算弹窗 + 独立收银台兜底**：
  - 点击「立即购买」直接在当前站点弹出对应单品结算页（`https://www.16688.com.cn/goods/{goodsNo}`），用户不跳离品牌官网即可填写邮箱并选择支付宝/微信支付。
  - 右上角提供「打开独立收银页面」备用按钮，兼容移动端微信/支付宝拉起限制。
- **内嵌订单查询弹窗**：点击顶部「订单查询」即可直接查询卡密与发货说明（`https://www.16688.com.cn/order`）。
- **解耦货源映射架构**：所有自定义商品与 16688 商品编号（`goodsNo`）集中维护在 `src/data/catalog.ts`，未来更换供应商只需修改 `goodsNo`，前端设计、SEO 和文案全部保持不变。
- **内置 16688 Open API 库存同步脚本**：`scripts/sync-16688.mjs` 已按官方文档实现 HMAC-SHA256 签名。

## 线上部署信息

- **正式域名（HTTPS）**：https://aixingqiu.duckdns.org/
- **服务器静态目录**：`/var/www/ai-planet`
- **Nginx 配置文件**：`/etc/nginx/conf.d/aixingqiu.conf`
- **SSL 证书**：Let's Encrypt（Certbot 自动签发，已启用 `certbot-renew.timer` 自动续期）
- **后续更新发布**：修改商品或代码后，执行 `bash scripts/deploy.sh` 即可一键重新构建并部署。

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
