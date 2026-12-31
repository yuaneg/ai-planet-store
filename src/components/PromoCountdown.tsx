import { useEffect, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { promoActive, STORE_CONFIG } from '../data/catalog'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
  expired: boolean
}

function calcTimeLeft(): TimeLeft {
  const diff = new Date(STORE_CONFIG.promo.deadlineIso).getTime() + 1000 - Date.now()
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true }
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return { days, hours, minutes, seconds, expired: false }
}

const pad = (n: number) => String(n).padStart(2, '0')

export function PromoCountdown() {
  const [time, setTime] = useState<TimeLeft>(() => calcTimeLeft())

  useEffect(() => {
    if (!promoActive) return
    const update = () => {
      const remaining = calcTimeLeft()
      // Refresh the module-level catalog and FAQ when the campaign ends.
      if (remaining.expired) window.location.reload()
      else setTime(remaining)
    }
    const timer = window.setInterval(update, 1000)
    window.addEventListener('pageshow', update)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('pageshow', update)
    }
  }, [])

  if (time.expired) return null
  return (
    <div className="bg-slate-950 text-white border-b border-white/10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-4 py-2 text-xs sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-center sm:text-left">
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/20 px-2 py-0.5 text-[11px] font-semibold text-blue-300 ring-1 ring-blue-400/30">
            <Sparkles className="h-3 w-3" />
            限时活动
          </span>
          <span className="font-medium text-slate-100">
            {STORE_CONFIG.promo.title}
          </span>
          <span className="hidden text-slate-400 md:inline">
            · {STORE_CONFIG.promo.subtitle}
          </span>
        </div>

        {!time.expired ? (
          <div className="flex items-center gap-1.5 text-[11px] text-slate-300 tabular-nums">
            <span className="text-slate-400">距结束</span>
            <span className="rounded bg-white/10 px-1.5 py-0.5 font-semibold text-white">
              {time.days}天
            </span>
            <span className="rounded bg-white/10 px-1.5 py-0.5 font-semibold text-white">
              {pad(time.hours)}
            </span>
            <span className="text-slate-500">:</span>
            <span className="rounded bg-white/10 px-1.5 py-0.5 font-semibold text-white">
              {pad(time.minutes)}
            </span>
            <span className="text-slate-500">:</span>
            <span className="rounded bg-white/10 px-1.5 py-0.5 font-semibold text-blue-300">
              {pad(time.seconds)}
            </span>
          </div>
        ) : (
          <span className="text-[11px] text-slate-400">
            最新优惠以 16688 实时结算页为准
          </span>
        )}
      </div>
    </div>
  )
}
