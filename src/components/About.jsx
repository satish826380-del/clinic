import ScrollReveal from './ScrollReveal'
import { FiCheck } from 'react-icons/fi'
import { images } from '../data/clinicData'

const pillars = [
  'NABH-accredited facility with premium inpatient suites',
  'Board-certified specialists with 15+ years average experience',
  'Multi-disciplinary boards for every complex case',
  'Cashless insurance & global teleconsultation'
]

export default function About() {
  return (
    <section id="about" className="relative bg-navy py-16 sm:py-28 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 sm:gap-16 px-4 sm:px-6 lg:grid-cols-2">
        <ScrollReveal className="relative">
          <div className="relative aspect-[4/3] sm:aspect-[4/5] w-full overflow-hidden rounded-2xl sm:rounded-3xl">
            <img src={images.aboutClinic} alt="Clinic interior" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8">
              <div className="inline-flex rounded-full bg-navy/60 px-4 py-1 text-xs tracking-widest text-white/70 backdrop-blur">
                EST. 2009
              </div>
            </div>
          </div>

          {/* Experience badge overlay */}
          <div className="absolute -right-2 sm:-right-4 bottom-6 sm:bottom-10 rounded-xl sm:rounded-2xl border border-gold/40 bg-navy-light/90 px-4 sm:px-6 py-3 sm:py-5 shadow-2xl backdrop-blur">
            <div className="font-display text-2xl sm:text-4xl text-gold">15+</div>
            <div className="text-[10px] sm:text-xs uppercase tracking-widest text-white/60">Years of Legacy</div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <span className="text-xs uppercase tracking-[0.3em] text-gold">About VitaCare</span>
          <h2 className="mt-3 sm:mt-4 font-display text-3xl sm:text-4xl lg:text-5xl leading-tight">
            A Sanctuary of <span className="italic text-gold">Healing</span>,<br />
            Crafted for You.
          </h2>
          <p className="mt-4 sm:mt-6 text-sm sm:text-base text-white/70 leading-relaxed">
            VitaCare was founded on a simple conviction — that healthcare can be both
            clinically superb and genuinely warm. Every corner of our clinic, from the
            concierge lounge to the surgical suites, is designed to put you at ease.
          </p>
          <ul className="mt-6 sm:mt-8 space-y-3">
            {pillars.map(p => (
              <li key={p} className="flex items-start gap-3 text-sm sm:text-base text-white/80">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold">
                  <FiCheck size={12} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  )
}
