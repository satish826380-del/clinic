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
    let start = 0
    const dur = 1800
    const t0 = performance.now()
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1)
      setN(Math.floor(start + (numeric - start) * (1 - Math.pow(1 - p, 3))))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [visible, numeric])

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-3xl sm:text-5xl lg:text-6xl text-gold">
        {n.toLocaleString()}{suffix}
      </div>
      <div className="mt-2 sm:mt-3 text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-white/60">{label}</div>
    </div>
  )
}

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-navy-dark py-14 sm:py-24 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.1),transparent_60%)]" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-6 sm:gap-10 px-4 sm:px-6 lg:grid-cols-4">
        {stats.map(s => <Counter key={s.label} target={s.value} label={s.label} />)}
      </div>
    </section>
  )
}
