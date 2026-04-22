import ScrollReveal from './ScrollReveal'
import { FiCheck } from 'react-icons/fi'
import { images } from '../data/clinicData'

const pillars = [
  'NABH-accredited facility with premium inpatient suites',
  'Board-certified specialists with 15+ years average experience',
  'Multi-disciplinary boards for every complex case',
  'Cashless insurance and global teleconsultation'
]

export default function About() {
  return (
    <section id="about" className="section-wash relative bg-navy py-20 text-white sm:py-28">
      <div className="section-frame grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <ScrollReveal className="relative">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-white/10">
            <img src={images.aboutClinic} alt="Clinic interior" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
              <div className="inline-flex rounded-full bg-navy/60 px-4 py-1 text-xs tracking-[0.28em] text-white/70 backdrop-blur">
                EST. 2009
              </div>
            </div>
          </div>

          <div className="paper-card absolute -right-2 bottom-6 rounded-3xl px-5 py-4 sm:-right-4 sm:bottom-10 sm:px-6 sm:py-5">
            <div className="font-display text-3xl text-gold-dark sm:text-4xl">15+</div>
            <div className="text-[10px] uppercase tracking-[0.24em] text-navy/55 sm:text-xs">Years of Legacy</div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <span className="eyebrow">About VitaCare</span>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
            A clinic where
            <br />
            <span className="italic text-gold">calm is part of the treatment.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/72">
            VitaCare was built for patients who want clinical excellence without the friction, noise, and anxiety that usually come with healthcare environments.
          </p>
          <p className="mt-4 max-w-xl text-base leading-8 text-white/58">
            Every touchpoint, from arrival to diagnosis to follow-up, is intentionally paced and personally coordinated.
          </p>
          <ul className="mt-6 space-y-3 sm:mt-8">
            {pillars.map((p) => (
              <li key={p} className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-sm text-white/80 sm:text-base">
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
