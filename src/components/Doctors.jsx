import ScrollReveal from './ScrollReveal'
import { doctors } from '../data/clinicData'

export default function Doctors() {
  return (
    <section id="doctors" className="section-wash relative bg-navy py-20 text-white sm:py-28">
      <div className="section-frame">
        <ScrollReveal className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">The Experts</span>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Senior doctors with
              <br />
              <span className="italic text-gold">a distinctly human bedside manner.</span>
            </h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-white/65 lg:justify-self-end">
            We’ve positioned the medical team as the brand itself, because premium healthcare is ultimately about trust in the people delivering it.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:mt-16 lg:grid-cols-4">
          {doctors.map((d, i) => (
            <ScrollReveal key={d.name} delay={i * 100}>
              <div className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.04] transition-all duration-500 hover:-translate-y-2 hover:border-gold/35 transform-gpu">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img src={d.image} alt={d.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 transform-gpu" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-white/80 backdrop-blur">
                      {d.experience}
                    </span>
                  </div>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="font-display text-2xl">{d.name}</h3>
                  <p className="mt-1 text-sm text-gold">{d.specialization}</p>
                  <div className="mt-4 h-px w-10 bg-gold/40 transition-all duration-500 group-hover:w-20" />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
