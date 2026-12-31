import { promoActive } from '../data/catalog'
import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import {
  BRAND_META,
  getCheckoutUrl,
  PRODUCTS,
  type BrandId,
  type ProductItem,
} from '../data/catalog'
import { BrandGlyph } from './BrandMark'

const BRAND_ORDER: BrandId[] = ['openai', 'gemini', 'grok', 'claude']

export function ComparisonSection({
  onDetail,
}: {
  onDetail: (product: ProductItem) => void
}) {
  const [activeBrand, setActiveBrand] = useState<BrandId>('openai')
  const items = PRODUCTS.filter((p) => p.brand === activeBrand)
  const meta = BRAND_META[activeBrand]

  return (
    <section id="compare" className="border-t border-slate-200/80 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
              Tier Matrix · 套餐对比
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              按需选择最适合你的算力档位
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-500">
              清晰对比各档位折后参考价、适用账号条件、附加权益与库存快照，拒绝踩坑和选错档位。
            </p>
          </div>

          {/* Brand Switcher */}
          <div className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1">
            {BRAND_ORDER.map((bid) => {
              const b = BRAND_META[bid]
              const selected = bid === activeBrand
              return (
                <button
                  key={bid}
                  type="button"
                  onClick={() => setActiveBrand(bid)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                    selected
                      ? 'bg-slate-950 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  <BrandGlyph brand={bid} className="h-3.5 w-3.5" />
                  <span>{b.name}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Context strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 text-xs text-slate-600">
          <span>
            <strong className="text-slate-900">{meta.name}</strong> · {meta.tagline}
          </span>
          {activeBrand === 'openai' && (
            <span className="text-amber-700 font-medium">
              提示：Pro 5X 与 Pro 500（原 Pro 25X）为不同档位，下单前请核对价格与名称
            </span>
          )}
        </div>

        {/* Comparison Table */}
        <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-500">
                <th className="px-5 py-3.5">套餐档位</th>
                <th className="px-5 py-3.5">{promoActive ? '9.5 折参考价' : '参考价'}</th>
                <th className="px-5 py-3.5">用量与定位</th>
                <th className="px-5 py-3.5">地区与亮点</th>
                <th className="px-5 py-3.5">适用账号条件</th>
                <th className="px-5 py-3.5 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((item) => {
                const isOut = item.stockStatus === 'out'
                return (
                  <tr
                    key={item.slug}
                    className="transition-colors hover:bg-slate-50/70"
                  >
                    <td className="px-5 py-4 align-top">
                      <div className="font-bold text-slate-900">
                        {item.comparison.tierLabel}
                      </div>
                      <div className="mt-1 flex items-center gap-1.5 text-[11px]">
                        <span className="font-mono text-slate-400">
                          {item.goodsNo}
                        </span>
                        {isOut ? (
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-500">
                            缺货
                          </span>
                        ) : (
                          <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-emerald-700">
                            余 {item.stockQty}
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-5 py-4 align-top tabular-nums">
                      <div className="text-base font-bold text-slate-950">
                        ¥{item.promoPrice.toFixed(2)}
                      </div>
                      <div className="text-xs text-slate-400 line-through">
                        ¥{item.listPrice.toFixed(2)}
                      </div>
                    </td>

                    <td className="px-5 py-4 align-top text-xs leading-relaxed text-slate-700">
                      <div className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{item.comparison.usageQuota}</span>
                      </div>
                    </td>

                    <td className="px-5 py-4 align-top text-xs leading-relaxed text-slate-600">
                      <div>{item.comparison.extras}</div>
                      <div className="mt-0.5 text-[11px] text-slate-400">
                        {item.warranty}
                      </div>
                    </td>

                    <td className="px-5 py-4 align-top text-xs leading-relaxed text-amber-800 font-medium">
                      {item.comparison.eligibility}
                    </td>

                    <td className="px-5 py-4 align-top text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onDetail(item)}
                          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                        >
                          须知
                        </button>
                        {isOut ? (
                          <button
                            type="button"
                            disabled
                            className="inline-flex cursor-not-allowed items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-400"
                          >
                            <span>缺货</span>
                          </button>
                        ) : (
                          <a
                            href={getCheckoutUrl(item.goodsNo)}
                            target="_self"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-slate-950 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-600"
                          >
                            <span>购买</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
