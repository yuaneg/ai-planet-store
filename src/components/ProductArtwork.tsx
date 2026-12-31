import { promoActive } from '../data/catalog'
import type { ProductItem } from '../data/catalog'
import { BrandGlyph } from './BrandMark'

const VISUAL_THEMES = {
  openai: {
    bg: 'from-[#061A17] via-[#0A2B24] to-[#0E3F35]',
    glowA: 'bg-emerald-400/25',
    glowB: 'bg-teal-300/15',
    ring: 'stroke-emerald-300/20',
    accent: 'text-emerald-300',
    chipBg: 'bg-emerald-400/15 border-emerald-300/25 text-emerald-100',
    provider: 'OPENAI · OFFICIAL DIRECT',
  },
  gemini: {
    bg: 'from-[#091533] via-[#12265E] to-[#1D4ED8]',
    glowA: 'bg-sky-400/30',
    glowB: 'bg-indigo-400/25',
    ring: 'stroke-sky-200/20',
    accent: 'text-sky-200',
    chipBg: 'bg-sky-400/15 border-sky-200/25 text-sky-100',
    provider: 'GOOGLE AI · PERSONAL',
  },
  grok: {
    bg: 'from-[#0D0E12] via-[#1C1F26] to-[#2B303A]',
    glowA: 'bg-zinc-300/20',
    glowB: 'bg-slate-400/15',
    ring: 'stroke-zinc-300/20',
    accent: 'text-zinc-200',
    chipBg: 'bg-white/10 border-white/20 text-zinc-100',
    provider: 'xAI · SUBSCRIPTION',
  },
  claude: {
    bg: 'from-[#22130C] via-[#3A1E12] to-[#5B2B15]',
    glowA: 'bg-amber-400/25',
    glowB: 'bg-orange-400/20',
    ring: 'stroke-amber-200/20',
    accent: 'text-amber-200',
    chipBg: 'bg-amber-400/15 border-amber-200/25 text-amber-100',
    provider: 'ANTHROPIC · CLAUDE',
  },
  account: {
    bg: 'from-[#170F2E] via-[#271852] to-[#3B217D]',
    glowA: 'bg-violet-400/25',
    glowB: 'bg-fuchsia-400/20',
    ring: 'stroke-violet-200/20',
    accent: 'text-violet-200',
    chipBg: 'bg-violet-400/15 border-violet-200/25 text-violet-100',
    provider: 'READY ACCOUNT · 成品号',
  },
  email: {
    bg: 'from-[#081E2B] via-[#0E3348] to-[#14506E]',
    glowA: 'bg-cyan-400/25',
    glowB: 'bg-sky-300/20',
    ring: 'stroke-cyan-200/20',
    accent: 'text-cyan-200',
    chipBg: 'bg-cyan-400/15 border-cyan-200/25 text-cyan-100',
    provider: 'MAILBOX · 专属邮箱',
  },
  sms: {
    bg: 'from-[#280D1B] via-[#45162E] to-[#6B2145]',
    glowA: 'bg-rose-400/25',
    glowB: 'bg-pink-400/20',
    ring: 'stroke-rose-200/20',
    accent: 'text-rose-200',
    chipBg: 'bg-rose-400/15 border-rose-200/25 text-rose-100',
    provider: 'VERIFY OTP · 接码验证',
  },
} as const

export function ProductArtwork({
  product,
  compact = false,
}: {
  product: ProductItem
  compact?: boolean
}) {
  const theme = VISUAL_THEMES[product.brand]
  const isOut = product.stockStatus === 'out'

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${theme.bg} ${
        compact ? 'h-36 p-5' : 'h-44 p-5'
      } flex flex-col justify-between select-none ${isOut ? 'saturate-50 opacity-90' : ''}`}
    >
      {/* Abstract ambient glows */}
      <div
        className={`pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full blur-2xl ${theme.glowA}`}
      />
      <div
        className={`pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full blur-2xl ${theme.glowB}`}
      />

      {/* Precision geometric orbital SVG */}
      <svg
        viewBox="0 0 360 180"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <circle cx="305" cy="92" r="76" className={theme.ring} strokeWidth="1" />
        <circle cx="305" cy="92" r="48" className={theme.ring} strokeWidth="1" strokeDasharray="3 5" />
        <ellipse
          cx="305"
          cy="92"
          rx="116"
          ry="34"
          transform="rotate(-18 305 92)"
          className={theme.ring}
          strokeWidth="1"
        />
        <path
          d="M0 140 H360 M0 100 H360 M0 60 H360"
          stroke="white"
          strokeOpacity="0.035"
          strokeWidth="1"
        />
      </svg>

      {/* Top row: brand chip + discount/status pill */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-white backdrop-blur-md ring-1 ring-white/15">
            <BrandGlyph brand={product.brand} className="h-4 w-4" />
          </span>
          <span className="text-[11px] font-medium tracking-[0.14em] text-white/75 uppercase">
            {theme.provider}
          </span>
        </div>

        {isOut ? (
          <span className="rounded-full bg-black/45 px-2.5 py-0.5 text-[11px] font-medium text-white/85 ring-1 ring-white/15 backdrop-blur-md">
            补货中
          </span>
        ) : (
          <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white ring-1 ring-white/25 backdrop-blur-md">
            {promoActive ? '限时 9.5 折' : '自动发货'}
          </span>
        )}
      </div>

      {/* Bottom row: Big editorial tier typography + metric chip */}
      <div className="relative z-10 flex items-end justify-between gap-3">
        <div>
          <div className={`text-[11px] font-medium ${theme.accent} tracking-wide mb-0.5`}>
            {product.coverMetric}
          </div>
          <div className="text-2xl font-bold tracking-tight text-white leading-none">
            {product.tierCode}
          </div>
        </div>

        <span
          className={`shrink-0 rounded-md border px-2 py-1 text-[11px] font-medium backdrop-blur-md ${theme.chipBg}`}
        >
          {product.warranty}
        </span>
      </div>
    </div>
  )
}
