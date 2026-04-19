import ScrollReveal from './ScrollReveal'
import { doctors } from '../data/clinicData'

export default function Doctors() {
  return (
    <section id="doctors" className="relative bg-navy py-16 sm:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ScrollReveal className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.3em] text-gold">The Experts</span>
          <h2 className="mt-3 sm:mt-4 font-display text-3xl sm:text-4xl lg:text-5xl leading-tight">
            Meet the <span className="italic text-gold">Minds</span><br />
            Behind Your Care.
          </h2>
        </ScrollReveal>

        <div className="mt-10 sm:mt-16 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {doctors.map((d, i) => (
            <ScrollReveal key={d.name} delay={i * 100}>
              <div className="group overflow-hidden rounded-2xl sm:rounded-3xl border border-gold/10 bg-navy-light/40 transition-all duration-500 hover:-translate-y-2 hover:border-gold/40 transform-gpu">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img src={d.image} alt={d.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 transform-gpu" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                    <span className="inline-flex rounded-full bg-white/10 px-2 sm:px-3 py-0.5 sm:py-1 text-[8px] sm:text-[10px] uppercase tracking-widest text-white/80 backdrop-blur">
                      {d.experience}
                    </span>
                  </div>
                </div>
                <div className="p-3 sm:p-6">
                  <h3 className="font-display text-base sm:text-xl">{d.name}</h3>
                  <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-gold">{d.specialization}</p>
                  <div className="mt-2 sm:mt-4 h-px w-8 sm:w-10 bg-gold/40 transition-all duration-500 group-hover:w-16 sm:group-hover:w-20" />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
