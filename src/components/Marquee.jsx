import { services } from '../data/clinicData'

export default function Marquee() {
  const items = [...services, ...services] // duplicate for seamless loop
  return (
    <div className="bg-navy-dark py-4 sm:py-6 overflow-hidden">
      <div className="flex w-max animate-marquee gap-8 sm:gap-16 whitespace-nowrap">
        {items.map((s, i) => (
          <div key={i} className="flex items-center gap-3 sm:gap-4 px-2 sm:px-4">
            <span className="h-1 w-1 sm:h-1.5 sm:w-1.5 rounded-full bg-gold" />
            <span className="font-display text-lg sm:text-2xl italic text-white/80">{s.title}</span>
            <span className="text-gold/60 text-sm sm:text-base">✦</span>
          </div>
        ))}
      </div>
    </div>
  )
}
