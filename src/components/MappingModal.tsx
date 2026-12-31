import { useEffect } from 'react'
import { Code2, ExternalLink, Layers, Terminal, X } from 'lucide-react'
import {
  BRAND_META,
  getCheckoutUrl,
  PRODUCTS,
  STORE_CONFIG,
} from '../data/catalog'

export function MappingModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="商品映射与供应链配置"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-900/10">
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-950 px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300 ring-1 ring-indigo-400/30">
              <Layers className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold sm:text-base">
                品牌商品 ↔ 16688 货源映射架构（店主后台视角）
              </h3>
              <p className="text-xs text-slate-400">
                更换供应商时仅需修改 src/data/catalog.ts 中的 goodsNo，前端品牌页、文案与 SEO 链接完全不变
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label="关闭"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600">
              <div className="flex items-center gap-1.5 font-semibold text-slate-900 mb-1">
                <Code2 className="h-3.5 w-3.5 text-blue-600" />
                配置文件位置
              </div>
              <code className="font-mono text-[11px] text-blue-700">
                src/data/catalog.ts
              </code>
              <p className="mt-1">
                当前已收录全店 {PRODUCTS.length} 款商品（覆盖 OpenAI / Gemini / Grok / Claude / 成品号 / 邮箱 / 验证码共 7 大分类）。
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600">
              <div className="flex items-center gap-1.5 font-semibold text-slate-900 mb-1">
                <Terminal className="h-3.5 w-3.5 text-emerald-600" />
                16688 Open API 库存同步脚本
              </div>
              <code className="font-mono text-[11px] text-emerald-700">
                APP_ID=xxx APP_SECRET=xxx pnpm run sync:16688
              </code>
              <p className="mt-1">
                内置标准 HMAC-SHA256 签名脚本（<code className="font-mono">scripts/sync-16688.mjs</code>），可自动拉取最新库存。
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-3.5 py-2.5 font-semibold">品牌</th>
                  <th className="px-3.5 py-2.5 font-semibold">独立商城展示名</th>
                  <th className="px-3.5 py-2.5 font-semibold">16688 商品编号</th>
                  <th className="px-3.5 py-2.5 font-semibold">折后 / 原价</th>
                  <th className="px-3.5 py-2.5 font-semibold">库存快照</th>
                  <th className="px-3.5 py-2.5 font-semibold">直达结算</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PRODUCTS.map((p) => (
                  <tr key={p.slug} className="hover:bg-slate-50/70">
                    <td className="px-3.5 py-2.5 font-medium text-slate-700">
                      {BRAND_META[p.brand].name}
                    </td>
                    <td className="px-3.5 py-2.5">
                      <div className="font-semibold text-slate-900">{p.name}</div>
                      <div className="mt-0.5 max-w-xs truncate text-[11px] text-slate-400">
                        原名：{p.sourceOriginalName}
                      </div>
                    </td>
                    <td className="px-3.5 py-2.5 font-mono font-semibold text-blue-700">
                      {p.goodsNo}
                    </td>
                    <td className="px-3.5 py-2.5 tabular-nums">
                      <span className="font-semibold text-slate-900">
                        ¥{p.promoPrice.toFixed(2)}
                      </span>{' '}
                      <span className="text-slate-400 line-through">
                        ¥{p.listPrice.toFixed(2)}
                      </span>
                    </td>
                    <td className="px-3.5 py-2.5">
                      {p.stockQty > 0 ? (
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-medium text-emerald-700">
                          {p.stockQty} 件
                        </span>
                      ) : (
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-500">
                          缺货 (0)
                        </span>
                      )}
                    </td>
                    <td className="px-3.5 py-2.5">
                      <a
                        href={getCheckoutUrl(p.goodsNo)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-blue-600 hover:underline"
                      >
                        <span>打开</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>店铺编号：{STORE_CONFIG.shopNo} · 快照日期：{STORE_CONFIG.snapshotDate}</span>
            <a
              href={STORE_CONFIG.apiDocsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-blue-600 hover:underline"
            >
              查看 16688 Open API 官方文档
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
