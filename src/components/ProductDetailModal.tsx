import { promoActive } from '../data/catalog'
import { useEffect } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  ListChecks,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'
import {
  BRAND_META,
  getCheckoutUrl,
  STORE_CONFIG,
  type ProductItem,
} from '../data/catalog'
import { ProductArtwork } from './ProductArtwork'

export function ProductDetailModal({
  product,
  onClose,
}: {
  product: ProductItem | null
  onClose: () => void
}) {
  useEffect(() => {
    if (!product) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [product, onClose])

  if (!product) return null

  const brandMeta = BRAND_META[product.brand]
  const isOut = product.stockStatus === 'out'
  const hasSavings = product.listPrice > product.promoPrice
  const saveAmount = (product.listPrice - product.promoPrice).toFixed(2)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} 商品详情`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl">
        {/* Top Sticky Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span className={`rounded-md border px-2 py-0.5 ${brandMeta.accentBg} ${brandMeta.accentText} ${brandMeta.accentBorder}`}>
              {brandMeta.name}
            </span>
            <span>/</span>
            <span className="font-mono text-slate-400">SKU: {product.goodsNo}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            aria-label="关闭详情"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          <ProductArtwork product={product} />

          <div className="space-y-7 p-5 sm:p-7">
            {/* Title & Pricing Card */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {product.badge && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-200/80">
                    <Sparkles className="h-3 w-3" />
                    {product.badge}
                  </span>
                )}
                {product.officialRef && (
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                    {product.officialRef}
                  </span>
                )}
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {product.name}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {product.subtitle}
              </p>

              {/* Price Breakdown Box */}
              <div className="mt-5 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      {product.minQty && (product.minQty + ' 件合计 · ')}{promoActive ? '9.5 折预估实付' : '参考价'}
                    </div>
                    <div className="mt-1 flex items-baseline gap-2.5">
                      <span className="text-3xl font-bold tracking-tight text-slate-950 tabular-nums">
                        ¥{product.promoPrice.toFixed(2)}
                      </span>
                      {hasSavings && (
                        <>
                          <span className="text-sm text-slate-400 line-through tabular-nums">
                            ¥{product.listPrice.toFixed(2)}
                          </span>
                          <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                            立省 ¥{saveAmount}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    {isOut ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
                        暂时缺货（补货中）
                      </span>
                    ) : product.stockStatus === 'low' ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
                        库存紧张 · 快照剩 {product.stockQty} 件
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        现货充足 · 快照 {product.stockQty} 件
                      </span>
                    )}
                    <div className="mt-1 text-[11px] text-slate-400">
                      快照 {STORE_CONFIG.snapshotDate} · 实付以结算页为准
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Highlights */}
            <section>
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                核心权益与亮点
              </h3>
              <ul className="mt-3 space-y-2.5">
                {product.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Specifications Grid */}
            <section>
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <ListChecks className="h-4 w-4 text-blue-600" />
                规格参数
              </h3>
              <dl className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5"
                  >
                    <dt className="text-[11px] font-medium text-slate-400">
                      {spec.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-slate-800">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Important Purchase Notice & Account Eligibility */}
            <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5">
              <h3 className="flex items-center gap-2 text-sm font-bold text-amber-950">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                拍前必看 · 适用账号条件与须知
              </h3>
              <ul className="mt-3 space-y-2">
                {product.requirements.map((req, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm leading-relaxed text-amber-950/90"
                  >
                    <span className="mt-0.5 shrink-0 font-mono text-xs font-bold text-amber-700">
                      {idx + 1}.
                    </span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Warranty Rules */}
            <section className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <ShieldAlert className="h-4 w-4 text-slate-600" />
                售后与质保边界说明
              </h3>
              <ul className="mt-3 space-y-2">
                {product.warrantyRules.map((rule, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Activation Steps */}
            <section>
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <ShieldCheck className="h-4 w-4 text-blue-600" />
                下单与自助兑换流程
              </h3>
              <ol className="mt-3 space-y-3">
                {product.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <span className="pt-0.5 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>

        {/* Sticky Bottom CTA Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-4">
          <div>
            <div className="text-[11px] text-slate-400">{product.minQty && (product.minQty + ' 件合计 · ')}{promoActive ? '9.5 折预估实付' : '参考价'}</div>
            <div className="text-xl font-bold text-slate-950 tabular-nums">
              ¥{product.promoPrice.toFixed(2)}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {isOut ? (
              <button
                type="button"
                disabled
                className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl bg-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-500"
              >
                <span>暂时缺货 · 补货中</span>
              </button>
            ) : (
              <a
                href={getCheckoutUrl(product.goodsNo)}
                target="_self"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600"
              >
                <span>前往 16688 担保结算</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
