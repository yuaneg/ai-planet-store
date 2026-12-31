import { promoActive } from './data/catalog'
import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  CreditCard,
  ExternalLink,
  Headphones,
  KeyRound,
  Layers,
  MailCheck,
  ReceiptText,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'
import {
  BRAND_META,
  PRODUCTS,
  STORE_CONFIG,
  type BrandId,
  type ProductItem,
} from './data/catalog'
import { BrandGlyph, PlanetLogo } from './components/BrandMark'
import { PromoCountdown } from './components/PromoCountdown'
import { ProductCard } from './components/ProductCard'
import { ComparisonSection } from './components/ComparisonSection'
import { FaqSection } from './components/FaqSection'
import { ProductDetailModal } from './components/ProductDetailModal'
import { MappingModal } from './components/MappingModal'

type FilterBrand = 'all' | BrandId

const SUBSCRIPTION_BRANDS: BrandId[] = ['openai', 'gemini', 'grok', 'claude']
const UTILITY_BRANDS: BrandId[] = ['account', 'email', 'sms']
const ALL_BRANDS: BrandId[] = [...SUBSCRIPTION_BRANDS, ...UTILITY_BRANDS]

export default function App() {
  const [selectedBrand, setSelectedBrand] = useState<FilterBrand>('all')
  const [onlyInStock, setOnlyInStock] = useState(false)
  const [query, setQuery] = useState('')
  const [detailProduct, setDetailProduct] = useState<ProductItem | null>(null)
  const [mappingModalOpen, setMappingModalOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const [copiedWechat, setCopiedWechat] = useState(false)

  const brandStats = useMemo(() => {
    return ALL_BRANDS.map((bid) => {
      const list = PRODUCTS.filter((p) => p.brand === bid)
      const inStock = list.filter((p) => p.stockStatus !== 'out')
      const minPrice = inStock.length ? Math.min(...inStock.map((p) => p.promoPrice)) : null
      return {
        brand: bid,
        meta: BRAND_META[bid],
        total: list.length,
        inStockCount: inStock.length,
        minPrice,
      }
    })
  }, [])

  const subscriptionStats = useMemo(
    () => brandStats.filter((s) => SUBSCRIPTION_BRANDS.includes(s.brand)),
    [brandStats],
  )

  const utilityStats = useMemo(
    () => brandStats.filter((s) => UTILITY_BRANDS.includes(s.brand)),
    [brandStats],
  )

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PRODUCTS.filter((p) => {
      if (selectedBrand !== 'all' && p.brand !== selectedBrand) return false
      if (onlyInStock && p.stockStatus === 'out') return false
      if (q) {
        const haystack = [
          p.name,
          p.subtitle,
          p.tierCode,
          p.region,
          p.goodsNo,
          BRAND_META[p.brand].name,
          ...p.tags,
        ]
          .join(' ')
          .toLowerCase()
        return haystack.includes(q)
      }
      return true
    }).sort((a, b) => Number(a.stockStatus === "out") - Number(b.stockStatus === "out"))
  }, [selectedBrand, onlyInStock, query])

  const inStockTotal = useMemo(
    () => PRODUCTS.filter((p) => p.stockStatus !== 'out').length,
    [],
  )

  const jumpToBrand = (brand: FilterBrand) => {
    setSelectedBrand(brand)
    const el = document.getElementById('catalog')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const copyWechat = async () => {
    try {
      await navigator.clipboard.writeText(STORE_CONFIG.contactWechat)
      setCopiedWechat(true)
      window.setTimeout(() => setCopiedWechat(false), 2000)
    } catch {
      setCopiedWechat(true)
      window.setTimeout(() => setCopiedWechat(false), 2000)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      {/* Top Live Promotion Countdown */}
      <PromoCountdown />

      {/* Sticky Glassmorphic Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <PlanetLogo className="h-9 w-9 transition-transform duration-200 group-hover:scale-105" />
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="text-base font-bold tracking-tight text-slate-950">
                  {STORE_CONFIG.brandName}
                </span>
                <span className="hidden rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold tracking-wider text-slate-500 sm:inline">
                  {STORE_CONFIG.brandEn}
                </span>
              </div>
              <div className="hidden sm:block text-xs text-slate-500">
                AI 会员补给站
              </div>
            </div>
          </a>

          {/* Primary Navigation */}
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#catalog" className="transition hover:text-slate-950">
              全部套餐
            </a>
            <a href="#compare" className="transition hover:text-slate-950">
              套餐对比
            </a>
            <a href="#flow" className="transition hover:text-slate-950">
              购买流程
            </a>
            <a href="#faq" className="transition hover:text-slate-950">
              常见问题
            </a>
          </nav>

          {/* Utility Buttons */}
          <div className="flex items-center gap-2">
            <a
              href={STORE_CONFIG.orderQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              <ReceiptText className="h-3.5 w-3.5 text-blue-600" />
              <span><span className="sm:hidden">查单</span><span className="hidden sm:inline">订单查询</span></span>
            </a>

            <div className="relative">
              <button
                type="button"
                onClick={() => setContactOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-600 cursor-pointer"
              >
                <Headphones className="h-3.5 w-3.5" />
                <span><span className="hidden sm:inline">联系</span>客服</span>
              </button>

              {contactOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setContactOpen(false)}
                  />
                  <div className="absolute right-0 z-50 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
                    <div className="text-xs font-bold text-slate-900">
                      AI 星球 · 专属售后与开票咨询
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">
                      下单前账号核对、补货预约、售后质保或开票需求，请联系微信客服。
                    </p>
                    <div className="mt-3 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                      <div>
                        <div className="text-xs text-slate-400">客服微信号</div>
                        <div className="font-mono text-sm font-bold text-slate-900">
                          {STORE_CONFIG.contactWechat}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={copyWechat}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-blue-600 cursor-pointer"
                      >
                        {copiedWechat ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-300" />
                            <span>已复制</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>复制</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="mt-3 text-xs text-amber-700">
                      安全提示：切勿向任何人发送账号密码、验证码或登录凭证。
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* ==================== HERO LANDING SECTION ==================== */}
        <section className="relative overflow-hidden border-b border-slate-200/80 bg-white">
          <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-80" />
          <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-500/12 via-indigo-400/8 to-transparent blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/80 px-3.5 py-1 text-xs font-semibold text-blue-800 backdrop-blur-xs">
                <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                <span>16688 平台担保交易 · 自动发货</span>
              </div>

              <h1 className="mt-4 sm:mt-6 text-[32px] font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl leading-[1.12]">
                顶级 AI 会员<span className="hidden sm:inline">，</span><br className="sm:hidden" />
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-slate-900 bg-clip-text text-transparent">
                  一站直充配齐
                </span>
              </h1>

              <p className="mx-auto mt-4 max-w-[44rem] text-[15px] leading-relaxed text-slate-600 sm:text-lg">
                <strong>ChatGPT · Gemini · Grok · Claude</strong><br className="sm:hidden" /> 个人订阅与兑换码，
                <strong>24 小时自动发卡</strong>。
              </p>

              <nav className="mt-4 text-sm text-blue-700 leading-7" aria-label="选购指南">选购指南　<a href="/chatgpt/">ChatGPT</a>　<a href="/gemini/">Gemini</a>　<a href="/grok/">Grok</a>　<a href="/claude/">Claude</a></nav>
              <p className="mt-2 text-xs text-slate-600">价格与库存为 {STORE_CONFIG.snapshotDate} 快照，请在 16688 结算页核实。</p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                <a
                  href="#catalog"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 sm:px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-blue-600"
                >
                  <span>立即选购<span className="hidden sm:inline">套餐{promoActive && "（限时 9.5 折）"}</span></span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#compare"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 sm:px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                >
                  <span>套餐对比</span>
                </a>
              </div>
            </div>

            {/* Brand Quick-Jump Overview Strip — Subscriptions (4) */}
            <div className="mt-7 sm:mt-12 grid grid-cols-2 gap-2 sm:gap-3.5 lg:grid-cols-4">
              {subscriptionStats.map(({ brand, meta, total, inStockCount, minPrice }) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => jumpToBrand(brand)}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/90 p-3 sm:p-4 text-left shadow-xs backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md cursor-pointer"
                >
                  <div className="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-xl border ${meta.accentBg} ${meta.accentText} ${meta.accentBorder}`}
                      >
                        <BrandGlyph brand={brand} className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-sm font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
                          {meta.name}
                        </div>
                        <div className="text-xs text-slate-500">{meta.provider}</div>
                      </div>
                    </div>

                    {inStockCount > 0 ? (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                        {inStockCount}/{total} 有货
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">
                        补货中
                      </span>
                    )}
                  </div>

                  <div className="mt-2 sm:mt-4 flex items-baseline justify-between border-t border-slate-100 pt-3">
                    <span className="hidden sm:inline text-xs text-slate-500">{minPrice === null ? "当前库存" : promoActive ? "折后低至" : "低至"}</span>
                    <span className="text-base sm:text-lg font-bold text-slate-950 tabular-nums">
                      {minPrice === null ? "暂无现货" : "¥" + minPrice.toFixed(2)}
                      {minPrice !== null && <span className="text-xs font-normal text-slate-500">/月</span>}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Utility Categories Strip — Accounts, Emails, SMS (3) */}
            <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {utilityStats.map(({ brand, meta, total, inStockCount, minPrice }) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => jumpToBrand(brand)}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200/85 bg-white/85 px-4 py-3.5 text-left shadow-2xs backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${meta.accentBg} ${meta.accentText} ${meta.accentBorder}`}
                    >
                      <BrandGlyph brand={brand} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
                          {meta.name}
                        </span>
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                          {inStockCount}/{total} 现货
                        </span>
                      </div>
                      <div className="truncate text-xs text-slate-400 mt-0.5">
                        {meta.tagline}
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0 text-right tabular-nums">
                    <div className="text-xs text-slate-400">低至</div>
                    <div className="text-sm font-bold text-slate-950">
                      {minPrice === null ? "暂无现货" : "¥" + minPrice.toFixed(2)}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* 4-Pillar Trust Strip */}
            <div className="mt-10 grid grid-cols-2 gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4 sm:p-5 lg:grid-cols-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-2xs ring-1 ring-slate-200/80">
                  <Zap className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">24h 自动发货</div>
                  <div className="text-xs text-slate-500">付款即发卡密与教程</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-2xs ring-1 ring-slate-200/80">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">订阅售后</div>
                  <div className="text-xs text-slate-500">保障范围详见各套餐</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-2xs ring-1 ring-slate-200/80">
                  <KeyRound className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">充自己号 · 免密码</div>
                  <div className="text-xs text-slate-500">个人独享非拼车共享</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-slate-800 shadow-2xs ring-1 ring-slate-200/80">
                  <CreditCard className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">16688 平台担保</div>
                  <div className="text-xs text-slate-500">支持微信 / 支付宝付款</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== CATALOG SECTION ==================== */}
        <section id="catalog" className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
                  Subscription Catalog · 精选会员目录
                </div>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                  全店 {PRODUCTS.length} 款 AI 会员与数字工具
                </h2>
                <p className="mt-1.5 text-sm text-slate-500">
                  点击「详情须知」查看完整权益与账号门槛，点击「立即购买」直达 16688 官方单品担保收银页。
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-500">
                <Clock className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                <span>
                  库存更新 {STORE_CONFIG.snapshotDate}（{inStockTotal}/{PRODUCTS.length} 款有货）· 实付以结算页为准
                </span>
              </div>
            </div>

            {/* Filter & Search Toolbar */}
            <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-xs lg:flex-row lg:items-center lg:justify-between">
              {/* Brand Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedBrand('all')}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                    selectedBrand === 'all'
                      ? 'border-slate-950 bg-slate-950 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  全部 ({PRODUCTS.length})
                </button>
                {brandStats.map(({ brand, meta, total }) => {
                  const active = selectedBrand === brand
                  return (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => setSelectedBrand(brand)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                        active
                          ? meta.pillActive
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <BrandGlyph brand={brand} className="h-3.5 w-3.5" />
                      <span>
                        {meta.name} ({total})
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Search & Stock Toggle */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 sm:w-60 sm:flex-initial">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="搜索 Plus / 5X / 成品号 / 邮箱 / Codex…"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                  />
                </div>

                <label className="inline-flex select-none items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyInStock}
                    onChange={(e) => setOnlyInStock(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                  />
                  <span>仅看现货</span>
                </label>
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.slug}
                    product={product}
                    onDetail={(p) => setDetailProduct(p)}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <p className="text-sm font-medium text-slate-700">
                  没有找到符合当前筛选条件的套餐
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  提示：Claude 系列当前处于补货状态，取消「仅看现货」即可查看详情与价格参考。
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBrand('all')
                    setOnlyInStock(false)
                    setQuery('')
                  }}
                  className="mt-4 rounded-xl bg-slate-950 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600 cursor-pointer"
                >
                  重置筛选条件
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ==================== TIER COMPARISON SECTION ==================== */}
        <ComparisonSection onDetail={(p) => setDetailProduct(p)} />

        {/* ==================== PURCHASE FLOW SECTION ==================== */}
        <section id="flow" className="border-t border-slate-200/80 bg-[#F8FAFC] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
                How It Works · 极速交付流程
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                四步完成官方直充，全程免密码
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                前端品牌导购 + 16688 担保收银台 + 24 小时自动发卡，平均 2 分钟内完成激活。
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  step: '01',
                  icon: Search,
                  title: '核对须知选套餐',
                  desc: '对比各档位配额、地区与适用账号要求（如 Free 号、关闭支付资料等），避免误拍。',
                },
                {
                  step: '02',
                  icon: CreditCard,
                  title: '直达官方担保付款',
                  desc: '点击「立即购买」直接跳转 16688 对应单品收银页，填好联系邮箱，支持支付宝 / 微信支付。',
                },
                {
                  step: '03',
                  icon: MailCheck,
                  title: '自动秒发卡密教程',
                  desc: '付款后系统立即自动发货至订单与邮箱，附带保姆级图文自助充值引导。',
                },
                {
                  step: '04',
                  icon: ShieldCheck,
                  title: '自助激活享 30 天质保',
                  desc: '本人在官网环境按步骤完成兑换，收官邮、查账单，全程无需泄露账号密码。',
                },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.step}
                    className="relative rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-2xl font-bold text-slate-200">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-5 text-base font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-500">
                      {item.desc}
                    </p>
                  </div>
                )
              })}
            </div>

            {/* Order Query CTA Banner */}
            <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-slate-950 p-6 text-white sm:flex-row sm:items-center sm:p-8">
              <div>
                <h3 className="text-lg font-bold">已经下单？随时查询卡密与发货说明</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  支持通过下单时填写的「联系邮箱」或「订单号」实时查询自动发货状态与卡密兑换地址。
                </p>
              </div>
              <a
                href={STORE_CONFIG.orderQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-blue-50"
              >
                <ReceiptText className="h-4 w-4 text-blue-600" />
                <span>立即查询订单</span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
              </a>
            </div>
          </div>
        </section>

        {/* ==================== FAQ SECTION ==================== */}
        <FaqSection />
      </main>

      {/* ==================== FOOTER ==================== */}
      <footer className="border-t border-slate-200 bg-slate-950 text-slate-400">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 text-white">
                <PlanetLogo className="h-8 w-8" />
                <span className="text-base font-bold tracking-tight">
                  {STORE_CONFIG.brandName} · {STORE_CONFIG.brandEn}
                </span>
              </div>
              <p className="mt-3 max-w-md text-xs leading-relaxed text-slate-400">
                专注提供透明、专业、省心的个人 AI 会员官方直充与数字兑换码服务。
                本网站为独立品牌导购商城，下单付款、担保交易与自动发卡由 16688 平台提供底层支持。
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-500">
                声明：本站为第三方代充与数字商品导购服务，与 OpenAI、Google、xAI、Anthropic 无官方隶属关系。
                页面所列价格与库存为 {STORE_CONFIG.snapshotDate} 核对快照，实时变动与最终实付金额以 16688 结算页为准。
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-wider text-white uppercase">
                快捷入口
              </h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <a href="#catalog" className="transition hover:text-white">
                    浏览全部 {PRODUCTS.length} 款商品
                  </a>
                </li>
                <li>
                  <a href="#compare" className="transition hover:text-white">
                    AI 会员档位对比矩阵
                  </a>
                </li>
                <li>
                  <a
                    href={STORE_CONFIG.orderQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition hover:text-white"
                  >
                    <span>订单与卡密查询</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-wider text-white uppercase">
                客服与供应链
              </h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li>客服微信：{STORE_CONFIG.contactWechat}</li>
                <li>服务归属：{STORE_CONFIG.regionLabel}</li>
                <li>
                  <button
                    type="button"
                    onClick={() => setMappingModalOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/10 cursor-pointer"
                  >
                    <Layers className="h-3.5 w-3.5 text-blue-400" />
                    <span>查看货源映射配置 ({PRODUCTS.length} SKU)</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-500">
            <span>© 2026 {STORE_CONFIG.brandName}. All rights reserved.</span>
            <span>安全提醒：切勿向任何人发送账号密码、短信验证码或长期有效登录凭证</span>
          </div>
        </div>
      </footer>

      {/* ==================== MODALS ==================== */}
      <ProductDetailModal
        product={detailProduct}
        onClose={() => setDetailProduct(null)}
      />

      <MappingModal
        open={mappingModalOpen}
        onClose={() => setMappingModalOpen(false)}
      />
    </div>
  )
}
