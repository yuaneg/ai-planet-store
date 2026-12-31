import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { FAQS } from '../data/catalog'

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <section id="faq" className="border-t border-slate-200/80 bg-white py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
            FAQ · 常见问题
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            下单前你可能想了解的一切
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            所有充值条件、支付通道与质保边界全部透明公开，让您买得放心。
          </p>
        </div>

        <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-xs">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx
            return (
              <div key={idx} className="px-5 py-4 sm:px-6">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold text-slate-900 sm:text-base">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 pr-6 text-sm leading-relaxed text-slate-600">
                    {item.a}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
