import { promoActive } from '../data/catalog'
import { ArrowUpRight, Info, ShoppingBag } from 'lucide-react'
import { getCheckoutUrl, type ProductItem } from '../data/catalog'
import { ProductArtwork } from './ProductArtwork'

export function ProductCard({
  product,
  onDetail,
}: {
  product: ProductItem
  onDetail: (product: ProductItem) => void
}) {
  const isOut = product.stockStatus === 'out'
  const isLow = product.stockStatus === 'low'
  const hasSavings = product.listPrice > product.promoPrice
  const saveAmount = (product.listPrice - product.promoPrice).toFixed(2)

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
        isOut
          ? 'border-slate-200/80 opacity-85'
          : 'border-slate-200/90 shadow-xs hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/5'
      }`}
    >
      {/* Clickable Custom Visual Cover */}
      <button
        type="button"
        onClick={() => isOut ? onDetail(product) : window.location.assign(getCheckoutUrl(product.goodsNo))}
        className="relative w-full text-left cursor-pointer focus:outline-none"
        aria-label={`${isOut ? "查看详情" : "前往购买"} ${product.name}`}
      >
        <ProductArtwork product={product} compact />
      </button>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Top Metadata Row */}
        <div className="flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1.5">
            {product.badge ? (
              <span className="rounded-md bg-blue-50 px-2 py-0.5 font-semibold text-blue-700">
                {product.badge}
              </span>
            ) : (
              <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600">
                {product.region}
              </span>
            )}
          </div>

          {isOut ? (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
              暂时缺货
            </span>
          ) : isLow ? (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
              仅剩 {product.stockQty} 件
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              现货 {product.stockQty} 件
            </span>
          )}
        </div>

        {/* Redesigned Title & Subtitle */}
        <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-900 group-hover:text-blue-700 transition-colors">
          <button
            type="button"
            onClick={() => isOut ? onDetail(product) : window.location.assign(getCheckoutUrl(product.goodsNo))}
            className="text-left cursor-pointer"
          >
            {product.name}
          </button>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-500">
          {product.subtitle}
        </p>

        {/* Compliance & Spec Tags */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {product.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-600"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Spacer */}
        <div className="mt-auto pt-5">
          {/* Pricing Block */}
          <div className="flex items-end justify-between gap-2 border-t border-slate-100 pt-4">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <span>{product.minQty && (product.minQty + ' 件合计 · ')}{promoActive ? '9.5 折预估价' : '参考价'}</span>
                {!isOut && hasSavings && (
                  <span className="rounded bg-emerald-50 px-1.5 py-0.2 font-medium text-emerald-700">
                    省 ¥{saveAmount}
                  </span>
                )}
              </div>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span
                  className={`text-2xl font-bold tracking-tight tabular-nums ${
                    isOut ? 'text-slate-400' : 'text-slate-950'
                  }`}
                >
                  ¥{product.promoPrice.toFixed(2)}
                </span>
                {hasSavings && (
                  <span className="text-xs text-slate-400 line-through tabular-nums">
                    ¥{product.listPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            {product.officialRef && (
              <span className="text-xs text-slate-400">{product.officialRef}</span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-4 grid grid-cols-5 gap-2">
            <button
              type="button"
              onClick={() => onDetail(product)}
              className="col-span-2 inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 cursor-pointer"
            >
              <Info className="h-3.5 w-3.5" />
              <span>详情须知</span>
            </button>

            {isOut ? (
              <button
                type="button"
                disabled
                className="col-span-3 inline-flex cursor-not-allowed items-center justify-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2.5 text-xs font-semibold text-slate-400"
              >
                <span>暂时缺货</span>
              </button>
            ) : (
              <a
                href={getCheckoutUrl(product.goodsNo)}
                target="_self"
                rel="noopener noreferrer"
                className="col-span-3 inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-950 px-3.5 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-600"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>立即购买</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
