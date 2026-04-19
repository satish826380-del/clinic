import ScrollReveal from './ScrollReveal'
import { testimonials } from '../data/clinicData'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-navy py-16 sm:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ScrollReveal className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.3em] text-gold">Patient Stories</span>
          <h2 className="mt-3 sm:mt-4 font-display text-3xl sm:text-4xl lg:text-5xl leading-tight">
            Voices of <span className="italic text-gold">Trust</span>.
          </h2>
        </ScrollReveal>

        <div className="mt-10 sm:mt-16 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 120}>
              <div className="group relative flex h-full flex-col rounded-2xl sm:rounded-3xl border border-gold/10 bg-navy-light/50 p-6 sm:p-8 transition-all duration-500 hover:-translate-y-2 hover:border-gold/40 transform-gpu">
                <FaQuoteLeft className="text-gold/30" size={24} />
                <div className="mt-4 sm:mt-5 flex gap-1 text-gold">
                  {Array.from({ length: t.rating }).map((_, k) => <FaStar key={k} size={14} />)}
                </div>
                <p className="mt-3 sm:mt-4 flex-1 text-sm leading-relaxed text-white/75">"{t.quote}"</p>
                <div className="mt-6 sm:mt-8 flex items-center gap-3 sm:gap-4 border-t border-gold/10 pt-4 sm:pt-5">
                  <img src={t.avatar} alt={t.name} className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover ring-2 ring-gold/40" />
                  <div>
                    <div className="text-sm sm:text-base font-medium">{t.name}</div>
                    <div className="text-[10px] sm:text-xs uppercase tracking-widest text-white/50">{t.role}</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
