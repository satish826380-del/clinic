import { services } from '../data/clinicData'

export default function Marquee() {
  const items = [...services, ...services]

  return (
    <div className="overflow-hidden border-y border-white/8 bg-[#0D1815] py-5 sm:py-6">
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap sm:gap-16">
        {items.map((s, i) => (
          <div key={i} className="flex items-center gap-3 px-2 sm:gap-4 sm:px-4">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            <span className="font-display text-2xl italic text-white/85 sm:text-3xl">{s.title}</span>
            <span className="text-sm text-gold/60 sm:text-base">•</span>
          </div>
        ))}
      </div>
    </div>
  )
}
