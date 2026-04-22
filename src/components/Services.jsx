import ScrollReveal from './ScrollReveal'
import { services } from '../data/clinicData'
import { FiArrowUpRight } from 'react-icons/fi'

export default function Services() {
  return (
    <section id="services" className="section-wash relative bg-navy-dark py-20 text-white sm:py-28">
      <div className="section-frame">
        <ScrollReveal className="grid items-end gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="max-w-2xl">
            <span className="eyebrow">Our Specialties</span>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Signature departments for
              <br />
              <span className="italic text-gold">modern, high-trust care.</span>
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-white/65 lg:justify-self-end">
            We focused the experience around the specialties patients value most: access to senior doctors, decisive diagnostics, and a polished journey from first call to follow-up.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <ScrollReveal key={s.title} delay={i * 80}>
                <div className="group luxury-card relative h-full overflow-hidden p-7 transition-all duration-500 hover:-translate-y-2 hover:border-gold/35">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent" />
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold/10 blur-3xl transition-all duration-500 group-hover:bg-gold/20" />

                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/25 bg-white/[0.04] text-gold">
                    <Icon size={22} />
                  </div>
                  <h3 className="relative mt-6 font-display text-2xl">{s.title}</h3>
                  <p className="relative mt-3 text-sm leading-7 text-white/65">{s.desc}</p>
                  <div className="relative mt-7 flex items-center justify-between border-t border-white/8 pt-5">
                    <span className="text-xs uppercase tracking-[0.28em] text-white/45">Learn more</span>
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
