import ScrollReveal from './ScrollReveal'
import { services } from '../data/clinicData'
import { FiArrowUpRight } from 'react-icons/fi'

export default function Services() {
  return (
    <section id="services" className="relative bg-navy-dark py-16 sm:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ScrollReveal className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.3em] text-gold">Our Specialties</span>
          <h2 className="mt-3 sm:mt-4 font-display text-3xl sm:text-4xl lg:text-5xl leading-tight">
            Comprehensive Care,<br />
            <span className="italic text-gold">Exceptional</span> Outcomes.
          </h2>
        </ScrollReveal>

        <div className="mt-10 sm:mt-16 grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <ScrollReveal key={s.title} delay={i * 80}>
                <div className="group relative h-full overflow-hidden rounded-2xl sm:rounded-3xl border border-gold/10 bg-navy-light/60 p-6 sm:p-8 transition-all duration-500 hover:-translate-y-2 hover:border-gold/40 hover:shadow-[0_30px_60px_-15px_rgba(56,189,248,0.25)] transform-gpu">
                  <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gold/10 blur-2xl transition-all duration-500 group-hover:bg-gold/30" />

                  <div className="relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl border border-gold/30 bg-gold/10 text-gold">
                    <Icon size={22} />
                  </div>
                  <h3 className="relative mt-4 sm:mt-6 font-display text-xl sm:text-2xl">{s.title}</h3>
                  <p className="relative mt-2 sm:mt-3 text-sm leading-relaxed text-white/65">{s.desc}</p>
                  <div className="relative mt-6 sm:mt-8 flex items-center justify-between border-t border-gold/10 pt-4 sm:pt-5">
                    <span className="text-xs uppercase tracking-widest text-white/50">Learn more</span>
                    <FiArrowUpRight className="text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
