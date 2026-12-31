import { useEffect, useState } from 'react'
import {
  AlertTriangle,
  ExternalLink,
  Lock,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react'
import { getCheckoutUrl, type ProductItem } from '../data/catalog'

export function CheckoutModal({
  product,
  onClose,
}: {
  product: ProductItem | null
  onClose: () => void
}) {
  const [iframeKey, setIframeKey] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!product) return
    setLoading(true)
    setIframeKey((k) => k + 1)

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

  const checkoutUrl = getCheckoutUrl(product.goodsNo)
  const saveAmount = (product.listPrice - product.promoPrice).toFixed(2)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-2 sm:p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`结算 ${product.name}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="flex h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-900/10">
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-950 px-4 py-3 text-white sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-400/30">
              <Lock className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="truncate text-sm font-semibold sm:text-base">{product.name}</h3>
                <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">
                  {product.goodsNo}
                </span>
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                <span>
                  9.5 折预估实付{' '}
                  <strong className="font-semibold text-emerald-300 tabular-nums">
                    ¥{product.promoPrice.toFixed(2)}
                  </strong>
                </span>
                <span className="text-slate-500">|</span>
                <span className="text-slate-400">
                  已省 ¥{saveAmount} · 实付以结算页为准
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setLoading(true)
                setIframeKey((k) => k + 1)
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/10 cursor-pointer"
              title="重新加载结算页"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">刷新</span>
            </button>

            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-blue-500"
            >
              <span>打开独立收银页面</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white cursor-pointer"
              aria-label="关闭结算窗口"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Helpful Guidance Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-100 bg-blue-50/80 px-4 py-2 text-xs text-blue-900 sm:px-5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-blue-600" />
            <span>
              当前为 <strong>16688 官方担保结算通道</strong>
              （支持支付宝 / 微信支付，自动发卡）。下滑填写联系邮箱并选择支付方式，点击底部「确定订单」即可付款。
            </span>
          </div>
          <span className="text-[11px] text-blue-700/80">
            如手机端支付跳转受限，请点右上角「打开独立收银页面」
          </span>
        </div>

        {/* Iframe Container */}
        <div className="relative flex-1 bg-slate-50">
          {loading && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-white/95">
              <div className="h-9 w-9 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />
              <div className="text-sm font-medium text-slate-700">
                正在连接 16688 官方结算通道…
              </div>
              <div className="text-xs text-slate-400 font-mono">{checkoutUrl}</div>
            </div>
          )}

          <iframe
            key={iframeKey}
            src={checkoutUrl}
            title={`${product.name} - 16688 官方结算页`}
            className="h-full w-full border-0 bg-white"
            onLoad={() => setLoading(false)}
            referrerPolicy="no-referrer-when-downgrade"
            allow="payment; clipboard-write"
          />
        </div>

        {/* Bottom Reminder Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-amber-200/80 bg-amber-50 px-4 py-2.5 text-xs text-amber-950 sm:px-5">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
            <span>
              <strong>拍前核对：</strong>
              {product.checkoutWarning}
            </span>
          </div>
          <span className="text-[11px] text-amber-800/90">
            安全提醒：切勿向任何人发送账号密码、验证码或登录凭证
          </span>
        </div>
      </div>
    </div>
  )
}
