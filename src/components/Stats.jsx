import { useEffect, useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import { stats } from '../data/clinicData'

function Counter({ target, label }) {
  const { ref, visible } = useScrollReveal({ threshold: 0.4 })
  const [n, setN] = useState(0)
  const numeric = parseInt(target.replace(/\D/g, ''), 10) || 0
  const suffix = target.replace(/[0-9]/g, '')

  useEffect(() => {
    if (!visible) return
    const duration = 1800
    const startedAt = performance.now()
    const tick = (t) => {
      const progress = Math.min((t - startedAt) / duration, 1)
      setN(Math.floor(numeric * (1 - Math.pow(1 - progress, 3))))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [visible, numeric])

  return (
    <div ref={ref} className="luxury-card p-6 text-center">
      <div className="font-display text-4xl text-gold sm:text-5xl">
        {n.toLocaleString()}{suffix}
      </div>
      <div className="mt-2 text-[10px] uppercase tracking-[0.26em] text-white/55 sm:text-xs">{label}</div>
    </div>
  )
}

export default function Stats() {
  return (
    <section className="relative bg-[#0C1714] py-16 text-white sm:py-20">
      <div className="section-frame">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {stats.map((s) => <Counter key={s.label} target={s.value} label={s.label} />)}
        </div>
      </div>
    </section>
  )
}
